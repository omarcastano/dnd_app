"""Juega los enigmas del libro de campañas en modo historia (make probar-enigmas).

Para cada enigma de public/mapas/campanas.json abre la campaña y el capítulo en el navegador, pulsa «Abrir enigma» y:
  1. comprueba que el tablero no se da por resuelto solo y que no delata la solución (sin texto descifrado en vivo,
     sin cifras «cumplidas», sin avisos de error en rojo);
  2. en el primero de cada tipo, juega «a lo bruto» (tanteo sin pensar) y comprueba que NO se llega: el enigma no
     se resuelve y, donde hay límite, se agota;
  3. resuelve el enigma con un solucionador (como lo haría un equipo que piensa) y comprueba que «Comprobar» lo acepta;
  4. comprueba que «Comprobar» con una respuesta mala gasta un intento del equipo.
Usa el Chrome del sistema como pruebas/probar.py. Sale con código 1 si algo falla.
"""
import functools
import itertools
import json
import random
import re
import socketserver
import sys
import threading
import unicodedata
from collections import deque
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from probar import PUBLICO, Silencioso, navegador  # noqa: E402

CAMPANAS = json.loads((PUBLICO / "mapas" / "campanas.json").read_text(encoding="utf-8"))["campanas"]
for _c in CAMPANAS:  # los capítulos con guion aparte (mapas/guiones/*.json) se mezclan como hace mapas.js
    for _e in _c["escenarios"]:
        if _e.get("guion"):
            _e.update({k: v for k, v in json.loads((PUBLICO / "mapas" / _e["guion"]).read_text(encoding="utf-8")).items() if k != "_acerca"})
# Enigmas que existen (tienda/js/datos/puzzles.js); los demás capítulos aún no tienen el suyo construido
EXISTENTES = set(re.findall(r'id: "([a-z]+)"', (PUBLICO / "tienda" / "js" / "datos" / "puzzles.js").read_text(encoding="utf-8")))
A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
DIRS = [(1, 0), (-1, 0), (0, 1), (0, -1)]
fallos = []


def afirmar(cond, texto):
    print(f"   {'ok ' if cond else 'MAL'} {texto}")
    if not cond:
        fallos.append(texto)


def normalizar(t):
    t = unicodedata.normalize("NFD", str(t).upper())
    return re.sub(r"\s+", " ", re.sub(r"[^A-Z ]", " ", t)).strip()


# ---------- navegación ----------
def abrir(nav, url, ci, ei, pi, eid):
    ctx = nav.new_context(viewport={"width": 1280, "height": 900}, locale="es-ES", reduced_motion="reduce")
    p = ctx.new_page()
    errores = []
    p.on("pageerror", lambda e: errores.append(str(e)))
    p.on("console", lambda m: m.type == "error" and not m.text.startswith("Failed to load resource") and errores.append(m.text))
    p.goto(url, wait_until="networkidle")
    p.click('.tab-btn[data-tab="mapas"]')
    p.wait_for_selector(f'[data-abrir-campana="{ci}"]')
    p.click(f'[data-abrir-campana="{ci}"]')
    p.wait_for_timeout(200)
    if isinstance(pi, str):  # capítulo por escenas: se deja el recorrido en la escena del enigma
        clave = f"taberna:mapas:{CAMPANAS[ci]['id']}:{ei + 1}:aventura"
        p.evaluate("([k, v]) => localStorage.setItem(k, v)", [clave, json.dumps({"pasos": [{"e": pi, "o": None}], "fase": 0})])
    p.locator(f'#mapas-campanas [data-pagina="{ei + 1}"]').first.click()
    p.wait_for_timeout(300)
    sel = f'[data-enigma-escena="{pi}"]' if isinstance(pi, str) else f'[data-enigma-paso="{pi}"]'
    p.click(f'#mapas-campanas .boton-enigma[data-enigma="{eid}"]{sel}')
    p.wait_for_selector(f"#view-{eid}.modo-historia")
    p.wait_for_timeout(300)
    return ctx, p, errores


def vista(p, eid):
    return f"#view-{eid}"


def intentos(p, eid):
    return p.locator(f"{vista(p, eid)} .historia-intentos .intento:not(.gastado)").count()


def exito(p, eid):
    return p.locator(f"#view-{eid}.historia-exito").count() == 1


