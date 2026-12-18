<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-4.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo IV: La puerta del abismo

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-4.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/cementerio.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=4`

**Objetivo:** Reunir las cinco piedras talladas (dos en el cementerio y tres tras los portales), resolver el acertijo de la estatua y vencer a los cuatro Devoradores que suben del abismo.

**Cómo es el mapa:** Cementerio visto desde arriba. Dos caminos de piedra se cruzan en una plaza redonda (centro) con una estatua de ángel de alas abiertas; los caminos norte, sur, este y oeste tienen escaleras. Hierba y lápidas torcidas alrededor; se entra por el camino del sur (abajo). Sarcófago de piedra de tapa corrida al oeste del camino del sur (x33,y61). Tumba con flores rojas al este de la plaza (x85,y35). Ruinas de una vieja tumba (muros bajos) al noroeste (x22,y18): portal de madera de arriba redonda. Acantilado de roca con enredaderas en la esquina noreste (x94,y11): entrada con una cabeza de hidra a cada lado. Muro de piedra y zanja de tierra al suroeste (x14,y88): puerta de la calavera. Los portales llevan a otros mapas: iglesia (portal del arco), cueva con lago verde (hidras) y campo de cultivo con un esqueleto gigante (calavera).

**Escena inicial:** `llegada` · **Escenas:** 17 · **Combates:** 4 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|
| `piramide` | `tumba-piramide` | Tienen la piedra de la pirámide |
| `ojo` | `tumba-ojo` | Tienen la piedra del ojo |
| `rayo` | `arco` | Tienen la piedra del rayo |
| `remolino` | `hidras` | Tienen la piedra del remolino |
| `espada` | `calavera` | Tienen la piedra de la espada |

## Personajes

- **Devorador Soberano** (jefe final (nivel 7)): El líder del grupo: un ilítido de túnica de gala que flota a un palmo del suelo. Cuelga del cinto la máscara del Hechicero. *Cómo interpretarlo:* Habla despacio y con desprecio, sin moverse. *Qué sabe:* Que el Hechicero Demoníaco solo era su criado y que las cinco piedras eran la única forma de abrirles la puerta.
- **Devorador Hechicero** (nivel 6): Ilítido con capucha y un bastón retorcido. *Cómo interpretarlo:* Susurra conjuros y no deja de mirar a los héroes. *Qué sabe:* Nada que cuente.
- **Devorador Tentacular** (nivel 6): Ilítido con capucha y un tentáculo enorme que le sale de la espalda. *Cómo interpretarlo:* Silencioso; el tentáculo se mueve solo. *Qué sabe:* Nada que cuente.
- **Devorador Acorazado** (nivel 6): Ilítido con una armadura normal y una espada. *Cómo interpretarlo:* Directo y frío, como un soldado. *Qué sabe:* Nada que cuente.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada["El cementerio de la colina"]
  plaza["La plaza del ángel"]
  estatua["Los cinco huecos"]
  tumba_piramide["El sarcófago de la tapa corrida"]
  tumba_ojo["La tumba de las flores rojas"]
  portal_arco["El portal del arco"]
  arco(["⚔ La iglesia sin tiempo"])
  portal_hidras["La entrada de las hidras"]
  hidras(["⚔ El lago del remolino"])
  portal_calavera["La puerta de la calavera"]
  calavera(["⚔ El campo del gigante"])
  acertijo["El acertijo de la estatua"]
  acertijo_fallo["Las piedras queman"]
  acertijo_2["La segunda oportunidad"]
  acertijo_sangre["La ofrenda de sangre"]
  abismo(["👑 El abismo se abre"])
  fin((" Fin de la campaña "))
  llegada -->|"Rodeamos la estatua del ángel para mirar [salvo estatua]"| estatua
  llegada -->|"Nos acercamos al sarcófago de piedra de  [salvo tumba-piramide]"| tumba_piramide
  llegada -->|"Vamos a la tumba de las flores rojas, al [salvo tumba-ojo]"| tumba_ojo
  llegada -->|"Vamos al portal de madera de arriba redo [salvo arco]"| portal_arco
  llegada -->|"Vamos a la entrada de roca con una cabez [salvo hidras]"| portal_hidras
  llegada -->|"Vamos a la puerta de la calavera, junto  [salvo calavera]"| portal_calavera
  llegada -->|"Volvemos a la estatua con las cinco pied [si piramide y ojo y rayo y remolino y espada; salvo abismo]"| acertijo
  plaza -->|"Rodeamos la estatua del ángel para mirar [salvo estatua]"| estatua
  plaza -->|"Nos acercamos al sarcófago de piedra de  [salvo tumba-piramide]"| tumba_piramide
  plaza -->|"Vamos a la tumba de las flores rojas, al [salvo tumba-ojo]"| tumba_ojo
  plaza -->|"Vamos al portal de madera de arriba redo [salvo arco]"| portal_arco
  plaza -->|"Vamos a la entrada de roca con una cabez [salvo hidras]"| portal_hidras
  plaza -->|"Vamos a la puerta de la calavera, junto  [salvo calavera]"| portal_calavera
  plaza -->|"Volvemos a la estatua con las cinco pied [si piramide y ojo y rayo y remolino y espada; salvo abismo]"| acertijo
  estatua -->|"Rodeamos la estatua del ángel para mirar [salvo estatua]"| estatua
  estatua -->|"Nos acercamos al sarcófago de piedra de  [salvo tumba-piramide]"| tumba_piramide
  estatua -->|"Vamos a la tumba de las flores rojas, al [salvo tumba-ojo]"| tumba_ojo
  estatua -->|"Vamos al portal de madera de arriba redo [salvo arco]"| portal_arco
  estatua -->|"Vamos a la entrada de roca con una cabez [salvo hidras]"| portal_hidras
  estatua -->|"Vamos a la puerta de la calavera, junto  [salvo calavera]"| portal_calavera
  estatua -->|"Volvemos a la estatua con las cinco pied [si piramide y ojo y rayo y remolino y espada; salvo abismo]"| acertijo
  tumba_piramide -->|"Rodeamos la estatua del ángel para mirar [salvo estatua]"| estatua
  tumba_piramide -->|"Nos acercamos al sarcófago de piedra de  [salvo tumba-piramide]"| tumba_piramide
  tumba_piramide -->|"Vamos a la tumba de las flores rojas, al [salvo tumba-ojo]"| tumba_ojo
  tumba_piramide -->|"Vamos al portal de madera de arriba redo [salvo arco]"| portal_arco
  tumba_piramide -->|"Vamos a la entrada de roca con una cabez [salvo hidras]"| portal_hidras
  tumba_piramide -->|"Vamos a la puerta de la calavera, junto  [salvo calavera]"| portal_calavera
  tumba_piramide -->|"Volvemos a la estatua con las cinco pied [si piramide y ojo y rayo y remolino y espada; salvo abismo]"| acertijo
  tumba_ojo -->|"Rodeamos la estatua del ángel para mirar [salvo estatua]"| estatua
  tumba_ojo -->|"Nos acercamos al sarcófago de piedra de  [salvo tumba-piramide]"| tumba_piramide
  tumba_ojo -->|"Vamos a la tumba de las flores rojas, al [salvo tumba-ojo]"| tumba_ojo
  tumba_ojo -->|"Vamos al portal de madera de arriba redo [salvo arco]"| portal_arco
  tumba_ojo -->|"Vamos a la entrada de roca con una cabez [salvo hidras]"| portal_hidras
  tumba_ojo -->|"Vamos a la puerta de la calavera, junto  [salvo calavera]"| portal_calavera
  tumba_ojo -->|"Volvemos a la estatua con las cinco pied [si piramide y ojo y rayo y remolino y espada; salvo abismo]"| acertijo
  portal_arco -.-> arco
  arco -.-> plaza
  portal_hidras -.-> hidras
  hidras -.-> plaza
  portal_calavera -.-> calavera
  calavera -.-> plaza
  acertijo -->|"Sí, las hemos puesto en su orden"| abismo
  acertijo -->|"No, nos hemos equivocado"| acertijo_fallo
  acertijo_fallo -.-> acertijo_2
  acertijo_2 -->|"Sí, las hemos puesto en su orden"| abismo
  acertijo_2 -->|"No, volvemos a equivocarnos"| acertijo_sangre
  acertijo_sangre -.-> abismo
  abismo -.-> fin
  class arco combate
  class hidras combate
  class calavera combate
  class abismo combate
  class fin fin
  classDef combate fill:#f8d7d7,stroke:#a33
  classDef enigma fill:#e6dcf5,stroke:#63a
  classDef fin fill:#d7f0d7,stroke:#393
```

