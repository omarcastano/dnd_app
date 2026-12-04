"""Revisa la forma de los eventos opcionales y los cofres de un capítulo (lo llama validar_caminos.py).

Los eventos (`eventos`) cuelgan de escenas de la historia como una opción más y vuelven a ellas (`vuelve`), así que no
cambian la red principal. Aquí se comprueba que estén bien formados, los 4 cofres (2 a la vista y 2 ocultos; 2 del nivel
del mapa y 2 del siguiente) y se listan las monedas de cada evento para cuadrarlas con la tabla. No simula nada.
"""
from collections import Counter

META = [5, 10, 15, 30]


def revisar(e, capitulo, visibles):
    E, EV, cofres = e["escenas"], e["eventos"], e.get("cofres", [])
    meta, errores = META[capitulo - 1], []
    ids = [c.get("id") for c in cofres]
    if len(cofres) != 4: errores.append(f"cofres: tiene que haber 4 y hay {len(cofres)}")
    if None in ids or len(set(ids)) != len(ids): errores.append("cofres: cada uno necesita un `id` distinto")
    if Counter(c.get("nivel") for c in cofres) != Counter({capitulo: 2, capitulo + 1: 2}):
        errores.append(f"cofres: se esperan 2 de nivel {capitulo} y 2 de nivel {capitulo + 1}")
    if Counter(c.get("visible") for c in cofres) != Counter({True: 2, False: 2}):
        errores.append("cofres: se esperan 2 con `visible: true` y 2 con `visible: false`")
    todas = list(E.items()) + [(f"{i}.{k}", s) for i, v in EV.items() for k, s in v.get("escenas", {}).items()]
    usados = {s["cofre"] for _, s in todas if s.get("cofre")}
    for c in usados - set(ids): errores.append(f"cofre inexistente: {c}")
    for c in set(ids) - usados: errores.append(f"cofre sin ninguna escena que lo abra: {c}")
    marcas_historia = set(E) | {m for s in E.values() for m in s.get("marca", [])}

    for i, v in EV.items():
        L = v.get("escenas", {})
        for k in ("en", "opcion", "lectura", "emoji", "titulo", "inicio", "x", "y"):
            if v.get(k) in (None, "", []): errores.append(f"evento {i}: falta `{k}`")
        if e.get("eventos_recordados") and not (v.get("vuelta", {}).get("opcion") and v.get("vuelta", {}).get("lectura")):
            errores.append(f"evento {i}: con `eventos_recordados` falta `vuelta` (`opcion` y `lectura`)")
        for sid in v.get("en", []):
            s = E.get(sid)
            if s is None: errores.append(f"evento {i}: `en` cita una escena que no existe: {sid}")
            elif s.get("sigue") or s.get("fin") or s.get("enigma"): errores.append(f"evento {i}: no puede colgar de {sid} (sigue, fin o enigma)")
        if v.get("inicio") not in L: errores.append(f"evento {i}: inicio inexistente"); continue
        vistas = set()

        def andar(k, camino, bot):
            if k not in L: errores.append(f"evento {i}: destino inexistente {k}"); return
            if k in camino: errores.append(f"evento {i}: bucle en {k}"); return
            s = L[k]; vistas.add(k); camino = camino + [k]
            bot = bot or bool(s.get("monedas") or s.get("cofre"))
            if sum(bool(s.get(x)) for x in ("vuelve", "sigue", "opciones")) != 1:
                errores.append(f"evento {i}.{k}: necesita exactamente una de `vuelve`, `sigue` u `opciones`"); return
            if s.get("vuelve"):
                if s.get("repetible") and bot: errores.append(f"evento {i}: camino repetible con monedas o cofre: {' > '.join(camino)}")
                return
            if s.get("sigue"): return andar(s["sigue"], camino, bot)
            if not s.get("pregunta"): errores.append(f"evento {i}.{k}: falta `pregunta`")
            if all(o.get("si") or o.get("salvo") for o in s["opciones"]): errores.append(f"evento {i}.{k}: necesita al menos una opción sin condiciones")
            for o in s["opciones"]: andar(o["va_a"], camino, bot)

        andar(v["inicio"], [], False)
        for k in set(L) - vistas: errores.append(f"evento {i}: escena inalcanzable {k}")
        for k, s in L.items():
            if s.get("enigma") or s.get("fin"): errores.append(f"evento {i}.{k}: los eventos no llevan `enigma` ni `fin`")
            for m in s.get("marca", []):
                if m in marcas_historia: errores.append(f"evento {i}.{k}: la marca `{m}` ya es de la historia (usa otra)")
            for c in ("x", "y", "titulo", "narracion"):
                if c in ("titulo", "narracion") and not s.get(c): errores.append(f"evento {i}.{k}: falta `{c}`")
            if s.get("combate") and not s.get("despues"): errores.append(f"evento {i}.{k}: combate sin `despues`")
    if errores: return errores

    # Inventario (solo suma, sin simular nada): lo máximo que da cada evento y las escenas de la historia que dan monedas.
    # La cifra por capítulo es la de la tabla ya acordada (5 / 10 / 15 / 30); revisar a mano las que se excluyen entre sí.
    def mejor(L, k):
        s = L[k]
        siguientes = [s["sigue"]] if s.get("sigue") else [o["va_a"] for o in s.get("opciones", [])]
        return s.get("monedas", 0) + max((mejor(L, x) for x in siguientes), default=0)

    print(f"\nMonedas del mapa (tabla: {meta})")
    total = 0
    for i, v in EV.items():
        n = mejor(v["escenas"], v["inicio"]); total += n
        print(f"  evento {i:28} hasta {n:+}   (aparece en: {', '.join(v['en'])})")
    for sid, s in E.items():
        if s.get("monedas"): print(f"  historia {sid:26} {s['monedas']:+}")
    print(f"  suma de lo mejor de cada evento: {total} (más las de la historia)")
    return errores
