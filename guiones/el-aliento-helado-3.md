<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-3.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo III: El valle del cristal

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-3.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/estribaciones.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=3`

**Objetivo:** Cruzar el valle de oeste a este siguiendo el mapa de la Hermandad, para alcanzar el lugar donde carga la nave de hueso.

**Cómo es el mapa:** Valle nevado visto desde arriba. Un riachuelo de agua azul, poco hondo (se cruza caminando), baja de norte a sur haciendo curvas. OESTE: se entra por un prado (izquierda, arriba); al sur del prado hay un acantilado desde cuyo borde saltan las bestias. Entre ese acantilado y el agua la orilla se estrecha: es el paso que guarda el Paquidermo. Desde el prado se puede cruzar al norte (hongos morados y cristal) sin pelear; para ir al sur hay que vencerlo. Abajo a la izquierda, un llano de nieve con la pala y el cofre enterrado. ESTE DEL RIACHUELO: arriba, junto al agua, los hongos morados. Un acantilado curvo en forma de C rodea el centro; por su punta norte se llega al cristal azul, cerca de dos pinos. Abajo, junto al agua, los hongos rojos. Entre los acantilados del centro y las peñas del sur corre hacia el este el paso que lleva a la SALIDA (derecha, un poco abajo del centro). Abajo a la derecha, un rincón entre peñas con el cuerpo amortajado. Sobre la salida, al norte, el acantilado desde el que saltan las últimas bestias. Solo en los eventos opcionales: una carreta de armas de la Hermandad al norte del prado; el campamento de los centinelas, donde un jabalí parte barriles a mazazos, en lo alto del acantilado del oeste; un goblin escondido al este de los dos pinos y, unos pasos más allá, los restos enterrados de una cabaña quemada; al pie de la peña del suroeste, una herrera desertora con su trineo roto; en lo alto de la peña, un cofre; un tronco cortado con monedas y huellas descalzas a la entrada del paso del este, y una arquera herida sobre la roca redonda del sudeste.

**Escena inicial:** `llegada` · **Escenas:** 9 · **Combates:** 4 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|
| `cristal-hecho` | `cristal-resuelto`, `cristal-fallado` | — |
| `vision` | `cristal-resuelto` | El cristal les mostró la nave de hueso |
| `paso-libre` | `este` | El paso del este está libre |

## Personajes

- **El Hechicero Demoníaco** (villano): Brujo de túnica larga y máscara de calavera con pequeños cuernos, que encadenó a la dragona Velgrima y manda la Hermandad del Hueso. *Cómo interpretarlo:* No aparece: solo se le oye en el cristal, con voz hueca. *Qué sabe:* Manda sus órdenes por el cristal azul. Su nave de hueso carga al este del valle y parte mañana al anochecer.
- **Los centinelas del acantilado** (Humano y Enano Corrompidos): Vigías de la Hermandad apostados sobre el prado. *Cómo interpretarlo:* El enano se burla: «llegáis tarde». *Qué sabe:* La nave baja mañana al anochecer, al otro lado del valle.
- **El guardián del riachuelo** (Paquidermo Acorazado): Guarda el paso del agua para la Hermandad. *Cómo interpretarlo:* No habla: resopla, brama y golpea el agua. *Qué sabe:* Nada que cuente.
- **Los que cierran el paso** (Coloso Calvo y Enano Corrompido): Cierran el único camino hacia la salida. *Cómo interpretarlo:* El coloso ríe; el enano maldice. *Qué sabe:* Nada que cuente.
- **La bruja y el de los tentáculos** (Bruja Cazacráneos y Devorador de Mentes): La última guardia, apostada sobre la salida. *Cómo interpretarlo:* Ella canta entre dientes y grita; él no pronuncia palabra. *Qué sabe:* Llevan la orden de los barriles: la nave los sube vacíos al anochecer, sin abrirlos.
- **Gruñón el Jabalí** (PNJ): Guerrero jabalí que cargaba barriles a sueldo para la Hermandad. No le han pagado y está ajustando cuentas con el campamento de los centinelas. *Cómo interpretarlo:* Resopla y embiste antes de pensar; sentimental con su abuela. *Qué sabe:* La carreta de armas del prado está maldita: cada pieza que se coge cuesta más vida que la anterior. La herrera plantó a la Hermandad y anda varada por el suroeste.
- **Pimpo el Erudito** (PNJ): Goblin cronista que entró en el valle para apuntar cómo carga la nave de hueso y lleva dos días escondido al este de los dos pinos. *Cómo interpretarlo:* Susurra, desconfía de todos y lo apunta todo; solo se fía de quien piensa. *Qué sabe:* Que la Hermandad enterró una caja bajo las tablas de una cabaña, la quemó encima y vendrá a por ella mañana.
- **Hilda Yunquefuerte** (PNJ): Herrera enana contratada por la Hermandad para forjar los anclajes de una cubierta de barco. Al saber que iban clavados en el lomo de la dragona se marchó; su trineo se rompió al pie de la peña del suroeste y quiere volver a la taberna. *Cómo interpretarlo:* Seca y malhablada, orgullosa de su oficio; le duele ver un arma mal cuidada. *Qué sabe:* Una arquera venía siguiendo su trineo.
- **Zafira la Arquera** (PNJ): Arquera tiefling que siguió el trineo de la herrera, tumbó al que llevaba la paga a la nave y quedó tirada en la roca del sudeste con el tobillo destrozado. *Cómo interpretarlo:* Desconfiada y cortante, aguantando el dolor; respeta a quien cumple. *Qué sabe:* Que la bolsa del que llevaba la paga quedó bajo la nieve, al pie de la roca.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada(["⚔ El valle de la escarcha"])
  paquidermo(["⚔ El guardián del riachuelo"])
  cristal["El cristal azul"]
  cristal_runas{{"🧩 Las runas del cristal"}}
  cristal_resuelto["La voz del cristal"]
  cristal_fallado["El cristal calla"]
  este(["⚔ Los que cierran el paso"])
  salida(["⚔ Emboscada en la salida"])
  fin((" Fuera del valle "))
  llegada -->|"Vamos al centro del valle, a ver qué des [salvo cristal]"| cristal
  llegada -->|"Volvemos al cristal azul a resolver sus  [si cristal; salvo cristal-runas]"| cristal_runas
  llegada -->|"Bajamos al sur, camino de la salida, por [salvo paquidermo]"| paquidermo
  llegada -->|"Tomamos el paso del este, entre las dos  [si paquidermo; salvo este]"| este
  llegada -->|"Seguimos por el camino hasta la salida d [si paso-libre; salvo salida]"| salida
  llegada -->|"Damos por terminada la exploración: sali [si salida]"| fin
  paquidermo -->|"Vamos al centro del valle, a ver qué des [salvo cristal]"| cristal
  paquidermo -->|"Volvemos al cristal azul a resolver sus  [si cristal; salvo cristal-runas]"| cristal_runas
  paquidermo -->|"Bajamos al sur, camino de la salida, por [salvo paquidermo]"| paquidermo
  paquidermo -->|"Tomamos el paso del este, entre las dos  [si paquidermo; salvo este]"| este
  paquidermo -->|"Seguimos por el camino hasta la salida d [si paso-libre; salvo salida]"| salida
  paquidermo -->|"Damos por terminada la exploración: sali [si salida]"| fin
  cristal -->|"Intentamos resolver las runas para sacar"| cristal_runas
  cristal -->|"Vamos al centro del valle, a ver qué des [salvo cristal]"| cristal
  cristal -->|"Volvemos al cristal azul a resolver sus  [si cristal; salvo cristal-runas]"| cristal_runas
  cristal -->|"Bajamos al sur, camino de la salida, por [salvo paquidermo]"| paquidermo
  cristal -->|"Tomamos el paso del este, entre las dos  [si paquidermo; salvo este]"| este
  cristal -->|"Seguimos por el camino hasta la salida d [si paso-libre; salvo salida]"| salida
  cristal -->|"Damos por terminada la exploración: sali [si salida]"| fin
  cristal_runas -->|"Sí: el cristal se aclara"| cristal_resuelto
  cristal_runas -->|"No: el cristal se ha cerrado"| cristal_fallado
  cristal_resuelto -->|"Vamos al centro del valle, a ver qué des [salvo cristal]"| cristal
  cristal_resuelto -->|"Volvemos al cristal azul a resolver sus  [si cristal; salvo cristal-runas]"| cristal_runas
  cristal_resuelto -->|"Bajamos al sur, camino de la salida, por [salvo paquidermo]"| paquidermo
  cristal_resuelto -->|"Tomamos el paso del este, entre las dos  [si paquidermo; salvo este]"| este
  cristal_resuelto -->|"Seguimos por el camino hasta la salida d [si paso-libre; salvo salida]"| salida
  cristal_resuelto -->|"Damos por terminada la exploración: sali [si salida]"| fin
  cristal_fallado -->|"Vamos al centro del valle, a ver qué des [salvo cristal]"| cristal
  cristal_fallado -->|"Volvemos al cristal azul a resolver sus  [si cristal; salvo cristal-runas]"| cristal_runas
  cristal_fallado -->|"Bajamos al sur, camino de la salida, por [salvo paquidermo]"| paquidermo
  cristal_fallado -->|"Tomamos el paso del este, entre las dos  [si paquidermo; salvo este]"| este
  cristal_fallado -->|"Seguimos por el camino hasta la salida d [si paso-libre; salvo salida]"| salida
  cristal_fallado -->|"Damos por terminada la exploración: sali [si salida]"| fin
  este -->|"Vamos al centro del valle, a ver qué des [salvo cristal]"| cristal
  este -->|"Volvemos al cristal azul a resolver sus  [si cristal; salvo cristal-runas]"| cristal_runas
  este -->|"Bajamos al sur, camino de la salida, por [salvo paquidermo]"| paquidermo
  este -->|"Tomamos el paso del este, entre las dos  [si paquidermo; salvo este]"| este
  este -->|"Seguimos por el camino hasta la salida d [si paso-libre; salvo salida]"| salida
  este -->|"Damos por terminada la exploración: sali [si salida]"| fin
  salida -->|"Vamos al centro del valle, a ver qué des [salvo cristal]"| cristal
  salida -->|"Volvemos al cristal azul a resolver sus  [si cristal; salvo cristal-runas]"| cristal_runas
  salida -->|"Bajamos al sur, camino de la salida, por [salvo paquidermo]"| paquidermo
  salida -->|"Tomamos el paso del este, entre las dos  [si paquidermo; salvo este]"| este
  salida -->|"Seguimos por el camino hasta la salida d [si paso-libre; salvo salida]"| salida
  salida -->|"Damos por terminada la exploración: sali [si salida]"| fin
  class llegada combate
  class paquidermo combate
  class cristal_runas enigma
  class este combate
  class salida combate
  class fin fin
  classDef combate fill:#f8d7d7,stroke:#a33
  classDef enigma fill:#e6dcf5,stroke:#63a
  classDef fin fill:#d7f0d7,stroke:#393
```