## Opciones comunes

### `hub` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Rodeamos la estatua del ángel para mirar de cerca los cinco huecos | `estatua` | salvo `estatua` | Solo mirar: no hay combate. |
| Nos acercamos al sarcófago de piedra de la tapa corrida, junto al camino del sur | `tumba-piramide` | salvo `tumba-piramide` | Una de las dos piedras del cementerio. Sin combate. |
| Vamos a la tumba de las flores rojas, al este de la plaza | `tumba-ojo` | salvo `tumba-ojo` | Una de las dos piedras del cementerio. Sin combate. |
| Vamos al portal de madera de arriba redonda, entre las ruinas del noroeste | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| Vamos a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| Vamos a la puerta de la calavera, junto al muro de piedra del suroeste | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| Volvemos a la estatua con las cinco piedras en la mano | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

## Escenas

### `llegada` — El cementerio de la colina

*Escena* · Lugar: Entrada sur del cementerio · Posición: x 49 %, y 92 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Esa noche las campanas de la colina suenan solas, y al alba subís hasta el cementerio por el camino de piedra que entra por el sur. La niebla se arrastra entre las lápidas torcidas y, al fondo, en una plaza redonda, se alza un ángel de piedra con las alas abiertas. Al pie de la estatua, en el basamento, veis cinco huecos redondos, todos vacíos, como si faltaran cinco piedras. Bajo el musgo hay letras talladas: «Cinco piedras cierran la puerta. Cinco piedras la abren. Quien la abra sin ellas no saldrá». El suelo late bajo vuestras botas, como un corazón enorme.

