# Guiones de los capítulos (Libro de campañas)

Aquí está **la lógica de la historia** de los capítulos «por escenas»: qué pasa en cada escena, qué se pregunta, qué opciones hay, a dónde lleva cada una («si eligen B, van a D») y bajo qué condiciones.

## Dónde está cada cosa

| Archivo | Qué es | ¿Se edita? |
|---|---|---|
| `public/mapas/guiones/<campaña>-<n>.json` | **Fuente única del guion.** La app (pestaña Mapas) la carga tal cual: lo que cambies aquí cambia en los mapas en cuanto se recarga. | **Sí, aquí se cambia todo.** |
| `guiones/<campaña>-<n>.md` | Vista legible **generada** del JSON: resumen, marcas, diagrama Mermaid del flujo y una ficha por escena con la tabla de opciones (opción → destino, condición, nota). Para leer y analizar. | **No.** Se regenera con `make guiones`. |
| `public/mapas/campanas.json` | Fichas de las campañas. El capítulo apunta a su guion con `"guion": "guiones/<campaña>-<n>.json"` y guarda solo `mapa`, `titulo` y `plano`. Los capítulos aún no convertidos siguen en formato antiguo (`llegada`/`pasos`/`cierre`) dentro de este archivo. | Solo la ficha. |
| `public/mapas/narraciones/*.mp3` | Audio de cada texto que se lee (narración, «tras el combate», pregunta, cada opción). | Se generan (ver abajo). |
| `public/mapas/imagenes/<mapa>.webp` | El mapa del capítulo. **Todo texto debe cuadrar con esta imagen.** | No. |

Guiones que hay ahora: `el-aliento-helado-1` («Los muelles callados»), que es la referencia de cómo debe quedar un capítulo.

## Cómo funciona el guion (esquema del JSON)

```jsonc
{
  "_acerca": "texto explicativo (la app lo ignora)",
  "objetivo": "qué tiene que conseguir el grupo",
  "geografia": "descripción del mapa: qué hay dónde, puertas, colores, qué se ve desde dónde",
  "personajes": [{ "nombre", "rol", "quien", "como_interpretarlo", "que_sabe" }],
  "inicio": "id de la primera escena",
  "estados": { "<marca>": { "texto": "lo que ve el máster", "icono": "icono de Font Awesome" } },
  "accesos": [ { "zona": [x1, y1, x2, y2], "puertas": [ [[x, y], [x, y]] ] } ],   // opcional: puertas (tramo de fuera a dentro) por las que el rastro del mapa entra y sale de un edificio
  "puntos": [ { "x", "y", "tipo", "texto", "escena" } ],   // opcional: iconos de interés (combate, antefinal, cristal, hongos-morados, hongos-rojos, pala, cuerpo). En los de combate, `texto` es el sitio y `escena` la del combate: de ella salen cuántos enemigos hay y su nivel
  "cofres": [ { "x", "y", "nivel", "texto" } ],   // opcional: cofres ocultos, marcados en el mapa; `nivel` solo si el usuario lo dio
  "opciones_comunes": { "<id>": { "pregunta", "audio_pregunta", "opciones": [ ...opciones ] } },
  "escenas": {
    "<id>": {
      "titulo", "lugar", "x", "y",          // x/y = posición en % de la imagen del mapa
      "narracion", "audio",                 // se lee en voz alta al llegar
      "master",                             // nota solo para el máster (mecánicas, secretos)
      "marca": ["..."],                     // marcas que pone al visitarla
      "combate": { "enemigos": ["nombre exacto de enemigos.json"], "nota", "despliegue" },
      "despues", "audio_despues", "master_despues",   // tras ganar el combate
      "enigma": { "id", "titulo", "contexto", "recompensa", "fallo", ... },
      // y termina con UNA de estas tres cosas:
      "pregunta", "audio_pregunta", "opciones": [ ...opciones ] | "<id de opciones_comunes>",
      "sigue": "<id>",                      // sin elección (p. ej. una emboscada que lleva al combate)
      "fin": true
    }
  }
}
```

