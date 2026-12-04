---
name: evaluar-campana
description: Evalúa uno o varios capítulos del Libro de campañas de La Taberna (pestaña Mapas) con un agente aislado, sin contexto ni acceso al repositorio, que los revisa (sin jugarlos) recorriendo TODAS las opciones de la app y reporta incoherencias, datos que faltan, cosas que una persona no entendería, letras o lugares mal puestos en el mapa y su posible arreglo. Úsala cuando el usuario pida evaluar, probar, auditar, «jugar», revisar la lógica o buscar huecos en una campaña o capítulos (p. ej. «evalúa la campaña 1», «campaña 1 capítulo 2», «revisa los capítulos 1 y 3»). Solo evalúa e informa; para reescribir un capítulo está `rehacer-capitulo-por-escenas`.
---

# Evaluar una campaña (revisión con agente aislado)

**El agente es un revisor, no un jugador:** no elige héroes, no juega combates (se dan por ganados) ni resuelve enigmas (solo «superado» o «fallado»). Solo avanza pantalla a pantalla y anota. El usuario cuida los tokens: no añadas pasos de juego ni subas el modelo sin que lo pida.

El usuario dice qué evaluar: «campaña 1» (= todos sus capítulos), «campaña 2, capítulo 1», «campaña 1, capítulos 1 y 3». La campaña es su número en el libro (orden de `public/mapas/campanas.json`) o su id. Si no dice campaña, pregunta; si no dice capítulos, son todos.

**Lanza agentes: solo con orden explícita del usuario.** Si pidió evaluar sin ordenar usar el agente, dile cuántos capítulos son y que consume cuota, y espera su confirmación antes de lanzar nada (regla de `CLAUDE.md`).

**Esta skill solo informa. No cambies guiones, campañas ni código** hasta que el usuario elija qué arreglar.

## Por qué el evaluador va aislado

Quien conoce el repositorio (tú incluido) rellena los huecos sin darse cuenta. Por eso **no uses la herramienta Agent**: sus subagentes heredan `CLAUDE.md` y pueden hurgar en el repo. Usa siempre `scripts/evaluar.py`, que lanza un `claude -p --restricted --safe-mode` dentro de una carpeta fuera del repositorio. No le añadas contexto, pistas ni explicaciones del proyecto al prompt, ni le cuentes qué sospechas.

## Pasos

1. **Lanzar** desde la raíz del repo, en segundo plano (`run_in_background: true`; tarda bastante), con la salida en el scratchpad:

   ```
   .venv/bin/python .claude/skills/evaluar-campana/scripts/evaluar.py <campaña> <capítulos> <scratchpad>/evaluacion
   ```

   `<capítulos>`: `1`, `1,3`, `2-4` o `todos`. Opciones: `--modelo` (por defecto `sonnet`; `opus` solo si el usuario lo pide), `--paralelo 2`, `--solo-preparar` (genera las mesas sin gastar cuota, para depurar), `--reanudar` (si se cortó, no repite los capítulos con informe). Antes de lanzar varios capítulos, dile al usuario cuántos son; cada uno grande consume cuota.

   Qué hace: un script pulsa los botones de la app real y copia cada pantalla; recorre en profundidad **todas las transiciones «escena → opción»** (A → sus opciones → volver → B…), incluidas las que solo salen haciendo las cosas en otro orden; en los capítulos en formato antiguo, todas las ramas de cada decisión; captura el mapa cuando aparece una letra nueva y copia el texto de los enigmas (sin abrirlos). Comprueba en el registro qué archivos abrió el evaluador y le obliga a terminar lo que se salte. Con varios capítulos, otro agente aislado revisa la continuidad entre ellos.

2. **Comprobaciones mecánicas** (de los capítulos por escenas), por tu cuenta:

   ```
   make validar-guion CAMPANA=<id> CAPITULO=<n>
   ```

3. **Verificar los hallazgos.** Lee cada `capitulo-<n>/informe.md` (y `continuidad/informe.md`). Tú sí tienes contexto: úsalo para comprobar, no para disculpar. Para cada **Bloqueante** y **Confuso**, mira el guion, `CLAUDE.md` y, si es del mapa, la captura citada con Read. Clasifica:
   - **confirmado**;
   - **falso positivo**: solo si puedes demostrarlo (el dato sí está en pantalla en ese camino, o es una regla del juego). «Yo sé lo que quería decir» no vale: si el evaluador no lo entendió, una persona tampoco;
   - **decisión del usuario**: choca con algo que el usuario pidió (p. ej. el capítulo V pendiente, enigma opcional del capítulo III).

   Traduce cada arreglo a dónde se tocaría (archivo del guion e id de escena, o `x`/`y`).

4. **Entregar el mini reporte.** Guárdalo en `guiones/evaluaciones/<campaña>-<capítulos>.md` (fuera de `public/`) y resume en el chat:
   - veredicto por capítulo;
   - tabla de zonas con huecos, de más a menos grave: **dónde · qué no entendería una persona · arreglo posible**;
   - avisos automáticos (opciones sin letra, bestias que faltan, errores de la app, resultado del validador);
   - qué descartaste como falso positivo y por qué, en una línea cada uno;
   - cobertura real (turnos, transiciones, escenas) y lo que quedó sin comprobar. Si el script dice «sin abrir», dilo.

   Pregunta qué quiere arreglar. Para aplicar cambios, sigue `rehacer-capitulo-por-escenas`.

## Límites (dilos si vienen al caso)

- Cubre cada opción desde cada escena al menos una vez, no los millones de órdenes posibles. Las combinaciones de marcas se revisan con `opciones-y-condiciones.md` y `make validar-guion`.
- No escucha los audios ni juzga el balance de los combates (para eso, `simular-balance`).
- De los enigmas solo se juzga su texto; que se resuelvan bien lo comprueba `make probar-enigmas`.

## Mantenimiento

Si cambia la interfaz de la aventura en `mapas.js` (clases `aventura-*`, claves de `localStorage` o la regla de opciones visibles), actualiza `scripts/preparar.py`: un aviso «las opciones de la app no coinciden con las calculadas» significa que se desfasó. Las instrucciones y reglas que recibe el evaluador están en `references/`; no metas ahí nada del repositorio.