**Para el máster:** Capítulo final. Objetivo: reunir las 5 piedras talladas (pirámide, ojo, rayo, espada y remolino). Dos están en el cementerio y tres detrás de tres portales; cada portal acaba en un combate (una bestia de nivel 6 y dos de nivel 5). Con las cinco piedras, la estatua propone un acertijo físico: ellos colocan las piedras en el orden correcto. Si aciertan, se abre el abismo y hay batalla final contra cuatro Devoradores. Todo se puede hacer en el orden que quieran.

**Pregunta:** ¿Por dónde empezáis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Rodeamos la estatua del ángel para mirar de cerca los cinco huecos | Rodear la estatua del ángel para mirar de cerca los cinco huecos. | `estatua` | salvo `estatua` | Solo mirar: no hay combate. |
| 2 ᶜ | Nos acercamos al sarcófago de piedra de la tapa corrida, junto al camino del sur | Acercarse al sarcófago de piedra de la tapa corrida, junto al camino del sur. | `tumba-piramide` | salvo `tumba-piramide` | Una de las dos piedras del cementerio. Sin combate. |
| 3 ᶜ | Vamos a la tumba de las flores rojas, al este de la plaza | Ir a la tumba de las flores rojas, al este de la plaza. | `tumba-ojo` | salvo `tumba-ojo` | Una de las dos piedras del cementerio. Sin combate. |
| 4 ᶜ | Vamos al portal de madera de arriba redonda, entre las ruinas del noroeste | Ir al portal de madera de arriba redonda, entre las ruinas del noroeste. | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 5 ᶜ | Vamos a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste | Ir a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste. | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 6 ᶜ | Vamos a la puerta de la calavera, junto al muro de piedra del suroeste | Ir a la puerta de la calavera, junto al muro de piedra del suroeste. | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 7 ᶜ | Volvemos a la estatua con las cinco piedras en la mano | Volver a la estatua con las cinco piedras en la mano. | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `plaza` — La plaza del ángel

*Escena* · Lugar: Plaza redonda del centro · Posición: x 50 %, y 55 %

Llegan desde: `arco` (sigue), `calavera` (sigue), `hidras` (sigue)

**Narración** (leer en voz alta):
> Volvéis a la plaza redonda. La niebla se ha espesado un poco más y el ángel de piedra sigue con las alas abiertas, mirando a ningún sitio. Las campanas, sin que nadie las toque, siguen sonando a lo lejos. Quedan sitios por ver.

**Para el máster:** Lleva la cuenta de las piedras con ellos: pirámide, ojo, rayo, espada y remolino.

