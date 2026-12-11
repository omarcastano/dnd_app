<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-1.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo I: Los muelles callados

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-1.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/casa-del-pescador.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=1`

**Objetivo:** Descubrir qué le pasó a Tormund, seguir sus pistas de la casa al almacén, quitarle al trovador contrabandista el fuego y la barca, y salir por mar, entre la niebla, hacia el faro.

**Cómo es el mapa:** Entrada por el sendero de playa del sur, entre la laguna helada (oeste) y el agua (este); un mástil viejo tirado en la arena. A la izquierda del sendero, arbustos nevados junto a un baúl con cerrojo y un embarcadero pequeño sobre la laguna. En el centro, la playa abierta. Al noroeste, el almacén sobre una lengua de arena unida a la playa: su puerta principal está en la pared sur, la que mira a la playa, sobre un escalón de madera; a la derecha de la puerta, arrimado a la pared, un puesto de pescado con redes azules al que se puede subir para ver el interior. Dentro, cajas, toneles, redes y, junto a la pared sur, una mesa larga con comida (el sushi). Al oeste, un cobertizo abierto con barriles; detrás, al norte, el muelle de la grúa, con la puerta trasera atrancada por dentro, al que se llega rodeando por la orilla oeste. La punta de arena del noroeste tiene matas heladas, un pico tirado y un cofre oculto. La barca está amarrada en la orilla oeste, junto al extremo norte de la pasarela ancha del oeste. Al este, un canal de agua azul con espuma; un puente recto de tablas lo cruza hasta el rellano de madera de la casa de Tormund. La puerta principal de la casa está en su costado oeste; desde el rellano, una pasarela curva sube por fuera hasta el patio de tierra de detrás. Casa: sala con chimenea en la pared norte (encimera con cuencos debajo), mesa redonda de Tormund con papeles al este, puerta trasera en la pared norte, despensa al suroeste y habitación de Tormund al sur, con la cama de manta azul. Detrás de la casa, la roca alta: desde ella se ve, por encima del canal, el muelle de la grúa; desde dentro de la casa, no. Junto al sendero está el baúl de Tormund; del brazo de la grúa, sobre el agua, cuelga un cofre en una red.

**Escena inicial:** `llegada` · **Escenas:** 47 · **Combates:** 5 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|
| `visto-almacen` | `almacen-cerrado`, `almacen-tras-lobos`, `almacen-puerta`, `almacen-puerta-esperados` | — |
| `ruido` | `candado-golpes`, `registro-en-vano`, `chimenea`, `brasas-fallidas` | En el almacén están avisados: no habrá sorpresa |
| `visto-barca` | `barca-helada`, `barca-tras-lobos`, `barca-con-llave` | — |
| `rastro` | `rastro` | — |
| `llave` | `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre` | Tienen la llave del almacén |
| `chimenea` | `chimenea`, `brasas-fallidas` | Ya descansaron junto a la chimenea |
| `intento-brasas` | `brasas-fallidas` | — |
| `trasera-abierta` | `vigilar` | La puerta trasera del almacén (muelle de la grúa) está sin atrancar |
| `sabe-niebla` | `almacen-comida` | Saben que el trovador viene con la niebla |
| `barca-suelta` | `barca-deshielo`, `barca-libre` | El farol de la barca está encendido: pueden cruzar la niebla |
| `aceite` | `aceite` | — |
| `zurron` | `zurron-almacen` | — |
| `almacen-registro` | `almacen-registro-despues` | — |

## Personajes

- **Tormund** (víctima): Viejo pescador de la costa norte que dio la alarma y desapareció hace tres días *Cómo interpretarlo:* Solo aparece a través de su cuaderno: el máster lee sus notas con letra apresurada y tono de miedo contenido *Qué sabe:* Su cuaderno cuenta que una sombra enorme voló hacia el faro, que unos encapuchados le alquilaron el almacén con monedas heladas y, en clave, que escondió la llave del almacén en la chimenea.
- **Bartolo el Tabernero** (neutral): Tabernero del pueblo: contrata a los héroes con la bolsa de monedas que ha juntado el pueblo *Cómo interpretarlo:* Habla con prisa y sin rodeos, con el rodillo de amasar en la mano; pide resultados a cambio de cada moneda *Qué sabe:* Encarga seguir el rastro del frío hasta quien lo manda y envía a los héroes a la casa de Tormund. En su taberna Marena la Viajera contó que vio sobre el cuello de la dragona una figura de túnica larga y máscara de calavera con cuernos.
- **El Hechicero Demoníaco** (villano): Brujo de túnica larga y máscara de calavera con pequeños cuernos, que encadenó a la dragona Velgrima y manda la Hermandad del Hueso. *Cómo interpretarlo:* Aquí solo se le nombra: el sátiro le llama con reverencia «el señor de la calavera» *Qué sabe:* Prometió al sátiro una corona de escarcha cuando la costa sea suya; su calavera con cuernos aparece grabada en la moneda helada.
- **El trovador** (enemigo): Sátiro músico de la Hermandad del Hueso, contrabandista del aceite del faro *Cómo interpretarlo:* Canturrea todo lo que dice, burlón y presumido; se cree ya dueño de la cala *Qué sabe:* Desde que Tormund desapareció usa su barca: cada noche, al caer la niebla, carga el aceite del almacén, enciende el farol de proa con las brasas del diablillo (el único fuego que la niebla helada no apaga) y lo lleva al faro para el señor de la calavera. Canta también que en el faro el viejo pescador empuja la rueda de la llama.
- **El diablillo** (enemigo): Diablillo del Fogón al servicio de la Hermandad del Hueso: guarda en el almacén el brasero de fuego de diablo, el único que la niebla helada no apaga *Cómo interpretarlo:* Risita aguda, glotón y muerto de hambre; habla con la boca llena y se cree muy listo *Qué sabe:* Cuida el fuego para el músico de las pezuñas (el trovador), que viene cada noche al caer la niebla, carga el aceite en la barca de Tormund y enciende el farol con sus brasas. Lo cuenta si le dan comida.
- **La rana** (enemigo): Rana Ballestera, guardia de la Hermandad del Hueso que vigila los toneles de aceite del almacén *Cómo interpretarlo:* No habla: dormita sobre las cajas y dispara antes de preguntar; croa cuando se enfada *Qué sabe:* Nada que cuente: solo obedece al trovador.
- **Fortunato el Trilero** (PNJ): Enano trilero de camino, prisionero en un barril del cobertizo por ganarle tres veces al diablillo *Cómo interpretarlo:* Zalamero incluso con la tapa clavada; cumple lo prometido, pero no resiste la tentación de jugar *Qué sabe:* Que el diablillo y la rana pensaban mandarlo al faro en la barca, con el aceite.
- **Zorvan el Cantinero** (PNJ): Cantinero que vino a cobrarle a Tormund unas rondas fiadas y presta dinero al doble *Cómo interpretarlo:* Suave y amable al ofrecer, muy preciso con las cuentas *Qué sabe:* Tormund le debe unas rondas y no ha vuelto a pagarlas.
- **Tobías el Asustadizo** (PNJ): Mozo del carnicero que vino a comprar carne salada a Tormund y se encerró en la despensa *Cómo interpretarlo:* Tartamudea, chilla y apunta con los dos cuchillos hasta que alguien le calma *Qué sabe:* Solo que en la casa no había nadie cuando llegó y que algo enorme se movía por las vigas.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada["La cala de Tormund"]
  arbustos["Ojos entre los arbustos"]
  puente_casa["Aullidos a la espalda"]
  almacen_cerrado["El candado del pez"]
  candado_golpes["Golpes en la noche"]
  espiar["Desde el puesto de pescado"]
  rodear_almacen["La puerta de atrás"]
  hacia_casa["La manada"]
  barca_helada["La barca y la niebla"]
  romper_hielo["Una llama que no prende"]
  lobos(["⚔ Los lobos espinosos"])
  almacen_tras_lobos["El candado del pez"]
  barca_tras_lobos["La barca y la niebla"]
  rastro["El gorro de Tormund"]
  casa(["⚔ La casa de piedra"])
  cuaderno{{"🧩 El cuaderno de Tormund"}}
  llave_silencio["La llave en la ceniza"]
  registro_en_vano["Registro en vano"]
  llave_tras_destrozo["La llave en la ceniza"]
  ofrenda_sangre["La ofrenda de sangre"]
  pagina_de_sangre["La página se abre"]
  barca_con_llave["La barca sin luz"]
  chimenea["Calor prestado"]
  brasas_fallidas["Brasas que se apagan"]
  vigilar["Ojos desde la roca alta"]
  almacen_puerta["El candado cede"]
  almacen_frente["De frente"]
  almacen_grua["Por la puerta de atrás"]
  almacen_grua_esperados["Os estaban esperando"]
  almacen_comida["Pan para el diablillo"]
  almacen_combate(["⚔ Ballesta y brasas"])
  almacen_registro["Toneles con un hueso"]
  barca_deshielo(["⚔ El farol y el trovador"])
  emboscada(["⚔ Emboscada en la niebla"])
  barca_libre["Luz en la niebla"]
  zurron["La bolsa del trovador"]
  aceite["El aceite al mar"]
  fin((" Rumbo al faro "))
  almacen_puerta_esperados["Os están esperando"]
  pico["El pico en la arena"]
  cofre_oculto["El cofre oculto"]
  sushi["El sushi que nadie sabe qué hace"]
  sushi_probado["Un bocado misterioso"]
  mesa_tormund["La mesa de Tormund"]
  habitacion["Bajo la cama del pescador"]
  zurron_almacen["La bolsa del trovador"]
  almacen_registro_despues["Lo que dejó Tormund"]
  llegada -->|"Miramos qué se mueve en los arbustos"| arbustos
  llegada -->|"Cruzamos el puente hacia la casa"| puente_casa
  llegada -->|"Subimos al almacén de la lucecita roja"| almacen_cerrado
  llegada -->|"Vamos a mirar la barca"| barca_helada
  arbustos -.-> lobos
  puente_casa -.-> lobos
  almacen_cerrado -->|"Forzamos el candado a golpes"| candado_golpes
  almacen_cerrado -->|"Nos subimos al puesto de pescado a mirar"| espiar
  almacen_cerrado -->|"Vamos a buscar la llave a casa de Tormun"| hacia_casa
  almacen_cerrado -->|"Vamos a ver la barca [salvo visto-barca]"| barca_helada
  candado_golpes -.-> lobos
  espiar -->|"Vamos a buscar la llave a casa de Tormun"| hacia_casa
  espiar -->|"Rodeamos el almacén por si la puerta tra"| rodear_almacen
  espiar -->|"Vamos a ver la barca [salvo visto-barca]"| barca_helada
  rodear_almacen -.-> lobos
  hacia_casa -.-> lobos
  barca_helada -->|"Seguimos las huellas hasta el almacén [salvo visto-almacen]"| almacen_cerrado
  barca_helada -->|"Intentamos encender el farol con nuestra"| romper_hielo
  barca_helada -->|"Vamos a la casa de Tormund a buscar resp"| hacia_casa
  romper_hielo -.-> lobos
  lobos -->|"Cruzamos el puente hacia la casa de Torm"| casa
  lobos -->|"Subimos a ver el almacén [salvo visto-almacen]"| almacen_tras_lobos
  lobos -->|"Vamos a ver la barca [salvo visto-barca]"| barca_tras_lobos
  lobos -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  lobos -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  almacen_tras_lobos -->|"Vamos a buscar la llave a casa de Tormun"| casa
  almacen_tras_lobos -->|"Vamos a ver la barca [salvo visto-barca]"| barca_tras_lobos
  almacen_tras_lobos -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  almacen_tras_lobos -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  almacen_tras_lobos -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto o llave]"| cofre_oculto
  barca_tras_lobos -->|"Vamos a la casa de Tormund a buscar resp"| casa
  barca_tras_lobos -->|"Seguimos las huellas hasta el almacén [salvo visto-almacen]"| almacen_tras_lobos
  barca_tras_lobos -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  barca_tras_lobos -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  barca_tras_lobos -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto o llave]"| cofre_oculto
  rastro -->|"Cruzamos el puente hacia la casa de Torm [salvo llave]"| casa
  rastro -->|"Subimos a ver el almacén [salvo visto-almacen o llave]"| almacen_tras_lobos
  rastro -->|"Vamos a ver la barca [salvo visto-barca o llave]"| barca_tras_lobos
  rastro -->|"Se ve un pico que brilla en la punta de  [salvo pico o llave]"| pico
  rastro -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto o llave]"| cofre_oculto
  rastro -->|"Vamos a abrir el candado del almacén con [si llave; salvo ruido]"| almacen_puerta
  rastro -->|"Vamos a abrir el candado del almacén con [si ruido y llave]"| almacen_puerta_esperados
  rastro -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y llave; salvo ruido]"| almacen_grua
  rastro -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido y llave]"| almacen_grua_esperados
  rastro -->|"Vamos a ver la barca [si llave; salvo visto-barca]"| barca_con_llave
  rastro -->|"Probamos a encender el farol de la barca [si visto-barca y llave; salvo intento-brasas]"| brasas_fallidas
  rastro -->|"Encendemos la chimenea de Tormund para c [si llave; salvo chimenea]"| chimenea
  rastro -->|"Subimos a la roca alta de detrás de la c [si llave; salvo trasera-abierta]"| vigilar
  rastro -->|"Registramos la guarida de los lobos, den [si llave; salvo rastro]"| rastro
  rastro -->|"Se ve un pico que brilla en la punta de  [si llave; salvo pico]"| pico
  rastro -->|"Volvemos a la punta de arena a cavar jun [si pico y llave; salvo cofre-oculto]"| cofre_oculto
  casa -->|"Nos acercamos a la mesa redonda a ver qu"| mesa_tormund
  casa -->|"Registramos la habitación de Tormund [salvo habitacion]"| habitacion
  cuaderno -->|"Sí: sabemos dónde escondió la llave [salvo registro-en-vano]"| llave_silencio
  cuaderno -->|"Sí: sabemos dónde escondió la llave [si registro-en-vano]"| llave_tras_destrozo
  cuaderno -->|"No: se acabaron los intentos y solo qued"| ofrenda_sangre
  llave_silencio -->|"Vamos a abrir el candado del almacén con [salvo ruido]"| almacen_puerta
  llave_silencio -->|"Vamos a abrir el candado del almacén con [si ruido]"| almacen_puerta_esperados
  llave_silencio -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta; salvo ruido]"| almacen_grua
  llave_silencio -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido]"| almacen_grua_esperados
  llave_silencio -->|"Vamos a ver la barca [salvo visto-barca]"| barca_con_llave
  llave_silencio -->|"Probamos a encender el farol de la barca [si visto-barca; salvo intento-brasas]"| brasas_fallidas
  llave_silencio -->|"Encendemos la chimenea de Tormund para c [salvo chimenea]"| chimenea
  llave_silencio -->|"Subimos a la roca alta de detrás de la c [salvo trasera-abierta]"| vigilar
  llave_silencio -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  llave_silencio -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  llave_silencio -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto]"| cofre_oculto
  registro_en_vano -.-> cuaderno
  llave_tras_destrozo -->|"Vamos a abrir el candado del almacén con [salvo ruido]"| almacen_puerta
  llave_tras_destrozo -->|"Vamos a abrir el candado del almacén con [si ruido]"| almacen_puerta_esperados
  llave_tras_destrozo -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta; salvo ruido]"| almacen_grua
  llave_tras_destrozo -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido]"| almacen_grua_esperados
  llave_tras_destrozo -->|"Vamos a ver la barca [salvo visto-barca]"| barca_con_llave
  llave_tras_destrozo -->|"Probamos a encender el farol de la barca [si visto-barca; salvo intento-brasas]"| brasas_fallidas
  llave_tras_destrozo -->|"Encendemos la chimenea de Tormund para c [salvo chimenea]"| chimenea
  llave_tras_destrozo -->|"Subimos a la roca alta de detrás de la c [salvo trasera-abierta]"| vigilar
  llave_tras_destrozo -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  llave_tras_destrozo -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  llave_tras_destrozo -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto]"| cofre_oculto
  ofrenda_sangre -.-> pagina_de_sangre
  pagina_de_sangre -->|"Vamos a abrir el candado del almacén con [salvo ruido]"| almacen_puerta
  pagina_de_sangre -->|"Vamos a abrir el candado del almacén con [si ruido]"| almacen_puerta_esperados
  pagina_de_sangre -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta; salvo ruido]"| almacen_grua
  pagina_de_sangre -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido]"| almacen_grua_esperados
  pagina_de_sangre -->|"Vamos a ver la barca [salvo visto-barca]"| barca_con_llave
  pagina_de_sangre -->|"Probamos a encender el farol de la barca [si visto-barca; salvo intento-brasas]"| brasas_fallidas
  pagina_de_sangre -->|"Encendemos la chimenea de Tormund para c [salvo chimenea]"| chimenea
  pagina_de_sangre -->|"Subimos a la roca alta de detrás de la c [salvo trasera-abierta]"| vigilar
  pagina_de_sangre -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  pagina_de_sangre -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  pagina_de_sangre -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto]"| cofre_oculto
  barca_con_llave -->|"Vamos al almacén a por ese fuego [salvo ruido]"| almacen_puerta
  barca_con_llave -->|"Vamos al almacén a por ese fuego [si ruido]"| almacen_puerta_esperados
  barca_con_llave -->|"Volvemos a la casa a por brasas y probam [salvo intento-brasas]"| brasas_fallidas
  barca_con_llave -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta; salvo ruido]"| almacen_grua
  barca_con_llave -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido]"| almacen_grua_esperados
  barca_con_llave -->|"Vamos a ver la barca [salvo visto-barca]"| barca_con_llave
  barca_con_llave -->|"Probamos a encender el farol de la barca [si visto-barca; salvo intento-brasas]"| brasas_fallidas
  barca_con_llave -->|"Encendemos la chimenea de Tormund para c [salvo chimenea]"| chimenea
  barca_con_llave -->|"Subimos a la roca alta de detrás de la c [salvo trasera-abierta]"| vigilar
  barca_con_llave -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  barca_con_llave -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  barca_con_llave -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto]"| cofre_oculto
  chimenea -->|"Vamos a abrir el candado del almacén con [salvo ruido]"| almacen_puerta
  chimenea -->|"Vamos a abrir el candado del almacén con [si ruido]"| almacen_puerta_esperados
  chimenea -->|"Subimos a la roca alta de detrás de la c [salvo trasera-abierta]"| vigilar
  chimenea -->|"Probamos a encender el farol de la barca [si visto-barca; salvo intento-brasas]"| brasas_fallidas
  chimenea -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta; salvo ruido]"| almacen_grua
  chimenea -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido]"| almacen_grua_esperados
  chimenea -->|"Vamos a ver la barca [salvo visto-barca]"| barca_con_llave
  chimenea -->|"Encendemos la chimenea de Tormund para c [salvo chimenea]"| chimenea
  chimenea -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  chimenea -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  chimenea -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto]"| cofre_oculto
  brasas_fallidas -->|"Vamos al almacén a por ese fuego [salvo ruido]"| almacen_puerta
  brasas_fallidas -->|"Vamos al almacén a por ese fuego [si ruido]"| almacen_puerta_esperados
  brasas_fallidas -->|"Subimos a la roca alta de detrás de la c [salvo trasera-abierta]"| vigilar
  brasas_fallidas -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta; salvo ruido]"| almacen_grua
  brasas_fallidas -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido]"| almacen_grua_esperados
  brasas_fallidas -->|"Vamos a ver la barca [salvo visto-barca]"| barca_con_llave
  brasas_fallidas -->|"Probamos a encender el farol de la barca [si visto-barca; salvo intento-brasas]"| brasas_fallidas
  brasas_fallidas -->|"Encendemos la chimenea de Tormund para c [salvo chimenea]"| chimenea
  brasas_fallidas -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  brasas_fallidas -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  brasas_fallidas -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto]"| cofre_oculto
  vigilar -->|"Vamos a la puerta principal con la llave [salvo ruido]"| almacen_puerta
  vigilar -->|"Vamos a la puerta principal con la llave [si ruido]"| almacen_puerta_esperados
  vigilar -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta; salvo ruido]"| almacen_grua
  vigilar -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido]"| almacen_grua_esperados
  vigilar -->|"Vamos a ver la barca [salvo visto-barca]"| barca_con_llave
  vigilar -->|"Probamos a encender el farol de la barca [si visto-barca; salvo intento-brasas]"| brasas_fallidas
  vigilar -->|"Encendemos la chimenea de Tormund para c [salvo chimenea]"| chimenea
  vigilar -->|"Subimos a la roca alta de detrás de la c [salvo trasera-abierta]"| vigilar
  vigilar -->|"Registramos la guarida de los lobos, den [salvo rastro]"| rastro
  vigilar -->|"Se ve un pico que brilla en la punta de  [salvo pico]"| pico
  vigilar -->|"Volvemos a la punta de arena a cavar jun [si pico; salvo cofre-oculto]"| cofre_oculto
  almacen_puerta -->|"Abrimos de una patada y entramos de golp"| almacen_frente
  almacen_puerta -->|"Cerramos sin ruido y rodeamos hasta la p [si trasera-abierta; salvo ruido]"| almacen_grua
  almacen_puerta -->|"Nos dejamos ver y le ofrecemos una ració"| almacen_comida
  almacen_frente -.-> almacen_combate
  almacen_grua -.-> almacen_combate
  almacen_grua_esperados -.-> almacen_combate
  almacen_comida -->|"Cargamos contra la rana a pecho descubie"| almacen_combate
  almacen_combate -->|"Llevamos ya el brasero a la barca, aunqu"| barca_deshielo
  almacen_combate -->|"Nos escondemos entre las cajas para tend"| emboscada
  almacen_combate -->|"Registramos el almacén antes de que lleg [salvo almacen-registro]"| almacen_registro
  almacen_combate -->|"Nos acercamos a mirar esa comida tan rar [salvo sushi]"| sushi
  almacen_registro -->|"Llevamos ya el brasero a la barca, aunqu"| barca_deshielo
  almacen_registro -->|"Nos escondemos entre las cajas para tend"| emboscada
  almacen_registro -->|"Nos acercamos a mirar esa comida tan rar [salvo sushi]"| sushi
  barca_deshielo -->|"Volvemos a la taberna y zarpamos al alba"| fin
  barca_deshielo -->|"Registramos al sátiro antes de irnos [salvo zurron]"| zurron
  barca_deshielo -->|"Echamos al mar el aceite del almacén par [salvo aceite]"| aceite
  barca_deshielo -->|"Registramos el almacén antes de irnos [salvo almacen-registro]"| almacen_registro_despues
  emboscada -->|"Llevamos el brasero a la barca para ence"| barca_libre
  emboscada -->|"Registramos al sátiro [salvo zurron]"| zurron_almacen
  emboscada -->|"Echamos al mar el aceite del almacén par [salvo aceite]"| aceite
  emboscada -->|"Nos acercamos a mirar esa comida tan rar [salvo sushi]"| sushi
  emboscada -->|"Registramos el almacén antes de irnos [salvo almacen-registro]"| almacen_registro_despues
  barca_libre -->|"Volvemos a la taberna y zarpamos al alba"| fin
  barca_libre -->|"Registramos al sátiro antes de irnos [si emboscada; salvo zurron]"| zurron_almacen
  barca_libre -->|"Registramos al sátiro antes de irnos [salvo zurron o emboscada]"| zurron
  barca_libre -->|"Echamos al mar el aceite del almacén par [salvo aceite]"| aceite
  barca_libre -->|"Registramos el almacén antes de irnos [salvo almacen-registro]"| almacen_registro_despues
  zurron -->|"Volvemos a la taberna y zarpamos al alba [si barca-suelta]"| fin
  zurron -->|"Llevamos el brasero a la barca para ence [salvo barca-suelta]"| barca_libre
  zurron -->|"Echamos al mar el aceite del almacén par [salvo aceite]"| aceite
  zurron -->|"Registramos el almacén antes de irnos [salvo almacen-registro]"| almacen_registro_despues
  aceite -->|"Volvemos a la taberna y zarpamos al alba [si barca-suelta]"| fin
  aceite -->|"Llevamos el brasero a la barca para ence [salvo barca-suelta]"| barca_libre
  aceite -->|"Registramos al sátiro [si emboscada; salvo zurron]"| zurron_almacen
  aceite -->|"Registramos al sátiro [salvo zurron o emboscada]"| zurron
  aceite -->|"Registramos el almacén antes de irnos [salvo almacen-registro]"| almacen_registro_despues
  almacen_puerta_esperados -->|"Entramos de golpe por la puerta principa"| almacen_frente
  almacen_puerta_esperados -->|"Cerramos y rodeamos hasta la puerta tras [si trasera-abierta]"| almacen_grua_esperados
  almacen_puerta_esperados -->|"Le ofrecemos una ración de comida al dia"| almacen_comida
  pico -->|"Cavamos donde la arena está removida"| cofre_oculto
  pico -->|"Cruzamos el puente hacia la casa de Torm [salvo llave]"| casa
  pico -->|"Subimos a ver el almacén [salvo visto-almacen o llave]"| almacen_tras_lobos
  pico -->|"Vamos a ver la barca [salvo visto-barca o llave]"| barca_tras_lobos
  pico -->|"Registramos la guarida de los lobos, den [salvo rastro o llave]"| rastro
  pico -->|"Vamos a abrir el candado del almacén con [si llave; salvo ruido]"| almacen_puerta
  pico -->|"Vamos a abrir el candado del almacén con [si ruido y llave]"| almacen_puerta_esperados
  pico -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y llave; salvo ruido]"| almacen_grua
  pico -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido y llave]"| almacen_grua_esperados
  pico -->|"Vamos a ver la barca [si llave; salvo visto-barca]"| barca_con_llave
  pico -->|"Probamos a encender el farol de la barca [si visto-barca y llave; salvo intento-brasas]"| brasas_fallidas
  pico -->|"Encendemos la chimenea de Tormund para c [si llave; salvo chimenea]"| chimenea
  pico -->|"Subimos a la roca alta de detrás de la c [si llave; salvo trasera-abierta]"| vigilar
  pico -->|"Registramos la guarida de los lobos, den [si llave; salvo rastro]"| rastro
  pico -->|"Se ve un pico que brilla en la punta de  [si llave; salvo pico]"| pico
  pico -->|"Volvemos a la punta de arena a cavar jun [si pico y llave; salvo cofre-oculto]"| cofre_oculto
  cofre_oculto -->|"Cruzamos el puente hacia la casa de Torm [salvo llave]"| casa
  cofre_oculto -->|"Subimos a ver el almacén [salvo visto-almacen o llave]"| almacen_tras_lobos
  cofre_oculto -->|"Vamos a ver la barca [salvo visto-barca o llave]"| barca_tras_lobos
  cofre_oculto -->|"Registramos la guarida de los lobos, den [salvo rastro o llave]"| rastro
  cofre_oculto -->|"Vamos a abrir el candado del almacén con [si llave; salvo ruido]"| almacen_puerta
  cofre_oculto -->|"Vamos a abrir el candado del almacén con [si ruido y llave]"| almacen_puerta_esperados
  cofre_oculto -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y llave; salvo ruido]"| almacen_grua
  cofre_oculto -->|"Rodeamos por la orilla hasta la puerta t [si trasera-abierta y ruido y llave]"| almacen_grua_esperados
  cofre_oculto -->|"Vamos a ver la barca [si llave; salvo visto-barca]"| barca_con_llave
  cofre_oculto -->|"Probamos a encender el farol de la barca [si visto-barca y llave; salvo intento-brasas]"| brasas_fallidas
  cofre_oculto -->|"Encendemos la chimenea de Tormund para c [si llave; salvo chimenea]"| chimenea
  cofre_oculto -->|"Subimos a la roca alta de detrás de la c [si llave; salvo trasera-abierta]"| vigilar
  cofre_oculto -->|"Registramos la guarida de los lobos, den [si llave; salvo rastro]"| rastro
  cofre_oculto -->|"Se ve un pico que brilla en la punta de  [si llave; salvo pico]"| pico
  cofre_oculto -->|"Volvemos a la punta de arena a cavar jun [si pico y llave; salvo cofre-oculto]"| cofre_oculto
  sushi -->|"Probamos un bocado de sushi"| sushi_probado
  sushi -->|"Llevamos ya el brasero a la barca, aunqu [salvo emboscada]"| barca_deshielo
  sushi -->|"Nos escondemos entre las cajas para tend [salvo emboscada]"| emboscada
  sushi -->|"Registramos el almacén antes de que lleg [salvo almacen-registro o emboscada]"| almacen_registro
  sushi -->|"Llevamos el brasero a la barca para ence [si emboscada]"| barca_libre
  sushi -->|"Registramos al sátiro [si emboscada; salvo zurron]"| zurron_almacen
  sushi -->|"Echamos al mar el aceite del almacén par [si emboscada; salvo aceite]"| aceite
  sushi_probado -->|"Llevamos ya el brasero a la barca, aunqu [salvo emboscada]"| barca_deshielo
  sushi_probado -->|"Nos escondemos entre las cajas para tend [salvo emboscada]"| emboscada
  sushi_probado -->|"Registramos el almacén antes de que lleg [salvo almacen-registro o emboscada]"| almacen_registro
  sushi_probado -->|"Llevamos el brasero a la barca para ence [si emboscada]"| barca_libre
  sushi_probado -->|"Registramos al sátiro [si emboscada; salvo zurron]"| zurron_almacen
  sushi_probado -->|"Echamos al mar el aceite del almacén par [si emboscada; salvo aceite]"| aceite
  mesa_tormund -->|"Intentamos descifrar la última página"| cuaderno
  mesa_tormund -->|"Dejamos el cuaderno y registramos la cas"| registro_en_vano
  mesa_tormund -->|"Registramos la habitación de Tormund [salvo habitacion]"| habitacion
  habitacion -->|"Nos acercamos a la mesa redonda a ver qu [salvo mesa-tormund]"| mesa_tormund
  habitacion -->|"Intentamos descifrar la última página [si mesa-tormund]"| cuaderno
  habitacion -->|"Dejamos el cuaderno y registramos la cas [si mesa-tormund]"| registro_en_vano
  zurron_almacen -->|"Volvemos a la taberna y zarpamos al alba [si barca-suelta]"| fin
  zurron_almacen -->|"Llevamos el brasero a la barca para ence [salvo barca-suelta]"| barca_libre
  zurron_almacen -->|"Echamos al mar el aceite del almacén par [salvo aceite]"| aceite
  zurron_almacen -->|"Registramos el almacén antes de irnos [salvo almacen-registro]"| almacen_registro_despues
  almacen_registro_despues -->|"Volvemos a la taberna y zarpamos al alba [si barca-suelta]"| fin
  almacen_registro_despues -->|"Llevamos el brasero a la barca para ence [salvo barca-suelta]"| barca_libre
  almacen_registro_despues -->|"Registramos al sátiro [si emboscada; salvo zurron]"| zurron_almacen
  almacen_registro_despues -->|"Registramos al sátiro [salvo zurron o emboscada]"| zurron
  almacen_registro_despues -->|"Echamos al mar el aceite del almacén par [salvo aceite]"| aceite
  class lobos combate
  class casa combate
  class cuaderno enigma
  class almacen_combate combate
  class barca_deshielo combate
  class emboscada combate
  class fin fin
  classDef combate fill:#f8d7d7,stroke:#a33
  classDef enigma fill:#e6dcf5,stroke:#63a
  classDef fin fill:#d7f0d7,stroke:#393
```