## Opciones comunes

### `valle` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Vamos al centro del valle, a ver qué destella tras el acantilado curvo | `cristal` | salvo `cristal` | Enigma opcional. |
| Volvemos al cristal azul a resolver sus runas y sacar las dos monedas | `cristal-runas` | si `cristal`; salvo `cristal-runas` | El enigma (Hitori), opcional. |
| Bajamos al sur, camino de la salida, por el paso donde algo grande chapotea | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| Tomamos el paso del este, entre las dos paredes de roca, camino de la salida | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| Seguimos por el camino hasta la salida del valle, al este | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| Damos por terminada la exploración: salimos del valle y volvemos a la taberna | `fin` | si `salida` | Fin del capítulo: lo que no hayan mirado se queda atrás. |

## Escenas

### `llegada` — El valle de la escarcha

*Combate* · Lugar: Prado de la entrada, al oeste · Posición: x 9 %, y 31 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Al alba, con el trozo de hielo del faro envuelto en una manta, salís de la taberna, donde Tormund se queda reponiéndose. Tras medio día de camino entráis por el oeste en el valle que marca el mapa de la Hermandad. Apenas habéis dado los primeros pasos por el prado nevado cuando cruje la nieve sobre vuestras cabezas. Del acantilado del sur saltan dos figuras: un guerrero de armadura negra, con un hacha de doble filo, y un enano de barba gris con una maza enorme. Caen en medio del grupo. No os da tiempo ni a desenvainar.

**Para el máster:** Empieza con un combate por sorpresa: no pueden reaccionar. Objetivo obligatorio: cruzar el valle de la entrada (oeste) a la salida (este); todo lo demás es opcional.

**Combate:** Humano Corrompido + Enano Corrompido. Sorpresa total: las dos bestias actúan primero. *Despliegue:* Los dos saltan desde el acantilado del sur y caen en medio del grupo, en el prado de la entrada.

**Tras el combate:**
> El guerrero de armadura negra cae en la nieve y el enano suelta su maza. Ambos llevan al cuello un broche con la calavera con cuernos: son centinelas de la Hermandad. Antes de quedarse sin aliento, el enano se ríe: «Llegáis tarde. La nave del amo viene a cargar mañana al anochecer, al otro lado del valle». Ahora sabéis que tenéis poco tiempo. El prado queda en silencio. Según el mapa de la Hermandad, la salida del valle está al este, y para llegar a ella hay que bajar hacia el sur. Pero justo por ahí, donde las orillas del riachuelo se estrechan, algo grande chapotea. Sin pelear podéis cruzar el agua hacia el norte, donde unas manchas moradas asoman en la nieve, o hacia el centro, donde algo azul destella tras un acantilado curvo, justo donde el mapa dibuja un cristal.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro del valle, a ver qué destella tras el acantilado curvo | Ir al centro del valle, a ver qué destella tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 2 ᶜ | Volvemos al cristal azul a resolver sus runas y sacar las dos monedas | Volver al cristal azul a resolver sus runas y sacar las dos monedas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` | El enigma (Hitori), opcional. |
| 3 ᶜ | Bajamos al sur, camino de la salida, por el paso donde algo grande chapotea | Bajar al sur, camino de la salida, por el paso donde algo grande chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 4 ᶜ | Tomamos el paso del este, entre las dos paredes de roca, camino de la salida | Tomar el paso del este, entre las dos paredes de roca, camino de la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 5 ᶜ | Seguimos por el camino hasta la salida del valle, al este | Seguir por el camino hasta la salida del valle, al este. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 6 ᶜ | Damos por terminada la exploración: salimos del valle y volvemos a la taberna | Dar por terminada la exploración, salir del valle y volver a la taberna. | `fin` | si `salida` | Fin del capítulo: lo que no hayan mirado se queda atrás. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `paquidermo` — El guardián del riachuelo

*Combate* · Lugar: Paso del riachuelo, al sur del prado · Posición: x 28 %, y 44 %

Llegan desde: `cristal-fallado`, `cristal-resuelto`, `cristal`, `este`, `llegada`, `paquidermo`, `salida`

**Narración** (leer en voz alta):
> Seguís el riachuelo hacia el sur, hasta donde los acantilados aprietan las dos orillas. Allí, plantado con las patas en el agua azul, hay un guerrero enorme con cabeza de elefante, armadura pesada y una maza en la mano. Del cuello le cuelga el broche de la calavera con cuernos. Domina todo el paso: nadie va hacia el sur sin vérselas con él. Os ve, resopla por la trompa, golpea la corriente con la maza y avanza chapoteando. A su lado, desde una roca de la orilla, salta un enano de barba gris con armadura, escudo redondo y una maza enorme.

**Combate:** Paquidermo Acorazado + Enano Corrompido. Combate en el paso, entre la orilla y el agua. *Despliegue:* El Paquidermo dentro del riachuelo; los héroes llegan desde el norte. El Enano Corrompido en la orilla, junto a él.

**Tras el combate:**
> El enano suelta el escudo y cae boca arriba en la orilla. El gigante dobla las rodillas y se desploma en el riachuelo, que apenas le cubre media armadura. La corriente sigue su camino, azul y tranquila. El paso hacia el sur queda libre. Al otro lado del agua, en la orilla este, se ven unas manchas rojas en la nieve. Al suroeste se extiende un llano blanco donde asoma el mango de una herramienta. Y hacia el este, entre dos paredes de roca, sigue el camino hacia la salida del valle.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro del valle, a ver qué destella tras el acantilado curvo | Ir al centro del valle, a ver qué destella tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 2 ᶜ | Volvemos al cristal azul a resolver sus runas y sacar las dos monedas | Volver al cristal azul a resolver sus runas y sacar las dos monedas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` | El enigma (Hitori), opcional. |
| 3 ᶜ | Bajamos al sur, camino de la salida, por el paso donde algo grande chapotea | Bajar al sur, camino de la salida, por el paso donde algo grande chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 4 ᶜ | Tomamos el paso del este, entre las dos paredes de roca, camino de la salida | Tomar el paso del este, entre las dos paredes de roca, camino de la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 5 ᶜ | Seguimos por el camino hasta la salida del valle, al este | Seguir por el camino hasta la salida del valle, al este. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 6 ᶜ | Damos por terminada la exploración: salimos del valle y volvemos a la taberna | Dar por terminada la exploración, salir del valle y volver a la taberna. | `fin` | si `salida` | Fin del capítulo: lo que no hayan mirado se queda atrás. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cristal` — El cristal azul

*Escena* · Lugar: Centro del valle, tras el acantilado curvo · Posición: x 47 %, y 30 %

Llegan desde: `cristal-fallado`, `cristal-resuelto`, `cristal`, `este`, `llegada`, `paquidermo`, `salida`

**Narración** (leer en voz alta):
> Rodeáis la punta del acantilado curvo y allí está, cerca de dos pinos: el cristal azul del mapa, alto como una persona y medio hundido en la nieve. Es del mismo hielo que la cadena de la dragona, y por él el Hechicero manda sus órdenes a la Hermandad. Dentro brillan hileras de runas con números y, en su corazón, dos monedas de oro. El trozo de hielo del faro se enfría tanto que quema a través de la manta.

**Para el máster:** Enigma OPCIONAL. Quien lo resuelva gana 2 monedas. Si fallan, no pagan nada: solo se quedan sin monedas. Si se van sin intentarlo, pueden volver.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Intentamos resolver las runas para sacar las dos monedas | Intentar resolver las runas para sacar las dos monedas. | `cristal-runas` | siempre | El enigma (Hitori), opcional. |
| 2 ᶜ | Vamos al centro del valle, a ver qué destella tras el acantilado curvo | Ir al centro del valle, a ver qué destella tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal azul a resolver sus runas y sacar las dos monedas | Volver al cristal azul a resolver sus runas y sacar las dos monedas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` | El enigma (Hitori), opcional. |
| 4 ᶜ | Bajamos al sur, camino de la salida, por el paso donde algo grande chapotea | Bajar al sur, camino de la salida, por el paso donde algo grande chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Tomamos el paso del este, entre las dos paredes de roca, camino de la salida | Tomar el paso del este, entre las dos paredes de roca, camino de la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 6 ᶜ | Seguimos por el camino hasta la salida del valle, al este | Seguir por el camino hasta la salida del valle, al este. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 7 ᶜ | Damos por terminada la exploración: salimos del valle y volvemos a la taberna | Dar por terminada la exploración, salir del valle y volver a la taberna. | `fin` | si `salida` | Fin del capítulo: lo que no hayan mirado se queda atrás. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cristal-runas` — Las runas del cristal

*Enigma* · Lugar: Centro del valle, tras el acantilado curvo · Posición: x 49 %, y 32 %

Llegan desde: `cristal-fallado`, `cristal-resuelto`, `cristal`, `este`, `llegada`, `paquidermo`, `salida`

**Narración** (leer en voz alta):
> Os plantáis ante el cristal, casi tocándolo con la nariz. Las runas forman un cuadrado de siete por siete, y cada una lleva un número del uno al siete. Recordáis lo que os contó Tormund: donde un número se repite en una hilera, hay una runa que miente. Apagad las falsas y el cristal hablará.

**Para el máster:** Abrid el enigma (Hitori): tres intentos del equipo y solo «Comprobar» dice si está bien. Volved a esta carta cuando lo resuelvan o se queden sin intentos.

**Enigma** `hitori` «Las runas del cristal». Respuesta: `—`. Si lo resuelven: Las runas falsas se apagan, el cristal os muestra la nave de hueso y deja caer sus dos monedas de oro en la mano de quien lo resolvió. Si fallan: Las runas se apagan todas a la vez y el cristal se vuelve opaco. Las dos monedas se quedan dentro.

**Pregunta:** ¿Habéis apagado las runas falsas?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí: el cristal se aclara | Sí: el cristal se aclara. | `cristal-resuelto` | siempre | Quien lo resolvió gana 2 monedas. |
| 2 | No: el cristal se ha cerrado | No: el cristal se ha cerrado. | `cristal-fallado` | siempre | Sin monedas. No hay otro castigo. |

### `cristal-resuelto` — La voz del cristal

*Escena* · Lugar: Centro del valle, tras el acantilado curvo · Posición: x 48 %, y 34 % · Pone marcas: `cristal-hecho`, `vision`

Llegan desde: `cristal-runas`

**Narración** (leer en voz alta):
> La última runa falsa se apaga y el cristal se vuelve claro como el agua. Dentro veis una imagen de lo que está por venir: una dragona enorme, toda hueso, con alas grises que crujen y una cubierta de barco sobre el lomo, que baja del cielo más allá de la salida del este. En la proa de esa nave viva hay un brujo de túnica larga y máscara de calavera, que alza un báculo de luz roja. Junto a él se tensa una cadena azul. Una voz hueca ordena: «Cargadlo todo. Mañana, al anochecer, partimos». El cristal se abre con un chasquido y dos monedas de oro caen en la mano de quien lo ha leído.

**Para el máster:** Quien resolvió el enigma gana 2 monedas.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro del valle, a ver qué destella tras el acantilado curvo | Ir al centro del valle, a ver qué destella tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 2 ᶜ | Volvemos al cristal azul a resolver sus runas y sacar las dos monedas | Volver al cristal azul a resolver sus runas y sacar las dos monedas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` | El enigma (Hitori), opcional. |
| 3 ᶜ | Bajamos al sur, camino de la salida, por el paso donde algo grande chapotea | Bajar al sur, camino de la salida, por el paso donde algo grande chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 4 ᶜ | Tomamos el paso del este, entre las dos paredes de roca, camino de la salida | Tomar el paso del este, entre las dos paredes de roca, camino de la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 5 ᶜ | Seguimos por el camino hasta la salida del valle, al este | Seguir por el camino hasta la salida del valle, al este. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 6 ᶜ | Damos por terminada la exploración: salimos del valle y volvemos a la taberna | Dar por terminada la exploración, salir del valle y volver a la taberna. | `fin` | si `salida` | Fin del capítulo: lo que no hayan mirado se queda atrás. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cristal-fallado` — El cristal calla

*Escena* · Lugar: Centro del valle, tras el acantilado curvo · Posición: x 48 %, y 34 % · Pone marcas: `cristal-hecho`

Llegan desde: `cristal-runas`

**Narración** (leer en voz alta):
> Las runas se apagan todas a la vez y el cristal se vuelve turbio, del color de la leche. Dentro se adivinan todavía las dos monedas, fuera de vuestro alcance. Sea cual fuera su secreto, hoy no vais a conocerlo.

**Para el máster:** Sin monedas. No hay otro castigo: el enigma era opcional.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro del valle, a ver qué destella tras el acantilado curvo | Ir al centro del valle, a ver qué destella tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 2 ᶜ | Volvemos al cristal azul a resolver sus runas y sacar las dos monedas | Volver al cristal azul a resolver sus runas y sacar las dos monedas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` | El enigma (Hitori), opcional. |
| 3 ᶜ | Bajamos al sur, camino de la salida, por el paso donde algo grande chapotea | Bajar al sur, camino de la salida, por el paso donde algo grande chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 4 ᶜ | Tomamos el paso del este, entre las dos paredes de roca, camino de la salida | Tomar el paso del este, entre las dos paredes de roca, camino de la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 5 ᶜ | Seguimos por el camino hasta la salida del valle, al este | Seguir por el camino hasta la salida del valle, al este. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 6 ᶜ | Damos por terminada la exploración: salimos del valle y volvemos a la taberna | Dar por terminada la exploración, salir del valle y volver a la taberna. | `fin` | si `salida` | Fin del capítulo: lo que no hayan mirado se queda atrás. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `este` — Los que cierran el paso

