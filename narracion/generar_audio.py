import argparse
import asyncio
import base64
import contextlib
import json
import os
import re
import subprocess
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

import edge_tts
from pedalboard import Compressor, Distortion, Limiter, LowpassFilter, LowShelfFilter, Pedalboard, PitchShift, Reverb
from pedalboard.io import AudioFile

VOCES = {
    "es-CO": "es-CO-GonzaloNeural",
    "es-MX": "es-MX-JorgeNeural",
    "es-ES": "es-ES-AlvaroNeural",
}


ESTILOS = {
    "normal": {"rate": "+0%", "pitch": "+0Hz", "efectos": None},
    "epico": {"rate": "-12%", "pitch": "-30Hz", "efectos": {"semitonas": 0, "drive_db": 8, "brillo_hz": 4500, "reverb": 0.18}},
    "villano": {"rate": "-16%", "pitch": "-45Hz", "efectos": {"semitonas": -2, "drive_db": 14, "brillo_hz": 3200, "reverb": 0.25}},
}


_UNIDADES = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece",
             "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés",
             "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"]
_DECENAS = {3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa"}
_ENLACES = {"por", "a", "de", "o", "y", "en", "con", "si", "que", "al", "del", "el", "la", "los", "las", ""}


def numero_en_palabras(n):
    if n < 30:
        return _UNIDADES[n]
    if n < 100:
        d, u = divmod(n, 10)
        return _DECENAS[d] + (f" y {_UNIDADES[u]}" if u else "")
    return str(n)


def para_voz(texto):
    """El TTS lee mal cifras y signos: escribe todo en palabras («−1» → «menos uno», «1-4» → «de uno a cuatro», «16+» → «dieciséis o más», «d20» → «dado de veinte»)."""
    t = texto.replace("\u2212", "-").replace("\u2013", "-")

    def dado(m):
        n = int(m[2]) if m[2] else 1
        cuerpo = f"{numero_en_palabras(n) if n > 1 else 'un'} {'dados' if n > 1 else 'dado'} de {numero_en_palabras(int(m[3]))}"
        return ("más " if m[1] else "") + cuerpo

    # Notación de dados: «d20» → «dado de veinte», «2d6» → «dos dados de seis», «+1d4» → «más un dado de cuatro»
    t = re.sub(r"(?<![\w])(\+)?(?:un\s+)?(\d*)d(\d+)(?![\w])", dado, t)
    t = re.sub(r"(?<![\w])(\d+)\s*-\s*(\d+)(?![\w])", lambda m: f"de {numero_en_palabras(int(m[1]))} a {numero_en_palabras(int(m[2]))}", t)
    t = re.sub(r"(\d+)\s*\+", lambda m: f"{numero_en_palabras(int(m[1]))} o más", t)
    t = re.sub(r"(?<![\w])-(\d+)", lambda m: f"menos {numero_en_palabras(int(m[1]))}", t)
    t = re.sub(r"(?<![\w])\+(\d+)", lambda m: f"más {numero_en_palabras(int(m[1]))}", t)

    def suelto(m):
        n, resto = int(m[1]), t[m.end():]
        if n == 1 and not t[:m.start()].rstrip().endswith(("menos", "más")):
            sig = re.match(r"\s*([\wáéíóúñ]*)", resto)[1].lower()
            if sig not in _ENLACES:
                return "una" if sig.endswith(("a", "as")) and sig not in {"punto"} else "un"
        return numero_en_palabras(n)

    return re.sub(r"(?<![\w])(\d+)(?![\w])", suelto, t)


def texto_de(carta):
    """Texto que se narra: la descripción y, si la carta tiene habilidades (enemigos), también cada una."""
    texto = carta.get("descripcion")
    if not texto:
        return None
    habilidades = " ".join(f"Habilidad, {h['nombre']}. {h['descripcion']}" for h in carta.get("habilidades", []))
    if carta.get("reaccion"):  # PNJ: reacción y trato en vez de habilidades
        habilidades += f" Reacción, {carta['reaccion']['nombre']}. {carta['reaccion']['descripcion']}"
    if carta.get("trato"):
        habilidades += f" Trato, {carta['trato']['via']}. {carta['trato']['descripcion']}"
    if carta.get("trato_taberna"):
        habilidades += f" Trato en la taberna, {carta['trato_taberna']['via']}. {carta['trato_taberna']['descripcion']}"
    return para_voz(f"{texto} {habilidades}".strip())


def procesar(entrada, salida, efectos):
    with AudioFile(str(entrada)) as archivo:
        audio = archivo.read(archivo.frames)
        sample_rate = archivo.samplerate
    # Distorsión y filtro de brillo para la aspereza y oscuridad; reverb para el ambiente.
    cadena = [PitchShift(semitones=efectos["semitonas"])] if efectos["semitonas"] else []
    cadena += [
        LowShelfFilter(cutoff_frequency_hz=180, gain_db=5),
        Compressor(threshold_db=-18, ratio=4),
        Distortion(drive_db=efectos["drive_db"]),
        LowpassFilter(cutoff_frequency_hz=efectos["brillo_hz"]),
        Reverb(room_size=0.6, wet_level=efectos["reverb"], dry_level=0.85),
        Limiter(threshold_db=-1),
    ]
    tablero = Pedalboard(cadena)
    procesado = tablero(audio, sample_rate)
    with AudioFile(str(salida), "w", sample_rate, procesado.shape[0]) as archivo_salida:
        archivo_salida.write(procesado)


# Motor por defecto: VoxCPM2 servido por nano-vllm en Docker (narracion/nano-vllm/), clonando siempre la misma voz
# narradora (narracion/voz/narradora.wav + narradora.txt con su texto). Para cambiar de voz basta sustituir esos dos archivos.
VOZ_REF = Path(__file__).parent / "voz"
COMPOSE = Path(__file__).parent / "nano-vllm" / "docker-compose.yml"
SERVIDOR = "http://127.0.0.1:8090"
LOTE = 8  # peticiones simultáneas; igual a NANOVLLM_SERVERPOOL_MAX_NUM_SEQS del compose
INTENTOS = 3  # si un audio sale con una duración imposible para su texto, se repite con otra semilla


def con_sonido(voz, sample_rate, ruta, hueco=0.4, fundido=1.2, db=-3.0):
    """Pone un efecto de sonido (aullido, rugido…) AL INICIO, antes de la narración: entrada suave, volumen un poco por debajo del pico de la voz, fundido final y `hueco` s de silencio antes de que empiece la voz."""
    import numpy as np

    with AudioFile(str(ruta)) as archivo:
        efecto = archivo.resampled_to(sample_rate).read(int(archivo.duration * sample_rate) + 1)
    efecto = efecto.mean(axis=0).astype("float32")
    efecto *= (float(np.max(np.abs(voz))) * 10 ** (db / 20)) / (float(np.max(np.abs(efecto))) or 1.0)
    n = min(int(fundido * sample_rate), len(efecto))
    efecto[-n:] *= np.linspace(1.0, 0.0, n, dtype="float32")
    corto = min(int(0.05 * sample_rate), len(efecto))
    efecto[:corto] *= np.linspace(0.0, 1.0, corto, dtype="float32")  # entrada suave: sin chasquido
    return np.concatenate([efecto, np.zeros(int(hueco * sample_rate), dtype="float32"), voz])


def pedir(ruta, cuerpo=None):
    """Petición al servidor de voz. Devuelve (bytes, cabeceras)."""
    datos = None if cuerpo is None else json.dumps(cuerpo).encode()
    peticion = urllib.request.Request(SERVIDOR + ruta, datos, {"Content-Type": "application/json"})
    with urllib.request.urlopen(peticion, timeout=600) as respuesta:
        return respuesta.read(), respuesta.headers


def servidor_listo():
    try:
        pedir("/ready")
        return True
    except OSError:
        return False


@contextlib.contextmanager
def servidor_voz():
    """Deja el servidor en marcha; si lo arrancó esta función, lo apaga al terminar (libera la GPU)."""
    if servidor_listo():
        yield
        return
    for carpeta in ("cache", "hf"):  # si las crea Docker quedan como root
        (Path.home() / "ia" / "voxcpm-docker" / carpeta).mkdir(parents=True, exist_ok=True)
    entorno = {**os.environ, "VOZ_UID": str(os.getuid()), "VOZ_GID": str(os.getgid())}
    compose = ["docker", "compose", "-f", str(COMPOSE)]
    print("Arrancando el servidor de voz (nano-vllm en Docker)…", flush=True)
    try:
        subprocess.run([*compose, "up", "-d"], env=entorno, check=True)
        limite = time.time() + 900  # la primera vez descarga imagen y modelo
        while not servidor_listo():
            estado = subprocess.run([*compose, "ps", "-a", "--format", "{{.State}}"], env=entorno, capture_output=True, text=True).stdout
            if "exited" in estado or time.time() > limite:
                subprocess.run([*compose, "logs", "--tail", "30"], env=entorno)
                raise SystemExit("El servidor de voz no arrancó. ¿La GPU está libre (ComfyUI apagado)? Ver el registro de arriba.")
            time.sleep(3)
        yield
    finally:
        subprocess.run([*compose, "down"], env=entorno)


def sintetizar(texto, referencia):
    """Audio (float32 mono) y frecuencia de un texto. Repite con otra semilla si la duración no cuadra con el texto."""
    import numpy as np

    minimo, maximo = len(texto) / 30, len(texto) / 6 + 5  # segundos razonables
    mejor = None
    for intento in range(INTENTOS):
        datos, cabeceras = pedir("/generate", {"target_text": texto, "cfg_value": 2.0, "seed": 1234 + intento,
                                               "response_format": "pcm", **referencia})
        frecuencia = int(cabeceras["X-Audio-Sample-Rate"])
        onda = np.frombuffer(datos, dtype="<i2").astype("float32") / 32768
        segundos = len(onda) / frecuencia
        desvio = max(minimo - segundos, segundos - maximo, 0)
        if mejor is None or desvio < mejor[0]:
            mejor = (desvio, onda, frecuencia)
        if desvio == 0:
            break
    if mejor[0] or not len(mejor[1]):
        print(f"OJO, duración rara (escúchalo): «{texto[:60]}…»", flush=True)
    return mejor[1], mejor[2]


def generar_narrador(cartas, carpeta_salida, base, al_terminar=None):
    """Narra con la voz de referencia en lotes de LOTE. `cartas` puede traer su propia carpeta en `_carpeta`."""
    trabajos = []
    for carta in cartas:
        texto = texto_de(carta)
        if texto:
            trabajos.append((carta, Path(carta.get("_carpeta", carpeta_salida)), texto))
    if not trabajos:
        return
    with servidor_voz():
        wav = base64.b64encode((VOZ_REF / "narradora.wav").read_bytes()).decode()
        latentes = json.loads(pedir("/encode_latents", {"wav_base64": wav, "wav_format": "wav"})[0])["prompt_latents_base64"]
        referencia = {
            "prompt_latents_base64": latentes,
            "prompt_text": (VOZ_REF / "narradora.txt").read_text(encoding="utf-8").strip(),
            "ref_audio_latents_base64": latentes,
        }

        def narrar(trabajo):
            carta, carpeta, texto = trabajo
            voz, sample_rate = sintetizar(texto, referencia)
            carpeta.mkdir(parents=True, exist_ok=True)
            ruta = carpeta / f"{carta['id']}.mp3"
            if carta.get("sonido"):  # ruta relativa a la carpeta del JSON
                voz = con_sonido(voz, sample_rate, base / carta["sonido"])
            temporal = ruta.with_name(f"{ruta.stem}.parcial.mp3")  # nunca deja un mp3 a medias en su sitio
            with AudioFile(str(temporal), "w", sample_rate, 1, quality="128 kbps") as salida_audio:
                salida_audio.write(voz.reshape(1, -1))
            temporal.replace(ruta)
            return ruta

        fallos = 0
        with ThreadPoolExecutor(LOTE) as hilos:
            for futuro in as_completed([hilos.submit(narrar, t) for t in trabajos]):
                try:
                    ruta = futuro.result()
                except Exception as error:  # los demás siguen; el fallido queda pendiente
                    fallos += 1
                    print(f"FALLÓ un audio: {error}", flush=True)
                    continue
                print(f"Generado: {ruta}", flush=True)
                if al_terminar:  # en el hilo principal: la lista de pendientes no se pisa
                    al_terminar([ruta])
        if fallos:
            raise SystemExit(f"{fallos} audios sin generar; vuelve a ejecutar el comando.")


async def generar(cartas, voz, estilo, carpeta_salida):
    carpeta_salida.mkdir(parents=True, exist_ok=True)
    config = ESTILOS[estilo]
    for carta in cartas:
        texto = texto_de(carta)
        if not texto:
            continue
        ruta = carpeta_salida / f"{carta['id']}.mp3"
        comunicado = edge_tts.Communicate(texto, voz, rate=config["rate"], pitch=config["pitch"])
        if config["efectos"]:
            bruto = ruta.with_name(f"{ruta.stem}.bruto.mp3")
            await comunicado.save(str(bruto))
            procesar(bruto, ruta, config["efectos"])
            bruto.unlink()
        else:
            await comunicado.save(str(ruta))
        print(f"Generado: {ruta}")


# ---------- Borradores: voz rápida para probar, y lista de lo que falta pasar a la narradora definitiva ----------
PENDIENTES = Path(__file__).parent / "pendientes-voz-final.json"
VOZ_BORRADOR = "es-ES-ElviraNeural"  # edge-tts: rápida (≈1 s por audio), solo para revisar; la definitiva es VoxCPM2


def leer_pendientes():
    return json.loads(PENDIENTES.read_text(encoding="utf-8"))["pendientes"] if PENDIENTES.exists() else []


def escribir_pendientes(lista):
    lista = sorted(lista, key=lambda p: p["ruta"])
    PENDIENTES.write_text(json.dumps({"pendientes": lista}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def anotar_borradores(cartas, salida, base):
    """Añade (o actualiza) en la lista de pendientes los audios generados con la voz de borrador."""
    lista = {p["ruta"]: p for p in leer_pendientes()}
    for carta in cartas:
        texto = texto_de(carta)
        ruta = salida / f"{carta['id']}.mp3"
        if texto and ruta.exists():
            p = {"ruta": str(ruta), "id": carta["id"], "texto": texto}
            if carta.get("sonido"):
                p["sonido"] = str(base / carta["sonido"])
            lista[str(ruta)] = p
    escribir_pendientes(list(lista.values()))
    print(f"Pendientes de voz final: {len(lista)} (narracion/{PENDIENTES.name})")


def quitar_pendientes(rutas):
    lista = leer_pendientes()
    quedan = [p for p in lista if p["ruta"] not in {str(r) for r in rutas}]
    if len(quedan) != len(lista):
        escribir_pendientes(quedan)


def generar_final():
    """Regenera con la voz narradora (VoxCPM2) todos los borradores pendientes y los quita de la lista."""
    lista = leer_pendientes()
    if not lista:
        print("No hay audios pendientes de voz final.")
        return
    cartas = []
    for p in lista:
        carta = {"id": p["id"], "descripcion": p["texto"], "_carpeta": str(Path(p["ruta"]).parent)}
        if p.get("sonido"):
            carta["sonido"] = p["sonido"]
        cartas.append(carta)
    print(f"Voz final para {len(lista)} audios …", flush=True)
    generar_narrador(cartas, Path("."), Path("."), al_terminar=quitar_pendientes)  # se puede retomar
    print(f"Quedan pendientes: {len(leer_pendientes())}")


def main():
    parser = argparse.ArgumentParser(description="Genera narraciones (mp3) de las cartas con VoxCPM2 (voz clonada de narracion/voz/) o edge-tts.")
    parser.add_argument("archivo", type=Path, nargs="?", help="JSON con una lista 'cartas' (clases), 'mapas' o 'enemigos' (public/enemigos/enemigos.json) o 'pnj' (public/pnj/pnj.json)")
    parser.add_argument("--id", help="ID de la carta a narrar (por defecto, todas)")
    parser.add_argument("--motor", choices=["voxcpm", "edge"], default="voxcpm", help="voxcpm (por defecto): voz clonada de narracion/voz/; edge: edge-tts")
    parser.add_argument("--acento", choices=VOCES, default="es-CO", help="Solo motor edge")
    parser.add_argument("--voz", help="Solo motor edge. Voz exacta de edge-tts (sustituye a --acento), p. ej. es-ES-ElviraNeural")
    parser.add_argument("--estilo", choices=ESTILOS, default="epico", help="Solo motor edge")
    parser.add_argument("--salida", type=Path, help="Carpeta de salida (por defecto, narraciones/ junto al JSON)")
    parser.add_argument("--borrador", action="store_true", help=f"Voz rápida de prueba ({VOZ_BORRADOR}); anota cada audio en narracion/{PENDIENTES.name}")
    parser.add_argument("--final", action="store_true", help="Regenera con la voz narradora (VoxCPM2) todos los borradores pendientes")
    args = parser.parse_args()

    if args.final:
        return generar_final()
    if not args.archivo:
        parser.error("falta el JSON de entrada")
    crudo = json.loads(args.archivo.read_text(encoding="utf-8"))
    cartas = crudo.get("cartas") or crudo.get("mapas") or crudo.get("pnj") or crudo["enemigos"]
    if args.id:
        cartas = [c for c in cartas if c["id"] == args.id]
        if not cartas:
            raise SystemExit(f"No se encontró la carta '{args.id}'")

    salida = args.salida or args.archivo.parent / "narraciones"
    if args.borrador:
        asyncio.run(generar(cartas, VOZ_BORRADOR, "normal", salida))
        anotar_borradores(cartas, salida, args.archivo.parent)
    elif args.motor == "voxcpm":
        generar_narrador(cartas, salida, args.archivo.parent)
        quitar_pendientes([salida / f"{c['id']}.mp3" for c in cartas])
    else:
        asyncio.run(generar(cartas, args.voz or VOCES[args.acento], args.estilo, salida))

    # Enlaza el audio en el JSON (ruta relativa a la carpeta de la clase) justo tras `descripcion`
    if not args.salida:
        for carta in cartas:
            if carta.get("descripcion") and (salida / f"{carta['id']}.mp3").exists():
                nueva = {}
                for k, v in carta.items():
                    if k != "narracion":
                        nueva[k] = v
                    if k == "descripcion":
                        nueva["narracion"] = f"narraciones/{carta['id']}.mp3"
                carta.clear()
                carta.update(nueva)
        args.archivo.write_text(json.dumps(crudo, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