**Pregunta:** ¿Adónde vais ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Rodeamos la estatua del ángel para mirar de cerca los cinco huecos | Rodear la estatua del ángel para mirar de cerca los cinco huecos. | `estatua` | salvo `estatua` | Solo mirar: no hay combate. |
| 2 ᶜ | Nos acercamos al sarcófago de piedra de la tapa corrida, junto al camino del sur | Acercarse al sarcófago de piedra de la tapa corrida, junto al camino del sur. | `tumba-piramide` | salvo `tumba-piramide` | Una de las dos piedras del cementerio. Sin combate. |
| 3 ᶜ | Vamos a la tumba de las flores rojas, al este de la plaza | Ir a la tumba de las flores rojas, al este de la plaza. | `tumba-ojo` | salvo `tumba-ojo` | Una de las dos piedras del cementerio. Sin combate. |
| 4 ᶜ | Vamos al portal de madera de arriba redonda, entre las ruinas del noroeste | Ir al portal de madera de arriba redonda, entre las ruinas del noroeste. | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 5 ᶜ | Vamos a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste | Ir a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste. | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 6 ᶜ | Vamos a la puerta de la calavera, junto al muro de piedra del suroeste | Ir a la puerta de la calavera, junto al muro de piedra del suroeste. | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 7 ᶜ | Volvemos a la estatua con las cinco piedras en la mano | Volver a la estatua con las cinco piedras en la mano. | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `estatua` — Los cinco huecos

*Escena* · Lugar: Pie de la estatua del ángel · Posición: x 50 %, y 47 %

Llegan desde: `estatua`, `llegada`, `plaza`, `tumba-ojo`, `tumba-piramide`

**Narración** (leer en voz alta):
> Rodeáis el basamento de la estatua. Es un anillo de piedra fría con cinco huecos redondos, del tamaño de un puño. Sobre cada hueco hay un símbolo tallado: una pirámide, un ojo, un rayo, una espada y un remolino. Más abajo el musgo tapa otras letras, que no se dejan leer, como si esperaran algo. Con la mano notáis que las cinco piedras cabrían justo. Ahora sabéis qué buscar.

**Para el máster:** Aún no hay acertijo: las letras de debajo solo se leen cuando las cinco piedras están a la vista.

**Pregunta:** ¿Adónde vais ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Rodeamos la estatua del ángel para mirar de cerca los cinco huecos | Rodear la estatua del ángel para mirar de cerca los cinco huecos. | `estatua` | salvo `estatua` | Solo mirar: no hay combate. |
| 2 ᶜ | Nos acercamos al sarcófago de piedra de la tapa corrida, junto al camino del sur | Acercarse al sarcófago de piedra de la tapa corrida, junto al camino del sur. | `tumba-piramide` | salvo `tumba-piramide` | Una de las dos piedras del cementerio. Sin combate. |
| 3 ᶜ | Vamos a la tumba de las flores rojas, al este de la plaza | Ir a la tumba de las flores rojas, al este de la plaza. | `tumba-ojo` | salvo `tumba-ojo` | Una de las dos piedras del cementerio. Sin combate. |
| 4 ᶜ | Vamos al portal de madera de arriba redonda, entre las ruinas del noroeste | Ir al portal de madera de arriba redonda, entre las ruinas del noroeste. | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 5 ᶜ | Vamos a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste | Ir a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste. | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 6 ᶜ | Vamos a la puerta de la calavera, junto al muro de piedra del suroeste | Ir a la puerta de la calavera, junto al muro de piedra del suroeste. | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 7 ᶜ | Volvemos a la estatua con las cinco piedras en la mano | Volver a la estatua con las cinco piedras en la mano. | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `tumba-piramide` — El sarcófago de la tapa corrida

*Escena* · Lugar: Junto al camino del sur, a la izquierda · Posición: x 33 %, y 61 % · Pone marcas: `piramide`

Llegan desde: `estatua`, `llegada`, `plaza`, `tumba-ojo`, `tumba-piramide`

**Narración** (leer en voz alta):
> Junto al camino del sur hay un sarcófago de piedra con la tapa corrida, como si alguien hubiera mirado dentro hace poco. Entre la tapa y el borde brilla algo. Entre todos empujáis la losa. Dentro no hay cuerpo, solo un hueco con forma de puño, y en él, sobre una tela podrida, descansa una piedra negra tallada con una pirámide. Está helada y pesa más de lo que parece.

**Para el máster:** Piedra de la PIRÁMIDE. Se la quedan y la guarda quien digan.

