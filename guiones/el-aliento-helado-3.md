<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-3.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo III: El valle del cristal

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-3.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/estribaciones.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=3`

**Objetivo:** Cruzar el valle de oeste a este siguiendo el mapa de la Hermandad, para alcanzar el lugar donde carga la nave de hueso.

**Cómo es el mapa:** Valle nevado visto desde arriba. Un riachuelo de agua azul, poco hondo (se cruza caminando), baja de norte a sur haciendo curvas. OESTE: se entra por un prado (izquierda, arriba); al sur del prado hay un acantilado desde cuyo borde saltan las bestias. Entre ese acantilado y el agua la orilla se estrecha: es el paso que guarda el Paquidermo. Desde el prado se puede cruzar al norte (hongos morados y cristal) sin pelear; para ir al sur hay que vencerlo. Abajo a la izquierda, un llano de nieve con la pala y el cofre enterrado. ESTE DEL RIACHUELO: arriba, junto al agua, los hongos morados. Un acantilado curvo en forma de C rodea el centro; por su punta norte se llega al cristal azul, cerca de dos pinos. Abajo, junto al agua, los hongos rojos. Entre los acantilados del centro y las peñas del sur corre hacia el este el paso que lleva a la SALIDA (derecha, un poco abajo del centro). Abajo a la derecha, un rincón entre peñas con el cuerpo amortajado. Sobre la salida, al norte, el acantilado desde el que saltan las últimas bestias. Solo en los eventos opcionales: un cajón de la Hermandad al norte del prado; el campamento de los centinelas, con un jabalí atado, en lo alto del acantilado del oeste; un goblin escondido al este de los dos pinos y, unos pasos más allá, los restos enterrados de una cabaña quemada; al pie de la peña del suroeste, una herrera encadenada a su fragua, con un cofre en lo alto de la peña; un tocón con monedas y huellas descalzas a la entrada del paso del este, y una arquera herida sobre la roca redonda del sudeste.

**Escena inicial:** `llegada` · **Escenas:** 18 · **Combates:** 4 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|
| `cristal-hecho` | `cristal-resuelto`, `cristal-fallado` | — |
| `vision` | `cristal-resuelto` | El cristal les mostró la nave de hueso |
| `cofre-abierto` | `cofre` | Desenterraron el cofre de la pala (nivel 3) |
| `paso-libre` | `este` | El paso del este está libre |
| `maldito` | `espada-tomada` | Un héroe lleva la espada maldita: −2 de vida máxima para siempre |

## Personajes

- **El Hechicero Demoníaco** (villano): Brujo de túnica larga y máscara de calavera con pequeños cuernos, que encadenó a la dragona Velgrima y manda la Hermandad del Hueso. *Cómo interpretarlo:* No aparece: solo se le oye en el cristal, con voz hueca. *Qué sabe:* Manda sus órdenes por el cristal azul. Su nave de hueso carga al este del valle y parte mañana al anochecer.
- **Los centinelas del acantilado** (Humano y Enano Corrompidos): Vigías de la Hermandad apostados sobre el prado. *Cómo interpretarlo:* El enano se burla: «llegáis tarde». *Qué sabe:* La nave baja mañana al anochecer, al otro lado del valle.
- **El guardián del riachuelo** (Paquidermo Acorazado): Guarda el paso del agua para la Hermandad. *Cómo interpretarlo:* No habla: resopla, brama y golpea el agua. *Qué sabe:* Nada que cuente.
- **Los que cierran el paso** (Coloso Calvo y Enano Corrompido): Cierran el único camino hacia la salida. *Cómo interpretarlo:* El coloso ríe; el enano maldice. *Qué sabe:* Nada que cuente.
- **La bruja y el de los tentáculos** (Bruja Cazacráneos y Devorador de Mentes): La última guardia, apostada sobre la salida. *Cómo interpretarlo:* Ella canta entre dientes y grita; él no pronuncia palabra. *Qué sabe:* Tienen orden de que nadie cruce antes de que la nave parta.
- **Gruñón el Jabalí** (PNJ): Guerrero jabalí que la Hermandad cazó con un cajón de cebo para cargar barriles hasta la nave; sigue atado en el campamento de los centinelas. *Cómo interpretarlo:* Brama y embiste antes de pensar; muy susceptible y sentimental con su abuela. *Qué sabe:* Que el cajón del prado es una trampa, dónde escondían la paga los centinelas y que la llave del grillete de la herrera colgaba del poste.
- **Pimpo el Erudito** (PNJ): Goblin cronista que entró en el valle para apuntar cómo carga la nave de hueso y lleva dos días escondido al este de los dos pinos. *Cómo interpretarlo:* Susurra, desconfía de todos y lo apunta todo; solo se fía de quien piensa. *Qué sabe:* Que la Hermandad enterró una caja bajo las tablas de una cabaña, la quemó encima y vendrá a por ella mañana.
- **Hilda Yunquefuerte** (PNJ): Herrera enana secuestrada por la Hermandad para remachar cadenas para la nave; está presa a su yunque al pie de la peña del suroeste. *Cómo interpretarlo:* Seca, orgullosa y práctica: nada gratis, pero cumple lo que promete. *Qué sabe:* Que en lo alto de la peña izaban la caja de la paga y que una arquera venía detrás de su trineo.
- **Zafira la Arquera** (PNJ): Arquera tiefling que siguió el trineo de la herrera, tumbó al que llevaba la paga a la nave y quedó tirada en la roca del sudeste con el tobillo destrozado. *Cómo interpretarlo:* Desconfiada y cortante, aguantando el dolor; respeta a quien cumple. *Qué sabe:* Que la bolsa del que llevaba la paga quedó bajo la nieve, al pie de la roca.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada(["⚔ El valle de la escarcha"])
  paquidermo(["⚔ El guardián del riachuelo"])
  hongos_morados["Hongos morados"]
  morados_comidos["Un sabor amargo"]
  cristal["El cristal azul"]
  cristal_runas{{"🧩 Las runas del cristal"}}
  cristal_resuelto["La voz del cristal"]
  cristal_fallado["El cristal calla"]
  hongos_rojos["Hongos rojos"]
  rojos_comidos["Calor en el cuerpo"]
  pala["Una pala en la nieve"]
  cofre["El cofre enterrado"]
  este(["⚔ Los que cierran el paso"])
  cuerpo["El cuerpo envuelto"]
  cuerpo_abierto["El acero maldito"]
  espada_tomada["El precio del acero"]
  salida(["⚔ Emboscada en la salida"])
  fin((" Fuera del valle "))
  llegada -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  llegada -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  llegada -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  llegada -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  llegada -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  llegada -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  llegada -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  llegada -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  llegada -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  llegada -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  llegada -->|"Salimos del valle [si salida]"| fin
  paquidermo -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  paquidermo -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  paquidermo -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  paquidermo -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  paquidermo -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  paquidermo -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  paquidermo -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  paquidermo -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  paquidermo -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  paquidermo -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  paquidermo -->|"Salimos del valle [si salida]"| fin
  hongos_morados -->|"Los probamos"| morados_comidos
  hongos_morados -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  hongos_morados -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  hongos_morados -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  hongos_morados -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  hongos_morados -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  hongos_morados -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  hongos_morados -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  hongos_morados -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  hongos_morados -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  hongos_morados -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  hongos_morados -->|"Salimos del valle [si salida]"| fin
  morados_comidos -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  morados_comidos -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  morados_comidos -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  morados_comidos -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  morados_comidos -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  morados_comidos -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  morados_comidos -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  morados_comidos -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  morados_comidos -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  morados_comidos -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  morados_comidos -->|"Salimos del valle [si salida]"| fin
  cristal -->|"Intentamos leer las runas"| cristal_runas
  cristal -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  cristal -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  cristal -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  cristal -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  cristal -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  cristal -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  cristal -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  cristal -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  cristal -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  cristal -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  cristal -->|"Salimos del valle [si salida]"| fin
  cristal_runas -->|"Sí: el cristal se aclara"| cristal_resuelto
  cristal_runas -->|"No: el cristal se ha cerrado"| cristal_fallado
  cristal_resuelto -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  cristal_resuelto -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  cristal_resuelto -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  cristal_resuelto -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  cristal_resuelto -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  cristal_resuelto -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  cristal_resuelto -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  cristal_resuelto -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  cristal_resuelto -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  cristal_resuelto -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  cristal_resuelto -->|"Salimos del valle [si salida]"| fin
  cristal_fallado -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  cristal_fallado -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  cristal_fallado -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  cristal_fallado -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  cristal_fallado -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  cristal_fallado -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  cristal_fallado -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  cristal_fallado -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  cristal_fallado -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  cristal_fallado -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  cristal_fallado -->|"Salimos del valle [si salida]"| fin
  hongos_rojos -->|"Los probamos"| rojos_comidos
  hongos_rojos -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  hongos_rojos -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  hongos_rojos -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  hongos_rojos -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  hongos_rojos -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  hongos_rojos -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  hongos_rojos -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  hongos_rojos -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  hongos_rojos -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  hongos_rojos -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  hongos_rojos -->|"Salimos del valle [si salida]"| fin
  rojos_comidos -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  rojos_comidos -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  rojos_comidos -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  rojos_comidos -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  rojos_comidos -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  rojos_comidos -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  rojos_comidos -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  rojos_comidos -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  rojos_comidos -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  rojos_comidos -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  rojos_comidos -->|"Salimos del valle [si salida]"| fin
  pala -->|"Cavamos donde la tierra está removida"| cofre
  pala -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  pala -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  pala -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  pala -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  pala -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  pala -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  pala -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  pala -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  pala -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  pala -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  pala -->|"Salimos del valle [si salida]"| fin
  cofre -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  cofre -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  cofre -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  cofre -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  cofre -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  cofre -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  cofre -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  cofre -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  cofre -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  cofre -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  cofre -->|"Salimos del valle [si salida]"| fin
  este -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  este -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  este -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  este -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  este -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  este -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  este -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  este -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  este -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  este -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  este -->|"Salimos del valle [si salida]"| fin
  cuerpo -->|"Las abrimos"| cuerpo_abierto
  cuerpo -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  cuerpo -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  cuerpo -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  cuerpo -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  cuerpo -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  cuerpo -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  cuerpo -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  cuerpo -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  cuerpo -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  cuerpo -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  cuerpo -->|"Salimos del valle [si salida]"| fin
  cuerpo_abierto -->|"Uno de nosotros la toma"| espada_tomada
  cuerpo_abierto -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  cuerpo_abierto -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  cuerpo_abierto -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  cuerpo_abierto -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  cuerpo_abierto -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  cuerpo_abierto -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  cuerpo_abierto -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  cuerpo_abierto -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  cuerpo_abierto -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  cuerpo_abierto -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  cuerpo_abierto -->|"Salimos del valle [si salida]"| fin
  espada_tomada -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  espada_tomada -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  espada_tomada -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  espada_tomada -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  espada_tomada -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  espada_tomada -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  espada_tomada -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  espada_tomada -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  espada_tomada -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  espada_tomada -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  espada_tomada -->|"Salimos del valle [si salida]"| fin
  salida -->|"Vamos a las manchas moradas de la orilla [salvo hongos-morados]"| hongos_morados
  salida -->|"Vamos al destello azul, tras el acantila [salvo cristal]"| cristal
  salida -->|"Volvemos al cristal a probar las runas [si cristal; salvo cristal-runas]"| cristal_runas
  salida -->|"Vamos al paso estrecho del sur, donde al [salvo paquidermo]"| paquidermo
  salida -->|"Vamos a las manchas rojas junto al agua [si paquidermo; salvo hongos-rojos]"| hongos_rojos
  salida -->|"Vamos al llano del suroeste [si paquidermo; salvo pala]"| pala
  salida -->|"Volvemos a la pala y cavamos [si pala; salvo cofre]"| cofre
  salida -->|"Entramos en el paso entre los acantilado [si paquidermo; salvo este]"| este
  salida -->|"Vamos al rincón entre las peñas del sude [si paso-libre; salvo cuerpo]"| cuerpo
  salida -->|"Vamos hacia la salida [si paso-libre; salvo salida]"| salida
  salida -->|"Salimos del valle [si salida]"| fin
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
| Vamos a las manchas moradas de la orilla norte | `hongos-morados` | salvo `hongos-morados` |  |
| Vamos al destello azul, tras el acantilado curvo | `cristal` | salvo `cristal` | Enigma opcional. |
| Volvemos al cristal a probar las runas | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| Vamos al paso estrecho del sur, donde algo chapotea | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| Vamos a las manchas rojas junto al agua | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| Vamos al llano del suroeste | `pala` | si `paquidermo`; salvo `pala` |  |
| Volvemos a la pala y cavamos | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| Entramos en el paso entre los acantilados, rumbo a la salida | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| Vamos al rincón entre las peñas del sudeste | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| Vamos hacia la salida | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| Salimos del valle | `fin` | si `salida` | Fin del capítulo. |

## Escenas

### `llegada` — El valle de la escarcha

*Combate* · Lugar: Prado de la entrada, al oeste · Posición: x 9 %, y 31 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Al alba salís de la taberna, donde Tormund se queda reponiéndose, con el trozo de hielo del faro envuelto en su manta. Tras medio día de camino entráis por el oeste en el valle que marca el mapa de la Hermandad. Apenas habéis dado los primeros pasos por el prado nevado cuando cruje la nieve sobre vuestras cabezas. Del acantilado del sur saltan dos figuras: un guerrero de armadura negra, con un hacha de doble filo, y un enano de barba gris con una maza enorme. Caen en medio del grupo. No os da tiempo ni a desenvainar.

**Para el máster:** Empieza con un combate por sorpresa: no pueden reaccionar. Objetivo obligatorio: cruzar el valle de la entrada (oeste) a la salida (este); todo lo demás es opcional.

**Combate:** Humano Corrompido + Enano Corrompido. Sorpresa total: las dos bestias actúan primero. *Despliegue:* Los dos saltan desde el acantilado del sur y caen en medio del grupo, en el prado de la entrada.

**Tras el combate:**
> El guerrero de armadura negra cae en la nieve y el enano suelta su maza. Ambos llevan al cuello un broche con la calavera con cuernos: son centinelas de la Hermandad. Antes de quedarse sin aliento, el enano se ríe: «Llegáis tarde. La nave del amo viene a cargar mañana al anochecer, al otro lado del valle». Ahora sabéis que tenéis poco tiempo. El prado queda en silencio. Delante, el riachuelo se puede cruzar caminando. Al otro lado, arriba, junto a la orilla, unas manchas moradas asoman en la nieve. Más abajo, tras un acantilado curvo, destella algo azul: el cristal que marca el mapa. Hacia el sur, donde las orillas se estrechan, se oye algo grande chapoteando.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `paquidermo` — El guardián del riachuelo

*Combate* · Lugar: Paso del riachuelo, al sur del prado · Posición: x 28 %, y 44 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Seguís el riachuelo hacia el sur, hasta donde los acantilados aprietan las dos orillas. Allí, plantado con las patas en el agua azul, hay un guerrero enorme con cabeza de elefante, armadura pesada y una maza en la mano. Del cuello le cuelga el broche de la calavera con cuernos. Domina todo el paso: nadie va hacia el sur sin vérselas con él. Os ve, resopla por la trompa, golpea la corriente con la maza y avanza chapoteando.

**Combate:** Paquidermo Acorazado. Combate en el paso, entre la orilla y el agua. *Despliegue:* El Paquidermo dentro del riachuelo; los héroes llegan desde el norte.

**Tras el combate:**
> El gigante dobla las rodillas y se desploma en el riachuelo, que apenas le cubre media armadura. La corriente sigue su camino, azul y tranquila. El paso hacia el sur queda libre. Al otro lado del agua, junto a la orilla, se ven unas manchas rojas; al suroeste se extiende un llano de nieve. A un lado y otro del agua se abre la nieve del sur del valle, y hacia el este, entre dos paredes de roca, sigue el camino hacia la salida.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `hongos-morados` — Hongos morados

*Escena* · Lugar: Norte del valle, orilla este · Posición: x 48 %, y 9 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Llegáis al extremo norte del valle, a la orilla este del riachuelo, entre el agua y las rocas. Allí, asomando entre la nieve, crece un corro de hongos de un morado intenso, gordos y brillantes. Huelen dulce, como a fruta madura. Con este frío, y después de tanto caminar, casi dan ganas de probarlos.

**Para el máster:** Cada héroe que los coma pierde 2 de vida. No lo digáis antes de que decidan.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Los probamos | Probar los hongos. | `morados-comidos` | siempre | Cada héroe que coma pierde 2 de vida. |
| 2 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 3 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 4 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 5 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 6 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 7 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 8 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 9 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 10 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 11 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 12 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `morados-comidos` — Un sabor amargo

*Escena* · Lugar: Norte del valle, orilla este · Posición: x 49 %, y 12 %

Llegan desde: `hongos-morados`

**Narración** (leer en voz alta):
> El primer bocado sabe dulce. El segundo, a hierro. Un ardor os baja por la garganta, se os revuelve el estómago y las piernas os flaquean. Tardáis un buen rato en dejar de ver la nieve teñida de morado. No ha sido una buena idea.

**Para el máster:** Cada héroe que haya comido pierde 2 de vida.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cristal` — El cristal azul