def fallado(p, eid):
    return p.locator(f"#view-{eid}.historia-fallo").count() == 1


def comprobar(p, boton):
    p.click(boton)
    p.wait_for_timeout(150)


def leer_tabla(p, sel):
    """Filas de la tabla como listas de dicts {cls, txt, r, c}."""
    return p.evaluate("""sel => [...document.querySelectorAll(sel + ' tr')].map(tr => [...tr.children].map(td => ({
        cls: td.className, txt: td.textContent.trim(), r: td.dataset.r ?? null, c: td.dataset.c ?? null })))""", sel)


def resolver_lightsout(g):
    n = len(g)
    mejor = None
    for primera in itertools.product([0, 1], repeat=n):
        e = [row[:] for row in g]
        pulsos = []

        def pulsar(r, c):
            for dr, dc in [(0, 0)] + DIRS:
                rr, cc = r + dr, c + dc
                if 0 <= rr < n and 0 <= cc < n:
                    e[rr][cc] ^= 1
            pulsos.append((r, c))

        for c, x in enumerate(primera):
            if x:
                pulsar(0, c)
        for r in range(1, n):
            for c in range(n):
                if e[r - 1][c]:
                    pulsar(r, c)
        if not any(any(f) for f in e) and (mejor is None or len(pulsos) < len(mejor)):
            mejor = pulsos
    return mejor


# ---------- jugadores por enigma ----------
def jugar_cipher(p, en, primero):
    v = vista(p, "cipher")
    afirmar(p.locator(f"{v} #decryptedText").count() == 0, "el cifrado no muestra texto descifrado en vivo")
    cif = p.inner_text(f"{v} .cipher-pagina.izquierda .cipher-text").strip()
    mensaje = normalizar(en["mensaje"])
    if primero:
        # tanteo: girar el dial las 26 posiciones no lee nada ni resuelve
        for _ in range(26):
            p.click(f'{v} [data-cif-desp="1"]')
        texto = normalizar(p.inner_text(v))
        afirmar(mensaje not in texto, "girar el dial entero no muestra el mensaje en claro")
        afirmar(not exito(p, "cipher") and intentos(p, "cipher") == 3, "girar el dial no resuelve ni gasta intentos")
        comprobar(p, "#cipherCheck")
        afirmar(intentos(p, "cipher") == 3, "Comprobar sin respuesta no gasta intento")
    p.fill(f"{v} #cipherRespuesta", "FARO DEL NORTE")
    comprobar(p, "#cipherCheck")
    afirmar(intentos(p, "cipher") == 2 and not exito(p, "cipher"), "respuesta mala gasta un intento")
    # como un equipo: buscar la palabra conocida entre las cifradas de su tamaño y deducir el salto
    conocida = re.findall(r"\b[A-Z]{3,}\b", en["pista_clave"])
    conocida = [w for w in conocida if w in mensaje.split()][0]
    salto = None
    for w in cif.split():
        if len(w) == len(conocida):
            d = (A.index(w[0]) - A.index(conocida[0])) % 26
            if "".join(A[(A.index(ch) - d) % 26] for ch in w) == conocida:
                salto = d
                break
    afirmar(salto == en["desplazamiento"] % 26, f"la palabra conocida «{conocida}» da el salto {salto}")
    claro = "".join(A[(A.index(ch) - salto) % 26] if ch in A else ch for ch in cif)
    afirmar(claro == mensaje, "con ese salto el libro se lee entero")
    p.fill(f"{v} #cipherRespuesta", en["respuesta"].lower())
    comprobar(p, "#cipherCheck")
    afirmar(exito(p, "cipher"), f"«{en['respuesta']}» se acepta con Comprobar")


