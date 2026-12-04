<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-4.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo IV: El vuelo del dragón

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-4.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/vuelo-del-dragon.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=4`

**Objetivo:** Cruzar la nave de hueso de la popa a la proa, plantar cara al Hechicero Demoníaco y liberar a Velgrima de su cadena.

**Cómo es el mapa:** La nave de hueso vista desde arriba, en pleno vuelo: la popa abajo, la proa arriba. A los lados se abren dos grandes alas de hueso y piel gris; fuera de la cubierta solo hay vacío. POPA (abajo): una cubierta lisa con barriles, sacos y una gran caja de tablas cruzadas (esquina derecha) pegados a la barandilla de hueso del fondo. Dos escaleras suben a la cubierta central, una a la izquierda y otra a la derecha de un tubo de hierro negro; en medio no se puede subir. CENTRO: un largo pasillo de tablas separadas va de abajo arriba; a cada costado hay una plataforma con dos ballestas grandes (una baja y otra alta) que apuntan hacia fuera, y entre las dos, un cofre. Arriba del pasillo, un segundo tubo negro sobre un armazón de madera (el cañón del enigma). PROA (arriba): dos escaleras, izquierda y derecha, separadas por una barandilla de hueso, suben a la cubierta de proa, con la gran calavera de hueso, tres bultos bajo ella, dos colmillos curvos a los lados y un hueso largo que sale hacia delante, por donde corre la cadena de la dragona. El cofre de proa está a la derecha de la calavera. El tubo negro de popa se alza entre las dos escaleras. En la gran articulación de huesos del ala derecha, a un paso de la borda, tenía su nido el Pajarón.

**Escena inicial:** `llegada` · **Escenas:** 35 · **Combates:** 14 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|
| `ruido` | `caja-golpe` | Hicieron ruido en la popa |
| `arriba` | `esc-izq`, `esc-izq-avisados`, `esc-der`, `esc-der-avisados` | — |
| `pasillo-libre` | `golem`, `golem-ballesta` | Golem caído: el centro de la nave es suyo |
| `pajaro-caido` | `pajaro`, `pajaro-ballesta` | — |
| `paso-abierto` | `canon-bien`, `canon-revienta` | La pared de hielo está rota |
| `estruendo` | `canon-revienta` | El cañón reventó: arriba los esperan |
| `proa` | `sube-izq`, `sube-izq-avisados`, `sube-der`, `sube-der-avisados` | — |
| `libre` | `cadena-baculo`, `cadena-manos` | Velgrima está libre |
| `escama` | `cadena-manos` | Llevan la escama blanca de Velgrima |
| `pista-cementerio` | `disparo`, `mirada` | El Hechicero huyó al cementerio de la colina |

## Personajes

- **El Hechicero Demoníaco** (villano): El amo de la Hermandad del Hueso. En la proa de su nave sostiene el hechizo de la cadena y va llenando el orbe de su báculo con el aliento de la dragona. *Cómo interpretarlo:* Pausado y cortés, como un maestro ante alumnos torpes; la voz le sale como del fondo de un pozo. «Llegáis a tiempo de verlo». *Qué sabe:* Nunca quiso a la dragona como montura: quería su aliento para abrir de par en par la puerta de su mundo.
- **Velgrima** (víctima): La dragona blanca. Vuela delante de la nave, atada por una cadena de hielo azul. *Cómo interpretarlo:* No habla: rugidos, resoplidos de escarcha y un ojo enorme que lo entiende todo. *Qué sabe:* Nada que pueda contar.
- **Las guardianas de popa** (Lamia Dorada o Dama de Cristal): Vigilan las dos escaleras de popa; el grupo se enfrenta solo a la de la escalera que elija. *Cómo interpretarlo:* La Lamia sisea y se burla; la Dama no dice nada, solo cruje. *Qué sabe:* Nada que cuente.
- **La tripulación del centro** (Golem de Piedra y Pajarón Coloso): El montón de piedras que se pone en pie si alguien pisa el pasillo, y el ave que patrulla desde el cielo. *Cómo interpretarlo:* El golem avanza sin ruido de voz; el pajarón grazna hasta aturdir. *Qué sabe:* Nada que cuente.
- **Los guardianes de proa** (Soldado Cañonero o Paquidermo Acorazado): Detrás de la pared de hielo, uno en cada escalera. *Cómo interpretarlo:* El soldado gruñe órdenes; el paquidermo barrita. *Qué sabe:* Nada que cuente.
- **Durgan Martillo de Fe** (PNJ): Enano paladín de la Forja Sagrada que se coló en la nave para recuperar las ofrendas saqueadas de su templo. Vigila escondido entre los barriles de popa. *Cómo interpretarlo:* Casi todo con gestos; cuando habla, es un hilo de voz solemne. *Qué sabe:* Ha oído cantar a una mujer junto a las ballestas.
- **Lady Elanor** (PNJ): Noble élfica de la casa que vela el sueño de Velgrima. Subió a escondidas para calmar a la dragona con su canto y se oculta bajo una lona junto a la ballesta alta de la izquierda. *Cómo interpretarlo:* Altiva y delicada; le ofende el regateo y la conmueve un verso sincero. *Qué sabe:* La nana calma a la dragona, pero le faltan dos versos.
- **El Encapuchado** (PNJ): Un desconocido que robaba parte de la paga del Hechicero: escondió un hatillo en el tubo de popa y, al pillarle, lo colgaron bajo el hueso largo de la proa. *Cómo interpretarlo:* Voz baja y amable, nunca enseña la cara. Tiene una mano casi libre y una daga. *Qué sabe:* Dónde guarda el resto de lo que robó. No dice su nombre.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada["Polizones en la nave de hueso"]
  borda["La cadena azul"]
  cofre_popa["El cofre disfrazado"]
  sacos_popa["Los sacos de la despensa"]
  caja["La caja de las tablas cruzadas"]
  caja_golpe_tarde["Tablas rotas"]
  caja_cuidado["El barril de monedas"]
  caja_golpe["El estruendo"]
  esc_izq(["⚔ La guardiana dorada"])
  esc_izq_avisados(["⚔ Os estaba esperando"])
  esc_der(["⚔ La estatua de cristal"])
  esc_der_avisados(["⚔ Cristales afilados"])
  golem(["⚔ Las piedras que caminan"])
  golem_ballesta(["⚔ El arpón primero"])
  cofre_izq["El cofre de la izquierda"]
  cofre_der["El cofre al viento"]
  pajaro(["⚔ Plumas rojas"])
  pajaro_ballesta(["⚔ Cazar al cazador"])
  canon{{"🧩 El cañón de la guardia"}}
  canon_bien["El cañonazo"]
  canon_revienta["La boca de fuego"]
  sube_izq(["⚔ El artillero aturdido"])
  sube_izq_avisados(["⚔ Pólvora en la escalera"])
  sube_der(["⚔ La trompa entre el humo"])
  sube_der_avisados(["⚔ El muro con trompa"])
  brujo_frente(["⚔ El señor de la calavera"])
  brujo_cadena(["⚔ Golpe a la cadena"])
  cadena_baculo["La palanca"]
  cadena_manos["Con las manos desnudas"]
  huida["El portal"]
  disparo["El ala de piedra"]
  mirada["Al otro lado del portal"]
  cofre_proa["El cofre de la calavera"]
  sacos_proa["La despensa del Hechicero"]
  fin((" De vuelta a casa "))
  llegada -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  llegada -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  llegada -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  llegada -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  llegada -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  llegada -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  llegada -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  llegada -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  llegada -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  llegada -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  llegada -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  llegada -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  llegada -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  llegada -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  llegada -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  llegada -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  llegada -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  llegada -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  borda -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  borda -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  borda -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  borda -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  borda -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  borda -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  borda -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  borda -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  borda -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  borda -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  borda -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  borda -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  borda -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  borda -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  borda -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  borda -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  borda -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  borda -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  cofre_popa -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  cofre_popa -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  cofre_popa -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  cofre_popa -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  cofre_popa -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  cofre_popa -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  cofre_popa -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  cofre_popa -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  cofre_popa -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  cofre_popa -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  cofre_popa -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  cofre_popa -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  cofre_popa -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  cofre_popa -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  cofre_popa -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  cofre_popa -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  cofre_popa -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  cofre_popa -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  sacos_popa -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  sacos_popa -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  sacos_popa -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  sacos_popa -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  sacos_popa -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  sacos_popa -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  sacos_popa -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  sacos_popa -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  sacos_popa -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  sacos_popa -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  sacos_popa -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  sacos_popa -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  sacos_popa -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  sacos_popa -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  sacos_popa -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  sacos_popa -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  sacos_popa -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  sacos_popa -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  caja -->|"Sacamos los clavos uno a uno, despacio y"| caja_cuidado
  caja -->|"Reventamos las tablas de un golpe, aunqu [salvo arriba]"| caja_golpe
  caja -->|"Reventamos las tablas de un golpe, sin h [si arriba]"| caja_golpe_tarde
  caja_golpe_tarde -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  caja_golpe_tarde -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  caja_golpe_tarde -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  caja_golpe_tarde -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  caja_golpe_tarde -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  caja_golpe_tarde -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  caja_golpe_tarde -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  caja_golpe_tarde -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  caja_golpe_tarde -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  caja_golpe_tarde -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  caja_golpe_tarde -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  caja_golpe_tarde -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  caja_golpe_tarde -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  caja_golpe_tarde -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  caja_golpe_tarde -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  caja_golpe_tarde -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  caja_golpe_tarde -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  caja_golpe_tarde -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  caja_cuidado -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  caja_cuidado -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  caja_cuidado -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  caja_cuidado -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  caja_cuidado -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  caja_cuidado -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  caja_cuidado -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  caja_cuidado -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  caja_cuidado -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  caja_cuidado -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  caja_cuidado -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  caja_cuidado -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  caja_cuidado -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  caja_cuidado -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  caja_cuidado -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  caja_cuidado -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  caja_cuidado -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  caja_cuidado -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  caja_golpe -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  caja_golpe -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  caja_golpe -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  caja_golpe -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  caja_golpe -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  caja_golpe -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  caja_golpe -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  caja_golpe -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  caja_golpe -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  caja_golpe -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  caja_golpe -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  caja_golpe -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  caja_golpe -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  caja_golpe -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  caja_golpe -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  caja_golpe -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  caja_golpe -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  caja_golpe -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  esc_izq -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  esc_izq -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  esc_izq -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  esc_izq -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  esc_izq -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  esc_izq -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  esc_izq -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  esc_izq -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  esc_izq -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  esc_izq -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  esc_izq -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  esc_izq -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  esc_izq -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  esc_izq -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  esc_izq -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  esc_izq -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  esc_izq -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  esc_izq -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  esc_izq_avisados -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  esc_izq_avisados -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  esc_izq_avisados -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  esc_izq_avisados -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  esc_izq_avisados -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  esc_izq_avisados -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  esc_izq_avisados -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  esc_izq_avisados -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  esc_izq_avisados -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  esc_izq_avisados -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  esc_izq_avisados -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  esc_izq_avisados -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  esc_izq_avisados -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  esc_izq_avisados -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  esc_izq_avisados -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  esc_izq_avisados -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  esc_izq_avisados -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  esc_izq_avisados -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  esc_der -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  esc_der -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  esc_der -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  esc_der -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  esc_der -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  esc_der -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  esc_der -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  esc_der -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  esc_der -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  esc_der -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  esc_der -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  esc_der -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  esc_der -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  esc_der -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  esc_der -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  esc_der -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  esc_der -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  esc_der -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  esc_der_avisados -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  esc_der_avisados -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  esc_der_avisados -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  esc_der_avisados -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  esc_der_avisados -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  esc_der_avisados -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  esc_der_avisados -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  esc_der_avisados -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  esc_der_avisados -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  esc_der_avisados -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  esc_der_avisados -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  esc_der_avisados -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  esc_der_avisados -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  esc_der_avisados -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  esc_der_avisados -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  esc_der_avisados -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  esc_der_avisados -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  esc_der_avisados -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  golem -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  golem -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  golem -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  golem -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  golem -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  golem -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  golem -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  golem -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  golem -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  golem -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  golem -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  golem -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  golem -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  golem -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  golem -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  golem -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  golem -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  golem -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  golem_ballesta -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  golem_ballesta -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  golem_ballesta -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  golem_ballesta -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  golem_ballesta -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  golem_ballesta -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  golem_ballesta -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  golem_ballesta -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  golem_ballesta -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  golem_ballesta -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  golem_ballesta -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  golem_ballesta -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  golem_ballesta -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  golem_ballesta -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  golem_ballesta -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  golem_ballesta -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  golem_ballesta -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  golem_ballesta -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  cofre_izq -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  cofre_izq -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  cofre_izq -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  cofre_izq -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  cofre_izq -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  cofre_izq -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  cofre_izq -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  cofre_izq -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  cofre_izq -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  cofre_izq -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  cofre_izq -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  cofre_izq -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  cofre_izq -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  cofre_izq -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  cofre_izq -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  cofre_izq -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  cofre_izq -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  cofre_izq -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  cofre_der -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  cofre_der -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  cofre_der -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  cofre_der -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  cofre_der -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  cofre_der -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  cofre_der -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  cofre_der -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  cofre_der -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  cofre_der -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  cofre_der -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  cofre_der -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  cofre_der -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  cofre_der -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  cofre_der -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  cofre_der -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  cofre_der -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  cofre_der -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  pajaro -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  pajaro -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  pajaro -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  pajaro -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  pajaro -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  pajaro -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  pajaro -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  pajaro -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  pajaro -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  pajaro -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  pajaro -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  pajaro -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  pajaro -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  pajaro -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  pajaro -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  pajaro -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  pajaro -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  pajaro -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  pajaro_ballesta -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  pajaro_ballesta -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  pajaro_ballesta -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  pajaro_ballesta -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  pajaro_ballesta -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  pajaro_ballesta -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  pajaro_ballesta -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  pajaro_ballesta -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  pajaro_ballesta -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  pajaro_ballesta -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  pajaro_ballesta -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  pajaro_ballesta -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  pajaro_ballesta -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  pajaro_ballesta -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  pajaro_ballesta -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  pajaro_ballesta -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  pajaro_ballesta -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  pajaro_ballesta -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  canon -->|"Sí: ¡fuego!"| canon_bien
  canon -->|"No: el cañón ha reventado"| canon_revienta
  canon_bien -->|"Subimos a la proa por la escalera izquie"| sube_izq
  canon_bien -->|"Subimos a la proa por la escalera derech"| sube_der
  canon_revienta -->|"Subimos a la proa por la escalera izquie"| sube_izq_avisados
  canon_revienta -->|"Subimos a la proa por la escalera derech"| sube_der_avisados
  sube_izq -->|"Cargamos contra el Hechicero para tumbar"| brujo_frente
  sube_izq -->|"Golpeamos primero la cadena helada para "| brujo_cadena
  sube_izq_avisados -->|"Cargamos contra el Hechicero para tumbar"| brujo_frente
  sube_izq_avisados -->|"Golpeamos primero la cadena helada para "| brujo_cadena
  sube_der -->|"Cargamos contra el Hechicero para tumbar"| brujo_frente
  sube_der -->|"Golpeamos primero la cadena helada para "| brujo_cadena
  sube_der_avisados -->|"Cargamos contra el Hechicero para tumbar"| brujo_frente
  sube_der_avisados -->|"Golpeamos primero la cadena helada para "| brujo_cadena
  brujo_frente -->|"Metemos el báculo caído entre dos eslabo"| cadena_baculo
  brujo_frente -->|"Agarramos la cadena con las manos desnud"| cadena_manos
  brujo_cadena -->|"Metemos el báculo caído entre dos eslabo"| cadena_baculo
  brujo_cadena -->|"Agarramos la cadena con las manos desnud"| cadena_manos
  cadena_baculo -.-> huida
  cadena_manos -.-> huida
  huida -->|"Le disparamos flechas, dagas y conjuros "| disparo
  huida -->|"Corremos hasta el borde del portal para "| mirada
  disparo -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  disparo -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  disparo -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  disparo -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  disparo -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  disparo -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  disparo -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  disparo -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  disparo -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  disparo -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  disparo -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  disparo -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  disparo -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  disparo -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  disparo -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  disparo -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  disparo -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  disparo -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  mirada -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  mirada -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  mirada -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  mirada -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  mirada -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  mirada -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  mirada -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  mirada -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  mirada -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  mirada -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  mirada -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  mirada -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  mirada -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  mirada -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  mirada -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  mirada -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  mirada -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  mirada -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  cofre_proa -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  cofre_proa -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  cofre_proa -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  cofre_proa -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  cofre_proa -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  cofre_proa -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  cofre_proa -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  cofre_proa -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  cofre_proa -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  cofre_proa -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  cofre_proa -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  cofre_proa -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  cofre_proa -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  cofre_proa -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  cofre_proa -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  cofre_proa -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  cofre_proa -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  cofre_proa -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  sacos_proa -->|"Nos asomamos a la borda izquierda de pop [salvo borda o arriba]"| borda
  sacos_proa -->|"Miramos de cerca el barril tumbado y ala [salvo cofre-popa]"| cofre_popa
  sacos_proa -->|"Vamos a registrar los sacos amontonados  [salvo sacos-popa]"| sacos_popa
  sacos_proa -->|"Vamos a abrir la caja de tablas cruzadas [salvo caja]"| caja
  sacos_proa -->|"Subimos por la escalera izquierda del tu [salvo arriba o ruido]"| esc_izq
  sacos_proa -->|"Subimos por la escalera izquierda del tu [si ruido; salvo arriba]"| esc_izq_avisados
  sacos_proa -->|"Subimos por la escalera derecha del tubo [salvo arriba o ruido]"| esc_der
  sacos_proa -->|"Subimos por la escalera derecha del tubo [si ruido; salvo arriba]"| esc_der_avisados
  sacos_proa -->|"Avanzamos todos juntos a pie hasta el mo [si arriba; salvo pasillo-libre]"| golem
  sacos_proa -->|"Disparamos antes al montón con la balles [si arriba; salvo pasillo-libre]"| golem_ballesta
  sacos_proa -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  sacos_proa -->|"Vamos al cofre atado entre las dos balle [si pasillo-libre; salvo cofre-der]"| cofre_der
  sacos_proa -->|"Avanzamos todos juntos por el pasillo, b [si pasillo-libre; salvo pajaro-caido]"| pajaro
  sacos_proa -->|"Cazamos la sombra con la ballesta alta d [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  sacos_proa -->|"Vamos al tubo negro del armazón de mader [si pajaro-caido; salvo canon]"| canon
  sacos_proa -->|"Abrimos el cofre negro que asoma a la de [si libre; salvo cofre-proa]"| cofre_proa
  sacos_proa -->|"Registramos los tres bultos de cuero que [si libre; salvo sacos-proa]"| sacos_proa
  sacos_proa -->|"Dejamos de registrar la nave y esperamos [si libre]"| fin
  class esc_izq combate
  class esc_izq_avisados combate
  class esc_der combate
  class esc_der_avisados combate
  class golem combate
  class golem_ballesta combate
  class pajaro combate
  class pajaro_ballesta combate
  class canon enigma
  class sube_izq combate
  class sube_izq_avisados combate
  class sube_der combate
  class sube_der_avisados combate
  class brujo_frente combate
  class brujo_cadena combate
  class fin fin
  classDef combate fill:#f8d7d7,stroke:#a33
  classDef enigma fill:#e6dcf5,stroke:#63a
  classDef fin fill:#d7f0d7,stroke:#393
```

