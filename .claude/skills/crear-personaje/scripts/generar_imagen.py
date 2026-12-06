#!/usr/bin/env python3
"""Genera imágenes de personajes y las deja en .webp con el tamaño de la convención.

Generadores (el usuario descartó SDXL y Z-Image el 2026-11-28: fallaban demasiado):
  qwen (por defecto)    Qwen-Image 2512 local en ComfyUI (20B, fp8 + Lightning 4 pasos, ~30 s, ~10 GB de VRAM). Es el
                        generador elegido por el usuario («demasiado bueno»). Sin prompt negativo: describe solo lo que
                        debe salir. Cambiar la semilla apenas cambia la imagen: para variar, cambia el prompt.
  gemini (opcional)     Gemini vía la CLI de Antigravity (`~/.gemini/bin/agy -p`): en la nube, ~60 s, 3 a la vez,
                        cuota gratis limitada. Si una imagen falla se rehace con qwen; si fallan 2 seguidas (cuota
                        agotada) todo lo que queda va directo a qwen.

Uso:
  generar_imagen.py --tipo retrato --prompt "..." --salida clases/x/imagenes/nombre.webp [--referencia foto.png --fuerza 0.6]
  generar_imagen.py --lote lote.json          # lista de {tipo, prompt, salida, [semilla, referencia, fuerza, negativo]}
  --modelo gemini   probar primero con Gemini (Antigravity) y usar qwen de respaldo
Tipos: retrato | escena | don | portada | habilidad   (ver TIPOS). Solo biblioteca estándar + Pillow.
Rutas relativas de `salida` se resuelven desde la raíz del repo. Si la salida existe, se omite salvo --forzar.
"""
import argparse
import io
import json
import random
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

from PIL import Image, ImageDraw

SERVIDOR = 'http://127.0.0.1:8188'
# Qwen-Image 2512 (20B, Apache 2.0) en fp8 con Lightning de 4 pasos ya fusionado; lo que no cabe en VRAM lo descarga ComfyUI a RAM
MODELOS_DIT = {
    'qwen': dict(unet='qwen_image_2512_fp8_comfyui_4steps.safetensors', dtype='default', clip='qwen_2.5_vl_7b_fp8_scaled.safetensors',
                 tipo_clip='qwen_image', vae='qwen_image_vae.safetensors', pasos=4, cfg=1.0, sampler='euler', scheduler='simple', shift=3.1),
}
MODELO = 'gemini'
AGY = Path.home() / '.gemini/bin/agy'
ASEGURAR = Path(__file__).with_name('asegurar_comfyui.sh')
GEMINI_EN_PARALELO = 3
RAIZ = Path(__file__).resolve().parents[4]

# ancho/alto = tamaño de generación (SDXL rinde ~1 MP); final = tamaño guardado; circulo = máscara redonda con alfa
TIPOS = {
    'retrato':   dict(ancho=896,  alto=1104, final=(907, 1117), circulo=False, pasos=32, cfg=7.0,
                      estilo='comic book ink illustration, bold black linework, detailed cel shading, rich colors, fantasy D&D character portrait, three-quarter view, dynamic pose, detailed background',
                      neg='photo, 3d render, blurry, low quality, deformed hands, extra fingers, extra limbs, text, watermark, signature, cropped head'),
    'escena':    dict(ancho=1344, alto=1008, final=(1200, 896), circulo=False, pasos=30, cfg=7.0,
                      estilo='hand painted fantasy RPG illustration in the style of a colorful tabletop battle map, clean dark outlines, soft cel shading, warm lighting',
                      neg='photo, blurry, text, watermark, signature'),
    'don':       dict(ancho=1024, alto=1024, final=(800, 800), circulo=False, pasos=32, cfg=7.0,
                      estilo='digital fantasy illustration, vibrant colors, dramatic lighting, epic composition, highly detailed',
                      neg='blurry, low quality, deformed, text, watermark, signature'),
    'portada':   dict(ancho=1024, alto=1024, final=(512, 512), circulo=True, pasos=30, cfg=7.5,
                      estilo='flat vector emblem logo, bold geometric shapes, limited palette of 3 colors, centered symmetrical, thick clean edges, plain background',
                      neg='photo, realistic, gradient, tiny details, clutter, text, letters, watermark, blurry'),
    'habilidad': dict(ancho=1024, alto=1024, final=(256, 256), circulo=True, pasos=30, cfg=8.0,
                      estilo='simple flat vector icon, single bold symbol, very minimal, 3 flat colors, thick clean shapes, centered, large readable silhouette, plain solid background, no details',
                      neg='photo, realistic, complex, detailed, busy, gradient, texture, small details, clutter, multiple objects, text, letters, numbers, watermark, blurry, border, frame'),
}


