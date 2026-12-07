#!/usr/bin/env python3
"""Cuántas monedas puede sacar el equipo en cada escenario de «El Aliento Helado» (Monte Carlo).

Uso:  make monedas   o   .venv/bin/python simulacion/monedas.py [-n 100000] [opciones, ver --help]

Cada escenario se simula por separado. Supuestos (el equipo lo recoge TODO):
  · Escenas y eventos: se visitan todos y en cada elección se toma la de más monedas esperadas. Los retos de habilidad
    (acertijos, mímica, trabalenguas, picante…) salen bien; las tiradas de d20 («Sacamos N o más») se tiran de verdad.
    Tienen la comida o bebida que se pida y aceptan las maldiciones si dan más monedas.
  · Cofres: se abren los 4 (un d20 cada uno) con las tablas de cofres.js.
  · Bestias: camino al azar por el guion (siempre sus combates); mueren todas y sueltan botín.
  · PNJ del camino: se intenta robar a todos (d20 contra robo_cd). Si les pillan, pelean y lo matan:
    suelta botín como una bestia.
  · En la taberna no se cuentan monedas.
  · No cuentan habilidades ni equipo de los héroes (ni Manos Ligeras ni dados de destreza).
  · Solo cuentan monedas: los objetos robados o caídos no se venden.
  · El préstamo de Zorvan no cuenta (se devuelve el doble) salvo --prestamo.
Los números salen en vivo de los guiones, enemigos.json, pnj.json y cofres.js.
"""
import argparse
import functools
import itertools
import json
import random
import re
import statistics
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent / "public"
CAMPANA = "el-aliento-helado"
ROMANOS = ["", "I", "II", "III", "IV", "V"]
FUENTES = ["historia", "cofres", "bestias", "robo_pnj"]
NOMBRES = {"historia": "Escenas y eventos", "cofres": "Cofres", "bestias": "Bestias", "robo_pnj": "Robo a PNJ", "total": "TOTAL del mapa"}
COLUMNAS = ["mediana", "p70", "p80"]


def leer(ruta):
    return json.loads((RAIZ / ruta).read_text(encoding="utf-8"))


ENEMIGOS = leer("enemigos/enemigos.json")
PNJ = leer("pnj/pnj.json")
NIVELES = {n["nivel"]: n for n in ENEMIGOS["niveles"]}
BESTIAS = {e["nombre"]: e for e in ENEMIGOS["enemigos"]}
FICHAS = {p["id"]: p for p in PNJ["pnj"]}


def leer_cofres():
    """Rangos del d20 y monedas de cada fila de cada cofre, leídos de cofres.js."""
    js = (RAIZ / "tienda/js/secciones/cofres.js").read_text(encoding="utf-8")
    rangos = json.loads(re.search(r"RANGOS_COFRE = (\[.*?\]);", js).group(1))
    cofres = {}
    for num, cuerpo in re.findall(r'id: "chest-(\d)".*?botines: \[\n(.*?)\n    \]', js, re.S):
        filas = [l for l in cuerpo.splitlines() if l.strip()]
        cofres[int(num)] = [sum(int(m) for m in re.findall(r'\["moneda", (\d+)\]', f)) for f in filas]
    assert len(cofres) == 5 and all(len(f) == len(rangos) for f in cofres.values()), "cambió el formato de cofres.js"
    return rangos, cofres


RANGOS, COFRES = leer_cofres()


def d(caras):
    return random.randint(1, caras)


def elegir(pesos):
    return random.choices(list(pesos), weights=list(pesos.values()))[0]


def abrir_cofre(nivel):
    total = d(20)
    return next(m for (lo, hi), m in zip(RANGOS, COFRES[nivel]) if lo <= total <= hi)


# ---------- Botín y robo (mismas reglas que personajes/app/combate.js) ----------
def botin_muerte(nivel):
    b = NIVELES[nivel]["botin"]
    return random.randint(*b["monedas"]) if elegir(b["pesos"]) == "monedas" else 0


def objetos_robo(nivel, cantidad):
    """Monedas de cada uno de `cantidad` objetos que lleva encima (0 si el objeto no son monedas)."""
    n = NIVELES[nivel]
    pesos = n["robo"].get("pesos")
    if not pesos:
        pesos = dict(n["botin"]["pesos"])
        pesos["monedas"] += pesos.pop("nada", 0)
    rango = n["robo"].get("monedas", n["botin"]["monedas"])
    return [random.randint(*rango) if elegir(pesos) == "monedas" else 0 for _ in range(cantidad)]


