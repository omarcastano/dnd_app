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
- **Durgan Martillo de Fe** (PNJ): Enano paladín de la Forja Sagrada. La Hermandad saqueó las ofrendas de su templo y él se coló en la nave dentro de un barril para recuperarlas; tiene una rodilla herida. *Cómo interpretarlo:* Solemne y muy bajito, como quien reza. Desconfía hasta saber que no sois de los del hueso; le ofende que le cobren un favor. *Qué sabe:* Que antes de despegar arrastraron a una mujer de voz altiva hacia las ballestas.
- **Lady Elanor** (PNJ): Noble élfica de la casa de las estrellas, que vela el sueño de Velgrima. La Hermandad la subió a bordo para que amansara a la dragona con su canto; se negó y está encadenada bajo una lona, junto a la ballesta alta de la izquierda. *Cómo interpretarlo:* Altiva incluso helada y encadenada. Habla en susurros y exige respeto antes que ayuda. *Qué sabe:* Que el candado de su cadena solo cede si otra voz responde a su inscripción.
- **El Encapuchado** (PNJ): Un desconocido que sisaba la paga del Hechicero: escondió un hatillo en el tubo de popa y, al pillarle, lo colgaron bajo el hueso largo de la proa. *Cómo interpretarlo:* Voz baja y amable, nunca enseña la cara. Tiene una mano casi libre y una daga. *Qué sabe:* Dónde guarda el resto de su sisa. No dice su nombre.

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
  llegada -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  llegada -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  llegada -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  llegada -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  llegada -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  llegada -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  llegada -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  llegada -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  llegada -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  llegada -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  llegada -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  llegada -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  llegada -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  llegada -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  llegada -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  llegada -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  llegada -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  llegada -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  borda -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  borda -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  borda -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  borda -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  borda -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  borda -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  borda -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  borda -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  borda -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  borda -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  borda -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  borda -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  borda -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  borda -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  borda -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  borda -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  borda -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  borda -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  cofre_popa -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  cofre_popa -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  cofre_popa -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  cofre_popa -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  cofre_popa -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  cofre_popa -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  cofre_popa -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  cofre_popa -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  cofre_popa -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  cofre_popa -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  cofre_popa -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  cofre_popa -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  cofre_popa -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  cofre_popa -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  cofre_popa -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  cofre_popa -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  cofre_popa -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  cofre_popa -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  sacos_popa -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  sacos_popa -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  sacos_popa -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  sacos_popa -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  sacos_popa -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  sacos_popa -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  sacos_popa -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  sacos_popa -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  sacos_popa -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  sacos_popa -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  sacos_popa -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  sacos_popa -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  sacos_popa -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  sacos_popa -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  sacos_popa -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  sacos_popa -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  sacos_popa -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  sacos_popa -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  caja -->|"Sacamos los clavos uno a uno"| caja_cuidado
  caja -->|"La reventamos de un golpe [salvo arriba]"| caja_golpe
  caja -->|"La reventamos de un golpe [si arriba]"| caja_golpe_tarde
  caja_golpe_tarde -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  caja_golpe_tarde -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  caja_golpe_tarde -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  caja_golpe_tarde -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  caja_golpe_tarde -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  caja_golpe_tarde -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  caja_golpe_tarde -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  caja_golpe_tarde -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  caja_golpe_tarde -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  caja_golpe_tarde -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  caja_golpe_tarde -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  caja_golpe_tarde -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  caja_golpe_tarde -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  caja_golpe_tarde -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  caja_golpe_tarde -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  caja_golpe_tarde -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  caja_golpe_tarde -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  caja_golpe_tarde -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  caja_cuidado -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  caja_cuidado -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  caja_cuidado -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  caja_cuidado -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  caja_cuidado -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  caja_cuidado -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  caja_cuidado -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  caja_cuidado -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  caja_cuidado -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  caja_cuidado -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  caja_cuidado -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  caja_cuidado -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  caja_cuidado -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  caja_cuidado -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  caja_cuidado -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  caja_cuidado -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  caja_cuidado -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  caja_cuidado -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  caja_golpe -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  caja_golpe -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  caja_golpe -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  caja_golpe -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  caja_golpe -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  caja_golpe -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  caja_golpe -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  caja_golpe -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  caja_golpe -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  caja_golpe -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  caja_golpe -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  caja_golpe -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  caja_golpe -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  caja_golpe -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  caja_golpe -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  caja_golpe -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  caja_golpe -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  caja_golpe -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  esc_izq -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  esc_izq -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  esc_izq -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  esc_izq -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  esc_izq -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  esc_izq -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  esc_izq -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  esc_izq -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  esc_izq -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  esc_izq -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  esc_izq -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  esc_izq -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  esc_izq -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  esc_izq -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  esc_izq -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  esc_izq -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  esc_izq -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  esc_izq -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  esc_izq_avisados -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  esc_izq_avisados -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  esc_izq_avisados -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  esc_izq_avisados -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  esc_izq_avisados -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  esc_izq_avisados -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  esc_izq_avisados -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  esc_izq_avisados -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  esc_izq_avisados -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  esc_izq_avisados -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  esc_izq_avisados -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  esc_izq_avisados -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  esc_izq_avisados -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  esc_izq_avisados -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  esc_izq_avisados -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  esc_izq_avisados -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  esc_izq_avisados -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  esc_izq_avisados -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  esc_der -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  esc_der -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  esc_der -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  esc_der -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  esc_der -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  esc_der -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  esc_der -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  esc_der -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  esc_der -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  esc_der -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  esc_der -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  esc_der -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  esc_der -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  esc_der -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  esc_der -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  esc_der -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  esc_der -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  esc_der -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  esc_der_avisados -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  esc_der_avisados -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  esc_der_avisados -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  esc_der_avisados -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  esc_der_avisados -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  esc_der_avisados -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  esc_der_avisados -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  esc_der_avisados -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  esc_der_avisados -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  esc_der_avisados -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  esc_der_avisados -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  esc_der_avisados -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  esc_der_avisados -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  esc_der_avisados -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  esc_der_avisados -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  esc_der_avisados -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  esc_der_avisados -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  esc_der_avisados -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  golem -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  golem -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  golem -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  golem -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  golem -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  golem -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  golem -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  golem -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  golem -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  golem -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  golem -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  golem -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  golem -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  golem -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  golem -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  golem -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  golem -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  golem -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  golem_ballesta -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  golem_ballesta -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  golem_ballesta -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  golem_ballesta -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  golem_ballesta -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  golem_ballesta -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  golem_ballesta -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  golem_ballesta -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  golem_ballesta -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  golem_ballesta -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  golem_ballesta -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  golem_ballesta -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  golem_ballesta -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  golem_ballesta -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  golem_ballesta -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  golem_ballesta -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  golem_ballesta -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  golem_ballesta -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  cofre_izq -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  cofre_izq -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  cofre_izq -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  cofre_izq -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  cofre_izq -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  cofre_izq -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  cofre_izq -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  cofre_izq -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  cofre_izq -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  cofre_izq -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  cofre_izq -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  cofre_izq -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  cofre_izq -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  cofre_izq -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  cofre_izq -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  cofre_izq -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  cofre_izq -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  cofre_izq -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  cofre_der -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  cofre_der -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  cofre_der -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  cofre_der -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  cofre_der -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  cofre_der -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  cofre_der -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  cofre_der -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  cofre_der -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  cofre_der -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  cofre_der -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  cofre_der -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  cofre_der -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  cofre_der -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  cofre_der -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  cofre_der -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  cofre_der -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  cofre_der -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  pajaro -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  pajaro -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  pajaro -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  pajaro -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  pajaro -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  pajaro -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  pajaro -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  pajaro -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  pajaro -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  pajaro -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  pajaro -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  pajaro -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  pajaro -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  pajaro -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  pajaro -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  pajaro -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  pajaro -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  pajaro -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  pajaro_ballesta -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  pajaro_ballesta -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  pajaro_ballesta -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  pajaro_ballesta -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  pajaro_ballesta -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  pajaro_ballesta -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  pajaro_ballesta -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  pajaro_ballesta -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  pajaro_ballesta -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  pajaro_ballesta -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  pajaro_ballesta -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  pajaro_ballesta -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  pajaro_ballesta -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  pajaro_ballesta -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  pajaro_ballesta -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  pajaro_ballesta -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  pajaro_ballesta -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  pajaro_ballesta -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  canon -->|"Sí: ¡fuego!"| canon_bien
  canon -->|"No: el cañón ha reventado"| canon_revienta
  canon_bien -->|"Subimos a la proa por la escalera izquie"| sube_izq
  canon_bien -->|"Subimos a la proa por la escalera derech"| sube_der
  canon_revienta -->|"Subimos a la proa por la escalera izquie"| sube_izq_avisados
  canon_revienta -->|"Subimos a la proa por la escalera derech"| sube_der_avisados
  sube_izq -->|"Cargamos contra el Hechicero"| brujo_frente
  sube_izq -->|"Golpeamos antes la cadena"| brujo_cadena
  sube_izq_avisados -->|"Cargamos contra el Hechicero"| brujo_frente
  sube_izq_avisados -->|"Golpeamos antes la cadena"| brujo_cadena
  sube_der -->|"Cargamos contra el Hechicero"| brujo_frente
  sube_der -->|"Golpeamos antes la cadena"| brujo_cadena
  sube_der_avisados -->|"Cargamos contra el Hechicero"| brujo_frente
  sube_der_avisados -->|"Golpeamos antes la cadena"| brujo_cadena
  brujo_frente -->|"Hacemos palanca con el báculo caído"| cadena_baculo
  brujo_frente -->|"Agarramos la cadena con las manos y tira"| cadena_manos
  brujo_cadena -->|"Hacemos palanca con el báculo caído"| cadena_baculo
  brujo_cadena -->|"Agarramos la cadena con las manos y tira"| cadena_manos
  cadena_baculo -.-> huida
  cadena_manos -.-> huida
  huida -->|"Le disparamos con todo lo que tenemos"| disparo
  huida -->|"Miramos dentro del portal antes de que s"| mirada
  disparo -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  disparo -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  disparo -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  disparo -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  disparo -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  disparo -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  disparo -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  disparo -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  disparo -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  disparo -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  disparo -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  disparo -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  disparo -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  disparo -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  disparo -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  disparo -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  disparo -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  disparo -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  mirada -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  mirada -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  mirada -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  mirada -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  mirada -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  mirada -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  mirada -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  mirada -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  mirada -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  mirada -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  mirada -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  mirada -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  mirada -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  mirada -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  mirada -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  mirada -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  mirada -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  mirada -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  cofre_proa -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  cofre_proa -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  cofre_proa -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  cofre_proa -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  cofre_proa -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  cofre_proa -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  cofre_proa -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  cofre_proa -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  cofre_proa -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  cofre_proa -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  cofre_proa -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  cofre_proa -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  cofre_proa -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  cofre_proa -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  cofre_proa -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  cofre_proa -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  cofre_proa -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  cofre_proa -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
  sacos_proa -->|"Nos asomamos a la borda sin hacer ruido [salvo borda o arriba]"| borda
  sacos_proa -->|"Abrimos el cofre escondido entre los bar [salvo cofre-popa]"| cofre_popa
  sacos_proa -->|"Registramos los sacos de la popa [salvo sacos-popa]"| sacos_popa
  sacos_proa -->|"Vamos a la gran caja de la esquina de po [salvo caja]"| caja
  sacos_proa -->|"Subimos por la escalera izquierda de pop [salvo arriba o ruido]"| esc_izq
  sacos_proa -->|"Subimos por la escalera izquierda de pop [si ruido; salvo arriba]"| esc_izq_avisados
  sacos_proa -->|"Subimos por la escalera derecha de popa [salvo arriba o ruido]"| esc_der
  sacos_proa -->|"Subimos por la escalera derecha de popa [si ruido; salvo arriba]"| esc_der_avisados
  sacos_proa -->|"Cruzamos el pasillo hacia la proa [si arriba; salvo pasillo-libre]"| golem
  sacos_proa -->|"Giramos una ballesta baja y disparamos a [si arriba; salvo pasillo-libre]"| golem_ballesta
  sacos_proa -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-izq]"| cofre_izq
  sacos_proa -->|"Vamos al cofre entre las ballestas de la [si pasillo-libre; salvo cofre-der]"| cofre_der
  sacos_proa -->|"Avanzamos hacia lo alto del pasillo [si pasillo-libre; salvo pajaro-caido]"| pajaro
  sacos_proa -->|"Apuntamos al cielo con una ballesta alta [si pasillo-libre; salvo pajaro-caido]"| pajaro_ballesta
  sacos_proa -->|"Vamos ante el tubo negro que hay frente  [si pajaro-caido; salvo canon]"| canon
  sacos_proa -->|"Abrimos el cofre que hay junto a la cala [si libre; salvo cofre-proa]"| cofre_proa
  sacos_proa -->|"Registramos los bultos bajo la calavera [si libre; salvo sacos-proa]"| sacos_proa
  sacos_proa -->|"Dejamos que la nave baje y volvemos a la [si libre]"| fin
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
| Nos asomamos a la borda sin hacer ruido | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| Abrimos el cofre escondido entre los barriles de popa | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| Registramos los sacos de la popa | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| Vamos a la gran caja de la esquina de popa | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| Subimos por la escalera izquierda de popa | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| Subimos por la escalera izquierda de popa | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| Subimos por la escalera derecha de popa | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| Subimos por la escalera derecha de popa | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| Cruzamos el pasillo hacia la proa | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| Giramos una ballesta baja y disparamos a las piedras | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| Vamos al cofre entre las ballestas de la izquierda | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| Vamos al cofre entre las ballestas de la derecha | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| Avanzamos hacia lo alto del pasillo | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| Apuntamos al cielo con una ballesta alta | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| Vamos ante el tubo negro que hay frente a la proa | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| Abrimos el cofre que hay junto a la calavera | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| Registramos los bultos bajo la calavera | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| Dejamos que la nave baje y volvemos a la taberna | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