*Escena* · Lugar: Centro del valle, tras el acantilado curvo · Posición: x 47 %, y 30 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Rodeáis la punta del acantilado curvo y allí está, cerca de dos pinos: el cristal azul del mapa, alto como una persona y medio hundido en la nieve. Es del mismo hielo que la cadena de la dragona, y por él el Hechicero manda sus órdenes a la Hermandad. Dentro brillan hileras de runas con números y, en su corazón, dos monedas de oro. El trozo de hielo del faro se enfría tanto que quema a través de la manta.

**Para el máster:** Enigma OPCIONAL. Quien lo resuelva gana 2 monedas. Si fallan, no pagan nada: solo se quedan sin monedas. Si se van sin intentarlo, pueden volver.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Intentamos leer las runas | Intentar leer las runas. | `cristal-runas` | siempre | El enigma (Hitori), opcional. |
| 2 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 3 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 4 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 5 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 6 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 7 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 8 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 9 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 10 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 11 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 12 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cristal-runas` — Las runas del cristal

*Enigma* · Lugar: Centro del valle, tras el acantilado curvo · Posición: x 49 %, y 32 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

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
> La última runa falsa se apaga y el cristal se vuelve claro como el agua. Dentro veis una imagen de lo que está por venir: una nave enorme hecha de hueso, con alas que crujen, que baja del cielo más allá de la salida del este, y en su proa un brujo de túnica larga y máscara de calavera, que alza un báculo de luz roja. Junto a él se tensa una cadena azul. Una voz hueca ordena: «Cargadlo todo. Mañana, al anochecer, partimos». El cristal se abre con un chasquido y dos monedas de oro caen en la mano de quien lo ha leído.

**Para el máster:** Quien resolvió el enigma gana 2 monedas.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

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
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `hongos-rojos` — Hongos rojos

*Escena* · Lugar: Sur del valle, orilla este · Posición: x 53 %, y 84 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Llegáis al extremo sur de la orilla este, al hueco que queda entre el riachuelo y las rocas. Junto a una piedra con matas, la nieve está salpicada de hongos rojos, redondos y firmes. Desprenden un calorcillo extraño: alrededor de cada uno la escarcha se ha derretido.

**Para el máster:** Cada héroe que los coma recupera 2 de vida. No lo digáis antes de que decidan.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Los probamos | Probar los hongos. | `rojos-comidos` | siempre | Cada héroe que coma recupera 2 de vida. |
| 2 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 3 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 4 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 5 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 6 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 7 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 8 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 9 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 10 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 11 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 12 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `rojos-comidos` — Calor en el cuerpo

*Escena* · Lugar: Sur del valle, orilla este · Posición: x 53 %, y 88 %

Llegan desde: `hongos-rojos`

**Narración** (leer en voz alta):
> Saben a pan recién hecho y a pimienta. Un calor agradable os llega hasta la punta de los dedos, las heridas dejan de escocer y el cansancio del viaje se aligera. Ojalá hubiera más.

**Para el máster:** Cada héroe que haya comido recupera 2 de vida (sin pasar de su máximo).

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `pala` — Una pala en la nieve

*Escena* · Lugar: Llano del suroeste · Posición: x 17 %, y 88 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Llegáis al llano del suroeste, una extensión de nieve al pie de los acantilados, al oeste del riachuelo. No hay huellas ni ruido. Solo una cosa rompe el blanco: una pala tirada, con el mango medio enterrado. Cerca de ella la nieve forma un bulto suave, como si alguien hubiera removido la tierra y tuviera prisa por marcharse.

**Para el máster:** Si se van sin cavar, pueden volver.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Cavamos donde la tierra está removida | Cavar donde la tierra está removida. | `cofre` | siempre | Hay un cofre enterrado de nivel III. |
| 2 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 3 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 4 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 5 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 6 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 7 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 8 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 9 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 10 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 11 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 12 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre` — El cofre enterrado