def robar_pnj(pid, a):
    """(monedas, le_pillaron)"""
    q = FICHAS[pid]
    nivel = str(q["nivel"])
    if d(20) >= PNJ["reglas"]["robo_cd"][nivel]:
        cantidad = int(elegir(PNJ["reglas"]["robo_objetos"][nivel]))
        return sum(objetos_robo(q["nivel"], cantidad)), False
    return (0 if a.sin_matar else botin_muerte(q["nivel"])), True


# ---------- Guion ----------
def guion(cap):
    return leer(f"mapas/guiones/{CAMPANA}-{cap}.json")


def opciones(g, s):
    comunes = g.get("opciones_comunes", {})
    lista = s.get("opciones", [])
    lista = comunes[lista]["opciones"] if isinstance(lista, str) else lista
    salida = []
    for o in lista:
        if "comunes" in o:
            salida += [{**c, "si": c.get("si", []) + o.get("si", []), "salvo": c.get("salvo", []) + o.get("salvo", []), "comun": True}
                       for c in comunes[o["comunes"]]["opciones"]]
        else:
            salida.append(o)
    return salida


def camino_al_azar(g):
    """Recorre la historia eligiendo al azar entre las opciones visibles; devuelve las bestias combatidas."""
    sid, marcas, bestias = g["inicio"], set(), []
    for _ in range(500):
        s = g["escenas"][sid]
        marcas |= {sid, *s.get("marca", [])}
        bestias += s.get("combate", {}).get("enemigos", [])
        if s.get("fin"):
            return bestias
        if s.get("sigue"):
            sid = s["sigue"]
            continue
        visibles, destinos = [], set()
        for o in opciones(g, s):
            if set(o.get("si") or []) <= marcas and not set(o.get("salvo") or []) & marcas and not (o.get("comun") and o["va_a"] in destinos):
                destinos.add(o["va_a"])
                visibles.append(o["va_a"])
        sid = random.choice(visibles)
    raise RuntimeError("el camino no termina")


def nodo(escenas, sid, cofres, a, evento):
    """Un nodo de un evento: monedas, cofre, y cómo sigue. Devuelve (valor esperado, función que lo juega)."""
    s = escenas[sid]
    monedas = s.get("monedas", 0)
    if evento == "zorvan" and not a.prestamo:
        monedas = 0
    nivel = cofres[s["cofre"]]["nivel"] if s.get("cofre") else None
    propio = monedas + (sum(COFRES[nivel][i] * (hi - lo + 1) / 20 for i, (lo, hi) in enumerate(RANGOS)) if nivel else 0)

    def jugar_propio():
        return monedas, abrir_cofre(nivel) if nivel else 0

    if s.get("vuelve"):
        return propio, jugar_propio
    if s.get("sigue"):
        ramas = [(1, nodo(escenas, s["sigue"], cofres, a, evento))]
    else:
        ops = s["opciones"]
        if all(o["opcion"].startswith("Sacamos") for o in ops):
            umbral = next(int(m.group(1)) for o in ops if (m := re.search(r"Sacamos (\d+) o más", o["opcion"])))
            alto = (21 - umbral) / 20
            ramas = [(alto if "o más" in o["opcion"] else 1 - alto, nodo(escenas, o["va_a"], cofres, a, evento)) for o in ops]
        elif sid == "doble":  # Fortunato: número más cercano con 1d20, a la par
            ramas = [(0.5, nodo(escenas, o["va_a"], cofres, a, evento)) for o in ops]
        else:
            # La dama: salvarla (paga al final) vale lo mismo que matarla y además se le puede robar
            if evento == "dama":
                ops = [o for o in ops if o["va_a"] == "salvada"]
            ramas = [(1, max((nodo(escenas, o["va_a"], cofres, a, evento) for o in ops), key=lambda n: n[0]))]
    esperado = propio + sum(p * n[0] for p, n in ramas)

    def jugar():
        m, c = jugar_propio()
        siguiente = random.choices([n for _, n in ramas], weights=[p for p, _ in ramas])[0]
        m2, c2 = siguiente[1]()
        return m + m2, c + c2

    return esperado, jugar


