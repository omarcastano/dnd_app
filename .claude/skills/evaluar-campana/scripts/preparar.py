"""Prepara la «mesa de prueba» de un capítulo: una carpeta autocontenida con TODO lo que el máster ve en la app,
para que un evaluador sin acceso al repositorio la juegue.

Un script pulsa los botones de la app real (Playwright + Chrome del sistema); el revisor NO juega: solo lee. Los
combates se dan por ganados y los enigmas no se abren (basta «superado» o «fallado»). El texto de cada carta se copia
de la pantalla, sin repetir lo ya mostrado, y hay captura del mapa cuando aparece una letra nueva. El orden es en profundidad (opción A → sus opciones → volver → B…) y se
cubren TODAS las transiciones «escena → opción» alcanzables; los capítulos en formato antiguo (pasos y decisiones)
recorren todas las ramas de cada decisión.

Uso (normalmente lo llama evaluar.py):
  .venv/bin/python .claude/skills/evaluar-campana/scripts/preparar.py <campaña-id> <capítulo n> <carpeta-salida>
"""
import functools, http.server, json, shutil, subprocess, sys, threading
from collections import deque
from pathlib import Path

RAIZ_REPO = Path(__file__).resolve().parents[4]
AQUI = Path(__file__).resolve().parent
PUBLIC = RAIZ_REPO / "public"
LETRAS = "ABCDEFGHIJ"
MAX_ESTADOS = 600_000   # tope de la búsqueda de transiciones que solo salen en ciertos órdenes
MAX_BLOQUE = 28_000     # caracteres por archivo de partida: que cada uno se pueda leer entero
ANCHO_CAPTURA = 600     # px: suficiente para ver las letras y barato de leer


def leer_json(ruta):
    return json.loads(Path(ruta).read_text(encoding="utf-8"))


def campanas():
    """Campañas con los guiones ya mezclados, como las carga la app."""
    datos = leer_json(PUBLIC / "mapas/campanas.json")["campanas"]
    for c in datos:
        for e in c["escenarios"]:
            if e.get("guion"):
                e.update({k: v for k, v in leer_json(PUBLIC / "mapas" / e["guion"]).items() if k != "_acerca"})
    return datos


# ---------- Lógica del grafo de escenas (igual que mapas.js; se contrasta con la app en cada turno) ----------
def opciones(e, s):
    comunes = e.get("opciones_comunes", {})
    r = s.get("opciones", [])
    r = comunes[r]["opciones"] if isinstance(r, str) else r
    out = []
    for o in r:
        if "comunes" in o:
            out += [{**c, "si": c.get("si", []) + o.get("si", []), "salvo": c.get("salvo", []) + o.get("salvo", []), "comun": True}
                    for c in comunes[o["comunes"]]["opciones"]]
        else:
            out.append(o)
    return out


def marcar(e, marcas, sid):
    return marcas | {sid} | frozenset(e["escenas"][sid].get("marca", []))


def salidas(e, sid, m):
    """[(índice de opción o -1 si es `sigue`, opción o None, destino)] visibles con las marcas `m`."""
    s = e["escenas"][sid]
    if s.get("fin"):
        return []
    if s.get("sigue"):
        return [(-1, None, s["sigue"])]
    v, destinos = [], set()
    for i, o in enumerate(opciones(e, s)):
        if all(x in m for x in o.get("si", [])) and not any(x in m for x in o.get("salvo", [])) and not (o.get("comun") and o["va_a"] in destinos):
            destinos.add(o["va_a"]); v.append((i, o, o["va_a"]))
    return v


def clave(sid, o, destino):
    return (sid, destino, o["opcion"] if o else "(sigue)")