*Escena* · Lugar: Llano del suroeste · Posición: x 13 %, y 93 % · Pone marcas: `cofre-abierto`

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Junto al bulto de nieve, cogéis la pala y claváis la hoja en la tierra helada. Os turnáis, sudando a pesar del frío, hasta que el metal golpea madera. Apartáis la nieve y el barro con las manos y sacáis un cofre gris, grande y pesado, con los herrajes oxidados. Alguien lo escondió bien. La tapa cede con un crujido.

**Para el máster:** Cofre oculto, uno de los 4 del mapa: abridlo ahora en la pestaña Cofres (nivel 3, «Gris grande»).

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `este` — Los que cierran el paso

*Combate* · Lugar: Paso entre los acantilados del este · Posición: x 61 %, y 63 % · Pone marcas: `paso-libre`

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Tomáis el camino del este, que se mete entre las paredes de roca. Es la única forma de llegar a la salida. No estáis solos: un hombre calvo de más de dos metros, sin camisa a pesar del frío, os espera con una maza en la mano. A su lado, otro enano de barba gris sostiene un escudo redondo. Los dos llevan el broche de la calavera con cuernos. El coloso suelta una carcajada y carga contra vosotros.

**Combate:** Coloso Calvo + Enano Corrompido. No hay forma de rodearlos: para salir del valle hay que vencerlos. *Despliegue:* Los dos enemigos en mitad del paso; los héroes llegan desde el oeste.