## Opciones comunes

### `barco` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Nos asomamos a la borda izquierda de popa para ver quién guía la nave | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| Vamos a registrar los sacos amontonados entre los barriles de popa | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| Subimos por la escalera izquierda del tubo negro, hacia el siseo | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| Subimos por la escalera izquierda del tubo negro, hacia el siseo | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| Vamos al cofre atado entre las dos ballestas del costado izquierdo | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

### `escaleras-limpias` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Subimos a la proa por la escalera izquierda, hacia la tos ronca | `sube-izq` | siempre | Combate. El guardián está aturdido. |
| Subimos a la proa por la escalera derecha, hacia el estornudo de trompa | `sube-der` | siempre | Combate. El guardián está aturdido. |

### `escaleras-avisados` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Subimos a la proa por la escalera izquierda, hacia el chirrido de hierro | `sube-izq-avisados` | siempre | Combate. El guardián los espera. |
| Subimos a la proa por la escalera derecha, hacia el barrito | `sube-der-avisados` | siempre | Combate. El guardián los espera. |

### `ante-el-brujo` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Cargamos contra el Hechicero para tumbarlo antes de que llene el orbe | `brujo-frente` | siempre | Combate antefinal normal. |
| Golpeamos primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee | `brujo-cadena` | siempre | Los héroes actúan primero; quien golpee pierde 2 de vida. |

### `soltar` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Metemos el báculo caído entre dos eslabones y hacemos palanca | `cadena-baculo` | siempre | Sin coste. |
| Agarramos la cadena con las manos desnudas y tiramos, aunque el hielo queme | `cadena-manos` | siempre | Cada héroe que tire pierde 1 de vida. La dragona les deja una escama. |

## Escenas

### `llegada` — Polizones en la nave de hueso

*Escena* · Lugar: La popa, junto a los barriles · Posición: x 50 %, y 84 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Un golpe seco os despierta del entumecimiento. Levantáis las tapas de los barriles vacíos en los que os subió la Hermandad y asomáis la cabeza: estáis en la popa de la nave de hueso, y la nave vuela. Habéis venido a soltar a Velgrima, y su cadena está en la proa, al otro extremo. Delante sube una escalera a cada lado de un grueso tubo de hierro negro: en lo alto de la izquierda suena un siseo lento; en lo alto de la derecha destella algo como cristal. A vuestro alrededor hay sacos, una caja de tablas cruzadas en la esquina derecha y un barril tumbado, largo, con dos bandas de hierro, distinto a los demás. Nadie os ha visto. Todavía.

**Para el máster:** Objetivo: llegar a la proa y liberar a Velgrima. Se sube por la escalera izquierda o por la derecha (una de las dos, con combate). En la popa hay cosas que registrar antes. Mientras no hagan ruido, el guardián de la escalera no los espera.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `borda` — La cadena azul

*Escena* · Lugar: La borda izquierda de la popa · Posición: x 42.5 %, y 82 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Os arrastráis hasta la barandilla de hueso y miráis hacia delante. Por encima de la proa asoma un ala pálida, tan grande que tapa medio cielo: es Velgrima, la dragona blanca. Una cadena de hielo azul baja de su cuello hasta el largo hueso que sale de la proa, y la nave entera va colgada de su vuelo. Allá arriba, en la proa, bajo una gran calavera de hueso, una figura de túnica larga alza un báculo con una luz roja. Lleva una máscara de calavera con cuernos y os da la espalda. El trozo de hielo del faro os quema a través de la manta. Para llegar hasta él habrá que subir y cruzar la nave entera.

**Para el máster:** Es el Hechicero Demoníaco, el amo de la Hermandad. No los ha visto, y hasta la proa no hay forma de alcanzarle.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre-popa` — El cofre disfrazado

*Escena* · Lugar: La popa, entre los barriles · Posición: x 46.5 %, y 88 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Os agacháis junto al barril tumbado de las dos bandas de hierro. Al tocarlo suena a hueco y pesado a la vez: no es un barril, es un cofre disfrazado. Uno de vosotros encuentra el pestillo bajo una de las bandas y la tapa se levanta con un quejido que se pierde en el viento. Alguien de la tripulación guardaba aquí lo que no quería compartir.

**Para el máster:** Cofre oculto: abridlo ahora en la pestaña Cofres, el 4 («Gris extra grande»).

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sacos-popa` — Los sacos de la despensa