### `escaleras-limpias` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Subimos a la proa por la escalera izquierda | `sube-izq` | siempre | Combate. El guardián está aturdido. |
| Subimos a la proa por la escalera derecha | `sube-der` | siempre | Combate. El guardián está aturdido. |

### `escaleras-avisados` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Subimos a la proa por la escalera izquierda | `sube-izq-avisados` | siempre | Combate. El guardián los espera. |
| Subimos a la proa por la escalera derecha | `sube-der-avisados` | siempre | Combate. El guardián los espera. |

### `ante-el-brujo` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Cargamos contra el Hechicero | `brujo-frente` | siempre | Combate antefinal normal. |
| Golpeamos antes la cadena | `brujo-cadena` | siempre | Combate antefinal: los héroes actúan primero. Quien golpee puede perder 1 de vida por el hielo. |

### `soltar` — 

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Hacemos palanca con el báculo caído | `cadena-baculo` | siempre | Sin coste. |
| Agarramos la cadena con las manos y tiramos | `cadena-manos` | siempre | Cada héroe que tire pierde 1 de vida. La dragona les deja una escama. |

## Escenas

### `llegada` — Polizones en la nave de hueso

*Escena* · Lugar: La popa, junto a los barriles · Posición: x 50 %, y 84 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Un golpe seco os despierta del entumecimiento. Levantáis las tapas de los barriles vacíos en los que os subió la Hermandad y asomáis la cabeza: estáis en la popa de la nave de hueso, y la nave vuela. A los lados baten dos alas enormes de hueso y piel gris; abajo solo hay cielo del color del atardecer. Delante, dos escaleras suben a la cubierta, una a cada lado de un grueso tubo de hierro negro. A vuestro alrededor hay barriles, sacos y una gran caja de tablas cruzadas. Nadie os ha visto. Todavía.

**Para el máster:** Objetivo: llegar a la proa y liberar a Velgrima. Se sube por la escalera izquierda o por la derecha (una de las dos, con combate). En la popa hay cosas que registrar antes. Mientras no hagan ruido, el guardián de la escalera no los espera.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `borda` — La cadena azul

*Escena* · Lugar: La borda izquierda de la popa · Posición: x 42.5 %, y 82 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Os arrastráis hasta la barandilla de hueso y miráis hacia delante. Por encima de la proa asoma un ala pálida, tan grande que tapa medio cielo: es Velgrima, la dragona blanca. Una cadena de hielo azul baja de su cuello hasta el largo hueso que sale de la proa, y la nave entera va colgada de su vuelo. Allá arriba, en la proa, bajo una gran calavera de hueso, una figura de túnica larga alza un báculo con una luz roja. Lleva una máscara de calavera con cuernos y os da la espalda. El trozo de hielo del faro os quema a través de la manta.

