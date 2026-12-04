# Evaluación: El Aliento Helado · capítulo 2 «La llama azul»

## Veredicto
Se puede llevar a la mesa: no he encontrado nada que pare la partida ni contradiga la historia de forma grave.
Antes conviene arreglar seis puntos que harán preguntar «¿qué?».
Lo peor: la ofrenda de sangre no tiene coste fijado, dos opciones de los eventos no casan con lo que el grupo sabe o está haciendo, y las letras del almacén pequeño salen desplazadas en las capturas de entrada.
El resto es pulido de texto y de mapa.

## Zonas con huecos
| # | Gravedad | Dónde (escena · turnos) | Qué no se entiende | Arreglo propuesto |
|---|---|---|---|---|
| 1 | Confuso | Ofrenda de sangre · T018, T027, T033 | Cuánta vida cuesta y si puede matar | Fijar 2 de vida por héroe, sin bajar de 1 |
| 2 | Confuso | Almacén pequeño · T043, T061 | Letras sobre el muro, el barril y el banco | B/C/D a 40/47, 40/55 y 47/58 |
| 3 | Confuso | Evento del trabalenguas | Se puede citar a un capitán desconocido | Condicionar a «El cofre del capitán» |
| 4 | Confuso | Evento del duelo · bodega y roca antes del muelle | Duelo a gritos en pleno sigilo | Mostrarlo solo tras el muelle |
| 5 | Confuso | El hueso no duerme · T122 | La contraseña funciona y salta el combate sin explicación | Narrar que los héroes atacan por la espalda |
| 6 | Confuso | La llama · T016, T017, T019 | Aparece «el trozo de hielo» sin haberlo presentado | Presentarlo en T016 |
| 7 | Menor | Plataforma · T012, T074 | La marca de la lona cae junto al hogar | C a 27/76 |
| 8 | Menor | Lo alto del faro · T019, T028 | Dos marcas lejos de su sitio | B a 9/39, C a 3/46 |
| 9 | Menor | Rastro · T012, T015, T016, T019, T020 | Cruza roca, muros y agua | Añadir puntos intermedios |
| 10 | Menor | Emboscada en la escalera · T039, T040 | El combate usa el texto de la sala de arriba | Variante de texto |
| 11 | Menor | Escalera de la torre · T044, T046, T048 | «Abrimos los barriles» estando ya en la escalera | Anteponer «Volvemos al cuartito» |
| 12 | Menor | La popa repetida · T115 | Muestra la escotilla como si no la conocieran | Variante de narración |
| 13 | Menor | Bodega · T004–T009 y T107, T110 | «Su bodega» no se había mencionado | Presentar la escotilla |
| 14 | Menor | Notas de la bodega · T079, T103, T104, T111, T121 | «Grom» y «la cocina» aún desconocidos | Reescribir la nota |
| 15 | Menor | Nombres del enemigo · T004, T012, T017 | «La Hermandad» y «el Hechicero» se dan por conocidos | Enlazarlos con el hueso y la máscara |
| 16 | Menor | Medio amuleto · T011, T076, T078 | Frase enrevesada | Texto nuevo |
| 17 | Menor | La guarida · T073 | Bolsa «rasgada, todavía cerrada»; «Junto a él» | Texto nuevo |
| 18 | Menor | Tormund · T019, T028 | Demasiados datos de golpe; frase ambigua | Partir y aclarar |
| 19 | Menor | Estado «emboscar al calvo» · T014–T031 y posteriores | Sigue a la vista con el calvo muerto | Retirarlo al ganar ese combate |
| 20 | Menor | Evento del duelo · desde «El puente de palos» | «Vamos en la barca» estando en el mástil | «Volvemos a la barca y…» |
| 21 | Menor | «El cofre del capitán» | El arranque no encaja tras el remojón | Frase neutra |
| 22 | Menor | «El saco que tiembla» | «¿No? Demostradlo» no se entiende | Reescribir |

## Detalle

### 1. La ofrenda de sangre no tiene precio
- Dónde: T018, T027, T033 — «Las runas de la llama», «Sangre sobre el hielo»
- Cita: «el máster decide cuánta vida pierde cada héroe que pone la mano sobre las runas»
- Evidencia: es el resultado de fallar el enigma. No hay cifra, tirada, mínimo ni se dice cuántos deben poner la mano.
- Por qué una persona no lo entendería: el máster tiene que inventar el castigo, y la mesa preguntará si puede morir alguien o si basta con un voluntario.
- Arreglo: «Cada héroe que pone la mano pierde 2 de vida (nadie baja de 1). Basta con que la ponga uno; quien no quiera, no paga.»