**Pregunta:** ¿Adónde vais ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Rodeamos la estatua del ángel para mirar de cerca los cinco huecos | Rodear la estatua del ángel para mirar de cerca los cinco huecos. | `estatua` | salvo `estatua` | Solo mirar: no hay combate. |
| 2 ᶜ | Nos acercamos al sarcófago de piedra de la tapa corrida, junto al camino del sur | Acercarse al sarcófago de piedra de la tapa corrida, junto al camino del sur. | `tumba-piramide` | salvo `tumba-piramide` | Una de las dos piedras del cementerio. Sin combate. |
| 3 ᶜ | Vamos a la tumba de las flores rojas, al este de la plaza | Ir a la tumba de las flores rojas, al este de la plaza. | `tumba-ojo` | salvo `tumba-ojo` | Una de las dos piedras del cementerio. Sin combate. |
| 4 ᶜ | Vamos al portal de madera de arriba redonda, entre las ruinas del noroeste | Ir al portal de madera de arriba redonda, entre las ruinas del noroeste. | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 5 ᶜ | Vamos a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste | Ir a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste. | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 6 ᶜ | Vamos a la puerta de la calavera, junto al muro de piedra del suroeste | Ir a la puerta de la calavera, junto al muro de piedra del suroeste. | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 7 ᶜ | Volvemos a la estatua con las cinco piedras en la mano | Volver a la estatua con las cinco piedras en la mano. | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `tumba-ojo` — La tumba de las flores rojas

*Escena* · Lugar: Al este de la plaza · Posición: x 85 %, y 35 % · Pone marcas: `ojo`

Llegan desde: `estatua`, `llegada`, `plaza`, `tumba-ojo`, `tumba-piramide`

**Narración** (leer en voz alta):
> Al este de la plaza, entre tumbas rotas, crece un ramo de flores rojas sobre una lápida plana. Son las únicas flores frescas del cementerio, y alguien las pone cada día. Bajo las flores la lápida suena hueca. La levantáis y, dentro, envuelta en un pañuelo, hay una piedra tallada con un ojo abierto. Al cogerla, sentís que el ojo os sigue con la mirada.

**Para el máster:** Piedra del OJO. Se la quedan y la guarda quien digan.

**Pregunta:** ¿Adónde vais ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Rodeamos la estatua del ángel para mirar de cerca los cinco huecos | Rodear la estatua del ángel para mirar de cerca los cinco huecos. | `estatua` | salvo `estatua` | Solo mirar: no hay combate. |
| 2 ᶜ | Nos acercamos al sarcófago de piedra de la tapa corrida, junto al camino del sur | Acercarse al sarcófago de piedra de la tapa corrida, junto al camino del sur. | `tumba-piramide` | salvo `tumba-piramide` | Una de las dos piedras del cementerio. Sin combate. |
| 3 ᶜ | Vamos a la tumba de las flores rojas, al este de la plaza | Ir a la tumba de las flores rojas, al este de la plaza. | `tumba-ojo` | salvo `tumba-ojo` | Una de las dos piedras del cementerio. Sin combate. |
| 4 ᶜ | Vamos al portal de madera de arriba redonda, entre las ruinas del noroeste | Ir al portal de madera de arriba redonda, entre las ruinas del noroeste. | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 5 ᶜ | Vamos a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste | Ir a la entrada de roca con una cabeza de hidra a cada lado, en la esquina noreste. | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 6 ᶜ | Vamos a la puerta de la calavera, junto al muro de piedra del suroeste | Ir a la puerta de la calavera, junto al muro de piedra del suroeste. | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 7 ᶜ | Volvemos a la estatua con las cinco piedras en la mano | Volver a la estatua con las cinco piedras en la mano. | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `portal-arco` — El portal del arco

*Escena* · Lugar: Ruinas del noroeste · Posición: x 22 %, y 18 %

Llegan desde: `estatua`, `llegada`, `plaza`, `tumba-ojo`, `tumba-piramide`

**Narración** (leer en voz alta):
> Entre los muros caídos de una vieja tumba, en el noroeste, se alza un portal que no debería estar ahí: una puerta de madera oscura con la parte de arriba redonda, claveteada de hierro y con una mirilla en lo alto. No hay pared a su alrededor, y por los lados se ve la hierba. Pero por la rendija de abajo se cuela una luz de velas y huele a cera fría. Al otro lado hay otro lugar.

**Para el máster:** Portal 1 de 3. Al otro lado: una iglesia. Piedra del RAYO. Combate al final: Gárgola Alabardera (nivel 6), Golem de Piedra y León Alado (nivel 5).