**Para el máster:** Es el Hechicero Demoníaco, el amo de la Hermandad. No los ha visto, y hasta la proa no hay forma de alcanzarle.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre-popa` — El cofre disfrazado

*Escena* · Lugar: La popa, entre los barriles · Posición: x 46.5 %, y 88 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Entre los barriles de la popa hay uno tumbado, alargado, con dos bandas de hierro. Al tocarlo suena a hueco y pesado a la vez: no es un barril, es un cofre disfrazado. Uno de vosotros encuentra el pestillo bajo una de las bandas y la tapa se levanta con un quejido que se pierde en el viento. Alguien de la tripulación guardaba aquí lo que no quería compartir.

**Para el máster:** Cofre oculto: abridlo ahora en la pestaña Cofres, el 4 («Gris extra grande»).

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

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
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `caja` — La caja de las tablas cruzadas

*Escena* · Lugar: La popa, esquina derecha · Posición: x 56.5 %, y 87 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> La gran caja de la esquina está clavada a conciencia, con dos tablas en cruz sobre la tapa. Por una grieta asoma el aro de un barril pequeño, y cuando la nave se inclina se oye dentro un tintineo inconfundible: monedas. Podéis sacar los clavos uno a uno, con paciencia y los dedos helados, o reventar las tablas de un buen golpe y acabar enseguida.

**Pregunta:** ¿Cómo abrís la caja?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sacamos los clavos uno a uno | Sacar los clavos uno a uno. | `caja-cuidado` | siempre | Sin ruido. Quien lo haga tira el dado: si falla, se hiere con una astilla y pierde 1 de vida. Ganan 2 monedas. |
| 2 | La reventamos de un golpe | Reventar la caja de un golpe. | `caja-golpe` | salvo `arriba` | Ganan 2 monedas, pero el estruendo alerta: el guardián de la escalera los espera. |
| 3 | La reventamos de un golpe | Reventar la caja de un golpe. | `caja-golpe-tarde` | si `arriba` | Ganan 2 monedas. |

### `caja-golpe-tarde` — Tablas rotas

*Escena* · Lugar: La popa, esquina derecha · Posición: x 57.5 %, y 85 %

Llegan desde: `caja`

**Narración** (leer en voz alta):
> El golpe parte las tablas en dos y el barril pequeño rueda por la cubierta, soltando monedas con la calavera con cuernos. Las recogéis a manotazos antes de que se escapen por la borda.

**Para el máster:** El grupo gana 2 monedas.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `caja-cuidado` — El barril de monedas

*Escena* · Lugar: La popa, esquina derecha · Posición: x 58 %, y 86 %

Llegan desde: `caja`

**Narración** (leer en voz alta):
> Clavo a clavo, la tapa cede sin una sola queja. Dentro de la caja va un barril pequeño, y dentro del barril, monedas con la calavera con cuernos grabada, tan frías que se pegan a los dedos. Las envolvéis en un trapo para que no tintineen. No se os escapa ni una.

**Para el máster:** El grupo gana 2 monedas. Quien sacó los clavos tira el dado: si falla, pierde 1 de vida por una astilla.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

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
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `esc-izq` — La guardiana dorada

*Combate* · Lugar: Escalera izquierda de la popa · Posición: x 43.7 %, y 73 % · Pone marcas: `arriba`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Subís agachados por la escalera de la izquierda. En los peldaños de arriba, enroscada para resguardarse del viento, dormita una mujer de larga melena con cuerpo de cobra y un collar de oro. La tabla bajo vuestros pies no cruje. Cuando abre los ojos, ya estáis encima de ella. Despliega los anillos con un siseo furioso.

**Combate:** Lamia Dorada. Sorpresa: los héroes actúan primero. *Despliegue:* La Lamia en lo alto de la escalera izquierda; los héroes en los peldaños y en la popa.

**Tras el combate:**
> La mujer serpiente se desploma sobre los peldaños y su collar de oro resbala hasta vuestros pies. Habéis ganado la escalera izquierda. Arriba se abre la cubierta: junto a vosotros, el tubo negro; más allá, un largo pasillo de tablas separadas que cruza la nave hacia la proa, y a cada lado las grandes ballestas apuntando al vacío. En mitad del pasillo hay amontonadas unas grandes piedras, de las que sirven para dar peso a un barco.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `esc-izq-avisados` — Os estaba esperando

*Combate* · Lugar: Escalera izquierda de la popa · Posición: x 43.7 %, y 70.5 % · Pone marcas: `arriba`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Subís por la escalera de la izquierda, y arriba os espera una mujer de larga melena y collar de oro, alzada sobre su cuerpo de cobra. Sonríe: lleva un rato oyendo el jaleo de la popa. Antes de que lleguéis al último peldaño, su cola barre la escalera como un látigo.

**Combate:** Lamia Dorada. Os esperaba: la Lamia actúa primero. *Despliegue:* La Lamia en lo alto de la escalera izquierda; los héroes abajo, en los peldaños.

**Tras el combate:**
> La mujer serpiente se desploma sobre los peldaños y su collar de oro resbala hasta vuestros pies. Habéis ganado la escalera izquierda. Arriba se abre la cubierta: junto a vosotros, el tubo negro; más allá, un largo pasillo de tablas separadas que cruza la nave hacia la proa, y a cada lado las grandes ballestas apuntando al vacío. En mitad del pasillo hay amontonadas unas grandes piedras, de las que sirven para dar peso a un barco.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `esc-der` — La estatua de cristal

*Combate* · Lugar: Escalera derecha de la popa · Posición: x 57.4 %, y 73 % · Pone marcas: `arriba`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Subís agachados por la escalera de la derecha. En lo alto brota de entre las tablas una mujer cubierta de cristales dorados, inmóvil, con la cara vuelta hacia la proa, como quien se aburre en su guardia. Estáis a dos peldaños cuando la nave cruje y la mujer gira la cabeza. Demasiado tarde: ya tenéis las armas en alto.

**Combate:** Dama de Cristal. Sorpresa: los héroes actúan primero. *Despliegue:* La Dama brota en lo alto de la escalera derecha; los héroes en los peldaños y en la popa.

**Tras el combate:**
> La hechicera se resquebraja de arriba abajo y cae convertida en un montón de cristales dorados que el viento se lleva por la borda. Habéis ganado la escalera derecha. Arriba se abre la cubierta: junto a vosotros, el tubo negro; más allá, un largo pasillo de tablas separadas que cruza la nave hacia la proa, y a cada lado las grandes ballestas apuntando al vacío. En mitad del pasillo hay amontonadas unas grandes piedras, de las que sirven para dar peso a un barco.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `esc-der-avisados` — Cristales afilados

*Combate* · Lugar: Escalera derecha de la popa · Posición: x 57.4 %, y 70.5 % · Pone marcas: `arriba`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Subís por la escalera de la derecha y las tablas de arriba estallan en esquirlas. De ellas brota una mujer cubierta de cristales dorados, que ya tiene los brazos extendidos hacia vosotros: el estruendo de la popa la ha puesto sobre aviso. Una lluvia de puntas baja silbando por los peldaños.

**Combate:** Dama de Cristal. Os esperaba: la Dama actúa primero. *Despliegue:* La Dama en lo alto de la escalera derecha; los héroes abajo, en los peldaños.

**Tras el combate:**
> La hechicera se resquebraja de arriba abajo y cae convertida en un montón de cristales dorados que el viento se lleva por la borda. Habéis ganado la escalera derecha. Arriba se abre la cubierta: junto a vosotros, el tubo negro; más allá, un largo pasillo de tablas separadas que cruza la nave hacia la proa, y a cada lado las grandes ballestas apuntando al vacío. En mitad del pasillo hay amontonadas unas grandes piedras, de las que sirven para dar peso a un barco.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `golem` — Las piedras que caminan

*Combate* · Lugar: El pasillo central, parte baja · Posición: x 50.8 %, y 63 % · Pone marcas: `pasillo-libre`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Pisáis el largo pasillo de tablas separadas. Por las rendijas sube un aire negro de la bodega. A mitad de camino, lo que parecía un montón de piedras se pone en pie: un coloso de roca con runas azules en el pecho, el mismo azul que la cadena de la dragona. Llena el pasillo de lado a lado y da el primer paso hacia vosotros.

**Combate:** Golem de Piedra. Combate normal. Quien quiera rodearlo puede pasar por los costados, junto a las ballestas. *Despliegue:* El Golem en la parte baja del pasillo; los héroes entre el tubo negro y las escaleras.

**Tras el combate:**
> El coloso de roca se desarma bloque a bloque y las tablas del pasillo gimen bajo el peso. Las runas azules de su pecho se apagan. Ahora podéis moveros por el centro de la nave: a izquierda y derecha, entre las ballestas, asoman dos cofres bien amarrados. Y sobre el extremo alto del pasillo cruza una sombra: algo con plumas rojas da vueltas en el cielo, cada vez más bajo.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `golem-ballesta` — El arpón primero

*Combate* · Lugar: La ballesta baja de la izquierda · Posición: x 43.5 %, y 61 % · Pone marcas: `pasillo-libre`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Corréis agachados hasta la ballesta baja de la izquierda y la giráis hacia dentro. La manivela chirría. En mitad del pasillo, el montón de piedras levanta la cabeza: es un coloso de roca con runas azules. El arpón sale antes de que termine de ponerse en pie y le astilla un hombro. Sin un solo grito, se vuelve y viene a por vosotros.

**Combate:** Golem de Piedra. Los héroes actúan primero. Quien disparó pierde su primer movimiento, junto a la ballesta. *Despliegue:* El Golem en la parte baja del pasillo; un héroe en la ballesta baja izquierda y el resto detrás de él.

**Tras el combate:**
> El coloso de roca se desarma bloque a bloque y las tablas del pasillo gimen bajo el peso. Las runas azules de su pecho se apagan. Ahora podéis moveros por el centro de la nave: a izquierda y derecha, entre las ballestas, asoman dos cofres bien amarrados. Y sobre el extremo alto del pasillo cruza una sombra: algo con plumas rojas da vueltas en el cielo, cada vez más bajo.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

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
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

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
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `pajaro` — Plumas rojas

*Combate* · Lugar: El pasillo central, parte alta · Posición: x 50.4 %, y 43.5 % · Pone marcas: `pajaro-caido`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Avanzáis hacia la parte alta del pasillo. La sombra se deja caer de golpe y las tablas saltan bajo su peso: un pájaro enorme y rechoncho, con brazos y piernas casi de hombre, plumas rojas y un pico capaz de partir un remo. Abre las alas, os corta el paso y suelta un graznido que os deja los oídos zumbando.

**Combate:** Pajarón Coloso. Cae en picado: el Pajarón actúa primero. *Despliegue:* El Pajarón aterriza en la parte alta del pasillo; los héroes vienen desde abajo.

**Tras el combate:**
> El enorme pájaro da un último graznido, resbala por las tablas y cae por un costado en una nube de plumas rojas. El extremo alto del pasillo es vuestro. Delante hay otro grueso tubo de hierro negro sobre un armazón de madera, y detrás de él dos escaleras suben a la proa, una a cada lado. Las dos están tapadas por una pared de hielo azul.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `pajaro-ballesta` — Cazar al cazador

*Combate* · Lugar: La ballesta alta de la derecha · Posición: x 56.5 %, y 43.5 % · Pone marcas: `pajaro-caido`

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Os apostáis en la ballesta alta de la derecha, la giráis hacia el cielo y esperáis sin respirar. La sombra baja en círculos, buscando presa: un pájaro enorme y rechoncho de plumas rojas. Cuando abre las alas para caer, disparáis. El arpón le arranca un puñado de plumas y se estrella contra las tablas, aturdido y furioso.

**Combate:** Pajarón Coloso. Los héroes actúan primero. Quien disparó pierde su primer movimiento, junto a la ballesta. *Despliegue:* El Pajarón caído en la parte alta del pasillo; un héroe en la ballesta alta derecha.

**Tras el combate:**
> El enorme pájaro da un último graznido, resbala por las tablas y cae por un costado en una nube de plumas rojas. El extremo alto del pasillo es vuestro. Delante hay otro grueso tubo de hierro negro sobre un armazón de madera, y detrás de él dos escaleras suben a la proa, una a cada lado. Las dos están tapadas por una pared de hielo azul.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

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
> Metéis los saquitos uno tras otro en el cañón, acercáis la llama y os tapáis los oídos. El cañón ruge, la nave entera da un salto y la pared de hielo azul estalla en mil pedazos. Entre el humo, en lo alto de las escaleras, se oyen toses y tropezones. Quienquiera que guarde la proa no sabe ni dónde está.

**Pregunta:** ¿Por qué escalera subís?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Subimos a la proa por la escalera izquierda | Subir a la proa por la escalera izquierda. | `sube-izq` | siempre | Combate. El guardián está aturdido. |
| 2 ᶜ | Subimos a la proa por la escalera derecha | Subir a la proa por la escalera derecha. | `sube-der` | siempre | Combate. El guardián está aturdido. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `canon-revienta` — La boca de fuego

*Escena* · Lugar: El tubo negro, ante la proa · Posición: x 49 %, y 36 % · Pone marcas: `paso-abierto`, `estruendo`

Llegan desde: `canon`

**Narración** (leer en voz alta):
> La mecha prende y el cañón se queja con un ruido que no debería hacer. La carga revienta dentro y os lanza contra las tablas entre fuego y esquirlas de hierro. Cuando el humo se despeja, la pared de hielo está hecha pedazos: habéis pasado, pero a un precio. Arriba, alguien os ha oído y afila las armas.

**Para el máster:** Precio del fallo: tú decides cuánta vida pierde cada héroe por la explosión.

**Pregunta:** ¿Por qué escalera subís?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Subimos a la proa por la escalera izquierda | Subir a la proa por la escalera izquierda. | `sube-izq-avisados` | siempre | Combate. El guardián los espera. |
| 2 ᶜ | Subimos a la proa por la escalera derecha | Subir a la proa por la escalera derecha. | `sube-der-avisados` | siempre | Combate. El guardián los espera. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sube-izq` — El artillero aturdido