## Opciones comunes

### `con-la-llave` — Con la llave en la mano, ¿qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Vamos a abrir el candado del almacén con la llave del pez | `almacen-puerta` | salvo `ruido` |  |
| Vamos a abrir el candado del almacén con la llave del pez | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| Vamos a ver la barca | `barca-con-llave` | salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | `chimenea` | salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| Registramos la guarida de los lobos, dentro de los arbustos | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| Volvemos a la punta de arena a cavar junto al pico | `cofre-oculto` | si `pico`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

## Escenas

### `llegada` — La cala de Tormund

*Escena* · Lugar: Sendero de la playa · Posición: x 56 %, y 92 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Dejáis atrás el pueblo y bajáis por el sendero de arena que serpentea entre las rocas, con la nieve hasta las rodillas. Al caer la tarde se abre ante vosotros la cala de Tormund. A la derecha, al otro lado de un canal de agua azul que rompe en espuma, se alza su casa de piedra; un puente de tablas la une con la playa y la puerta abierta golpea con el viento. Arriba a la izquierda, sobre una lengua de arena, el gran almacén de madera, con su grúa cubierta de colmillos de hielo asomando por detrás. Entre las rendijas de sus tablas parpadea una lucecita roja, aunque Tormund lleva tres días sin volver. Más a la izquierda, al final de la pasarela ancha del oeste, se mece una barca de remos: la única de la cala, y el faro del cabo solo se alcanza por mar. Mar adentro, un muro de niebla blanca y espesa se traga el horizonte. Y a vuestra izquierda, junto a un baúl cubierto de nieve, una maraña de arbustos cruje sin que sople el viento. Nadie responde a vuestras llamadas.

**Para el máster:** Nadie responde. Los lobos acechan escondidos en los arbustos: saldrán en cuanto el grupo pise la playa por segunda vez o haga ruido.

**Pregunta:** ¿Por dónde empezáis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Miramos qué se mueve en los arbustos | Mirar qué se mueve en los arbustos. | `arbustos` | siempre | Ahí están escondidos los lobos. |
| 2 | Cruzamos el puente hacia la casa | Cruzar el puente hacia la casa. | `puente-casa` | siempre | Los lobos les cortan la retirada en mitad del puente. |
| 3 | Subimos al almacén de la lucecita roja | Subir al almacén de la lucecita roja. | `almacen-cerrado` | siempre | Está cerrado con candado. De momento, sin lobos. |
| 4 | Vamos a mirar la barca | Ir a mirar la barca. | `barca-helada` | siempre | La única forma de llegar al faro. De momento, sin lobos. |

### `arbustos` — Ojos entre los arbustos

*Escena* · Lugar: Arbustos nevados, junto al sendero · Posición: x 30 %, y 76 %

Llegan desde: `llegada`

**Narración** (leer en voz alta):
> Os acercáis despacio a la maraña de arbustos nevados que hay a la izquierda del sendero. Las ramas están cubiertas de escarcha y, entre ellas, la nieve está pisoteada y manchada de sangre seca. Huele a pelo mojado. Un crujido, otro, y las ramas dejan de moverse. Por un instante solo se oye el hielo de la laguna crujiendo bajo el pequeño embarcadero. Entonces asoman, a ras de suelo, unos ojos amarillos que no parpadean.

**Para el máster:** Combate en la arena abierta: nadie tiene ventaja.

**Sigue sin elegir →** `lobos`

### `puente-casa` — Aullidos a la espalda

*Escena* · Lugar: Puente de tablas hacia la casa · Posición: x 59 %, y 59 %

Llegan desde: `llegada`

**Narración** (leer en voz alta):
> Cruzáis la playa hacia la derecha y pisáis el puente de tablas que salva el canal. La madera gime bajo vuestras botas y la espuma blanca rompe contra los postes. Ya veis, al otro lado, la puerta abierta de la casa golpeando contra el muro, cuando un aullido os eriza la nuca. No viene de la casa: viene de atrás. Sobre la arena que acabáis de dejar, unas siluetas flacas con el lomo erizado de hielo os cierran el paso. Nadie entra en esa casa con una manada mordiéndole los talones.

**Para el máster:** Pelean sobre el puente, con el agua helada del canal debajo: solo caben dos héroes de frente, y quien reciba un golpe tira d20 y con 8 o menos cae al agua y pierde 1 de vida.

**Sigue sin elegir →** `lobos`

### `almacen-cerrado` — El candado del pez

*Escena* · Lugar: Puerta principal del almacén · Posición: x 29 %, y 53 % · Pone marcas: `visto-almacen`