*Escena* · Lugar: La popa, junto a los sacos · Posición: x 53 %, y 88 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Desatáis los sacos amontonados junto al barril pequeño. Alguien en esta nave tiene buen apetito: aparecen tiras de carne seca, un queso duro como una piedra y un puñado de higos. Guardáis lo mejor y dejáis el resto bien atado.

**Para el máster:** El grupo gana 1 comida.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `caja` — La caja de las tablas cruzadas

*Escena* · Lugar: La popa, esquina derecha · Posición: x 56.5 %, y 87 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> La gran caja de la esquina está clavada a conciencia, con dos tablas en cruz sobre la tapa. Por una grieta asoma el aro de un barril pequeño, y cuando la nave se inclina se oye dentro un tintineo inconfundible: monedas. Podéis sacar los clavos uno a uno, con paciencia y los dedos helados, o reventar las tablas de un buen golpe: mucho más rápido y mucho más ruidoso.

**Pregunta:** ¿Cómo abrís la caja?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sacamos los clavos uno a uno, despacio y sin ruido | Sacar los clavos uno a uno, despacio y sin ruido. | `caja-cuidado` | siempre | Sin ruido y sin perder monedas. Quien lo haga tira d20: con 8 o menos pierde 2 de vida. Ganan 2 monedas. |
| 2 | Reventamos las tablas de un golpe, aunque se oiga | Reventar las tablas de un golpe, aunque se oiga. | `caja-golpe` | salvo `arriba` | Nadie se hiere y ganan 2 monedas, pero el estruendo alerta: el guardián de la escalera los espera. |
| 3 | Reventamos las tablas de un golpe, sin herirnos, aunque se escapen monedas | Reventar las tablas de un golpe, sin heriros, aunque se escapen monedas. | `caja-golpe-tarde` | si `arriba` | Nadie se hiere, pero solo recogen 1 moneda. |

### `caja-golpe-tarde` — Tablas rotas

*Escena* · Lugar: La popa, esquina derecha · Posición: x 57.5 %, y 85 %

Llegan desde: `caja`

**Narración** (leer en voz alta):
> El golpe parte las tablas en dos y el barril pequeño estalla contra la cubierta, soltando monedas con la calavera con cuernos. La nave se inclina y casi todas se escapan por la borda. Solo atrapáis una de un manotazo.

**Para el máster:** El grupo gana 1 moneda; las demás se van por la borda.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `caja-cuidado` — El barril de monedas

*Escena* · Lugar: La popa, esquina derecha · Posición: x 58 %, y 86 %

Llegan desde: `caja`

**Narración** (leer en voz alta):
> Clavo a clavo, la tapa cede sin una sola queja. Dentro de la caja va un barril pequeño, y dentro del barril, monedas con la calavera con cuernos grabada, tan frías que se pegan a los dedos. Las envolvéis en un trapo para que no tintineen. No se os escapa ni una.

**Para el máster:** El grupo gana 2 monedas. Quien sacó los clavos tira d20: con 8 o menos pierde 2 de vida por una astilla.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `caja-golpe` — El estruendo

*Escena* · Lugar: La popa, esquina derecha · Posición: x 57.5 %, y 85 % · Pone marcas: `ruido`

Llegan desde: `caja`

**Narración** (leer en voz alta):
> El golpe parte las tablas en dos y el barril pequeño rueda por la cubierta, soltando monedas con la calavera con cuernos. Las recogéis a manotazos. El ruido ha sido tremendo, mucho más fuerte que el viento. Si queda alguien despierto en esta nave, os ha oído.

**Para el máster:** El grupo gana 2 monedas. El guardián de la escalera los espera.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `esc-izq` — La guardiana dorada

*Combate* · Lugar: Escalera izquierda de la popa · Posición: x 43.7 %, y 73 % · Pone marcas: `arriba`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Subís agachados por la escalera de la izquierda. En los peldaños de arriba, enroscada para resguardarse del viento, dormita una mujer de larga melena con cuerpo de cobra y un collar de oro. La tabla bajo vuestros pies no cruje. Cuando abre los ojos, ya estáis encima de ella. Despliega los anillos con un siseo furioso.

**Combate:** Lamia Dorada. Sorpresa: los héroes actúan primero. *Despliegue:* La Lamia en lo alto de la escalera izquierda; los héroes en los peldaños y en la popa.

**Tras el combate:**
> La mujer serpiente se desploma sobre los peldaños y su collar de oro resbala hasta vuestros pies. Habéis ganado la escalera izquierda. Arriba se abre la cubierta: junto a vosotros, el tubo negro; más allá, un largo pasillo de tablas separadas que cruza la nave hacia la proa, y a cada lado las grandes ballestas apuntando al vacío. En mitad del pasillo hay amontonadas unas grandes piedras, de las que sirven para dar peso a un barco, pero entre ellas parpadea una luz azul que no debería estar ahí.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `esc-izq-avisados` — Os estaba esperando

*Combate* · Lugar: Escalera izquierda de la popa · Posición: x 43.7 %, y 70.5 % · Pone marcas: `arriba`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Subís por la escalera de la izquierda, y arriba os espera una mujer de larga melena y collar de oro, alzada sobre su cuerpo de cobra. Sonríe: lleva un rato oyendo el jaleo de la popa. Antes de que lleguéis al último peldaño, su cola barre la escalera como un látigo.

**Combate:** Lamia Dorada. Os esperaba: la Lamia actúa primero. *Despliegue:* La Lamia en lo alto de la escalera izquierda; los héroes abajo, en los peldaños.

**Tras el combate:**
> La mujer serpiente se desploma sobre los peldaños y su collar de oro resbala hasta vuestros pies. Habéis ganado la escalera izquierda. Arriba se abre la cubierta: junto a vosotros, el tubo negro; más allá, un largo pasillo de tablas separadas que cruza la nave hacia la proa, y a cada lado las grandes ballestas apuntando al vacío. En mitad del pasillo hay amontonadas unas grandes piedras, de las que sirven para dar peso a un barco, pero entre ellas parpadea una luz azul que no debería estar ahí.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `esc-der` — La estatua de cristal

*Combate* · Lugar: Escalera derecha de la popa · Posición: x 57.4 %, y 73 % · Pone marcas: `arriba`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Subís agachados por la escalera de la derecha. En lo alto brota de entre las tablas una mujer cubierta de cristales dorados, inmóvil, con la cara vuelta hacia la proa, como quien se aburre en su guardia. Estáis a dos peldaños cuando la nave cruje y la mujer gira la cabeza. Demasiado tarde: ya tenéis las armas en alto.

**Combate:** Dama de Cristal. Sorpresa: los héroes actúan primero. *Despliegue:* La Dama brota en lo alto de la escalera derecha; los héroes en los peldaños y en la popa.

**Tras el combate:**
> La hechicera se resquebraja de arriba abajo y cae convertida en un montón de cristales dorados que el viento se lleva por la borda. Habéis ganado la escalera derecha. Arriba se abre la cubierta: junto a vosotros, el tubo negro; más allá, un largo pasillo de tablas separadas que cruza la nave hacia la proa, y a cada lado las grandes ballestas apuntando al vacío. En mitad del pasillo hay amontonadas unas grandes piedras, de las que sirven para dar peso a un barco, pero entre ellas parpadea una luz azul que no debería estar ahí.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `esc-der-avisados` — Cristales afilados

*Combate* · Lugar: Escalera derecha de la popa · Posición: x 57.4 %, y 70.5 % · Pone marcas: `arriba`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Subís por la escalera de la derecha y las tablas de arriba estallan en esquirlas. De ellas brota una mujer cubierta de cristales dorados, que ya tiene los brazos extendidos hacia vosotros: el estruendo de la popa la ha puesto sobre aviso. Una lluvia de puntas baja silbando por los peldaños.

**Combate:** Dama de Cristal. Os esperaba: la Dama actúa primero. *Despliegue:* La Dama en lo alto de la escalera derecha; los héroes abajo, en los peldaños.

**Tras el combate:**
> La hechicera se resquebraja de arriba abajo y cae convertida en un montón de cristales dorados que el viento se lleva por la borda. Habéis ganado la escalera derecha. Arriba se abre la cubierta: junto a vosotros, el tubo negro; más allá, un largo pasillo de tablas separadas que cruza la nave hacia la proa, y a cada lado las grandes ballestas apuntando al vacío. En mitad del pasillo hay amontonadas unas grandes piedras, de las que sirven para dar peso a un barco, pero entre ellas parpadea una luz azul que no debería estar ahí.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `golem` — Las piedras que caminan

*Combate* · Lugar: El pasillo central, parte baja · Posición: x 50.8 %, y 63 % · Pone marcas: `pasillo-libre`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Pisáis el largo pasillo de tablas separadas. Por las rendijas sube un aire negro de la bodega. A mitad de camino, lo que parecía un montón de piedras se pone en pie: un coloso de roca con runas azules en el pecho, el mismo azul que la cadena de la dragona. Llena el pasillo de lado a lado y da el primer paso hacia vosotros.

**Combate:** Golem de Piedra. Combate normal: nadie pierde turno. Los héroes eligen dónde colocarse para rodearlo, también por los costados. *Despliegue:* El Golem en la parte baja del pasillo; los héroes a su alrededor, donde elijan.

**Tras el combate:**
> El coloso de roca se desarma bloque a bloque y las tablas del pasillo gimen bajo el peso. Las runas azules de su pecho se apagan. Ahora podéis moveros por el centro de la nave: a izquierda y derecha, entre las ballestas, asoman dos cofres bien amarrados. Y sobre el extremo alto del pasillo cruza una sombra: algo con plumas rojas da vueltas en el cielo, cada vez más bajo.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `golem-ballesta` — El arpón primero

*Combate* · Lugar: La ballesta baja de la izquierda · Posición: x 43.5 %, y 61 % · Pone marcas: `pasillo-libre`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Corréis agachados hasta la ballesta baja de la izquierda y la giráis hacia dentro. La manivela chirría. En mitad del pasillo, el montón de piedras levanta la cabeza: es un coloso de roca con runas azules. El arpón sale antes de que termine de ponerse en pie y le astilla un hombro. Sin un solo grito, se vuelve y viene a por vosotros.

**Combate:** Golem de Piedra. Los héroes actúan primero. Quien disparó pierde su primer turno, soltándose de la ballesta. *Despliegue:* El Golem en la parte baja del pasillo; un héroe en la ballesta baja izquierda y el resto detrás de él.

**Tras el combate:**
> El coloso de roca se desarma bloque a bloque y las tablas del pasillo gimen bajo el peso. Las runas azules de su pecho se apagan. Ahora podéis moveros por el centro de la nave: a izquierda y derecha, entre las ballestas, asoman dos cofres bien amarrados. Y sobre el extremo alto del pasillo cruza una sombra: algo con plumas rojas da vueltas en el cielo, cada vez más bajo.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre-izq` — El cofre de la izquierda

*Escena* · Lugar: Plataforma izquierda, entre las ballestas · Posición: x 42.4 %, y 51.7 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> El cofre se veía a las claras desde el pasillo, pequeño y macizo, entre las dos ballestas de la izquierda. Llegar hasta él es lo fácil. Está atado a las tablas con tendones secos, duros como alambre, y los cortáis uno a uno, vigilando que el viento no os arranque de la cubierta. Al forzar la cerradura con la punta de una daga, algo chasquea dentro del hierro: una aguja busca los dedos.

**Para el máster:** Quien fuerza la cerradura tira un d20: con 10 o menos, la aguja le quita 1 de vida. Cofre a la vista: abridlo ahora en la pestaña Cofres, el 4 («Gris extra grande»).

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre-der` — El cofre al viento

*Escena* · Lugar: Plataforma derecha, entre las ballestas · Posición: x 58.6 %, y 52 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> La plataforma de la derecha recibe todo el viento de costado. El ala de hueso sube y baja a un palmo de la borda, y cada golpe de aire amenaza con arrancaros los pies del suelo. El cofre está ahí, amarrado entre las dos ballestas, forrado de hierro. Quien llega hasta él lo hace agarrándose a lo que puede.