*Combate* · Lugar: Paso entre los acantilados del este · Posición: x 61 %, y 63 % · Pone marcas: `paso-libre`

Llegan desde: `cristal-fallado`, `cristal-resuelto`, `cristal`, `este`, `llegada`, `paquidermo`, `salida`

**Narración** (leer en voz alta):
> Tomáis el camino del este, que se mete entre las paredes de roca. Es la única forma de llegar a la salida. No estáis solos: un gigante calvo, tan grande como el de la cocina del faro y también sin camisa a pesar del frío, os espera con una maza en la mano. A su lado, otro enano de barba gris sostiene un escudo redondo. Los dos llevan el broche de la calavera con cuernos. El coloso suelta una carcajada y carga contra vosotros.

**Combate:** Coloso Calvo + Enano Corrompido. No hay forma de rodearlos: para salir del valle hay que vencerlos. *Despliegue:* Los dos enemigos en mitad del paso; los héroes llegan desde el oeste.

**Tras el combate:**
> El coloso cae como un árbol talado y el enano rueda por la nieve. El paso entre los acantilados queda libre. La salida del valle está hacia el este, al pie de otra pared de roca. Antes de llegar, hacia el sudeste, entre las peñas se abre un rincón apartado donde se ve un bulto largo envuelto en tela.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro del valle, a ver qué destella tras el acantilado curvo | Ir al centro del valle, a ver qué destella tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 2 ᶜ | Volvemos al cristal azul a resolver sus runas y sacar las dos monedas | Volver al cristal azul a resolver sus runas y sacar las dos monedas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` | El enigma (Hitori), opcional. |
| 3 ᶜ | Bajamos al sur, camino de la salida, por el paso donde algo grande chapotea | Bajar al sur, camino de la salida, por el paso donde algo grande chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 4 ᶜ | Tomamos el paso del este, entre las dos paredes de roca, camino de la salida | Tomar el paso del este, entre las dos paredes de roca, camino de la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 5 ᶜ | Seguimos por el camino hasta la salida del valle, al este | Seguir por el camino hasta la salida del valle, al este. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 6 ᶜ | Damos por terminada la exploración: salimos del valle y volvemos a la taberna | Dar por terminada la exploración, salir del valle y volver a la taberna. | `fin` | si `salida` | Fin del capítulo: lo que no hayan mirado se queda atrás. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `salida` — Emboscada en la salida

*Combate* · Lugar: A las puertas de la salida · Posición: x 89 %, y 62 %

Llegan desde: `cristal-fallado`, `cristal-resuelto`, `cristal`, `este`, `llegada`, `paquidermo`, `salida`

**Narración** (leer en voz alta):
> Os encamináis hacia el final del valle. La salida está a la vista, un camino de nieve al pie de un acantilado que se alza al norte. Casi lo habéis conseguido. Entonces el trozo de hielo del faro tiembla en su manta y desde lo alto de la roca llega un canto entre dientes. Dos sombras se dejan caer: un ser de piel violeta con cabeza de pulpo y una mujer de melena negra que alza una calavera. Aterrizan delante de vosotros y os cortan el camino.

**Combate:** Devorador de Mentes + Bruja Cazacráneos. Emboscada: las dos bestias actúan primero. *Despliegue:* Los dos saltan desde el acantilado del norte y caen sobre el camino, entre los héroes y la salida.

**Tras el combate:**
> La bruja calla para siempre y el ser de los tentáculos se desploma a su lado. De su armadura cae una tablilla con la calavera con cuernos grabada: «Dejad los barriles vacíos en el llano del este. La nave los sube al anochecer sin abrirlos: se llenan a bordo». El camino queda libre: podéis marcharos ya o volver sobre vuestros pasos a mirar lo que hayáis dejado atrás.

**Para el máster (tras el combate):** Si queda algo sin mirar, pueden volver antes de salir.

**Pregunta:** ¿A dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos al centro del valle, a ver qué destella tras el acantilado curvo | Ir al centro del valle, a ver qué destella tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 2 ᶜ | Volvemos al cristal azul a resolver sus runas y sacar las dos monedas | Volver al cristal azul a resolver sus runas y sacar las dos monedas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` | El enigma (Hitori), opcional. |
| 3 ᶜ | Bajamos al sur, camino de la salida, por el paso donde algo grande chapotea | Bajar al sur, camino de la salida, por el paso donde algo grande chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 4 ᶜ | Tomamos el paso del este, entre las dos paredes de roca, camino de la salida | Tomar el paso del este, entre las dos paredes de roca, camino de la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 5 ᶜ | Seguimos por el camino hasta la salida del valle, al este | Seguir por el camino hasta la salida del valle, al este. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 6 ᶜ | Damos por terminada la exploración: salimos del valle y volvemos a la taberna | Dar por terminada la exploración, salir del valle y volver a la taberna. | `fin` | si `salida` | Fin del capítulo: lo que no hayan mirado se queda atrás. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `fin` — Fuera del valle