**Sigue sin elegir →** `arco`

### `arco` — La iglesia sin tiempo

*Combate* · Lugar: Pasillo central de la iglesia · Posición: x 40 %, y 50 % · Pone marcas: `rayo`

Llegan desde: `portal-arco` (sigue)

**Narración** (leer en voz alta):
> Cruzáis y la puerta se cierra sola a vuestra espalda. Estáis en una iglesia de piedra: filas de bancos de madera, una alfombra roja que llega hasta el altar y velas encendidas que nadie ha encendido. Sobre el altar, al fondo, crepita una luz amarilla, como una tormenta pequeña: una piedra tallada con un rayo. Entre ella y vosotros esperan tres guardianes: una gárgola con una alabarda enorme, un coloso de bloques de piedra y un león con alas, agazapado entre los bancos.

**Combate:** Gárgola Alabardera + Golem de Piedra + León Alado. Los tres guardan el altar; la gárgola es la de nivel 6. *Despliegue:* Los héroes entran por la puerta del oeste, a la izquierda. La gárgola espera sobre la alfombra roja, el golem entre los bancos del norte y el león entre los del sur.

**Tras el combate:**
> Cae el último guardián y las velas se apagan una a una. Sobre el altar, entre dos candelabros, la piedra con el rayo palpita caliente; al cogerla, os cosquillea la mano hasta el codo. Detrás de vosotros, la puerta de arriba redonda se abre sola y deja ver otra vez la niebla del cementerio.

**Para el máster (tras el combate):** Piedra del RAYO conseguida.

**Sigue sin elegir →** `plaza`

### `portal-hidras` — La entrada de las hidras

*Escena* · Lugar: Acantilado de la esquina noreste · Posición: x 94 %, y 11 %

Llegan desde: `estatua`, `llegada`, `plaza`, `tumba-ojo`, `tumba-piramide`

**Narración** (leer en voz alta):
> En el acantilado de la esquina noreste, bajo las enredaderas, la roca se abre en una entrada tallada. Dos cabezas de hidra de piedra, una a cada lado, enseñan colmillos del largo de un brazo y vigilan un hueco negro. De dentro sube un aire húmedo y se oye un goteo lejano. En la frente de una de las cabezas hay un círculo grabado que parece girar cuando lo miráis: un remolino.

**Para el máster:** Portal 2 de 3. Al otro lado: una cueva con un lago verde. Piedra del REMOLINO. Combate al final: Ogro de la Maza (nivel 6), Wendigo del Musgo y Pajarón Coloso (nivel 5).

**Sigue sin elegir →** `hidras`

### `hidras` — El lago del remolino

*Combate* · Lugar: Plataforma central de la cueva · Posición: x 63 %, y 63 % · Pone marcas: `remolino`

Llegan desde: `portal-hidras` (sigue)

**Narración** (leer en voz alta):
> El túnel baja hasta una cueva enorme. Pasarelas y escaleras de madera unen los salientes de roca sobre un lago de aguas verdes que brilla sin luz propia. En medio del lago el agua gira despacio, como un remolino sin fondo, y en el centro flota una piedra tallada que da vueltas con él. Para llegar al borde hay que cruzar la plataforma de madera, y allí os esperan un ogro con una maza hecha de un tronco, un wendigo de piel de musgo y un pajarón enorme de pico negro.

**Combate:** Ogro de la Maza + Wendigo del Musgo + Pajarón Coloso. El ogro es el de nivel 6. Cuidado con el agua: nadie quiere caer al lago. *Despliegue:* Los héroes llegan por la pasarela del norte. El ogro bloquea la plataforma central, el wendigo sube por la escalera del oeste y el pajarón salta desde el saliente del sur, sobre el lago.

**Tras el combate:**
> El último cae al agua y las pasarelas crujen. El remolino del lago se serena y la piedra, que flotaba en el centro, se acerca sola hasta el borde, como atraída por vuestras manos. La cogéis: tiene un remolino tallado y gotea agua helada. Arriba, entre las dos cabezas, el túnel os deja volver al cementerio.

**Para el máster (tras el combate):** Piedra del REMOLINO conseguida.

**Sigue sin elegir →** `plaza`

### `portal-calavera` — La puerta de la calavera

*Escena* · Lugar: Muro de piedra del suroeste · Posición: x 14 %, y 88 %