**Tras el combate:**
> El coloso cae como un árbol talado y el enano rueda por la nieve. El paso entre los acantilados queda libre. La salida del valle está hacia el este, al pie de otra pared de roca. Antes de llegar, hacia el sudeste, el terreno se mete entre las peñas hasta un rincón apartado.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cuerpo` — El cuerpo envuelto

*Escena* · Lugar: Rincón del sudeste · Posición: x 88 %, y 91 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Bajáis hacia el sudeste, entre las peñas, hasta un rincón donde el viento no llega. En el suelo hay un cuerpo envuelto de pies a cabeza en sábanas, atado con cuerdas. Sobre la tela, alguien ha escrito con letras oscuras: «Mi acero está maldito. Quien lo empuñe me entregará parte de su vida, y no la recuperará jamás». Bajo las sábanas se marca algo largo y recto.

**Para el máster:** Dentro hay una espada corta. Quien la tome pierde 2 de vida máxima para el resto del juego.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Las abrimos | Abrir las sábanas. | `cuerpo-abierto` | siempre |  |
| 2 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 3 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 4 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 5 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 6 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 7 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 8 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 9 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 10 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 11 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 12 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cuerpo-abierto` — El acero maldito

*Escena* · Lugar: Rincón del sudeste · Posición: x 87 %, y 94 %

Llegan desde: `cuerpo`

**Narración** (leer en voz alta):
> Cortáis las cuerdas y apartáis la tela. Debajo yace alguien consumido por el frío, que aprieta contra el pecho una espada corta. La hoja está limpia y afilada, sin una mancha de óxido, y despide un vaho helado. Las letras de la sábana parecen ahora más oscuras. La espada es vuestra si alguien se atreve.

**Para el máster:** Si alguien la toma: gana una espada corta y pierde 2 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Uno de nosotros la toma | Tomar la espada. | `espada-tomada` | siempre | Espada corta para quien la tome; −2 de vida máxima permanente. |
| 2 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 3 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 4 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 5 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 6 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 7 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 8 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 9 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 10 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 11 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 12 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `espada-tomada` — El precio del acero

*Escena* · Lugar: Rincón del sudeste · Posición: x 85 %, y 92 % · Pone marcas: `maldito`

Llegan desde: `cuerpo-abierto`

**Narración** (leer en voz alta):
> En cuanto la mano se cierra sobre la empuñadura, el frío sube por el brazo hasta el pecho y se queda allí. Quien la sostiene palidece y le falta el aire un instante. La espada es ligera, perfecta. Pero algo de vuestro compañero se ha quedado en este rincón, y no va a volver.

**Para el máster:** Quien la tomó: añade una espada corta y resta 2 a su vida máxima para el resto del juego.

**Pregunta:** ¿Hacia dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `salida` — Emboscada en la salida

*Combate* · Lugar: A las puertas de la salida · Posición: x 89 %, y 62 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Os encamináis hacia el final del valle. La salida está a la vista, un camino de nieve al pie de un acantilado que se alza al norte. Casi lo habéis conseguido. Entonces el trozo de hielo del faro tiembla en su manta y desde lo alto de la roca llega un canto entre dientes. Dos sombras se dejan caer: un ser de piel violeta con cabeza de pulpo y una mujer de melena negra que alza una calavera. Aterrizan delante de vosotros y os cortan el camino.

**Combate:** Devorador de Mentes + Bruja Cazacráneos. Emboscada: las dos bestias actúan primero. *Despliegue:* Los dos saltan desde el acantilado del norte y caen sobre el camino, entre los héroes y la salida.

**Tras el combate:**
> La bruja calla para siempre y el ser de los tentáculos se desploma a su lado. De su armadura cae una tablilla con la calavera con cuernos grabada y una sola orden: «Que nadie cruce el valle antes de que la nave parta, mañana al anochecer». Nadie más os corta la salida del valle.

**Para el máster (tras el combate):** Si queda algo sin mirar, pueden volver antes de salir.

**Pregunta:** ¿A dónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a las manchas moradas de la orilla norte | Ir a las manchas moradas de la orilla norte. | `hongos-morados` | salvo `hongos-morados` |  |
| 2 ᶜ | Vamos al destello azul, tras el acantilado curvo | Ir al destello azul, tras el acantilado curvo. | `cristal` | salvo `cristal` | Enigma opcional. |
| 3 ᶜ | Volvemos al cristal a probar las runas | Volver al cristal a probar las runas. | `cristal-runas` | si `cristal`; salvo `cristal-runas` |  |
| 4 ᶜ | Vamos al paso estrecho del sur, donde algo chapotea | Ir al paso estrecho del sur, donde algo chapotea. | `paquidermo` | salvo `paquidermo` | Combate: el guardián cierra el paso al sur. |
| 5 ᶜ | Vamos a las manchas rojas junto al agua | Ir a las manchas rojas junto al agua. | `hongos-rojos` | si `paquidermo`; salvo `hongos-rojos` |  |
| 6 ᶜ | Vamos al llano del suroeste | Ir al llano del suroeste. | `pala` | si `paquidermo`; salvo `pala` |  |
| 7 ᶜ | Volvemos a la pala y cavamos | Volver a la pala y cavar. | `cofre` | si `pala`; salvo `cofre` | Cofre enterrado de nivel III. |
| 8 ᶜ | Entramos en el paso entre los acantilados, rumbo a la salida | Entrar en el paso entre los acantilados, rumbo a la salida. | `este` | si `paquidermo`; salvo `este` | Combate obligatorio para llegar a la salida. |
| 9 ᶜ | Vamos al rincón entre las peñas del sudeste | Ir al rincón entre las peñas del sudeste. | `cuerpo` | si `paso-libre`; salvo `cuerpo` |  |
| 10 ᶜ | Vamos hacia la salida | Ir hacia la salida. | `salida` | si `paso-libre`; salvo `salida` | Último combate. |
| 11 ᶜ | Salimos del valle | Salir del valle. | `fin` | si `salida` | Fin del capítulo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `fin` — Fuera del valle

*Fin* · Lugar: Salida del este · Posición: x 96 %, y 61 %

Llegan desde: `cofre`, `cristal-fallado`, `cristal-resuelto`, `cristal`, `cuerpo-abierto`, `cuerpo`, `espada-tomada`, `este`, `hongos-morados`, `hongos-rojos`, `llegada`, `morados-comidos`, `pala`, `paquidermo`, `rojos-comidos`, `salida`

**Narración** (leer en voz alta):
> Cruzáis la salida del valle. Un poco más allá, desde lo alto del camino, veis un llano donde la Hermandad amontona barriles para la nave de hueso. Todavía no ha bajado. Volvéis a la taberna con el frío metido en los huesos, coméis, descansáis y se lo contáis todo a Tormund. Mañana, antes del anochecer, regresaréis, os meteréis en unos barriles vacíos y dejaréis que ellos mismos os suban a bordo.

**Fin del capítulo** (la carta añade la vuelta a la taberna: monedas de eventos, cofres, compras).

## Cofres del mapa

| id | Nivel | Se ve | Dónde |
|---|---|---|---|
| `pala` | 3 | oculto | Cofre enterrado junto a la pala del llano del suroeste: hay que cavar |
| `pena` | 3 | a la vista | Cofre de la paga en lo alto de la peña del suroeste: se llevaron la escala |
| `cabana` | 4 | oculto | Caja de la Hermandad bajo la cabaña quemada, al este de los pinos: el goblin la vio enterrar |
| `roca` | 4 | a la vista | Cofre de la paga junto a la arquera herida, en la roca redonda del sudeste |