**Para el máster:** Quien vaya a por el cofre tira un d20: con 10 o menos, el viento lo estrella contra la ballesta y pierde 1 de vida. Cofre a la vista: abridlo ahora en la pestaña Cofres, el 5 («Café grande»).

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `pajaro` — Plumas rojas

*Combate* · Lugar: El pasillo central, parte alta · Posición: x 50.4 %, y 43.5 % · Pone marcas: `pajaro-caido`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Avanzáis hacia la parte alta del pasillo. La sombra se deja caer de golpe y las tablas saltan bajo su peso: un pájaro enorme y rechoncho, con brazos y piernas casi de hombre, plumas rojas y un pico capaz de partir un remo. Abre las alas, os corta el paso y suelta un graznido que os deja los oídos zumbando.

**Combate:** Pajarón Coloso. Cae en picado: el Pajarón actúa primero, pero aterriza en medio del grupo y todos empiezan a su lado. *Despliegue:* El Pajarón en la parte alta del pasillo, con los héroes a su alrededor.

**Tras el combate:**
> El enorme pájaro da un último graznido, resbala por las tablas y cae por un costado en una nube de plumas rojas. El extremo alto del pasillo es vuestro. Delante hay otro grueso tubo de hierro negro sobre un armazón de madera, y detrás de él dos escaleras suben a la proa, una a cada lado. Las dos están tapadas por una pared de hielo azul.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `pajaro-ballesta` — Cazar al cazador

*Combate* · Lugar: La ballesta alta de la derecha · Posición: x 56.5 %, y 43.5 % · Pone marcas: `pajaro-caido`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Os apostáis en la ballesta alta de la derecha, la giráis hacia el cielo y esperáis sin respirar. La sombra baja en círculos, buscando presa: un pájaro enorme y rechoncho de plumas rojas. Cuando abre las alas para caer, disparáis. El arpón le arranca un puñado de plumas y se estrella contra las tablas, aturdido y furioso.

**Combate:** Pajarón Coloso. Los héroes actúan primero. Quien disparó pierde su primer turno, soltándose de la ballesta. *Despliegue:* El Pajarón caído en la parte alta del pasillo; un héroe en la ballesta alta derecha.

**Tras el combate:**
> El enorme pájaro da un último graznido, resbala por las tablas y cae por un costado en una nube de plumas rojas. El extremo alto del pasillo es vuestro. Delante hay otro grueso tubo de hierro negro sobre un armazón de madera, y detrás de él dos escaleras suben a la proa, una a cada lado. Las dos están tapadas por una pared de hielo azul.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `canon` — El cañón de la guardia

*Enigma* · Lugar: El tubo negro, ante la proa · Posición: x 50.3 %, y 36 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> La pared de hielo azul cubre las dos escaleras. El acero rebota en ella sin dejar marca, y el fuego se apaga al tocarla. Solo hay algo capaz de romperla: el tubo negro es un cañón, y junto a él hay saquitos de pólvora de siete colores. Hay que meter cinco, distintos y en orden. El artillero de la Hermandad, que tenía mala memoria, dejó apuntado con tiza en la madera cada carga que probó y cómo respondió el cañón.

**Para el máster:** Abrid el enigma (Las cargas del cañón): tres intentos del equipo y solo «Comprobar» («¡Fuego!») dice si está bien. Volved a esta carta cuando lo resuelvan o se queden sin intentos.

**Enigma** `polvora` «Las cargas del cañón». Respuesta: `—`. Si lo resuelven: Un cañonazo limpio revienta la pared de hielo y deja aturdido a quien guarda las escaleras: arriba actuaréis primero. Si fallan: El cañón revienta: el hielo se parte, pero la explosión os alcanza y quien guarda las escaleras os espera.

**Pregunta:** ¿Habéis dado con la carga?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí: ¡fuego! | Sí: ¡fuego! | `canon-bien` | siempre | El hielo se rompe limpio. En la escalera que elijan, los héroes actúan primero. |
| 2 | No: el cañón ha reventado | No: el cañón ha reventado. | `canon-revienta` | siempre | Precio: la explosión alcanza a los héroes (tú decides cuánta vida pierde cada uno). El guardián de la escalera los espera. |

### `canon-bien` — El cañonazo

*Escena* · Lugar: El tubo negro, ante la proa · Posición: x 50.3 %, y 33.5 % · Pone marcas: `paso-abierto`

Llegan desde: `canon`

**Narración** (leer en voz alta):
> Metéis los saquitos uno tras otro en el cañón, acercáis la llama y os tapáis los oídos. El cañón ruge, la nave entera da un salto y la pared de hielo azul estalla en mil pedazos. Entre el humo oís tropezones: en lo alto de la escalera izquierda, una tos ronca dentro de un casco; en lo alto de la derecha, un estornudo como una trompeta. Quienquiera que guarde la proa no sabe ni dónde está.

**Pregunta:** ¿Por qué escalera subís?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Subimos a la proa por la escalera izquierda, hacia la tos ronca | Subir a la proa por la escalera izquierda, hacia la tos ronca. | `sube-izq` | siempre | Combate. El guardián está aturdido. |
| 2 ᶜ | Subimos a la proa por la escalera derecha, hacia el estornudo de trompa | Subir a la proa por la escalera derecha, hacia el estornudo de trompa. | `sube-der` | siempre | Combate. El guardián está aturdido. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `canon-revienta` — La boca de fuego

*Escena* · Lugar: El tubo negro, ante la proa · Posición: x 49 %, y 36 % · Pone marcas: `paso-abierto`, `estruendo`

Llegan desde: `canon`

**Narración** (leer en voz alta):
> La mecha prende y el cañón se queja con un ruido que no debería hacer. La carga revienta dentro y os lanza contra las tablas entre fuego y esquirlas de hierro. Cuando el humo se despeja, la pared de hielo está hecha pedazos: habéis pasado, pero a un precio. Arriba os han oído: a lo alto de la escalera izquierda chirría una armadura de hierro; en la derecha suena un barrito.

**Para el máster:** Precio del fallo: tú decides cuánta vida pierde cada héroe por la explosión.

**Pregunta:** ¿Por qué escalera subís?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Subimos a la proa por la escalera izquierda, hacia el chirrido de hierro | Subir a la proa por la escalera izquierda, hacia el chirrido de hierro. | `sube-izq-avisados` | siempre | Combate. El guardián los espera. |
| 2 ᶜ | Subimos a la proa por la escalera derecha, hacia el barrito | Subir a la proa por la escalera derecha, hacia el barrito. | `sube-der-avisados` | siempre | Combate. El guardián los espera. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sube-izq` — El artillero aturdido

*Combate* · Lugar: Escalera izquierda de la proa · Posición: x 44.8 %, y 30 % · Pone marcas: `proa`

Llegan desde: `canon-bien`

**Narración** (leer en voz alta):
> Subís por la escalera de la izquierda entre jirones de humo. Un soldado enorme, con armadura de hierro de los pies a la cabeza, sacude el casco intentando quitarse el zumbido de los oídos. Cuando os ve, ya estáis a su lado. Levanta como puede su cañón de mano.

**Combate:** Soldado Cañonero. Está aturdido por el cañonazo: los héroes actúan primero. *Despliegue:* El Soldado en lo alto de la escalera izquierda; los héroes junto al cañón grande.

**Tras el combate:**
> El enorme soldado cae de espaldas y su cañón de mano rueda peldaños abajo. Subís el último tramo. Bajo la gran calavera de la proa, entre dos colmillos de hueso, está él: el Hechicero Demoníaco, con su túnica larga y su máscara de calavera, sosteniendo en alto un báculo con un orbe rojizo. La cadena azul de la dragona cruza la cubierta a su lado, y cada vez que respira Velgrima, el orbe se va llenando de luz azul. Ni el estruendo le ha hecho volverse: está volcado en su conjuro y os da la espalda.

**Pregunta:** ¿Cómo vais a por el Hechicero?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Cargamos contra el Hechicero para tumbarlo antes de que llene el orbe | Cargar contra el Hechicero para tumbarlo antes de que llene el orbe. | `brujo-frente` | siempre | Combate antefinal normal. |
| 2 ᶜ | Golpeamos primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee | Golpear primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee. | `brujo-cadena` | siempre | Los héroes actúan primero; quien golpee pierde 2 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sube-izq-avisados` — Pólvora en la escalera

*Combate* · Lugar: Escalera izquierda de la proa · Posición: x 44.8 %, y 27.8 % · Pone marcas: `proa`

Llegan desde: `canon-revienta`

**Narración** (leer en voz alta):
> Subís por la escalera de la izquierda, aún con la ropa humeando. Arriba, plantado con las piernas abiertas, un soldado enorme con armadura de hierro os apunta con un cañón de mano. La explosión le ha dado tiempo de sobra para cargar. Acerca la mecha.

**Combate:** Soldado Cañonero. Os esperaba: el Soldado actúa primero. *Despliegue:* El Soldado en lo alto de la escalera izquierda; los héroes junto al cañón grande.

**Tras el combate:**
> El enorme soldado cae de espaldas y su cañón de mano rueda peldaños abajo. Subís el último tramo. Bajo la gran calavera de la proa, entre dos colmillos de hueso, está él: el Hechicero Demoníaco, con su túnica larga y su máscara de calavera, sosteniendo en alto un báculo con un orbe rojizo. La cadena azul de la dragona cruza la cubierta a su lado, y cada vez que respira Velgrima, el orbe se va llenando de luz azul. Ni el estruendo le ha hecho volverse: está volcado en su conjuro y os da la espalda.

**Pregunta:** ¿Cómo vais a por el Hechicero?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Cargamos contra el Hechicero para tumbarlo antes de que llene el orbe | Cargar contra el Hechicero para tumbarlo antes de que llene el orbe. | `brujo-frente` | siempre | Combate antefinal normal. |
| 2 ᶜ | Golpeamos primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee | Golpear primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee. | `brujo-cadena` | siempre | Los héroes actúan primero; quien golpee pierde 2 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sube-der` — La trompa entre el humo

*Combate* · Lugar: Escalera derecha de la proa · Posición: x 57.8 %, y 30 % · Pone marcas: `proa`

Llegan desde: `canon-bien`

**Narración** (leer en voz alta):
> Subís por la escalera de la derecha entre jirones de humo. Un guerrero con cabeza de elefante, hermano del que guardaba el riachuelo, se frota los ojos con la mano libre y estornuda con la trompa. Para cuando consigue enfocaros, ya tiene vuestras armas encima.

**Combate:** Paquidermo Acorazado. Está aturdido por el cañonazo: los héroes actúan primero. *Despliegue:* El Paquidermo en lo alto de la escalera derecha; los héroes junto al cañón grande.

**Tras el combate:**
> El guerrero con cabeza de elefante dobla las rodillas y la escalera entera tiembla con su caída. Subís el último tramo. Bajo la gran calavera de la proa, entre dos colmillos de hueso, está él: el Hechicero Demoníaco, con su túnica larga y su máscara de calavera, sosteniendo en alto un báculo con un orbe rojizo. La cadena azul de la dragona cruza la cubierta a su lado, y cada vez que respira Velgrima, el orbe se va llenando de luz azul. Ni el estruendo le ha hecho volverse: está volcado en su conjuro y os da la espalda.

**Pregunta:** ¿Cómo vais a por el Hechicero?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Cargamos contra el Hechicero para tumbarlo antes de que llene el orbe | Cargar contra el Hechicero para tumbarlo antes de que llene el orbe. | `brujo-frente` | siempre | Combate antefinal normal. |
| 2 ᶜ | Golpeamos primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee | Golpear primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee. | `brujo-cadena` | siempre | Los héroes actúan primero; quien golpee pierde 2 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sube-der-avisados` — El muro con trompa

*Combate* · Lugar: Escalera derecha de la proa · Posición: x 57.8 %, y 27.8 % · Pone marcas: `proa`

Llegan desde: `canon-revienta`