def http(ruta, datos=None, cabeceras=None):
    req = urllib.request.Request(SERVIDOR + ruta, data=datos, headers=cabeceras or {})
    with urllib.request.urlopen(req, timeout=600) as r:
        return r.read()


def subir_referencia(ruta):
    """Sube la imagen de referencia a ComfyUI (multipart) y devuelve el nombre que le asigna."""
    ruta = Path(ruta)
    limite = uuid.uuid4().hex
    cuerpo = (f'--{limite}\r\nContent-Disposition: form-data; name="image"; filename="{ruta.name}"\r\n'
              f'Content-Type: application/octet-stream\r\n\r\n').encode() + ruta.read_bytes() + (
              f'\r\n--{limite}\r\nContent-Disposition: form-data; name="overwrite"\r\n\r\ntrue\r\n--{limite}--\r\n').encode()
    r = http('/upload/image', cuerpo, {'Content-Type': f'multipart/form-data; boundary={limite}'})
    return json.loads(r)['name']


def flujo_dit(t, prompt, semilla, referencia=None, fuerza=0.6):
    z = MODELOS_DIT['qwen']
    g = {
        '1': {'class_type': 'UNETLoader', 'inputs': {'unet_name': z['unet'], 'weight_dtype': z['dtype']}},
        '10': {'class_type': 'ModelSamplingAuraFlow', 'inputs': {'model': ['1', 0], 'shift': z['shift']}},
        '11': {'class_type': 'CLIPLoader', 'inputs': {'clip_name': z['clip'], 'type': z['tipo_clip']}},
        '12': {'class_type': 'VAELoader', 'inputs': {'vae_name': z['vae']}},
        '2': {'class_type': 'CLIPTextEncode', 'inputs': {'text': prompt, 'clip': ['11', 0]}},
        '3': {'class_type': 'ConditioningZeroOut', 'inputs': {'conditioning': ['2', 0]}},
        '6': {'class_type': 'VAEDecode', 'inputs': {'samples': ['5', 0], 'vae': ['12', 0]}},
        '7': {'class_type': 'SaveImage', 'inputs': {'images': ['6', 0], 'filename_prefix': 'personaje'}},
    }
    if referencia:
        g['8'] = {'class_type': 'LoadImage', 'inputs': {'image': referencia}}
        g['9'] = {'class_type': 'ImageScale', 'inputs': {'image': ['8', 0], 'upscale_method': 'lanczos', 'width': t['ancho'],
                                                         'height': t['alto'], 'crop': 'center'}}
        g['4'] = {'class_type': 'VAEEncode', 'inputs': {'pixels': ['9', 0], 'vae': ['12', 0]}}
        denoise = fuerza
    else:
        g['4'] = {'class_type': 'EmptySD3LatentImage', 'inputs': {'width': t['ancho'], 'height': t['alto'], 'batch_size': 1}}
        denoise = 1.0
    g['5'] = {'class_type': 'KSampler', 'inputs': {
        'model': ['10', 0], 'positive': ['2', 0], 'negative': ['3', 0], 'latent_image': ['4', 0], 'seed': semilla,
        'steps': z['pasos'], 'cfg': z['cfg'], 'sampler_name': z['sampler'], 'scheduler': z['scheduler'], 'denoise': denoise}}
    return g


def flujo(t, prompt, negativo, semilla, referencia=None, fuerza=0.6):
    return flujo_dit(t, prompt, semilla, referencia, fuerza)


