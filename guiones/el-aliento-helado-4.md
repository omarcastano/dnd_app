<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-4.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo IV: La puerta del abismo

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-4.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/cementerio.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=4`

**Objetivo:** Llegar al cementerio antes que la nave de hueso, reunir las cinco piedras talladas (dos en el centro y tres tras los portales de los caminos), abrir con ellas la puerta del abismo y vencer a los cuatro guardianes que suben.

**Cómo es el mapa:** Cementerio visto desde arriba. Dos caminos de piedra se cruzan en una plaza redonda (centro, x50,y47) con una estatua de ángel de alas abiertas; cada camino tiene escaleras de piedra. Se entra por el camino del SUR (abajo). Los otros tres caminos acaban en el borde del mapa y es ahí donde están los portales: NORTE (x50,y5): portal de madera de arriba redonda sobre unas ruinas; ESTE (x95,y47): entrada de roca con una cabeza de hidra a cada lado; OESTE (x5,y49): puerta de roca con una calavera. Hierba y lápidas torcidas alrededor. Los portales llevan a otros mapas: iglesia (arco), cueva con lago verde (hidras) y campo de cultivo con un esqueleto gigante (calavera).

**Escena inicial:** `llegada` · **Escenas:** 15 · **Combates:** 4 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|
| `rayo` | `arco` | Tienen la piedra del rayo |
| `remolino` | `hidras` | Tienen la piedra del remolino |
| `espada` | `calavera` | Tienen la piedra de la espada |
| `piramide` | `centro` | Tienen la piedra de la pirámide |
| `ojo` | `centro` | Tienen la piedra del ojo |

## Personajes

- **Devorador Soberano** (jefe final (nivel 7)): El líder del grupo: un ilítido de túnica de gala que flota a un palmo del suelo. Cuelga del cinto la máscara del Hechicero. *Cómo interpretarlo:* Habla despacio y con desprecio, sin moverse. *Qué sabe:* Que el Hechicero Demoníaco solo era su criado: lo devoraron cuando ya no les servía. Que el aliento de Velgrima es el sello de su prisión y que la puerta abierta con las cinco piedras solo deja subir a sus cuatro guardianes, pero ya pueden romper el sello.
- **Devorador Hechicero** (nivel 7): Ilítido con capucha y un bastón retorcido. *Cómo interpretarlo:* Susurra conjuros y no deja de mirar a los héroes. *Qué sabe:* Nada que cuente.
- **Devorador Tentacular** (nivel 7): Ilítido con capucha y un tentáculo enorme que le sale de la espalda. *Cómo interpretarlo:* Silencioso; el tentáculo se mueve solo. *Qué sabe:* Nada que cuente.
- **Devorador Acorazado** (nivel 7): Ilítido con una armadura normal y una espada. *Cómo interpretarlo:* Directo y frío, como un soldado. *Qué sabe:* Nada que cuente.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada["El cementerio"]
  plaza["La plaza del ángel"]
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
  centro["La estatua del ángel"]
  llegada -->|"Vamos al centro, a la estatua del ángel [salvo centro]"| centro
  llegada -->|"Vamos al portal de madera de arriba redo [salvo arco]"| portal_arco
  llegada -->|"Vamos a la entrada de roca con una cabez [salvo hidras]"| portal_hidras
  llegada -->|"Vamos a la puerta de la calavera, al fin [salvo calavera]"| portal_calavera
  llegada -->|"Volvemos a la estatua con las cinco pied [si piramide y ojo y rayo y remolino y espada; salvo abismo]"| acertijo
  plaza -->|"Vamos al centro, a la estatua del ángel [salvo centro]"| centro
  plaza -->|"Vamos al portal de madera de arriba redo [salvo arco]"| portal_arco
  plaza -->|"Vamos a la entrada de roca con una cabez [salvo hidras]"| portal_hidras
  plaza -->|"Vamos a la puerta de la calavera, al fin [salvo calavera]"| portal_calavera
  plaza -->|"Volvemos a la estatua con las cinco pied [si piramide y ojo y rayo y remolino y espada; salvo abismo]"| acertijo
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
  centro -->|"Vamos al centro, a la estatua del ángel [salvo centro]"| centro
  centro -->|"Vamos al portal de madera de arriba redo [salvo arco]"| portal_arco
  centro -->|"Vamos a la entrada de roca con una cabez [salvo hidras]"| portal_hidras
  centro -->|"Vamos a la puerta de la calavera, al fin [salvo calavera]"| portal_calavera
  centro -->|"Volvemos a la estatua con las cinco pied [si piramide y ojo y rayo y remolino y espada; salvo abismo]"| acertijo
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
| Vamos al centro, a la estatua del ángel | `centro` | salvo `centro` | Dos de las cinco piedras están aquí. Sin combate. |
| Vamos al portal de madera de arriba redonda, al final del camino del norte | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| Vamos a la entrada de roca con una cabeza de hidra a cada lado, al final del camino del este | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| Vamos a la puerta de la calavera, al final del camino del oeste | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| Volvemos a la estatua con las cinco piedras en la mano | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

## Escenas

### `llegada` — El cementerio

*Escena* · Lugar: Entrada sur del cementerio · Posición: x 49 %, y 92 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> La tarde cae y entráis al cementerio por el camino de piedra del sur, con el tiempo justo: la nave de hueso llegará al anochecer con el aliento de la dragona. La niebla se arrastra entre las lápidas torcidas y, donde se cruzan los caminos, se alza un ángel de piedra con las alas abiertas. Las campanas de una capilla que no veis suenan solas. Al final de los tres caminos que parten hacia el norte, el este y el oeste, el aire tiembla como sobre una hoguera: allí hay algo que no estaba. Como dijo Marena, la puerta del abismo está bajo la estatua y la tenéis que abrir vosotros, con las cinco piedras, antes de que el aliento de la dragona rompa el sello.

**Para el máster:** Capítulo final. Lo que saben por Marena (taberna): la puerta del abismo, bajo la estatua, la guarda Velgrima: su aliento helado es el sello que la mantiene cerrada. Se abre con cinco piedras talladas y solo deja subir a sus cuatro guardianes; si rompen el sello (con el aliento robado de la dragona, al anochecer), sube todo lo que hay abajo. Dos piedras están en el centro; las otras tres, tras los portales del norte, el este y el oeste; cada portal acaba en un combate (una bestia de nivel 6 y dos de nivel 5). Con las cinco, acertijo físico y batalla final contra cuatro Devoradores. Todo en el orden que quieran.

**Pregunta:** ¿Por dónde empezáis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro, a la estatua del ángel | Ir al centro, a la estatua del ángel. | `centro` | salvo `centro` | Dos de las cinco piedras están aquí. Sin combate. |
| 2 ᶜ | Vamos al portal de madera de arriba redonda, al final del camino del norte | Ir al portal de madera de arriba redonda, al final del camino del norte. | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 3 ᶜ | Vamos a la entrada de roca con una cabeza de hidra a cada lado, al final del camino del este | Ir a la entrada de roca con una cabeza de hidra a cada lado, al final del camino del este. | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 4 ᶜ | Vamos a la puerta de la calavera, al final del camino del oeste | Ir a la puerta de la calavera, al final del camino del oeste. | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 5 ᶜ | Volvemos a la estatua con las cinco piedras en la mano | Volver a la estatua con las cinco piedras en la mano. | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `plaza` — La plaza del ángel

*Escena* · Lugar: Cruce de los caminos · Posición: x 50 %, y 60 %

Llegan desde: `arco` (sigue), `calavera` (sigue), `hidras` (sigue)

**Narración** (leer en voz alta):
> Volvéis a la plaza donde se cruzan los caminos. La niebla se ha espesado y el sol rojo toca ya las lápidas. El ángel de piedra sigue con las alas abiertas y las campanas siguen sonando solas. Muy alto, entre las nubes, da vueltas una sombra enorme, como si esperara. El tiempo corre y quedan sitios por ver.

**Para el máster:** Lleva la cuenta de las piedras con ellos: pirámide, ojo, rayo, espada y remolino.

**Pregunta:** ¿Adónde vais ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro, a la estatua del ángel | Ir al centro, a la estatua del ángel. | `centro` | salvo `centro` | Dos de las cinco piedras están aquí. Sin combate. |
| 2 ᶜ | Vamos al portal de madera de arriba redonda, al final del camino del norte | Ir al portal de madera de arriba redonda, al final del camino del norte. | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 3 ᶜ | Vamos a la entrada de roca con una cabeza de hidra a cada lado, al final del camino del este | Ir a la entrada de roca con una cabeza de hidra a cada lado, al final del camino del este. | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 4 ᶜ | Vamos a la puerta de la calavera, al final del camino del oeste | Ir a la puerta de la calavera, al final del camino del oeste. | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 5 ᶜ | Volvemos a la estatua con las cinco piedras en la mano | Volver a la estatua con las cinco piedras en la mano. | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `portal-arco` — El portal del arco

*Escena* · Lugar: Final del camino del norte · Posición: x 50 %, y 5 %

Llegan desde: `centro`, `llegada`, `plaza`

**Narración** (leer en voz alta):
> Al final del camino del norte, donde acaban las losas, se alza sobre un montón de ruinas un portal que no debería estar ahí: una puerta de madera oscura con la parte de arriba redonda, claveteada de hierro y con una mirilla en lo alto. No hay pared a los lados y se ve la hierba. Pero por la rendija de abajo se cuela una luz de velas y huele a cera fría. Al otro lado hay otro lugar.

**Para el máster:** Portal 1 de 3, al final del camino del norte. Al otro lado: una iglesia. Piedra del RAYO. Combate al final: Gárgola Alabardera (nivel 6), Golem de Piedra y León Alado (nivel 5).

**Sigue sin elegir →** `arco`

### `arco` — La iglesia sin tiempo

*Combate* · Lugar: Pasillo central de la iglesia · Posición: x 40 %, y 50 % · Pone marcas: `rayo`

Llegan desde: `portal-arco` (sigue)

**Narración** (leer en voz alta):
> Cruzáis y la puerta se cierra sola a vuestra espalda. Estáis en una iglesia de piedra: filas de bancos de madera, una alfombra roja que llega hasta el altar y velas encendidas que nadie ha encendido. Sobre el altar, al fondo, crepita una luz amarilla, como una tormenta pequeña: una piedra tallada con un rayo. Entre ella y vosotros esperan tres guardianes: una gárgola con una alabarda enorme, un coloso de bloques de piedra y un león con alas, agazapado entre los bancos.

**Combate:** Gárgola Alabardera + Golem de Piedra + León Alado. Los tres guardan el altar; la gárgola es la de nivel 6. *Despliegue:* Los héroes entran por la puerta del oeste, a la izquierda. La gárgola espera sobre la alfombra roja, el golem entre los bancos del norte y el león entre los del sur.

**Tras el combate:**
> Cae el último guardián y las velas se apagan una a una. Sobre el altar, entre dos candelabros, la piedra con el rayo palpita caliente; al cogerla, os cosquillea la mano hasta el codo. Tras los candelabros, al pie del altar, asoman dos grandes cofres de hierro negro que los guardianes custodiaban. Detrás de vosotros, la puerta de arriba redonda se abre sola y deja ver otra vez el camino del norte, entre la niebla.

**Para el máster (tras el combate):** Piedra del RAYO conseguida.

**Sigue sin elegir →** `plaza`

### `portal-hidras` — La entrada de las hidras

*Escena* · Lugar: Final del camino del este · Posición: x 95 %, y 47 %

Llegan desde: `centro`, `llegada`, `plaza`

**Narración** (leer en voz alta):
> Al final del camino del este, una pared de roca corta el paso. Se abre en una entrada tallada, con una cabeza de hidra de piedra a cada lado, con colmillos del largo de un brazo. De dentro sube un aire húmedo y se oye un goteo lejano. En la frente de una de las cabezas hay un círculo grabado que parece girar cuando lo miráis: un remolino.

**Para el máster:** Portal 2 de 3, al final del camino del este. Al otro lado: una cueva con un lago verde. Piedra del REMOLINO. Combate al final: Ogro de la Maza (nivel 6), Wendigo del Musgo y Pajarón Coloso (nivel 5).

**Sigue sin elegir →** `hidras`

### `hidras` — El lago del remolino

*Combate* · Lugar: Plataforma central de la cueva · Posición: x 63 %, y 63 % · Pone marcas: `remolino`

Llegan desde: `portal-hidras` (sigue)

**Narración** (leer en voz alta):
> El túnel baja hasta una cueva enorme. Pasarelas y escaleras de madera unen los salientes de roca sobre un lago de aguas verdes que brilla sin luz propia. En medio del lago el agua gira despacio, como un remolino sin fondo, y en el centro flota una piedra tallada que da vueltas con él. Para llegar al borde hay que cruzar la plataforma de madera, y allí os esperan un ogro con una maza hecha de un tronco, un wendigo de piel de musgo y un pajarón enorme de pico negro.

**Combate:** Ogro de la Maza + Wendigo del Musgo + Pajarón Coloso. El ogro es el de nivel 6. Cuidado con el agua: nadie quiere caer al lago. *Despliegue:* Los héroes llegan por la pasarela del norte. El ogro bloquea la plataforma central, el wendigo sube por la escalera del oeste y el pajarón salta desde el saliente del sur, sobre el lago.

**Tras el combate:**
> El último cae al agua y las pasarelas crujen. El remolino del lago se serena y la piedra, que flotaba en el centro, se acerca sola hasta el borde, como atraída por vuestras manos. La cogéis: tiene un remolino tallado y gotea agua helada. Sobre la plataforma de madera, donde cayeron los guardianes, quedan dos grandes cofres atados con cadenas, empapados de agua verde. Arriba, entre las dos cabezas de hidra, el túnel os deja volver al camino del este.

**Para el máster (tras el combate):** Piedra del REMOLINO conseguida.

**Sigue sin elegir →** `plaza`

### `portal-calavera` — La puerta de la calavera

*Escena* · Lugar: Final del camino del oeste · Posición: x 5 %, y 49 %

Llegan desde: `centro`, `llegada`, `plaza`

**Narración** (leer en voz alta):
> Al final del camino del oeste, una entrada de roca negra lleva en lo alto una calavera enorme tallada. Las cuencas son dos agujeros oscuros y la mandíbula abierta es la puerta. Huele a polvo y a hierro viejo. Sobre la frente de la calavera hay grabada una espada, hundida hasta la empuñadura.

**Para el máster:** Portal 3 de 3, al final del camino del oeste. Al otro lado: un campo con un esqueleto gigante. Piedra de la ESPADA. Combate al final: Guerrero del Inframundo (nivel 6), Soldado Cañonero y Golem de Piedra (nivel 5).

**Sigue sin elegir →** `calavera`

### `calavera` — El campo del gigante

*Combate* · Lugar: Sendero de barro junto al esqueleto · Posición: x 62 %, y 38 % · Pone marcas: `espada`

Llegan desde: `portal-calavera` (sigue)

**Narración** (leer en voz alta):
> Cruzáis la boca de la calavera y salís a un campo de cultivo bajo un cielo sin sol. Entre los surcos yace el esqueleto de una criatura enorme, con una calavera como una cabaña y las costillas alzadas como arcos. Entre las costillas asoma la empuñadura de una espada de piedra, clavada hasta la mitad. Entre vosotros y ella, en el sendero de barro, esperan un guerrero con armadura de calaveras y una maza gigante, un soldado con un cañón y un coloso de bloques de piedra.

**Combate:** Guerrero del Inframundo + Soldado Cañonero + Golem de Piedra. El guerrero es el de nivel 6. El soldado dispara desde lejos. *Despliegue:* Los héroes salen por la boca de la calavera, en una esquina del campo. El guerrero avanza por el sendero de barro, el soldado se planta junto a la mano del esqueleto y el golem se alza entre los surcos.

**Tras el combate:**
> Cae el último y la espada de piedra se suelta de las costillas con un chasquido seco. Pesa como una espada de verdad, pero no tiene filo: es una piedra tallada con esa forma. Entre las costillas del gigante, junto a los surcos, asoman dos grandes cofres de piedra negra que el soldado vigilaba. Un viento seco cruza el campo y, a lo lejos, la boca de la calavera se abre para dejaros volver al camino del oeste.

**Para el máster (tras el combate):** Piedra de la ESPADA conseguida.

**Sigue sin elegir →** `plaza`

### `acertijo` — El acertijo de la estatua

*Escena* · Lugar: Pie de la estatua del ángel · Posición: x 50 %, y 47 %

Llegan desde: `centro`, `llegada`, `plaza`

**Narración** (leer en voz alta):
> Ponéis las cinco piedras ante los huecos del ángel. El musgo del basamento se enciende con una luz fría y las letras se leen solas, con una voz hueca que sale de la piedra: «El último guardián de esta puerta vivió una sola noche, y la vivió en este orden. Primero miró, porque quien no vigila no vive. Después subió a lo más firme de la tumba, lo que tiene cuatro caras que acaban en punta. Con el filo en la mano defendió su puesto. Entonces el cielo se enfureció y le cayó encima. Y lo que quedó de él se lo tragó la tierra, dando vueltas. Cinco cosas, cinco huecos: ponedlas como él las vivió.»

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

*Jefe* · Lugar: Centro del cementerio · Posición: x 50 %, y 50 %

Llegan desde: `acertijo-2`, `acertijo-sangre` (sigue), `acertijo`

**Narración** (leer en voz alta):
> Al encajar la última piedra, las cinco se encienden a la vez y el ángel gira despacio sobre su basamento. Donde estaba se hunde el suelo y aparece una escalera negra. De abajo sube un frío que no es de invierno y suben cuatro figuras, solo cuatro: la puerta, abierta por vosotros, no deja pasar a más. Un Devorador flota a un palmo del suelo, con los tentáculos moviéndose sin viento: es el líder. Con él, uno con capucha y un bastón retorcido, otro con capucha y un tentáculo enorme que le sale de la espalda, y otro con una armadura normal. Del cinto del líder cuelga la máscara de calavera del Hechicero. «Vuestro Hechicero nos trajo la cadena de la dragona», dice sin mover la boca. «Anoche vino a suplicarnos más plazo, y la puerta se abrió una sola vez, para él. Ya no nos servía. Nos lo comimos, y ahora la cadena es nuestra: la nave espera arriba, entre las nubes, con el aliento en sus barriles. Vosotros nos habéis abierto sin romper el sello, y cuatro nos bastan para romperlo.»

**Para el máster:** BATALLA FINAL de la campaña: cuatro Devoradores. Los cuatro son de nivel 7; el líder flota. Ya es de noche; la nave de hueso espera entre las nubes, sujeta por la cadena que ahora tiene el líder. Al vencer, léeles el cierre: Velgrima sella ella sola la puerta con su aliento (sin tiradas).

**Combate:** Devorador Soberano + Devorador Hechicero + Devorador Tentacular + Devorador Acorazado. Batalla final. Que el Soberano flote sobre los demás. *Despliegue:* Los Devoradores salen de la escalera abierta bajo la estatua, en el centro de la plaza. Los héroes empiezan en el camino del sur.

**Tras el combate:**
> Cae el último Devorador y la escalera se hunde con un trueno. El ángel gira de vuelta y las cinco piedras se enfrían y se deshacen en polvo entre vuestros dedos. La puerta del abismo queda cerrada, pero el sello sigue roto. Allí arriba, la cadena de hielo azul que sujetaba la nave se parte con un chasquido: la cubierta cae hecha astillas, los barriles revientan y el aliento helado baja en una cascada de escarcha. Velgrima, libre, desciende despacio sobre la estatua del ángel, y el aliento que le robaron vuelve a ella. Os mira un instante y suelta su aliento sobre la losa. La escarcha cubre el suelo, las campanas se apagan y el sello vuelve a cerrarse, más fuerte que nunca. Entre la ceniza del líder queda la máscara con cuernos del Hechicero Demoníaco. La dragona alza el vuelo hacia los glaciares con un rugido que casi suena a gratitud.

**Sigue sin elegir →** `fin`

### `fin` — Fin de la campaña

*Fin* · Lugar: Plaza de la estatua · Posición: x 50 %, y 55 %

Llegan desde: `abismo` (sigue)

**Narración** (leer en voz alta):
> Recogéis la máscara y bajáis la colina. Detrás de vosotros, la niebla se abre y deja pasar la primera luna sin frío del año.

**Fin del capítulo** (la carta añade la vuelta a la taberna: resumen del botín y compras; en la taberna no se dan monedas).

### `centro` — La estatua del ángel

*Escena* · Lugar: Centro del cementerio · Posición: x 50 %, y 47 % · Pone marcas: `piramide`, `ojo`

Llegan desde: `centro`, `llegada`, `plaza`

**Narración** (leer en voz alta):
> Rodeáis la estatua. El ángel lleva la capucha echada sobre el rostro y las alas abiertas, y a sus pies el basamento es un anillo de piedra fría con cinco huecos redondos. Sobre cada hueco hay un símbolo tallado: una pirámide, un ojo, un rayo, una espada y un remolino. Entre la hierba del anillo, medio enterradas, encontráis dos piedras negras del tamaño de un puño: una con una pirámide y otra con un ojo. Bajo el musgo hay unas letras: «Cinco piedras cierran la puerta. Cinco piedras la abren, y solo dejan pasar a sus guardianes. Quien la fuerce sin ellas dejará salir a todos». Faltan tres.

**Para el máster:** Piedras de la PIRÁMIDE y del OJO. Las otras tres (rayo, espada y remolino) están tras los portales. Aún no hay acertijo: las letras de debajo solo se leen con las cinco piedras a la vista.

**Pregunta:** ¿Adónde vais ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro, a la estatua del ángel | Ir al centro, a la estatua del ángel. | `centro` | salvo `centro` | Dos de las cinco piedras están aquí. Sin combate. |
| 2 ᶜ | Vamos al portal de madera de arriba redonda, al final del camino del norte | Ir al portal de madera de arriba redonda, al final del camino del norte. | `portal-arco` | salvo `arco` | Portal 1 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 3 ᶜ | Vamos a la entrada de roca con una cabeza de hidra a cada lado, al final del camino del este | Ir a la entrada de roca con una cabeza de hidra a cada lado, al final del camino del este. | `portal-hidras` | salvo `hidras` | Portal 2 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 4 ᶜ | Vamos a la puerta de la calavera, al final del camino del oeste | Ir a la puerta de la calavera, al final del camino del oeste. | `portal-calavera` | salvo `calavera` | Portal 3 de 3. Combate al otro lado (nivel 6 + dos de nivel 5). |
| 5 ᶜ | Volvemos a la estatua con las cinco piedras en la mano | Volver a la estatua con las cinco piedras en la mano. | `acertijo` | si `piramide` y `ojo` y `rayo` y `remolino` y `espada`; salvo `abismo` | Enigma físico: tienen que colocar las piedras en el orden correcto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

