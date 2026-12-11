<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-5.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo V: La puerta del abismo

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-5.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/cementerio.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=5`

**Objetivo:** Vencer al Hechicero Demoníaco y a sus dos esbirros antes de que abra del todo la puerta de su mundo.

**Cómo es el mapa:** Un cementerio visto desde arriba. Dos caminos de piedra se cruzan en una plaza redonda, bordeada por un murete, con una gran estatua de alas abiertas en el centro. Cada camino tiene escaleras de piedra. Alrededor, hierba y lápidas torcidas, con terraplenes en las esquinas. Se entra por el camino del sur.

**Escena inicial:** `llegada` · **Escenas:** 6 · **Combates:** 3 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|

## Personajes

- **El Hechicero Demoníaco** (jefe final): El amo de la Hermandad del Hueso. Abre al pie de la estatua la puerta de su mundo con el aliento de la dragona. *Cómo interpretarlo:* Pausado y cortés hasta que le hieren; la voz le sale como del fondo de un pozo. *Qué sabe:* Que si le quitan el orbe, la puerta se cierra y lo arrastra con ella.
- **Los dos esbirros** (Wendigo del Musgo y Golem de Piedra): Criaturas que el Hechicero ha levantado de la tierra y las piedras del cementerio. *Cómo interpretarlo:* No hablan: crujen y avanzan. *Qué sabe:* Nada que cuente.
- **Velgrima** (aliada): La dragona de hueso, ya libre. Solo acude si la llaman con su escama; al final viene por su aliento. *Cómo interpretarlo:* Rugidos y resoplidos de escarcha. *Qué sabe:* Nada que pueda contar.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada["El cementerio de la colina"]
  batalla_frente(["👑 De frente"])
  batalla_lapidas(["👑 Entre las tumbas"])
  batalla_escama(["👑 La llamada"])
  orbe_roto((" El aliento vuelve a casa "))
  orbe_velgrima((" De vuelta a su dueña "))
  llegada -->|"Subimos de frente por el camino de piedr"| batalla_frente
  llegada -->|"Rodeamos agachados entre las lápidas de "| batalla_lapidas
  llegada -->|"Alzamos al cielo la escama gris de Velgr"| batalla_escama
  batalla_frente -->|"Rompemos el orbe contra la estatua"| orbe_roto
  batalla_frente -->|"Se lo ofrecemos a la dragona"| orbe_velgrima
  batalla_lapidas -->|"Rompemos el orbe contra la estatua"| orbe_roto
  batalla_lapidas -->|"Se lo ofrecemos a la dragona"| orbe_velgrima
  batalla_escama -->|"Rompemos el orbe contra la estatua"| orbe_roto
  batalla_escama -->|"Se lo ofrecemos a la dragona"| orbe_velgrima
  class batalla_frente combate
  class batalla_lapidas combate
  class batalla_escama combate
  class orbe_roto fin
  class orbe_velgrima fin
  classDef combate fill:#f8d7d7,stroke:#a33
  classDef enigma fill:#e6dcf5,stroke:#63a
  classDef fin fill:#d7f0d7,stroke:#393
```

## Opciones comunes

### `el-orbe` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Rompemos el orbe contra la estatua | `orbe-roto` | siempre | Fin de la campaña. |
| Se lo ofrecemos a la dragona | `orbe-velgrima` | siempre | Fin de la campaña. |

## Escenas

### `llegada` — El cementerio de la colina

*Escena* · Lugar: Entrada sur del cementerio · Posición: x 47.5 %, y 92 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Subís a la colina al caer la noche y, al cruzar la entrada del sur, la nieve se acaba: aquí la hierba está verde y la tierra quema. El camino de piedra sube entre lápidas torcidas hasta una plaza redonda donde se cruza con otro camino. En el centro, bajo la gran estatua de alas abiertas, el Hechicero Demoníaco, apoyado en un báculo nuevo, alza el orbe lleno de aliento azul, y el aire empieza a rasgarse a su alrededor. A un lado se levanta una criatura de corteza y musgo. Al otro, un coloso de roca. La puerta de su mundo se está abriendo.