Llegan desde: `barca-helada`, `llegada`

**Narración** (leer en voz alta):
> Cruzáis la arena hasta la fachada del almacén que mira a la playa. La puerta principal, sobre un escalón de madera, está cerrada con un candado de hierro del tamaño de un puño, con un pez grabado: el sello de Tormund. Tiráis de él con cuidado: no cede. Por una rendija veis la lucecita roja parpadear junto a unos barriles y, de golpe, apagarse, como si alguien la hubiera soplado. Dentro, una risita aguda. Quien esté ahí no ha entrado por esta puerta. A la derecha de la puerta, arrimado a la pared, veis un puesto de pescado: un cajón con pescado helado entre redes azules. Justo encima, bajo el alero, se abren unas rendijas más anchas; subidos ahí podríais ver qué hay dentro.

**Para el máster:** Sin la llave de Tormund no se abre. Dentro están el diablillo y la rana; entran y salen por la puerta trasera del muelle de la grúa, que atrancan por dentro.

**Pregunta:** El candado no cede y algo se ríe dentro. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Forzamos el candado a golpes | Forzar el candado a golpes. | `candado-golpes` | siempre | No cede, y el ruido atrae a los lobos. Además, en el almacén quedan avisados. |
| 2 | Nos subimos al puesto de pescado a mirar por las rendijas | Subirse al puesto de pescado a mirar por las rendijas. | `espiar` | siempre | Ven quién hay dentro y que hay una puerta trasera. |
| 3 | Vamos a buscar la llave a casa de Tormund | Ir a buscar la llave a casa de Tormund. | `hacia-casa` | siempre | El pez es su sello: la llave estará en su casa. Los lobos les salen al paso. |
| 4 | Vamos a ver la barca | Ir a ver la barca. | `barca-helada` | salvo `visto-barca` |  |

### `candado-golpes` — Golpes en la noche

*Escena* · Lugar: Puerta principal del almacén · Posición: x 30 %, y 56 % · Pone marcas: `ruido`

Llegan desde: `almacen-cerrado`

**Narración** (leer en voz alta):
> Uno sujeta la cadena y otro descarga el pomo de un arma sobre el candado, una vez, otra, otra más. Saltan chispas, pero el hierro ni se mella. El estruendo rueda por toda la cala como un trueno. Dentro, la risita se convierte en carcajada. Y desde abajo, desde la arena, os responde otra cosa: un gruñido largo. A pocos pasos de la puerta os esperan unos ojos amarillos y unos lomos erizados de hielo.

**Para el máster:** Los lobos atacan junto a la puerta: los héroes pelean con la pared del almacén a la espalda. En el almacén ya saben que hay visitas: más adelante no habrá sorpresa.

**Sigue sin elegir →** `lobos`

### `espiar` — Desde el puesto de pescado

*Escena* · Lugar: Puesto de pescado junto al almacén · Posición: x 40 %, y 54 %

Llegan desde: `almacen-cerrado`

**Narración** (leer en voz alta):
> Trepáis con cuidado al puesto de pescado, entre las redes azules, y asomáis la cara por las rendijas anchas que quedan bajo el alero. Dentro hay toneles nuevos, marcados con un hueso pintado, que no son de Tormund. Al fondo, una figurilla verde del tamaño de un gato, iluminada de rojo, sopla un brasero, y sobre las cajas, algo grande, verde y húmedo acaricia una ballesta. Justo debajo de vosotros, en una mesa larga pegada a la pared, hay un plato de comida que no sabéis reconocer. Ninguno os ha visto. En la pared del fondo hay una puerta trasera, atrancada con un tablón: da al muelle de la grúa, al otro lado del almacén. Por ahí entran y salen.

**Para el máster:** Ya saben qué hay dentro (diablillo y rana con ballesta) y que hay una puerta trasera al muelle de la grúa, atrancada por dentro.

**Pregunta:** Ya sabéis quién hay dentro. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Vamos a buscar la llave a casa de Tormund | Ir a buscar la llave a casa de Tormund. | `hacia-casa` | siempre | Los lobos les salen al paso en la arena. |
| 2 | Rodeamos el almacén por si la puerta trasera cede desde fuera | Rodear el almacén por si la puerta trasera cede desde fuera. | `rodear-almacen` | siempre | Está atrancada por dentro; y los lobos los siguen por la orilla. |
| 3 | Vamos a ver la barca | Ir a ver la barca. | `barca-helada` | salvo `visto-barca` |  |

### `rodear-almacen` — La puerta de atrás

*Escena* · Lugar: Muelle de la grúa, detrás del almacén · Posición: x 38 %, y 14 %

Llegan desde: `espiar`

**Narración** (leer en voz alta):
> Rodeáis el almacén por la orilla oeste de la lengua de arena, pasando bajo el cobertizo de los barriles. Allí abajo, amarrada en la orilla, se mece la barca de Tormund, con un farol apagado en la proa. Subís al muelle de tablas de la parte de atrás, donde la grúa se alza cubierta de colmillos de hielo entre rollos de cuerda. La puerta trasera está atrancada por dentro: empujáis y el tablón ni se mueve, y al otro lado oís la risita aguda, que sigue a lo suyo. Al volver por la orilla, unas sombras flacas os esperan sobre la arena, junto a la pasarela: son lobos, y han olido vuestro rastro.

**Para el máster:** La puerta trasera está atrancada por dentro: sin la llave no entran. Al volver, los lobos les cortan el paso en la orilla oeste, junto a la pasarela: pelean con el agua a un lado. La barca solo la han visto de lejos: después pueden ir a examinarla.

**Sigue sin elegir →** `lobos`

### `hacia-casa` — La manada

*Escena* · Lugar: Playa nevada, camino del puente · Posición: x 53 %, y 64 %

Llegan desde: `almacen-cerrado`, `barca-helada`, `espiar`

**Narración** (leer en voz alta):
> Bajáis a la arena y cruzáis la playa hacia la casa de piedra. Ya veis el puente de tablas cuando un aullido os eriza la nuca. De entre los arbustos nevados salen unas siluetas flacas con el lomo erizado de hielo y os cierran el paso. Nadie entra en esa casa con una manada mordiéndole los talones.

**Para el máster:** Combate en la arena, entre la playa y el puente.

**Sigue sin elegir →** `lobos`

### `barca-helada` — La barca y la niebla

*Escena* · Lugar: Pasarela larga · Posición: x 8 %, y 39 % · Pone marcas: `visto-barca`

Llegan desde: `almacen-cerrado`, `espiar`, `llegada`

**Narración** (leer en voz alta):
> Cruzáis la pasarela ancha de tablas del oeste, resbalando sobre la escarcha, hasta su extremo, donde la barca de Tormund está amarrada contra la orilla de la lengua de arena. Tiene los remos dentro y huele a aceite; las cuerdas del amarre son nuevas. En la proa cuelga un farol de hierro, apagado y negro de hollín rojizo. Miráis al mar: la niebla que flota sobre el agua es tan espesa que no se ve la punta de un remo, y tan fría que muerde la cara. Nadie cruzaría eso a oscuras sin estrellarse contra las rocas del cabo. Y en la nieve de la orilla hay algo raro: huellas de pezuña, no de bota, que van y vienen entre la barca y el almacén. Alguien está usando la barca del viejo.

**Para el máster:** La barca es la única forma de llegar al faro, pero con esta niebla necesitan luz en el farol de proa, y la niebla helada apaga el fuego normal: solo sirve el fuego de diablo del brasero del almacén. Las huellas son del trovador (un sátiro), que usa la barca de Tormund para llevar de contrabando el aceite del almacén al faro.

**Pregunta:** Sin luz, la barca no cruzará la niebla. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Seguimos las huellas hasta el almacén | Seguir las huellas hasta el almacén. | `almacen-cerrado` | salvo `visto-almacen` |  |
| 2 | Intentamos encender el farol con nuestra piedra de chispa | Intentar encender el farol con vuestra yesca. | `romper-hielo` | siempre | La llama muere en la niebla, y mientras lo intentan llegan los lobos. |
| 3 | Vamos a la casa de Tormund a buscar respuestas | Ir a la casa de Tormund a buscar respuestas. | `hacia-casa` | siempre | Los lobos les salen al paso en la arena. |

### `romper-hielo` — Una llama que no prende

*Escena* · Lugar: Pasarela larga · Posición: x 14 %, y 58 %

Llegan desde: `barca-helada`

**Narración** (leer en voz alta):
> Sacáis la piedra de chispa y os agacháis junto al farol de proa. Saltan chispas, prende una llamita... y la niebla que sube del agua la apaga como un soplo. Otra vez. Y otra. Este frío no es natural: se come el fuego. Cuando levantáis la vista, ya es tarde: al otro extremo de la pasarela, unas siluetas flacas con espinas de hielo en el lomo os cierran la vuelta a la playa.

**Para el máster:** Pelean en la pasarela estrecha: como mucho dos héroes de frente, y los lobos llegan de uno en uno.

**Sigue sin elegir →** `lobos`

### `lobos` — Los lobos espinosos

*Combate* · Lugar: La cala · Posición: x 48 %, y 66 %

Llegan desde: `arbustos` (sigue), `candado-golpes` (sigue), `hacia-casa` (sigue), `puente-casa` (sigue), `rodear-almacen` (sigue), `romper-hielo` (sigue)

**Narración** (leer en voz alta):
> Son flacos, con las costillas marcadas bajo un pelaje pardo cubierto de escarcha, y del lomo les brotan espinas de hielo que tintinean al moverse. No cazan por hambre: huyen de algo que los ha echado de las montañas, y vosotros estáis en su camino. Gruñen, se separan y empiezan a rodearos, buscando al que se quede atrás. Desenvainad: la escarcha no os dejará buen apoyo.

**Combate:** Lobo Espinoso + Lobo Espinoso. Intentan rodear al héroe más alejado del grupo; todo está cubierto de hielo y resbala. *Despliegue:* Los lobos delante de los héroes, por el lado por el que llegaron; en el puente o la pasarela, uno detrás de otro.

**Tras el combate:**
> El último lobo se desploma y la cala vuelve a quedarse en silencio. Al mirarlos de cerca veis que tienen las patas en carne viva, como si hubieran corrido días enteros sin parar. Algo los echó de las montañas. Sus huellas vuelven a la maraña de arbustos: allí tenían la guarida, y ahora nadie la vigila. Hacia el otro lado, más allá del cobertizo del almacén, asoma una punta de arena con matas heladas, y entre ellas brilla el hierro de un pico de cavar. Ahora solo se oyen el viento, el mar contra los postes y la puerta de la casa de Tormund, que sigue golpeando, abierta.

**Pregunta:** Con la playa despejada, ¿adónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Cruzamos el puente hacia la casa de Tormund | Cruzar el puente hacia la casa de Tormund. | `casa` | siempre | La puerta abierta, la chimenea apagada… y algo en el dormitorio. |
| 2 | Subimos a ver el almacén | Subir a ver el almacén. | `almacen-tras-lobos` | salvo `visto-almacen` |  |
| 3 | Vamos a ver la barca | Ir a ver la barca. | `barca-tras-lobos` | salvo `visto-barca` |  |
| 4 | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 5 | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |

### `almacen-tras-lobos` — El candado del pez

*Escena* · Lugar: Puerta principal del almacén · Posición: x 29 %, y 53 % · Pone marcas: `visto-almacen`

Llegan desde: `barca-tras-lobos`, `cofre-oculto`, `lobos`, `pico`, `rastro`

**Narración** (leer en voz alta):
> Cruzáis la arena hasta la puerta principal del almacén, en la fachada que mira a la playa. Está cerrada con un candado de hierro del tamaño de un puño, con un pez grabado: el sello de Tormund. No cede. Por una rendija veis una lucecita roja junto a unos toneles marcados con un hueso pintado, y en lo alto de las cajas, algo verde y enorme que acaricia una ballesta. Si os ha visto, no lo demuestra. Al fondo, una puerta trasera atrancada con un tablón da al muelle de la grúa.

**Para el máster:** Sin la llave no entran. Ya saben qué hay dentro y que hay una puerta trasera, atrancada por dentro.

**Pregunta:** El almacén está cerrado. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Vamos a buscar la llave a casa de Tormund | Ir a buscar la llave a casa de Tormund. | `casa` | siempre | El pez es su sello: la llave estará en su casa. |
| 2 | Vamos a ver la barca | Ir a ver la barca. | `barca-tras-lobos` | salvo `visto-barca` |  |
| 3 | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 4 | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 5 | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` o `llave` | Quedó sin cavar: encuentran el cofre oculto. |

### `barca-tras-lobos` — La barca y la niebla

*Escena* · Lugar: Pasarela larga · Posición: x 8 %, y 39 % · Pone marcas: `visto-barca`

Llegan desde: `almacen-tras-lobos`, `cofre-oculto`, `lobos`, `pico`, `rastro`

**Narración** (leer en voz alta):
> Cruzáis la pasarela ancha de tablas del oeste hasta su extremo, donde la barca de Tormund está amarrada contra la orilla de la lengua de arena. Tiene los remos dentro y huele a aceite; las cuerdas del amarre son nuevas. En la proa cuelga un farol de hierro, apagado y negro de hollín rojizo. Miráis al mar: la niebla que flota sobre el agua es tan espesa que no se ve la punta de un remo, y tan fría que muerde la cara. Nadie cruzaría eso a oscuras sin estrellarse contra las rocas del cabo. Y en la nieve de la orilla hay algo raro: huellas de pezuña, no de bota, que van y vienen entre la barca y el almacén. Alguien está usando la barca del viejo.

**Para el máster:** La barca es la única forma de llegar al faro, pero con esta niebla necesitan luz en el farol de proa, y la niebla helada apaga el fuego normal: solo sirve el fuego de diablo del brasero del almacén. Las huellas son del trovador (un sátiro), que usa la barca de Tormund para llevar de contrabando el aceite del almacén al faro.

**Pregunta:** Sin luz, la barca no cruzará la niebla. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Vamos a la casa de Tormund a buscar respuestas | Ir a la casa de Tormund a buscar respuestas. | `casa` | siempre | Quizá allí haya respuestas. |
| 2 | Seguimos las huellas hasta el almacén | Seguir las huellas hasta el almacén. | `almacen-tras-lobos` | salvo `visto-almacen` |  |
| 3 | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 4 | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 5 | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` o `llave` | Quedó sin cavar: encuentran el cofre oculto. |

### `rastro` — El gorro de Tormund

*Escena* · Lugar: Arbustos nevados · Posición: x 30 %, y 77 % · Pone marcas: `rastro`

Llegan desde: `almacen-tras-lobos`, `barca-con-llave`, `barca-tras-lobos`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `lobos`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Sin la manada, apartáis las ramas y os metéis hasta el fondo de la maraña. Aquí tenían la guarida: nieve aplastada, huesos de pescado y, enganchado en una rama, un gorro de lana rígido de escarcha. Es de Tormund; lleva bordado un pececito. A un paso, la nieve está derretida en un gran círculo negro que apesta a azufre, y dentro quedan las marcas de unas botas puntiagudas y el rastro de unos talones arrastrados. Fuera del círculo no hay ninguna otra huella. Quien se llevó al pescador no se fue andando.

**Para el máster:** Primera pista del Hechicero Demoníaco: abrió aquí un portal y se llevó a Tormund por él. El chubasquero quemado del almacén lo confirmará.