## Eventos opcionales

Cuelgan de las escenas que indican como una opción más y al acabar devuelven al grupo a esa escena.

### 🪤 `arcon` — El cajón del cebo

Aparece en: `llegada`, `hongos-morados`, `morados-comidos` · Condición: siempre · Opción: «Vamos a ver el cajón de la calavera, al norte del prado» · Posición: x 21 %, y 21 % · Empieza en `arcon`

**Gancho (se lee antes de la opción):** En el norte del prado, bajo la pared de roca, asoma de la nieve un cajón con la calavera con cuernos. La tapa está entornada y dentro brilla algo amarillo.

#### `arcon.arcon` — El cajón del cebo
> Os acercáis al cajón. Es de los que la Hermandad manda cargar hacia la nave, pero este lo han dejado bien a la vista de quien vigile desde el acantilado del sur. Por la rendija asoma un brillo de oro y huele a pan. Desde aquí, un surco ancho se aleja por la nieve, como si hubieran arrastrado algo muy pesado.

**Para el máster:** Es el cebo de los centinelas para cazar porteadores. No es un cofre del mapa y no da monedas. No lo digáis. Si ya hablaron con el jabalí, sale la forma segura de abrirlo.

**Pregunta:** ¿Qué hacéis con el cajón?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hacemos caso al jabalí y lo abrimos por detrás, sin tocar el frente | `desarmado` | si `sabe-cebo` |  |
| Levantamos la tapa de golpe | `golpe` | siempre |  |
| Uno de nosotros lo examina bien antes de abrirlo | `examen` | siempre | Tirada d20 de quien lo examine. |
| Lo dejamos donde está y nos apartamos | `fuera` | siempre |  |

#### `arcon.examen` — Con mucho tiento
> Uno se arrodilla en la nieve y acerca la cara a la rendija sin rozar la madera. Pasa un dedo por las juntas, sopla la escarcha de las bisagras y mira por debajo, mientras los demás contienen la respiración a unos pasos.

**Para el máster:** Tirada d20: 11 o más descubre el resorte; 10 o menos lo dispara.

**Pregunta:** ¿Cuánto saca quien lo examina?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `desarmado` | siempre |  |
| Sacamos 10 o menos | `golpe` | siempre |  |

#### `arcon.desarmado` — El resorte
> Ahí está: un hilo fino que va de la tapa a un resorte cargado de agujas de hielo. Lo cortáis con cuidado y abrís. El oro eran piedras pintadas de amarillo. Lo único de verdad es un pan envuelto en un trapo, olvidado por quien montó la trampa. Menos da una piedra.

**Para el máster:** Ganan 1 comida (Panes, cura 2). Ninguna moneda.

↩ **Vuelve** a la escena de la que salieron.

#### `arcon.golpe` — ¡Chas!
> Salta un resorte y una rociada de agujas de hielo sale disparada de la tapa. Quien la tenía más cerca grita y cae sentado en la nieve. Cuando os asomáis, el oro resulta ser un puñado de piedras pintadas de amarillo. Desde alguna parte, el viento parece reírse de vosotros.

**Para el máster:** Quien abrió o examinó el arcón pierde 3 de vida. No hay nada que ganar.

↩ **Vuelve** a la escena de la que salieron.

#### `arcon.fuera` — Mejor no
> Os miráis, miráis el cajón y decidís que la Hermandad no regala oro. Retrocedéis sin perderlo de vista y lo dejáis entornado bajo la pared de roca. Si es un descuido, que lo disfrute otro; si no lo es, seguirá ahí cuando queráis comprobarlo.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🛢️ `campamento` — El porteador amarrado

Aparece en: `llegada`, `paquidermo`, `pala`, `cofre` · Condición: siempre · Opción: «Trepamos al campamento de los centinelas, de donde llegan los bramidos» · Posición: x 13 %, y 52 % · Empieza en `barriles`

**Gancho (se lee antes de la opción):** En lo alto del acantilado desde el que saltaron los centinelas, alguien brama con voz ronca y da tirones contra algo de madera, sin descanso.

#### `campamento.barriles` — El porteador amarrado (PNJ: grunon-el-jabali)
> Trepáis hacia los bramidos. Arriba acampaban los centinelas: nieve aplastada en un gran cuadrado, un fuego apagado y barriles con la calavera con cuernos. Atado a un poste, un jabalí enorme con armadura de cuero tira de las cuerdas y echa vapor por el hocico. Lleva ahí desde ayer, sin comer, y tiene toda la pinta de embestir al primero que se le ponga delante.

**Para el máster:** La Hermandad cazó a Gruñón para cargar barriles hasta la nave. Si lo sueltan, descubre la paga escondida, entrega la llave del grillete de la herrera y avisa del cajón del prado. Si alguien en la mesa dice «cerdo», embiste a quien lo diga: 4 de daño que la armadura no reduce.

**Pregunta:** ¿Cómo os acercáis a él?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le cortamos las cuerdas sin más | `embiste` | siempre |  |
| Antes de soltarlo, lo saludamos a su manera, gruñendo | `grunido` | siempre | Un jugador tiene que gruñir de verdad. |
| Le damos de comer para que se calme y luego lo soltamos | `comida` | siempre | Gastan 1 comida. |
| Lo dejamos atado y nos ponemos a vaciar los barriles | `saqueo` | siempre |  |
| Bajamos y lo dejamos ahí de momento | `bajar` | siempre |  |

#### `campamento.grunido` — Conversación de jabalíes (PNJ: grunon-el-jabali)
> Un valiente se planta delante del jabalí, hincha el pecho y suelta el mejor gruñido que sabe hacer. El guerrero ladea la cabeza, pensativo. En lo alto del acantilado solo se oye el viento, y los demás ya buscan por dónde salir corriendo.

**Para el máster:** Un jugador gruñe en la mesa y el máster decide si convence. No hay tirada.

**Pregunta:** ¿Le ha convencido el gruñido?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sí: el jabalí se emociona | `suelto` | siempre |  |
| No: el jabalí se ofende | `ofendido` | siempre |  |

#### `campamento.suelto` — Como de la familia
> El jabalí se seca una lágrima: dice que gruñes igual que su abuela. Cortáis las cuerdas y, en vez de embestir, os estruja en un abrazo que hace crujir todas las costillas. Después se frota las muñecas, mira los barriles de la Hermandad y se pone muy serio.

**Sigue →** `libre`

#### `campamento.ofendido` — Un insulto gravísimo
> Eso, al parecer, ha sido un insulto gravísimo. El jabalí tira de las cuerdas hasta hacer crujir el poste y jura por su abuela que, en cuanto se suelte, os va a enseñar a gruñir como es debido. De momento sigue atado, y las tripas le suenan más fuerte que las amenazas.

**Pregunta:** ¿Y ahora?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le damos de comer para que se calme y luego lo soltamos | `comida` | siempre | Gastan 1 comida. |
| Le cortamos las cuerdas sin más | `embiste` | siempre |  |
| Bajamos y lo dejamos ahí de momento | `bajar` | siempre |  |

#### `campamento.embiste` — ¡Groaaar!
> En cuanto cae la última cuerda, el jabalí embiste sin mirar a quién: lleva un día entero soñando con hacerlo. Quien sostenía el cuchillo sale rodando por la nieve. Luego se frena, parpadea, ve que no lleváis el broche de la calavera y se disculpa a su manera, gruñendo muy bajito.