*Combate* · Lugar: Escalera izquierda de la proa · Posición: x 44.8 %, y 30 % · Pone marcas: `proa`

Llegan desde: `canon-bien`

**Narración** (leer en voz alta):
> Subís por la escalera de la izquierda entre jirones de humo. Un soldado enorme, con armadura de hierro de los pies a la cabeza, sacude el casco intentando quitarse el zumbido de los oídos. Cuando os ve, ya estáis a su lado. Levanta como puede su cañón de mano.

**Combate:** Soldado Cañonero. Está aturdido por el cañonazo: los héroes actúan primero. *Despliegue:* El Soldado en lo alto de la escalera izquierda; los héroes junto al cañón grande.

**Tras el combate:**
> El enorme soldado cae de espaldas y su cañón de mano rueda peldaños abajo. Subís el último tramo. Bajo la gran calavera de la proa, entre dos colmillos de hueso, está él: el Hechicero Demoníaco, con su túnica larga y su máscara de calavera, sosteniendo en alto un báculo con un orbe rojizo. La cadena azul de la dragona cruza la cubierta a su lado, y cada vez que respira Velgrima, el orbe se va llenando de luz azul. Todavía os da la espalda.

**Pregunta:** ¿Cómo vais a por el Hechicero?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Cargamos contra el Hechicero | Cargar contra el Hechicero. | `brujo-frente` | siempre | Combate antefinal normal. |
| 2 ᶜ | Golpeamos antes la cadena | Golpear antes la cadena. | `brujo-cadena` | siempre | Combate antefinal: los héroes actúan primero. Quien golpee puede perder 1 de vida por el hielo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sube-izq-avisados` — Pólvora en la escalera

*Combate* · Lugar: Escalera izquierda de la proa · Posición: x 44.8 %, y 27.8 % · Pone marcas: `proa`

Llegan desde: `canon-revienta`

**Narración** (leer en voz alta):
> Subís por la escalera de la izquierda, aún con la ropa humeando. Arriba, plantado con las piernas abiertas, un soldado enorme con armadura de hierro os apunta con un cañón de mano. La explosión le ha dado tiempo de sobra para cargar. Acerca la mecha.

**Combate:** Soldado Cañonero. Os esperaba: el Soldado actúa primero. *Despliegue:* El Soldado en lo alto de la escalera izquierda; los héroes junto al cañón grande.

**Tras el combate:**
> El enorme soldado cae de espaldas y su cañón de mano rueda peldaños abajo. Subís el último tramo. Bajo la gran calavera de la proa, entre dos colmillos de hueso, está él: el Hechicero Demoníaco, con su túnica larga y su máscara de calavera, sosteniendo en alto un báculo con un orbe rojizo. La cadena azul de la dragona cruza la cubierta a su lado, y cada vez que respira Velgrima, el orbe se va llenando de luz azul. Todavía os da la espalda.

**Pregunta:** ¿Cómo vais a por el Hechicero?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Cargamos contra el Hechicero | Cargar contra el Hechicero. | `brujo-frente` | siempre | Combate antefinal normal. |
| 2 ᶜ | Golpeamos antes la cadena | Golpear antes la cadena. | `brujo-cadena` | siempre | Combate antefinal: los héroes actúan primero. Quien golpee puede perder 1 de vida por el hielo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sube-der` — La trompa entre el humo