**Pregunta:** Tormund no se fue por su pie. ¿Adónde vais ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Cruzamos el puente hacia la casa de Tormund | Cruzar el puente hacia la casa de Tormund. | `casa` | salvo `llave` | Quizá dejó algo dicho en casa. |
| 2 | Subimos a ver el almacén | Subir a ver el almacén. | `almacen-tras-lobos` | salvo `visto-almacen` o `llave` |  |
| 3 | Vamos a ver la barca | Ir a ver la barca. | `barca-tras-lobos` | salvo `visto-barca` o `llave` |  |
| 4 | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` o `llave` | Junto al pico hay algo enterrado. |
| 5 | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` o `llave` | Quedó sin cavar: encuentran el cofre oculto. |
| 6 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | si `llave`; salvo `ruido` |  |
| 7 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` y `llave` | Los esperan: no hay sorpresa. |
| 8 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta` y `llave`; salvo `ruido` | Atacan por sorpresa. |
| 9 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` y `llave` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 10 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | si `llave`; salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 11 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca` y `llave`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 12 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | si `llave`; salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 13 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | si `llave`; salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 14 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | si `llave`; salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 15 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | si `llave`; salvo `pico` | Junto al pico hay algo enterrado. |
| 16 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico` y `llave`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `casa` — La casa de piedra

*Combate* · Lugar: Casa de Tormund · Posición: x 89 %, y 65 %

Llegan desde: `almacen-tras-lobos`, `barca-tras-lobos`, `cofre-oculto`, `lobos`, `pico`, `rastro`

**Narración** (leer en voz alta):
> Cruzáis el puente de tablas, subís al rellano de madera y seguís las tablas hasta la puerta principal, en el costado de la casa. Entráis. La chimenea de la sala lleva días apagada. En la encimera, junto a ella, hay cuencos con sopa hecha hielo, y junto a la mesa redonda, un taburete volcado, como si Tormund se hubiera levantado de golpe para mirar algo por la ventana. En el dormitorio del fondo, la cama de la manta azul está deshecha. Unas marcas finas y largas suben por la pared de piedra hasta las vigas, donde algo tensa despacio los hilos de una telaraña cubierta de escarcha. No está sola: de la chimenea apagada sale flotando una calavera envuelta en llamas.

**Combate:** Tarántula Gigante + Calavera Ardiente. Ataca desde las vigas; el primer héroe que entre al dormitorio queda en su alcance. *Despliegue:* Tarántula en las vigas del dormitorio, al sur de la casa; los héroes entran desde la sala. La Calavera Ardiente sale de la chimenea de la sala.

**Tras el combate:**
> La calavera ardiente se estrella contra la pared y se apaga. La tarántula cae entre sus propios hilos y la casa queda en silencio. De un clavo junto a la cama, envuelto en telaraña, descolgáis el cinturón de Tormund. En el llavero falta la llave grande, marcada con un pez como su sello: la de su almacén. Recobráis el aliento en la habitación del viejo, junto a la cama de la manta azul. Al otro lado de la puerta, en la sala, la mesa redonda sigue con el taburete volcado y un montón de papeles encima, como si alguien se hubiera levantado a toda prisa.

**Pregunta:** La tarántula ha caído. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Nos acercamos a la mesa redonda a ver qué son esos papeles | Acercarse a la mesa redonda a ver qué son esos papeles. | `mesa-tormund` | siempre | Encuentran el cuaderno de Tormund. |
| 2 | Registramos la habitación de Tormund | Registrar la habitación de Tormund. | `habitacion` | salvo `habitacion` | Encuentran provisiones: ganan 1 comida. |

### `cuaderno` — El cuaderno de Tormund

*Enigma* · Lugar: Mesa redonda del salón · Posición: x 95.5 %, y 39.5 %

Llegan desde: `habitacion`, `mesa-tormund`, `registro-en-vano` (sigue)

**Narración** (leer en voz alta):
> Os sentáis a la mesa redonda con el cuaderno abierto entre todos. La última página está llena de letras sin sentido, escritas con prisa y apretando tanto que la pluma rasgó el papel. En la tapa hay un dial de madera con dos anillos de letras. Tormund no os lo puso fácil, pero os dejó una ayuda: la palabra que más le obsesionaba en sus últimos días: el faro.

**Para el máster:** Abrid el enigma: el equipo tiene 3 intentos. Volved a esta carta cuando lo resuelvan o se queden sin intentos. Si fallan, no hay atajo: la llave solo la encuentran haciendo una ofrenda de sangre al cuaderno.

**Enigma** `cipher` «El cuaderno de Tormund». Respuesta: `CHIMENEA`. Si lo resuelven: Leéis la nota: los de hueso guardan aceite para el faro en el almacén, y la llave está en la chimenea. La sacáis de entre la ceniza sin hacer ruido. Entre las hojas aparece además una moneda helada con una calavera de pequeños cuernos grabada. Si fallan: No entendéis la nota. Pero en el reverso de la tapa, junto al dial, hay rayada una inscripción bajo una costra de escarcha azul: «Lo que la cabeza no abre, la sangre lo abre». Solo queda una ofrenda de sangre.

**Pregunta:** ¿Lo habéis descifrado?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí: sabemos dónde escondió la llave | Sí, ya sabéis dónde escondió la llave. | `llave-silencio` | salvo `registro-en-vano` | La sacan sin hacer ruido. |
| 2 | Sí: sabemos dónde escondió la llave | Sí, ya sabéis dónde escondió la llave. | `llave-tras-destrozo` | si `registro-en-vano` | La sacan de la chimenea; el ruido del registro ya se oyó. |
| 3 | No: se acabaron los intentos y solo queda la ofrenda de sangre | No: se acabaron los intentos y solo queda la ofrenda de sangre. | `ofrenda-sangre` | siempre | El cuaderno pide sangre: cada héroe pierde 2 de vida (nadie baja de 1) y la página se abre. |

### `llave-silencio` — La llave en la ceniza

*Escena* · Lugar: Chimenea de la casa · Posición: x 82 %, y 30 % · Pone marcas: `llave`

Llegan desde: `cuaderno`

**Narración** (leer en voz alta):
> Leéis la nota de Tormund: «Los de hueso guardan aceite para el faro en mi almacén. La llave duerme en la chimenea; que no la encuentren». Os acercáis a la chimenea apagada, metéis la mano entre la ceniza fría y tocáis hierro: una llave grande con un pez grabado, el sello de Tormund: la del candado de su almacén. Al cerrar el cuaderno se desliza de entre sus hojas una moneda helada, tan fría que quema, con una calavera de pequeños cuernos grabada. La sacáis sin hacer el menor ruido; fuera solo se oye el mar. Por la puerta de atrás de la casa, al otro lado del patio de tierra, veis una roca alta que se asoma al canal: desde arriba se tiene que ver la espalda del almacén.

**Para el máster:** Tienen la llave del almacén y una moneda helada con una calavera con cuernos grabada (el sello del Hechicero). La sacan sin ruido. Si no tienen la marca de ruido, en el almacén todavía pueden sorprenderlos; si ya golpearon el candado, los esperan.

**Pregunta:** Con la llave en la mano, ¿qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | salvo `ruido` |  |
| 2 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 3 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 4 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 5 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 6 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 7 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 8 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 9 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 10 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 11 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `registro-en-vano` — Registro en vano

*Escena* · Lugar: Casa de Tormund · Posición: x 86 %, y 46 % · Pone marcas: `ruido`

Llegan desde: `habitacion`, `mesa-tormund`

**Narración** (leer en voz alta):
> Dejáis el cuaderno sobre la mesa redonda y os lanzáis a por la casa. Volcáis los cajones de la encimera, rajáis el colchón de la cama de la manta azul y levantáis las tablas sueltas del suelo. Nada. Ni rastro de la llave. El estrépito ha resonado por toda la cala, y al asomaros a la ventana veis que la lucecita roja del almacén se ha apagado. Jadeando entre el destrozo, volvéis la vista al cuaderno, que sigue abierto sobre la mesa. Tormund escondió la llave y solo lo dijo en esa página. No queda otra: hay que descifrarla.

**Para el máster:** Registrar la casa no da la llave: Tormund la escondió en la chimenea, el único sitio que no tocan. El ruido ya está hecho (en el almacén los esperarán). Ahora tienen que resolver el enigma.

**Sigue sin elegir →** `cuaderno`

### `llave-tras-destrozo` — La llave en la ceniza

*Escena* · Lugar: Chimenea de la casa · Posición: x 82 %, y 30 % · Pone marcas: `llave`

Llegan desde: `cuaderno`

**Narración** (leer en voz alta):
> Leéis la nota: los de hueso guardan aceite para el faro en el almacén, y la llave duerme en la chimenea. La chimenea: el único rincón de la casa que no habíais tocado. Metéis la mano entre la ceniza fría y tocáis hierro: una llave grande con un pez grabado: la del candado del almacén de Tormund. Entre las hojas del cuaderno aparece además una moneda helada con una calavera de pequeños cuernos grabada. Por la puerta de atrás de la casa, al otro lado del patio de tierra, veis una roca alta que se asoma al canal: desde arriba se tiene que ver la espalda del almacén.

**Para el máster:** Tienen la llave y la moneda helada con la calavera con cuernos (el sello del Hechicero), pero el registro hizo ruido: en el almacén ya los esperan.

**Pregunta:** Con la llave en la mano, ¿qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | salvo `ruido` |  |
| 2 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 3 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 4 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 5 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 6 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 7 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 8 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 9 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 10 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 11 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `ofrenda-sangre` — La ofrenda de sangre

*Escena* · Lugar: Mesa redonda del salón · Posición: x 95.5 %, y 39.5 %

Llegan desde: `cuaderno`

**Narración** (leer en voz alta):
> Los intentos se agotan y la página sigue siendo un revoltijo de letras. Alguien cierra el cuaderno con rabia y entonces lo veis: en el reverso de la tapa, junto al dial, hay una inscripción rayada con prisa bajo una costra de escarcha azul. «Lo que la cabeza no abre, la sangre lo abre». Tormund no se fiaba ni de su propia clave: dejó otra forma de abrir la página, para quien estuviera dispuesto a pagarla. No queda otro camino: hay que hacer una ofrenda de sangre. Sacáis un cuchillo, lo pasáis por la palma y dejáis caer las gotas sobre la página.

**Para el máster:** Ofrenda de sangre: cada héroe pierde 2 de vida (nadie baja de 1). Sin la ofrenda la página no se abre.

**Sigue sin elegir →** `pagina-de-sangre`

### `pagina-de-sangre` — La página se abre

*Escena* · Lugar: Chimenea de la casa · Posición: x 82 %, y 30 % · Pone marcas: `llave`

Llegan desde: `ofrenda-sangre` (sigue)

**Narración** (leer en voz alta):
> La sangre no se escurre: se hunde en el papel como en arena seca. La escarcha azul se deshace, las letras tiemblan, se arrastran por la página y se ordenan solas, hasta que podéis leer la nota de Tormund: los de hueso guardan aceite para el faro en el almacén, y la llave duerme en la chimenea. Corréis a la chimenea apagada, metéis la mano entre la ceniza fría y tocáis hierro: una llave grande con un pez grabado: la del candado del almacén de Tormund. Entre las hojas aparece además una moneda helada con una calavera de pequeños cuernos grabada. Os escuece la palma, pero la tenéis. Por la puerta de atrás de la casa, al otro lado del patio de tierra, veis una roca alta que se asoma al canal: desde arriba se tiene que ver la espalda del almacén.

**Para el máster:** Tienen la llave y la moneda helada con la calavera con cuernos (el sello del Hechicero), pagadas con sangre. Si antes registraron la casa a golpes, en el almacén ya los esperan.

**Pregunta:** Con la llave en la mano, ¿qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | salvo `ruido` |  |
| 2 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 3 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 4 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 5 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 6 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 7 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 8 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 9 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 10 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 11 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `barca-con-llave` — La barca sin luz

*Escena* · Lugar: Pasarela larga · Posición: x 8 %, y 39 % · Pone marcas: `visto-barca`

Llegan desde: `barca-con-llave`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Cruzáis la playa y la pasarela ancha del oeste hasta su extremo, donde la barca de Tormund está amarrada contra la orilla de la lengua de arena. No tiene candado ni cadena: la llave no sirve aquí. Tiene los remos dentro, huele a aceite y las cuerdas del amarre son nuevas. En la nieve hay huellas de pezuña, no de bota, que van y vienen entre la barca y el almacén: alguien la está usando. En la proa cuelga un farol de hierro, apagado y negro de hollín rojizo, y mar adentro la niebla es tan espesa que no se ve la punta de un remo. Al volveros, veis un hilo de humo rojizo que sale del tejado del almacén sin que el viento lo tuerza. La niebla lo envuelve y no consigue deshacerlo: lo que arde ahí dentro puede con ella.

**Para el máster:** La barca es la única forma de llegar al faro y necesita luz en el farol de proa; la niebla helada apaga el fuego normal: solo sirve el fuego de diablo del brasero del almacén. Las huellas son del trovador (un sátiro), que usa la barca para llevar el aceite al faro.

**Pregunta:** En el almacén hay fuego, y es justo lo que le falta al farol de la barca. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Vamos al almacén a por ese fuego | Ir al almacén a por ese fuego. | `almacen-puerta` | salvo `ruido` |  |
| 2 | Vamos al almacén a por ese fuego | Ir al almacén a por ese fuego. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 3 | Volvemos a la casa a por brasas y probamos a encender el farol con ellas | Volver a la casa a por brasas y probar a encender el farol con ellas. | `brasas-fallidas` | salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 4 | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 5 | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 6 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | salvo `ruido` |  |
| 7 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 8 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 9 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 10 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 11 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 12 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 13 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 14 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 15 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 16 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `chimenea` — Calor prestado

*Escena* · Lugar: Chimenea de la casa · Posición: x 82 %, y 30 % · Pone marcas: `chimenea`, `ruido`

Llegan desde: `barca-con-llave`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Os reunís ante la chimenea de Tormund y la encendéis con lo poco que queda en la leñera. En las brasas calentáis la sopa helada de los cuencos de la encimera y la repartís: el calor os devuelve los dedos y el ánimo. Pero el humo sube recto por la chimenea de piedra, y cualquiera que mire desde el almacén sabrá que estáis aquí.

**Para el máster:** Cada héroe recupera 1 de vida (la sopa caliente de Tormund). El humo los delata: en el almacén no habrá sorpresa.

**Pregunta:** Con el calor en el cuerpo, ¿qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | salvo `ruido` |  |
| 2 | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 3 | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 4 | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 5 | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 6 | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 7 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | salvo `ruido` |  |
| 8 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 9 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 10 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 11 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 12 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 13 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 14 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 15 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 16 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 17 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `brasas-fallidas` — Brasas que se apagan

*Escena* · Lugar: Pasarela larga · Posición: x 8 %, y 40 % · Pone marcas: `intento-brasas`, `chimenea`, `ruido`

Llegan desde: `barca-con-llave`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> En la chimenea de Tormund aviváis el fuego hasta que el humo sube espeso sobre la cala: desde el almacén tienen que verlo. Llenáis un caldero de hierro con las mejores brasas. Salís con él envuelto en mantas, cruzáis el puente y corréis por la playa hasta la barca. Pero en cuanto acercáis las brasas al farol de proa, la niebla que sube del agua las envuelve y se apagan, una tras otra, hasta quedar en ceniza gris y fría. Esta niebla no es natural: se come el fuego. Al otro lado, del tejado del almacén sube un hilo de humo rojo que ni el viento tuerce ni la niebla apaga. Ese es el fuego que necesitáis.

**Para el máster:** El fuego normal no sirve: solo el brasero del diablillo aguanta esta niebla. Si no habían encendido antes la chimenea, recuperan 1 de vida cada uno. El humo los ha delatado.

**Pregunta:** Solo el fuego del almacén aguanta este frío. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Vamos al almacén a por ese fuego | Ir al almacén a por ese fuego. | `almacen-puerta` | salvo `ruido` |  |
| 2 | Vamos al almacén a por ese fuego | Ir al almacén a por ese fuego. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 3 | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 4 | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 5 | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 6 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | salvo `ruido` |  |
| 7 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 8 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 9 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 10 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 11 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 12 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 13 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 14 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 15 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 16 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `vigilar` — Ojos desde la roca alta

*Escena* · Lugar: Peñasco detrás de la casa · Posición: x 66 %, y 16.5 % · Pone marcas: `trasera-abierta`

Llegan desde: `barca-con-llave`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Vais a la parte de atrás de la casa de Tormund, cruzáis el patio de tierra y trepáis a la roca alta que cuelga sobre el canal. Desde allí arriba se ve toda la cala: el canal azul, la playa y, por detrás del almacén, el muelle de la grúa. Os tumbáis en la nieve y esperáis. Pasa un buen rato. Entonces se abre una puerta en la trasera del almacén y sale al muelle una figurilla verde del tamaño de un gato, con un brasero humeante entre las manos. Sacude las cenizas al agua, mira a un lado y a otro, se ríe sola y vuelve a meterse dentro… sin atrancar la puerta. Esa puerta ha quedado abierta para quien llegue por la orilla.

**Para el máster:** La puerta trasera del muelle de la grúa ha quedado sin atrancar: pueden rodear por la orilla oeste y entrar por ahí.

**Pregunta:** La puerta trasera ha quedado sin atrancar. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Vamos a la puerta principal con la llave | Ir a la puerta principal con la llave. | `almacen-puerta` | salvo `ruido` |  |
| 2 | Vamos a la puerta principal con la llave | Ir a la puerta principal con la llave. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 3 | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 4 | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 5 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | salvo `ruido` |  |
| 6 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` | Los esperan: no hay sorpresa. |
| 7 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Atacan por sorpresa. |
| 8 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 9 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 10 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 11 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 12 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 13 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 14 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | salvo `pico` | Junto al pico hay algo enterrado. |
| 15 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `almacen-puerta` — El candado cede

*Escena* · Lugar: Puerta principal del almacén · Posición: x 29 %, y 53 % · Pone marcas: `visto-almacen`

Llegan desde: `barca-con-llave`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Subís el escalón de la puerta principal del almacén. La llave de Tormund gira en el candado del pez, que cede con un chasquido sordo. Empujáis la puerta un palmo y os asomáis. Las cajas del viejo están reventadas y sus redes, apartadas en un rincón para dejar sitio a una hilera de toneles nuevos marcados con un hueso pintado. Al fondo, junto a la puerta trasera, una figurilla verde del tamaño de un gato sopla un brasero mientras mordisquea una raspa de pescado: un diablillo flaco y hambriento. Sobre las cajas del centro, una rana enorme y verde dormita abrazada a una ballesta. Ninguno mira hacia la puerta.

**Para el máster:** Nadie los ha oído: todavía pueden elegir cómo entrar. El diablillo guarda el fuego del brasero para el trovador y está muerto de hambre; la rana vigila los toneles. Solo pueden entrar por detrás si vieron desde la roca alta que la puerta trasera quedó sin atrancar.