*Fin* · Lugar: Salida del este · Posición: x 96 %, y 61 %

Llegan desde: `cristal-fallado`, `cristal-resuelto`, `cristal`, `este`, `llegada`, `paquidermo`, `salida`

**Narración** (leer en voz alta):
> Cruzáis la salida del valle. Un poco más allá, desde lo alto del camino, veis un llano donde la Hermandad amontona barriles para la nave de hueso. Todavía no ha bajado. Volvéis a la taberna con el frío metido en los huesos, coméis, descansáis y se lo contáis todo a Tormund. El plan está claro: como la nave sube los barriles sin abrirlos, mañana antes del anochecer volveréis, os meteréis dentro de los vacíos y dejaréis que la propia Hermandad os suba a bordo.

**Fin del capítulo** (la carta añade la vuelta a la taberna: resumen del botín y compras; en la taberna no se dan monedas).

## Cofres del mapa

| id | Nivel | Se ve | Dónde |
|---|---|---|---|
| `pala` | 3 | oculto | Cofre enterrado junto a la pala del llano del suroeste: hay que cavar |
| `pena` | 3 | a la vista | Cofre de la paga en lo alto de la peña del suroeste: hay que trepar |
| `cabana` | 4 | oculto | Caja de la Hermandad bajo la cabaña quemada, al este de los pinos: el goblin la vio enterrar |
| `roca` | 4 | a la vista | Cofre de la paga junto a la arquera herida, en la roca redonda del sudeste |

## Eventos opcionales

Cuelgan de las escenas que indican como una opción más y al acabar devuelven al grupo a esa escena.

**Lugares recordados:** una vez visto, cada evento sin terminar sigue disponible desde cualquier escena de decisión, con su texto de `vuelta`.

### 🛒 `carreta` — La carreta maldita

Aparece en: `llegada` · Condición: siempre · Opción: «Una carreta llena de armas y armaduras está tirada en la nieve, al norte del prado: vamos a verla» (se lee: «Una carreta llena de armas y armaduras está tirada en la nieve, al norte del prado: ir a verla.») · Posición: x 21 %, y 21 % · Empieza en `carreta`

#### `carreta.carreta` — La carreta abandonada
> Os acercáis. Es una carreta de la Hermandad, tumbada sobre una rueda rota y cargada hasta arriba: espadas, hachas, arcos, cascos y corazas, todo limpio y sin una mota de óxido. No hay huellas, ni guardias, ni nadie que la reclame. Los que la empujaban la dejaron tirada y no han vuelto a por nada. Podéis llevaros lo que queráis.

**Para el máster:** Todo lo que hay está maldito. Cada pieza (arma o armadura, la que quiera de las de la tienda) le quita a quien la coge vida máxima para siempre, y el precio dobla con cada pieza que sale de la carreta, la coja quien la coja: −2, −4, −8, −16, −32… Ponedle la maldición de vida «para siempre» en la Mesa.

**Pregunta:** ¿Qué hacéis con la carreta?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno de nosotros coge un arma o una armadura de la carreta | `toma-1` | salvo `carreta-1` | Maldición: −2 de vida máxima para siempre. |
| Cogemos una segunda pieza | `toma-2` | si `carreta-1`; salvo `carreta-2` | −4 de vida máxima para quien la coja. |
| Cogemos una tercera pieza | `toma-3` | si `carreta-2`; salvo `carreta-3` | −8 de vida máxima para quien la coja. |
| Cogemos una cuarta pieza | `toma-4` | si `carreta-3`; salvo `carreta-4` | −16 de vida máxima para quien la coja. |
| Cogemos otra pieza más | `toma-5` | si `carreta-4` | −32 de vida máxima la quinta; cada una después dobla la anterior (−64, −128…). |
| Lo dejamos todo donde está y nos apartamos | `fuera` | siempre |  |

#### `carreta.toma-1` — El precio del hierro (marca `carreta-1`)
> Una mano se cierra sobre el acero y lo saca del montón. Por un momento no pasa nada. Luego un frío negro sube por el brazo, se mete en el pecho y se lleva algo que no va a volver. La pieza es buena, muy buena. Y el resto de la carreta sigue ahí, al alcance.

**Para el máster:** Quien cogió la pieza: −2 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis con la carreta?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos una segunda pieza | `toma-2` | siempre | −4 de vida máxima para quien la coja. |
| Ya es bastante: dejamos la carreta y nos apartamos | `fuera` | siempre |  |

#### `carreta.toma-2` — El precio del hierro (marca `carreta-2`)
> Otra pieza sale de la carreta. El frío llega otra vez, y muerde mucho más hondo que antes: quien la sostiene dobla las rodillas en la nieve. El hierro brilla como recién forjado. Todavía quedan espadas, hachas y corazas para todos.

**Para el máster:** Quien cogió la pieza: −4 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis con la carreta?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos una tercera pieza | `toma-3` | siempre | −8 de vida máxima para quien la coja. |
| Ya es bastante: dejamos la carreta y nos apartamos | `fuera` | siempre |  |

#### `carreta.toma-3` — El precio del hierro (marca `carreta-3`)
> La tercera pieza cruje al soltarse del montón. El aire se vuelve de hielo, y quien la coge se queda blanco como la nieve, sin poder cerrar la boca. Cada una se cobra más que la anterior. La carreta, en cambio, parece igual de llena.

**Para el máster:** Quien cogió la pieza: −8 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis con la carreta?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos una cuarta pieza | `toma-4` | siempre | −16 de vida máxima para quien la coja. |
| Ya es bastante: dejamos la carreta y nos apartamos | `fuera` | siempre |  |

#### `carreta.toma-4` — El precio del hierro (marca `carreta-4`)
> Al sacar la cuarta pieza se oye un susurro debajo del hierro, como de muchas bocas a la vez. Quien la coge cae de espaldas y tarda en levantarse. Si queda alguien con fuerzas para seguir, la carreta no se opone.

**Para el máster:** Quien cogió la pieza: −16 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis con la carreta?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos una quinta pieza | `toma-5` | siempre | −32 de vida máxima para quien la coja. |
| Ya es bastante: dejamos la carreta y nos apartamos | `fuera` | siempre |  |

#### `carreta.toma-5` — El precio del hierro (marca `carreta-5`)
> Otra mano, otra pieza, y el susurro se convierte en risa. Lo que la maldición arranca ahora es casi todo lo que un cuerpo puede dar. La carreta sigue cargada hasta arriba, esperando al siguiente.

**Para el máster:** Quien cogió la pieza: −32 de vida máxima para siempre (si repiten: −64, −128…).

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `carreta.fuera` — Ahí se queda
> Os apartáis de la carreta. El hierro queda amontonado sobre la nieve, limpio y brillante, sin nadie que lo vigile. Seguirá ahí si cambiáis de idea.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🛢️ `campamento` — El cargador sin paga

Aparece en: `llegada`, `paquidermo` · Condición: siempre · Opción: «Suenan mazazos en lo alto del acantilado del oeste: trepamos a ver quién es» (se lee: «Suenan mazazos en lo alto del acantilado del oeste: trepar a ver quién es.») · Posición: x 13 %, y 52 % · Empieza en `saqueo`

#### `campamento.saqueo` — El jabalí que ajusta cuentas (PNJ: grunon-el-jabali)
> Trepáis hacia el estruendo. Arriba acampaban los centinelas, y un jabalí enorme con armadura de cuero está volcando sus barriles a mazazos. «¡Tres lunas cargando para la Hermandad y ni una moneda! ¡Y al último que me llamó como a los que se revuelcan en el corral lo mandé volando acantilado abajo!». Al veros, agacha la cabeza y escarba la nieve. Entre mazazo y mazazo resopla y gruñe: da la impresión de que solo escucha a quien le habla igual, a gruñidos.

**Para el máster:** Gruñón fue cargador a sueldo de la Hermandad y no le pagaron. Si le convencen, reparte la paga y avisa de la carreta maldita del prado. Ya ha avisado a voces de que no soporta que lo llamen como a un animal de corral: si alguien en la mesa dice «cerdo», embiste: 4 de daño que la armadura no reduce.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le saludamos a gruñidos, como habla él | `grunido` | siempre | Un jugador tiene que gruñir de verdad. |
| Le ofrecemos algo de comer para que se calme | `comida` | siempre | Gastan 1 comida. |
| Aprovechamos que está de espaldas para registrar los barriles en busca de monedas | `robo` | siempre |  |
| Bajamos sin decirle nada y ya volveremos cuando se calme | `bajar` | siempre |  |

#### `campamento.grunido` — Conversación de jabalíes (PNJ: grunon-el-jabali)
> Un valiente se planta delante del jabalí, hincha el pecho y suelta el mejor gruñido que sabe hacer. El guerrero detiene la maza en el aire y ladea la cabeza, pensativo. En lo alto del acantilado solo se oye el viento, y los demás ya buscan por dónde salir corriendo.