def preparar(cap, a):
    g = guion(cap)
    cofres = {c["id"]: c for c in g.get("cofres", [])}
    escenas = g["escenas"]
    # Monedas y cofres de las escenas de la historia: se pasa por todas las que dan algo
    fijas = sum(s.get("monedas", 0) for s in escenas.values())
    cofres_historia = {s["cofre"] for s in escenas.values() if s.get("cofre")}
    eventos, en_camino = [], []
    cofres_evento = set()
    for eid, ev in g.get("eventos", {}).items():
        eventos.append(nodo(ev["escenas"], ev["inicio"], cofres, a, eid))
        cofres_evento |= {s["cofre"] for s in ev["escenas"].values() if s.get("cofre")}
        for s in ev["escenas"].values():
            if not s.get("sin_robo"):
                en_camino += [p for p in s.get("pnj", []) if p not in en_camino]
    assert set(cofres) == cofres_historia | cofres_evento, f"cap {cap}: hay cofres que ninguna escena abre"
    sueltos = [cofres[c]["nivel"] for c in cofres_historia - cofres_evento]
    return g, fijas, sueltos, eventos, en_camino


def simular(cap, a):
    g, fijas, sueltos, eventos, en_camino = preparar(cap, a)
    # Trato del camino que paga monedas: Barbanegra («una hazaña exagerada», 2 monedas)
    trato = sum(int(m.group(1)) for p in en_camino if (m := re.search(r"paga (\d+) monedas", FICHAS[p]["trato"]["descripcion"])))
    filas = []
    for _ in range(a.corridas):
        r = dict.fromkeys(FUENTES, 0)
        r["historia"] = fijas + trato
        r["cofres"] = sum(abrir_cofre(n) for n in sueltos)
        for _, jugar in eventos:
            m, c = jugar()
            r["historia"] += m
            r["cofres"] += c
        r["bestias"] = sum(botin_muerte(BESTIAS[n]["nivel"]) for n in camino_al_azar(g))
        r["robo_pnj"] = sum(robar_pnj(p, a)[0] for p in en_camino)
        filas.append(r)
    return filas