def ruta_salida(item):
    salida = Path(item['salida'])
    return salida if salida.is_absolute() else RAIZ / salida


def guardar(img, t, salida, origen):
    """Recorta al encuadre del tipo (centrado), redimensiona, enmascara si es redonda y guarda en WebP."""
    img = img.convert('RGB')
    ancho, alto = t['final']
    obj = ancho / alto
    if abs(img.width / img.height - obj) > 0.01:
        if img.width / img.height > obj:
            w = round(img.height * obj); x = (img.width - w) // 2; img = img.crop((x, 0, x + w, img.height))
        else:
            h = round(img.width / obj); y = (img.height - h) // 2; img = img.crop((0, y, img.width, y + h))
    img = img.resize(t['final'], Image.LANCZOS)
    if t['circulo']:  # esquinas transparentes, como las del druida
        m = Image.new('L', tuple(s * 4 for s in t['final']), 0)
        ImageDraw.Draw(m).ellipse((0, 0, m.width - 1, m.height - 1), fill=255)
        img.putalpha(m.resize(t['final'], Image.LANCZOS))
    salida.parent.mkdir(parents=True, exist_ok=True)
    img.save(salida, 'WEBP', quality=88 if t['circulo'] else 90)
    print(f'+ {salida.relative_to(RAIZ) if salida.is_relative_to(RAIZ) else salida}  ({origen})', flush=True)


def generar_qwen(item):
    t = TIPOS[item['tipo']]
    semilla = item.get('semilla', random.randint(0, 2**32 - 1))
    prompt = f"{item['prompt']}, {t['estilo']}"
    ref = subir_referencia(item['referencia']) if item.get('referencia') else None
    pid = json.loads(http('/prompt', json.dumps({'prompt': flujo(t, prompt, None, semilla, ref, item.get('fuerza', 0.6))}).encode(),
                          {'Content-Type': 'application/json'}))['prompt_id']
    while True:  # espera a que termine
        h = json.loads(http(f'/history/{pid}'))
        if pid in h:
            break
        time.sleep(1.5)
    est = h[pid]['status']
    if est.get('status_str') == 'error':
        sys.exit(f'ComfyUI falló: {json.dumps(est)[:600]}')
    im = h[pid]['outputs']['7']['images'][0]
    png = http('/view?' + urllib.parse.urlencode({'filename': im['filename'], 'subfolder': im['subfolder'], 'type': im['type']}))
    guardar(Image.open(io.BytesIO(png)), t, ruta_salida(item), f'qwen, semilla {semilla}')


FORMATO = {False: 'vertical portrait, 4:5 aspect ratio', True: 'square 1:1 image, subject centered'}


def generar_gemini(item):
    """Pide la imagen al agente de Antigravity en una carpeta temporal. Devuelve True si quedó guardada."""
    t = TIPOS[item['tipo']]
    with tempfile.TemporaryDirectory(prefix='gemini-') as tmp:
        ref = ''
        if item.get('referencia'):
            shutil.copy(item['referencia'], Path(tmp) / ('referencia' + Path(item['referencia']).suffix))
            ref = (f' Use the image file referencia{Path(item["referencia"]).suffix} in the current directory as the visual '
                   'reference for the character (same creature, pose, outfit and features), redrawn in the requested style.')
        pedido = (f'Generate ONE image with your image generation capability.{ref} Wait until the generation has completely '
                  f'finished, then save the resulting image into {tmp} as resultado.png (copy it with the shell if needed) and '
                  f'verify it exists with ls. Reply only with the path. Do not generate more than one image. '
                  f'Image ({FORMATO[t["circulo"] or t["ancho"] == t["alto"]]}): {t["estilo"]}. {item["prompt"]}. '
                  'No text, no letters, no watermark, no border.')
        try:
            r = subprocess.run([str(AGY), '-p', pedido, '--output-format', 'json'], cwd=tmp, capture_output=True,
                               text=True, timeout=420)
            salida_agy = (r.stdout + r.stderr)[-400:]
        except subprocess.TimeoutExpired:
            salida_agy = 'tiempo agotado'
        hechas = [f for f in Path(tmp).iterdir() if f.suffix.lower() in ('.png', '.jpg', '.jpeg', '.webp')
                  and not f.name.startswith('referencia')]
        if not hechas:
            print(f'  ✗ gemini no devolvió imagen para {Path(item["salida"]).name}: {salida_agy.strip()[-200:]}', flush=True)
            if any(x in salida_agy for x in ('RESOURCE_EXHAUSTED', 'quota exceeded', 'exhausted your capacity')):
                return 'cuota'
            return False
        guardar(Image.open(max(hechas, key=lambda f: f.stat().st_mtime)), t, ruta_salida(item), 'gemini')
        return True