**Para el máster:** Un jugador gruñe en la mesa y el máster decide si convence. No hay tirada.

**Pregunta:** ¿Le ha convencido el gruñido?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sí: el jabalí se emociona | `suelto` | siempre |  |
| No: el jabalí se ofende | `ofendido` | siempre |  |

#### `campamento.ofendido` — Un insulto gravísimo
> Eso, al parecer, ha sido un insulto gravísimo. El jabalí embiste al que gruñó, lo manda rodando por la nieve y se queda resoplando encima de un barril, jurando por su abuela. Las tripas le suenan más fuerte que las amenazas.

**Para el máster:** Quien gruñó pierde 3 de vida.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le ofrecemos algo de comer para que se calme | `comida` | siempre | Gastan 1 comida. |
| Nos vamos antes de que vuelva a embestir y no volvemos | `huida` | siempre |  |

#### `campamento.huida` — Retirada
> Os dejáis caer por las rocas sin mirar atrás. Arriba, el jabalí sigue repartiendo mazazos entre sus barriles y os grita que no se os ocurra volver a asomar la cabeza. Con los huesos doloridos, ninguno tiene ganas de llevarle la contraria.

**Para el máster:** No ganan nada.

↩ **Vuelve** a la escena de la que salieron.

#### `campamento.suelto` — Como de la familia
> El jabalí se seca una lágrima: dice que gruñes igual que su abuela. Suelta la maza, os estruja en un abrazo que hace crujir todas las costillas y se sienta en un barril, de pronto muy sociable.

**Sigue →** `reparto`

#### `campamento.comida` — Con la barriga contenta
> El jabalí devora de un bocado lo que le ofrecéis, cierra los ojos y suspira. Con algo en la barriga se fija en que no lleváis el broche de la calavera. Suelta la maza y se sienta en un barril, de pronto muy sociable.

**Para el máster:** Gastan 1 comida (solo pueden elegirlo si tienen una).

**Sigue →** `reparto`

#### `campamento.reparto` — Reparto entre colegas (+4 monedas; marca `sabe-carreta`)
> «Ojo con la carreta del prado: todo ese hierro está maldito. Cada pieza que saquéis se cobra más vida que la anterior». Vuelca el barril del pescado, saca la paga de los centinelas y os pasa vuestra parte.