**Para el máster:** Quien cortó las cuerdas pierde 3 de vida.

**Sigue →** `libre`

#### `campamento.comida` — Con la barriga contenta
> El jabalí devora de un bocado lo que le ofrecéis, cierra los ojos y suspira. Con algo en la barriga, se fija en que no lleváis el broche de la calavera. Deja que le cortéis las cuerdas sin moverse, se frota las muñecas y os mira casi con cariño.

**Para el máster:** Gastan 1 comida (solo pueden elegirlo si tienen una).

**Sigue →** `libre`

#### `campamento.libre` — La paga y la llave (+4 monedas; PNJ: grunon-el-jabali; marca `llave-grillete`, `sabe-cebo`)
> «Me cazaron con un cajón en el prado: ni lo toquéis por delante», resopla. Luego vuelca un barril de pescado y saca del fondo la paga de los centinelas: «Os la habéis ganado». Descuelga del poste una llave de hierro. «Es del grillete de la herrera que trajeron conmigo». Recoge su maza y baja hacia la costa.

**Para el máster:** Ganan 4 monedas (al que menos tiene) y la llave del grillete de Hilda.

↩ **Vuelve** a la escena de la que salieron.

#### `campamento.saqueo` — El poste no aguanta (+2 monedas)
> Mientras el jabalí brama, volcáis barriles: pescado, cuerdas y, en el fondo de uno, unas monedas sueltas. Tan ocupados estáis que no oís crujir el poste. El jabalí lo arranca de cuajo, embiste con poste y todo y se marcha dando tumbos, gritando que no sois mejores que la Hermandad.

**Para el máster:** Ganan 2 monedas (al que menos tiene). Uno de los que registraban pierde 3 de vida. No hay llave ni aviso.

↩ **Vuelve** a la escena de la que salieron.

#### `campamento.bajar` — Que espere
> Nadie quiere estar delante cuando se suelte. Bajáis por las rocas tan despacio como habéis subido, mientras el jabalí brama que le debéis, como mínimo, un cuchillo. El poste cruje, pero aguanta. Por ahora no va a ir a ninguna parte.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🧠 `goblin` — El acertijo del goblin

Aparece en: `llegada`, `hongos-morados`, `morados-comidos`, `cristal`, `cristal-resuelto`, `cristal-fallado` · Condición: siempre · Opción: «Vamos al este de los dos pinos, donde alguien se esconde» · Posición: x 68 %, y 33 % · Empieza en `goblin`

**Gancho (se lee antes de la opción):** Al este de los dos pinos, entre las paredes de roca, alguien tose bajito y se manda callar a sí mismo en un susurro.

- Desde `llegada`: Al otro lado del riachuelo, más allá de unos pinos, sube un hilillo de humo que alguien apaga a toda prisa.
#### `goblin.goblin` — El goblin escondido (PNJ: pimpo-el-erudito)
> Pasados los dos pinos, entre dos paredes de roca, un goblin de anteojos tirita sentado en una mochila más alta que él. Vino a apuntar cómo carga la nave de hueso y lleva dos días sin atreverse a salir. «A los brutos de la Hermandad no se les ocurre pensar», susurra. «Resolved mi duda, me fiaré y os pagaré por decirme por dónde se sale».

**Para el máster:** Pimpo, cronista escondido. Si aciertan, se fía, paga 3 monedas por saber que el camino del oeste está despejado y cuenta lo que vio enterrar. Si fallan, solo habla si le dejan 1 moneda en prenda. No digáis lo que vio.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Aceptamos la prueba y escuchamos su duda | `duda` | siempre | Acertar: +3 monedas. |
| Lo dejamos en su escondite y nos vamos | `luego` | siempre |  |

#### `goblin.duda` — La duda de Pimpo
> El goblin lame la punta de la pluma y lee despacio de su libro: «Cuantas más dais, más dejáis atrás. Os siguen a todas partes por la nieve y nunca os alcanzan. ¿Qué son?». Luego se cruza de brazos y empieza a contar copos en voz baja.

**Para el máster:** Respuesta: las huellas (valen pisadas o pasos). El grupo solo puede contestar una vez.

**Pregunta:** ¿Habéis dado con la respuesta?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sí, hemos acertado | `acierto` | siempre |  |
| No, hemos fallado | `fallo` | siempre |  |

#### `goblin.acierto` — ¡Las huellas! (+3 monedas; PNJ: pimpo-el-erudito)
> El goblin respira por primera vez en dos días. Le explicáis por dónde habéis entrado y os cuenta tres monedas en la mano. «Y hablando de huellas: las de la Hermandad iban hasta ese gran cuadrado de nieve, al este. Los vi meter una caja bajo las tablas de una cabaña y quemarla encima. Mañana vienen a recogerla».

**Para el máster:** Ganan 3 monedas (al que menos tiene).

**Sigue →** `trampilla`

#### `goblin.fallo` — Desconfianza (PNJ: pimpo-el-erudito)
> «No, no, no», se encoge el goblin, y aprieta el libro contra el pecho. «Eso contestaría un bruto». Os estudia un buen rato por encima de los anteojos. «Si queréis que me fíe, dejadme una moneda en prenda de que no venís a hacerme daño, y os cuento lo que vi enterrar».

**Para el máster:** Sin la prenda no cuenta nada.

**Pregunta:** ¿Le dejáis la prenda?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le dejamos una moneda en prenda para que se fíe | `compra` | siempre | −1 moneda. |
| Ni una moneda: que se quede con su secreto | `adios` | siempre |  |

#### `goblin.compra` — En voz muy baja (-1 monedas; PNJ: pimpo-el-erudito)
> El goblin muerde la moneda, la guarda en el bolsillo número doce y por fin baja la voz. «Unos pasos más al este, donde la nieve dibuja un gran cuadrado, los vi meter una caja bajo las tablas de una cabaña y quemarla encima. Mañana vienen a por ella».

**Para el máster:** Pierden 1 moneda.

**Sigue →** `trampilla`

#### `goblin.trampilla` — La trampilla helada
> Apartáis la nieve en el centro del cuadrado y aparecen tablas quemadas y una argolla de hierro. Es una trampilla, pegada al suelo por una costra de hielo. La madera de alrededor cruje cada vez que la pisáis, y debajo suena a hueco.

**Para el máster:** Hay un cofre en la bodega. Con una bebida con alcohol se derrite el hielo sin riesgo; a tirones, 11 o más en el d20.

**Pregunta:** ¿Cómo abrís la trampilla?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno tira de la argolla con todas sus fuerzas | `tiron` | siempre | Tirada d20 de quien tire. |
| Vertemos una bebida con alcohol en las juntas para soltar el hielo | `bebida` | siempre | Gastan 1 bebida con alcohol. |
| La dejamos cerrada y nos marchamos | `cerrada` | siempre |  |

#### `goblin.tiron` — A tirones
> Quien tira planta los pies a los lados de la argolla, se frota las manos y tira hacia arriba hasta ponerse rojo. El hielo cruje, la madera también, y no está nada claro cuál de las dos cosas va a ceder primero.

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

### ⛓️ `herrera` — La herrera encadenada

Aparece en: `paquidermo`, `hongos-rojos`, `rojos-comidos`, `pala`, `cofre`, `este` · Condición: siempre · Opción: «Vamos hacia el martilleo, al pie de la peña del suroeste» · Posición: x 26 %, y 72 % · Empieza en `fragua`