*Combate* · Lugar: Escalera derecha de la proa · Posición: x 57.8 %, y 30 % · Pone marcas: `proa`

Llegan desde: `canon-bien`

**Narración** (leer en voz alta):
> Subís por la escalera de la derecha entre jirones de humo. Un guerrero con cabeza de elefante, hermano del que guardaba el riachuelo, se frota los ojos con la mano libre y estornuda con la trompa. Para cuando consigue enfocaros, ya tiene vuestras armas encima.

**Combate:** Paquidermo Acorazado. Está aturdido por el cañonazo: los héroes actúan primero. *Despliegue:* El Paquidermo en lo alto de la escalera derecha; los héroes junto al cañón grande.

**Tras el combate:**
> El guerrero con cabeza de elefante dobla las rodillas y la escalera entera tiembla con su caída. Subís el último tramo. Bajo la gran calavera de la proa, entre dos colmillos de hueso, está él: el Hechicero Demoníaco, con su túnica larga y su máscara de calavera, sosteniendo en alto un báculo con un orbe rojizo. La cadena azul de la dragona cruza la cubierta a su lado, y cada vez que respira Velgrima, el orbe se va llenando de luz azul. Todavía os da la espalda.

**Pregunta:** ¿Cómo vais a por el Hechicero?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Cargamos contra el Hechicero | Cargar contra el Hechicero. | `brujo-frente` | siempre | Combate antefinal normal. |
| 2 ᶜ | Golpeamos antes la cadena | Golpear antes la cadena. | `brujo-cadena` | siempre | Combate antefinal: los héroes actúan primero. Quien golpee puede perder 1 de vida por el hielo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sube-der-avisados` — El muro con trompa

*Combate* · Lugar: Escalera derecha de la proa · Posición: x 57.8 %, y 27.8 % · Pone marcas: `proa`

Llegan desde: `canon-revienta`

**Narración** (leer en voz alta):
> Subís por la escalera de la derecha, aún con la ropa humeando. Arriba os cierra el paso un guerrero con cabeza de elefante, hermano del que guardaba el riachuelo, con la maza ya levantada por encima de los colmillos. Ha oído la explosión. Barrita y la descarga contra los peldaños.

**Combate:** Paquidermo Acorazado. Os esperaba: el Paquidermo actúa primero. *Despliegue:* El Paquidermo en lo alto de la escalera derecha; los héroes junto al cañón grande.

**Tras el combate:**
> El guerrero con cabeza de elefante dobla las rodillas y la escalera entera tiembla con su caída. Subís el último tramo. Bajo la gran calavera de la proa, entre dos colmillos de hueso, está él: el Hechicero Demoníaco, con su túnica larga y su máscara de calavera, sosteniendo en alto un báculo con un orbe rojizo. La cadena azul de la dragona cruza la cubierta a su lado, y cada vez que respira Velgrima, el orbe se va llenando de luz azul. Todavía os da la espalda.

**Pregunta:** ¿Cómo vais a por el Hechicero?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Cargamos contra el Hechicero | Cargar contra el Hechicero. | `brujo-frente` | siempre | Combate antefinal normal. |
| 2 ᶜ | Golpeamos antes la cadena | Golpear antes la cadena. | `brujo-cadena` | siempre | Combate antefinal: los héroes actúan primero. Quien golpee puede perder 1 de vida por el hielo. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `brujo-frente` — El señor de la calavera

*Combate* · Lugar: La proa, bajo la gran calavera · Posición: x 51 %, y 23.5 %

Llegan desde: `sube-der-avisados`, `sube-der`, `sube-izq-avisados`, `sube-izq`

**Narración** (leer en voz alta):
> Cargáis de frente. El Hechicero se vuelve sin prisa y, tras la máscara de calavera, se encienden dos puntos rojos. «Llegáis a tiempo de verlo», dice, con una voz que parece salir del fondo de un pozo. El báculo golpea las tablas y las sombras de la proa se alzan a su alrededor.

**Para el máster:** Combate ANTEFINAL: primer duelo con el jefe de la campaña (nivel 6). Al llegar a 0 de vida no muere: escapará por un portal. Se le remata en el capítulo V.

**Combate:** Hechicero Demoníaco. Combate normal. *Despliegue:* El Hechicero bajo la calavera de proa, con la cadena a su lado; los héroes llegan por las escaleras.

**Tras el combate:**
> El Hechicero cae de rodillas y una grieta le cruza la máscara de calavera. El báculo rueda hasta vuestros pies, pero el orbe ya no está en él: ha salido despedido más allá de la proa y flota, lleno y azul, junto a la punta del hueso largo, muy lejos de vuestro alcance. La cadena de la dragona cruje, floja por primera vez. Ya no la sostiene ningún hechizo, solo su propio hielo. Velgrima tuerce el cuello y os mira con un ojo enorme, esperando.

**Pregunta:** ¿Cómo soltáis a Velgrima?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Hacemos palanca con el báculo caído | Hacer palanca con el báculo caído. | `cadena-baculo` | siempre | Sin coste. |
| 2 ᶜ | Agarramos la cadena con las manos y tiramos | Agarrar la cadena con las manos y tirar. | `cadena-manos` | siempre | Cada héroe que tire pierde 1 de vida. La dragona les deja una escama. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `brujo-cadena` — Golpe a la cadena

*Combate* · Lugar: La proa, bajo la gran calavera · Posición: x 46.5 %, y 22 %

Llegan desde: `sube-der-avisados`, `sube-der`, `sube-izq-avisados`, `sube-izq`

**Narración** (leer en voz alta):
> En lugar de ir a por él, uno de vosotros descarga un golpe con todas sus fuerzas contra la cadena azul. No se rompe, pero canta como una campana y el orbe parpadea. El Hechicero pierde el hilo de su conjuro. «¡No la toquéis!», brama tras la máscara de calavera, y se revuelve, desordenado.

**Para el máster:** Combate ANTEFINAL: primer duelo con el jefe de la campaña (nivel 6). Al llegar a 0 de vida no muere: escapará por un portal. Se le remata en el capítulo V.

**Combate:** Hechicero Demoníaco. Le habéis roto la concentración: los héroes actúan primero. Quien dio el primer golpe tira el dado: si falla, el hielo de la cadena le quita 1 de vida. *Despliegue:* El Hechicero bajo la calavera de proa, con la cadena a su lado; los héroes llegan por las escaleras.

**Tras el combate:**
> El Hechicero cae de rodillas y una grieta le cruza la máscara de calavera. El báculo rueda hasta vuestros pies, pero el orbe ya no está en él: ha salido despedido más allá de la proa y flota, lleno y azul, junto a la punta del hueso largo, muy lejos de vuestro alcance. La cadena de la dragona cruje, floja por primera vez. Ya no la sostiene ningún hechizo, solo su propio hielo. Velgrima tuerce el cuello y os mira con un ojo enorme, esperando.

**Pregunta:** ¿Cómo soltáis a Velgrima?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Hacemos palanca con el báculo caído | Hacer palanca con el báculo caído. | `cadena-baculo` | siempre | Sin coste. |
| 2 ᶜ | Agarramos la cadena con las manos y tiramos | Agarrar la cadena con las manos y tirar. | `cadena-manos` | siempre | Cada héroe que tire pierde 1 de vida. La dragona les deja una escama. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cadena-baculo` — La palanca

*Escena* · Lugar: La proa, junto a la cadena · Posición: x 49 %, y 17.5 % · Pone marcas: `libre`

Llegan desde: `brujo-cadena`, `brujo-frente`

**Narración** (leer en voz alta):
> Metéis el báculo caído entre dos eslabones de hielo y hacéis palanca todos a una. La madera cruje, la cadena cruje más. Con un estallido, el eslabón salta y el báculo se parte en dos. La cadena entera se desmorona en una lluvia de escarcha azul, desde la proa hasta el cuello de la dragona. Velgrima está libre.