**Opción:**

```
{ "opcion": "Vamos a ver la barca", "lectura": "Ir a ver la barca.", "audio",
  "va_a": "<id>", "nota": "para el máster", "si": [marcas], "salvo": [marcas],
  "especial": true,   // opcional: se ve como un hallazgo aparte (en verde, junto a los eventos, tras las demás)
  "x", "y" }   // opcional: dónde va su letra en el mapa (hacia dónde se avanza); si falta, en la escena destino
```

Dentro de una lista, `{ "comunes": "<id>", "si", "salvo" }` mete las opciones comunes. Una común que repite el destino de una opción ya visible no se muestra.

**Marcas:** el estado del grupo es el conjunto de **ids de escenas visitadas** más las `marca` de esas escenas. Una opción se ve si tiene todas sus `si` y ninguna de sus `salvo`. Así se recuerda lo hecho (llave, ruido, «ya vimos la barca») y cada camino es coherente.

## Reglas que el guion debe cumplir

Todas las reglas de historia, mapa, coherencia entre capítulos y juego están en `.claude/skills/rehacer-capitulo-por-escenas/SKILL.md`. Resumen:
- Tras cada evento, narración y nueva decisión. Opciones lógicas, nunca al azar.
- **Cada camino posible:** 4 combates, sin callejones sin salida y pasando por el enigma.
- Excepción solo si el usuario la pide (hoy: cap. III de «El Aliento Helado»): `"opcional": true` dentro de `enigma` permite llegar al final sin resolverlo.
- El enigma no se salta. Si lo fallan, se paga un precio (en el capítulo I, una ofrenda de sangre).
- Un lugar no se cierra hasta que el grupo lo visita de verdad: se pueden agotar las posibilidades.
- Toda necesidad del grupo y todo enemigo tienen un porqué claro.
- Los textos cuadran con la imagen del mapa (el agua es azul, dónde están las puertas, qué se ve desde dónde).
- Coherencia con el capítulo anterior y el siguiente. Al volver se dice «volver a la taberna».
- Todo lo que se lee lleva audio.

## Después de cambiar un guion

1. Validar todos los caminos:

   ```
   make validar-guion CAMPANA=el-aliento-helado CAPITULO=1
   ```

2. Regenerar la vista legible:

   ```
   make guiones
   ```

3. Audios de borrador de los textos nuevos o cambiados:

   ```
   .venv/bin/python .claude/skills/rehacer-capitulo-por-escenas/scripts/audios_capitulo.py <campaña> <n> --escribir
   ```

   Luego, el comando `make audio-borrador …` que te indica. Este script escribe en el guion las rutas de audio que falten y compara los textos con git (`--desde HEAD`). La voz final (`make audio-final`) solo se genera cuando el usuario lo pide.
4. Subir las versiones de caché:
   - `const V = '?v=N'` en `public/tienda/js/secciones/mapas.js` (el guion se pide con ese `?v=`);
   - `mapas.js?v=` en `main.js`;
   - `.version-app` y `base.css?v=` en `public/mesa-k7q2.html`.
5. Pasar las pruebas: `make check-css`, `make probar` y `make probar-enigmas`.

Para jugar un camino en el navegador:

```
.venv/bin/python .claude/skills/rehacer-capitulo-por-escenas/scripts/recorrer.py <campaña> <n> "opción" SIGUE GANADO ...
```

## Eventos opcionales, monedas y cofres del mapa

En los capítulos I-IV de «El Aliento Helado» **no se regala nada**: las monedas y los cofres se ganan dentro del mapa.

| Capítulo | Monedas de eventos (tabla de `simulacion/reporte.html`, dato fijo) | 4 cofres |
|---|---|---|
| I | 5 | 2 de nivel 1 y 2 de nivel 2 |
| II | 10 | 2 de nivel 2 y 2 de nivel 3 |
| III | 15 | 2 de nivel 3 y 2 de nivel 4 |
| IV | 30 | 2 de nivel 4 y 2 de nivel 5 |