**Pregunta:** Todavía no os han visto. ¿Cómo entráis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Abrimos de una patada y entramos de golpe por la puerta principal | Abrir de una patada y entrar de golpe por la puerta principal. | `almacen-frente` | siempre | La patada alerta a la rana: dispara primero. |
| 2 | Cerramos sin ruido y rodeamos hasta la puerta trasera, que quedó sin atrancar | Cerrar sin ruido y rodear hasta la puerta trasera, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta`; salvo `ruido` | Los pillan de espaldas: atacan por sorpresa. |
| 3 | Nos dejamos ver y le ofrecemos una ración de comida al diablillo hambriento | Dejaros ver y ofrecer una ración de comida al diablillo hambriento. | `almacen-comida` | siempre | Gastan 1 comida. El diablillo habla con la boca llena… hasta que la rana despierta. |

### `almacen-frente` — De frente

*Escena* · Lugar: Puerta del almacén · Posición: x 30 %, y 48 %

Llegan desde: `almacen-puerta-esperados`, `almacen-puerta`

**Narración** (leer en voz alta):
> Decidís entrar de frente, sin rodeos. Abrís la puerta de una patada y avanzáis entre las cajas reventadas con las armas por delante. El olor a pescado podrido y a brasa os llega antes que la luz. El golpe retumba y, en cuanto asoma el primero de vosotros, la rana enorme ya dispara desde lo alto de las cajas. Junto al brasero, el diablillo suelta una risita aguda y agarra su brasero con las manos desnudas. Ya no hay marcha atrás: el almacén entero se os echa encima.

**Para el máster:** La patada alerta a la rana: dispara primero desde las cajas.

**Sigue sin elegir →** `almacen-combate`

### `almacen-grua` — Por la puerta de atrás

*Escena* · Lugar: Muelle de la grúa · Posición: x 38 %, y 14 %

Llegan desde: `almacen-puerta`, `barca-con-llave`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Cruzáis la arena y rodeáis el almacén por la orilla oeste, pegados a la madera del cobertizo de los barriles, mientras el agua helada os lame las botas. Subís al muelle de atrás, donde el esqueleto de la grúa se alza cubierto de colmillos de hielo. Las tablas heladas resbalan y contenéis el aliento a cada paso. La puerta trasera sigue sin atrancar. La empujáis un dedo y veis, a un palmo, la espalda del diablillo soplando su brasero y, más allá, la rana dormitando sobre las cajas. Ninguno se ha girado. Es ahora o nunca.

**Para el máster:** Atacan primero, pero las tablas heladas resbalan: cada héroe tira d20 y con 8 o menos empieza el combate tumbado.

**Sigue sin elegir →** `almacen-combate`

### `almacen-grua-esperados` — Os estaban esperando

*Escena* · Lugar: Muelle de la grúa · Posición: x 38 %, y 14 %

Llegan desde: `almacen-puerta-esperados`, `barca-con-llave`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Rodeáis el almacén por la orilla oeste y subís al muelle de atrás, junto a la grúa. La puerta trasera está entornada. Os asomáis despacio… y una cabeza verde y enorme os sonríe desde lo alto de las cajas, con la ballesta ya tensada. A su lado, el diablillo aplaude dando saltitos: llevan un buen rato esperándoos.

**Para el máster:** Sin sorpresa: la rana dispara primero al que asome. Entrando por detrás, el brasero queda a mano: si alguien lo vuelca, el diablillo pierde su primer turno.

**Sigue sin elegir →** `almacen-combate`

### `almacen-comida` — Pan para el diablillo

*Escena* · Lugar: Puerta del almacén · Posición: x 32 %, y 49 % · Pone marcas: `sabe-niebla`

Llegan desde: `almacen-puerta-esperados`, `almacen-puerta`

**Narración** (leer en voz alta):
> Bajáis un poco las armas y le tendéis pan al diablillo. Os mira con desconfianza, pero el hambre puede más: corre hasta vosotros y lo devora a dentelladas, soltando migas y chispas. Con la boca llena os cuenta que él solo cuida el fuego, que el músico de las pezuñas viene cada noche al caer la niebla, desde que el viejo no está: carga el aceite en la barca del viejo, enciende el farol con sus brasas y cruza la niebla hasta el faro, cantando canciones sobre un señor con cara de calavera. Abrís la boca para preguntar más, pero un croar furioso os corta: desde lo alto de las cajas, la rana, harta de tanta charla, levanta su ballesta.

**Para el máster:** Gastan 1 comida. Ya saben que el músico de las pezuñas (el sátiro trovador) vendrá al caer la niebla a por el aceite, y que usa la barca de Tormund y el fuego del diablillo para llevarlo al faro.

**Pregunta:** La rana os apunta desde lo alto de las cajas. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Cargamos contra la rana a pecho descubierto | Cargar contra la rana a pecho descubierto. | `almacen-combate` | siempre | La rana dispara primero al que corra delante. |
| 2 | Nos cubrimos tras las cajas y esperamos a que gaste el disparo | Cubriros tras las cajas y esperar a que gaste el disparo. | `almacen-combate` | siempre | Nadie recibe el primer disparo, pero pierden su primer movimiento. |
| 3 | Le damos otra ración al diablillo para tenerlo entretenido mientras peleamos con la rana | Dar otra ración al diablillo para tenerlo entretenido mientras peleáis con la rana. | `almacen-combate` | siempre | Gastan otra comida: el diablillo se pone a comer y no actúa en su primer turno. La rana dispara igual. |

### `almacen-combate` — Ballesta y brasas

*Combate* · Lugar: Dentro del almacén · Posición: x 33 %, y 32 %

Llegan desde: `almacen-comida`, `almacen-frente` (sigue), `almacen-grua-esperados` (sigue), `almacen-grua` (sigue)

**Narración** (leer en voz alta):
> Las redes congeladas crujen, los toneles ruedan y el almacén se llena de chispas. La rana salta de caja en caja buscando un buen ángulo para su ballesta, y el diablillo corre de un lado a otro con su brasero, riendo, intentando prender todo lo que arde.

**Combate:** Diablillo del Fogón + Rana Ballestera. La rana dispara desde las cajas; el diablillo prende las redes si se le deja libre. *Despliegue:* Diablillo junto a su brasero, al fondo cerca de la puerta trasera; rana sobre las cajas del centro.

**Tras el combate:**
> El diablillo cae junto a su brasero con un último chisporroteo, y la rana se desploma de las cajas sobre las redes. El brasero sigue ardiendo con unas llamas rojas y quietas que no se tuercen ni con el viento: fuego de diablo, de ese que no se apaga. Junto a la entrada, en una mesa larga, queda un plato de comida que no sabéis reconocer. Sobre un tonel encontráis una hoja de carga con un hueso pintado: «Cada noche, con la niebla: el trovador carga el aceite en la barca del viejo, enciende el farol con el fuego del brasero, el único que aguanta la niebla, y lo lleva al faro». Por las rendijas veis que la niebla del mar ya avanza hacia la cala. El trovador no tardará.

**Para el máster (tras el combate):** Ya tienen el fuego para el farol de la barca. El trovador (sátiro con un gato hachero), que usa la barca de Tormund para pasar el aceite al faro, llegará con la niebla.

**Pregunta:** Tenéis el fuego y sabéis que el trovador viene. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Llevamos ya el brasero a la barca, aunque el trovador pueda encontrarnos allí | Llevar ya el brasero a la barca, aunque el trovador pueda encontraros allí. | `barca-deshielo` | siempre | Mientras encienden el farol, la niebla se espesa y el trovador los encuentra en su barca. |
| 2 | Nos escondemos entre las cajas para tenderle una emboscada al trovador | Esconderos entre las cajas para tender una emboscada al trovador. | `emboscada` | siempre | Le tienden una emboscada: atacan primero. |
| 3 | Registramos el almacén antes de que llegue el trovador | Registrar el almacén antes de que llegue el trovador. | `almacen-registro` | salvo `almacen-registro` |  |
| 4 | Nos acercamos a mirar esa comida tan rara de la mesa | Acercarse a mirar esa comida tan rara de la mesa. | `sushi` | salvo `sushi` | Es el sushi que nadie sabe qué hace. |

### `almacen-registro` — Toneles con un hueso

*Escena* · Lugar: Dentro del almacén · Posición: x 40 %, y 28 %

Llegan desde: `almacen-combate`, `sushi-probado`, `sushi`

**Narración** (leer en voz alta):
> Revolvéis el almacén a toda prisa. Los toneles nuevos están llenos de un aceite espeso que huele a pescado y a algo más, dulce y frío; todos llevan el mismo hueso pintado. Bajo las redes de Tormund, donde el diablillo no supo buscar, encontráis pan duro y pescado seco, y, colgado de un clavo, el chubasquero del viejo, con el hombro quemado en un cerco negro que apesta a azufre. Fuera, la niebla empieza a subir del mar.

**Para el máster:** Ganan 1 comida. El aceite es para la llama azul del faro (capítulo II). La quemadura es de magia: alguien se llevó a Tormund.

**Pregunta:** La niebla sube. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Llevamos ya el brasero a la barca, aunque el trovador pueda encontrarnos allí | Llevar ya el brasero a la barca, aunque el trovador pueda encontraros allí. | `barca-deshielo` | siempre | El trovador los encuentra en la pasarela. |
| 2 | Nos escondemos entre las cajas para tenderle una emboscada al trovador | Esconderos entre las cajas para tender una emboscada al trovador. | `emboscada` | siempre | Le tienden una emboscada: atacan primero. |
| 3 | Nos acercamos a mirar esa comida tan rara de la mesa | Acercarse a mirar esa comida tan rara de la mesa. | `sushi` | salvo `sushi` | Es el sushi que nadie sabe qué hace. |

### `barca-deshielo` — El farol y el trovador

*Combate* · Lugar: Pasarela larga y barca · Posición: x 8 %, y 44 % · Pone marcas: `barca-suelta`

Llegan desde: `almacen-combate`, `almacen-registro`, `sushi-probado`, `sushi`

**Narración** (leer en voz alta):
> Cargáis el brasero del diablillo hasta la barca y metéis unas brasas en el farol de proa. Prende una llama roja, quieta, que la niebla no consigue apagar. Entonces la niebla se espesa de golpe, y por la pasarela ancha llegan unas notas de laúd. Un sátiro avanza sobre las tablas escoltado por un gato guerrero con un hacha en cada mano. Lleva al cuello un amuleto de hueso. Se detiene al veros en su barca y sonríe con dientes afilados: canta que cada noche cruza la niebla con ese aceite para el señor de la calavera, que allá arriba, en el faro, el viejo pescador ya empuja la rueda de la llama, que su señor le prometió una corona de escarcha, y que esa barca y ese fuego son suyos.

**Combate:** Sátiro Trovador + Gato Hachero. Su música azuza al gato; callar al sátiro primero corta sus efectos. Si el gato vuelca el farol, hay que volver a encenderlo con el brasero. *Despliegue:* Sátiro y gato llegando por la pasarela ancha del oeste; los héroes junto a la barca, con el agua a la espalda.

**Tras el combate:**
> Cuando el último acorde se apaga, el sátiro cae de rodillas sobre las tablas y el gato huye bufando hacia las rocas. Al cuello del trovador cuelga un amuleto de hueso tallado con la forma de un faro y una llama azul; está helado y late débilmente, como un corazón. Os lo guardáis. A vuestra espalda, el farol de proa sigue ardiendo rojo entre la niebla: con esa luz, la barca de Tormund puede cruzar hasta el faro.

**Pregunta:** El farol de la barca arde en la niebla. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Volvemos a la taberna y zarpamos al alba | Volver a la taberna y zarpar al alba. | `fin` | siempre |  |
| 2 | Registramos al sátiro antes de irnos | Registrar al sátiro antes de iros. | `zurron` | salvo `zurron` |  |
| 3 | Echamos al mar el aceite del almacén para que no llegue al faro | Echar al mar el aceite del almacén para que no llegue al faro. | `aceite` | salvo `aceite` | Sin ese aceite, la llama azul del faro flaqueará. |
| 4 | Registramos el almacén antes de irnos | Registrar el almacén antes de iros. | `almacen-registro-despues` | salvo `almacen-registro` |  |

### `emboscada` — Emboscada en la niebla

*Combate* · Lugar: Dentro del almacén · Posición: x 33 %, y 40 %

Llegan desde: `almacen-combate`, `almacen-registro`, `sushi-probado`, `sushi`

**Narración** (leer en voz alta):
> Tapáis el brasero con un caldero volcado para que su resplandor no os delate, os escondéis entre las cajas y los toneles y esperáis con las armas en la mano. La niebla entra por las rendijas como leche derramada. Entonces llegan unas notas de laúd, cada vez más cerca, y unos cascos sobre el escalón de la entrada. Un sátiro con un amuleto de hueso al cuello asoma por la puerta principal, escoltado por un gato guerrero con un hacha en cada mano, canturreando sobre un señor con cara de calavera que le prometió una corona de escarcha, y sobre un viejo pescador que allá en el faro empuja una rueda sin descanso. No mira a los lados: viene a por su aceite, para cargarlo en la barca del viejo como cada noche.

**Combate:** Sátiro Trovador + Gato Hachero. Su música azuza al gato; callar al sátiro primero corta sus efectos. *Despliegue:* Sátiro y gato en la puerta principal, en la pared sur del almacén; los héroes, escondidos entre las cajas, atacan primero.

**Tras el combate:**
> El sátiro cae sobre sus propios toneles y el laúd rueda por el suelo. El gato huye bufando hacia la playa. Al cuello del trovador cuelga un amuleto de hueso tallado con la forma de un faro y una llama azul; está helado y late débilmente, como un corazón. Os lo guardáis. Bajo el caldero, el brasero del diablillo sigue ardiendo, esperando.

**Pregunta:** El trovador ha caído. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Llevamos el brasero a la barca para encender su farol | Llevar el brasero a la barca para encender su farol. | `barca-libre` | siempre |  |
| 2 | Registramos al sátiro | Registrar al sátiro. | `zurron-almacen` | salvo `zurron` |  |
| 3 | Echamos al mar el aceite del almacén para que no llegue al faro | Echar al mar el aceite del almacén para que no llegue al faro. | `aceite` | salvo `aceite` | Sin ese aceite, la llama azul del faro flaqueará. |
| 4 | Nos acercamos a mirar esa comida tan rara de la mesa | Acercarse a mirar esa comida tan rara de la mesa. | `sushi` | salvo `sushi` | Es el sushi que nadie sabe qué hace. |
| 5 | Registramos el almacén antes de irnos | Registrar el almacén antes de iros. | `almacen-registro-despues` | salvo `almacen-registro` |  |

### `barca-libre` — Luz en la niebla

*Escena* · Lugar: Barca de Tormund · Posición: x 8 %, y 38 % · Pone marcas: `barca-suelta`

Llegan desde: `aceite`, `almacen-registro-despues`, `emboscada`, `sushi-probado`, `sushi`, `zurron-almacen`, `zurron`

**Narración** (leer en voz alta):
> Recogéis el brasero del diablillo en el almacén, lo envolvéis en redes para no quemaros y cruzáis la pasarela ancha del oeste hasta la barca. Metéis unas brasas en el farol de proa y prende una llama roja, quieta, que la niebla no consigue apagar. Su luz se abre paso entre la bruma y os deja ver las rocas a varios largos de remo. La barca de Tormund está lista para cruzar la niebla.

**Pregunta:** El farol de la barca arde en la niebla. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Volvemos a la taberna y zarpamos al alba | Volver a la taberna y zarpar al alba. | `fin` | siempre |  |
| 2 | Registramos al sátiro antes de irnos | Registrar al sátiro antes de iros. | `zurron-almacen` | si `emboscada`; salvo `zurron` |  |
| 3 | Registramos al sátiro antes de irnos | Registrar al sátiro antes de iros. | `zurron` | salvo `zurron` o `emboscada` |  |
| 4 | Echamos al mar el aceite del almacén para que no llegue al faro | Echar al mar el aceite del almacén para que no llegue al faro. | `aceite` | salvo `aceite` | Sin ese aceite, la llama azul del faro flaqueará. |
| 5 | Registramos el almacén antes de irnos | Registrar el almacén antes de iros. | `almacen-registro-despues` | salvo `almacen-registro` |  |

### `zurron` — La bolsa del trovador

*Escena* · Lugar: Pasarela ancha, junto al sátiro caído · Posición: x 14 %, y 56 %

Llegan desde: `aceite`, `almacen-registro-despues`, `barca-deshielo`, `barca-libre`

**Narración** (leer en voz alta):
> En la bolsa del sátiro hay queso de cabra, unas cuerdas de repuesto para el laúd y un papel doblado muchas veces: una partitura con letra. Habla de un señor con cara de calavera que vela de pie en lo alto de un barco de hueso con alas grises, un barco que respira y que gime cuando la cadena aprieta. En el reverso, alguien ha dibujado el cabo con su faro, y una cruz sobre el barco grande varado a sus pies.

**Para el máster:** Ganan 1 comida. Pista para el capítulo II: el mástil del barco grande es el camino al acantilado. Primera mención de la nave de hueso y del Hechicero.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Volvemos a la taberna y zarpamos al alba | Volver a la taberna y zarpar al alba. | `fin` | si `barca-suelta` |  |
| 2 | Llevamos el brasero a la barca para encender su farol | Llevar el brasero a la barca para encender su farol. | `barca-libre` | salvo `barca-suelta` |  |
| 3 | Echamos al mar el aceite del almacén para que no llegue al faro | Echar al mar el aceite del almacén para que no llegue al faro. | `aceite` | salvo `aceite` | Sin ese aceite, la llama azul del faro flaqueará. |
| 4 | Registramos el almacén antes de irnos | Registrar el almacén antes de iros. | `almacen-registro-despues` | salvo `almacen-registro` |  |

### `aceite` — El aceite al mar

*Escena* · Lugar: Playa, junto al almacén · Posición: x 50 %, y 56 % · Pone marcas: `aceite`

Llegan desde: `almacen-registro-despues`, `barca-deshielo`, `barca-libre`, `emboscada`, `sushi-probado`, `sushi`, `zurron-almacen`, `zurron`

**Narración** (leer en voz alta):
> En el almacén, tumbáis uno por uno los toneles marcados con el hueso, los sacáis rodando por la puerta principal y los reventáis contra la orilla del canal. El aceite se extiende sobre el agua azul en una mancha espesa que brilla con un azul enfermizo, más frío que el del mar, aunque no haya luz que lo ilumine. Huele dulce y frío, y la corriente se lo va llevando mar adentro. Al norte, lejos, sobre el acantilado del cabo, la luz azul del faro parpadea, como si algo allí arriba hubiera notado que le falta comida.

**Para el máster:** En el capítulo II, la llama azul arde más débil: la Hermandad del faro está nerviosa y corta de aceite (podéis describirlo así al llegar).

**Pregunta:** La corriente se lleva el aceite. ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Volvemos a la taberna y zarpamos al alba | Volver a la taberna y zarpar al alba. | `fin` | si `barca-suelta` |  |
| 2 | Llevamos el brasero a la barca para encender su farol | Llevar el brasero a la barca para encender su farol. | `barca-libre` | salvo `barca-suelta` |  |
| 3 | Registramos al sátiro | Registrar al sátiro. | `zurron-almacen` | si `emboscada`; salvo `zurron` |  |
| 4 | Registramos al sátiro | Registrar al sátiro. | `zurron` | salvo `zurron` o `emboscada` |  |
| 5 | Registramos el almacén antes de irnos | Registrar el almacén antes de iros. | `almacen-registro-despues` | salvo `almacen-registro` |  |

### `fin` — Rumbo al faro

*Fin* · Lugar: Orilla de la cala · Posición: x 6 %, y 38 %

Llegan desde: `aceite`, `almacen-registro-despues`, `barca-deshielo`, `barca-libre`, `zurron-almacen`, `zurron`

**Narración** (leer en voz alta):
> Antes de iros, aseguráis la barca de Tormund con doble nudo, con el farol de proa ardiendo rojo entre la niebla, y os quedáis un momento mirando al norte. Sobre el acantilado del cabo, una luz azulada parpadea entre la niebla, donde debería arder fuego amarillo. El amuleto del sátiro tiembla en la bolsa cada vez que la luz late. Allí, como cantaba el trovador, tienen a Tormund. Volvéis a la taberna a calentaros los huesos y comprar lo necesario, porque mañana remaréis hacia el faro.

**Fin del capítulo** (la carta añade la vuelta a la taberna: resumen del botín y compras; en la taberna no se dan monedas).

### `almacen-puerta-esperados` — Os están esperando

*Escena* · Lugar: Puerta principal del almacén · Posición: x 29 %, y 53 % · Pone marcas: `visto-almacen`

Llegan desde: `barca-con-llave`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Subís el escalón de la puerta principal del almacén. La llave de Tormund gira en el candado del pez, que cede con un chasquido. Dentro no se oye nada. Empujáis la puerta un palmo: el brasero del fondo está tapado con una tapa de hierro y apenas deja escapar un hilo de luz roja sobre los toneles marcados con un hueso. Entonces una voz chillona canturrea: «¡Ya están aquí, ya están aquí!». Desde lo alto de las cajas, una rana enorme y verde os apunta a la rendija con la ballesta tensada, y a su lado el que canturrea, un diablillo flaco, da saltitos mientras roe una raspa pelada y mira vuestras bolsas con cara de hambre. Sabían que veníais y llevan un buen rato esperándoos.

**Para el máster:** El ruido de antes (golpes, registro o humo de la chimenea) los delató: no hay sorpresa. La rana ya apunta a la puerta. El diablillo sigue muerto de hambre: la comida aún puede distraerlo.

**Pregunta:** La rana os apunta desde las cajas. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Entramos de golpe por la puerta principal, aunque la rana ya nos apunte | Entrar de golpe por la puerta principal, aunque la rana ya os apunte. | `almacen-frente` | siempre | La rana dispara primero. |
| 2 | Cerramos y rodeamos hasta la puerta trasera, que quedó sin atrancar | Cerrar y rodear hasta la puerta trasera, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 3 | Le ofrecemos una ración de comida al diablillo para entretenerlo | Ofrecer una ración de comida al diablillo para entretenerlo. | `almacen-comida` | siempre | Gastan 1 comida. El diablillo habla con la boca llena… hasta que la rana pierde la paciencia. |

### `pico` — El pico en la arena

*Escena* · Lugar: Punta de arena del noroeste · Posición: x 12 %, y 12 %

Llegan desde: `almacen-tras-lobos`, `barca-con-llave`, `barca-tras-lobos`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `lobos`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Rodeáis el cobertizo de los barriles por la orilla y salís a la punta de arena que asoma al noroeste del almacén. El agua azul rompe a los dos lados. Entre las matas cubiertas de escarcha está tirado el pico de cavar, sin apenas nieve encima. A su lado la arena está removida, como si alguien hubiera querido tapar algo y se hubiera marchado con prisa.

**Para el máster:** Debajo de la arena removida hay un cofre oculto de nivel 1.

**Pregunta:** La arena está removida junto al pico. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Cavamos donde la arena está removida | Cavar donde la arena está removida. | `cofre-oculto` | siempre | Encuentran un cofre oculto. |
| 2 | Cruzamos el puente hacia la casa de Tormund | Cruzar el puente hacia la casa de Tormund. | `casa` | salvo `llave` |  |
| 3 | Subimos a ver el almacén | Subir a ver el almacén. | `almacen-tras-lobos` | salvo `visto-almacen` o `llave` |  |
| 4 | Vamos a ver la barca | Ir a ver la barca. | `barca-tras-lobos` | salvo `visto-barca` o `llave` |  |
| 5 | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` o `llave` |  |
| 6 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | si `llave`; salvo `ruido` |  |
| 7 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` y `llave` | Los esperan: no hay sorpresa. |
| 8 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta` y `llave`; salvo `ruido` | Atacan por sorpresa. |
| 9 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` y `llave` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 10 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | si `llave`; salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 11 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca` y `llave`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 12 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | si `llave`; salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 13 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | si `llave`; salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 14 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | si `llave`; salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 15 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | si `llave`; salvo `pico` | Junto al pico hay algo enterrado. |
| 16 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico` y `llave`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre-oculto` — El cofre oculto