**Narración** (leer en voz alta):
> Subís por la escalera de la derecha, aún con la ropa humeando. Arriba os cierra el paso un guerrero con cabeza de elefante, hermano del que guardaba el riachuelo, con la maza ya levantada por encima de los colmillos. Ha oído la explosión. Barrita y la descarga contra los peldaños.

**Combate:** Paquidermo Acorazado. Os esperaba: el Paquidermo actúa primero. *Despliegue:* El Paquidermo en lo alto de la escalera derecha; los héroes junto al cañón grande.

**Tras el combate:**
> El guerrero con cabeza de elefante dobla las rodillas y la escalera entera tiembla con su caída. Subís el último tramo. Bajo la gran calavera de la proa, entre dos colmillos de hueso, está él: el Hechicero Demoníaco, con su túnica larga y su máscara de calavera, sosteniendo en alto un báculo con un orbe rojizo. La cadena azul de la dragona cruza la cubierta a su lado, y cada vez que respira Velgrima, el orbe se va llenando de luz azul. Ni el estruendo le ha hecho volverse: está volcado en su conjuro y os da la espalda.

**Pregunta:** ¿Cómo vais a por el Hechicero?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Cargamos contra el Hechicero para tumbarlo antes de que llene el orbe | Cargar contra el Hechicero para tumbarlo antes de que llene el orbe. | `brujo-frente` | siempre | Combate antefinal normal. |
| 2 ᶜ | Golpeamos primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee | Golpear primero la cadena helada para cortarle el conjuro, aunque queme a quien la golpee. | `brujo-cadena` | siempre | Los héroes actúan primero; quien golpee pierde 2 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `brujo-frente` — El señor de la calavera

*Combate* · Lugar: La proa, bajo la gran calavera · Posición: x 51 %, y 23.5 %

Llegan desde: `sube-der-avisados`, `sube-der`, `sube-izq-avisados`, `sube-izq`

**Narración** (leer en voz alta):
> Cargáis de frente. El Hechicero se vuelve sin prisa y, tras la máscara de calavera, se encienden dos puntos rojos. «Llegáis a tiempo de verlo», dice, con una voz que parece salir del fondo de un pozo. El báculo golpea las tablas y las sombras de la proa se alzan a su alrededor.

**Para el máster:** Combate ANTEFINAL: primer duelo con el jefe de la campaña (nivel 6). Al llegar a 0 de vida no muere: escapará por un portal. Se le remata en el capítulo V.

**Combate:** Hechicero Demoníaco. Combate normal. *Despliegue:* El Hechicero bajo la calavera de proa, con la cadena a su lado; los héroes llegan por las escaleras.

**Tras el combate:**
> El Hechicero cae de rodillas y una grieta le cruza la máscara de calavera. El báculo rueda hasta vuestros pies, pero el orbe ya no está en él: ha salido despedido más allá de la proa y flota, lleno y azul, junto a la punta del hueso largo, muy lejos de vuestro alcance. La cadena de la dragona cruje, floja por primera vez. Ya no la sostiene ningún hechizo, solo su propio hielo. Velgrima tuerce el cuello y os mira con un ojo enorme, esperando. El hielo humea de frío, y agarrarlo tiene que doler. A vuestros pies, el báculo es largo y recio. La dragona acerca el hocico, como si buscara vuestro calor.

**Pregunta:** ¿Cómo soltáis a Velgrima?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Metemos el báculo caído entre dos eslabones y hacemos palanca | Meter el báculo caído entre dos eslabones y hacer palanca. | `cadena-baculo` | siempre | Sin coste. |
| 2 ᶜ | Agarramos la cadena con las manos desnudas y tiramos, aunque el hielo queme | Agarrar la cadena con las manos desnudas y tirar, aunque el hielo queme. | `cadena-manos` | siempre | Cada héroe que tire pierde 1 de vida. La dragona les deja una escama. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `brujo-cadena` — Golpe a la cadena

*Combate* · Lugar: La proa, bajo la gran calavera · Posición: x 46.5 %, y 22 %

Llegan desde: `sube-der-avisados`, `sube-der`, `sube-izq-avisados`, `sube-izq`

**Narración** (leer en voz alta):
> En lugar de ir a por él, uno de vosotros descarga un golpe con todas sus fuerzas contra la cadena azul. No se rompe, pero canta como una campana y el orbe parpadea. El Hechicero pierde el hilo de su conjuro. «¡No la toquéis!», brama tras la máscara de calavera, y se revuelve, desordenado.

**Para el máster:** Combate ANTEFINAL: primer duelo con el jefe de la campaña (nivel 6). Al llegar a 0 de vida no muere: escapará por un portal. Se le remata en el capítulo V.

**Combate:** Hechicero Demoníaco. Le habéis roto la concentración: los héroes actúan primero. Quien dio el golpe pierde 2 de vida por el hielo. *Despliegue:* El Hechicero bajo la calavera de proa, con la cadena a su lado; los héroes llegan por las escaleras.

**Tras el combate:**
> El Hechicero cae de rodillas y una grieta le cruza la máscara de calavera. El báculo rueda hasta vuestros pies, pero el orbe ya no está en él: ha salido despedido más allá de la proa y flota, lleno y azul, junto a la punta del hueso largo, muy lejos de vuestro alcance. La cadena de la dragona cruje, floja por primera vez. Ya no la sostiene ningún hechizo, solo su propio hielo. Velgrima tuerce el cuello y os mira con un ojo enorme, esperando. El hielo humea de frío, y agarrarlo tiene que doler. A vuestros pies, el báculo es largo y recio. La dragona acerca el hocico, como si buscara vuestro calor.

**Pregunta:** ¿Cómo soltáis a Velgrima?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Metemos el báculo caído entre dos eslabones y hacemos palanca | Meter el báculo caído entre dos eslabones y hacer palanca. | `cadena-baculo` | siempre | Sin coste. |
| 2 ᶜ | Agarramos la cadena con las manos desnudas y tiramos, aunque el hielo queme | Agarrar la cadena con las manos desnudas y tirar, aunque el hielo queme. | `cadena-manos` | siempre | Cada héroe que tire pierde 1 de vida. La dragona les deja una escama. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cadena-baculo` — La palanca

*Escena* · Lugar: La proa, junto a la cadena · Posición: x 49 %, y 17.5 % · Pone marcas: `libre`

Llegan desde: `brujo-cadena`, `brujo-frente`

**Narración** (leer en voz alta):
> Metéis el báculo caído entre dos eslabones de hielo y hacéis palanca todos a una. La madera cruje, la cadena cruje más. Con un estallido, el eslabón salta y el báculo se parte en dos. La cadena entera se desmorona en una lluvia de escarcha azul, desde la proa hasta el cuello de la dragona. Velgrima está libre. Dentro de la manta, el trozo de hielo del faro, hermano de aquella cadena, se deshace en agua.

**Sigue sin elegir →** `huida`

### `cadena-manos` — Con las manos desnudas

*Escena* · Lugar: La proa, junto a la cadena · Posición: x 52 %, y 17.5 % · Pone marcas: `libre`, `escama`

Llegan desde: `brujo-cadena`, `brujo-frente`

**Narración** (leer en voz alta):
> Agarráis la cadena con las manos y tiráis todos a la vez. El hielo azul muerde la piel y sube por los brazos, pero no soltáis. Vuestro calor abre una grieta, y la grieta corre hasta el cuello de la dragona. La cadena revienta. Velgrima ruge, libre, y deja caer sobre vosotros una escama blanca, tibia como un pan recién hecho. Dentro de la manta, el trozo de hielo del faro, hermano de aquella cadena, se deshace en agua.

**Para el máster:** Cada héroe que tire pierde 1 de vida por la quemadura del hielo. El grupo guarda la escama blanca de Velgrima (apuntadlo: sirve en la batalla final del capítulo V).

**Sigue sin elegir →** `huida`

### `huida` — El portal

*Escena* · Lugar: La proa, bajo el hueso largo · Posición: x 50 %, y 14 %

Llegan desde: `cadena-baculo` (sigue), `cadena-manos` (sigue)

**Narración** (leer en voz alta):
> La nave da un bandazo, abre bien sus alas de hueso y se queda planeando. Entonces el Hechicero, al que dabais por vencido, se levanta como si tiraran de él con hilos. Chasquea los dedos y el orbe lleno vuela hasta su mano. «¿Creíais que quería a la dragona? Quería su aliento. Y ya lo tengo. Con él abriré de par en par la puerta de mi mundo.» A su espalda el aire se rasga en un portal negro de bordes rojos, y él empieza a retroceder hacia dentro.

**Para el máster:** El Hechicero NO se puede combatir aquí: escapa pase lo que pase. Es el jefe del capítulo final.

**Pregunta:** ¿Qué hacéis mientras entra en el portal?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Le disparamos flechas, dagas y conjuros antes de que cruce el portal | Dispararle flechas, dagas y conjuros antes de que cruce el portal. | `disparo` | siempre | No le detienen, pero le arrancan algo que da la pista del siguiente lugar. |
| 2 | Corremos hasta el borde del portal para ver a qué lugar lleva | Correr hasta el borde del portal para ver a qué lugar lleva. | `mirada` | siempre | Ven adónde lleva. |

### `disparo` — El ala de piedra

*Escena* · Lugar: La proa, junto a la borda izquierda · Posición: x 45.5 %, y 22 % · Pone marcas: `pista-cementerio`

Llegan desde: `huida`

**Narración** (leer en voz alta):
> Flechas, dagas, conjuros: todo vuela tras él. Casi nada llega. Un último proyectil cruza el portal justo cuando se cierra y arranca algo del otro lado, que cae rebotando en las tablas. Es una pluma de piedra blanca, tallada con mucho cuidado, del tamaño de un brazo: el trozo de un ala. En toda la costa solo hay una estatua con alas así, la que vigila la plaza del viejo cementerio de la colina. La nave empieza a perder altura: lo que no saquéis antes de que toque tierra se quedará a bordo. Junto a la gran calavera asoman un cofre negro y unos bultos de cuero.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `mirada` — Al otro lado del portal

*Escena* · Lugar: La proa, bajo el hueso largo · Posición: x 54.5 %, y 22 % · Pone marcas: `pista-cementerio`

Llegan desde: `huida`

**Narración** (leer en voz alta):
> Os asomáis al borde mismo del portal mientras se encoge. Al otro lado veis hierba entre lápidas torcidas, dos caminos de piedra que se cruzan y, en el centro, una plaza redonda con una gran estatua de alas abiertas. A sus pies camina el Hechicero con el orbe en la mano. Antes de cerrarse, el portal os escupe a la cara un aliento caliente que huele a azufre. Es el viejo cementerio de la colina. La nave empieza a perder altura: lo que no saquéis antes de que toque tierra se quedará a bordo. Junto a la gran calavera asoman un cofre negro y unos bultos de cuero.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre-proa` — El cofre de la calavera

*Escena* · Lugar: La proa, a la derecha de la calavera · Posición: x 56.4 %, y 21.2 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> A la derecha de la gran calavera, medio oculto entre las costillas de hueso, está el cofre del Hechicero: negro, con la calavera con cuernos grabada en la tapa. Ya no hay hechizo que lo cierre. Dentro, la Hermandad guardaba lo mejor que había robado a lo largo de este invierno interminable.

