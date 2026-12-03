"""Evalúa capítulos del Libro de campañas con un agente AISLADO (sin contexto ni acceso al repositorio).

Por cada capítulo: prepara su mesa de prueba (preparar.py) en una carpeta fuera del repo y lanza ahí un Claude
nuevo con `--restricted --safe-mode`: sin CLAUDE.md, sin memoria, sin skills, sin comandos y sin poder leer fuera de
esa carpeta. Se comprueba en su registro qué archivos abrió de verdad; si se dejó alguno, se le obliga a terminar.
Con varios capítulos, otro agente aislado revisa la continuidad entre ellos.

Uso:
  .venv/bin/python .claude/skills/evaluar-campana/scripts/evaluar.py <campaña> <capítulos> <carpeta-salida>
      campaña    número (1-6) o id (el-aliento-helado)
      capítulos  1 | 1,3 | 2-4 | todos
  --modelo sonnet   modelo del revisor (opus: más fino y bastante más caro)
  --paralelo 2      capítulos evaluados a la vez
  --solo-preparar   genera las mesas de prueba sin lanzar agentes (no gasta cuota)
  --reanudar        no vuelve a preparar ni evaluar los capítulos que ya tienen informe.md
"""
import argparse, json, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from preparar import RAIZ_REPO, campanas, escribir_partes, historia, preparar

REINTENTOS = 1
COMPACTAR = "120000"  # compacta pronto: cada llamada reenvía el contexto


def elegir(arg_campana, arg_caps):
    todas = campanas()
    if arg_campana.isdigit():
        if not 1 <= int(arg_campana) <= len(todas):
            raise SystemExit(f"Hay {len(todas)} campañas.")
        c = todas[int(arg_campana) - 1]
    else:
        c = next((x for x in todas if x["id"] == arg_campana), None)
        if not c:
            raise SystemExit(f"No existe «{arg_campana}»: {[x['id'] for x in todas]}")
    total = len(c["escenarios"])
    if arg_caps in ("todos", "all"):
        caps = list(range(1, total + 1))
    else:
        caps = []
        for trozo in arg_caps.split(","):
            a, _, b = trozo.partition("-")
            caps += range(int(a), int(b or a) + 1)
    caps = sorted(set(caps))
    if not caps or caps[0] < 1 or caps[-1] > total:
        raise SystemExit(f"La campaña {c['id']} tiene los capítulos 1-{total}.")
    return c, caps