*Escena* · Lugar: Punta de arena del noroeste · Posición: x 12 %, y 12 %

Llegan desde: `almacen-tras-lobos`, `barca-con-llave`, `barca-tras-lobos`, `brasas-fallidas`, `chimenea`, `cofre-oculto`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `pico`, `rastro`, `vigilar`

**Narración** (leer en voz alta):
> Claváis el pico en la arena helada una y otra vez, hasta que la punta choca contra madera. Con las manos desenterráis un cofre atado con una cuerda tiesa de sal. Los nudos os pelan los dedos, pero al final ceden. No sabéis quién lo escondió aquí, ni con qué prisa, pero ya tiene nuevo dueño.

**Para el máster:** Cofre oculto de nivel 1 («Gris pequeño»): abridlo ahora en la pestaña Cofres.

**Pregunta:** ¿Y ahora adónde vais?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Cruzamos el puente hacia la casa de Tormund | Cruzar el puente hacia la casa de Tormund. | `casa` | salvo `llave` |  |
| 2 | Subimos a ver el almacén | Subir a ver el almacén. | `almacen-tras-lobos` | salvo `visto-almacen` o `llave` |  |
| 3 | Vamos a ver la barca | Ir a ver la barca. | `barca-tras-lobos` | salvo `visto-barca` o `llave` |  |
| 4 | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | salvo `rastro` o `llave` |  |
| 5 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta` | si `llave`; salvo `ruido` |  |
| 6 ᶜ | Vamos a abrir el candado del almacén con la llave del pez | Ir a abrir el candado del almacén con la llave del pez. | `almacen-puerta-esperados` | si `ruido` y `llave` | Los esperan: no hay sorpresa. |
| 7 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua` | si `trasera-abierta` y `llave`; salvo `ruido` | Atacan por sorpresa. |
| 8 ᶜ | Rodeamos por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar | Rodear por la orilla hasta la puerta trasera del almacén, que quedó sin atrancar. | `almacen-grua-esperados` | si `trasera-abierta` y `ruido` y `llave` | Los esperan: no hay sorpresa, pero pueden volcar el brasero y dejar sin turno al diablillo. |
| 9 ᶜ | Vamos a ver la barca | Ir a ver la barca. | `barca-con-llave` | si `llave`; salvo `visto-barca` | No tiene candado: le falta luz para cruzar la niebla. Ven las huellas de pezuña del trovador. |
| 10 ᶜ | Probamos a encender el farol de la barca con brasas de la chimenea de Tormund | Probar a encender el farol de la barca con brasas de la chimenea de Tormund. | `brasas-fallidas` | si `visto-barca` y `llave`; salvo `intento-brasas` | El fuego normal no aguanta esta niebla. |
| 11 ᶜ | Encendemos la chimenea de Tormund para calentarnos, aunque el humo pueda delatarnos | Encender la chimenea de Tormund para calentaros, aunque el humo pueda delataros. | `chimenea` | si `llave`; salvo `chimenea` | +1 de vida cada uno, pero el humo los delata. |
| 12 ᶜ | Subimos a la roca alta de detrás de la casa a vigilar la trasera del almacén | Subir a la roca alta de detrás de la casa a vigilar la trasera del almacén. | `vigilar` | si `llave`; salvo `trasera-abierta` | Salen por la puerta trasera de la casa: desde la roca alta se ve el muelle de detrás del almacén. |
| 13 ᶜ | Registramos la guarida de los lobos, dentro de los arbustos | Registrar la guarida de los lobos, dentro de los arbustos. | `rastro` | si `llave`; salvo `rastro` | Encuentran una pista de quién se llevó a Tormund. |
| 14 ᶜ | Se ve un pico que brilla en la punta de arena, detrás del almacén: vamos a verlo | Se ve un pico que brilla en la punta de arena, detrás del almacén: ir a verlo. | `pico` | si `llave`; salvo `pico` | Junto al pico hay algo enterrado. |
| 15 ᶜ | Volvemos a la punta de arena a cavar junto al pico | Volver a la punta de arena a cavar junto al pico. | `cofre-oculto` | si `pico` y `llave`; salvo `cofre-oculto` | Quedó sin cavar: encuentran el cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sushi` — El sushi que nadie sabe qué hace

*Escena* · Lugar: Mesa de la comida, dentro del almacén · Posición: x 39.5 %, y 46 %

Llegan desde: `almacen-combate`, `almacen-registro`, `emboscada`

**Narración** (leer en voz alta):
> Junto a la entrada, sobre una mesa larga, os espera un plato que no pinta nada en esta cala: rollos de arroz envueltos en una hoja oscura, con trozos de pescado crudo. Sushi. Aquí nadie cocina así. Nadie sabe quién lo preparó, ni por qué sigue fresco, ni qué hace. Y el sushi, desde luego, no piensa explicarlo.

**Para el máster:** El sushi que nadie sabe qué hace. No tiene ninguna regla: déjalos con la duda.

**Pregunta:** ¿Probáis el sushi o seguís con vuestro plan?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Probamos un bocado de sushi | Probar un bocado de sushi. | `sushi-probado` | siempre | No pasa nada que se note… de momento. |
| 2 | Llevamos ya el brasero a la barca, aunque el trovador pueda encontrarnos allí | Llevar ya el brasero a la barca, aunque el trovador pueda encontraros allí. | `barca-deshielo` | salvo `emboscada` |  |
| 3 | Nos escondemos entre las cajas para tenderle una emboscada al trovador | Esconderos entre las cajas para tender una emboscada al trovador. | `emboscada` | salvo `emboscada` |  |
| 4 | Registramos el almacén antes de que llegue el trovador | Registrar el almacén antes de que llegue el trovador. | `almacen-registro` | salvo `almacen-registro` o `emboscada` |  |
| 5 | Llevamos el brasero a la barca para encender su farol | Llevar el brasero a la barca para encender su farol. | `barca-libre` | si `emboscada` |  |
| 6 | Registramos al sátiro | Registrar al sátiro. | `zurron-almacen` | si `emboscada`; salvo `zurron` |  |
| 7 | Echamos al mar el aceite del almacén para que no llegue al faro | Echar al mar el aceite del almacén para que no llegue al faro. | `aceite` | si `emboscada`; salvo `aceite` | Sin ese aceite, la llama azul del faro flaqueará. |

### `sushi-probado` — Un bocado misterioso

*Escena* · Lugar: Mesa de la comida, dentro del almacén · Posición: x 39.5 %, y 46 %

Llegan desde: `sushi`

**Narración** (leer en voz alta):
> Alguien se lleva un rollo a la boca y mastica muy despacio, mientras los demás no le quitan el ojo de encima. Sabe fresco. Demasiado fresco. Esperáis a que le salgan escamas, a que hable con los peces o a que caiga redondo. Nada. O eso parece. Nadie sabe qué hace ese sushi, y seguís sin saberlo.

**Para el máster:** Sin efecto de reglas. Puedes bromear con ello el resto de la partida.

**Pregunta:** Dejando el sushi aparte, ¿qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Llevamos ya el brasero a la barca, aunque el trovador pueda encontrarnos allí | Llevar ya el brasero a la barca, aunque el trovador pueda encontraros allí. | `barca-deshielo` | salvo `emboscada` |  |
| 2 | Nos escondemos entre las cajas para tenderle una emboscada al trovador | Esconderos entre las cajas para tender una emboscada al trovador. | `emboscada` | salvo `emboscada` |  |
| 3 | Registramos el almacén antes de que llegue el trovador | Registrar el almacén antes de que llegue el trovador. | `almacen-registro` | salvo `almacen-registro` o `emboscada` |  |
| 4 | Llevamos el brasero a la barca para encender su farol | Llevar el brasero a la barca para encender su farol. | `barca-libre` | si `emboscada` |  |
| 5 | Registramos al sátiro | Registrar al sátiro. | `zurron-almacen` | si `emboscada`; salvo `zurron` |  |
| 6 | Echamos al mar el aceite del almacén para que no llegue al faro | Echar al mar el aceite del almacén para que no llegue al faro. | `aceite` | si `emboscada`; salvo `aceite` | Sin ese aceite, la llama azul del faro flaqueará. |

### `mesa-tormund` — La mesa de Tormund

*Escena* · Lugar: Mesa redonda del salón · Posición: x 95.5 %, y 39.5 %

Llegan desde: `casa`, `habitacion`

**Narración** (leer en voz alta):
> Cruzáis a la sala, enderezáis el taburete y apartáis los papeles de la mesa redonda. Debajo, húmedo y arrugado, está el cuaderno de Tormund. Las primeras hojas hablan de noches sin estrellas, de una sombra enorme que cruzó la luna rumbo al faro del cabo y de unos encapuchados que le alquilaron el almacén pagando con monedas heladas. La última frase que se entiende dice: «He escondido la llave». Lo que sigue es un revoltijo de letras: Tormund lo escribió en clave, por miedo a que alguien lo leyera.

**Pregunta:** Tenéis el cuaderno en clave. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Intentamos descifrar la última página | Intentar descifrar la última página. | `cuaderno` | siempre | Enigma: si lo resuelven, encuentran la llave en silencio. |
| 2 | Dejamos el cuaderno y registramos la casa en busca de la llave | Dejar el cuaderno y registrar la casa en busca de la llave. | `registro-en-vano` | siempre | No encuentran la llave y hacen ruido: al final tendrán que descifrar el cuaderno. |
| 3 | Registramos la habitación de Tormund | Registrar la habitación de Tormund. | `habitacion` | salvo `habitacion` | Encuentran provisiones: ganan 1 comida. |

### `habitacion` — Bajo la cama del pescador

*Escena* · Lugar: Habitación de Tormund · Posición: x 89 %, y 65 %

Llegan desde: `casa`, `mesa-tormund`

**Narración** (leer en voz alta):
> Registráis con calma la habitación del viejo. Levantáis la manta azul, abrís lo que encontráis y miráis bajo la cama. Allí hay una caja de madera con pescado seco y pan duro envuelto en un paño: provisiones que alguien apartó y nunca llegó a llevarse. De la llave, ni rastro. Os guardáis la comida y volvéis la vista hacia la sala, donde está la mesa redonda de Tormund.

**Para el máster:** Ganan 1 comida.

**Pregunta:** Con la comida guardada, ¿qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Nos acercamos a la mesa redonda a ver qué son esos papeles | Acercarse a la mesa redonda a ver qué son esos papeles. | `mesa-tormund` | salvo `mesa-tormund` | Encuentran el cuaderno de Tormund. |
| 2 | Intentamos descifrar la última página | Intentar descifrar la última página. | `cuaderno` | si `mesa-tormund` | Enigma: si lo resuelven, encuentran la llave en silencio. |
| 3 | Dejamos el cuaderno y registramos la casa en busca de la llave | Dejar el cuaderno y registrar la casa en busca de la llave. | `registro-en-vano` | si `mesa-tormund` | No encuentran la llave y hacen ruido: al final tendrán que descifrar el cuaderno. |

### `zurron-almacen` — La bolsa del trovador

*Escena* · Lugar: Dentro del almacén, junto al sátiro caído · Posición: x 31 %, y 46 % · Pone marcas: `zurron`

Llegan desde: `aceite`, `almacen-registro-despues`, `barca-libre`, `emboscada`, `sushi-probado`, `sushi`

**Narración** (leer en voz alta):
> En la bolsa del sátiro hay queso de cabra, unas cuerdas de repuesto para el laúd y un papel doblado muchas veces: una partitura con letra. Habla de un señor con cara de calavera que vela de pie en lo alto de un barco de hueso con alas grises, un barco que respira y que gime cuando la cadena aprieta. En el reverso, alguien ha dibujado el cabo con su faro, y una cruz sobre el barco grande varado a sus pies.

**Para el máster:** Ganan 1 comida. Pista para el capítulo II: el mástil del barco grande es el camino al acantilado. Primera mención de la nave de hueso y del Hechicero.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Volvemos a la taberna y zarpamos al alba | Volver a la taberna y zarpar al alba. | `fin` | si `barca-suelta` |  |
| 2 | Llevamos el brasero a la barca para encender su farol | Llevar el brasero a la barca para encender su farol. | `barca-libre` | salvo `barca-suelta` |  |
| 3 | Echamos al mar el aceite del almacén para que no llegue al faro | Echar al mar el aceite del almacén para que no llegue al faro. | `aceite` | salvo `aceite` | Sin ese aceite, la llama azul del faro flaqueará. |
| 4 | Registramos el almacén antes de irnos | Registrar el almacén antes de iros. | `almacen-registro-despues` | salvo `almacen-registro` |  |

### `almacen-registro-despues` — Lo que dejó Tormund

*Escena* · Lugar: Dentro del almacén · Posición: x 40 %, y 28 % · Pone marcas: `almacen-registro`

Llegan desde: `aceite`, `barca-deshielo`, `barca-libre`, `emboscada`, `zurron-almacen`, `zurron`

**Narración** (leer en voz alta):
> Con el trovador fuera de juego, volvéis al almacén y lo revisáis sin prisas. Bajo las redes de Tormund, donde el diablillo no supo buscar, hay pan duro y pescado seco. Y colgado de un clavo encontráis el chubasquero del viejo, con el hombro quemado en un cerco negro que apesta a azufre. Esa quemadura no la hizo ningún fuego de cocina.

**Para el máster:** Ganan 1 comida. La quemadura es de magia: alguien se llevó a Tormund.

**Pregunta:** ¿Qué más hacéis antes de dejar la cala?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Volvemos a la taberna y zarpamos al alba | Volver a la taberna y zarpar al alba. | `fin` | si `barca-suelta` |  |
| 2 | Llevamos el brasero a la barca para encender su farol | Llevar el brasero a la barca para encender su farol. | `barca-libre` | salvo `barca-suelta` |  |
| 3 | Registramos al sátiro | Registrar al sátiro. | `zurron-almacen` | si `emboscada`; salvo `zurron` |  |
| 4 | Registramos al sátiro | Registrar al sátiro. | `zurron` | salvo `zurron` o `emboscada` |  |
| 5 | Echamos al mar el aceite del almacén para que no llegue al faro | Echar al mar el aceite del almacén para que no llegue al faro. | `aceite` | salvo `aceite` | Sin ese aceite, la llama azul del faro flaqueará. |

## Cofres del mapa

| id | Nivel | Se ve | Dónde |
|---|---|---|---|
| `pico` | 1 | oculto | Enterrado en la punta de arena del noroeste, junto al pico tirado |
| `arcon` | 2 | a la vista | El baúl de Tormund, junto al sendero: cerrado, con trampa y una frase grabada en la tapa |
| `grua` | 1 | a la vista | Colgado en una red del brazo de la grúa, sobre el agua: botín de los de hueso (se baja cuando cae la guardia del almacén) |
| `laguna` | 2 | oculto | Bajo el hielo, en la punta del embarcadero pequeño de la laguna (pista junto a la cama de Tormund) |

## Eventos opcionales

Cuelgan de las escenas que indican como una opción más y al acabar devuelven al grupo a esa escena.

### 🪤 `arcon` — El baúl del sendero

Aparece en: `lobos`, `rastro`, `almacen-tras-lobos` · Condición: siempre · Opción: «Se ve un baúl en la nieve, junto al sendero: vamos a leer su tapa» (se lee: «Se ve un baúl en la nieve, junto al sendero: ir a leer lo que pone en la tapa.») · Posición: x 34 %, y 68 % · Empieza en `tapa`

#### `arcon.tapa` — La frase de Tormund
> Os arrodilláis junto al baúl. Tiene hachazos en los costados: alguien intentó reventarlo y desistió. En la tapa, bajo un pez como el sello de Tormund, el viejo grabó a cuchillo: «Cuanto más me quitas, más grande soy. Hazme, y seré tu puerta». No hay ojo de llave. Al apoyar la mano, algo chasquea dentro del cerrojo de hierro, como un muelle que espera.

**Para el máster:** El baúl es de Tormund y la trampa, su defensa contra ladrones (los hachazos son de los de hueso). Acertijo: la respuesta es «un agujero». No la digáis: la mesa tiene que decirla antes de saber qué hacer (un solo intento). Golpear el cerrojo dispara la trampa.

**Pregunta:** ¿Cómo intentáis abrirlo?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Pensamos la frase de la tapa y decimos nuestra respuesta en voz alta | `respuesta` | salvo `arcon.errada` | Un solo intento. |
| Quitamos toda la nieve y la escarcha que lo cubren | `limpio` | siempre | No abre nada y se pierde tiempo con las manos heladas. |
| Rompemos el cerrojo a golpes | `muelle` | siempre |  |
| Dejamos el baúl como está y volvemos a lo nuestro | `dejarlo` | siempre |  |

#### `arcon.respuesta` — ¿Qué pide la tapa?
> Leéis la frase otra vez, despacio, mientras el viento os silba en las orejas: «Cuanto más me quitas, más grande soy. Hazme, y seré tu puerta». El viejo no puso ojo de llave: la llave es entender qué os pide que hagáis. Tenéis una sola respuesta antes de que el frío os nuble la cabeza.

**Para el máster:** Respuesta (no la digáis): un agujero (vale «un hoyo»). Un solo intento.

**Pregunta:** Decid en voz alta vuestra respuesta. ¿Habéis acertado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hemos acertado la respuesta | `hueco` | siempre |  |
| Hemos fallado la respuesta | `errada` | siempre |  |

#### `arcon.errada` — No era eso
> Esperáis un chasquido, un crujido, lo que sea. El baúl no se inmuta: la respuesta no era esa, y con los dientes castañeteando ya no se os ocurre otra. Quedan la fuerza de los brazos o la retirada.

**Para el máster:** Sin daño, pero ya no pueden volver a responder.

**Pregunta:** ¿Qué probáis ahora?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Metemos las armas bajo la tapa y hacemos palanca entre todos | `palanca` | siempre |  |
| Nos rendimos de momento y volvemos a lo nuestro | `dejarlo` | siempre |  |

#### `arcon.hueco` — La puerta de abajo (abre el cofre `arcon`)
> Eso es: un agujero. Cuanta más arena se quita, más grande es, y esa será la puerta. Caváis con puñales y dedos hasta meter el brazo bajo el baúl y ahí está: la tabla del fondo, suelta, sujeta solo por la escarcha. La empujáis hacia arriba sin rozar el cerrojo, y el contenido cae a vuestras manos. El viejo pescador sabía guardar lo suyo, pero vosotros habéis sabido leerle.

**Para el máster:** Acertijo resuelto, sin daño. Cofre de nivel 2 («Gris mediano»): abridlo ahora en la pestaña Cofres.

↩ **Vuelve** a la escena de la que salieron.

#### `arcon.limpio` — Madera limpia
> Frotáis y rascáis hasta dejar la madera limpia. El baúl queda precioso y exactamente igual de cerrado. Los dedos se os quedan tiesos, y quien más ha rascado apenas puede doblarlos. Bajo la escarcha, junto a la frase, aparece algo que no se veía: el viejo grabó también una pala pequeñita. El muelle del cerrojo sigue esperando.

**Para el máster:** Quien más rascó pierde 1 de vida por el frío. A cambio, la pala grabada es una pista para el acertijo.

**Pregunta:** ¿Qué probáis ahora?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Pensamos la frase de la tapa y decimos nuestra respuesta en voz alta | `respuesta` | salvo `arcon.errada` | Un solo intento. |
| Metemos las armas bajo la tapa y hacemos palanca entre todos | `palanca` | siempre |  |
| Nos rendimos de momento y volvemos a lo nuestro | `dejarlo` | siempre |  |

#### `arcon.muelle` — El muelle salta
> El primer golpe cae sobre el cerrojo y el chasquido de dentro responde. Una lámina de hierro sale disparada de la junta como una cuchilla y corta el guante, y la mano, de quien golpeaba. El cerrojo, en cambio, ni se ha movido. La lámina vuelve a esconderse despacio, lista para el siguiente valiente.

**Para el máster:** Quien golpeó pierde 1 de vida.

**Pregunta:** ¿Qué probáis ahora?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Pensamos la frase de la tapa y decimos nuestra respuesta en voz alta | `respuesta` | salvo `arcon.errada` | Un solo intento. |
| Metemos las armas bajo la tapa y hacemos palanca entre todos | `palanca` | siempre |  |
| Nos rendimos de momento y volvemos a lo nuestro | `dejarlo` | siempre |  |

#### `arcon.palanca` — A la fuerza (abre el cofre `arcon`)
> Encajáis las armas bajo la tapa y tiráis todos a la vez, con los pies clavados en la nieve. La madera gime, el muelle salta una y otra vez y la lámina de hierro reparte cortes a quien tiene más cerca. Al fin la tapa revienta con un estallido de astillas y hielo. Está abierto. A lo bruto y con sangre, pero abierto.

**Para el máster:** Los dos héroes que hacían palanca delante pierden 1 de vida cada uno. Cofre de nivel 2 («Gris mediano»): abridlo ahora en la pestaña Cofres.

↩ **Vuelve** a la escena de la que salieron.

#### `arcon.dejarlo` — El baúl puede esperar
> Os sacudís la nieve de las rodillas y dejáis el baúl donde está, junto al sendero, con su cerrojo helado y su frase en la tapa. Pesa demasiado para llevárselo, así que no se va a mover de ahí. Podéis probar suerte más tarde. Volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🎲 `prisionero` — El trilero prisionero

Aparece en: `almacen-combate`, `almacen-registro`, `barca-deshielo`, `emboscada`, `barca-libre`, `zurron`, `aceite`, `zurron-almacen`, `almacen-registro-despues` · Condición: siempre · Opción: «Alguien pide ayuda desde el cobertizo de los barriles: vamos a ver quién es» (se lee: «Alguien pide ayuda desde el cobertizo de los barriles: ir a ver quién es.») · Posición: x 17 %, y 32.5 % · Empieza en `barril`

#### `prisionero.barril` — El barril que habla (PNJ: fortunato-el-trilero)
> Seguís los golpes hasta un barril con la tapa clavada. Por el agujero del tapón asoma un ojo. Dentro está Fortunato, un trilero de camino, que acaba de escupir la mordaza. Esta tarde pidió lumbre en el almacén, retó al diablillo a los dados y le ganó tres veces seguidas. El diablillo no sabe perder: pensaban mandarlo al faro en la barca, como un tonel más. Ofrece una moneda por salir.

**Para el máster:** Prisionero del diablillo y la rana. Al sacarlo paga 1 moneda de rescate y propone jugar: cobrar sin más; doble o nada (el número más cercano con 1d20: 2 monedas o ninguna); o cobrar y pillarle la trampa en una partida de muestra (d20, 12 o más: 2 monedas más; 11 o menos: pierden 1 comida). Las monedas van al que menos tiene.

**Pregunta:** ¿Qué hacéis con el barril?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Arrancamos los clavos y sacamos al prisionero | `libre` | siempre |  |
| Dejamos la tapa puesta de momento | `tapado` | siempre |  |

#### `prisionero.libre` — El forro de la chistera
> Salta la tapa y sale un enano de piel verde, entumecido, abrazado a una chistera aplastada. El diablillo le quitó la bolsa, pero no miró en el forro del sombrero. De allí saca la moneda prometida. Antes de soltarla hace rodar un dado de veinte caras sobre un barril y os mira. «Necesito saber si la suerte todavía me quiere. ¿Os la jugáis?».

**Para el máster:** Elegid antes de que el enano entregue la moneda.

**Pregunta:** ¿Cómo cobráis el rescate?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cogemos la moneda del rescate y no jugamos | `cobro` | siempre |  |
| Doble o nada: jugamos al número más cercano; si ganamos, dos monedas; si perdemos, ninguna | `doble` | siempre | Un héroe juega contra Fortunato con 1d20. |
| Cobramos y le dejamos jugar de muestra: si le pillamos la trampa paga dos monedas más; si no, puede quitarnos algo | `mangas` | siempre | La moneda ya es vuestra. Un héroe tira 1d20. |

#### `prisionero.cobro` — Cuentas claras (+1 monedas)
> Alargáis la mano sin mirar el dado. Fortunato suspira, os pone la moneda en la palma y guarda sus trastos. «Gente seria. Qué pena». Se cala la chistera y echa a andar hacia el sendero del sur, jurando que no vuelve a pedir lumbre donde huela a azufre.

**Para el máster:** Ganan 1 moneda (al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `prisionero.doble` — Doble o nada
> Fortunato sopla el dado, lo frota contra el chaleco y cierra un ojo. Piensa un momento y suelta su número. «Ahora elegid otro, y que ruede. El que quede más cerca se lleva la moneda».

**Para el máster:** Tú eres Fortunato: di tu número (1 a 20). Un héroe elige otro distinto. Tirad 1d20: gana quien quede más cerca. Si quedan a la misma distancia, se tira otra vez.

**Pregunta:** ¿Quién ha quedado más cerca?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hemos quedado más cerca | `doble-gana` | siempre |  |
| Fortunato ha quedado más cerca | `doble-pierde` | siempre |  |

#### `prisionero.doble-gana` — La banca paga (+2 monedas)
> El dado se detiene más cerca de vuestro número. Fortunato lo mira, os mira y rebusca otra vez en el forro de la chistera con un dolor evidente. Os entrega dos monedas, recoge el dado antes de que se os ocurra repetir y se marcha hacia el sendero del sur. «La banca siempre gana. Menos hoy».

**Para el máster:** Ganan 2 monedas (al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `prisionero.doble-pierde` — La suerte del enano
> El dado se detiene más cerca del número de Fortunato. El enano besa su moneda y la devuelve al forro. «Pues sí que me quiere». Os da las gracias por la tapa con una reverencia y se marcha hacia el sendero del sur.

**Para el máster:** No ganan nada.

↩ **Vuelve** a la escena de la que salieron.

#### `prisionero.mangas` — Ojos en las mangas
> Con la moneda ya a buen recaudo, el enano hace rodar el dado con una gracia endiablada. No miráis el número: miráis sus muñecas, el borde de las mangas, el hueco entre los dedos. Él habla sin parar, se queja del frío, os pregunta por la familia. Quiere que apartéis la vista un solo instante.

**Para el máster:** Un héroe tira 1d20: 12 o más le pilla.

**Pregunta:** ¿Qué sale en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 12 o más | `pillado` | siempre |  |
| Sacamos 11 o menos | `burlados` | siempre |  |

#### `prisionero.pillado` — El dado en la manga (+3 monedas)
> Le atrapáis la muñeca a medio camino de vuestra bolsa. De la manga caen un segundo dado, cargado, y un trozo de pan que hace un momento era vuestro. Fortunato se pone aún más verde. «Entre gente que se salva la vida, esto no hace falta contarlo». Paga vuestro silencio con dos monedas más y se escabulle hacia el sendero del sur.

**Para el máster:** En total ganan 3 monedas (la del rescate y dos más), al que menos tiene.

↩ **Vuelve** a la escena de la que salieron.

#### `prisionero.burlados` — Salvado y desagradecido (+1 monedas)
> Veis cada tirada, cada dedo, cada giro, y no encontráis nada raro. Fortunato hace una reverencia, os desea suerte y se marcha deprisa hacia el sendero del sur. Cuando ya es un punto entre la nieve, alguien palpa su bolsa y falta comida. Al menos la moneda del rescate sigue en su sitio.

**Para el máster:** Ganan 1 moneda y pierden 1 comida (si no tienen, solo ganan la moneda).

↩ **Vuelve** a la escena de la que salieron.

#### `prisionero.tapado` — Un poco de paciencia
> Os apartáis del barril. Dentro, la voz pasa de las súplicas a las ofertas y de las ofertas a los insultos, y vuelve a las súplicas. La tapa sigue bien clavada y el prisionero no va a irse a ninguna parte. Volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 💪 `cofre-grua` — El botín colgado

Aparece en: `almacen-combate`, `almacen-registro`, `barca-deshielo`, `emboscada`, `barca-libre`, `zurron`, `aceite`, `zurron-almacen`, `almacen-registro-despues` · Condición: siempre · Opción: «Un cofre cuelga de la grúa, detrás del almacén: vamos a bajarlo» (se lee: «Un cofre cuelga de la grúa, detrás del almacén: ir a bajarlo.») · Posición: x 40.5 %, y 8 % · Empieza en `soga`

#### `cofre-grua.soga` — La soga helada
> Llegáis al muelle de atrás. El cofre se balancea en su red escarchada, y entre las mallas brilla una moneda suelta. Los de hueso lo izaron para que ningún dedo largo llegara a él. La soga baja de la grúa hasta las tablas, junto al rollo de cuerda, tiesa de hielo. Debajo del cofre no hay madera: solo la corriente.

**Para el máster:** Soltar la soga con tiento: d20, 11 o más baja entero con la moneda; 10 o menos: quien sujeta pierde 1 de vida y la moneda cae al agua. Cortar la soga: nadie se hace daño, pero el golpe abre la tapa: se pierde una cosa del cofre y la moneda.

**Pregunta:** ¿Cómo lo bajáis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Soltamos la soga poco a poco, sujetándola entre todos | `tiento` | siempre | Un héroe tira 1d20. |
| Cortamos la soga de un tajo: sin forcejear con ella, aunque con el golpe se pierda parte del botín | `tajo` | siempre | Nadie se hace daño; se pierde una cosa del cofre y la moneda. |
| Dejamos el cofre colgado de momento | `colgado` | siempre |  |

#### `cofre-grua.tiento` — Palmo a palmo
> Desatáis el nudo y la soga cobra vida. La grúa gira un poco, el cofre pesa mucho más de lo que parecía y el hielo hace que la cuerda resbale entre los guantes. Alguien tiene que ir guiando el brazo mientras los demás ceden, palmo a palmo, sin un solo tirón.

**Para el máster:** Un héroe tira 1d20: 11 o más lo consigue.

**Pregunta:** ¿Qué sale en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `suave` | siempre |  |
| Sacamos 10 o menos | `tiron` | siempre |  |

#### `cofre-grua.suave` — En tierra firme (+1 monedas; abre el cofre `grua`)
> El cofre se posa en las tablas sin un ruido. Rasgáis la red, cazáis la moneda antes de que ruede entre las rendijas y hacéis saltar el cierre, medio comido por la sal. Quien lo colgó allí arriba confiaba demasiado en su grúa.

**Para el máster:** Ganan 1 moneda (al que menos tiene). Cofre de nivel 1 («Gris pequeño»): abridlo ahora en la pestaña Cofres.

↩ **Vuelve** a la escena de la que salieron.

#### `cofre-grua.tiron` — La soga muerde (abre el cofre `grua`)
> La cuerda se escapa de golpe y arranca piel por donde pasa. El cofre se estrella contra el borde del muelle, rebota y por poco acaba en el agua: lo agarráis por un asa. La moneda de la red no tiene tanta suerte y se hunde en la corriente, girando.

**Para el máster:** Quien sujetaba pierde 1 de vida. Cofre de nivel 1 («Gris pequeño»): abridlo ahora en la pestaña Cofres.

↩ **Vuelve** a la escena de la que salieron.

#### `cofre-grua.tajo` — Golpe contra el poste (abre el cofre `grua`)
> Un tajo y la soga restalla. El cofre cae como una piedra, revienta contra un poste del muelle y la tapa se entreabre. Antes de que se hunda, lo engancháis por la red desde las tablas y lo izáis sin mojaros. Por la rendija ya se ha ido al agua parte de lo que guardaba, y la moneda de las mallas con ello.

**Para el máster:** Nadie pierde vida. Cofre de nivel 1 («Gris pequeño»): abridlo en la pestaña Cofres y quitad una cosa de lo que salga (una moneda, una comida, una bebida o el dado), la que elija el máster.

↩ **Vuelve** a la escena de la que salieron.

#### `cofre-grua.colgado` — Ahí arriba se queda
> Miráis la soga helada, el cofre y el agua de debajo, y preferís pensarlo mejor. La grúa sigue crujiendo y la red se mece despacio con el viento. Nadie más va a venir a bajarlo por vosotros. Volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 💰 `zorvan` — El prestamista de la puerta trasera

Aparece en: `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `chimenea`, `vigilar` · Condición: siempre · Opción: «Tintinean monedas al otro lado de la puerta trasera: vamos a ver quién es» (se lee: «Tintinean monedas al otro lado de la puerta trasera: ir a ver quién es.») · Posición: x 86 %, y 19 % · Empieza en `cofrecito`