def planear(e):
    """Lista de turnos en orden de exploración. Cada turno: camino [(escena, índice elegido)…] hasta la escena nueva."""
    cubiertas, turnos = set(), []

    def explorar(camino, marcas, padre):
        pila = [(camino, marcas, padre, iter(salidas(e, camino[-1], marcas)))]
        while pila:
            camino, marcas, padre, it = pila[-1]
            sig = next(it, None)
            if sig is None:
                pila.pop(); continue
            i, o, destino = sig
            k = clave(camino[-1], o, destino)
            if k in cubiertas:
                continue
            cubiertas.add(k)
            nuevo = camino + [destino]
            m = marcar(e, marcas, destino)
            t = {"camino": nuevo, "indices": padre["indices"] + [i], "marcas": m, "padre": padre["n"], "opcion": k, "n": len(turnos) + 1, "salto": None}
            turnos.append(t)
            pila.append((nuevo, m, t, iter(salidas(e, destino, m))))

    ini = e["inicio"]
    m0 = marcar(e, frozenset(), ini)
    raiz = {"camino": [ini], "indices": [], "marcas": m0, "padre": None, "opcion": None, "n": 1, "salto": None}
    turnos.append(raiz)
    explorar([ini], m0, raiz)

    # Transiciones que solo aparecen tras hacer las cosas en otro orden: se llega por el camino más corto.
    cola, vistos, pendientes = deque([(ini, m0, ([ini], []))]), {(ini, m0)}, {}
    while cola and len(vistos) < MAX_ESTADOS:
        sid, m, (camino, indices) = cola.popleft()
        for i, o, destino in salidas(e, sid, m):
            k = clave(sid, o, destino)
            if k not in cubiertas and k not in pendientes:
                pendientes[k] = (camino, indices, m, i, destino)
            m2 = marcar(e, m, destino)
            if (destino, m2) not in vistos:
                vistos.add((destino, m2)); cola.append((destino, m2, (camino + [destino], indices + [i])))
    for k, (camino, indices, m, i, destino) in pendientes.items():
        if k in cubiertas:
            continue
        cubiertas.add(k)
        m2 = marcar(e, m, destino)
        t = {"camino": camino + [destino], "indices": indices + [i], "marcas": m2, "padre": None, "opcion": k, "n": len(turnos) + 1, "salto": camino}
        turnos.append(t)
        explorar(t["camino"], m2, t)
    return turnos, cubiertas, len(vistos) >= MAX_ESTADOS