**Sigue sin elegir →** `huida`

### `cadena-manos` — Con las manos desnudas

*Escena* · Lugar: La proa, junto a la cadena · Posición: x 52 %, y 17.5 % · Pone marcas: `libre`, `escama`

Llegan desde: `brujo-cadena`, `brujo-frente`

**Narración** (leer en voz alta):
> Agarráis la cadena con las manos y tiráis todos a la vez. El hielo azul muerde la piel y sube por los brazos, pero no soltáis. Vuestro calor abre una grieta, y la grieta corre hasta el cuello de la dragona. La cadena revienta. Velgrima ruge, libre, y deja caer sobre vosotros una escama blanca, tibia como un pan recién hecho.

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
| 1 | Le disparamos con todo lo que tenemos | Dispararle con todo lo que se tenga. | `disparo` | siempre | No le detienen, pero le arrancan algo que da la pista del siguiente lugar. |
| 2 | Miramos dentro del portal antes de que se cierre | Mirar dentro del portal antes de que se cierre. | `mirada` | siempre | Ven adónde lleva. |

### `disparo` — El ala de piedra

*Escena* · Lugar: La proa, junto a la borda izquierda · Posición: x 45.5 %, y 22 % · Pone marcas: `pista-cementerio`

Llegan desde: `huida`

**Narración** (leer en voz alta):
> Flechas, dagas, conjuros: todo vuela tras él. Casi nada llega. Un último proyectil cruza el portal justo cuando se cierra y arranca algo del otro lado, que cae rebotando en las tablas. Es una pluma de piedra blanca, tallada con mucho cuidado, del tamaño de un brazo: el trozo de un ala. En toda la costa solo hay una estatua con alas así, la que vigila la plaza del viejo cementerio de la colina.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `mirada` — Al otro lado del portal

*Escena* · Lugar: La proa, bajo el hueso largo · Posición: x 54.5 %, y 22 % · Pone marcas: `pista-cementerio`

Llegan desde: `huida`

**Narración** (leer en voz alta):
> Os asomáis al borde mismo del portal mientras se encoge. Al otro lado veis hierba entre lápidas torcidas, dos caminos de piedra que se cruzan y, en el centro, una plaza redonda con una gran estatua de alas abiertas. A sus pies camina el Hechicero con el orbe en la mano. Antes de cerrarse, el portal os escupe a la cara un aliento caliente que huele a azufre. Es el viejo cementerio de la colina.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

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
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `sacos-proa` — La despensa del Hechicero

*Escena* · Lugar: La proa, bajo la calavera · Posición: x 50 %, y 21.5 %

Llegan desde: `borda`, `caja-cuidado`, `caja-golpe-tarde`, `caja-golpe`, `cofre-der`, `cofre-izq`, `cofre-popa`, `cofre-proa`, `disparo`, `esc-der-avisados`, `esc-der`, `esc-izq-avisados`, `esc-izq`, `golem-ballesta`, `golem`, `llegada`, `mirada`, `pajaro-ballesta`, `pajaro`, `sacos-popa`, `sacos-proa`

**Narración** (leer en voz alta):
> Bajo el morro de la calavera hay tres bultos de cuero. El Hechicero tenía mejor gusto que sus vigías: pan especiado, miel en un tarro y fruta envuelta en nieve. Después de una tarde así, os parece el banquete de un rey. Lleváis lo que cabe.

**Para el máster:** El grupo gana 1 comida.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos asomamos a la borda sin hacer ruido | Asomarse a la borda sin hacer ruido. | `borda` | salvo `borda` o `arriba` | Información: ven a la dragona, la cadena y al Hechicero. |
| 2 ᶜ | Abrimos el cofre escondido entre los barriles de popa | Abrir el cofre escondido entre los barriles de popa. | `cofre-popa` | salvo `cofre-popa` | Cofre oculto, nivel 4. |
| 3 ᶜ | Registramos los sacos de la popa | Registrar los sacos de la popa. | `sacos-popa` | salvo `sacos-popa` | El grupo gana 1 comida. |
| 4 ᶜ | Vamos a la gran caja de la esquina de popa | Ir a la gran caja de la esquina de popa. | `caja` | salvo `caja` | Ganan 2 monedas; según cómo la abran, una astilla (1 de vida) o ruido. |
| 5 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 6 ᶜ | Subimos por la escalera izquierda de popa | Subir por la escalera izquierda de popa. | `esc-izq-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 7 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der` | salvo `arriba` o `ruido` | Combate. Sorpresa a favor. |
| 8 ᶜ | Subimos por la escalera derecha de popa | Subir por la escalera derecha de popa. | `esc-der-avisados` | si `ruido`; salvo `arriba` | Combate. Los esperan por el ruido. |
| 9 ᶜ | Cruzamos el pasillo hacia la proa | Cruzar el pasillo hacia la proa. | `golem` | si `arriba`; salvo `pasillo-libre` | Combate normal. |
| 10 ᶜ | Giramos una ballesta baja y disparamos a las piedras | Girar una ballesta baja y disparar a las piedras. | `golem-ballesta` | si `arriba`; salvo `pasillo-libre` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 11 ᶜ | Vamos al cofre entre las ballestas de la izquierda | Ir al cofre entre las ballestas de la izquierda. | `cofre-izq` | si `pasillo-libre`; salvo `cofre-izq` | Cofre a la vista, nivel 4. La cerradura puede quitar 1 de vida. |
| 12 ᶜ | Vamos al cofre entre las ballestas de la derecha | Ir al cofre entre las ballestas de la derecha. | `cofre-der` | si `pasillo-libre`; salvo `cofre-der` | Cofre a la vista, nivel 5. El viento puede quitar 1 de vida. |
| 13 ᶜ | Avanzamos hacia lo alto del pasillo | Avanzar hacia lo alto del pasillo. | `pajaro` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. El Pajarón actúa primero. |
| 14 ᶜ | Apuntamos al cielo con una ballesta alta | Apuntar al cielo con una ballesta alta. | `pajaro-ballesta` | si `pasillo-libre`; salvo `pajaro-caido` | Combate. Los héroes actúan primero; quien dispare pierde su primer movimiento. |
| 15 ᶜ | Vamos ante el tubo negro que hay frente a la proa | Ir ante el tubo negro que hay frente a la proa. | `canon` | si `pajaro-caido`; salvo `canon` | El enigma. |
| 16 ᶜ | Abrimos el cofre que hay junto a la calavera | Abrir el cofre que hay junto a la calavera. | `cofre-proa` | si `libre`; salvo `cofre-proa` | Cofre oculto, nivel 5. |
| 17 ᶜ | Registramos los bultos bajo la calavera | Registrar los bultos bajo la calavera. | `sacos-proa` | si `libre`; salvo `sacos-proa` | El grupo gana 1 comida. |
| 18 ᶜ | Dejamos que la nave baje y volvemos a la taberna | Dejar que la nave baje y volver a la taberna. | `fin` | si `libre` | Fin del capítulo. Lo que no hayan sacado de la nave se pierde con ella. |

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

### 🙏 `paladin` — El paladín del barril

Aparece en: `llegada`, `borda`, `sacos-popa`, `cofre-popa`, `caja-cuidado`, `caja-golpe`, `caja-golpe-tarde`, `esc-izq`, `esc-izq-avisados`, `esc-der`, `esc-der-avisados` · Condición: salvo `libre` · Opción: «Abrimos sin ruido el barril atrapado de la esquina izquierda de popa» · Posición: x 41.8 %, y 87.5 % · Empieza en `barril`

**Gancho (se lee antes de la opción):** En la esquina izquierda de la popa, un rollo de cuerda ha caído sobre uno de los barriles, y desde dentro alguien golpea la tapa muy flojito.

#### `paladin.barril` — Alguien más viaja en barril
> Os agacháis junto al barril. Un rollo de cuerda gruesa ha caído sobre la tapa y la ha dejado encajada a presión. «Si sois de los del hueso, ya podéis rezar», avisa desde dentro una voz grave, muy bajita. Alguien se subió a la nave igual que vosotros y no puede salir. Hay que levantar el peso y arrancar la tapa sin que cruja, porque cualquier golpe se oirá arriba.