**Para el máster:** Batalla final: el Hechicero Demoníaco (nivel 6) con dos esbirros de nivel 5. Antes de leer las opciones, preguntad si guardan la escama gris de Velgrima (capítulo IV).

**Pregunta:** ¿Cómo empezáis la última batalla?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Subimos de frente por el camino de piedra, hacia la estatua | Subir de frente por el camino de piedra, hacia la estatua. | `batalla-frente` | siempre | Combate normal. |
| 2 | Rodeamos agachados entre las lápidas de la izquierda | Rodear agachados entre las lápidas de la izquierda. | `batalla-lapidas` | siempre | Cada héroe tira d20; con 8 o menos tropieza y empieza tumbado; el resto actúa primero. |
| 3 | Alzamos al cielo la escama gris de Velgrima | Alzar al cielo la escama gris de Velgrima. | `batalla-escama` | siempre | SOLO si la consiguieron en el capítulo IV. Los héroes actúan primero. |

### `batalla-frente` — De frente

*Jefe* · Lugar: El camino sur, ante la plaza · Posición: x 47.5 %, y 66 %

Llegan desde: `llegada`

**Narración** (leer en voz alta):
> Subís por el camino con las armas en alto y cruzáis las escaleras de piedra. El Hechicero baja el báculo y os mira tras la máscara. «Habéis venido hasta mi puerta. Qué amables: así no tengo que ir a buscaros.» Sus dos criaturas avanzan a la vez.

**Para el máster:** BATALLA FINAL de la campaña.

**Combate:** Hechicero Demoníaco + Wendigo del Musgo + Golem de Piedra. Combate normal. *Despliegue:* El Hechicero en la plaza, al pie de la estatua; el Wendigo entre las lápidas de la izquierda y el Golem en el camino, al otro lado de la plaza.

**Tras el combate:**
> El Hechicero cae de rodillas al pie de la estatua. Esta vez no puede salir volando: la puerta de su mundo se cierra con un trueno y se lo traga, y sobre la piedra solo quedan su túnica vacía y la máscara de calavera partida. Los esbirros se desmoronan en un montón de ramas y rocas. El orbe rueda hasta vuestros pies, todavía lleno del aliento azul de la dragona. Desde lo alto llega un aleteo enorme.

**Pregunta:** ¿Qué hacéis con el orbe?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Rompemos el orbe contra la estatua | Romper el orbe contra la estatua. | `orbe-roto` | siempre | Fin de la campaña. |
| 2 ᶜ | Se lo ofrecemos a la dragona | Ofrecérselo a la dragona. | `orbe-velgrima` | siempre | Fin de la campaña. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `batalla-lapidas` — Entre las tumbas

*Jefe* · Lugar: Las lápidas al suroeste de la plaza · Posición: x 33 %, y 66 %

Llegan desde: `llegada`

**Narración** (leer en voz alta):
> Os metéis entre las lápidas de la izquierda, pisando con cuidado la tierra caliente. Alguna losa baila bajo los pies. Cuando saltáis a la plaza desde el costado, el Hechicero aún mira hacia el camino. «¿Por ahí?», ruge, y sus criaturas se revuelven para cortaros el paso.

**Para el máster:** BATALLA FINAL de la campaña.

**Combate:** Hechicero Demoníaco + Wendigo del Musgo + Golem de Piedra. Quien falló la tirada empieza tumbado; el resto de héroes actúa primero. *Despliegue:* El Hechicero en la plaza, al pie de la estatua; el Wendigo entre las lápidas de la derecha y el Golem en el camino, al otro lado de la plaza.