### 2. Letras desplazadas en el almacén pequeño
- Dónde: T043, T061 — «El cuarto de los trastos»
- Cita: «Abrimos los dos barriles…», «Levantamos la alfombra parda…», «Movemos la piedra grande de la esquina de abajo a la derecha…»
- Evidencia: en `t043.png`, B (barriles) sale en 40/40, sobre el muro norte; C (alfombra) en 40/48, por encima de la alfombra; D (piedra) en 47/51, sobre el banco y medio tapada por «Estáis aquí». En `t061.png` pasa lo mismo con C, D y E. `zona-mc` sitúa la alfombra hacia 40/55 y la piedra hacia 48/59; `t056.png` muestra marcas en 40/47 y 47/58.
- Por qué una persona no lo entendería: la letra de la piedra señala el banco y la de la alfombra queda en la zona de los barriles.
- Arreglo: barriles 40/47, alfombra 40/55, piedra 47/58; «Estáis aquí» junto a la entrada del cuarto (44/60) para que no tape nada.

### 3. El cocinero acepta un capitán que quizá nadie conoce
- Dónde: evento «El trabalenguas del cocinero» — «El saco que tiembla»
- Cita: «Le decimos que su capitán, el de la roca del norte, nos ha dado su cofre»
- Evidencia: la opción no tiene condición y el evento sale en las escenas de la cocina y el cuartito, a las que se llega sin haber visitado la roca del norte. La respuesta la da por buena: «Si el capitán os ha dado su cofre, sois de casa».
- Por qué una persona no lo entendería: «¿Qué capitán? ¿Qué cofre?». Además, regala las 2 monedas sin hacer el trabalenguas a quien no se lo ha ganado.
- Arreglo: mostrar la opción solo si se ha visto «El cofre del capitán».

### 4. Duelo a gritos en mitad del sigilo
- Dónde: evento «El duelo del capitán», ofrecido en «La bodega del aceite» y «La punta de la roca» también antes del muelle (T111, T113, T116, T117)
- Cita: «Tenéis la contraseña y el gato no sabe que estáis aquí» (T111) frente a «un vozarrón insulta a las olas… y reta a cualquiera a contestarle»
- Evidencia: camino T001 → T108 → T111, o T001 → T117. El gato y la calavera siguen vivos y vigilando; el evento propone un duelo a voces y, después, puede llevar a buscar una botella «entre las dos mitades del barco», junto a la proa, sin que nadie reaccione.
- Por qué una persona no lo entendería: contradice el farol tapado y el «bajamos sin ruido».
- Arreglo: mostrar el evento solo después del combate del muelle.

### 5. La contraseña funciona y aun así hay combate sin transición
- Dónde: T122 — «El hueso no duerme»
- Cita: «"¿Y el gato? Bah, pasad, que se enfría el guiso." Os da la espalda… Ninguno de los dos tiene el arma en la mano.» → «¡Al combate!»
- Evidencia: la opción elegida solo era dar los golpes y decir la contraseña. La narración acaba con los hermanos tranquilos; «Atacan primero» está solo en la nota del máster.
- Por qué una persona no lo entendería: «¿Quién ha atacado? Si nos han dejado pasar».
- Arreglo: añadir al final: «Es vuestro momento: desenvaináis a su espalda y caéis sobre ellos antes de que lleguen a la mesa.»

### 6. «El trozo de hielo» que nadie ha visto
- Dónde: camino T015-A → T016 → T017 → (T018, T019 o T032)
- Cita: «Golpeamos con las armas el hielo que arde en el centro» (T017); «el trozo de hielo cae de la rueda» (T019)
- Evidencia: T016 solo describe «una gran rueda de hierro donde arde una llama azul». El hielo se presenta en T034, que este camino no pisa, y los capítulos anteriores no lo mencionan.
- Por qué una persona no lo entendería: oye hablar de un hielo que no sabía que estaba allí.
- Arreglo (T016): «…una gran rueda de hierro donde una llama azul arde alrededor de un trozo de hielo que palpita.»

### 7. La marca de la lona, lejos de la lona
- Dónde: T012, T074 — «La plataforma de los toneles»
- Cita: «Nos escondemos bajo la lona azul…»
- Evidencia: `t012.png` pone A, B y C en fila en y 66 (x 24, 28, 32); C cae en el muro junto al hogar. En `zona-so` la lona azul está en 27/76.
- Por qué una persona no lo entendería: C parece una tercera forma de entrar en la cocina.
- Arreglo: C a 27/76; A y B junto a la puerta (30/70 y 30/74).

### 8. Marcas de la rueda y del muro
- Dónde: T019, T028 — «La llama se apaga»
- Cita: «Examinamos el hierro al pie de la gran rueda» / «Nos asomamos por encima del muro del faro»
- Evidencia: `t019.png`: B en 4/42, sobre una cama (`zona-mo`), y C en 8/42, dentro de la sala y lejos del muro.
- Por qué una persona no lo entendería: ninguna señala claramente lo que dice.
- Arreglo: B a 9/39 y C a 3/46, como en las pantallas siguientes (T021, T025).