#### `zorvan.cofrecito` — Cuentas pendientes (PNJ: zorvan-el-cantinero)
> En el patio, sentado sobre un cofrecito, está Zorvan, un cantinero de piel roja y cuernos de cabra que saca brillo a una copa. Venía a cobrarle a Tormund unas cuantas rondas fiadas. «El viejo no está y yo no camino en balde. ¿Os hace falta dinero? Presto hasta cinco monedas. Por cada una me devolvéis dos, cuando volváis a la taberna después de vuestro próximo viaje. Y al que no paga, todo le sale al doble».

**Para el máster:** Un solo préstamo para todo el equipo, de 1 a 5 monedas. Devuelven el doble al volver a la taberna tras el mapa II. Si no pagan, los precios de la taberna suben un 100 % lo que resta de la partida.

**Pregunta:** ¿Le pedís dinero a Zorvan?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le pedimos un préstamo | `cuanto` | siempre |  |
| De momento no queremos deudas | `luego` | siempre |  |

#### `zorvan.cuanto` — La libreta
> Zorvan deja la copa, abre el cofrecito y saca una libreta mugrienta. Moja la pluma con la lengua y la deja suspendida sobre la página en blanco. «Pensadlo bien. Lo que apunto aquí no se borra».

**Pregunta:** ¿Cuántas monedas le pedís?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Pedimos una moneda y devolveremos dos | `prestamo-1` | siempre |  |
| Pedimos dos monedas y devolveremos cuatro | `prestamo-2` | siempre |  |
| Pedimos tres monedas y devolveremos seis | `prestamo-3` | siempre |  |
| Pedimos cuatro monedas y devolveremos ocho | `prestamo-4` | siempre |  |
| Pedimos cinco monedas y devolveremos diez | `prestamo-5` | siempre |  |
| Mejor no firmamos nada | `luego` | siempre |  |