# ---------- Navegador ----------
class _Silencio(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


class App:
    def __init__(self, pw, ci, n):
        self.srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(_Silencio, directory=str(PUBLIC)))
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        self.nav = pw.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"), headless=True)
        self.p = self.nav.new_page(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
        self.errores = []
        self.p.on("pageerror", lambda x: self.errores.append(str(x)))
        self.p.goto(f"http://127.0.0.1:{self.srv.server_address[1]}/mesa-k7q2.html", wait_until="networkidle")
        self.p.evaluate("localStorage.clear()")
        self.p.click('.tab-btn[data-tab="mapas"]')
        self.p.click(f'[data-abrir-campana="{ci}"]')
        self.n = n
        self.abrir()

    def abrir(self):
        """(Re)dibuja la página del capítulo con lo que haya guardado."""
        self.p.locator(f'.libro-indice [data-pagina="{self.n}"]').click()
        self.p.locator(".libro-pagina .capitulo-cabecera").wait_for()

    def imagenes_listas(self, selector):
        self.p.wait_for_function("s => [...document.querySelectorAll(s + ' img')].every(i => i.complete)", arg=selector)

    def captura(self, selector, ruta):
        self.imagenes_listas(selector)
        self.p.locator(selector).first.screenshot(path=str(ruta), animations="disabled")
        from PIL import Image
        im = Image.open(ruta)
        if im.width > ANCHO_CAPTURA:
            im.resize((ANCHO_CAPTURA, round(im.height * ANCHO_CAPTURA / im.width)), Image.LANCZOS).save(ruta)

    def cerrar(self):
        self.nav.close(); self.srv.shutdown()


def pantalla_escena(app):
    return app.p.evaluate("""() => {
      const a = document.querySelector('[data-aventura]');
      const t = (s) => [...a.querySelectorAll(s)].map((x) => x.innerText.trim()).filter(Boolean);
      // La carta sin la lista de opciones (van aparte, una sola vez) ni el aviso fijo de las fichas
      const fuera = [...a.querySelectorAll('.aventura-lecturas, .aventura-opciones, .aventura-extras-titulo, .aventura-mesa-aviso, .aventura-lectura-decision .lectura-cabecera')];
      fuera.forEach((x) => { x.style.display = 'none'; });
      const carta = a.querySelector('.aventura-carta').innerText.trim();
      fuera.forEach((x) => { x.style.display = ''; });
      return {
        carta,
        contador: a.querySelector('.aventura-contador').innerText.trim(),
        corona: !!a.querySelector('.aventura-contador .fa-crown'),
        estados: t('.aventura-estados li'), leyenda: t('.puntos-leyenda li'),
        mesa: t('.mapas-bestia .titulo-enemigo').map((x) => x.split('\\n')[0]), faltan: t('.mapas-bestia-falta'),
        opciones: [...a.querySelectorAll('.aventura-opcion:not(.aventura-extra)')].map((b) => ({ letra: b.dataset.avRef, indice: Number(b.dataset.avOpcion), texto: b.querySelector('b').innerText, nota: b.querySelector('small')?.innerText ?? '' })),
        lecturas: [...a.querySelectorAll('.aventura-lecturas li')].slice(0, a.querySelectorAll('.aventura-opcion:not(.aventura-extra)').length).map((x) => x.innerText.replace(/^\\S+\\s*/, '').trim()),
        letras: [...a.querySelectorAll('.aventura-mapa .aventura-destino')].map((x) => ({ letra: x.dataset.avRef, x: parseFloat(x.style.left), y: parseFloat(x.style.top) })),
      };
    }""")


class Escritor:
    """Reparte los turnos en archivos que se pueden leer de una vez."""
    def __init__(self, carpeta):
        self.carpeta, self.bloques, self.actual = carpeta, 0, ""
        carpeta.mkdir(parents=True, exist_ok=True)

    def añadir(self, texto):
        if self.actual and len(self.actual) + len(texto) > MAX_BLOQUE:
            self.volcar()
        self.actual += texto + "\n"

    def volcar(self):
        if self.actual:
            self.bloques += 1
            (self.carpeta / f"bloque-{self.bloques:02d}.md").write_text(f"# Partida, bloque {self.bloques}\n\n{self.actual}", encoding="utf-8")
            self.actual = ""


def escribir_partes(carpeta, nombre, texto):
    """Escribe `nombre`.md, partido en `nombre`-1.md, -2.md… si no se puede leer de una vez."""
    partes, actual = [], ""
    for linea in texto.splitlines(keepends=True):
        if actual and len(actual) + len(linea) > MAX_BLOQUE:
            partes.append(actual); actual = ""
        actual += linea
    partes.append(actual)
    for i, parte in enumerate(partes, 1):
        (carpeta / (f"{nombre}-{i}.md" if len(partes) > 1 else f"{nombre}.md")).write_text(parte, encoding="utf-8")


def citar(texto):
    return "\n".join("> " + l for l in texto.splitlines() if l.strip())


def eventos_texto(e):
    """Los eventos opcionales (opciones extra que van y vuelven a una escena) en texto, para revisarlos también."""
    md = ["## Eventos opcionales", "Salen como opción extra en las escenas indicadas (nombradas por su título) y al acabar devuelven al grupo a ellas."]
    for ev in e["eventos"].values():
        en = ", ".join(f"«{e['escenas'][x]['titulo']}»" for x in ev["en"])
        md.append(f"\n### {ev['emoji']} {ev['titulo']} (en x={ev['x']}, y={ev['y']})\nAntes de la opción se lee: «{ev.get('gancho', '')}». Opción: «{ev['opcion']}». Sale en: {en}.")
        E = ev["escenas"]
        for k, s in E.items():
            md.append(f"\n**{s['titulo']}**" + (" (inicio del evento)" if k == ev["inicio"] else ""))
            md.append(citar(s["narracion"]))
            if s.get("master"): md.append(f"Para el máster: {s['master']}")
            if s.get("monedas"): md.append(f"Monedas: {s['monedas']:+d}")
            if s.get("cofre"): md.append("Aquí se abre un cofre del mapa.")
            if s.get("combate"): md.append(f"Combate extra: {' + '.join(s['combate']['enemigos'])}. Tras él: {s.get('despues', '')}")
            if s.get("vuelve"): md.append("Vuelven a la escena de la que salieron" + (" (el evento se puede repetir)." if s.get("repetible") else "."))
            elif s.get("sigue"): md.append(f"Sigue en «{E[s['sigue']]['titulo']}».")
            else: md += [f"Pregunta: {s.get('pregunta', '')}"] + [f"- «{o['opcion']}» → «{E[o['va_a']]['titulo']}»" + (f" · nota: {o['nota']}" if o.get("nota") else "") for o in s["opciones"]]
    return "\n".join(md) + "\n"


def jugar_escenas(app, e, camp_id, n, salida, avisos):
    turnos, cubiertas, cortado = planear(e)
    (salida / "pantallas").mkdir(exist_ok=True)
    escr = Escritor(salida / "partida")
    E = e["escenas"]
    titulo = lambda sid: E[sid]["titulo"]
    donde = {}  # transición -> turno en que se explora
    for t in turnos:
        if t["opcion"]:
            donde[t["opcion"]] = t["n"]
    vistas, textos = {}, {}  # letras ya capturadas; textos largos ya mostrados -> turno

    def sin_repetir(texto, turno):
        out = []
        for linea in (l for l in texto.splitlines() if l.strip()):
            if len(linea) > 90 and linea in textos:
                linea = f"{linea[:60]}… (texto idéntico al de T{textos[linea]:03d})"
            else:
                textos.setdefault(linea, turno)
            out.append(linea)
        return "\n".join(out)

    clave_ls = f"taberna:mapas:{camp_id}:{n}:aventura"

    def poner(t, fase):
        pasos = [{"e": s, "o": t["indices"][i] if i < len(t["indices"]) else None} for i, s in enumerate(t["camino"])]
        app.p.evaluate("([k, v]) => localStorage.setItem(k, v)", [clave_ls, json.dumps({"pasos": pasos, "fase": fase})])
        app.abrir()
        app.p.locator("[data-aventura] .aventura-carta").wait_for()

    previo = None
    for t in turnos:
        sid = t["camino"][-1]
        s = E[sid]
        md = [f"## T{t['n']:03d} · {titulo(sid)}"]
        if t["opcion"] is None:
            md.append("**Empieza el capítulo.**")
        else:
            origen, _, texto = t["opcion"]
            eleccion = "pulsan «Continuar» (sin elección)" if texto == "(sigue)" else f"eligen «{texto}»"
            if t["salto"]:
                md.append("**Otra partida** (esta posibilidad solo aparece tras hacer las cosas en otro orden). El grupo ha recorrido: "
                          + " → ".join(titulo(x) for x in t["salto"]) + f". Estando en «{titulo(origen)}» {eleccion}.")
            else:
                if previo != t["padre"]:
                    md.append(f"**Volvéis atrás al turno T{t['padre']:03d}** («{titulo(origen)}»).")
                md.append(f"Desde T{t['padre']:03d} «{titulo(origen)}», {eleccion}.")
        previo = t["n"]

        for fase in ([0, 1] if s.get("combate") else [0]):
            poner(t, fase)
            v = pantalla_escena(app)
            marcas_nuevas = {(sid, None)} | {(sid, o["texto"], l["x"], l["y"]) for o in v["opciones"] for l in v["letras"] if l["letra"] == o["letra"]}
            if not marcas_nuevas <= vistas.keys():
                nombre = f"pantallas/t{t['n']:03d}{'-tras-combate' if fase else ''}.png"
                app.captura(".aventura-mapa .plano-lienzo", salida / nombre)
                for k in marcas_nuevas:
                    vistas.setdefault(k, nombre)
                md.append(f"\n**Mapa (ábrelo con Read):** `{nombre}`")
            if fase:
                md.append("*(Combate dado por ganado)*")
            md.append(f"Contador de combates: {v['contador']}{' (corona: jefe vencido)' if v['corona'] else ''}")
            md.append(citar(sin_repetir(v["carta"], t["n"])))
            for f in v["faltan"]:
                md.append(f"Aviso en pantalla: {f}")
                avisos.append(f"T{t['n']:03d} {sid}: {f}")
            if v["estados"]:
                md.append("Estados a la vista: " + " | ".join(v["estados"]))
            if v["leyenda"] and t["n"] == 1:
                md.append("Leyenda de iconos del mapa: " + " | ".join(v["leyenda"]))
            if v["opciones"]:
                esperado = [i for i, _, _ in salidas(e, sid, t["marcas"])]
                if esperado != [o["indice"] for o in v["opciones"]]:
                    avisos.append(f"T{t['n']:03d} {sid}: las opciones de la app no coinciden con las calculadas ({[o['indice'] for o in v['opciones']]} vs {esperado})")
                pos = {l["letra"]: l for l in v["letras"]}
                md.append("\nOpciones (letra del mapa en % x,y · nota solo para el máster · turno que la sigue):")
                for o in v["opciones"]:
                    op = opciones(e, s)[o["indice"]]
                    l = pos.get(o["letra"])
                    sitio = f"{l['x']:.0f},{l['y']:.0f}" if l else "SIN LETRA EN EL MAPA"
                    if not l:
                        avisos.append(f"T{t['n']:03d} {sid}: la opción {o['letra']} «{o['texto']}» no tiene letra en el mapa")
                    leida = v["lecturas"][v["opciones"].index(o)] if len(v["lecturas"]) == len(v["opciones"]) else ""
                    extra = (f" · se lee: «{leida}»" if leida else "") + (f" · nota: {o['nota']}" if o["nota"] else "")
                    if (o["texto"], extra) in textos:
                        extra = ""  # lectura y nota ya mostradas
                    textos.setdefault((o["texto"], extra), t["n"])
                    md.append(f"- {o['letra']}. «{o['texto']}» ({sitio}){extra} → T{donde[clave(sid, op, op['va_a'])]:03d}")
            elif s.get("sigue") and (fase or not s.get("combate")):
                md.append(f"Solo se puede continuar → T{donde[(sid, s['sigue'], '(sigue)')]:03d}")

        if s.get("enigma"):
            md.append(sin_repetir(enigma_texto(s["enigma"]), t["n"]))
        if s.get("fin"):
            md.append("\n**Fin del capítulo.**")
        escr.añadir("\n".join(md) + "\n")
    if e.get("eventos"):
        escr.añadir(eventos_texto(e))
    escr.volcar()

    total = len(cubiertas)
    if cortado:
        avisos.append(f"La búsqueda de órdenes alternativos se cortó en {MAX_ESTADOS} estados: puede faltar alguna transición muy rara.")
    no_vistas = [s for s in E if not any(s in t["camino"] for t in turnos)]
    if no_vistas:
        avisos.append("Escenas a las que no llega ningún camino: " + ", ".join(no_vistas))
    return {"turnos": len(turnos), "transiciones": total, "escenas": len(E) - len(no_vistas), "escenas_totales": len(E), "bloques": escr.bloques}


def enigma_texto(en):
    """El enigma no se juega: solo se revisa lo que cuenta. «Superado» y «fallado» son las dos salidas."""
    return "\n".join(["**Enigma (NO lo resuelvas; solo revisa que se entienda y encaje):**"]
                     + [f"> {k}: {en[c]}" for c, k in (("titulo", "Título"), ("contexto", "Contexto"), ("recompensa", "Si lo superan"), ("fallo", "Si lo fallan")) if en.get(c)])


def jugar_pasos(app, e, camp_id, n, salida, avisos):
    """Formato antiguo: página del capítulo (llegada, pasos, cierre) + cada rama de cada decisión sobre el plano."""
    (salida / "pantallas").mkdir(exist_ok=True)
    escr = Escritor(salida / "partida")
    texto = app.p.locator(".libro-pagina").inner_text()
    trozos, actual = [], ""
    for linea in texto.splitlines():
        if len(actual) + len(linea) > MAX_BLOQUE - 2000:
            trozos.append(actual); actual = ""
        actual += linea + "\n"
    for i, t in enumerate(trozos + [actual]):
        escr.añadir(("## El capítulo tal como se ve en el libro\n\n" if i == 0 else "## (continúa la página del capítulo)\n\n") + citar(t))

    turno, enigmas = 0, 0

    def plano(capa, elegidas, intro):
        nonlocal turno
        turno += 1
        k = f"taberna:mapas:{camp_id}:{n}:{capa}:recorrido"
        app.p.evaluate("([k, v]) => localStorage.setItem(k, v)", [k, json.dumps(elegidas)])
        app.abrir()
        app.p.locator("button.capitulo-mapa").click()
        app.p.locator(f'.plano-visor[open] .plano-capas [data-plano-capa="{capa}"]').click()
        nombre = f"pantallas/t{turno:03d}.png"
        app.captura(".plano-visor[open] .plano-lienzo", salida / nombre)
        panel = app.p.locator(".plano-visor[open] .plano-leyenda").inner_text()
        app.p.keyboard.press("Escape")
        app.p.evaluate("k => localStorage.removeItem(k)", k)
        escr.añadir(f"## T{turno:03d} · {intro}\n**Plano en pantalla (ábrelo con Read):** `{nombre}`\n{citar(panel)}\n")

    guardadas = e.get("decisiones", {})

    def ramas(capa, nombre, raiz):
        vistas = set()

        def bajar(d, elegidas, historia):
            for j, o in enumerate(d.get("opciones", [])):
                luego = o.get("luego")
                sig = guardadas.get(luego) if isinstance(luego, str) else luego
                cadena = historia + [f"{LETRAS[j]} «{o['opcion']}»"]
                plano(capa, elegidas + [j], f"{nombre}: eligen " + " → ".join(cadena))
                marca = luego if isinstance(luego, str) else id(sig)
                if sig and marca not in vistas:
                    vistas.add(marca); bajar(sig, elegidas + [j], cadena)

        plano(capa, [], f"{nombre}: antes de elegir")
        if raiz:
            bajar(raiz, [], [])

    ramas("llegada", "Llegada", e.get("decision_llegada"))
    for k, p in enumerate(e.get("pasos", [])):
        ramas(k, f"Paso {k + 1} «{p['titulo']}»", p.get("decision"))
        if p.get("enigma"):
            enigmas += 1
            escr.añadir(f"## Enigma del paso {k + 1}\n" + enigma_texto(p["enigma"]) + "\n")
    escr.volcar()
    return {"turnos": turno, "pasos": len(e.get("pasos", [])), "enigmas": enigmas, "bloques": escr.bloques}


# ---------- Documentos de contexto ----------
def historia(e):
    """Texto de un capítulo, sin lógica interna: lo que la mesa pudo oír al jugarlo."""
    out = [f"### {e['titulo']}", e.get("objetivo", "")]
    if "escenas" in e:
        for s in e["escenas"].values():
            out.append(f"**{s['titulo']}** ({s['lugar']}): {s.get('narracion', '')} {s.get('despues', '')}")
    else:
        out.append(e.get("llegada", ""))
        out += [f"**{p['titulo']}** ({p['lugar']}): {p.get('narracion', '')}" for p in e.get("pasos", [])]
        out.append(e.get("cierre", ""))
    return "\n\n".join(x for x in out if x)


def resumen(e):
    """Capítulo lejano: solo objetivo, arranque y final."""
    if "escenas" in e:
        partes = [e["escenas"][e["inicio"]]["narracion"]] + [s["narracion"] for s in e["escenas"].values() if s.get("fin")]
    else:
        partes = [e.get("llegada", ""), e.get("cierre", "")]
    return "\n\n".join([f"### {e['titulo']} (resumen)", e.get("objetivo", ""), *partes])


def ficha(c, e, n, mapa, bestiario):
    out = [f"# Capítulo {n}: {e['titulo']}", f"Mapa: **{mapa.get('nombre', e['mapa'])}**. {mapa.get('descripcion') or mapa.get('resumen', '')}",
           f"## Objetivo\n{e.get('objetivo', '(sin objetivo)')}"]
    if e.get("geografia"):
        out.append(f"## Cómo es el mapa (texto de la guía del máster; compruébalo contra la imagen)\n{e['geografia']}")
    pl = e.get("plano", {})
    for k in ("entrada", "salida"):
        if pl.get(k):
            out.append(f"**{k.title()} marcada en el plano:** {pl[k].get('texto', '')} (x={pl[k].get('x')}, y={pl[k].get('y')})")
    if e.get("personajes"):
        out.append("## Personajes (ficha del máster)")
        out += [f"- **{q.get('nombre')}** ({q.get('rol', '')}): {q.get('quien', '')} | Interpretar: {q.get('como_interpretarlo', '—')} | Sabe: {q.get('que_sabe', '—')}" for q in e["personajes"]]
    for k, titulo in (("cofres", "Cofres marcados en el mapa"), ("puntos", "Puntos de interés marcados en el mapa")):
        if e.get(k):
            out.append(f"## {titulo}\n" + "\n".join(f"- x={q.get('x')}, y={q.get('y')}: {q.get('tipo', 'cofre')} {q.get('texto', '')} {('nivel ' + str(q['nivel'])) if q.get('nivel') else ''}" for q in e[k]))
    nombres = set()
    for s in list(e.get("escenas", {}).values()) + e.get("pasos", []):
        nombres.update((s.get("combate") or {}).get("enemigos", []))
    if nombres:
        out.append("## Bestias del capítulo (según el Bestiario)")
        for nombre in sorted(nombres):
            b = next((x for x in bestiario if x["nombre"] == nombre), None)
            out.append(f"- **{nombre}**: nivel {b['nivel']}. {b.get('descripcion', '')}" if b else f"- **{nombre}**: NO EXISTE en el Bestiario")
    return "\n\n".join(out) + "\n"


def condiciones(e):
    """Apéndice para el final: cada escena con todas sus opciones y cuándo se ven."""
    E = e["escenas"]
    quien = {}
    for sid, s in E.items():
        for m in s.get("marca", []):
            quien.setdefault(m, []).append(s["titulo"])

    claves = {}  # marca -> código corto; cada una se explica una sola vez

    def codigo(m):
        if m in E:
            return f"visto «{E[m]['titulo']}»"
        return claves.setdefault(m, f"M{len(claves) + 1}")

    cuerpo = []
    for s in E.values():
        ops = opciones(e, s)
        if not ops:
            continue
        cuerpo.append(f"## {s['titulo']}")
        for o in ops:
            c = [f"{t} {', '.join(map(codigo, o[k]))}" for k, t in (("si", "si:"), ("salvo", "no si:")) if o.get(k)]
            cuerpo.append(f"- «{o['opcion']}» → «{E[o['va_a']]['titulo']}»" + (f" ({' | '.join(c)})" if c else ""))
    leyenda = [f"- {k}: {e.get('estados', {}).get(m, {}).get('texto', m)} (lo pone: {', '.join(quien.get(m, ['nadie']))})" for m, k in claves.items()]
    out = ["# Todas las opciones de cada escena y cuándo se ven", "Léelo al final: busca lugares que se cierran sin haberlos visitado, opciones que desaparecen sin motivo y condiciones que no cuadran con la historia.",
           "## Marcas", *leyenda]
    return "\n".join(out + cuerpo) + "\n"


def preparar(campana, n, salida):
    from playwright.sync_api import sync_playwright
    todas = campanas()
    ci = next(i for i, c in enumerate(todas) if c["id"] == campana)
    c = todas[ci]
    e = c["escenarios"][n - 1]
    salida = Path(salida).resolve()
    if salida.exists() and any(salida.iterdir()) and not (salida / "INSTRUCCIONES.md").exists():
        raise SystemExit(f"{salida} existe y no es una mesa de prueba: no se borra.")
    if salida.exists():
        shutil.rmtree(salida)
    salida.mkdir(parents=True)
    mapas = {m["id"]: m for m in leer_json(PUBLIC / "mapas/mapas.json")["mapas"]}
    bestiario = leer_json(PUBLIC / "enemigos/enemigos.json")["enemigos"]

    shutil.copy(AQUI.parent / "references/como-se-juega.md", salida / "como-se-juega.md")
    shutil.copy(AQUI.parent / "references/instrucciones-evaluador.md", salida / "INSTRUCCIONES.md")
    v = c.get("villano", {})
    doc = [f"# Campaña: {c['nombre']}", c.get("gancho", ""), f"## Villano\n**{v.get('nombre', '')}**: {v.get('descripcion', '')}",
           f"## Prólogo (se lee antes del capítulo 1)\n{c.get('introduccion', '')}",
           "## Capítulos\n" + "\n".join(f"{i}. {x['titulo']}" + (" ← el que vas a jugar" if i == n else "") for i, x in enumerate(c["escenarios"], 1))]
    if n == len(c["escenarios"]):
        doc.append(f"## Epílogo (se lee al terminar este capítulo)\n{c.get('epilogo', '')}")
    (salida / "campana.md").write_text("\n\n".join(doc) + "\n", encoding="utf-8")
    if n > 1:
        escribir_partes(salida, "antes", "# Lo ya jugado en capítulos anteriores\nNo son un camino concreto: es todo lo que se pudo oír.\n\n"
                        + "\n\n".join([resumen(x) for x in c["escenarios"][:n - 2]] + [historia(c["escenarios"][n - 2])]) + "\n")
    if n < len(c["escenarios"]):
        sig = c["escenarios"][n]
        arranque = sig["escenas"][sig["inicio"]]["narracion"] if "escenas" in sig else sig.get("llegada", "")
        (salida / "despues.md").write_text(f"# Cómo arranca el capítulo siguiente\n**{sig['titulo']}** — {sig.get('objetivo', '')}\n\n{arranque}\n", encoding="utf-8")
    (salida / "ficha.md").write_text(ficha(c, e, n, mapas.get(e["mapa"], {}), bestiario), encoding="utf-8")

    r = subprocess.run([sys.executable, str(RAIZ_REPO / ".claude/skills/rehacer-capitulo-por-escenas/scripts/mapa_rejilla.py"), campana, str(n), str(salida / "mapa")],
                       cwd=RAIZ_REPO, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(r.stderr)
    (salida / "mapa/escenas.png").unlink(missing_ok=True)  # lleva ids internos; lo que se juzga son las capturas de la app
    avisos = []
    with sync_playwright() as pw:
        app = App(pw, ci, n)
        try:
            if "escenas" in e:
                info = jugar_escenas(app, e, campana, n, salida, avisos)
                escribir_partes(salida, "opciones-y-condiciones", condiciones(e))
            else:
                info = jugar_pasos(app, e, campana, n, salida, avisos)
        finally:
            avisos += [f"error de la app: {x}" for x in app.errores]
            app.cerrar()
    info |= {"formato": "escenas" if "escenas" in e else "pasos (antiguo)", "titulo": e["titulo"], "avisos": avisos}
    return info


if __name__ == "__main__":
    print(json.dumps(preparar(sys.argv[1], int(sys.argv[2]), sys.argv[3]), ensure_ascii=False, indent=2))