### 9. El rastro atraviesa el terreno
- Dónde: T012, T015, T016, T019, T020
- Cita: «Subís la escalera de madera, cruzáis el rellano…» (T012)
- Evidencia: tramos rectos de 6/88 a 22/72 (se salta la escalera recta y el rellano), de 29/71 a 19/55 (sobre la roca), por dentro de la torre y, en T020, en diagonal desde lo alto hasta la barca, aunque se narra el camino de vuelta entero.
- Por qué una persona no lo entendería: parece que se pueda atravesar roca y agua.
- Arreglo: puntos intermedios en la escalera recta (4/82, 4/70), el rellano y la escalera de piedra; en T020, repetir el rastro de ida.

### 10. Emboscada en la escalera con texto de la sala
- Dónde: T039, T040 — «A por aceite», «La guardiana de la llama»
- Cita: «Detrás, Tormund tira de sus cadenas»
- Evidencia: se pelea en las últimas escaleras (T039; el Despliegue lo confirma), pero se reutiliza el texto del combate de arriba.
- Por qué una persona no lo entendería: «¿detrás de quién, si estamos en la escalera?».
- Arreglo: variante: «Desde arriba, Tormund tira de sus cadenas…», y tras el combate «Subís los últimos peldaños; la llave abre los grilletes…».

### 11. Registrar el cuartito desde la escalera
- Dónde: T044, T046, T048 — «Las escaleras de la torre»
- Cita: «Abrimos los dos barriles de los rincones del cuartito»
- Evidencia: el grupo está en el primer tramo de la torre y la opción no dice que vuelva.
- Por qué una persona no lo entendería: parece que se actúa a distancia.
- Arreglo: «Antes de subir, volvemos al cuartito y abrimos los barriles» (igual con alfombra y piedra).

### 12. La popa se presenta como nueva
- Dónde: T115 (camino T111 → T113 → T115)
- Cita: «una escotilla abierta deja ver una escalera que baja a la bodega»
- Evidencia: la bodega ya está registrada; solo queda atacar.
- Por qué una persona no lo entendería: pedirá bajar y no hay opción.
- Arreglo: variante: «La escotilla sigue abierta, pero en la bodega ya no queda nada. En la proa, el gato…».

### 13. «Su bodega», sin haberla visto
- Dónde: T004, T005, T006, T007, T008, T009, T107, T110 (caminos que no pasan por la popa)
- Cita: «bajamos a su bodega»
- Evidencia: ni T001, T002 ni T004 mencionan bodega o escotilla.
- Por qué una persona no lo entendería: no sabe por qué la mitad del timón tiene una bodega que merezca el viaje.
- Arreglo (tras el combate en T004): «En la mitad del timón se ve una escotilla abierta: por allí debe de estar la bodega.»

### 14. La nota de la bodega adelanta nombres y lugares
- Dónde: T079, T103, T104, T111, T121 — «La bodega del aceite»
- Cita: «tres golpes en la puerta de la cocina… Si no, Grom abre a mazazos»
- Evidencia: en T111 o T104 el grupo no ha oído «Grom» ni sabe que haya una casa con cocina.
- Por qué una persona no lo entendería: «¿Quién es Grom? ¿Qué cocina?».
- Arreglo: «Al subir la carga a la casa del faro, tres golpes en la puerta de la cocina y decid: el hueso no duerme. Si no, Grom, el calvo, abre a mazazos.»

### 15. «La Hermandad» y «el Hechicero» sin presentar
- Dónde: T004, T012, T017
- Cita: «Este es el muelle de la Hermandad» (T004); «fingimos de la Hermandad» (T012); «El Hechicero la dejó aquí» (T017)
- Evidencia: el prólogo habla de una figura con máscara de calavera, y lo ya jugado de «los de hueso», «encapuchados» y «un señor con cara de calavera». Ni uno ni otro usan «Hermandad» ni «Hechicero», y T019 presenta después como novedad que el de la máscara es un hechicero.
- Por qué una persona no lo entendería: puede deducirlo, pero oye dos nombres como si ya los conociera.
- Arreglo: T004: «el muelle de la Hermandad, los del hueso»; T017: «El señor de la calavera la dejó aquí…».

### 16. El medio amuleto
- Dónde: T011 tras combate (repetido en T076, T078)
- Cita: «su dueño lo perdió antes de llegar, y la bestia no le olió nada que respetar»
- Evidencia: hay que deducir que el dueño murió por pasar sin el amuleto.
- Por qué una persona no lo entendería: de oído no se sigue.
- Arreglo: «…medio amuleto de hueso con el cordón roto. Su dueño lo perdió por el camino y, sin él, la bestia no lo dejó pasar.»