def jugar_lightsout(p, en, primero, abrir_otro):
    v = vista(p, "lightsout")
    filas = leer_tabla(p, "#lightsBoard")
    g = [[1 if " on" in td["cls"] else 0 for td in fila] for fila in filas]
    afirmar(len(g) == 5, "Lights Out en historia es 5×5")
    info = p.inner_text("#lightsInfo")
    limite = int(re.search(r"de (\d+)", info).group(1))
    minimo = int(re.search(r"Mínimo posible: (\d+)", info).group(1))
    afirmar(limite == minimo + 3, f"límite de pulsaciones = mínimo + 3 ({limite})")
    # señalar no gasta
    p.click("#lightsPlan")
    p.click('#lightsBoard [data-r="0"][data-c="0"]')
    p.click("#lightsPlan")
    afirmar("Pulsaciones: 0 de" in p.inner_text("#lightsInfo"), "señalar runas no gasta pulsaciones")
    comprobar(p, "#lightsCheck")
    afirmar(intentos(p, "lightsout") == 2, "Comprobar con luces encendidas gasta un intento")
    sol = resolver_lightsout(g)
    afirmar(sol is not None and len(sol) == minimo, f"el solucionador encuentra el mínimo ({minimo})")
    for r, c in sol:
        p.click(f'#lightsBoard [data-r="{r}"][data-c="{c}"]')
    afirmar(not exito(p, "lightsout"), "apagarlas todas no lo da por resuelto sin Comprobar")
    comprobar(p, "#lightsCheck")
    afirmar(exito(p, "lightsout"), "la solución se acepta con Comprobar")
    if primero:
        ctx2, p2, _ = abrir_otro()
        random.seed(1)
        for _ in range(limite + 1):
            p2.click(f'#lightsBoard [data-r="{random.randrange(5)}"][data-c="{random.randrange(5)}"]')
        afirmar(fallado(p2, "lightsout") and not exito(p2, "lightsout"), "tocar al azar agota las pulsaciones y falla")
        ctx2.close()


def resolver_hitori(v):
    """Casillas a tachar (r, c) de un Hitori con solución única, por vuelta atrás como lo haría un equipo con paciencia."""
    n = len(v)
    s = [[False] * n for _ in range(n)]

    def conectadas():
        libres = [(r, c) for r in range(n) for c in range(n) if not s[r][c]]
        visto, pila = {libres[0]}, [libres[0]]
        while pila:
            r, c = pila.pop()
            for dr, dc in DIRS:
                q = (r + dr, c + dc)
                if 0 <= q[0] < n and 0 <= q[1] < n and not s[q[0]][q[1]] and q not in visto:
                    visto.add(q)
                    pila.append(q)
        return len(visto) == len(libres)

    def choca(r, c):
        if s[r][c]:
            return (r > 0 and s[r - 1][c]) or (c > 0 and s[r][c - 1])
        return any(not s[r][k] and v[r][k] == v[r][c] for k in range(c)) or any(not s[k][c] and v[k][c] == v[r][c] for k in range(r))

    def rec(i):
        if i == n * n:
            return conectadas()
        r, c = divmod(i, n)
        for tachar in (False, True):
            s[r][c] = tachar
            if not choca(r, c) and rec(i + 1):
                return True
        s[r][c] = False
        return False

    return [(r, c) for r in range(n) for c in range(n) if s[r][c]] if rec(0) else None


def jugar_hitori(p, en, primero):
    v = vista(p, "hitori")
    filas = leer_tabla(p, "#hitoriBoard")
    g = [[int(td["txt"]) for td in fila] for fila in filas]
    afirmar(len(g) == 7 and all(len(f) == 7 for f in g), "Hitori en historia es 7×7")
    afirmar(p.locator(f"{v} #hitoriNew").is_hidden(), "en historia no se puede pedir otro tablero")
    if primero:
        # tanteo: tachar a lo loco no marca errores en rojo ni lo da por resuelto
        random.seed(3)
        for _ in range(14):
            p.click(f'#hitoriBoard [data-r="{random.randrange(7)}"][data-c="{random.randrange(7)}"]')
        cls = " ".join(td["cls"] for fila in leer_tabla(p, "#hitoriBoard") for td in fila)
        afirmar("repetido" not in cls and "error" not in cls, "tachar al azar no delata repetidos ni tachadas pegadas")
        afirmar(not exito(p, "hitori"), "tachar al azar no lo da por resuelto")
    comprobar(p, "#hitoriCheck")
    afirmar(intentos(p, "hitori") == 2 and not exito(p, "hitori"), "Comprobar con un tablero malo gasta un intento")
    p.click("#hitoriReset")
    sol = resolver_hitori(g)
    afirmar(sol is not None, "el solucionador encuentra la solución")
    for r, c in sol or []:
        p.click(f'#hitoriBoard [data-r="{r}"][data-c="{c}"]')
    afirmar(not exito(p, "hitori"), "tachar la solución no la da por buena sin Comprobar")
    comprobar(p, "#hitoriCheck")
    afirmar(exito(p, "hitori"), "la solución se acepta con Comprobar")


