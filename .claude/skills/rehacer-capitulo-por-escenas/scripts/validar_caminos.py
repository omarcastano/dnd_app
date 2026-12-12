"""Recorre TODOS los caminos posibles de un capítulo por escenas y avisa de los problemas.

Uso:
  .venv/bin/python .claude/skills/rehacer-capitulo-por-escenas/scripts/validar_caminos.py <campaña-id> <capítulo 1-4> [--combates 4] [--max-caminos 5000000]

Comprueba (estado = escena + marcas, igual que mapas.js):
  - destinos (`va_a`, `sigue`, `inicio`) que no existen;
  - caminos sin salida (ninguna opción visible) o bucles infinitos;
  - finales con un número de combates distinto del esperado (4; en el capítulo IV, 4 + el jefe:
    las escenas con `"jefe": true` o `"antefinal": true` en `combate` se cuentan aparte y debe haber exactamente 1);
  - escenas inalcanzables;
  - escenas con una sola opción visible (aviso: solo es aceptable cuando ya hicieron todo lo opcional);
  - enigmas que se pueden saltar: avisa si algún camino llega a `fin` sin pasar por una escena con `enigma`
    (salvo los marcados con `"opcional": true`, una excepción que solo se usa si el usuario la pide).
  - eventos opcionales (`eventos`) y economía del mapa (`monedas`, `cofre`, `cofres`): ver eventos.py (al final).
Termina con código 1 si hay errores (los avisos de «solo 1 opción» no cuentan como error).
"""
import argparse, json, sys
from collections import Counter

ap = argparse.ArgumentParser()
ap.add_argument("campana"); ap.add_argument("capitulo", type=int)
ap.add_argument("--combates", type=int, default=4, help="combates normales por final (sin contar el jefe)")
ap.add_argument("--max-caminos", type=int, default=10**12)
a = ap.parse_args()

sys.path.insert(0, str(__import__("pathlib").Path(__file__).parent))
from capitulo import cargar
e = cargar(a.campana, a.capitulo).e
if "escenas" not in e: sys.exit("Este capítulo aún no está en formato por escenas.")
E, C = e["escenas"], e.get("opciones_comunes", {})
if e.get("solo_jefe"): a.combates = 0  # capítulo final de una sola batalla: solo el jefe

def opciones(s):
    r = s.get("opciones", [])
    r = C[r]["opciones"] if isinstance(r, str) else r
    out = []
    for o in r:
        if "comunes" in o:
            out += [{**c, "si": c.get("si", []) + o.get("si", []), "salvo": c.get("salvo", []) + o.get("salvo", []), "comun": 1} for c in C[o["comunes"]]["opciones"]]
        else:
            out.append(o)
    return out

def visibles(s, m):
    v, destinos = [], set()
    for o in opciones(s):
        if all(x in m for x in o.get("si", [])) and not any(x in m for x in o.get("salvo", [])) and not (o.get("comun") and o["va_a"] in destinos):
            destinos.add(o["va_a"]); v.append(o)
    return v

errores, avisos = [], []
if e.get("inicio") not in E: errores.append(f"inicio inexistente: {e.get('inicio')}")
for sid, s in E.items():
    for o in opciones(s):
        if o["va_a"] not in E: errores.append(f"{sid}: destino inexistente {o['va_a']}")
    if s.get("sigue") and s["sigue"] not in E: errores.append(f"{sid}: sigue inexistente {s['sigue']}")
    if not (s.get("fin") or s.get("sigue") or s.get("opciones")): errores.append(f"{sid}: no tiene opciones, sigue ni fin")
if errores:
    print("\n".join(errores)); sys.exit(1)

hay_enigma = any(s.get("enigma") and not s["enigma"].get("opcional") for s in E.values())
alcanzadas, finales, maxlen = set(), 0, 0
sys.setrecursionlimit(10000)
vistos = {}  # estado ya recorrido -> finales que salen de él (con muchos lugares opcionales hay millones de órdenes)