**Gancho (se lee antes de la opción):** Al pie de la peña del suroeste suena un martilleo lento y cansado. En lo alto de la roca, bien a la vista, asoma un cofre.

#### `herrera.fragua` — La herrera encadenada (PNJ: hilda-yunquefuerte)
> Seguís el martilleo hasta el paso estrecho entre el acantilado y la peña. Junto a un trineo humea una fragua, y una enana de delantal de cuero remacha eslabones enormes, para sujetar algo muy grande. Tiene el tobillo preso al yunque con un grillete. «La Hermandad me quiere remachando hasta que baje su nave», dice sin dejar de golpear. «Soltadme y os pago».

**Para el máster:** La Hermandad se llevó a Hilda para forjar cadenas para la nave; el guardián del riachuelo la vigilaba. Con la llave del campamento se abre sin riesgo. Libre, paga 3 monedas que ha escondido bajo el yunque.

**Pregunta:** ¿Cómo la ayudáis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Probamos la llave de hierro que nos dio el jabalí | `llave` | si `llave-grillete` |  |
| Rompemos el grillete a golpes con su propio martillo | `golpes` | siempre | Tirada d20: 11 o más. |
| La dejamos de momento y buscamos cómo soltarla | `luego` | siempre |  |

#### `herrera.llave` — Clac
> La llave entra a la primera y el grillete cae sobre la nieve con un golpe sordo. La enana se queda mirando su tobillo, como si no acabara de creérselo, y luego os mira a vosotros. Se pone en pie despacio, se frota la pierna y escupe sobre el yunque.

**Sigue →** `libre`

#### `herrera.golpes` — Pulso firme
> Quien se atreve levanta el martillo, que pesa como un saco de piedras. La enana estira la cadena sobre el yunque, señala el pasador con un dedo negro de hollín y aparta la cara. Como falle, el golpe no se lo va a llevar solo el hierro.

**Para el máster:** Tirada d20: 11 o más rompe el pasador.

**Pregunta:** ¿Cuánto saca quien golpea?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `roto` | siempre |  |
| Sacamos 10 o menos | `esquirlas` | siempre |  |

#### `herrera.roto` — El pasador salta
> El pasador salta limpio y el grillete se abre. La enana mueve el tobillo, comprueba que sigue entero y suelta un suspiro muy largo. Os mira con algo parecido al respeto, que en ella debe de ser poquísima cosa, y se pone en pie despacio.

**Sigue →** `libre`

#### `herrera.esquirlas` — Lluvia de esquirlas
> El martillo resbala, rebota en el yunque y escupe esquirlas al rojo. A quien golpeaba se le queda la mano dormida hasta el codo. «¡Más abajo, calamidad!», protesta la enana, que ya está colocando otra vez la cadena sin pedir permiso a nadie.

**Para el máster:** Quien golpeaba pierde 1 de vida.

**Pregunta:** ¿Insistís?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Seguimos golpeando, aunque salten esquirlas | `insistir` | siempre | Se rompe seguro, pero duele. |
| La dejamos de momento y buscamos cómo soltarla | `luego` | siempre |  |

#### `herrera.insistir` — A la quinta
> Segundo golpe, tercero, cuarto. Las esquirlas vuelan por todas partes y alguien acaba con los brazos llenos de quemaduras, pero al quinto el pasador revienta y el grillete se abre. La enana examina el destrozo y asiente. «Feo, pero vale».

**Para el máster:** Quien golpeaba pierde 2 de vida más.

**Sigue →** `libre`

#### `herrera.libre` — Lo prometido (+3 monedas; PNJ: hilda-yunquefuerte; marca `hilda-libre`)
> La enana ladea el yunque y saca de debajo un trapo anudado con monedas. «Lo he ido sisando. Os lo habéis ganado». Luego señala lo alto de la peña. «Ahí izaban la paga, para que no la tocáramos, y se llevaron la escala. Y una arquera venía detrás de mi trineo: ojalá sepa que sigo viva».

**Para el máster:** Ganan 3 monedas (al que menos tiene).

**Sigue →** `subida`

#### `herrera.subida` — Cómo llegar arriba
> «Para subir ahí necesitáis un garfio», dice la enana, y le tiemblan las manos. «Puedo forjarlo, pero llevo dos días sin comer. O alguien me aguanta el fuelle como es debido, o me dais algo que llevarme a la boca. O trepad a pulso, que por romperse la cabeza no cobro».

**Para el máster:** Fuelle: d20, 11 o más. A pulso: d20, 13 o más. Con 1 comida o 1 bebida, forja ella sola.

**Pregunta:** ¿Cómo subís a por el cofre?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno de nosotros le aguanta el fuelle | `fuelle` | siempre | Tirada d20: 11 o más. |
| Le damos algo de comer o de beber para que recupere fuerzas | `trueque` | siempre | Gastan 1 comida o 1 bebida. |
| Uno trepa a pulso por la pared de hielo | `pulso` | siempre | Tirada d20: 13 o más. |
| Renunciamos al cofre y nos vamos | `renuncia` | siempre |  |

#### `herrera.fuelle` — Al fuelle
> El elegido se agarra al fuelle y empieza a bombear. La fragua ruge, la cara le arde y la nieve se derrite a su alrededor. La enana marca el ritmo a martillazos sobre el yunque y no admite ni una sola queja.

**Para el máster:** Tirada d20: 11 o más aguanta.

**Pregunta:** ¿Cuánto saca quien aguanta el fuelle?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `forjado` | siempre |  |
| Sacamos 10 o menos | `chispas` | siempre |  |

#### `herrera.forjado` — Un garfio como es debido (abre el cofre `pena`)
> El hierro sale al rojo, la enana lo dobla en cuatro golpes y lo apaga en la nieve. Al segundo lanzamiento el garfio muerde la raíz de lo alto. Subís por la cuerda, soltáis el cofre gris y lo bajáis con cuidado hasta el suelo.