**Para el máster:** Ganan 4 monedas (al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `campamento.robo` — Manos largas (+2 monedas)
> Mientras el jabalí destroza un barril, metéis las manos en el de al lado y sacáis un puñado de monedas. Justo entonces se da la vuelta. La maza describe un arco precioso y alguien baja del acantilado mucho más deprisa de lo que subió.

**Para el máster:** Ganan 2 monedas (al que menos tiene). Uno de los que registraban pierde 3 de vida. No hay martillo ni aviso.

↩ **Vuelve** a la escena de la que salieron.

#### `campamento.bajar` — Que se desahogue
> Nadie quiere ponerse delante de esa maza. Bajáis por las rocas tan despacio como habéis subido, mientras arriba vuelan las tablas de otro barril. Cuando se canse, quizá se pueda hablar con él.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🧠 `goblin` — El acertijo del goblin

Aparece en: `llegada`, `cristal`, `cristal-resuelto`, `cristal-fallado` · Condición: siempre · Opción: «Alguien tose escondido más allá de los dos pinos: vamos a ver quién es» (se lee: «Alguien tose escondido más allá de los dos pinos: ir a ver quién es.») · Posición: x 68 %, y 33 % · Empieza en `goblin`

#### `goblin.goblin` — El goblin escondido (PNJ: pimpo-el-erudito)
> Pasados los dos pinos, entre dos paredes de roca, un goblin de anteojos tirita sentado en una mochila más alta que él. Vino a apuntar cómo carga la nave de hueso y lleva dos días sin atreverse a salir. «A los brutos de la Hermandad no se les ocurre pensar», susurra. «Resolved mi acertijo y sabré que no sois como ellos. Entonces me fiaré, y os pagaré por decirme por dónde se sale de aquí».

**Para el máster:** Pimpo, cronista escondido. Si aciertan, se fía, paga 3 monedas por saber que el camino del oeste está despejado y cuenta lo que vio enterrar. Si fallan, solo habla si le dejan 1 moneda en prenda. No digáis lo que vio.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Aceptamos la prueba y escuchamos su acertijo | `duda` | siempre | Acertar: +3 monedas. |
| Lo dejamos en su escondite y nos vamos | `luego` | siempre |  |

#### `goblin.duda` — El acertijo de Pimpo
> El goblin lame la punta de la pluma y lee despacio de su libro: «Tres días conté los cajones que subían a la nave. El segundo día subieron el doble que el primero. El tercero, tres más que el segundo. En total, veintitrés. ¿Cuántos subieron el primer día?». Luego se cruza de brazos y empieza a contar copos en voz baja.

**Para el máster:** Respuesta: cuatro (4 + 8 + 11 = 23). El grupo solo puede contestar una vez; podéis repetir el audio.

**Pregunta:** ¿Habéis dado con la respuesta?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hemos acertado | `acierto` | siempre |  |
| Hemos fallado | `fallo` | siempre |  |

#### `goblin.acierto` — ¡Cuatro! (+3 monedas; PNJ: pimpo-el-erudito)
> El goblin repasa la cuenta con el dedo y respira por primera vez en dos días. Le explicáis por dónde habéis entrado y os cuenta tres monedas en la mano. «Y no todas las cajas subieron a la nave. Vi a la Hermandad meter una bajo las tablas de una cabaña, en ese gran cuadrado de nieve al este, y quemarla encima. Mañana vienen a recogerla».

**Para el máster:** Ganan 3 monedas (al que menos tiene).

**Sigue →** `trampilla`

#### `goblin.fallo` — Desconfianza (PNJ: pimpo-el-erudito)
> «No, no, no», se encoge el goblin, y aprieta el libro contra el pecho. «Eso contestaría un bruto». Os estudia un buen rato por encima de los anteojos. «Si queréis que me fíe, dejadme una moneda en prenda de que no venís a hacerme daño, y os cuento lo que vi enterrar».

**Para el máster:** Sin la prenda no cuenta nada.

**Pregunta:** ¿Le dejáis la prenda?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le dejamos una moneda en prenda para que se fíe | `compra` | siempre | −1 moneda (solo si tienen una). |
| Ni una moneda: que se quede con su secreto | `adios` | siempre |  |

#### `goblin.compra` — En voz muy baja (-1 monedas; PNJ: pimpo-el-erudito)
> El goblin muerde la moneda, la guarda en el bolsillo número doce y por fin baja la voz. «Unos pasos más al este, donde la nieve dibuja un gran cuadrado, los vi meter una caja bajo las tablas de una cabaña y quemarla encima. Mañana vienen a por ella».

**Para el máster:** Pierden 1 moneda.

**Sigue →** `trampilla`

#### `goblin.trampilla` — La trampilla helada
> Apartáis la nieve en el centro del cuadrado y aparecen tablas quemadas y una anilla de hierro. Es una trampilla, pegada al suelo por una costra de hielo. La madera de alrededor cruje cada vez que la pisáis, y debajo suena a hueco.

**Para el máster:** Hay un cofre en la bodega. Con una bebida con alcohol se derrite el hielo sin riesgo; a tirones, 11 o más en el d20.

**Pregunta:** ¿Cómo abrís la trampilla?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno tira de la anilla con todas sus fuerzas | `tiron` | siempre | Tirada d20 de quien tire. |
| Vertemos una bebida con alcohol en las juntas para soltar el hielo | `bebida` | siempre | Gastan 1 bebida con alcohol. |
| La dejamos cerrada y renunciamos a lo que haya debajo | `cerrada` | siempre |  |

#### `goblin.tiron` — A tirones
> Quien tira planta los pies a los lados de la anilla, se frota las manos y tira hacia arriba hasta ponerse rojo. El hielo cruje, la madera también, y no está nada claro cuál de las dos cosas va a ceder primero.

**Para el máster:** Tirada d20: 11 o más abre limpiamente.

**Pregunta:** ¿Cuánto saca quien tira?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `abierta` | siempre |  |
| Sacamos 10 o menos | `hundida` | siempre |  |

#### `goblin.abierta` — La bodega (abre el cofre `cabana`)
> La costra salta en pedazos y la trampilla se abre de par en par. Abajo, en un hueco estrecho que huele a humo viejo, descansa un cofre gris, enorme, que la Hermandad pensaba recoger mañana. Lo subís entre todos, resoplando.

**Para el máster:** Cofre oculto: abridlo ahora en la pestaña Cofres (nivel 4, «Gris extra grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `goblin.hundida` — ¡Crac! (abre el cofre `cabana`)
> Las que ceden son las tablas bajo los pies. Quien tiraba se hunde en la bodega entre maderos quemados y aterriza de espaldas sobre algo duro y cuadrado. Duele mucho. Lo bueno es que ese algo es un cofre gris, enorme, y ya lo habéis encontrado.

**Para el máster:** Quien tiraba pierde 2 de vida. Cofre oculto: abridlo ahora en la pestaña Cofres (nivel 4, «Gris extra grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `goblin.bebida` — Un trago para el hielo (abre el cofre `cabana`)
> Con todo el dolor del corazón, vaciáis la bebida en las juntas. El hielo sisea y se afloja, y la trampilla sube casi sin esfuerzo. Abajo, en un hueco que huele a humo viejo, descansa un cofre gris, enorme, que la Hermandad pensaba recoger mañana.

**Para el máster:** Gastan 1 bebida con alcohol (solo pueden elegir esto si tienen una). Cofre oculto: abridlo ahora en la pestaña Cofres (nivel 4, «Gris extra grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `goblin.cerrada` — Se queda cerrada
> Echáis la nieve encima de las tablas y os alejáis. Lo que hay ahí abajo seguirá esperando bajo el hielo hasta que mañana vengan a recogerlo. Alguno mira atrás dos veces antes de perder de vista el gran cuadrado de la nieve.

**Para el máster:** No hay cofre.

↩ **Vuelve** a la escena de la que salieron.

#### `goblin.adios` — Cuaderno cerrado
> El goblin se encoge de hombros, cierra el libro de un golpe y se hunde todavía más detrás de su mochila. Su secreto se queda con él, bien guardado. Os marcháis con la duda dándoos vueltas en la cabeza y sin saber qué fue lo que vio.

**Para el máster:** No hay más trato.

↩ **Vuelve** a la escena de la que salieron.

#### `goblin.luego` — Otro rato
> Os alejáis sin hacer ruido. El goblin os mira por encima de los anteojos, apunta «cobardes o con prisa» y vuelve a encogerse detrás de la mochila. De ahí no piensa moverse mientras no sepa que el camino es seguro.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🔨 `herrera` — La herrera desertora

Aparece en: `paquidermo`, `este` · Condición: siempre · Opción: «Suenan golpes y maldiciones al pie de la peña del suroeste: vamos a ver quién es» (se lee: «Suenan golpes y maldiciones al pie de la peña del suroeste: ir a ver quién es.») · Posición: x 26 %, y 72 % · Empieza en `fragua`

#### `herrera.fragua` — La herrera varada (PNJ: hilda-yunquefuerte)
> Junto a un trineo con el patín partido, una enana de delantal de cuero maldice mientras recoge sus herramientas. «La Hermandad me contrató para forjar los anclajes de un barco. Cuando supe que iban clavados en el lomo de la dragona, me largué. Ahora no tengo cómo volver, y a pie no llego. Vosotros vinisteis en trineo: llevadme con vosotros a la taberna. Allí os pago las molestias: os mejoro las armas».

**Para el máster:** Su asiento en el trineo cuesta 3 monedas, entre todos. Si no las juntan, puede esperar: se puede volver más tarde. Traerla abre su forja en la taberna.

**Pregunta:** ¿La lleváis a la taberna?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le pagamos un asiento en el trineo: 3 monedas | `pagado` | siempre | −3 monedas. Abre la forja en la taberna. |
| Ahora no podemos: la dejamos con su trineo, por ahora | `luego` | siempre |  |

#### `herrera.pagado` — Un asiento de vuelta (-3 monedas; marca `hilda-libre`)
> Contáis las tres monedas. La enana se echa el yunque al hombro como si no pesara nada. «Os espero en el trineo, a la entrada del valle. Y cuando lleguemos, traedme esas armas, que da pena verlas». Se marcha hacia el oeste, silbando.

**Para el máster:** Pagan 3 monedas. Hilda estará en la taberna con su forja: cada nivel de un arma cuesta 1 moneda y suma +1 de daño.

↩ **Vuelve** a la escena de la que salieron.

#### `herrera.luego` — Ahí sigue
> «No tardéis, que aquí se me hielan hasta las cejas», dice la enana, y se sienta sobre el yunque a esperar.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🧗 `pena` — El cofre de la peña

Aparece en: `paquidermo`, `este` · Condición: siempre · Opción: «Un cofre asoma en lo alto de la peña del suroeste y no hay escala: vamos a por él» (se lee: «Un cofre asoma en lo alto de la peña del suroeste y no hay escala: ir a por él.») · Posición: x 33 %, y 81 % · Empieza en `pared`

#### `pena.pared` — La pared de hielo
> Arriba, entre las matas, asoma un cofre gris. Alguien se llevó la escala y solo queda la pared, lisa y cubierta de hielo.

**Para el máster:** Quien trepe tira un d20: con 11 o más llega arriba; si no, pierde 2 de vida y se puede volver a intentar.

**Pregunta:** ¿Subís a por el cofre?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno trepa y saca 11 o más | `arriba` | siempre | Tirada d20. |
| Uno trepa y saca 10 o menos | `caida` | siempre | −2 de vida. |
| Dejamos el cofre donde está | `dejado` | siempre |  |

#### `pena.arriba` — Hasta arriba (abre el cofre `pena`)
> Un dedo, otro dedo, una rodilla. El trepador suelta el cofre gris, lo baja atado a su cinturón y desciende presumiendo como si lo hiciera todos los días.

**Para el máster:** Cofre a la vista: abridlo ahora en la pestaña Cofres (nivel 3, «Gris grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `pena.caida` — Hasta abajo
> A media pared el hielo se parte y el trepador baja mucho más deprisa de lo que subió. La nieve no es tan blanda como parece. El cofre sigue arriba.

**Para el máster:** Quien trepaba pierde 2 de vida. Pueden volver a intentarlo.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `pena.dejado` — Ahí arriba
> El cofre se queda en lo alto de la peña, a la vista de quien quiera jugarse el cuello.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 💀 `tocon` — El oro del cargador

Aparece en: `paquidermo`, `este` · Condición: siempre · Opción: «Algo brilla sobre un tronco cortado, a la entrada del paso del este: vamos a verlo» (se lee: «Algo brilla sobre un tronco cortado, a la entrada del paso del este: ir a verlo.») · Posición: x 54 %, y 67 % · Empieza en `tocon`

#### `tocon.tocon` — El oro del tronco cortado
> Os acercáis al tronco cortado. Encima hay una pila de monedas de oro muy ordenada, sin un solo copo, todas con la calavera con cuernos. Las huellas descalzas nacen aquí: algún cargador dejó su paga y echó a correr. Antes arañó en la madera, con trazos torcidos: «El oro del amo recuerda la mano que lo toca».

**Para el máster:** Las monedas están malditas al tacto, con guante o sin él. El agua corriente las limpia. El hielo del faro las destruye. No lo digáis.

**Pregunta:** ¿Qué hacéis con las monedas?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Las cogemos una a una con los guantes bien puestos y las guardamos | `punado` | siempre |  |
| Las empujamos a un casco con la punta de un arma y las lavamos en el riachuelo | `lavado` | siempre | Tirada d20 de quien las lave. |
| Les arrimamos con cuidado el trozo de hielo del faro para que les arranque el mal | `escarcha` | siempre |  |
| Las dejamos donde están, sin rozarlas, y nos apartamos despacio del tronco | `luego` | siempre |  |

#### `tocon.punado` — La mano marcada (+3 monedas; marca `monedas-malditas`)
> Os ajustáis los guantes y vais guardando el oro, que pesa y tintinea de maravilla. Pero el frío atraviesa el cuero. Cuando quien las ha cogido se quita el guante, tiene en la palma, en negro, una calavera con cuernos que no se borra ni frotando con nieve. Siente que le tiran de algo por dentro, muy despacio, y que ese algo ya no es suyo.

**Para el máster:** Ganan 3 monedas (al que menos tiene). Quien las cogió pierde 2 de vida máxima para el resto del juego.

↩ **Vuelve** a la escena de la que salieron.

#### `tocon.lavado` — Agua que corre
> Sin rozarlas con los dedos, las hacéis caer dentro de un casco y las lleváis hasta la orilla. El agua azul está tan fría que corta la respiración, y la corriente tira con ganas de todo lo que se le acerca.

**Para el máster:** Tirada d20: 9 o más no se le escapa el casco.

**Pregunta:** ¿Cuánto saca quien las lava?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 9 o más | `limpias` | siempre |  |
| Sacamos 8 o menos | `corriente` | siempre |  |

#### `tocon.limpias` — Oro limpio (+3 monedas)
> Bajo el agua, las calaveras sueltan un humo negro que la corriente se lleva río abajo. Cuando sacáis el casco, quedan tres monedas lisas, sin marca alguna, y los dedos de quien las lavó colorados como un tomate maduro. Pero enteros.

**Para el máster:** Ganan 3 monedas (al que menos tiene), sin maldición.

↩ **Vuelve** a la escena de la que salieron.

#### `tocon.corriente` — Se las lleva (+1 monedas)
> La corriente da un tirón, el casco se vuelca y las monedas se esparcen por el fondo. Con los brazos en el agua helada hasta los codos, quien las lavaba solo consigue rescatar una, ya lisa y sin calavera, antes de dejar de sentir las manos.

**Para el máster:** Ganan 1 moneda (al que menos tiene). Quien las lavaba pierde 1 de vida por el frío.

↩ **Vuelve** a la escena de la que salieron.

#### `tocon.escarcha` — Hielo contra oro
> En cuanto el trozo de hielo sale de la manta, las monedas empiezan a chillar como una tetera. Una tras otra revientan en un polvo negro y una ráfaga de escarcha os golpea la cara. En el tronco cortado no queda nada que valga la pena recoger.

**Para el máster:** Cada héroe pierde 1 de vida. No hay monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `tocon.luego` — Mejor no tocar
> Dejáis el oro donde está, tan limpio y tan bien ordenado, y os apartáis muy despacio del tronco cortado. A cada paso cuesta más no volver la cabeza para mirar cómo brilla, tan quieto y tan ordenado, sobre la madera vieja.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🏹 `arquera` — La arquera herida

Aparece en: `este`, `salida` · Condición: siempre · Opción: «Un arco tembloroso asoma en la roca redonda del sudeste: nos acercamos a ver quién es» (se lee: «Un arco tembloroso asoma en la roca redonda del sudeste: acercarse a ver quién es.») · Posición: x 79 %, y 72 % · Empieza en `arquera`

#### `arquera.arquera` — La arquera de la roca (PNJ: zafira-la-arquera)
> Os acercáis a la roca. Tumbada encima, una tiefling de piel rojiza os apunta con su última flecha. Tiene un tobillo torcido de mala manera, los labios azules de frío y, pegado al costado, un cofre gris reforzado con hierro. «Ni un paso más», dice. «Los de la Hermandad también saben sonreír».

**Para el máster:** Zafira vino siguiendo el trineo de la herrera, tumbó al que llevaba la paga a la nave y se destrozó el tobillo. No se fía de nadie. Solo cede el cofre si se fía y la ayudan.

**Pregunta:** ¿Cómo os ganáis su confianza?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le decimos que la herrera ha plantado a la Hermandad | `noticia` | si `hilda-libre` |  |
| Dejamos las armas en la nieve y le contamos quiénes somos | `habla` | siempre | Tirada d20 de quien hable: 11 o más. |
| Le lanzamos algo de comer o de beber antes de acercarnos | `regalo` | siempre | Gastan 1 comida o 1 bebida. |
| Nos retiramos con las manos a la vista | `luego` | siempre |  |

#### `arquera.noticia` — Sigue viva
> Al oír que la enana ha plantado a la Hermandad y está a salvo, la arquera os mira muy fijo, buscando la mentira. Le describís el moño, el delantal y los malos modos. El arco baja solo. «Esa es ella», murmura, y se deja caer contra la piedra, agotada.

**Sigue →** `confia`

#### `arquera.habla` — Vuestra historia
> Dejáis las armas en la nieve, bien lejos, y le contáis lo del faro, lo de la dragona y lo de la nave de hueso. La arquera escucha sin parpadear, con la cuerda tensa junto a la oreja y el brazo cada vez más tembloroso.

**Para el máster:** Tirada d20: 11 o más la convence.

**Pregunta:** ¿Cuánto saca quien habla?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `creido` | siempre |  |
| Sacamos 10 o menos | `flechazo` | siempre |  |

#### `arquera.creido` — Os cree
> Algo en vuestra historia encaja con lo que ella ha visto desde la roca. El arco baja poco a poco. «Nadie de la Hermandad inventaría una cosa tan rara sin reírse», decide, y se deja caer contra la piedra, agotada.

**Sigue →** `confia`

#### `arquera.flechazo` — La última flecha
> La cuerda canta y la flecha le abre un tajo en el brazo a quien hablaba. «Muy bonito el cuento», escupe la arquera. El esfuerzo la deja sin aliento, pero ya busca a tientas el cuchillo y no os quita los ojos de encima.

**Para el máster:** Quien hablaba pierde 2 de vida.

**Pregunta:** ¿Insistís?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le lanzamos algo de comer o de beber antes de acercarnos | `regalo` | siempre | Gastan 1 comida o 1 bebida. |
| Nos retiramos con las manos a la vista | `luego` | siempre |  |

#### `arquera.regalo` — Los de la Hermandad no comparten
> Lo que lanzáis cae a su lado, en la nieve. La arquera lo huele, desconfía, vuelve a olerlo y acaba dando buena cuenta de ello sin soltar el arco. Cuando termina, le ha vuelto algo de color a la cara. «Esos no comparten», admite, y baja el arma.

**Para el máster:** Gastan 1 comida o 1 bebida.

**Sigue →** `confia`

#### `arquera.confia` — El tobillo (PNJ: zafira-la-arquera)
> «Seguí el trineo de una herrera hasta este valle. Anteanoche tumbé al que llevaba la paga a la nave y arrastré su cofre hasta aquí, con el pie así». Lo señala: está hinchado como una hogaza. «Sujetádmelo con dos ramas para que pueda marcharme y el cofre es vuestro. A la pata coja no me lo llevo».

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le sujetamos el tobillo con dos ramas, con cuidado | `entablillado` | siempre |  |
| Le arrebatamos el cofre, ya que no puede levantarse | `arrebato` | siempre |  |
| Le deseamos suerte y nos marchamos sin cofre | `marcha` | siempre |  |

#### `arquera.entablillado` — Palabra cumplida (abre el cofre `roca`)
> Cortáis dos ramas de las matas, las atáis con correas y apretáis mientras ella os insulta en voz baja. Prueba a apoyar el pie, tuerce el gesto y asiente. Empuja el cofre hacia vosotros. «El que llevaba la paga sigue ahí, bajo la nieve, al pie de la roca. Y su bolsa, con él».

**Para el máster:** Cofre a la vista: abridlo ahora en la pestaña Cofres (nivel 4, «Gris extra grande»).

**Pregunta:** ¿Buscáis también la bolsa?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Escarbamos al pie de la roca, donde ella señala | `escarba` | siempre |  |
| Nos basta con el cofre y nos marchamos | `bastante` | siempre |  |

#### `arquera.escarba` — Bajo la nieve
> Escarbáis a manotazos donde ella señala. Aparece primero una bota, luego un cinturón con el broche de la calavera, y la nieve de alrededor está dura como la piedra. La bolsa sigue atada a la correa, congelada, y los dedos dejan de obedecer muy pronto.

**Para el máster:** Tirada d20: 10 o más saca la bolsa entera.

**Pregunta:** ¿Cuánto saca quien escarba?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 10 o más | `bolsa` | siempre |  |
| Sacamos 9 o menos | `media` | siempre |  |

#### `arquera.bolsa` — La bolsa entera (+4 monedas)
> Un tirón seco y la correa cede con la bolsa entera. Pesa lo suyo. La arquera os ve contar, se echa la capa al hombro y empieza a cojear hacia la costa. «Si llegáis hasta esa nave», dice sin volverse, «disparad primero y saludad después».

**Para el máster:** Ganan 4 monedas (al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `arquera.media` — La bolsa revienta (+2 monedas)
> La bolsa está pegada al hielo y, al tirar, revienta. Media paga se pierde en la nieve y no quedan dedos que aguanten buscándola. Os guardáis lo que podéis. La arquera suelta una risa sin ganas y empieza a cojear hacia la costa.

**Para el máster:** Ganan 2 monedas (al que menos tiene). Quien escarbaba pierde 1 de vida por el frío.

↩ **Vuelve** a la escena de la que salieron.

#### `arquera.bastante` — Con el cofre basta
> Cargáis el cofre y la dejáis probando el pie contra la roca. La arquera se ajusta la capa, comprueba que el vendaje aguanta y empieza a cojear hacia la costa. No da las gracias, pero tampoco os apunta con nada, que en ella ya es mucho.

↩ **Vuelve** a la escena de la que salieron.

#### `arquera.arrebato` — Por las bravas (abre el cofre `roca`)
> Uno se abalanza sobre el cofre. La arquera no puede ponerse en pie, pero los brazos le funcionan perfectamente: el cuchillo cruza el antebrazo del ladrón. Os lleváis el cofre a rastras mientras grita que no sois distintos de los que acabáis de tumbar. De ninguna otra cosa quiere hablar.

**Para el máster:** El ladrón pierde 4 de vida. Cofre a la vista: abridlo ahora en la pestaña Cofres (nivel 4, «Gris extra grande»). No hay bolsa.

↩ **Vuelve** a la escena de la que salieron.

#### `arquera.marcha` — Sin cofre
> Os despedís desde lejos. La arquera no contesta: abraza el cofre, se tapa con la capa y vuelve a vigilar el paso, a la espera de alguien con más corazón o con menos prisa. Cuando miráis atrás, sigue exactamente igual de quieta.

**Para el máster:** No hay cofre.

↩ **Vuelve** a la escena de la que salieron.

#### `arquera.luego` — A distancia
> Retrocedéis despacio. La arquera os sigue con la mirada y con el arco hasta que ponéis distancia de por medio, y luego deja caer la cabeza sobre la piedra. Con ese pie y ese cofre, está claro que no va a irse a ninguna parte.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🍄 `hongos` — Hongos morados

Aparece en: `llegada`, `paquidermo`, `cristal`, `cristal-resuelto`, `cristal-fallado`, `este`, `salida` · Condición: siempre · Opción: «Unas manchas moradas asoman en la nieve del norte, junto al riachuelo: vamos a verlas» (se lee: «Unas manchas moradas asoman en la nieve del norte, junto al riachuelo: ir a verlas.») · Posición: x 48 %, y 9 % · Empieza en `mirar`

#### `hongos.mirar` — Hongos morados
> Llegáis al extremo norte del valle, a la orilla este del riachuelo, entre el agua y las rocas. Allí, asomando entre la nieve, crece un corro de hongos de un morado intenso, gordos y brillantes. Huelen dulce, como a fruta madura. Con este frío, y después de tanto caminar, casi dan ganas de probarlos.

**Para el máster:** Cada héroe que los coma pierde 2 de vida. No lo digáis antes de que decidan.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Probamos los hongos morados (cada uno decide si come) | `comidos` | siempre | Cada héroe que coma pierde 2 de vida. |
| Los dejamos en la nieve de momento | `dejados` | siempre |  |

#### `hongos.comidos` — Un sabor amargo
> El primer bocado sabe dulce. El segundo, a hierro. Un ardor os baja por la garganta, se os revuelve el estómago y las piernas os flaquean. Tardáis un buen rato en dejar de ver la nieve teñida de morado. No ha sido una buena idea.

**Para el máster:** Cada héroe que haya comido pierde 2 de vida.

↩ **Vuelve** a la escena de la que salieron.

#### `hongos.dejados` — Mejor otro rato
> Os quedáis mirando el corro un momento más. El olor dulce se os pega a la nariz, pero nadie alarga la mano. Los hongos siguen ahí, gordos y brillantes, por si cambiáis de idea. Volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### ⛏️ `pala` — Una pala en la nieve

Aparece en: `llegada`, `paquidermo`, `cristal`, `cristal-resuelto`, `cristal-fallado`, `este`, `salida` · Condición: si `paquidermo` · Opción: «El mango de una herramienta asoma de la nieve en el llano del suroeste: vamos a verlo» (se lee: «El mango de una herramienta asoma de la nieve en el llano del suroeste: ir a verlo.») · Posición: x 17 %, y 88 % · Empieza en `mirar`

#### `pala.mirar` — Una pala en la nieve
> Llegáis al llano del suroeste, una extensión de nieve al pie de los acantilados, al oeste del riachuelo. No hay huellas ni ruido. Solo una cosa rompe el blanco: una pala tirada, con el mango medio enterrado. Cerca de ella la nieve forma un bulto suave, como si alguien hubiera removido la tierra y tuviera prisa por marcharse.

**Para el máster:** Si se van sin cavar, pueden volver.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos la pala y cavamos en el bulto de nieve | `cofre` | siempre | Hay un cofre enterrado de nivel III. |
| Dejamos la pala donde está de momento | `dejada` | siempre |  |

#### `pala.cofre` — El cofre enterrado (abre el cofre `pala`; marca `cofre-abierto`)
> Junto al bulto de nieve, cogéis la pala y claváis la hoja en la tierra helada. Os turnáis, sudando a pesar del frío, hasta que el metal golpea madera. Apartáis la nieve y el barro con las manos y sacáis un cofre gris, grande y pesado, con los herrajes oxidados. Alguien lo escondió bien. La tapa cede con un crujido.

**Para el máster:** Cofre oculto, uno de los 4 del mapa: abridlo ahora en la pestaña Cofres (nivel 3, «Gris grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `pala.dejada` — La pala espera
> Dejáis la pala medio enterrada y el bulto de nieve sin tocar. Nadie más ha pasado por aquí, y no parece que vaya a hacerlo pronto. Volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🍄 `rojos` — Hongos rojos

Aparece en: `llegada`, `paquidermo`, `cristal`, `cristal-resuelto`, `cristal-fallado`, `este`, `salida` · Condición: si `paquidermo` · Opción: «Unas manchas rojas salpican la nieve al sur, en la orilla este del riachuelo: vamos a verlas» (se lee: «Unas manchas rojas salpican la nieve al sur, en la orilla este del riachuelo: ir a verlas.») · Posición: x 53 %, y 84 % · Empieza en `mirar`

#### `rojos.mirar` — Hongos rojos
> Llegáis al extremo sur de la orilla este, al hueco que queda entre el riachuelo y las rocas. Junto a una piedra con matas, la nieve está salpicada de hongos rojos, redondos y firmes. Desprenden un calorcillo extraño: alrededor de cada uno la escarcha se ha derretido.

**Para el máster:** Cada héroe que los coma recupera 2 de vida. No lo digáis antes de que decidan.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Probamos los hongos rojos (cada uno decide si come) | `comidos` | siempre | Cada héroe que coma recupera 2 de vida. |
| Los dejamos entre las matas de momento | `dejados` | siempre |  |

#### `rojos.comidos` — Calor en el cuerpo
> Saben a pan recién hecho y a pimienta. Un calor agradable os llega hasta la punta de los dedos, las heridas dejan de escocer y el cansancio del viaje se aligera. Ojalá hubiera más.

**Para el máster:** Cada héroe que haya comido recupera 2 de vida (sin pasar de su máximo).

↩ **Vuelve** a la escena de la que salieron.

#### `rojos.dejados` — Para más tarde
> Dejáis los hongos donde están, cada uno en su charco de nieve derretida. El calorcillo que desprenden cuesta de abandonar, pero allí seguirán si cambiáis de idea. Volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### ⚰️ `momia` — El cuerpo envuelto

Aparece en: `llegada`, `paquidermo`, `cristal`, `cristal-resuelto`, `cristal-fallado`, `este`, `salida` · Condición: si `paso-libre` · Opción: «Un bulto largo envuelto en tela descansa en el rincón del sudeste: vamos a verlo» (se lee: «Un bulto largo envuelto en tela descansa en el rincón del sudeste: ir a verlo.») · Posición: x 88 %, y 91 % · Empieza en `mirar`

#### `momia.mirar` — El cuerpo envuelto
> Bajáis hacia el sudeste, entre las peñas, hasta un rincón donde el viento no llega. En el suelo hay un cuerpo envuelto de pies a cabeza en sábanas, atado con cuerdas. Sobre la tela, alguien ha escrito con letras oscuras: «Mis dados están malditos. Quien se quede con uno me entregará parte de su vida, y no la recuperará jamás». Sobre el pecho se marcan unos bultos pequeños y duros.

**Para el máster:** Dentro hay dados de ataque d4 y de destreza d4, todos malditos. El primero cuesta 2 de vida máxima para siempre y cada uno de los siguientes el doble que el anterior.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cortamos las cuerdas y abrimos las sábanas para ver qué hay dentro | `abierto` | siempre |  |
| Dejamos el cuerpo en paz | `dejado` | siempre |  |

#### `momia.abierto` — Los dados malditos
> Cortáis las cuerdas y apartáis la tela. Debajo yace alguien consumido por el frío, que aprieta contra el pecho una bolsa abierta. Dentro hay un buen puñado de dados de cuatro caras: unos rojos, de ataque, y otros azules, de destreza. Despiden un vaho helado, y las letras de la sábana parecen ahora más oscuras.

**Para el máster:** Quien coja un dado elige: d4 de ataque o d4 de destreza. El precio dobla con cada dado que sale de la bolsa, lo coja quien lo coja: −2, −4, −8, −16, −32… Ponedle la maldición de vida «para siempre» en la Mesa.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno de nosotros coge un dado, aunque esté maldito | `toma-1` | salvo `momia-1` | Dado de ataque d4 o de destreza d4; −2 de vida máxima para siempre. |
| Cogemos un segundo dado | `toma-2` | si `momia-1`; salvo `momia-2` | −4 de vida máxima para quien lo coja. |
| Cogemos un tercer dado | `toma-3` | si `momia-2`; salvo `momia-3` | −8 de vida máxima para quien lo coja. |
| Cogemos un cuarto dado | `toma-4` | si `momia-3`; salvo `momia-4` | −16 de vida máxima para quien lo coja. |
| Cogemos otro dado más | `toma-5` | si `momia-4` | −32 de vida máxima el quinto; cada uno después dobla el anterior (−64, −128…). |
| Dejamos el cuerpo en paz | `dejado` | siempre |  |

#### `momia.toma-1` — El precio de la suerte (marca `momia-1`)
> Una mano entra en la bolsa y saca un dado. Por un momento no pasa nada. Luego un frío negro sube por el brazo, se mete en el pecho y se lleva algo que no va a volver. El dado es bueno, muy bueno. Y en la bolsa quedan muchos más.

**Para el máster:** Quien cogió el dado: anota su d4 (ataque o destreza) y −2 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis con los dados?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos un segundo dado | `toma-2` | siempre | −4 de vida máxima para quien lo coja. |
| Ya es bastante: cerramos las sábanas y nos apartamos | `dejado` | siempre |  |

#### `momia.toma-2` — El precio de la suerte (marca `momia-2`)
> Otro dado sale de la bolsa. El frío llega otra vez, y muerde mucho más hondo que antes: quien lo sostiene dobla las rodillas en la nieve. Las caras brillan como recién talladas. Todavía quedan dados para todos.

**Para el máster:** Quien cogió el dado: anota su d4 (ataque o destreza) y −4 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis con los dados?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos un tercer dado | `toma-3` | siempre | −8 de vida máxima para quien lo coja. |
| Ya es bastante: cerramos las sábanas y nos apartamos | `dejado` | siempre |  |

#### `momia.toma-3` — El precio de la suerte (marca `momia-3`)
> El tercer dado tintinea al salir. El aire se vuelve de hielo, y quien lo coge se queda blanco como la nieve, sin poder cerrar la boca. Cada uno se cobra más que el anterior. La bolsa, en cambio, parece igual de llena.

**Para el máster:** Quien cogió el dado: anota su d4 (ataque o destreza) y −8 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis con los dados?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos un cuarto dado | `toma-4` | siempre | −16 de vida máxima para quien lo coja. |
| Ya es bastante: cerramos las sábanas y nos apartamos | `dejado` | siempre |  |

#### `momia.toma-4` — El precio de la suerte (marca `momia-4`)
> Al sacar el cuarto dado se oye un susurro dentro de la bolsa, como de muchas bocas a la vez. Quien lo coge cae de espaldas y tarda en levantarse. Si queda alguien con fuerzas para seguir, el muerto no se opone.

**Para el máster:** Quien cogió el dado: anota su d4 (ataque o destreza) y −16 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis con los dados?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos un quinto dado | `toma-5` | siempre | −32 de vida máxima para quien lo coja. |
| Ya es bastante: cerramos las sábanas y nos apartamos | `dejado` | siempre |  |

#### `momia.toma-5` — El precio de la suerte (marca `momia-5`)
> Otra mano, otro dado, y el susurro se convierte en risa. Lo que la maldición arranca ahora es casi todo lo que un cuerpo puede dar. La bolsa sigue llena, esperando al siguiente.

**Para el máster:** Quien cogió el dado: anota su d4 (ataque o destreza) y −32 de vida máxima para siempre. Si repiten: −64, −128…

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `momia.dejado` — Que descanse
> Dejáis el cuerpo bien cubierto con sus sábanas y las cuerdas por encima, tal como lo encontrasteis. El rincón vuelve a quedar en silencio. Volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