def lanzar(carpeta, prompt, modelo, sesion=None):
    """Un turno del agente aislado. Devuelve (archivos leídos, resultado)."""
    cmd = ["claude", "-p", "--restricted", "--safe-mode", "--strict-mcp-config", "--tools", "Read,Write,Edit",
           "--permission-mode", "acceptEdits", "--permission-prompts", "none", "--model", modelo,
           "--autocompact", COMPACTAR, "--output-format", "stream-json", "--verbose"]
    if sesion:
        cmd += ["--resume", sesion]
    leidos, final = set(), {}
    with open(carpeta.parent / f"{carpeta.name}.registro.jsonl", "a", encoding="utf-8") as reg:
        p = subprocess.Popen(cmd, cwd=carpeta, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        p.stdin.write(prompt); p.stdin.close()
        pedidos = {}
        for linea in p.stdout:
            reg.write(linea)
            try:
                ev = json.loads(linea)
            except ValueError:
                continue
            m = ev.get("message")
            contenido = m.get("content") if isinstance(m, dict) else None
            for b in contenido if isinstance(contenido, list) else []:
                if b.get("type") == "tool_use" and b.get("name") == "Read":
                    pedidos[b["id"]] = b["input"].get("file_path", "")
                elif b.get("type") == "tool_result" and b.get("tool_use_id") in pedidos and not b.get("is_error"):
                    ruta = Path(pedidos[b["tool_use_id"]])
                    ruta = (ruta if ruta.is_absolute() else carpeta / ruta).resolve()
                    if ruta.is_relative_to(carpeta):
                        leidos.add(str(ruta.relative_to(carpeta)))
            if ev.get("type") == "result":
                final = ev
        error = p.stderr.read()
        p.wait()
    if not final or final.get("is_error"):
        raise RuntimeError(f"el evaluador falló en {carpeta.name}: {final.get('result') or error[-2000:] or 'sin resultado'}")
    return leidos, final


def evaluar_capitulo(campana, n, salida, modelo, solo_preparar, reanudar):
    carpeta = salida / f"capitulo-{n}"
    meta = salida / f"capitulo-{n}.json"
    if reanudar and meta.exists() and (carpeta / "informe.md").exists():
        return json.loads(meta.read_text(encoding="utf-8"))
    info = preparar(campana, n, carpeta)
    print(f"[cap {n}] mesa preparada: {info['turnos']} turnos en {info['bloques']} bloques", flush=True)
    if not solo_preparar:
        obligatorios = {str(f.relative_to(carpeta)) for f in carpeta.rglob("*") if f.suffix in (".md", ".png")}
        leidos, final = lanzar(carpeta, "Lee INSTRUCCIONES.md y haz exactamente lo que dice.", modelo)
        coste = final.get("total_cost_usd", 0)
        for _ in range(REINTENTOS):
            faltan = sorted(obligatorios - leidos)
            if not faltan and (carpeta / "informe.md").exists():
                break
            print(f"[cap {n}] dejó {len(faltan)} archivos sin abrir; se le pide terminar", flush=True)
            pide = ("Aún no has terminado. " + ("Estos archivos no los has abierto:\n" + "\n".join(faltan) +
                    "\nÁbrelos todos con Read, revisa los turnos correspondientes y " if faltan else "") +
                    "actualiza hallazgos.md e informe.md según INSTRUCCIONES.md.")
            mas, final = lanzar(carpeta, pide, modelo, final.get("session_id"))
            leidos |= mas
            coste += final.get("total_cost_usd", 0)
        info |= {"coste_usd": round(coste, 2), "sin_abrir": sorted(obligatorios - leidos), "informe": (carpeta / "informe.md").exists()}
        print(f"[cap {n}] evaluado ({info['coste_usd']} USD equivalentes, {len(info['sin_abrir'])} sin abrir)", flush=True)
    info["capitulo"] = n
    meta.write_text(json.dumps(info, ensure_ascii=False, indent=2), encoding="utf-8")
    return info


def evaluar_continuidad(c, caps, salida, modelo):
    carpeta = salida / "continuidad"
    if carpeta.exists():
        shutil.rmtree(carpeta)
    carpeta.mkdir()
    shutil.copy(salida / f"capitulo-{caps[0]}" / "como-se-juega.md", carpeta)
    (carpeta / "campana.md").write_text(f"# {c['nombre']}\n{c.get('gancho', '')}\n\n## Villano\n{json.dumps(c.get('villano', {}), ensure_ascii=False)}\n\n"
                                        f"## Prólogo\n{c.get('introduccion', '')}\n\n## Epílogo\n{c.get('epilogo', '')}\n", encoding="utf-8")
    for n in caps:
        origen = salida / f"capitulo-{n}"
        escribir_partes(carpeta, f"capitulo-{n}-historia", historia(c["escenarios"][n - 1]) + "\n")
        shutil.copy(origen / "ficha.md", carpeta / f"capitulo-{n}-ficha.md")
        for f in origen.glob("opciones-y-condiciones*.md"):
            shutil.copy(f, carpeta / f"capitulo-{n}-{f.name}")
        if (origen / "informe.md").exists():
            shutil.copy(origen / "informe.md", carpeta / f"capitulo-{n}-informe.md")
    prompt = ("Eres un editor de una campaña de rol y solo sabes lo que hay en esta carpeta. Lee TODOS los archivos. "
              "Cada capítulo ya se revisó por separado (sus informes); tú buscas solo problemas ENTRE capítulos, prólogo y epílogo: "
              "hechos que se contradicen, objetos, pistas o personajes que desaparecen o aparecen sin explicación, cosas que se dan por sabidas "
              "y solo salen en un camino opcional, el villano y su motivo, escalada de tensión y cierre. "
              "Escribe informe.md en español con una tabla (gravedad Bloqueante/Confuso/Menor, capítulos, cita exacta de cada lado, arreglo concreto). "
              "No repitas hallazgos de un solo capítulo y no inventes: cada punto con citas.")
    leidos, final = lanzar(carpeta, prompt, modelo)
    return {"coste_usd": round(final.get("total_cost_usd", 0), 2), "informe": (carpeta / "informe.md").exists()}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("campana"); ap.add_argument("capitulos"); ap.add_argument("salida")
    ap.add_argument("--modelo", default="sonnet"); ap.add_argument("--paralelo", type=int, default=2)
    ap.add_argument("--solo-preparar", action="store_true"); ap.add_argument("--reanudar", action="store_true")
    a = ap.parse_args()
    c, caps = elegir(a.campana, a.capitulos)
    salida = Path(a.salida).resolve()
    if salida.is_relative_to(RAIZ_REPO):
        raise SystemExit("La carpeta de salida debe estar FUERA del repositorio (usa el scratchpad): así el evaluador queda aislado.")
    salida.mkdir(parents=True, exist_ok=True)

    def uno(n):
        try:
            return evaluar_capitulo(c["id"], n, salida, a.modelo, a.solo_preparar, a.reanudar)
        except Exception as x:  # un capítulo que falla no tumba los demás
            print(f"[cap {n}] ERROR: {x}", flush=True)
            return {"capitulo": n, "error": str(x)}

    with ThreadPoolExecutor(max_workers=max(1, a.paralelo)) as ex:
        res = list(ex.map(uno, caps))
    cont = None
    buenos = [r["capitulo"] for r in res if r.get("informe")]
    if len(buenos) > 1:
        try:
            cont = evaluar_continuidad(c, buenos, salida, a.modelo)
        except Exception as x:
            cont = {"error": str(x)}

    print(f"\n=== {c['nombre']} ({c['id']}) ===")
    for r in res:
        n = r["capitulo"]
        if r.get("error"):
            print(f"Capítulo {n}: ERROR {r['error']}"); continue
        cobertura = f"{r['transiciones']} opciones/transiciones, {r['escenas']}/{r['escenas_totales']} escenas" if "transiciones" in r else f"{r['pasos']} pasos"
        print(f"Capítulo {n} «{r['titulo']}» [{r['formato']}]: {r['turnos']} turnos, {cobertura}")
        print(f"  mesa: {salida / f'capitulo-{n}'}")
        if not a.solo_preparar:
            print(f"  informe: {salida / f'capitulo-{n}' / 'informe.md' if r.get('informe') else 'NO SE ESCRIBIÓ'}")
            if r.get("sin_abrir"):
                print(f"  OJO, sin abrir por el evaluador: {', '.join(r['sin_abrir'])}")
        for av in r["avisos"]:
            print(f"  aviso automático: {av}")
    if cont:
        print("Continuidad:", salida / "continuidad/informe.md" if cont.get("informe") else cont)
    if not a.solo_preparar:
        print(f"Coste equivalente total: {sum(r.get('coste_usd', 0) for r in res) + (cont or {}).get('coste_usd', 0):.2f} USD")
    if any(r.get("error") or (not a.solo_preparar and not r.get("informe")) for r in res):
        sys.exit(1)


if __name__ == "__main__":
    main()