**Para el máster:** Cofre a la vista: abridlo ahora en la pestaña Cofres (nivel 3, «Gris grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `herrera.chispas` — Lluvia de chispas
> A media tarea se le doblan los brazos, el fuelle tose y la fragua escupe una nube de chispas. Alguien huele a cejas quemadas. La enana rescata el hierro a medio hacer y os mira muy despacio. «El fuelle, no. ¿Qué más sabéis hacer?».

**Para el máster:** Quien aguantaba el fuelle pierde 1 de vida.

**Pregunta:** ¿Y ahora?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le damos algo de comer o de beber para que recupere fuerzas | `trueque` | siempre | Gastan 1 comida o 1 bebida. |
| Uno trepa a pulso por la pared de hielo | `pulso` | siempre | Tirada d20: 13 o más. |
| Renunciamos al cofre y nos vamos | `renuncia` | siempre |  |

#### `herrera.trueque` — Con fuerzas (abre el cofre `pena`)
> La enana devora lo que le dais, recupera el color y se planta ante el yunque. En cuatro golpes tiene un garfio. Al segundo lanzamiento muerde la raíz de lo alto. Subís por la cuerda, soltáis el cofre gris y lo bajáis con cuidado hasta el suelo.

**Para el máster:** Gastan 1 comida o 1 bebida. Cofre a la vista: abridlo ahora en la pestaña Cofres (nivel 3, «Gris grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `herrera.pulso` — A pulso
> El más atrevido escupe en las manos, busca una grieta y empieza a subir pegado al hielo. Desde abajo, la enana comenta en voz alta, a quien quiera oírla, que no llega ni a la mitad de toda la pared.

**Para el máster:** Tirada d20: 13 o más llega arriba.

**Pregunta:** ¿Cuánto saca quien trepa?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 13 o más | `arriba` | siempre |  |
| Sacamos 12 o menos | `caida` | siempre |  |

#### `herrera.arriba` — Hasta arriba (abre el cofre `pena`)
> Un dedo, otro dedo, una rodilla. Cuando asoma entre las matas, la enana deja caer el martillo del susto. El trepador suelta el cofre gris de la raíz, lo baja atado a su cinturón y desciende presumiendo como si lo hiciera todos los días.

**Para el máster:** Cofre a la vista: abridlo ahora en la pestaña Cofres (nivel 3, «Gris grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `herrera.caida` — Hasta abajo
> A media pared el hielo se parte y el trepador baja mucho más deprisa de lo que subió. La nieve no es tan blanda como parece. La enana se asoma, comprueba que respira y le pregunta si ahora querrá un garfio, como la gente con cabeza.

**Para el máster:** Quien trepaba pierde 3 de vida.

**Pregunta:** ¿Os rendís?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le damos algo de comer o de beber para que recupere fuerzas | `trueque` | siempre | Gastan 1 comida o 1 bebida. |
| Renunciamos al cofre y nos vamos | `renuncia` | siempre |  |

#### `herrera.renuncia` — Ahí se queda
> Miráis por última vez el cofre de lo alto y le dais la espalda. La enana se echa el martillo al hombro, apaga la fragua a patadas de nieve y echa a andar hacia la costa sin mirar atrás: de la Hermandad no quiere ni el recuerdo.

**Para el máster:** No hay cofre.

↩ **Vuelve** a la escena de la que salieron.

#### `herrera.luego` — El martillo sigue
> «Aquí estaré, qué remedio», dice la enana, y vuelve a golpear el eslabón para que nadie venga a ver por qué ha parado. El cofre continúa allá arriba, bien a la vista. El martilleo os acompaña un buen rato mientras os alejáis.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 💀 `tocon` — El oro del porteador

Aparece en: `paquidermo`, `hongos-rojos`, `rojos-comidos`, `este` · Condición: siempre · Opción: «Vamos al tocón de la entrada del paso, donde empiezan las huellas descalzas» · Posición: x 54 %, y 67 % · Empieza en `tocon`

**Gancho (se lee antes de la opción):** A la entrada del paso del este, un tocón sostiene algo que brilla, y unas huellas de pies descalzos se alejan de él hacia el agua.

#### `tocon.tocon` — El oro del tocón
> Os acercáis al tocón. Encima hay una pila de monedas de oro muy ordenada, sin un solo copo, todas con la calavera con cuernos. Las huellas descalzas nacen aquí: algún porteador dejó su paga y echó a correr. Antes arañó en la madera, con trazos torcidos: «El oro del amo recuerda la mano que lo toca».

**Para el máster:** Las monedas están malditas al tacto de la mano desnuda. El agua corriente las limpia. El hielo del faro las destruye. No lo digáis.

**Pregunta:** ¿Qué hacéis con las monedas?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Las cogemos a puñados y las guardamos | `punado` | siempre |  |
| Las echamos a un casco con la punta de un arma y las lavamos en el riachuelo | `lavado` | siempre | Tirada d20 de quien las lave. |
| Les acercamos el trozo de hielo del faro | `escarcha` | siempre |  |
| No tocamos nada y nos apartamos | `luego` | siempre |  |

#### `tocon.punado` — La mano marcada (+3 monedas; marca `monedas-malditas`)
> El oro pesa y tintinea de maravilla. Pero en la palma de quien lo ha cogido queda dibujada, en negro, una calavera con cuernos que no se borra ni frotando con nieve. Siente que le tiran de algo por dentro, muy despacio, y que ese algo ya no es suyo.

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
> En cuanto el trozo de hielo sale de la manta, las monedas empiezan a chillar como una tetera. Una tras otra revientan en un polvo negro y una ráfaga de escarcha os golpea la cara. En el tocón no queda nada que valga la pena recoger.

**Para el máster:** Cada héroe pierde 1 de vida. No hay monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `tocon.luego` — Mejor no tocar
> Dejáis el oro donde está, tan limpio y tan bien ordenado, y os apartáis muy despacio del tocón. A cada paso cuesta más no volver la cabeza para mirar cómo brilla, tan quieto y tan ordenado, sobre la madera vieja.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🏹 `arquera` — La arquera herida

Aparece en: `este`, `salida`, `cuerpo`, `cuerpo-abierto`, `espada-tomada` · Condición: siempre · Opción: «Nos acercamos a la roca redonda del sudeste, donde asoma el arco» · Posición: x 79 %, y 72 % · Empieza en `arquera`

**Gancho (se lee antes de la opción):** Sobre la roca redonda del sudeste se mueve una capa oscura. Asoman un arco que tiembla y, a su lado, el bulto de un cofre.

#### `arquera.arquera` — La arquera de la roca (PNJ: zafira-la-arquera)
> Os acercáis a la roca. Tumbada encima, una tiefling de piel rojiza os apunta con su última flecha. Tiene un tobillo torcido de mala manera, los labios azules de frío y, pegado al costado, un cofre gris reforzado con hierro. «Ni un paso más», dice. «Los de la Hermandad también saben sonreír».

**Para el máster:** Zafira vino siguiendo el trineo de la herrera, tumbó al que llevaba la paga a la nave y se destrozó el tobillo. No se fía de nadie. Solo cede el cofre si se fía y la ayudan.

**Pregunta:** ¿Cómo os ganáis su confianza?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le decimos que la herrera está libre | `noticia` | si `hilda-libre` |  |
| Dejamos las armas en la nieve y le contamos quiénes somos | `habla` | siempre | Tirada d20 de quien hable: 11 o más. |
| Le lanzamos algo de comer o de beber antes de acercarnos | `regalo` | siempre | Gastan 1 comida o 1 bebida. |
| Nos retiramos con las manos a la vista | `luego` | siempre |  |

#### `arquera.noticia` — Sigue viva
> Al oír que la enana está viva y sin grillete, la arquera os mira muy fijo, buscando la mentira. Le describís el moño, el delantal y los malos modos. El arco baja solo. «Esa es ella», murmura, y se deja caer contra la piedra, agotada.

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
> «Seguí el trineo de una herrera hasta este valle. Anteanoche tumbé al que llevaba la paga a la nave y arrastré su cofre hasta aquí, con el pie así». Lo señala: está hinchado como una hogaza. «Entablilladlo para que pueda marcharme y el cofre es vuestro. A la pata coja no me lo llevo».

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le entablillamos el tobillo con cuidado | `entablillado` | siempre |  |
| Le arrebatamos el cofre, ya que no puede levantarse | `arrebato` | siempre |  |
| Le deseamos suerte y nos marchamos sin cofre | `marcha` | siempre |  |

#### `arquera.entablillado` — Palabra cumplida (abre el cofre `roca`)
> Cortáis dos ramas de las matas, las atáis con correas y apretáis mientras ella os insulta en voz baja. Prueba a apoyar el pie, tuerce el gesto y asiente. Empuja el cofre hacia vosotros. «La bolsa de aquel se quedó con él, bajo la nieve, al pie de la roca».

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
> Cargáis el cofre y la dejáis probando el pie contra la roca. La arquera se ajusta la capa, comprueba que el entablillado aguanta y empieza a cojear hacia la costa. No da las gracias, pero tampoco os apunta con nada, que en ella ya es mucho.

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