Llegan desde: `estatua`, `llegada`, `plaza`, `tumba-ojo`, `tumba-piramide`

**Narración** (leer en voz alta):
> Al pie del muro de piedra del suroeste, donde la tierra se abre en una zanja, hay una entrada de roca negra con una calavera enorme tallada en lo alto. Las cuencas son dos agujeros oscuros y la mandíbula abierta es la puerta. Huele a polvo y a hierro viejo. Sobre la frente de la calavera hay grabada una espada, hundida hasta la empuñadura.

**Para el máster:** Portal 3 de 3. Al otro lado: un campo con un esqueleto gigante. Piedra de la ESPADA. Combate al final: Guerrero del Inframundo (nivel 6), Soldado Cañonero y Golem de Piedra (nivel 5).

**Sigue sin elegir →** `calavera`

### `calavera` — El campo del gigante

*Combate* · Lugar: Sendero de barro junto al esqueleto · Posición: x 62 %, y 38 % · Pone marcas: `espada`

Llegan desde: `portal-calavera` (sigue)

**Narración** (leer en voz alta):
> Cruzáis la boca de la calavera y salís a un campo de cultivo bajo un cielo sin sol. Entre los surcos yace el esqueleto de una criatura enorme, con una calavera como una cabaña y las costillas alzadas como arcos. Entre las costillas asoma la empuñadura de una espada de piedra, clavada hasta la mitad. Entre vosotros y ella, en el sendero de barro, esperan un guerrero con armadura de calaveras y una maza gigante, un soldado con un cañón y un coloso de bloques de piedra.

**Combate:** Guerrero del Inframundo + Soldado Cañonero + Golem de Piedra. El guerrero es el de nivel 6. El soldado dispara desde lejos. *Despliegue:* Los héroes salen por la boca de la calavera, en una esquina del campo. El guerrero avanza por el sendero de barro, el soldado se planta junto a la mano del esqueleto y el golem se alza entre los surcos.

**Tras el combate:**
> Cae el último y la espada de piedra se suelta de las costillas con un chasquido seco. Pesa como una espada de verdad, pero no tiene filo: es una piedra tallada con esa forma. Un viento seco cruza el campo y, a lo lejos, la boca de la calavera se abre para dejaros volver.

**Para el máster (tras el combate):** Piedra de la ESPADA conseguida.

**Sigue sin elegir →** `plaza`

### `acertijo` — El acertijo de la estatua

*Escena* · Lugar: Pie de la estatua del ángel · Posición: x 50 %, y 47 %

Llegan desde: `estatua`, `llegada`, `plaza`, `tumba-ojo`, `tumba-piramide`

**Narración** (leer en voz alta):
> Ponéis las cinco piedras ante los huecos. El musgo del basamento se enciende con una luz fría y las letras se leen solas, con una voz hueca que sale de la piedra: «El último guardián de esta puerta vivió una sola noche, y la vivió en este orden. Primero miró, porque quien no vigila no vive. Después subió a lo más firme de la tumba, lo que tiene cuatro caras que acaban en punta. Con el filo en la mano defendió su puesto. Entonces el cielo se enfureció y le cayó encima. Y lo que quedó de él se lo tragó la tierra, dando vueltas. Cinco cosas, cinco huecos: ponedlas como él las vivió.»

**Para el máster:** ENIGMA FÍSICO: ellos colocan sus piedras en fila, de izquierda a derecha, en el orden de la historia. SOLUCIÓN: ojo, pirámide, espada, rayo, remolino. Pista si se atascan: «el guardián hizo cosas, una detrás de otra; fijaos en qué verbo va con cada símbolo». No leas la solución.

**Pregunta:** ¿Habéis colocado las piedras en el orden correcto?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí, las hemos puesto en su orden | Sí, las hemos puesto en su orden. | `abismo` | siempre | Se abre el abismo y empieza la batalla final. |
| 2 | No, nos hemos equivocado | No, nos hemos equivocado. | `acertijo-fallo` | siempre | Cada héroe pierde 1 de vida y tienen una segunda oportunidad. |

### `acertijo-fallo` — Las piedras queman

*Escena* · Lugar: Pie de la estatua del ángel · Posición: x 50 %, y 47 %

Llegan desde: `acertijo`

**Narración** (leer en voz alta):
> Las piedras se ponen al rojo una a una y escupen chispas. Un golpe de calor os recorre las manos y os tira hacia atrás. La losa no se mueve y las letras se apagan. Con las manos aún temblando, recogéis las cinco piedras: la estatua os da otra oportunidad.