### 17. La bolsa de la guarida
- Dónde: T073 — «La guarida»
- Cita: «una bolsa de tela encerada rasgada, todavía cerrada» / «Junto a él, el amuleto partido»
- Evidencia: «rasgada» y «cerrada» chocan, y «él» no tiene a qué referirse.
- Por qué una persona no lo entendería: la frase se tropieza al leerla.
- Arreglo: «…una bolsa de tela encerada, rasgada por fuera pero aún atada: pan duro… Al lado está la otra pieza, el medio amuleto, con un nombre grabado a cuchillo: "Hermano Ulf".»

### 18. La explicación de Tormund
- Dónde: T019, T028 — «La llama se apaga»
- Cita: «tendrá que llevársela atada a su nave de hueso, que carga al este de ese valle»
- Evidencia: un solo párrafo encadena hechicero, dragona, aliento, báculo, oficio de Tormund, nave, cristal y regla de las runas. «Que carga al este» puede oírse como que ataca hacia el este.
- Por qué una persona no lo entendería: de una sola escucha se pierden datos que sirven después.
- Arreglo: partirlo en dos intervenciones y decir «su nave de hueso, que están cargando al este de ese valle».

### 19. Estado caducado
- Dónde: T014–T031 y demás pantallas posteriores al combate de la cocina
- Cita: «Saben quién hay en la casa del faro: pueden emboscar al calvo cuando salga a por aceite»
- Evidencia: el calvo ya ha muerto.
- Por qué una persona no lo entendería: sugiere que queda otro calvo o que aún se puede emboscar.
- Arreglo: retirar el estado al ganar ese combate.

### 20. En barca desde el mástil
- Dónde: evento del duelo, desde «El puente de palos»
- Cita: «Vamos en la barca hasta la roca grande del norte a ver quién grita»
- Evidencia: en esa escena el grupo está sobre los palos; las demás opciones sí dicen «Volvemos atrás hasta la barca».
- Por qué una persona no lo entendería: parece que la barca esté allí.
- Arreglo: en esa escena, «Volvemos a la barca y vamos hasta la roca grande del norte…».

### 21. El capitán tras el remojón
- Dónde: «Remojón de cortesía» → «El cofre del capitán»
- Cita: «El capitán mastica el silencio un buen rato»
- Evidencia: encaja si le han dejado mudo, no si acaba de ganar y le han dado comida.
- Por qué una persona no lo entendería: el capitán no estaba callado.
- Arreglo: «El capitán se rasca la barba un buen rato y suelta una carcajada…».

### 22. El desafío del cocinero
- Dónde: «El saco que tiembla»
- Cita: «¡Sois de los del hueso! ¿No? Demostradlo.»
- Evidencia: no se sabe si hay que demostrar que son o que no son de la Hermandad.
- Por qué una persona no lo entendería: la lógica solo se aclara en la frase siguiente.
- Arreglo: «¿Sois de los del hueso? ¡Demostrad que no!».

## Dudas
- T015: subir corriendo solo da desventaja (la Parca ataca primero) frente a subir en silencio. Si no se gana nada a cambio, nadie con motivos la elegirá.
- En las capturas se ven iconos de pico sobre la trampa del norte y la alfombra. Si los jugadores ven esa capa, la trampa «escondida» queda anunciada.
- `despues.md`: «Tormund se queda reponiéndose, con el trozo de hielo del faro envuelto en su manta» puede entenderse como que el hielo se queda con él. Propuesta: «Al alba, con el trozo de hielo envuelto en una manta, salís de la taberna, donde Tormund se queda reponiéndose.»

## Lo que funciona bien
- El arranque enlaza bien con el final del capítulo 1: Tormund, la barca, el farol rojo, el amuleto y la llama azul.
- Las opciones que dependen de lo averiguado (contraseña, lona, esperar a la Parca) premian explorar.
- El acertijo de las tres bolsas tiene solución única y correcta (la parda); el del eco es claro.
- El enigma de las runas se entiende, está ligado a la historia y «superado» y «fallado» encajan.
- La variante de la roca alargada sin el bulto (T118) respeta lo ya hecho.
- Las opciones describen dónde está cada sitio con referencias fáciles de seguir en el mapa.

## Cobertura
Leídos `antes-1.md`, `antes-2.md` (en una segunda pasada), los bloques 1–7, los eventos, las condiciones y `despues.md`; no se han jugado combates ni resuelto el enigma, las pantallas de eventos no tienen capturas, y en el mapa solo he vuelto a comprobar los recortes y capturas de los hallazgos 2, 7 y 8.