def resumen(valores):
    v = sorted(valores)
    perc = lambda p: v[max(0, -(-len(v) * p // 100) - 1)]
    return {"media": round(statistics.mean(v), 1), "min": v[0], "mediana": statistics.median(v),
            "p70": perc(70), "p80": perc(80), "p90": perc(90), "p95": perc(95), "p99": perc(99), "max": v[-1]}


# ---------- Cuánto cuesta ir full armado ----------
def tienda():
    js = (RAIZ / "tienda/js/datos/tienda.js").read_text(encoding="utf-8")
    armas = js[js.index('name: "Armas"'):js.index('name: "Armaduras"')]
    armas = {n: (int(u), int(p), int(v), int(m)) for n, u, p, v, m in re.findall(r'\["([^"]+)", (\d+), (\d+), (\d+), (\d+)\]', armas)}
    armadura = {n: int(p) for n, p in re.findall(r"(Escudo grande|Escudo pequeño|Pechera|Casco)', \d+, (\d+), \d+\]", js)}
    return armas, armadura


def equipos():
    """Por personaje: nivel 2 + el juego de armas de más daño (el más barato) + pechera + casco (+ escudo grande si su clase lo usa)."""
    armas, armadura = tienda()
    filas = []
    for c in leer("personajes/clases.json"):
        d_ = leer(f"personajes/clases/{c['id']}/{c['id']}.json")
        usa = [n for n in d_["clase"]["armas"] if n in armas]
        juegos = [(n,) for n in usa] + [(x, y) for i, x in enumerate(usa) for y in usa[i:]
                                         if armas[x][3] == armas[y][3] == 1 and (x != y or armas[x][0] > 1)]
        juego = max(juegos, key=lambda j: (sum(armas[n][2] for n in j), -sum(armas[n][1] for n in j)))
        escudo = armadura["Escudo grande"] if "Escudo" in d_["clase"]["armas"] else 0
        for p in (x for x in d_["cartas"] if x.get("tipo") == "personaje"):
            nivel = 4 if "cuesta 4 monedas" in " ".join(p.get("reglas_raza", [])) else 5
            fila = {"personaje": p["nombre"], "clase": d_["clase"]["nombre"], "nivel": nivel, "armas": " + ".join(juego),
                    "precio_armas": sum(armas[n][1] for n in juego), "pechera_casco": armadura["Pechera"] + armadura["Casco"], "escudo": escudo}
            fila["total"] = nivel + fila["precio_armas"] + fila["pechera_casco"] + escudo
            filas.append(fila)
    return sorted(filas, key=lambda f: (-f["total"], f["clase"]))


# ---------- Todos los equipos posibles de 4 y de 5 ----------
def juegos_de_armas(clase, armas):
    """Todas las formas de llenar las manos de una clase: (armas, daño, precio)."""
    usa = [n for n in leer(f"personajes/clases/{clase}/{clase}.json")["clase"]["armas"] if n in armas]
    juegos = [(n,) for n in usa] + [(x, y) for i, x in enumerate(usa) for y in usa[i:] if armas[x][3] == armas[y][3] == 1]
    return [(j, sum(armas[n][2] for n in j), sum(armas[n][1] for n in j)) for j in juegos]


@functools.cache
def armas_del_equipo(clases):
    """Precio de las armas de un equipo respetando las unidades de la tienda: el máximo daño total y, a igualdad, lo más barato."""
    armas, _ = tienda()
    estados = {(): (0, 0)}  # unidades gastadas -> (daño, -precio)
    for c in clases:
        nuevos = {}
        for gastadas, (dano, menos) in estados.items():
            for juego, d_, precio in juegos_de_armas(c, armas):
                u = dict(gastadas)
                for n in juego:
                    u[n] = u.get(n, 0) + 1
                if any(u[n] > armas[n][0] for n in juego):
                    continue
                clave, valor = tuple(sorted(u.items())), (dano + d_, menos - precio)
                if valor > nuevos.get(clave, (-1, 0)):
                    nuevos[clave] = valor
        estados = nuevos
    return -max(estados.values())[1]


def todos_los_equipos(n):
    """Cada equipo de n personajes distintos (se puede repetir clase, como en la mesa) con lo que cuesta armarlo entero."""
    _, armadura = tienda()
    pj = []
    for c in leer("personajes/clases.json"):
        d_ = leer(f"personajes/clases/{c['id']}/{c['id']}.json")
        for p in (x for x in d_["cartas"] if x.get("tipo") == "personaje"):
            nivel = 4 if "cuesta 4 monedas" in " ".join(p.get("reglas_raza", [])) else 5
            pj.append((p["nombre"], c["id"], nivel, "Escudo" in d_["clase"]["armas"]))
    salida = []
    for equipo in itertools.combinations(pj, n):
        escudos = sum(x[3] for x in equipo)
        grandes = min(escudos, 3)  # en la tienda hay 3 escudos grandes; los demás se llevan el pequeño
        coste = (sum(x[2] for x in equipo) + armas_del_equipo(tuple(sorted(x[1] for x in equipo)))
                 + n * (armadura["Pechera"] + armadura["Casco"])
                 + grandes * armadura["Escudo grande"] + (escudos - grandes) * armadura["Escudo pequeño"])
        salida.append((coste, [x[0] for x in equipo]))
    return salida


def tabla_html(cabeceras, filas):
    return ('<div class="caja"><table><tr>' + "".join(f"<th>{c}</th>" for c in cabeceras) + "</tr>"
            + "".join("<tr>" + "".join(f"<td>{x}</td>" for x in f) + "</tr>" for f in filas) + "</table></div>")


def extra_por_cofre():
    js = (RAIZ / "tienda/js/secciones/cofres.js").read_text(encoding="utf-8")
    return int(re.search(r"EXTRA_COFRE_GRUPO_GRANDE = (\d+)", js).group(1))


def informe(por_mapa, acumulado, fuentes, costes, corridas):
    num = lambda v: f"{v:g}".replace(".", ",")
    tres = lambda v: [num(v[c]) for c in COLUMNAS]
    caps = range(1, 6)

    def grupos(primera, filas):
        """Tabla con las columnas mediana, p70 y p80 para 4 y para 5 jugadores."""
        cab = (f'<div class="caja"><table><tr><th rowspan="2">{primera}</th><th colspan="3">4 jugadores</th><th colspan="3">5 jugadores</th></tr>'
               + "<tr>" + "<th>Mediana</th><th>p70</th><th>p80</th>" * 2 + "</tr>")
        return cab + "".join("<tr>" + "".join(f"<td>{x}</td>" for x in [n] + tres(a) + tres(b)) + "</tr>" for n, a, b in filas) + "</table></div>"

    h = ['<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
         "<title>Monedas de El Aliento Helado</title><style>body{font:15px system-ui;margin:2rem auto;max-width:48rem;padding:0 1rem;background:#f7f1e3;color:#2a1a0a}"
         ".caja{overflow-x:auto}table{border-collapse:collapse;width:100%;margin-bottom:1rem}th,td{border:1px solid #c9b48a;padding:.35rem .55rem;text-align:right}"
         "th{background:#e8d9b5;text-align:center}td:first-child{text-align:left}</style>",
         "<h1>Monedas de El Aliento Helado</h1><p>El equipo recoge todo; en la taberna no se dan monedas.</p>",
         "<h2>Monedas para equiparse</h2>",
         grupos("Equipo completo", [("Nivel 2, armas, pechera, casco y escudo", costes[4], costes[5])]),
         "<h2>Monedas de cada mapa</h2>",
         grupos("Capítulo", [(ROMANOS[c], por_mapa[4, c], por_mapa[5, c]) for c in caps]),
         "<h2>Monedas acumuladas</h2>",
         grupos("Al terminar", [(ROMANOS[c], acumulado[4, c], acumulado[5, c]) for c in caps] + [("<b>Hace falta</b>", costes[4], costes[5])]),
         "<h2>De dónde salen (media, 4 jugadores)</h2>",
         tabla_html(["Capítulo"] + [NOMBRES[f] for f in FUENTES], [[ROMANOS[c]] + [num(round(fuentes[c][f], 1)) for f in FUENTES] for c in caps]),
         f"<p>Con 5 jugadores, cada cofre da {extra_por_cofre()} moneda más. {corridas} corridas por capítulo.</p>",
         "<h2>Cuánto cuesta cada personaje</h2>",
         tabla_html(["Personaje", "Clase", "Total"], [[f["personaje"], f["clase"], f["total"]] for f in equipos()]), "</html>"]
    return "".join(h)


def main():
    ap = argparse.ArgumentParser(description="Monedas por escenario (Monte Carlo).")
    ap.add_argument("-n", "--corridas", type=int, default=100_000)
    ap.add_argument("--sin-matar", action="store_true", help="si pillan robando a un PNJ, no se le mata (sin botín)")
    ap.add_argument("--prestamo", action="store_true", help="sumar el préstamo de Zorvan (cap. I)")
    ap.add_argument("--semilla", type=int, default=1)
    ap.add_argument("--html", type=Path, default=Path(__file__).with_name("monedas.html"))
    a = ap.parse_args()
    random.seed(a.semilla)

    costes = {n: resumen([c for c, _ in todos_los_equipos(n)]) for n in (4, 5)}
    por_mapa, acumulado, fuentes, suma = {}, {}, {}, {4: [0] * a.corridas, 5: [0] * a.corridas}
    for cap in range(1, 6):
        filas = simular(cap, a)
        fuentes[cap] = {f: statistics.mean(r[f] for r in filas) for f in FUENTES}
        cofres = len(guion(cap).get("cofres", []))
        for n in (4, 5):
            totales = [sum(r.values()) + (cofres * extra_por_cofre() if n >= 5 else 0) for r in filas]
            suma[n] = [s + x for s, x in zip(suma[n], totales)]
            por_mapa[n, cap], acumulado[n, cap] = resumen(totales), resumen(suma[n])
    for n in (4, 5):
        print(f"{n} jugadores · equipo completo " + "/".join(f"{costes[n][c]:g}" for c in COLUMNAS))
        for cap in range(1, 6):
            print(f"  cap {cap}: mapa " + "/".join(f"{por_mapa[n, cap][c]:g}" for c in COLUMNAS)
                  + "  acumulado " + "/".join(f"{acumulado[n, cap][c]:g}" for c in COLUMNAS))
    a.html.write_text(informe(por_mapa, acumulado, fuentes, costes, a.corridas), encoding="utf-8")
    print(f"Informe: {a.html}")


if __name__ == "__main__":
    main()