**Para el máster:** Cofre oculto: abridlo ahora en la pestaña Cofres, el 5 («Café grande»).

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sacos-proa` — La despensa del Hechicero

*Escena* · Lugar: La proa, bajo la calavera · Posición: x 50 %, y 21.5 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Bajo el morro de la calavera hay tres bultos de cuero. El amo de la nave comía como un rey: pan especiado, miel en un tarro y fruta envuelta en nieve. Después de una tarde así, se os hace la boca agua. Lleváis lo que cabe.

**Para el máster:** El grupo gana 1 comida.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda izquierda de popa para ver quién guía la nave | Asomarse a la borda izquierda de popa para ver quién guía la nave. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Miramos de cerca el barril tumbado y alargado, el de las dos bandas de hierro | Mirar de cerca el barril tumbado y alargado, el de las dos bandas de hierro. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Vamos a registrar los sacos amontonados entre los barriles de popa | Registrar los sacos amontonados entre los barriles de popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a abrir la caja de tablas cruzadas de la esquina derecha de popa | Abrir la caja de tablas cruzadas de la esquina derecha de popa. | `caja` | salvo `caja` | Hasta 2 monedas; según cómo la abran, riesgo de herida, ruido o monedas perdidas. |
| 5 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda del tubo negro, hacia el siseo | Subir por la escalera izquierda del tubo negro, hacia el siseo. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha del tubo negro, hacia el destello de cristal | Subir por la escalera derecha del tubo negro, hacia el destello de cristal. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Avanzamos todos juntos a pie hasta el montón de piedras, listos para rodearlo | Avanzar todos juntos a pie hasta el montón de piedras, listos para rodearlo. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal: nadie pierde turno y eligen cómo rodearlo. |
| 10 ᶜ | Disparamos antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver | Disparar antes al montón con la ballesta baja de la izquierda, aunque quien dispare tarde en volver. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 11 ᶜ | Vamos al cofre atado entre las dos ballestas del costado izquierdo | Ir al cofre atado entre las dos ballestas del costado izquierdo. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre atado entre las dos ballestas del costado derecho, donde pega el viento | Ir al cofre atado entre las dos ballestas del costado derecho, donde pega el viento. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas | Avanzar todos juntos por el pasillo, bajo la sombra, para recibirla con todas las armas. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero, pero cae en medio: todos empiezan a su lado y nadie pierde turno. |
| 14 ᶜ | Cazamos la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver | Cazar la sombra con la ballesta alta de la derecha, aunque quien dispare tarde en volver. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer turno. |
| 15 ᶜ | Vamos al tubo negro del armazón de madera, delante de las escaleras heladas | Ir al tubo negro del armazón de madera, delante de las escaleras heladas. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre negro que asoma a la derecha de la gran calavera de proa | Abrir el cofre negro que asoma a la derecha de la gran calavera de proa. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los tres bultos de cuero que hay bajo la gran calavera de proa | Registrar los tres bultos de cuero que hay bajo la gran calavera de proa. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos de registrar la nave y esperamos a que baje para volver a la taberna | Dejar de registrar la nave y esperar a que baje para volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `fin` — De vuelta a casa

*Fin* · Lugar: La nave de hueso, camino de la costa · Posición: x 50.2 %, y 79 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> La nave sigue planeando, cada vez más bajo. Antes de que toque las copas de los pinos, una sombra blanca se coloca debajo y la sostiene: Velgrima os devuelve a la costa y os deja en la nieve, a la vista del humo de la taberna. Luego sube hacia las cumbres. El invierno no ha terminado: el Hechicero tiene el aliento de la dragona. Volvéis a la taberna a descansar, a comer y a comprar. El viejo cementerio de la colina os espera.

**Para el máster:** Fin del capítulo IV. De vuelta en la taberna: descanso y compras. El capítulo V es la batalla final contra el Hechicero en el cementerio.

**Fin del capítulo** (la carta añade la vuelta a la taberna: monedas de eventos, cofres, compras).

## Cofres del mapa

| id | Nivel | Se ve | Dónde |
|---|---|---|---|
| `popa` | 4 | oculto | Cofre oculto: en la popa, disfrazado de barril tumbado |
| `izquierda` | 4 | a la vista | Cofre a la vista entre las ballestas de la izquierda: atado y con aguja en la cerradura |
| `derecha` | 5 | a la vista | Cofre a la vista entre las ballestas de la derecha: lo guarda el viento |
| `proa` | 5 | oculto | Cofre oculto: en la proa, medio escondido entre las costillas a la derecha de la calavera |

## Eventos opcionales

Cuelgan de las escenas que indican como una opción más y al acabar devuelven al grupo a esa escena.

### 🤫 `paladin` — El vigía mudo

Aparece en: `llegada`, `borda`, `sacos-popa`, `cofre-popa`, `caja-cuidado`, `caja-golpe`, `caja-golpe-tarde`, `esc-izq`, `esc-izq-avisados`, `esc-der`, `esc-der-avisados` · Condición: salvo `libre` · Opción: «Alguien os pide silencio entre los barriles de la izquierda de popa: vamos sin ruido a ver quién es» (se lee: «Alguien os pide silencio entre los barriles de la izquierda de popa: ir sin ruido a ver quién es.») · Posición: x 41.8 %, y 87.5 % · Empieza en `sombra`

#### `paladin.sombra` — El vigía de los barriles (PNJ: durgan-martillo-de-fe)
> Rodeáis los barriles agachados y una maza os corta el paso. Detrás hay un enano de armadura brillante, envuelta en trapos para que no suene. Se lleva un dedo a los labios y señala hacia la proa: en esta nave hay oídos. Luego os señala a vosotros, encoge los hombros y espera. Quiere saber a qué habéis venido, sin una sola palabra.

**Para el máster:** Mímica en la mesa: un jugador explica sin hablar «hemos venido a soltar a la dragona» y los demás no pueden ayudar. El máster (que es el enano) tiene que adivinarlo. Un minuto.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno de nosotros le explica con gestos a qué hemos venido | `mimica` | siempre | Un jugador hace mímica; el máster adivina. |
| Le hacemos señas de que ahora no y seguimos | `luego` | siempre |  |

#### `paladin.luego` — Sin ruido
> Le enseñáis la palma de la mano: ahora no. El enano asiente muy serio, retrocede hasta fundirse otra vez entre los barriles y vuelve a vigilar las escaleras. Allí seguirá, quieto como un saco, para cuando queráis explicaros.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `paladin.mimica` — Sin una palabra
> Vuestro compañero se remanga, mira a los lados y empieza a mover los brazos con mucho cuidado de no rozar nada. El enano frunce el ceño, ladea la cabeza y sigue cada gesto como si le fuera la vida en ello. Quizá le vaya.

**Para el máster:** Un minuto de mímica, sin sonidos.

**Pregunta:** ¿Os ha entendido?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Lo ha entendido | `jura` | siempre |  |
| No ha entendido nada | `confuso` | siempre |  |

#### `paladin.confuso` — Otra cosa muy distinta
> El enano abre mucho los ojos. Está claro que ha entendido que venís a robar gallinas. Levanta la maza un palmo y os mira con enorme decepción. Aun así, os concede otra oportunidad con un gesto seco: que lo intente otro.

**Para el máster:** Queda un último intento con otro jugador.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Lo intenta otro de nosotros | `mimica2` | siempre |  |
| Nos apartamos antes de empeorarlo | `adios` | siempre |  |

#### `paladin.mimica2` — Segundo intento
> El segundo respira hondo, cierra los ojos y decide empezar por la dragona. Extiende los brazos como dos alas enormes y casi tira un barril. El enano lo sujeta a tiempo y sigue mirando, muy atento.

**Para el máster:** Último minuto de mímica.

**Pregunta:** ¿Os ha entendido?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Lo ha entendido | `tarde` | siempre |  |
| Tampoco lo ha entendido | `adios` | siempre |  |

#### `paladin.jura` — Entendido (+4 monedas)
> Al enano se le ilumina la cara. Se golpea el pecho en silencio, se acerca y habla apenas con aliento. Se coló para recuperar las ofrendas de su templo. «Quien viene a eso no debe ir con la bolsa vacía». Os entrega cuatro monedas. «Una voz de mujer canta junto a las ballestas». «Si alguno va herido, la Forja también cura». Y mira vuestras mochilas, hambriento.

**Para el máster:** Ganan 4 monedas. Si comparten 1 comida, otras 4. Si piden que imponga las manos, un héroe recupera 3 de vida.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Compartimos con él una comida | `comida` | siempre | Gastan 1 comida. Ganan otras 4 monedas. |
| Le pedimos que imponga las manos a un herido | `manos` | siempre | Un héroe recupera 3 de vida. |
| Le deseamos suerte y seguimos a lo nuestro | `despedida` | siempre |  |

#### `paladin.tarde` — Más vale tarde (+2 monedas)
> Por fin el enano da una palmada muda. Se acerca y habla apenas con aliento: se coló para recuperar las ofrendas de su templo. «Para gente que lo intenta tanto, algo habrá». Os pone dos monedas en la mano y vuelve a su guardia entre los barriles.

**Para el máster:** Ganan 2 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `paladin.comida` — Pan compartido (+4 monedas)
> Come en silencio, sin dejar caer una miga, y al terminar suspira como si volviera a ser persona. Desata de nuevo la bolsa. «La Forja devuelve cada pan», dice apenas, y cuenta otras cuatro monedas en vuestra mano. Después se agazapa entre los barriles, maza al hombro, a vigilar la popa.

**Para el máster:** Gastan 1 comida y ganan 4 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `paladin.manos` — Imposición de manos
> El enano apoya sus manos anchas sobre vuestro herido y mueve los labios sin voz. Un calor de fragua pasa de la palma al pecho y cierra los cortes. Cuando termina, está pálido. Se agazapa otra vez entre los barriles, maza al hombro, a vigilar la popa.

**Para el máster:** Un héroe recupera 3 de vida.

↩ **Vuelve** a la escena de la que salieron.

#### `paladin.adios` — Guardia en la popa
> El enano suspira sin hacer ruido, se encoge de hombros y vuelve a fundirse entre los barriles, con la maza al hombro y los ojos en las escaleras. Por su cara, no piensa volver a jugar a las adivinanzas con vosotros.

↩ **Vuelve** a la escena de la que salieron.

#### `paladin.despedida` — Buena caza
> El enano se golpea el pecho una vez, sin hacer ruido, y os desea suerte con una inclinación muy seria. Luego vuelve a fundirse entre los barriles, con la maza al hombro, a vigilar la popa.

↩ **Vuelve** a la escena de la que salieron.

### 💀 `oro` — El oro del tubo

Aparece en: `llegada`, `borda`, `sacos-popa`, `cofre-popa`, `caja-cuidado`, `caja-golpe`, `caja-golpe-tarde`, `esc-izq`, `esc-izq-avisados`, `esc-der`, `esc-der-avisados`, `golem`, `golem-ballesta` · Condición: siempre · Opción: «Algo tintinea dentro del tubo de hierro de popa: miramos qué hay» (se lee: «Algo tintinea dentro del tubo de hierro de popa: mirar qué hay.») · Posición: x 50 %, y 71 % · Empieza en `boca`

#### `oro.boca` — Algo que tintinea
> Os arrimáis a la boca del tubo y tiráis un poco del paño. Alguien escondió ahí un hatillo a toda prisa. Dentro brilla un montón de monedas: casi todas llevan la calavera con cuernos y una escarcha que no se derrite, la paga helada del amo de la nave. Entre ellas hay unas pocas monedas corrientes, de las que usa la gente de la costa. El montón entero parece susurrar.

**Para el máster:** El montón entero: 9 monedas, pero quien lo coge queda maldito (2 menos de vida máxima). Solo las corrientes: 4 monedas, sin castigo.

**Pregunta:** ¿Qué cogéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cargamos con el paño entero | `todo` | siempre | 9 monedas. Quien lo coja: 2 menos de vida máxima. |
| Sacamos solo las monedas sin calavera | `limpias` | siempre | 4 monedas. |
| Nos apartamos del tubo y lo dejamos para luego | `luego` | siempre |  |

#### `oro.luego` — Mejor no tocar
> Sacáis la cabeza del tubo sin rozar el paño. El paño se queda donde estaba, en el fondo, con toda su escarcha y sus susurros. El tintineo suena cada vez que la nave se inclina, paciente, como si supiera que vais a volver a por él.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `oro.todo` — El peso del amo (+9 monedas; marca `maldito-oro`, `oro-tubo`)
> Tiráis del paño y salen todas a la vez, un buen puñado que pesa como una piedra. Quien las sostiene nota un frío que trepa por el brazo y se le agarra al pecho. Le falta el aliento un instante. En el hierro del tubo, bajo la escarcha, alguien arañó una advertencia que ahora se lee clara: «Lo del amo, del amo es».

**Para el máster:** Ganan 9 monedas. Quien cogió el paño: 2 menos de vida máxima para el resto del juego, salvo que la luz de Lady Elanor rompa la maldición.

↩ **Vuelve** a la escena de la que salieron.

#### `oro.limpias` — Una a una (+4 monedas; marca `oro-tubo`)
> Con la punta de los dedos vais pescando las monedas corrientes, sin rozar las de la calavera. Una rueda hacia el montón y todos contenéis la respiración hasta que se detiene. Sacáis cuatro, limpias y tibias, y dejáis lo demás susurrando en la oscuridad del tubo.

**Para el máster:** Ganan 4 monedas.

↩ **Vuelve** a la escena de la que salieron.

### 🎶 `dama` — La nana de la elfa

Aparece en: `pajaro`, `pajaro-ballesta`, `cofre-izq`, `cofre-der` · Condición: si `pajaro-caido`; salvo `libre` · Opción: «Alguien canta bajo una lona, junto a la ballesta alta de la izquierda: la levantamos para ver quién es» (se lee: «Alguien canta bajo una lona, junto a la ballesta alta de la izquierda: levantarla para ver quién es.») · Posición: x 41.8 %, y 43.5 % · Empieza en `lona`

#### `dama.lona` — La nana a medias (PNJ: lady-elanor)
> Levantáis una punta de la lona y una daga fina os recibe. La empuña una elfa de vestido regio, escondida al pie de la ballesta. Su casa vela desde siempre el sueño de la dragona. Está componiendo la nana que la calmará, pero el frío le roba las palabras: «Escarcha en el ala, la noche se cierra…». Le faltan dos versos que rimen.

**Para el máster:** Un jugador inventa dos versos que sigan «Escarcha en el ala, la noche se cierra» y rimen entre sí; el máster, que es la elfa, decide si le gustan. Sin tirada. A quien le cueste rimar: con las rimas prestadas solo completa dos versos que acaben en «tierra» y «guerra», pero el premio es de 3 monedas.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno de nosotros completa la nana con dos versos | `versos` | siempre | Un jugador inventa dos versos que rimen. |
| Le pedimos que nos preste las rimas, aunque así pague menos | `prestadas` | siempre | Premio: 3 monedas. |
| Le preguntamos qué paga antes de ayudar | `ofendida` | siempre |  |
| Dejamos caer la lona, por ahora | `luego` | siempre |  |

#### `dama.luego` — La lona otra vez
> Dejáis caer la lona con cuidado. «Esto no quedará así», dice una voz muy digna desde debajo, sin levantar el tono. La oís probar palabras en voz baja, una tras otra, sin dar con la que busca. Podéis volver cuando queráis.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `dama.ofendida` — Desaire
> La elfa levanta la barbilla. «Mi casa tiene plata, un broche que espanta el miedo y una luz que deshace maldiciones. «Se está jugando la vida de la última dragona blanca y preguntáis por el precio». Guarda la daga, se cubre hasta la nariz con la capa y deja de miraros. Lo dice todo sin decir nada más.

**Para el máster:** Ya saben los premios. Solo hay trato si se disculpan y completan la nana.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Nos disculpamos y le ofrecemos los dos versos | `versos` | siempre |  |
| Nos disculpamos y le pedimos que nos preste las rimas | `prestadas` | siempre | Premio: 3 monedas. |
| La dejamos con su orgullo | `orgullo` | siempre |  |

#### `dama.versos` — Dos versos
> La elfa cierra los ojos y espera. El viento ruge entre las ballestas y delante de la nave la dragona suelta un lamento largo. Vuestro poeta traga saliva, repite para sí el primer verso y busca por dónde continuar.

**Para el máster:** El jugador recita sus dos versos.

**Pregunta:** ¿Qué le parece?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| A la elfa le han gustado | `gratitud` | siempre |  |
| A la elfa le han dolido los oídos | `ripio` | siempre |  |

#### `dama.ripio` — Qué verso tan malo
> La elfa abre un ojo. «He oído rimar mejor a los percebes». Aun así, los tararea, cambia tres palabras y frunce el ceño. La necesidad aprieta: os ofrece prestaros las rimas si lo intenta otro, con más corazón.

**Para el máster:** Queda un último intento con otro jugador, ya con las rimas prestadas.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Lo intenta otro de nosotros con las rimas que ella presta | `prestadas` | siempre |  |
| La dejamos con sus palabras | `orgullo` | siempre |  |

#### `dama.prestadas` — Las rimas prestadas
> La elfa saca de la manga un jirón de seda con dos palabras bordadas: «tierra» y «guerra». «Son los finales que no consigo vestir. Poned delante lo que falta, con el mismo cariño con que se le canta a un niño». La dragona vuela encadenada delante de la nave, esperando.

**Para el máster:** Un jugador completa dos versos que acaben en «tierra» y «guerra». El máster decide si le gustan. Un solo intento.

**Pregunta:** ¿Qué le parece?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Estos sí le han gustado | `poco` | siempre | 3 monedas. |
| Tampoco le convencen | `orgullo` | siempre |  |

#### `dama.poco` — Algo es algo (+3 monedas)
> La elfa repite los versos muy bajito y, esta vez, delante de la nave, la dragona responde con un resoplido manso. «Servirá». Os deja en la mano tres monedas de su casa, ni una más, y sigue cantando bajo la lona.

**Para el máster:** Ganan 3 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `dama.gratitud` — La nana completa
> La elfa canta la nana entera y, delante de la nave, el aleteo de la dragona se vuelve lento y manso. «Habéis puesto lo que me faltaba. Pedid una sola cosa». Os muestra la bolsita de seda, el broche de plata que le cierra la capa y las yemas de sus dedos, que brillan como estrellas.

**Para el máster:** Una sola cosa. El broche: su dueño no sufre miedo en el próximo combate. La luz rompe la maldición del oro, si la tienen.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le pedimos la bolsita de la corte | `bolsa` | siempre | 6 monedas. |
| Le pedimos su broche contra el miedo | `broche` | siempre | Sin monedas. |
| Le pedimos que su luz rompa la maldición del oro | `luz` | si `maldito-oro` | Sin monedas. Se recupera la vida máxima. |

#### `dama.bolsa` — La bolsita de seda (+6 monedas)
> La elfa os entrega la bolsita sin mirar lo que hay dentro. Son seis monedas de plata y oro, lo que su casa le dio para el camino. «Armaos bien», dice. Después se arrebuja en la capa, al abrigo de la ballesta, y vuelve a tararear muy bajo para que la dragona sepa que no está sola.

**Para el máster:** Ganan 6 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `dama.broche` — El broche de plata (marca `broche-estelar`)
> Se desprende el broche y lo prende con sus propias manos en el pecho de uno de vosotros. La plata está tibia y el estómago deja de encogerse con cada bandazo. Ella sujeta la capa con el puño y se sienta al abrigo de la ballesta a esperar tierra firme.

**Para el máster:** Elegid quién lo lleva: no sufre miedo en el próximo combate.

↩ **Vuelve** a la escena de la que salieron.

#### `dama.luz` — Luz de estrellas (marca `maldicion-rota`)
> La elfa posa dos dedos en el pecho del maldito. Una luz blanca le recorre las venas, empuja el frío hacia la mano y lo expulsa en una nube de escarcha que el viento se lleva. Quien estaba maldito respira hondo por primera vez desde el tubo. La elfa, agotada, se sienta al abrigo de la ballesta.

**Para el máster:** La maldición se rompe: recupera los 2 de vida máxima. Las monedas se las quedan.

↩ **Vuelve** a la escena de la que salieron.

#### `dama.orgullo` — Cada cual a lo suyo
> Os encogéis de hombros y le devolvéis la lona. La elfa no os ruega. Mientras os alejáis la oís probar palabras, una tras otra y muy despacio, para no tener que pensar ni un instante más en vosotros.

↩ **Vuelve** a la escena de la que salieron.

### 💪 `ala` — El nido del Pajarón

Aparece en: `pajaro`, `pajaro-ballesta`, `cofre-izq`, `cofre-der` · Condición: si `pajaro-caido` · Opción: «Algo brilla en un nido, en el ala derecha: vamos a por ello» (se lee: «Algo brilla en un nido, en el ala derecha: ir a por ello.») · Posición: x 67 %, y 48 % · Empieza en `borde`

#### `ala.borde` — Lo que brilla en el nido
> Llegáis a la borda derecha y os asomáis. En la articulación del ala, donde se juntan los huesos, el Pajarón había trenzado su nido con jirones de tela y cuerda. En el centro hay un saquillo de cuero enganchado por la correa, lleno a reventar de cosas que suenan a metal. Podéis gatear por el hueso con una cuerda a la cintura, o intentar pescarlo desde aquí con el arpón de una ballesta atado a un cabo.

**Para el máster:** El saquillo guarda 6 monedas. Gatear solo: d20, 9 o más; si falla, pierde 2 de vida. Gatear dos: 5 o más; si fallan, pierden 2 cada uno. Arpón solo: 14 o más. Arpón con otro sujetando el cabo: 10 o más; si falla, el que sujeta pierde 1. En todo fallo se pierde el saquillo.

**Pregunta:** ¿Cómo lo cogéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno de nosotros gatea por el hueso del ala, atado con una cuerda | `gateo` | siempre | d20: 9 o más. Si falla, pierde 2 de vida. |
| Gatean dos: uno va a por el saquillo y otro lo sigue por el hueso para sujetarlo | `gateo-ayuda` | siempre | d20: 5 o más. Si fallan, 2 de vida cada uno. |
| Intentamos pescar el saquillo desde la cubierta con un arpón atado a un cabo | `arpon` | siempre | d20: 14 o más. Si falla, el saquillo se pierde; nadie se hace daño. |
| Disparamos el arpón mientras otro sujeta el cabo a pulso para guiarlo | `arpon-ayuda` | siempre | d20: 10 o más. Si falla, quien sujeta pierde 1 de vida. |
| Nos quedamos en cubierta y lo dejamos para luego | `luego` | siempre |  |

#### `ala.luego` — Ahí sigue
> Os echáis atrás y volvéis a pisar tablas firmes, con el viento tirando de la ropa. El nido sigue en la articulación del ala, y el saquillo da golpes contra el hueso a cada sacudida. La correa cruje, pero de momento aguanta y os da tiempo a pensarlo mejor.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `ala.gatea` — A gatas sobre el vacío (+6 monedas)
> Uno de vosotros avanza a gatas por el hueso mientras los demás sujetan la cuerda. El ala sube, baja y vuelve a subir, y abajo no hay más que cielo. Arranca el saquillo del nido con los dientes apretados y regresa abrazado a él. Dentro, entre botones, cucharas y una hebilla, hay seis monedas: el pájaro robaba a la tripulación todo lo que brillaba.

**Para el máster:** Ganan 6 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `ala.resbala` — El aletazo
> A medio camino el ala pega un tirón. Quien gateaba pierde el apoyo, cae al vacío y se queda colgando de la cuerda, que le aplasta las costillas contra la borda. Lo subís entre todos. El nido, deshecho por la sacudida, se va con el saquillo entre las nubes.

**Para el máster:** Quien gateaba pierde 2 de vida. Sin monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `ala.pesca` — Pesca en el cielo (+6 monedas)
> El arpón silba, pasa la correa de parte a parte y el cabo se tensa. Tiráis con cuidado, sin respirar, mientras el saquillo da bandazos sobre el vacío, hasta que cae a vuestros pies. Dentro, entre botones, cucharas y una hebilla, hay seis monedas: el pájaro robaba a la tripulación todo lo que brillaba.

**Para el máster:** Ganan 6 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `ala.falla` — Un palmo corto
> El arpón roza la correa y la corta limpiamente. El saquillo rueda fuera del nido, se queda un instante en el aire, como si se lo pensara, y se hunde entre las nubes, tintineando cada vez más lejos. Recogéis el cabo vacío sin miraros.

↩ **Vuelve** a la escena de la que salieron.

#### `ala.gateo` — La cuerda a la cintura
> El más atrevido se ata la cuerda a la cintura, pasa una pierna por la borda y pisa el hueso. Los demás agarran el otro cabo. El nido está a pocos pasos, pero el ala no deja de moverse.

**Para el máster:** Tira un d20 quien gatea: necesita 9 o más.

**Pregunta:** ¿Qué ha salido en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 9 o más | `gatea` | siempre | 6 monedas. |
| Sacamos 8 o menos | `resbala` | siempre | Quien va pierde 2 de vida. El saquillo cae. |

#### `ala.arpon` — El arpón y el cabo
> Atáis el cabo a un arpón, lo cargáis en la ballesta y apuntáis a la correa del saquillo, que no para de dar bandazos. Solo hay tiempo para un disparo.

**Para el máster:** Tira un d20 quien dispara: necesita 14 o más.

**Pregunta:** ¿Qué ha salido en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 14 o más | `pesca` | siempre | 6 monedas. |
| Sacamos 13 o menos | `falla` | siempre | El saquillo cae. Nadie se hace daño. |

#### `ala.gateo-ayuda` — Dos sobre el hueso
> Os atáis los dos a la misma cuerda. El primero va hacia el nido y el segundo lo sigue a un brazo de distancia, agarrándolo del cinturón. Así es más fácil llegar, pero el hueso cruje bajo el peso de ambos.

**Para el máster:** Tira un d20 quien va delante: necesita 5 o más.

**Pregunta:** ¿Qué ha salido en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 5 o más | `gatea` | siempre | 6 monedas. |
| Sacamos 4 o menos | `caen` | siempre | Pierden 2 de vida cada uno. |

#### `ala.caen` — Los dos colgando
> El ala pega un tirón y el hueso se sacude bajo el peso. Los dos pierden pie a la vez y quedan colgando de la cuerda, golpeándose contra la borda mientras los demás tiran con todo. El nido, deshecho por la sacudida, se va con el saquillo entre las nubes.

**Para el máster:** Los dos pierden 2 de vida. Sin monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `ala.arpon-ayuda` — Cuatro manos
> Atáis el cabo a un arpón y lo cargáis en la ballesta. Otro se enrolla la cuerda en los puños para guiarla y corregir el vuelo en el último instante. Si el tiro sale torcido, el cabo se le llevará la piel.

**Para el máster:** Tira un d20 quien dispara: necesita 10 o más.

**Pregunta:** ¿Qué ha salido en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 10 o más | `pesca` | siempre | 6 monedas. |
| Sacamos 9 o menos | `quema` | siempre | El saquillo cae; quien sujeta pierde 1 de vida. |

#### `ala.quema` — El cabo quema
> El arpón sale desviado, y quien sujetaba intenta corregirlo de un tirón. La cuerda le corre entre los puños como un hierro al rojo. El saquillo, rozado, rueda fuera del nido y se hunde entre las nubes, tintineando cada vez más lejos.

**Para el máster:** Quien sujetaba el cabo pierde 1 de vida. Sin monedas.

↩ **Vuelve** a la escena de la que salieron.

### 🪢 `atado` — El hombre atado

Aparece en: `disparo`, `mirada`, `cofre-proa`, `sacos-proa`, `sacos-popa`, `cofre-popa`, `caja-cuidado`, `caja-golpe-tarde`, `cofre-izq`, `cofre-der` · Condición: si `libre` · Opción: «Alguien pide ayuda desde la punta de la proa: vamos a ver quién es» (se lee: «Alguien pide ayuda desde la punta de la proa: ir a ver quién es.») · Posición: x 50 %, y 8.5 % · Empieza en `voz`

#### `atado.voz` — Atado a la proa (PNJ: el-encapuchado)
> Os acercáis a la punta de la proa. Bajo el hueso largo, donde antes lo tapaba la cadena, un hombre encapuchado cuelga atado de pies y manos, con el vacío a su espalda. La nave baja hacia los pinos y las ramas pronto le pasarán rozando. «Soltadme», pide con mucha calma. «El amo me colgó antes de zarpar por quedarme con parte de su paga. Aún guardo algo, y lo reparto con quien me ayude».

**Para el máster:** Puede ser recompensa o engaño: tiene una mano casi libre y una daga. Él escondió el hatillo del tubo de popa.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cortamos sus ataduras ya, antes de que lleguen los pinos, y estamos atentos a sus manos | `suelta` | siempre | d20: 11 o más lo atrapan y ganan 5 monedas; si no, les roba 4. |
| Antes de tocar un nudo, uno de nosotros le examina bien las manos y las cuerdas | `examen` | siempre | d20: 11 o más descubre la trampa. |
| Le pedimos una prueba de esa paga | `prueba` | siempre |  |
| Le decimos que hemos dado con su escondite del tubo de popa | `escondite` | si `oro-tubo` |  |
| Le dejamos atado y lo pensamos | `luego` | siempre |  |

#### `atado.luego` — Pensadlo deprisa
> Os apartáis unos pasos para hablarlo en voz baja. El encapuchado no grita ni suplica: solo os sigue con la sombra de su capucha mientras las copas de los pinos se acercan. Todavía estáis a tiempo de volver a su lado, pero no por mucho rato.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `atado.engano` — Parece sincero
> Bajo la capucha no veis más que una barbilla tranquila y una voz cansada. Nada os parece raro: las cuerdas están tensas, tiene la barbilla morada de frío, tiembla a cada golpe de viento y habla de su paga como cualquiera hablaría de la suya.

**Para el máster:** No han notado nada. No les digáis más.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cortamos sus ataduras | `suelta` | siempre | d20: 11 o más ganan 5 monedas; si no, les roba 4. |
| Le pedimos una prueba de esa paga | `prueba` | siempre |  |
| Le dejamos atado y nos apartamos | `abandono` | siempre |  |

#### `atado.traicion` — La daga y la bolsa (-4 monedas)
> La última cuerda cae y el hombre ya no está donde estaba. Notáis un tirón en el cinto y el frío de una daga bajo la barbilla. «Gracias», susurra. Retrocede hasta la borda con vuestras monedas en la mano, espera a que pase la copa del pino más alto, salta sobre ella y se pierde entre las ramas.

**Para el máster:** Os roba: el grupo pierde 4 monedas (las pone quien más tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `atado.mano` — Una mano suelta
> Os fijáis donde él no quiere: la cuerda de la muñeca derecha está cortada por dentro y solo la sujeta con los dedos. Entre la manga y el hueso asoma el filo de una daga. Esperaba a que os agacharais. El encapuchado nota vuestra mirada y deja de sonreír.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le atrapamos la mano de la daga y le imponemos un trato | `trato` | siempre |  |
| Le dejamos atado y nos apartamos | `abandono` | siempre |  |

#### `atado.trato` — El trato (+8 monedas)
> Le sujetáis la muñeca contra el hueso antes de que mueva un dedo y la daga cae al vacío. Durante un largo rato solo se oye el viento. «Está bien», admite. «Mi paga por mis pies en el suelo». Os dice dónde mirar: una bolsa sin marca cosida al forro de su túnica, con ocho monedas. Cuando los pinos están cerca, cumplís y lo soltáis.

**Para el máster:** Ganan 8 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `atado.prueba` — Hambre antes que oro
> «¿Una prueba? Llevo aquí colgado desde que zarpamos», responde. «Con el estómago vacío no recuerdo dónde guardo nada. Dadme algo de comer y os digo dónde está la bolsa antes de que toquéis un solo nudo». Deja caer la cabeza y espera, mientras las ramas pasan cada vez más cerca.

**Para el máster:** Darle de comer cuesta 1 comida (si no tienen, no pueden elegirlo). Registrarlo: d20.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le damos de comer sin soltarle | `comida` | siempre | Gastan 1 comida. Ganan 8 monedas. |
| Le registramos la túnica nosotros mismos, sin soltarle | `cacheo` | siempre | d20: 14 o más halla monedas; si falla, quien registra pierde 2 de vida. |
| Le dejamos atado y nos apartamos | `abandono` | siempre |  |

#### `atado.comida` — La bolsa del forro (+8 monedas)
> Le acercáis la comida a la boca, bocado a bocado, sin aflojar nada. Mastica con calma y cumple: «En el forro, bajo el brazo izquierdo». Allí hay una bolsa sin marca ni sello con ocho monedas. Le dejáis un cuchillo clavado donde solo podrá alcanzarlo cuando ya os hayáis apartado.

**Para el máster:** Gastan 1 comida y ganan 8 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `atado.registro` — Tres monedas (+3 monedas)
> Palpáis la túnica pliegue a pliegue, sin quitar ojo a sus manos. En un doblez del cinto aparecen tres monedas sueltas. De la paga grande no hay ni rastro. «Buscad, buscad», se ríe él bajito. La nave roza ya las primeras ramas y no queda más remedio que dejarlo.

**Para el máster:** Ganan 3 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `atado.corte` — El filo en la manga
> Os agacháis a registrarle y la mano que parecía atada sale disparada con una daga. El tajo es corto y rápido. Saltáis atrás. Él corta la cuerda que le quedaba, hace una reverencia burlona y se deja caer sobre las copas de los pinos con su paga intacta.

**Para el máster:** Quien registraba pierde 2 de vida.

↩ **Vuelve** a la escena de la que salieron.

#### `atado.abandono` — Atado se queda
> Le dais la espalda y camináis hacia la gran calavera. Al cabo de un momento volvéis la vista: bajo el hueso largo solo cuelgan unas cuerdas cortadas que bailan con el viento. Fuera quien fuera, no necesitaba vuestra ayuda tanto como decía.

↩ **Vuelve** a la escena de la que salieron.

#### `atado.escondite` — Sin secretos (+8 monedas)
> Al oír hablar del paño negro, la capucha se queda muy quieta. «Así que ya habéis visto lo mío. Entonces sabéis que no miento». Suelta una daga que escondía en la manga y la deja caer al vacío. «Lo que no cupo en el tubo va en el forro, bajo el brazo izquierdo». Hay ocho monedas corrientes. Las cogéis, cortáis las cuerdas y él salta a la primera copa de pino.

**Para el máster:** Ganan 8 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `atado.examen` — Ojos en las cuerdas
> Uno de vosotros se agacha a una distancia prudente y recorre con la mirada las cuerdas, nudo por nudo, y las mangas de la túnica. El encapuchado espera, muy quieto.

**Para el máster:** Tira un d20 quien mira: necesita 11 o más. No digáis qué hay en juego.

**Pregunta:** ¿Qué ha salido en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `mano` | siempre | Ve la cuerda cortada y la daga. |
| Sacamos 10 o menos | `engano` | siempre | No nota nada raro. |

#### `atado.cacheo` — Manos en la túnica
> Os acercáis lo justo para meter la mano entre los pliegues de la túnica, sin aflojar un solo nudo. Él no protesta. Solo gira despacio la capucha para seguir cada uno de vuestros dedos.

**Para el máster:** Tira un d20 quien registra: necesita 14 o más.

**Pregunta:** ¿Qué ha salido en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 14 o más | `registro` | siempre | Ganan 3 monedas. |
| Sacamos 13 o menos | `corte` | siempre | Quien registra pierde 2 de vida. |

#### `atado.suelta` — La última cuerda
> Agarráis la última cuerda y acercáis el filo. Las copas de los pinos ya rozan el casco. En cuanto se parta, el encapuchado tendrá las manos libres y vosotros solo un instante para ver qué hace con ellas.

**Para el máster:** Tira un d20 quien corta: necesita 11 o más.

**Pregunta:** ¿Qué ha salido en el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `agarrado` | siempre | Ganan 5 monedas. |
| Sacamos 10 o menos | `traicion` | siempre | El grupo pierde 4 monedas. |

#### `atado.agarrado` — Por la capa (+5 monedas)
> La cuerda salta y la mano del encapuchado vuela hacia vuestro cinto, pero la veis venir. Le agarráis la capa cuando ya se lanza hacia los pinos. La tela se desgarra, él cae entre las ramas con una maldición y en el puño os queda un bolsillo entero con cinco monedas.

**Para el máster:** Ganan 5 monedas.

↩ **Vuelve** a la escena de la que salieron.