De cada capítulo, **2 cofres a la vista** (`visible: true`, seña 👁️ en el mapa) y **2 ocultos** (`visible: false`, seña ⛏️).

```jsonc
"cofres": [ { "id": "roca", "x": 10, "y": 20, "nivel": 2, "visible": false, "texto": "dónde está" } ],  // exactamente 4
"eventos": {
  "<id>": {                              // sin puntos en el id
    "en": ["<escena de la historia>"],   // escenas donde sale como opción extra (con combate: tras ganarlo). Nunca en `sigue`, `fin` o `enigma`
    "si": [], "salvo": [],               // opcional: marcas (de la historia o de otros eventos)
    "resumen": "Qué pasa, cómo se gana y qué se arriesga.",  // para el máster: sale bajo el mapa junto al nombre
    "opcion": "Algo se queja bajo las tablas: vamos a ver qué es",
    "emoji": "🎲", "titulo": "El trilero", "x": 50, "y": 70,   // emoji, nombre y sitio en el mapa
    "inicio": "<id local>",
    "escenas": {
      "<id local>": {
        "titulo", "lugar", "narracion", "master",   // x/y opcionales (si faltan, las del evento)
        "pnj": ["id de public/pnj/pnj.json"],       // muestra su retrato
        "monedas": 2,                    // ganadas (o perdidas, en negativo) al llegar aquí; la app lleva la cuenta
        "cofre": "<id de cofres>",       // aquí se abre ese cofre
        "marca": ["maldito-x"],          // marcas nuevas (con su texto en `estados`)
        // y UNA de estas tres: "pregunta" + "opciones" [{opcion, lectura, va_a (id local), nota, si, salvo}],
        // "sigue": "<id local>", o "vuelve": true   (devuelve al grupo a la escena de la historia de la que salió)
        "repetible": true,               // junto a "vuelve": se echaron atrás; el evento se sigue ofreciendo (sin monedas ni cofre en ese camino)
        "sin_robo": true                 // escena de encuentro donde el PNJ no está al alcance (se fue, murió, encerrado…); si falta, se ofrece robarle
      }
    }
  }
}
```

- **Nada forzado**: cada encuentro tiene un porqué dentro de la historia (quién es, por qué está justo ahí, qué le pasó, qué tiene que ver con la Hermandad, Tormund o la dragona). El lugar está helado y desolado: quien aparece es víctima, prisionero, fugitivo, perdido o alguien con un motivo claro.
- Las escenas de la historia también pueden llevar `monedas` y `cofre` (las que ya daban algo).
- Los eventos **no cambian la red principal**: ni sus opciones, ni sus marcas, ni los 4 combates. Un combate dentro de un evento es extra (`combate` + `despues`) y no cuenta.
- En `si`/`salvo` de dentro de un evento, una escena suya se cita como `<evento>.<id local>`.
- Las tiradas se resuelven como dos opciones («Sacamos 11 o más» / «Sacamos 10 o menos»), con la cifra en la narración o en la nota.
- Terminado un evento (por un `vuelve` sin `repetible`) deja de ofrecerse.
- `"eventos_recordados": true` (raíz del guion; hoy, cap. III de «El Aliento Helado»): un evento ya visto y sin terminar se sigue ofreciendo desde cualquier escena de decisión, bajo «Lugares que dejasteis pendientes», con su `"vuelta": { "opcion", "lectura", "audio" }`.
- **La opción de un evento se entiende sola**: una frase corta con lo que se ve u oye y la acción («Se ve un baúl junto al sendero: ir a leer su tapa.»). Sin párrafo de presentación aparte (ya no existe `gancho`).
- `make validar-guion` revisa además la forma de los eventos y los cofres, y lista las monedas de cada evento (solo suma; no simula).