def dfs(sid, marcas, comb, jefes, enigma, camino):
    global finales, maxlen
    if finales >= a.max_caminos: return
    clave = (sid, marcas, comb, jefes, enigma)
    if clave in vistos:
        finales += vistos[clave]; return
    antes = finales
    paso(sid, marcas, comb, jefes, enigma, camino)
    vistos[clave] = finales - antes

def paso(sid, marcas, comb, jefes, enigma, camino):
    global finales, maxlen
    if len(camino) > 80: errores.append("bucle: " + " > ".join(camino[-8:])); return
    s = E[sid]; alcanzadas.add(sid)
    if sid in marcas and (s.get("monedas") or s.get("cofre")): errores.append(f"{sid}: da monedas o cofre y se puede visitar dos veces")
    m = marcas | {sid} | set(s.get("marca", []))
    if s.get("combate"):
        if s["combate"].get("jefe") or s["combate"].get("antefinal"): jefes += 1
        else: comb += 1
    enigma = enigma or bool(s.get("enigma"))
    if s.get("fin"):
        finales += 1; maxlen = max(maxlen, len(camino))
        if comb != a.combates: errores.append(f"final con {comb} combates: " + " > ".join(camino))
        if (a.capitulo == 4 or e.get("solo_jefe")) and jefes != 1: errores.append(f"final con {jefes} jefes: " + " > ".join(camino))
        if hay_enigma and not enigma: errores.append("final sin pasar por el enigma: " + " > ".join(camino))
        return
    if s.get("sigue"): return dfs(s["sigue"], m, comb, jefes, enigma, camino + [s["sigue"]])
    v = visibles(s, m)
    if not v: errores.append("sin salida: " + " > ".join(camino)); return
    if len(v) == 1: avisos.append(f"solo 1 opción en {sid} tras " + " > ".join(camino[-3:]))
    for o in v: dfs(o["va_a"], m, comb, jefes, enigma, camino + [o["va_a"]])
    # un evento opcional puede dejar una marca que cambia la historia: se sigue también el camino con ella puesta
    for extra in marcas_de_eventos(sid, m):
        for o in visibles(s, m | extra): dfs(o["va_a"], m | extra, comb, jefes, enigma, camino + [o["va_a"]])

# marcas de eventos de las que dependen opciones de la historia
CONDICIONES = {x for s in E.values() for o in opciones(s) for x in o.get("si", []) + o.get("salvo", [])}

def marcas_de_eventos(sid, m):
    for i, v in (e.get("eventos") or {}).items():
        if sid not in v.get("en", []) or "hecho:" + i in m: continue
        if not all(x in m for x in v.get("si", [])) or any(x in m for x in v.get("salvo", [])): continue
        pila = [(v["inicio"], frozenset())]
        hechas = set()  # un bucle en un evento no puede colgar la validación (eventos.py lo reporta)
        while pila:
            k, puestas = pila.pop()
            if (k, puestas) in hechas: continue
            hechas.add((k, puestas))
            s = v["escenas"][k]
            puestas = puestas | (set(s.get("marca", [])) & CONDICIONES)
            if s.get("vuelve") and puestas - m: yield puestas | {"hecho:" + i}
            pila += [(o["va_a"], puestas) for o in s.get("opciones", [])
                     if all(x in m for x in o.get("si", [])) and not any(x in m for x in o.get("salvo", []))]

dfs(e["inicio"], frozenset(), 0, 0, False, [e["inicio"]])
for k in E:
    if k not in alcanzadas: errores.append("inalcanzable: " + k)

print(f"Escenas: {len(E)} | finales posibles: {finales}{' (cortado en --max-caminos)' if finales >= a.max_caminos else ''} | camino más largo: {maxlen}")
if avisos:
    print("\nAVISOS (revisa que solo pase cuando ya hicieron todo lo opcional):")
    for p, n in Counter(avisos).most_common(40): print(f"{n:7}× {p}")
if e.get("eventos") is not None:
    from eventos import revisar
    errores += revisar(e, a.capitulo, visibles)

if errores:
    print("\nERRORES:")
    for p, n in Counter(errores).most_common(60): print(f"{n:7}× {p}")
    sys.exit(1)
print("\nOK: todo camino llega a fin con los combates esperados, sin callejones" + (" y pasando por el enigma." if hay_enigma else "."))