def jugar_polvora(p, en, primero):
    v = vista(p, "polvora")
    pistas = p.evaluate("""() => [...document.querySelectorAll('#polvoraPistas li')].map(li => ({
        carga: li.dataset.carga.split(',').map(Number), chispa: +li.dataset.chispa, humo: +li.dataset.humo }))""")
    afirmar(5 <= len(pistas) <= 7, f"hay entre 5 y 7 apuntes ({len(pistas)})")
    afirmar(all(q["chispa"] <= 2 for q in pistas), "ningún apunte casi regala la carga")
    afirmar(p.locator(f"{v} #polvoraNew").is_hidden(), "en historia no se puede pedir otra carga")

    def encaja(c, q):
        chispa = sum(a == b for a, b in zip(c, q["carga"]))
        return chispa == q["chispa"] and len(set(c) & set(q["carga"])) - chispa == q["humo"]
    sols = [c for c in itertools.permutations(range(7), 5) if all(encaja(c, q) for q in pistas)]
    afirmar(len(sols) == 1, f"los apuntes dejan una sola carga ({len(sols)})")

    def cargar_canon(c):
        p.click("#polvoraReset")
        for s in c:
            p.click(f'#polvoraSacos [data-saco="{s}"]')
    comprobar(p, "#polvoraCheck")
    afirmar(intentos(p, "polvora") == 3, "disparar con el cañón a medias no gasta intento")
    if primero:
        mala = next(c for c in itertools.permutations(range(7), 5) if c != sols[0])
        cargar_canon(mala)
        comprobar(p, "#polvoraCheck")
        afirmar(intentos(p, "polvora") == 2 and not exito(p, "polvora"), "una carga mala gasta un intento")
    cargar_canon(sols[0])
    afirmar(not exito(p, "polvora"), "cargar la solución no la da por buena sin disparar")
    comprobar(p, "#polvoraCheck")
    afirmar(exito(p, "polvora"), "la carga buena se acepta")


def main():
    servidor = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(Silencioso, directory=str(PUBLICO)))
    servidor.daemon_threads = True
    threading.Thread(target=servidor.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{servidor.server_address[1]}/mesa-k7q2.html"
    vistos = set()
    with sync_playwright() as pw:
        ruta = navegador()
        nav = pw.chromium.launch(executable_path=ruta, headless=True) if ruta else pw.chromium.launch(headless=True)
        for ci, camp in enumerate(CAMPANAS):
            for ei, esc in enumerate(camp["escenarios"]):
                lugares = list(enumerate(esc.get("pasos", []))) + list((esc.get("escenas") or {}).items())
                for pi, paso in lugares:
                    en = paso.get("enigma")
                    if not en:
                        continue
                    eid = en["id"]
                    if eid not in EXISTENTES:  # capítulos cuyo enigma aún no está construido
                        continue
                    primero = eid not in vistos
                    vistos.add(eid)
                    donde = f"paso {pi + 1}" if isinstance(pi, int) else f"escena {pi}"
                    print(f"· {camp['id']} / capítulo {ei + 1} / {donde}: {eid} — {en.get('titulo', '')}")
                    otro = functools.partial(abrir, nav, url, ci, ei, pi, eid)
                    ctx, p, errores = otro()
                    try:
                        afirmar(not exito(p, eid), "al abrirlo no aparece resuelto")
                        jugador = globals()[f"jugar_{eid}"]
                        if eid == "lightsout":
                            jugador(p, en, primero, lambda: otro())
                        else:
                            jugador(p, en, primero)
                    except Exception as e:  # noqa: BLE001
                        afirmar(False, f"{eid}: excepción {e}")
                    afirmar(not errores, f"sin errores de consola {errores if errores else ''}")
                    ctx.close()
        nav.close()
    servidor.shutdown()
    print(f"\n{'TODO BIEN' if not fallos else f'{len(fallos)} FALLOS'}")
    for f in fallos:
        print("  -", f)
    sys.exit(1 if fallos else 0)


if __name__ == "__main__":
    main()