**Para el máster:** Un jugador hace palanca y tira un d20. Con 10 o menos, el aro de hierro le pilla los dedos: 1 de vida menos, pero el barril se abre igual.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hacemos palanca despacio y sacamos 11 o más | `fuera` | siempre |  |
| Hacemos palanca despacio y sacamos 10 o menos | `pellizco` | siempre | Quien hace palanca pierde 1 de vida. |
| Le pedimos paciencia y volveremos luego | `luego` | siempre |  |

#### `paladin.luego` — Paciencia de paladín
> «He esperado cosas peores», gruñe la voz desde dentro del barril. «Una vez velé tres noches seguidas de pie, y con la armadura puesta». Dejáis la tapa como está, con el rollo de cuerda encima para que nadie note nada, y os apartáis agachados. Podéis volver a por él.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `paladin.fuera` — La Forja Sagrada (PNJ: durgan-martillo-de-fe)
> La tapa sale sin una queja. De dentro asoma un enano de armadura brillante, encogido junto a su maza, con una rodilla hinchada. Os mide de arriba abajo antes de bajar la voz. La Hermandad saqueó las ofrendas de su templo y él se metió en un barril, allá en el llano, para recuperarlas. Con esa pierna y tanto hierro encima, no puede dar un paso sin despertar a toda la nave.

**Para el máster:** Lleva en el cinto la bolsa con las ofrendas que ha podido recuperar.

**Pregunta:** ¿Qué le decís?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le juramos en voz baja soltar a la dragona | `jura` | siempre | Un jugador pronuncia el juramento. Reciben 4 monedas. |
| Le pedimos algo a cambio de haberle sacado | `cobro` | siempre |  |

#### `paladin.pellizco` — Los dedos en el aro (PNJ: durgan-martillo-de-fe)
> El aro de hierro salta y muerde los dedos de quien hacía palanca, que aguanta el grito apretando los dientes. De dentro asoma un enano de armadura brillante, con una rodilla hinchada. La Hermandad saqueó las ofrendas de su templo y él se metió en un barril, allá en el llano, para recuperarlas. Con esa pierna y tanto hierro encima, no puede dar un paso sin despertar a toda la nave.

**Para el máster:** Quien hizo palanca pierde 1 de vida. El enano lleva en el cinto las ofrendas que ha podido recuperar.

**Pregunta:** ¿Qué le decís?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le juramos en voz baja soltar a la dragona | `jura` | siempre | Un jugador pronuncia el juramento. Reciben 4 monedas. |
| Le pedimos algo a cambio de haberle sacado | `cobro` | siempre |  |

#### `paladin.cobro` — El precio de un rescate (+2 monedas)
> El enano os mira como si hubierais escupido en un altar. «¿Se cobra por sacar a alguien de un barril?» Rebusca en la bolsa que lleva al cinto, os pone dos monedas en la mano y cierra el cordón con un nudo muy apretado. Luego se hunde en el barril, tira de la tapa y no vuelve a miraros.

**Para el máster:** Ganan 2 monedas y no consiguen nada más de él.

↩ **Vuelve** a la escena de la que salieron.

#### `paladin.jura` — Palabra dada (+4 monedas)
> Escucha el juramento con los ojos cerrados y asiente. «Quien pelea por una causa justa no debe ir con la bolsa vacía». Os entrega cuatro monedas de las ofrendas. «Antes de despegar oí que arrastraban a alguien hacia las ballestas: una voz de mujer, muy altiva». Se frota la rodilla y mira vuestras mochilas. Lleva sin comer desde el llano.

**Para el máster:** Ganan 4 monedas. Si comparten 1 comida, les da otras 4. Si piden que imponga las manos, un héroe recupera 3 de vida.

**Pregunta:** ¿Qué hacéis antes de dejarle?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Compartimos con él una comida | `comida` | siempre | Gastan 1 comida. Ganan otras 4 monedas. |
| Le pedimos que imponga las manos a un herido | `manos` | siempre | Un héroe recupera 3 de vida. |
| Le deseamos suerte y seguimos a lo nuestro | `adios` | siempre |  |

#### `paladin.comida` — Pan compartido (+4 monedas)
> Come en silencio, sin dejar caer una miga, y al terminar suspira como si volviera a ser persona. Desata de nuevo la bolsa. «La Forja devuelve cada pan», dice, y cuenta otras cuatro monedas en vuestra mano. Después se acomoda en el barril, maza al hombro, y deja la tapa entornada para vigilar la popa.

**Para el máster:** Gastan 1 comida y ganan 4 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `paladin.manos` — Imposición de manos
> El enano apoya sus manos anchas sobre vuestro herido y murmura una oración que apenas mueve el aire. Un calor de fragua pasa de la palma al pecho y cierra los cortes. Cuando termina, está pálido. Se acomoda otra vez en el barril, maza al hombro, y deja la tapa entornada para vigilar la popa.

**Para el máster:** Un héroe recupera 3 de vida.

↩ **Vuelve** a la escena de la que salieron.

#### `paladin.adios` — Guardia en la popa
> «Que la Forja os temple», murmura. Se acomoda otra vez en su barril con la maza al hombro y la tapa entornada, lo justo para ver las escaleras. No puede acompañaros, pero os despide con un gesto de la mano y se queda vigilando la popa, inmóvil como una estatua.

↩ **Vuelve** a la escena de la que salieron.

### 💀 `oro` — El oro del tubo

Aparece en: `llegada`, `borda`, `sacos-popa`, `cofre-popa`, `caja-cuidado`, `caja-golpe`, `caja-golpe-tarde`, `esc-izq`, `esc-izq-avisados`, `esc-der`, `esc-der-avisados`, `golem`, `golem-ballesta` · Condición: siempre · Opción: «Miramos dentro del tubo negro de popa, donde algo tintinea» · Posición: x 50 %, y 71 % · Empieza en `boca`

**Gancho (se lee antes de la opción):** En la boca del grueso tubo de hierro, entre las dos escaleras de popa, asoma la punta de un paño negro, y cada vaivén de la nave arranca un tintineo.

- Desde `golem`: A vuestra espalda, en el grueso tubo de hierro de popa, asoma la punta de un paño negro, y cada vaivén de la nave arranca un tintineo.
- Desde `golem-ballesta`: A vuestra espalda, en el grueso tubo de hierro de popa, asoma la punta de un paño negro, y cada vaivén de la nave arranca un tintineo.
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

### 👸 `dama` — La prisionera de la lona

Aparece en: `pajaro`, `pajaro-ballesta`, `cofre-izq`, `cofre-der` · Condición: si `pajaro-caido`; salvo `libre` · Opción: «Levantamos la lona que se mueve junto a la ballesta alta de la izquierda» · Posición: x 41.8 %, y 43.5 % · Empieza en `lona`

**Gancho (se lee antes de la opción):** Junto a la ballesta alta de la izquierda hay una lona atada que se mueve contra el viento, y debajo alguien tararea muy bajito una canción dirigida a la dragona.

#### `dama.lona` — Una dama bajo la lona (PNJ: lady-elanor)
> Os acercáis agachados y levantáis una punta de la lona. Debajo hay una elfa de vestido regio, helada, encadenada al pie de la ballesta. Su casa vela desde siempre el sueño de la dragona, y la Hermandad la subió a bordo para que la amansara con su canto. Se negó, y ahí la han dejado. Cuelga de la cadena un candado de hueso con letras grabadas. Os mira con desconfianza: quiere saber quién pregunta.

**Para el máster:** La subieron atada en el llano. Sabe cantar para Velgrima y se ha negado a hacerlo para el Hechicero. Les paga si la sueltan, pero exige modales.

**Pregunta:** ¿Cómo la tratáis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hacemos una reverencia y decimos nuestros nombres | `candado` | siempre | Cada jugador dice su nombre con respeto. |
| Le pedimos el pago antes de tocar la cadena | `ofendida` | siempre |  |
| Volvemos a taparla y lo dejamos para luego | `luego` | siempre |  |

#### `dama.luego` — La lona otra vez
> Dejáis caer la lona con cuidado. «Esto no quedará así», dice una voz muy digna desde debajo, sin levantar la voz. La cadena sigue bien sujeta al pie de la ballesta, así que nadie se la va a llevar: podéis volver cuando queráis.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `dama.ofendida` — Desaire
> La elfa levanta la barbilla y gira la cara hacia el vacío. «Una hija de las estrellas no compra su libertad por adelantado». No piensa leeros las letras del candado ni dirigiros otra palabra. La cadena es vieja, eso sí, y quizá un buen golpe la venza.