def comfyui_listo():
    try:
        http('/system_stats')
        return True
    except (urllib.error.URLError, OSError):
        print('Arrancando ComfyUI para Qwen-Image…', flush=True)
        subprocess.run(['bash', str(ASEGURAR)])
        try:
            http('/system_stats')
            return True
        except (urllib.error.URLError, OSError):
            return False


def con_qwen(items):
    if not items:
        return
    if not comfyui_listo():
        sys.exit(f'ComfyUI no responde en {SERVIDOR}. Arráncalo con asegurar_comfyui.sh y reintenta con --modelo qwen.')
    for i, it in enumerate(items, 1):
        print(f'[qwen {i}/{len(items)}] {it["tipo"]}', flush=True)
        generar_qwen(it)


def con_gemini(items):
    """Gemini en paralelo; lo que falla (o todo lo que queda tras 2 fallos seguidos) pasa a qwen."""
    if not AGY.exists():
        print(f'No está la CLI de Antigravity ({AGY}): todo con qwen.', flush=True)
        return con_qwen(items)
    pendientes, fallidos, seguidos, cerrar = list(items), [], 0, False
    with ThreadPoolExecutor(GEMINI_EN_PARALELO) as ex:
        futuros = {}
        while pendientes or futuros:
            while pendientes and not cerrar and len(futuros) < GEMINI_EN_PARALELO:
                it = pendientes.pop(0)
                futuros[ex.submit(generar_gemini, it)] = it
            if not futuros:
                break
            hecho = next(as_completed(futuros))
            it = futuros.pop(hecho)
            res = hecho.result()
            if res is True:
                seguidos = 0
            else:
                fallidos.append(it); seguidos += 2 if res == 'cuota' else 1
                if seguidos >= 2 and not cerrar:
                    print('Gemini sin cuota (o 2 fallos seguidos): lo que queda va con qwen.', flush=True)
                    cerrar = True
        fallidos += pendientes
    con_qwen(fallidos)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('--tipo', choices=TIPOS)
    p.add_argument('--prompt')
    p.add_argument('--salida')
    p.add_argument('--negativo')
    p.add_argument('--semilla', type=int)
    p.add_argument('--referencia', help='imagen base para img2img')
    p.add_argument('--fuerza', type=float, default=0.6, help='solo qwen: denoise img2img (0.4 casi igual … 0.75 solo inspira)')
    p.add_argument('--lote', help='JSON con una lista de items')
    p.add_argument('--forzar', action='store_true', help='sobrescribir salidas existentes')
    p.add_argument('--modelo', choices=('gemini', 'qwen'), default='qwen',
                   help='qwen (por defecto, local) o gemini (Antigravity; si falla, qwen)')
    a = p.parse_args()
    global MODELO
    MODELO = a.modelo
    items = json.loads(Path(a.lote).read_text(encoding='utf-8')) if a.lote else [
        {k: v for k, v in vars(a).items() if k in ('tipo', 'prompt', 'salida', 'negativo', 'semilla', 'referencia', 'fuerza') and v is not None}]
    for it in items:
        if it.get('referencia'):
            it['referencia'] = str(Path(it['referencia']).resolve())
    hacer = [it for it in items if a.forzar or not ruta_salida(it).exists()]
    for it in items:
        if it not in hacer:
            print(f'= {ruta_salida(it).name} ya existe (usa --forzar para rehacer)')
    (con_gemini if MODELO == 'gemini' else con_qwen)(hacer)


main()