#### `zorvan.prestamo-1` — Préstamo de una (+1 monedas; marca `deuda-zorvan`)
> Zorvan cuenta una moneda sobre la tapa del cofrecito, muy despacio, y apunta dos en la libreta. «Dos me debéis, cuando volváis a la taberna después de vuestro próximo viaje. Yo nunca olvido una cara». Cierra el cofre y se marcha por la pasarela curva silbando.

**Para el máster:** Ganan 1 moneda (al que menos tiene). Apuntad la deuda: 2 monedas al volver a la taberna tras el mapa II. Si no pagan, precios de la taberna +100 % lo que resta de la partida.

↩ **Vuelve** a la escena de la que salieron.

#### `zorvan.prestamo-2` — Préstamo de dos (+2 monedas; marca `deuda-zorvan`)
> Zorvan cuenta dos monedas sobre la tapa del cofrecito, muy despacio, y apunta cuatro en la libreta. «Cuatro me debéis, cuando volváis a la taberna después de vuestro próximo viaje. Yo nunca olvido una cara». Cierra el cofre y se marcha por la pasarela curva silbando.

**Para el máster:** Ganan 2 monedas (al que menos tiene). Apuntad la deuda: 4 monedas al volver a la taberna tras el mapa II. Si no pagan, precios de la taberna +100 % lo que resta de la partida.

↩ **Vuelve** a la escena de la que salieron.

#### `zorvan.prestamo-3` — Préstamo de tres (+3 monedas; marca `deuda-zorvan`)
> Zorvan cuenta tres monedas sobre la tapa del cofrecito, muy despacio, y apunta seis en la libreta. «Seis me debéis, cuando volváis a la taberna después de vuestro próximo viaje. Yo nunca olvido una cara». Cierra el cofre y se marcha por la pasarela curva silbando.

**Para el máster:** Ganan 3 monedas (al que menos tiene). Apuntad la deuda: 6 monedas al volver a la taberna tras el mapa II. Si no pagan, precios de la taberna +100 % lo que resta de la partida.

↩ **Vuelve** a la escena de la que salieron.

#### `zorvan.prestamo-4` — Préstamo de cuatro (+4 monedas; marca `deuda-zorvan`)
> Zorvan cuenta cuatro monedas sobre la tapa del cofrecito, muy despacio, y apunta ocho en la libreta. «Ocho me debéis, cuando volváis a la taberna después de vuestro próximo viaje. Yo nunca olvido una cara». Cierra el cofre y se marcha por la pasarela curva silbando.

**Para el máster:** Ganan 4 monedas (al que menos tiene). Apuntad la deuda: 8 monedas al volver a la taberna tras el mapa II. Si no pagan, precios de la taberna +100 % lo que resta de la partida.

↩ **Vuelve** a la escena de la que salieron.

#### `zorvan.prestamo-5` — Préstamo de cinco (+5 monedas; marca `deuda-zorvan`)
> Zorvan cuenta cinco monedas sobre la tapa del cofrecito, muy despacio, y apunta diez en la libreta. «Diez me debéis, cuando volváis a la taberna después de vuestro próximo viaje. Yo nunca olvido una cara». Cierra el cofre y se marcha por la pasarela curva silbando.

**Para el máster:** Ganan 5 monedas (al que menos tiene). Apuntad la deuda: 10 monedas al volver a la taberna tras el mapa II. Si no pagan, precios de la taberna +100 % lo que resta de la partida.

↩ **Vuelve** a la escena de la que salieron.

#### `zorvan.luego` — La oferta sigue en pie
> Zorvan se encoge de hombros y vuelve a sacar brillo a su copa. «El patio es cómodo y no tengo prisa. Cuando os apriete la bolsa, ya sabéis dónde estoy». Volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🔪 `tobias` — El mozo de la despensa

Aparece en: `casa`, `mesa-tormund`, `habitacion`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `chimenea` · Condición: siempre · Opción: «Alguien solloza en la despensa de la casa: nos asomamos a ver quién es» (se lee: «Alguien solloza en la despensa de la casa: asomarse a ver quién es.») · Posición: x 77 %, y 55.5 % · Empieza en `sollozo`

#### `tobias.sollozo` — Dos cuchillos temblando (PNJ: tobias-el-asustadizo)
> Empujáis la puerta de la despensa. Entre los sacos hay un muchacho flaco, con delantal manchado y un cuchillo en cada mano. El carnicero lo mandó esta mañana a comprarle carne salada a Tormund. Huyó de los lobos, se coló en la casa, vio unas patas en las vigas y se encerró aquí. No sabe que la tarántula ha muerto, y os apunta temblando. Para no pensar en las patas intenta repetir el recado del carnicero, pero entre hipo e hipo se atasca siempre a la mitad.

**Para el máster:** Calmarlo: ayudarle con el recado, un juego de memoria en la mesa (sin tirada). Entrar a la fuerza: pierde 1 de vida quien entre. Si lo calman, paga 1 moneda por escolta o da su cuchillo (+1 de daño en el primer ataque del próximo combate). Si ya registraron la casa a golpes, siguió callado bajo los sacos.

**Pregunta:** ¿Cómo lo tratáis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le ayudamos con el recado del carnicero, a ver si así se le pasa el miedo | `calma` | siempre | Juego de memoria: un jugador repite una lista. |
| Entramos de golpe y le quitamos los cuchillos | `fuerza` | siempre |  |
| Cerramos la puerta de la despensa y lo dejamos tranquilo | `cerrar` | siempre |  |

#### `tobias.calma` — El recado del carnicero
> Os sentáis en el suelo, lejos de sus cuchillos. Tobías os mira por encima de los sacos y suelta de corrido: «Carne salada, dos cebollas, un saco de sal, tres velas, un hueso para el caldo y un ovillo de cordel». Se tapa la cara. «Ahora decídmelo vosotros, entero y en orden, que yo me pierdo».

**Para el máster:** Tapad la pantalla. Un solo jugador repite la lista de memoria y en orden, sin ayuda: carne salada, dos cebollas, saco de sal, tres velas, hueso para el caldo, ovillo de cordel. No volváis a poner el audio.

**Pregunta:** ¿Lo ha repetido entero y en orden?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sí: lo ha dicho entero y en orden | `trato` | siempre |  |
| No: se ha equivocado | `panico` | siempre |  |

#### `tobias.panico` — Cuchilladas a ciegas
> Tobías niega con la cabeza. Hace un puchero, grita que así no era el recado, que el carnicero lo va a despellejar, y reparte tajos al aire con los ojos cerrados; uno encuentra un brazo. Después se encoge otra vez detrás de los sacos, hipando. Entre sollozo y sollozo murmura que lleva sin comer desde que se metió ahí dentro.

**Para el máster:** Quien estaba más cerca pierde 1 de vida. Con 1 comida se calma.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le tendemos una ración de comida para que se calme | `trato` | siempre | Gastan 1 comida. |
| Lo dejamos encerrado con su miedo y nos vamos | `abandono` | siempre |  |

#### `tobias.fuerza` — Manotazos y gritos
> Entráis todos a la vez en un cuarto donde apenas cabe uno. Hay gritos, sacos por el aire y un tajo que no iba para nadie y acaba en alguien. Cuando le arrancáis los cuchillos, Tobías sale corriendo por la puerta, cruza el puente sin parar de chillar y se pierde en la nieve con su bolsa bien apretada.

**Para el máster:** Quien entró primero pierde 1 de vida. No consiguen nada.

↩ **Vuelve** a la escena de la que salieron.

#### `tobias.trato` — Un favor con precio
> Tobías baja los cuchillos y se sorbe los mocos. No piensa cruzar la cala solo, ni por todo el oro del mundo. Pide que lo acompañéis por el puente y la playa hasta el sendero del sur. A cambio ofrece una moneda del encargo del carnicero, o bien uno de sus cuchillos, el bueno. Las dos cosas, no.

**Para el máster:** Eligen: 1 moneda o el cuchillo (+1 de daño en el primer ataque del próximo combate).

**Pregunta:** ¿Qué pedís por la escolta?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Lo escoltamos hasta el sendero y cobramos la moneda | `paga` | siempre |  |
| Lo escoltamos hasta el sendero y pedimos su cuchillo bueno | `cuchillo` | siempre |  |

#### `tobias.paga` — La moneda del carnicero (+1 monedas)
> Cruzáis el puente y la playa con Tobías pegado a vuestras espaldas, dando un respingo con cada ola. Al llegar al sendero, junto al mástil caído, rebusca en el delantal, os paga con una moneda pegajosa y echa a correr cuesta arriba. Volvéis por donde habéis venido.

**Para el máster:** Ganan 1 moneda (al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `tobias.cuchillo` — El cuchillo bueno (marca `cuchillo-tobias`)
> Cruzáis el puente y la playa con Tobías pegado a vuestras espaldas, dando un respingo con cada ola. Al llegar al sendero, junto al mástil caído, os entrega el cuchillo bueno por el mango, con mucha pena, y echa a correr cuesta arriba. Está afilado como una cuchilla de afeitar. Volvéis por donde habéis venido.

**Para el máster:** Quien lleve el cuchillo hace +1 de daño en su primer ataque del próximo combate.

↩ **Vuelve** a la escena de la que salieron.

#### `tobias.abandono` — La puerta cerrada
> Salís de la despensa y cerráis la puerta sin hacer ruido. Al otro lado, el muchacho sigue hipando entre los sacos, abrazado a sus dos cuchillos. Ni vosotros queréis otro tajo ni él quiere compañía. Ya saldrá cuando le venza el hambre.

↩ **Vuelve** a la escena de la que salieron.

#### `tobias.cerrar` — Mejor no tocarlo
> Entornáis la puerta de la despensa muy despacio, sin dar la espalda a los cuchillos. El sollozo baja de volumen: parece que así, sin nadie delante, el muchacho respira mejor. No piensa moverse de entre sus sacos, así que seguirá ahí si queréis intentarlo luego.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

### 🧠 `dibujo` — El secreto del pescador

Aparece en: `casa`, `mesa-tormund`, `habitacion`, `llave-silencio`, `llave-tras-destrozo`, `pagina-de-sangre`, `chimenea` · Condición: siempre · Opción: «La cabecera de la cama de Tormund tiene unos arañazos raros: los miramos de cerca» (se lee: «La cabecera de la cama de Tormund tiene unos arañazos raros: mirarlos de cerca.») · Posición: x 83.5 %, y 72 % · Empieza en `marcas`

#### `dibujo.marcas` — Letras en la cabecera
> Acercáis la cara a la cabecera de la cama de la manta azul. Lo que parecían arañazos son un pez diminuto y unas palabras grabadas con paciencia: «Lo mío no lo guardo en casa. Sigue las tablas que entran en el agua y se acaban sin llevar a ningún sitio. Allí no hay olas ni espuma, porque el agua duerme bajo el hielo. Busca donde termina la última tabla». Tormund escondía algo fuera de casa.

**Para el máster:** Acertijo: es el embarcadero pequeño de abajo, junto al sendero: entra unos pasos en la laguna helada y se acaba. La caja está bajo el hielo, en la punta. No es el baúl grande de al lado.

**Pregunta:** ¿Dónde buscáis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Vamos a mirar bajo la pasarela ancha del oeste | `pasarela` | siempre |  |
| Vamos a mirar bajo las tablas del muelle de la grúa | `grua` | siempre |  |
| Vamos a mirar en la punta del embarcadero pequeño de la laguna | `hielo` | siempre |  |
| Dejamos los arañazos para más tarde | `despues` | siempre |  |

#### `dibujo.pasarela` — Agua viva
> Cruzáis el puente y la playa hasta la pasarela ancha. Os tumbáis y metéis el brazo bajo las tablas, tanteando entre postes. Una ola sube de golpe, empapa hasta el hombro a quien buscaba y casi se lo lleva. Aquí el agua no para quieta ni un momento, y debajo no hay más que algas heladas.

**Para el máster:** Quien buscaba pierde 1 de vida.

**Pregunta:** ¿Seguís buscando?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Vamos a mirar bajo las tablas del muelle de la grúa | `grua` | siempre |  |
| Vamos a mirar en la punta del embarcadero pequeño de la laguna | `hielo` | siempre |  |
| Dejamos el acertijo y volvemos a lo nuestro | `rendidos` | siempre |  |

#### `dibujo.grua` — Solo mar
> Rodeáis el almacén por la orilla oeste hasta el muelle de la grúa y uno se descuelga entre las tablas. La corriente golpea los postes, la espuma le cala hasta la cintura y la madera helada le araña las manos. Ahí abajo no hay caja, ni pez grabado, ni nada que Tormund quisiera guardar.

**Para el máster:** Quien se descolgó pierde 1 de vida.

**Pregunta:** ¿Seguís buscando?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Vamos a mirar en la punta del embarcadero pequeño de la laguna | `hielo` | siempre |  |
| Dejamos el acertijo y volvemos a lo nuestro | `rendidos` | siempre |  |

#### `dibujo.hielo` — Bajo el hielo (abre el cofre `laguna`)
> Llegáis al embarcadero pequeño, que se mete unos pasos en la laguna helada y se acaba sin alcanzar la otra orilla. Os tumbáis en la última tabla y limpiáis la escarcha: ahí abajo, atrapada en el hielo, hay una caja con un pez grabado. Rompéis el hielo a golpes, hundís el brazo en el agua helada y tiráis. Junto al hueco queda otra cosa: una moneda negra de escarcha.

**Para el máster:** Quien mete el brazo tira 1d20: con 8 o menos pierde 1 de vida. Cofre de nivel 2 («Gris mediano»): abridlo ahora en la pestaña Cofres. La moneda negra está maldita: quien la arranque tiene 1 menos de vida máxima hasta volver a la taberna (no avisar antes).

**Pregunta:** ¿Qué hacéis con la moneda del hielo?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Arrancamos la moneda negra del hielo y nos la llevamos | `maldita` | siempre |  |
| La dejamos donde está y volvemos con el cofre | `prudentes` | siempre |  |

#### `dibujo.maldita` — Frío en los huesos (+1 monedas; marca `maldito-moneda`)
> La moneda se despega con un crujido y se queda pegada a la palma. El frío trepa por el brazo, llega al pecho y allí se instala, como si alguien hubiera abierto una ventana por dentro. Lleva grabada una calavera con pequeños cuernos. Vale lo que cualquier moneda, pero quien la cogió respira ahora más corto. Volvéis sobre vuestros pasos.

**Para el máster:** Ganan 1 moneda. Maldición: quien la arrancó tiene 1 menos de vida máxima hasta volver a la taberna.

↩ **Vuelve** a la escena de la que salieron.

#### `dibujo.prudentes` — Ahí te quedas
> Miráis la moneda negra, la escarcha que crece a su alrededor y la calavera con cuernos que asoma en su cara. Nadie alarga la mano: algo os dice que ese frío no es de este invierno. Os secáis como podéis, recogéis lo ganado y volvéis sobre vuestros pasos.

↩ **Vuelve** a la escena de la que salieron.

#### `dibujo.rendidos` — Calados y sin tesoro
> Escurrís la ropa entre juramentos. Fuera lo que fuese lo que Tormund guardó, tendrá que seguir esperando a alguien con mejor cabeza para los acertijos. Con los dedos morados y las botas llenas de agua, volvéis a la casa tiritando.

↩ **Vuelve** a la escena de la que salieron.

#### `dibujo.despues` — Un pez en la madera
> Pasáis el dedo por el pez grabado y repetís las dos líneas en voz baja, hasta saberlas de memoria. El viejo se tomó su tiempo para tallarlas, y lo que escondiera seguirá escondido un rato más. Ya habrá ocasión de pensar con calma. Os apartáis de la cama.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