**Para el máster:** Forzar el candado: d20.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Golpeamos el candado y sacamos 13 o más | `forzado` | siempre | Se suelta y paga 3 monedas. |
| Golpeamos el candado y sacamos 12 o menos | `chispazo` | siempre | Quien golpea pierde 1 de vida. Sin premio. |
| La dejamos con su orgullo | `orgullo` | siempre |  |

#### `dama.candado` — La inscripción del candado
> La elfa asiente y os acerca las muñecas. Las letras del candado de hueso forman una pregunta: «Estoy cuando todos calláis, y si decís mi nombre me rompéis. ¿Quién soy?». «El amo lo grabó para burlarse», susurra. «A mi voz no responde: tiene que decirlo otro. Y solo admite un intento. La última vez que un guardián probó, el hueso le mordió».

**Para el máster:** Acertijo. Respuesta: el silencio. Dad una sola respuesta del grupo. Si fallan, quien toca el candado pierde 2 de vida.

**Pregunta:** ¿Habéis acertado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hemos acertado | `libre` | siempre |  |
| Hemos fallado | `mordisco` | siempre | Quien toca el candado pierde 2 de vida. |

#### `dama.mordisco` — El hueso muerde
> El candado se cierra sobre los dedos que lo sostenían como una mandíbula y no suelta hasta hacer sangre. Las letras se borran: ya no admite otra respuesta. La elfa suspira. «Probad entonces con la fuerza, si es que os queda algo más que torpeza».

**Para el máster:** Quien tocaba el candado pierde 2 de vida.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Golpeamos el candado y sacamos 13 o más | `forzado` | siempre | Se suelta y paga 3 monedas. |
| Golpeamos el candado y sacamos 12 o menos | `chispazo` | siempre | Quien golpea pierde 1 de vida. Sin premio. |
| La dejamos con su orgullo | `orgullo` | siempre |  |

#### `dama.forzado` — Libre a golpes (+3 monedas)
> El candado de hueso salta en dos. La elfa se frota las muñecas, mira las marcas del golpe en su manga y os deja en la mano tres monedas de su casa, ni una más. «Por la intención», dice. Luego se arrebuja en la capa, al abrigo de la ballesta, y vuelve a tararear muy bajo, mirando hacia la proa.

**Para el máster:** Ganan 3 monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `dama.chispazo` — Hierro y hueso
> El golpe rebota y la sacudida sube por el brazo de quien lo ha dado. El candado ni se agrieta, y el arma casi sale volando por la borda. La elfa cierra los ojos. «Marchaos antes de que me hagáis daño». Se cubre ella misma con la lona.

**Para el máster:** Quien golpeó pierde 1 de vida.

↩ **Vuelve** a la escena de la que salieron.

#### `dama.orgullo` — Cada cual a lo suyo
> Os encogéis de hombros y le devolvéis la lona. La elfa no os ruega. Mientras os alejáis la oís recitar nombres de estrellas, uno tras otro y muy despacio, para no tener que pensar ni un instante más en vosotros.

↩ **Vuelve** a la escena de la que salieron.

#### `dama.libre` — La gratitud de la corte
> El candado se abre sin un ruido. La elfa se frota las muñecas y por primera vez sonríe. «Habéis sido corteses y listos. Estoy demasiado helada para pelear, pero puedo daros una cosa. Pedid solo una». Os muestra la bolsita de seda que esconde bajo la capa, el broche de plata que se la cierra y las yemas de sus dedos, que brillan como estrellas.

**Para el máster:** Una sola cosa. El broche: su dueño no sufre miedo en el próximo combate. La luz rompe la maldición del oro, si la tienen.

**Pregunta:** ¿Qué le pedís?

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

### 💪 `ala` — El nido del Pajarón

Aparece en: `pajaro`, `pajaro-ballesta`, `cofre-izq`, `cofre-der` · Condición: si `pajaro-caido` · Opción: «Vamos a por lo que brilla en el nido del ala derecha» · Posición: x 67 %, y 48 % · Empieza en `borde`

**Gancho (se lee antes de la opción):** En la gran articulación del ala derecha se ve un nido de trapos y plumas rojas, el del pájaro que tumbasteis, y dentro algo brilla a cada sacudida.

#### `ala.borde` — Lo que brilla en el nido
> Llegáis a la borda derecha y os asomáis. En la articulación del ala, donde se juntan los huesos, el Pajarón había trenzado su nido con jirones de tela y cuerda. En el centro hay un saquillo de cuero enganchado por la correa, lleno a reventar de cosas que suenan a metal. Podéis gatear por el hueso con una cuerda a la cintura, o intentar pescarlo desde aquí con el arpón de una ballesta atado a un cabo.

**Para el máster:** El saquillo guarda 6 monedas. Gateando: d20, 9 o más; si fallan, quien va pierde 2 de vida. Arpón: d20, 14 o más; si fallan, el saquillo cae al vacío.

**Pregunta:** ¿Cómo lo cogéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Gateamos por el hueso y sacamos 9 o más | `gatea` | siempre | Primero deciden cómo; después tira el d20. 6 monedas. |
| Gateamos por el hueso y sacamos 8 o menos | `resbala` | siempre | Quien va pierde 2 de vida. El saquillo cae. |
| Disparamos el arpón y sacamos 14 o más | `pesca` | siempre | 6 monedas. |
| Disparamos el arpón y sacamos 13 o menos | `falla` | siempre | El saquillo cae. Nadie se hace daño. |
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

### 🪢 `atado` — El hombre atado

Aparece en: `disparo`, `mirada`, `cofre-proa`, `sacos-proa`, `sacos-popa`, `cofre-popa`, `caja-cuidado`, `caja-golpe-tarde`, `cofre-izq`, `cofre-der` · Condición: si `libre` · Opción: «Vamos hacia la voz que pide ayuda bajo el hueso largo de proa» · Posición: x 50 %, y 8.5 % · Empieza en `voz`

**Gancho (se lee antes de la opción):** Desde la punta de la proa, bajo el hueso largo por donde corría la cadena, llega una voz muy tranquila que pide que alguien le corte las cuerdas.

- Desde `sacos-popa`: Allá en la proa, bajo el hueso largo, se agita un bulto atado que antes tapaba la cadena, y el viento os trae una voz que pide ayuda.
- Desde `cofre-popa`: Allá en la proa, bajo el hueso largo, se agita un bulto atado que antes tapaba la cadena, y el viento os trae una voz que pide ayuda.
- Desde `caja-cuidado`: Allá en la proa, bajo el hueso largo, se agita un bulto atado que antes tapaba la cadena, y el viento os trae una voz que pide ayuda.
- Desde `caja-golpe-tarde`: Allá en la proa, bajo el hueso largo, se agita un bulto atado que antes tapaba la cadena, y el viento os trae una voz que pide ayuda.
- Desde `cofre-izq`: Allá en la proa, bajo el hueso largo, se agita un bulto atado que antes tapaba la cadena, y el viento os trae una voz que pide ayuda.
- Desde `cofre-der`: Allá en la proa, bajo el hueso largo, se agita un bulto atado que antes tapaba la cadena, y el viento os trae una voz que pide ayuda.
#### `atado.voz` — Atado a la proa (PNJ: el-encapuchado)
> Os acercáis a la punta de la proa. Bajo el hueso largo, donde antes lo tapaba la cadena, un hombre encapuchado cuelga atado de pies y manos, con el vacío a su espalda. La nave baja hacia los pinos y las ramas pronto le pasarán rozando. «Soltadme», pide con mucha calma. «El amo me colgó antes de zarpar por quedarme con parte de su paga. Aún guardo algo, y lo reparto con quien me ayude».

**Para el máster:** Puede ser recompensa o engaño: tiene una mano casi libre y una daga. Él escondió el hatillo del tubo de popa.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Cortamos sus ataduras antes de que lleguen los pinos | `traicion` | siempre |  |
| Le miramos bien antes de tocar un nudo y sacamos 11 o más | `mano` | siempre | Tira un d20 quien le mira. |
| Le miramos bien antes de tocar un nudo y sacamos 10 o menos | `engano` | siempre | Tira un d20 quien le mira. |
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
| Cortamos sus ataduras | `traicion` | siempre |  |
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
| Le registramos nosotros y sacamos 14 o más | `registro` | siempre | Ganan 3 monedas. |
| Le registramos nosotros y sacamos 13 o menos | `corte` | siempre | Quien registra pierde 2 de vida. |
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