**Tras el combate:**
> El Hechicero cae de rodillas al pie de la estatua. Esta vez no puede salir volando: la puerta de su mundo se cierra con un trueno y se lo traga, y sobre la piedra solo quedan su túnica vacía y la máscara de calavera partida. Los esbirros se desmoronan en un montón de ramas y rocas. El orbe rueda hasta vuestros pies, todavía lleno del aliento azul de la dragona. Desde lo alto llega un aleteo enorme.

**Pregunta:** ¿Qué hacéis con el orbe?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Rompemos el orbe contra la estatua | Romper el orbe contra la estatua. | `orbe-roto` | siempre | Fin de la campaña. |
| 2 ᶜ | Se lo ofrecemos a la dragona | Ofrecérselo a la dragona. | `orbe-velgrima` | siempre | Fin de la campaña. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `batalla-escama` — La llamada

*Jefe* · Lugar: El camino sur, ante la plaza · Posición: x 47.5 %, y 76 %

Llegan desde: `llegada`

**Narración** (leer en voz alta):
> Alzáis la escama gris. Está tibia, y brilla. Un rugido responde desde las cumbres y una sombra enorme pasa sobre las tumbas: Velgrima. Su resoplido cubre de escarcha la plaza entera y el Hechicero retrocede, cegado, maldiciendo. La dragona remonta el vuelo. El resto es cosa vuestra.

**Para el máster:** BATALLA FINAL de la campaña.

**Combate:** Hechicero Demoníaco + Wendigo del Musgo + Golem de Piedra. Los héroes actúan primero. *Despliegue:* El Hechicero en la plaza, al pie de la estatua; el Wendigo entre las lápidas de la izquierda y el Golem en el camino, al otro lado de la plaza.

**Tras el combate:**
> El Hechicero cae de rodillas al pie de la estatua. Esta vez no puede salir volando: la puerta de su mundo se cierra con un trueno y se lo traga, y sobre la piedra solo quedan su túnica vacía y la máscara de calavera partida. Los esbirros se desmoronan en un montón de ramas y rocas. El orbe rueda hasta vuestros pies, todavía lleno del aliento azul de la dragona. Desde lo alto llega un aleteo enorme.

**Pregunta:** ¿Qué hacéis con el orbe?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Rompemos el orbe contra la estatua | Romper el orbe contra la estatua. | `orbe-roto` | siempre | Fin de la campaña. |
| 2 ᶜ | Se lo ofrecemos a la dragona | Ofrecérselo a la dragona. | `orbe-velgrima` | siempre | Fin de la campaña. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `orbe-roto` — El aliento vuelve a casa

*Fin* · Lugar: La plaza de la estatua · Posición: x 50 %, y 55 %

Llegan desde: `batalla-escama`, `batalla-frente`, `batalla-lapidas`

**Narración** (leer en voz alta):
> Estrelláis el orbe contra el pedestal de la estatua. Estalla en mil esquirlas y el aliento azul sube en un remolino hacia lo alto, donde la dragona de hueso lo recibe con las fauces abiertas. El viento deja de oler a hierro. Por primera vez en muchos meses, empieza a caer una lluvia tibia.

**Fin del capítulo** (la carta añade la vuelta a la taberna: resumen del botín y compras; en la taberna no se dan monedas).

### `orbe-velgrima` — De vuelta a su dueña

*Fin* · Lugar: La plaza de la estatua · Posición: x 52 %, y 55 %

Llegan desde: `batalla-escama`, `batalla-frente`, `batalla-lapidas`

**Narración** (leer en voz alta):
> Levantáis el orbe con las dos manos. Velgrima se posa entre las tumbas con un temblor, acerca el hocico y aspira despacio hasta que el cristal queda vacío. Os mira largo rato, resopla un poco de escarcha sobre vuestras cabezas, como quien da las gracias, y alza el vuelo hacia sus glaciares.

**Fin del capítulo** (la carta añade la vuelta a la taberna: resumen del botín y compras; en la taberna no se dan monedas).