**Para el máster:** Cada héroe pierde 1 de vida. Les quedan unos instantes para pensar antes de la segunda oportunidad. Dales la pista: «el guardián hizo cosas, una detrás de otra; fijaos en qué verbo va con cada símbolo».

**Sigue sin elegir →** `acertijo-2`

### `acertijo-2` — La segunda oportunidad

*Escena* · Lugar: Pie de la estatua del ángel · Posición: x 50 %, y 47 %

Llegan desde: `acertijo-fallo` (sigue)

**Narración** (leer en voz alta):
> Las letras del musgo se encienden de nuevo y repiten el acertijo, más despacio, con la misma voz hueca. Volvéis a poner las cinco piedras ante los huecos.

**Para el máster:** Relee el acertijo del cuadro anterior si lo piden. SOLUCIÓN: ojo, pirámide, espada, rayo, remolino (de izquierda a derecha).

**Pregunta:** ¿Habéis colocado las piedras en el orden correcto?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí, las hemos puesto en su orden | Sí, las hemos puesto en su orden. | `abismo` | siempre | Se abre el abismo y empieza la batalla final. |
| 2 | No, volvemos a equivocarnos | No, volvemos a equivocarnos. | `acertijo-sangre` | siempre | Ofrenda de sangre: el abismo se abre igualmente. |

### `acertijo-sangre` — La ofrenda de sangre

*Escena* · Lugar: Pie de la estatua del ángel · Posición: x 50 %, y 47 %

Llegan desde: `acertijo-2`

**Narración** (leer en voz alta):
> Las piedras se clavan en vuestras manos y no se sueltan. Las letras del musgo cambian y ahora dicen otra cosa: «Lo que la cabeza no abre, la sangre lo abre». Un hilo de sangre baja por cada mano hasta los huecos y las cinco piedras se encajan solas, en su orden.

**Para el máster:** Ofrenda de sangre: tú decides cuánta vida pierde cada héroe (no está fijado). A cambio, el abismo se abre sin más tiradas.

**Sigue sin elegir →** `abismo`

### `abismo` — El abismo se abre

*Jefe* · Lugar: La plaza de la estatua · Posición: x 50 %, y 52 %

Llegan desde: `acertijo-2`, `acertijo-sangre` (sigue), `acertijo`

**Narración** (leer en voz alta):
> Al encajar la última piedra, las cinco se encienden a la vez y el ángel gira despacio sobre su basamento. Donde estaba, el suelo se hunde y aparece una escalera negra. De abajo sube un frío que no es de invierno y suben cuatro figuras. Un Devorador flota a un palmo del suelo, con túnica de gala y los tentáculos moviéndose sin viento: es el líder. Con él, uno con capucha y un bastón retorcido, otro con capucha y un tentáculo enorme que le sale de la espalda, y otro con una armadura normal. Del cinto del líder cuelga la máscara de calavera del Hechicero.

**Para el máster:** BATALLA FINAL de la campaña: cuatro Devoradores. El líder (nivel 7) flota. Los otros tres son de nivel 6.

**Combate:** Devorador Soberano + Devorador Hechicero + Devorador Tentacular + Devorador Acorazado. Batalla final. Que el Soberano flote sobre los demás. *Despliegue:* Los Devoradores salen de la escalera abierta bajo la estatua, en el centro de la plaza. Los héroes empiezan en el camino del sur.

**Tras el combate:**
> Cae el último Devorador y la escalera se hunde con un trueno. El ángel gira de vuelta sobre su basamento y las cinco piedras se enfrían y se deshacen en polvo entre vuestros dedos. La puerta del abismo queda cerrada. Entre la ceniza del líder queda la máscara de calavera con cuernos del Hechicero Demoníaco. Las campanas dejan de sonar y, por primera vez en meses, el viento no huele a hierro.

**Sigue sin elegir →** `fin`

### `fin` — Fin de la campaña

*Fin* · Lugar: Plaza de la estatua · Posición: x 50 %, y 55 %

Llegan desde: `abismo` (sigue)

**Narración** (leer en voz alta):
> Recogéis la máscara y bajáis la colina. Detrás de vosotros, la niebla se abre y deja pasar el primer sol del año.

**Fin del capítulo** (la carta añade la vuelta a la taberna: resumen del botín y compras; en la taberna no se dan monedas).

