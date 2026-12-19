<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-2.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo II: La llama azul

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-2.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/faro.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=2`

**Objetivo:** Llegar en la barca de Tormund al cabo del faro, tomar el muelle de la Hermandad en el barco partido, subir el acantilado hasta la casa del faro, rescatar a Tormund de la Parca y apagar la llama azul que guía a la dragona hasta la costa.

**Cómo es el mapa:** Cabo del faro visto desde arriba. Al este, el mar azul con rocas y un barco grande partido en dos: la popa al norte (timón y escotilla con escalera a la bodega) y la proa al sur, acabada en punta; entre las dos mitades flotan tablas rotas. Al sur, junto a la entrada, la roca grande y redondeada: parece no tener nada y desde ella no se sube. La barca no puede acercarse al acantilado, así que el único camino es: el mástil caído que sale de la proa hacia el noroeste, su cruce con el palo largo que viene de la popa, la roca alargada en mitad del canal, el borde del acantilado (muescas), la cornisa de musgo pegada a la pared este de la casa (ciega: solo se oye lo de dentro) hacia el sur, la esquina sureste y el camino de piedra clara hacia el oeste hasta la escalera de madera recta del suroeste. Al norte de la cornisa, entre las peñas, un paso de tierra clara que no lleva a ninguna parte. La escalera de madera sube a un rellano de tablas; unos peldaños bajan a la estancia de tablas (barriles, cajas, sacos y lona azul), con la puerta de la cocina al este. Cocina: hogar redondo de piedra en la esquina noroeste y mesa redonda; al norte, por un hueco, un almacén pequeño (dos barriles, un tablón, un banco, una alfombra parda y una piedra grande). Desde el rellano, la escalera de piedra sube abrazada a la torre redonda y reaparece arriba a la izquierda (las últimas escaleras), que desembocan en lo alto del faro: sala redonda con muro de piedra, suelo de ladrillo, cuatro camas, cajas y barriles, y en el centro la gran rueda de hierro con la llama azul. Además hay otra roca grande al norte, pegada a la popa, donde un corsario sentado sobre su cofre reta a gritos a quien pase, y al este de la torre una tarima de madera con un torno del que cuelga encadenado un baúl de farero. Por el camino del sur huye un zorro con tres bolsas, y en el rincón de abajo de la cocina hay un cocinero metido en un saco. Estos sitios solo cuentan en eventos opcionales.

**Escena inicial:** `llegada` · **Escenas:** 50 · **Combates:** 4 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|
| `visto-proa` | `proa-engano`, `pecio-combate` | — |
| `sabe-casa` | `gato-charla`, `muro-casa` | Saben quién vive en la casa del faro y qué hacen allí |
| `bodega` | `bodega`, `bodega-tras` | — |
| `contrasena` | `bodega`, `bodega-tras` | Tienen la contraseña de la cocina: «El hueso no duerme» |
| `muelle` | `pecio-combate` | — |
| `sabe-parca` | `muro-casa`, `buscar-barriles` | Saben que la Parca baja a por aceite cuando la llama flojea |
| `llama` | `llama-apagada`, `llama-sangre` | La llama azul está apagada |

## Personajes

- **Tormund** (víctima): Viejo pescador de la costa norte; de joven cuidó este faro. El Hechicero Demoníaco se lo llevó de la cala por un portal y lo tiene encadenado a la gran rueda de la llama para que la haga girar. *Cómo interpretarlo:* Voz ronca y tiritona; agarra a los héroes del brazo y habla atropellado. En cuanto entra en calor le vuelve el humor de viejo marino. *Qué sabe:* El de la máscara de calavera es un Hechicero Demoníaco, amo de la Hermandad del Hueso: encadenó a la dragona Velgrima con hielo azul y usa la luz del faro para traerla cada noche a la costa y robarle el aliento, que guarda en su báculo. En el valle de las estribaciones hay un cristal del mismo hielo que esa cadena: por él el Hechicero manda sus órdenes a la Hermandad, escritas en runas numeradas (donde un número se repite en una hilera, una runa miente). Al este del valle carga su nave de hueso, que no es otra cosa que la propia dragona con una cubierta de tablas encima.
- **El enano** (enemigo): Enano Corrompido, cargador de la Hermandad del Hueso en el barco partido: descargaba el aceite que traía el trovador y lo subía por el mástil hasta el acantilado. *Cómo interpretarlo:* Gruñón y charlatán; toma el farol rojo de la barca por el del trovador y suelta la lengua con quien crea de los suyos. *Qué sabe:* Cómo funciona el faro: los dos hermanos de la cocina suben el aceite a la torre, la de la guadaña obliga al viejo pescador a alimentar la llama, y una bestia guarda la escalera.
- **El guerrero** (enemigo): Humano Corrompido de armadura negra y hacha de doble filo, vigía del muelle de la Hermandad: custodia los toneles y espera al trovador junto al enano. *Cómo interpretarlo:* No habla: gira el hacha y resopla bajo el yelmo. *Qué sabe:* Nada que cuente.
- **Las lamias** (enemigo): Dos Lamias Doradas, guardianas de la Parca al pie de la escalera de madera. *Cómo interpretarlo:* No hablan: sisean y huelen el aire con la lengua. Dejan pasar a quien huela a hueso (los amuletos de la Hermandad). *Qué sabe:* Nada que cuente.
- **Grom** (enemigo): Paquidermo Acorazado, hermano de la Hermandad del Hueso: sube el aceite a la torre y guarda la puerta de la cocina. *Cómo interpretarlo:* Grave, lento y glotón; desconfiado, pero se fía de quien dice la contraseña. *Qué sabe:* La contraseña de la cocina («El hueso no duerme») y que la de la guadaña quiere aceite porque la llama flojea.
- **El ilítido vigilante** (enemigo): Devorador de Mentes, el que manda en la casa del faro. No es de la Hermandad: «los de abajo» lo enviaron a vigilar al Hechicero y a que la llama arda. Lleva la llave de los grilletes de Tormund; tiene la piel violeta y la cabeza de pulpo. *Cómo interpretarlo:* Habla poco, con una voz que suena dentro de la cabeza. *Qué sabe:* Que el señor de la calavera quiere vivo al viejo mientras la llama arda, y que hay que dar cuenta a «los de abajo».
- **La Parca** (enemigo): Guardiana de la llama azul que el Hechicero dejó en el faro. *Cómo interpretarlo:* Voz seca y hueca, lenta y solemne; no se aparta de la llama si no la obligan. *Qué sabe:* Que su señor necesita la luz para traer a la dragona hasta la costa.
- **El Hechicero Demoníaco** (villano): Brujo de túnica larga y máscara de calavera con pequeños cuernos, que encadenó a la dragona Velgrima y manda la Hermandad del Hueso. *Cómo interpretarlo:* No se le ve: al apagarse la llama solo se oye su carcajada seca y hueca, que se corta a la mitad: teme a quien lo vigila. *Qué sabe:* Desde que se apaga el faro, sabe quiénes son los héroes.
- **Velgrima** (víctima): Vieja dragona de hueso y alas grises de los glaciares, encadenada con hielo azul a la voluntad del Hechicero. La Hermandad quiere montarle una cubierta sobre el lomo y usarla como nave. *Cómo interpretarlo:* Solo se oye su rugido lejano cuando se apaga la llama (y se la ve a lo lejos desde lo alto del faro). *Qué sabe:* El grabado de la rueda muestra a una figura con máscara de calavera que la sujeta con una cadena al cuello.
- **Barbanegra** (PNJ): Corsario dueño del barco partido. La Hermandad lo echó a la roca grande del norte para cargar el aceite en su barco; no se mueve de allí sin su venganza. *Cómo interpretarlo:* Vozarrón, teatral, orgulloso de su lengua. Respeta a quien le contesta con gracia. *Qué sabe:* Hace unas noches vio un círculo negro en lo alto del faro, y desde entonces oye toser a un viejo.
- **Rufo** (PNJ): Zorro contrabandista que subió a vender queso a la casa y, aprovechando el jaleo, huye con tres bolsas del ilítido vigilante. *Cómo interpretarlo:* Susurra deprisa, mira por encima del hombro y regatea hasta corriendo. *Qué sabe:* El ilítido marca sus bolsas con carteles y pone trampas en las falsas.
- **Ramiro** (PNJ): Cocinero del barco partido, traído a guisar para los hermanos. Al empezar la pelea se metió en un saco de harina y no se fía de nadie. *Cómo interpretarlo:* Muy deprisa, con el cucharón en alto. Adora los trabalenguas. *Qué sabe:* Grom escondía sus ahorros en el saco de la harina.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada["El cabo del faro"]
  roca["La punta de la roca"]
  proa_engano["¡Llegas tarde, músico!"]
  gato_charla["Lengua suelta"]
  pecio_asalto["Al abordaje"]
  popa["La popa del timón"]
  bodega["La bodega del aceite"]
  pecio_espalda["Por la espalda"]
  pecio_combate(["⚔ El muelle de la Hermandad"])
  bodega_tras["La bodega del aceite"]
  mastil["El puente de palos"]
  roca_media["La roca alargada"]
  fardo["El bulto flotante"]
  cornisa["La cornisa de musgo"]
  cofre_norte["Donde no hay nada"]
  muro_casa["Voces tras la pared"]
  senda_sur["La esquina del sur"]
  engendro_sorpresa["Sin hacer ruido"]
  escalera_cruje["El cuarto peldaño"]
  amuleto_engendro["Huele a hueso"]
  engendro(["⚔ El guardián de la escalera"])
  guarida["La guarida"]
  plataforma["La plataforma de los toneles"]
  cocina_irrumpir["A la fuerza"]
  cocina_contrasena["El hueso no duerme"]
  cocina_amuleto["Sangre en el cordón"]
  cocina_emboscada["Bajo la lona"]
  cruzar_plataforma["El reclamo"]
  cocina_combate(["⚔ Maza y tentáculos"])
  hogar["Guiso de los hermanos"]
  almacen["El cuarto de los trastos"]
  buscar_barriles["Los barriles"]
  buscar_alfombra["Bajo la alfombra"]
  buscar_piedra["La piedra del rincón"]
  torre["Las escaleras de la torre"]
  ultimas_escaleras["Lo alto del faro"]
  parca_carrera["A la carrera"]
  parca_frente["Cara a cara"]
  parca_camas["Entre las camas"]
  parca_espera["A por aceite"]
  parca(["⚔ La guardiana de la llama"])
  llama_golpes["El hielo no se raja"]
  runas{{"🧩 Las runas de la llama"}}
  ofrenda_runas["Sangre sobre el hielo"]
  llama_apagada["La llama se apaga"]
  llama_sangre["La llama se apaga"]
  grabado["La calavera y la cadena"]
  mirador["Tierra adentro"]
  fin((" Un faro a oscuras "))
  roca_media_sin_fardo["La roca alargada"]
  llegada -->|"Remamos con el farol rojo a la vista hac"| proa_engano
  llegada -->|"Tapamos el farol para que no nos vean y "| popa
  llegada -->|"Tapamos el farol y amarramos en la roca "| roca
  roca -->|"Destapamos el farol y remamos hacia la l [salvo muelle]"| proa_engano
  roca -->|"Tapamos el farol para que no nos vean y  [salvo muelle]"| popa
  roca -->|"Vamos a la proa, la mitad de abajo del b [si muelle]"| mastil
  roca -->|"Vamos en la barca a la popa, la mitad de [si muelle; salvo bodega]"| bodega_tras
  roca -->|"Vamos en la barca a la roca pelada del s [si muelle; salvo roca]"| roca
  proa_engano -->|"Nos hacemos pasar por el trovador para s"| gato_charla
  proa_engano -->|"Saltamos de la barca a la cubierta y ata"| pecio_asalto
  gato_charla -.-> pecio_combate
  pecio_asalto -.-> pecio_combate
  popa -->|"Saltamos por las tablas que flotan hasta"| pecio_espalda
  popa -->|"Bajamos sin ruido por la escotilla que h [salvo bodega]"| bodega
  popa -->|"Volvemos a la barca y remamos hacia el s [salvo roca]"| roca
  bodega -->|"Subimos a cubierta y saltamos por las ta"| pecio_espalda
  bodega -->|"Subimos, volvemos a la barca y remamos h [salvo roca]"| roca
  pecio_espalda -.-> pecio_combate
  pecio_combate -->|"Vamos a la proa, la mitad de abajo del b"| mastil
  pecio_combate -->|"Vamos en la barca a la popa, la mitad de [salvo bodega]"| bodega_tras
  pecio_combate -->|"Vamos en la barca a la roca pelada del s [salvo roca]"| roca
  bodega_tras -->|"Vamos a la proa, la mitad de abajo del b"| mastil
  bodega_tras -->|"Vamos en la barca a la popa, la mitad de [salvo bodega]"| bodega_tras
  bodega_tras -->|"Vamos en la barca a la roca pelada del s [salvo roca]"| roca
  mastil -->|"Pasamos al palo largo y fino y bajamos p [salvo fardo]"| roca_media
  mastil -->|"Pasamos al palo largo y fino y bajamos p [si fardo]"| roca_media_sin_fardo
  mastil -->|"Volvemos atrás hasta la barca, vamos a l [salvo bodega]"| bodega_tras
  mastil -->|"Volvemos atrás hasta la barca y vamos a  [salvo roca]"| roca
  roca_media -->|"Saltamos a la izquierda, a la pared del "| cornisa
  roca_media -->|"Intentamos pescar el bulto que flota ent [salvo fardo]"| fardo
  roca_media -->|"Volvemos atrás hasta la barca, vamos a l [salvo bodega]"| bodega_tras
  roca_media -->|"Volvemos atrás hasta la barca y vamos a  [salvo roca]"| roca
  fardo -->|"Saltamos a la izquierda, a la pared del "| cornisa
  fardo -->|"Volvemos atrás hasta la barca, vamos a l [salvo bodega]"| bodega_tras
  fardo -->|"Volvemos atrás hasta la barca y vamos a  [salvo roca]"| roca
  cornisa -->|"Bajamos por la cornisa hasta la mitad de [salvo muro-casa]"| muro_casa
  cornisa -->|"Seguimos por la cornisa hacia el sur, si"| senda_sur
  cornisa -->|"Vamos hacia el norte, dejando atrás la c [salvo cofre-norte]"| cofre_norte
  cornisa -->|"Volvemos atrás hasta la barca, vamos a l [salvo bodega]"| bodega_tras
  cornisa -->|"Volvemos atrás hasta la barca y vamos a  [salvo roca]"| roca
  cofre_norte -->|"Volvemos al sur, junto a la casa, y pega [salvo muro-casa]"| muro_casa
  cofre_norte -->|"Volvemos al sur y pasamos de largo la ca"| senda_sur
  cofre_norte -->|"Volvemos atrás hasta la barca, vamos a l [salvo bodega]"| bodega_tras
  cofre_norte -->|"Volvemos atrás hasta la barca y vamos a  [salvo roca]"| roca
  muro_casa -->|"Seguimos la cornisa hacia abajo, hasta l"| senda_sur
  muro_casa -->|"Vamos hacia el norte, dejando atrás la c [salvo cofre-norte]"| cofre_norte
  muro_casa -->|"Volvemos atrás hasta la barca, vamos a l [salvo bodega]"| bodega_tras
  muro_casa -->|"Volvemos atrás hasta la barca y vamos a  [salvo roca]"| roca
  senda_sur -->|"Nos acercamos de puntillas y atacamos a "| engendro_sorpresa
  senda_sur -->|"Subimos en fila por los peldaños podrido"| escalera_cruje
  senda_sur -->|"Como olfatea nuestro amuleto, uno se ade"| amuleto_engendro
  senda_sur -->|"Volvemos atrás hasta la barca, vamos a l [salvo bodega]"| bodega_tras
  senda_sur -->|"Volvemos atrás hasta la barca y vamos a  [salvo roca]"| roca
  engendro_sorpresa -.-> engendro
  escalera_cruje -.-> engendro
  amuleto_engendro -.-> engendro
  engendro -->|"Subimos la escalera recta de madera, ya "| plataforma
  engendro -->|"Registramos la grieta bajo la escalera d [salvo guarida]"| guarida
  guarida -->|"Subimos la escalera recta de madera, ya "| plataforma
  plataforma -->|"Abrimos de golpe la puerta de la cocina,"| cocina_irrumpir
  plataforma -->|"Damos tres golpes en la puerta de la coc [si contrasena]"| cocina_contrasena
  plataforma -->|"Llamamos a la puerta y nos hacemos pasar [salvo contrasena]"| cocina_amuleto
  plataforma -->|"Como sabemos que Grom saldrá a por aceit [si sabe-casa]"| cocina_emboscada
  plataforma -->|"Volvemos a los peldaños de tablas y los "| cruzar_plataforma
  cocina_irrumpir -.-> cocina_combate
  cocina_contrasena -.-> cocina_combate
  cocina_amuleto -.-> cocina_combate
  cocina_emboscada -.-> cocina_combate
  cruzar_plataforma -.-> cocina_combate
  cocina_combate -->|"Subimos por la escalera de piedra que ro"| torre
  cocina_combate -->|"Pasamos al cuartito del fondo de la coci [salvo almacen]"| almacen
  cocina_combate -->|"Nos sentamos a comer del guiso que humea [salvo hogar]"| hogar
  cocina_combate -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-barriles]"| buscar_barriles
  cocina_combate -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-alfombra]"| buscar_alfombra
  cocina_combate -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-piedra]"| buscar_piedra
  hogar -->|"Subimos por la escalera de piedra que ro"| torre
  hogar -->|"Pasamos al cuartito del fondo de la coci [salvo almacen]"| almacen
  hogar -->|"Nos sentamos a comer del guiso que humea [salvo hogar]"| hogar
  hogar -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-barriles]"| buscar_barriles
  hogar -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-alfombra]"| buscar_alfombra
  hogar -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-piedra]"| buscar_piedra
  almacen -->|"Abrimos los dos barriles de los rincones [salvo buscar-barriles]"| buscar_barriles
  almacen -->|"Levantamos la alfombra parda arrugada en [salvo buscar-alfombra]"| buscar_alfombra
  almacen -->|"Movemos la piedra grande de la esquina d [salvo buscar-piedra]"| buscar_piedra
  almacen -->|"Subimos por la escalera de piedra que ro"| torre
  almacen -->|"Salimos a la cocina y nos sentamos a com [salvo hogar]"| hogar
  buscar_barriles -->|"Abrimos los dos barriles de los rincones [salvo buscar-barriles]"| buscar_barriles
  buscar_barriles -->|"Levantamos la alfombra parda arrugada en [salvo buscar-alfombra]"| buscar_alfombra
  buscar_barriles -->|"Movemos la piedra grande de la esquina d [salvo buscar-piedra]"| buscar_piedra
  buscar_barriles -->|"Subimos por la escalera de piedra que ro"| torre
  buscar_barriles -->|"Salimos a la cocina y nos sentamos a com [salvo hogar]"| hogar
  buscar_alfombra -->|"Abrimos los dos barriles de los rincones [salvo buscar-barriles]"| buscar_barriles
  buscar_alfombra -->|"Levantamos la alfombra parda arrugada en [salvo buscar-alfombra]"| buscar_alfombra
  buscar_alfombra -->|"Movemos la piedra grande de la esquina d [salvo buscar-piedra]"| buscar_piedra
  buscar_alfombra -->|"Subimos por la escalera de piedra que ro"| torre
  buscar_alfombra -->|"Salimos a la cocina y nos sentamos a com [salvo hogar]"| hogar
  buscar_piedra -->|"Abrimos los dos barriles de los rincones [salvo buscar-barriles]"| buscar_barriles
  buscar_piedra -->|"Levantamos la alfombra parda arrugada en [salvo buscar-alfombra]"| buscar_alfombra
  buscar_piedra -->|"Movemos la piedra grande de la esquina d [salvo buscar-piedra]"| buscar_piedra
  buscar_piedra -->|"Subimos por la escalera de piedra que ro"| torre
  buscar_piedra -->|"Salimos a la cocina y nos sentamos a com [salvo hogar]"| hogar
  torre -->|"Subimos corriendo para que el viejo nos "| parca_carrera
  torre -->|"Subimos en silencio y nos asomamos a mir"| ultimas_escaleras
  torre -->|"Antes de subir, volvemos a la cocina a c [salvo hogar]"| hogar
  torre -->|"Antes de subir, pasamos al cuartito del  [salvo almacen]"| almacen
  torre -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-barriles]"| buscar_barriles
  torre -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-alfombra]"| buscar_alfombra
  torre -->|"Volvemos al cuartito del fondo de la coc [si almacen; salvo buscar-piedra]"| buscar_piedra
  ultimas_escaleras -->|"Entramos todos juntos de frente a por la"| parca_frente
  ultimas_escaleras -->|"Reptamos entre las cuatro camas para rod"| parca_camas
  ultimas_escaleras -->|"Nos quedamos escondidos en la sombra de  [si sabe-parca]"| parca_espera
  parca_carrera -.-> parca
  parca_frente -.-> parca
  parca_camas -.-> parca
  parca_espera -.-> parca
  parca -->|"Nos arrodillamos a apagar las runas azul"| runas
  parca -->|"Golpeamos con las armas el hielo que ard [salvo llama-golpes]"| llama_golpes
  llama_golpes -.-> runas
  runas -->|"Sí: las runas están apagadas"| llama_apagada
  runas -->|"No: solo queda una ofrenda de sangre"| ofrenda_runas
  ofrenda_runas -.-> llama_sangre
  llama_apagada -->|"Bajamos del faro con Tormund hasta nuest"| fin
  llama_apagada -->|"Examinamos el hierro al pie de la gran r [salvo grabado]"| grabado
  llama_apagada -->|"Nos asomamos por encima del muro del far [salvo mirador]"| mirador
  llama_sangre -->|"Bajamos del faro con Tormund hasta nuest"| fin
  llama_sangre -->|"Examinamos el hierro al pie de la gran r [salvo grabado]"| grabado
  llama_sangre -->|"Nos asomamos por encima del muro del far [salvo mirador]"| mirador
  grabado -->|"Bajamos del faro con Tormund hasta nuest"| fin
  grabado -->|"Examinamos el hierro al pie de la gran r [salvo grabado]"| grabado
  grabado -->|"Nos asomamos por encima del muro del far [salvo mirador]"| mirador
  mirador -->|"Bajamos del faro con Tormund hasta nuest"| fin
  mirador -->|"Examinamos el hierro al pie de la gran r [salvo grabado]"| grabado
  mirador -->|"Nos asomamos por encima del muro del far [salvo mirador]"| mirador
  roca_media_sin_fardo -->|"Saltamos a la izquierda, a la pared del "| cornisa
  roca_media_sin_fardo -->|"Volvemos atrás hasta la barca, vamos a l [salvo bodega]"| bodega_tras
  roca_media_sin_fardo -->|"Volvemos atrás hasta la barca y vamos a  [salvo roca]"| roca
  class pecio_combate combate
  class engendro combate
  class cocina_combate combate
  class parca combate
  class runas enigma
  class fin fin
  classDef combate fill:#f8d7d7,stroke:#a33
  classDef enigma fill:#e6dcf5,stroke:#63a
  classDef fin fill:#d7f0d7,stroke:#393
```

## Opciones comunes

### `pendientes` — ¿Qué hacéis ahora?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Vamos a la proa, la mitad de abajo del barco, y avanzamos hacia el cabo por su mástil caído, que sale sobre el agua | `mastil` | siempre | El único camino al faro. |
| Vamos en la barca a la popa, la mitad del timón, y bajamos por su escotilla a registrar la bodega | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| Vamos en la barca a la roca pelada del sur, junto a donde entramos, a registrarla | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

### `atras` — ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

### `ante-engendro` — Algo duerme al pie de la escalera. ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Nos acercamos de puntillas y atacamos a la bestia mientras duerme | `engendro-sorpresa` | siempre | Los héroes atacan primero. |
| Subimos en fila por los peldaños podridos, con el más fuerte al final: si despierta, tendrá que pasar por él | `escalera-cruje` | siempre | La lamia despierta y ataca primero, pero en la escalera solo alcanza al último de la fila. |
| Como olfatea nuestro amuleto, uno se adelanta y se lo enseña para ver si nos deja pasar | `amuleto-engendro` | siempre | Deja pasar al que lleva el amuleto, pero no a los demás: el grupo empieza separado. |
| *(las de `atras`)* | — | siempre |  |

### `tras-cocina` — La casa es vuestra. ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Subimos por la escalera de piedra que rodea la torre redonda, hacia la llama azul | `torre` | siempre | Tormund y la Parca están en lo alto. |
| Pasamos al cuartito del fondo de la cocina, hacia el norte, y lo registramos | `almacen` | salvo `almacen` | Búsqueda: comida y monedas. |
| Nos sentamos a comer del guiso que humea en el hogar de la cocina | `hogar` | salvo `hogar` | +1 de vida cada uno. |
| *(las de `buscar-desde-fuera`)* | — | si `almacen` |  |

### `buscar` — ¿Dónde buscáis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Abrimos los dos barriles de los rincones del cuartito | `buscar-barriles` | salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| Levantamos la alfombra parda arrugada en el suelo del cuartito | `buscar-alfombra` | salvo `buscar-alfombra` | +2 monedas. |
| Movemos la piedra grande de la esquina de abajo a la derecha del cuartito | `buscar-piedra` | salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |

### `ante-runas` — La llama sigue ardiendo. ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Nos arrodillamos a apagar las runas azules que rodean la llama | `runas` | siempre | Enigma: si lo resuelven, la llama se apaga sin más daño. |
| Golpeamos con las armas el hielo que arde en el centro, para apagarlo | `llama-golpes` | salvo `llama-golpes` | No sirve de nada: al final tendrán que apagar las runas. |

### `final` — La llama azul se ha apagado. ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Bajamos del faro con Tormund hasta nuestra barca y volvemos a la taberna | `fin` | siempre |  |
| Examinamos el hierro al pie de la gran rueda, donde ardía la llama | `grabado` | salvo `grabado` | Pista del villano. |
| Nos asomamos por encima del muro del faro a mirar hacia las montañas | `mirador` | salvo `mirador` | Ven el brillo del cristal de las estribaciones y una sombra sobre el glaciar. |

### `buscar-desde-fuera` — ¿Dónde buscáis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Volvemos al cuartito del fondo de la cocina y abrimos los dos barriles de sus rincones | `buscar-barriles` | salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| Volvemos al cuartito del fondo de la cocina y levantamos la alfombra parda del suelo | `buscar-alfombra` | salvo `buscar-alfombra` | +2 monedas. |
| Volvemos al cuartito del fondo de la cocina y movemos la piedra grande de la esquina de abajo a la derecha | `buscar-piedra` | salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |

### `en-cuartito` — Estáis en el cuartito. ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| *(las de `buscar`)* | — | siempre |  |
| Subimos por la escalera de piedra que rodea la torre redonda, hacia la llama azul | `torre` | siempre | Tormund y la Parca están en lo alto. |
| Salimos a la cocina y nos sentamos a comer del guiso que humea en el hogar | `hogar` | salvo `hogar` | +1 de vida cada uno. |

## Escenas

### `llegada` — El cabo del faro

*Escena* · Lugar: En la barca de Tormund, frente al cabo · Posición: x 77 %, y 95 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Al alba remáis en la barca de Tormund, con el farol de proa ardiendo rojo entre la niebla helada. El amuleto de hueso del sátiro late en la bolsa. Por fin la niebla se abre: a la izquierda, un acantilado de roca gris y, arriba, la torre del faro, con una llama azul. A la derecha, un barco grande partido en dos. En su mitad más cercana, la proa, flota una luz anaranjada y una silueta otea la niebla; la otra mitad, la del timón, queda arriba, al fondo a la derecha. Esta barca y su farol rojo son los que usaba el trovador: quien espera allí bien puede tomaros por él. A vuestra izquierda asoma una roca grande y pelada, desde la que mirar sin que os vean. Entre ella y el barco, el agua está sembrada de tablas y rocas: la barca no llega a la pared.

**Para el máster:** La barca no puede acercarse al acantilado: el único camino al faro es el puente de palos del barco partido. Las siluetas son un Enano Corrompido y un Humano Corrompido, que esperan al trovador para descargar el aceite; la luz es el farol de hierro del muelle. Si en el capítulo I echaron el aceite al mar, la llama azul late débil y el enano está impaciente.

**Pregunta:** ¿Hacia dónde remáis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Remamos con el farol rojo a la vista hacia la luz naranja de la proa, la mitad de abajo del barco, como hacía el trovador | Remar con el farol rojo a la vista hacia la luz naranja de la proa, la mitad de abajo del barco, como hacía el trovador. | `proa-engano` | siempre | El enano los toma por el trovador hasta que los ve de cerca. |
| 2 | Tapamos el farol para que no nos vean y rodeamos el barco hasta la popa, la mitad de arriba, la del timón | Tapar el farol para que no os vean y rodear el barco hasta la popa, la mitad de arriba, la del timón. | `popa` | siempre | Llegan sin ser vistos. En la popa está la bodega. |
| 3 | Tapamos el farol y amarramos en la roca pelada de la izquierda, junto a nuestra barca, para estudiar el cabo sin que nos vean | Tapar el farol y amarrar en la roca pelada de la izquierda, junto a vuestra barca, para estudiar el cabo sin que os vean. | `roca` | siempre | En la punta de la roca hay un cofre oculto. |

### `roca` — La punta de la roca

*Escena* · Lugar: Roca grande del sur · Posición: x 67 %, y 82 %

Llegan desde: `bodega-tras`, `bodega`, `cofre-norte`, `cornisa`, `fardo`, `llegada`, `mastil`, `muro-casa`, `pecio-combate`, `popa`, `roca-media-sin-fardo`, `roca-media`, `roca`, `senda-sur`

**Narración** (leer en voz alta):
> Arrimáis la barca a la roca grande y saltáis encima. A primera vista no es más que piedra mojada, redonda y pelada, con las olas rompiendo alrededor. Un canal os separa de la pared del cabo, que aquí cae lisa, sin un solo agarre. Pero con cada ola algo metálico golpea en la punta. Os acercáis: allí, en una hendidura que no se ve desde el agua, alguien ha encajado un cofre pequeño, cubierto de sal y sujeto con una cadena oxidada. Cuando tiráis de la cadena, una ola grande barre la punta y trata de arrancaros de la roca.

**Para el máster:** Cofre oculto (nivel 2): abridlo ahora en la pestaña Cofres («Gris mediano»). Quien tira de la cadena tira d20: con 8 o menos, la ola lo estrella contra la piedra y pierde 1 de vida (el cofre se salva). Desde esta roca no se puede subir al faro.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Destapamos el farol y remamos hacia la luz naranja de la proa, la mitad de abajo del barco, como hacía el trovador | Destapar el farol y remar hacia la luz naranja de la proa, la mitad de abajo del barco, como hacía el trovador. | `proa-engano` | salvo `muelle` | El enano los toma por el trovador hasta que los ve de cerca. |
| 2 | Tapamos el farol para que no nos vean y rodeamos el barco hasta la popa, la mitad de arriba, la del timón | Tapar el farol para que no os vean y rodear el barco hasta la popa, la mitad de arriba, la del timón. | `popa` | salvo `muelle` | Llegan sin ser vistos. En la popa está la bodega. |
| 3 ᶜ | Vamos a la proa, la mitad de abajo del barco, y avanzamos hacia el cabo por su mástil caído, que sale sobre el agua | Ir a la proa, la mitad de abajo del barco, y avanzar hacia el cabo por su mástil caído, que sale sobre el agua. | `mastil` | si `muelle` | El único camino al faro. |
| 4 ᶜ | Vamos en la barca a la popa, la mitad del timón, y bajamos por su escotilla a registrar la bodega | Ir en la barca a la popa, la mitad del timón, y bajar por su escotilla a registrar la bodega. | `bodega-tras` | si `muelle`; salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 5 ᶜ | Vamos en la barca a la roca pelada del sur, junto a donde entramos, a registrarla | Ir en la barca a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | si `muelle`; salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `proa-engano` — ¡Llegas tarde, músico!

*Escena* · Lugar: Proa del barco partido · Posición: x 89 %, y 87 % · Pone marcas: `visto-proa`

Llegan desde: `llegada`, `roca`

**Narración** (leer en voz alta):
> Remáis despacio hacia la luz. Al acercaros la distinguís bien: un farol de hierro colgado de la proa, con una llama roja que la niebla no consigue apagar. En la cubierta inclinada os espera un enano de barba gris, con armadura pesada y una maza al hombro, y a su lado un guerrero de armadura negra que hace girar un hacha de doble filo. El enano solo ve vuestro farol rojo entre la bruma. «¡Llegas tarde, músico!», gruñe. «Los hermanos llevan toda la noche esperando el aceite, y la de la guadaña está de un humor de perros.» Todavía no os ha visto la cara.

**Para el máster:** El Enano Corrompido cree que llega el trovador. Ni él ni el guerrero los han reconocido todavía.

**Pregunta:** El enano os toma por el trovador. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Nos hacemos pasar por el trovador para sacarle información al enano | Haceros pasar por el trovador para sacarle información al enano. | `gato-charla` | siempre | Les cuenta cómo funciona el faro hasta que el farol les ilumina la cara. |
| 2 | Saltamos de la barca a la cubierta y atacamos antes de que el enano nos vea la cara | Saltar de la barca a la cubierta y atacar antes de que el enano os vea la cara. | `pecio-asalto` | siempre | Los héroes atacan primero. |

### `gato-charla` — Lengua suelta

*Escena* · Lugar: Proa del barco partido · Posición: x 93 %, y 81 % · Pone marcas: `sabe-casa`

Llegan desde: `proa-engano`

**Narración** (leer en voz alta):
> Uno de vosotros imita la cantinela burlona del sátiro. El enano suelta la lengua mientras amarráis y subís a la cubierta: el aceite sube por las cuerdas del mástil hasta los hermanos de la casa, el de la trompa y el de los tentáculos, que lo llevan a la torre; el de la trompa, en cuanto acaba de comer, sale a por los toneles. Allí arriba, la de la guadaña obliga al viejo pescador a dar de comer a la llama azul, porque solo él sabe hacer girar la rueda de la llama. Y a las bestias de la escalera, dice, mejor no darles la espalda. Entonces el guerrero de la armadura negra se acerca a miraros de cerca y el farol os ilumina la cara. Gruñe. El enano deja de reír y alza la maza.

**Para el máster:** Ya saben que Tormund está vivo, en la torre, con la Parca; que en la casa hay dos hermanos (el Paquidermo Acorazado y el Devorador de Mentes) y que dos lamias guardan la escalera. El combate empieza sin ventaja: los héroes ya están en la cubierta.

**Sigue sin elegir →** `pecio-combate`

### `pecio-asalto` — Al abordaje

*Escena* · Lugar: Proa del barco partido · Posición: x 85 %, y 78 %

Llegan desde: `proa-engano`

**Narración** (leer en voz alta):
> No le dais tiempo a mirar dos veces. La barca toca el casco y saltáis a la cubierta inclinada con las armas en la mano, agarrándoos a la borda para no resbalar hacia el agua. El enano abre mucho los ojos: «¡Tú no eres el músico!». A su lado, el guerrero de la armadura negra levanta el hacha de doble filo con un gruñido. Ya estáis encima de ellos.

**Para el máster:** Los héroes atacan primero.

**Sigue sin elegir →** `pecio-combate`

### `popa` — La popa del timón

*Escena* · Lugar: Popa del barco partido · Posición: x 91 %, y 30 %

Llegan desde: `llegada`, `roca`

**Narración** (leer en voz alta):
> Tapáis el farol rojo con una manta, remáis en la penumbra hasta la mitad de arriba del barco y trepáis por el casco hasta la cubierta del timón. La madera cruje de escarcha, y una escotilla abierta deja ver una escalera que baja a la bodega. De aquí sale un palo fino hacia el cabo, pero cruzarlo a la vista de la proa sería una locura. Entre las dos mitades flotan tablas sueltas sobre el agua azul. En la proa, un enano de barba gris con una maza al hombro os da la espalda, y a su lado un guerrero de armadura negra con un hacha de doble filo. Esperan a alguien, y no sois vosotros.

**Para el máster:** No los han visto. El enano espera al trovador mirando al sur. Mientras el guerrero vigile el mástil, nadie puede cruzar por los palos sin que lo vea: hay que quitarse de encima a los dos.

**Pregunta:** No os han visto. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Saltamos por las tablas que flotan hasta la proa para atacar por la espalda al enano y al guerrero | Saltar por las tablas que flotan hasta la proa para atacar por la espalda al enano y al guerrero. | `pecio-espalda` | siempre | Los héroes atacan primero (sorpresa), pero las tablas flotan: quien saque 8 o menos en d20 cae al agua. |
| 2 | Bajamos sin ruido por la escotilla que hay junto al timón, a ver qué guardan en la bodega | Bajar sin ruido por la escotilla que hay junto al timón, a ver qué guardan en la bodega. | `bodega` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 3 | Volvemos a la barca y remamos hacia el sur hasta la roca pelada, junto a donde entramos, a registrarla | Volver a la barca y remar hacia el sur hasta la roca pelada, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

### `bodega` — La bodega del aceite

*Escena* · Lugar: Bodega de la popa · Posición: x 89 %, y 22 % · Pone marcas: `bodega`, `contrasena`

Llegan desde: `popa`

**Narración** (leer en voz alta):
> Bajáis la escalera de la escotilla pisando solo los bordes. La bodega huele a salitre y está llena de toneles con un hueso pintado, el mismo aceite del almacén de Tormund. En una viga hay una nota de letra torpe: «Al subir la carga a la casa del faro, tres golpes en la puerta de la cocina y decid: el hueso no duerme. Si no, Grom, el de la trompa, abre a mazazos». Tras el último tonel, bajo una lona tiesa de sal, hay un cofre pequeño atrapado bajo un barril que se tambalea. A lo lejos gruñe el enano, impaciente.

**Para el máster:** Cofre oculto (nivel 3): abridlo ahora en la pestaña Cofres («Gris grande»). Quien aparta el barril tira d20: con 9 o menos, le cae en la pierna y pierde 2 de vida (el cofre se salva). Además, tienen la contraseña de la cocina del faro: «El hueso no duerme» (Grom es el Paquidermo Acorazado).

**Pregunta:** Tenéis la contraseña y el enano no sabe que estáis aquí. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Subimos a cubierta y saltamos por las tablas que flotan hasta la proa, para atacar por la espalda al enano y al guerrero | Subir a cubierta y saltar por las tablas que flotan hasta la proa, para atacar por la espalda al enano y al guerrero. | `pecio-espalda` | siempre | Los héroes atacan primero (sorpresa), pero las tablas flotan: quien saque 8 o menos en d20 cae al agua. |
| 2 | Subimos, volvemos a la barca y remamos hacia el sur hasta la roca pelada, junto a donde entramos, a registrarla | Subir, volver a la barca y remar hacia el sur hasta la roca pelada, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

### `pecio-espalda` — Por la espalda

*Escena* · Lugar: Entre las dos mitades del barco · Posición: x 89 %, y 51 %

Llegan desde: `bodega`, `popa`

**Narración** (leer en voz alta):
> Bajáis de la popa y cruzáis el hueco entre las dos mitades del barco saltando de tabla en tabla. Las tablas se hunden bajo vuestro peso y el agua helada os llega a los tobillos. El enano sigue mirando al sur, golpeando impaciente el escudo con la maza. Alcanzáis la proa y trepáis por la madera rota a su espalda. Ya casi podéis tocarlo cuando el guerrero se gira, os ve y suelta un grito. Demasiado tarde para ellos.

**Para el máster:** Los héroes atacan primero. Cada héroe tira d20 al cruzar las tablas; con 8 o menos cae al agua, pierde 1 de vida y empieza el combate tumbado.

**Sigue sin elegir →** `pecio-combate`

### `pecio-combate` — El muelle de la Hermandad

*Combate* · Lugar: Proa del barco partido · Posición: x 89 %, y 74 % · Pone marcas: `visto-proa`, `muelle`

Llegan desde: `gato-charla` (sigue), `pecio-asalto` (sigue), `pecio-espalda` (sigue)

**Narración** (leer en voz alta):
> El guerrero de la armadura negra hace girar su hacha de doble filo y el enano golpea la maza contra su escudo redondo, riendo como quien se divierte. La madera está inclinada hacia el agua y resbala de escarcha. Este es el muelle de la Hermandad: aquí llegaba el aceite cada noche, y no van a dejar que unos extraños lo pisen.

**Combate:** Enano Corrompido + Humano Corrompido. El guerrero gira el hacha en mitad de la proa; el enano intenta tirar al agua con el escudo al héroe más cercano a la borda: quien reciba un golpe tira d20 y con 8 o menos cae al agua y pierde 1 de vida. *Despliegue:* Enano junto a la base del mástil caído, en la proa; guerrero a su lado. Los héroes, por donde llegaron: la borda o las tablas que vienen de la popa.

**Tras el combate:**
> El enano cae sobre la cubierta con un último bufido y el guerrero se desploma contra la borda y se hunde en el agua helada, que lo traga. En el centro de la proa nace el mástil caído, con una cuerda nueva colgada de poleas: por ahí pasaban los toneles. El mástil se tiende sobre el agua y se cruza con un palo largo y fino que viene de la popa y baja hasta cerca de una roca alargada, junto a la orilla. La barca no puede pasar entre tantas rocas y la pared está cortada: ese puente de palos es el único camino al faro. En la otra mitad del barco, la del timón, se ve una escotilla abierta: por ahí se baja a la bodega.

**Para el máster (tras el combate):** El camino al faro: puente de palos → roca alargada → borde del acantilado → cornisa de musgo → camino del sur → escalera de madera. Si les falta algo, pueden ir antes a la bodega de la popa o a la roca grande.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a la proa, la mitad de abajo del barco, y avanzamos hacia el cabo por su mástil caído, que sale sobre el agua | Ir a la proa, la mitad de abajo del barco, y avanzar hacia el cabo por su mástil caído, que sale sobre el agua. | `mastil` | siempre | El único camino al faro. |
| 2 ᶜ | Vamos en la barca a la popa, la mitad del timón, y bajamos por su escotilla a registrar la bodega | Ir en la barca a la popa, la mitad del timón, y bajar por su escotilla a registrar la bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 3 ᶜ | Vamos en la barca a la roca pelada del sur, junto a donde entramos, a registrarla | Ir en la barca a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `bodega-tras` — La bodega del aceite

*Escena* · Lugar: Bodega de la popa · Posición: x 89 %, y 22 % · Pone marcas: `bodega`, `contrasena`

Llegan desde: `bodega-tras`, `cofre-norte`, `cornisa`, `fardo`, `mastil`, `muro-casa`, `pecio-combate`, `roca-media-sin-fardo`, `roca-media`, `roca`, `senda-sur`

**Narración** (leer en voz alta):
> Vais con la barca hasta la mitad del timón y bajáis por la escotilla. La bodega huele a salitre y está llena de toneles con un hueso pintado, el mismo aceite del almacén de Tormund. En una viga hay una nota de letra torpe: «Al subir la carga a la casa del faro, tres golpes en la puerta de la cocina y decid: el hueso no duerme. Si no, Grom, el de la trompa, abre a mazazos». Tras el último tonel, bajo una lona tiesa de sal, hay un cofre pequeño atrapado bajo un barril que se tambalea. Ya sabéis cómo entrar en la casa.

**Para el máster:** Cofre oculto (nivel 3): abridlo ahora en la pestaña Cofres («Gris grande»). Quien aparta el barril tira d20: con 9 o menos, le cae en la pierna y pierde 2 de vida (el cofre se salva). Además, tienen la contraseña de la cocina del faro: «El hueso no duerme» (Grom es el Paquidermo Acorazado).

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a la proa, la mitad de abajo del barco, y avanzamos hacia el cabo por su mástil caído, que sale sobre el agua | Ir a la proa, la mitad de abajo del barco, y avanzar hacia el cabo por su mástil caído, que sale sobre el agua. | `mastil` | siempre | El único camino al faro. |
| 2 ᶜ | Vamos en la barca a la popa, la mitad del timón, y bajamos por su escotilla a registrar la bodega | Ir en la barca a la popa, la mitad del timón, y bajar por su escotilla a registrar la bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 3 ᶜ | Vamos en la barca a la roca pelada del sur, junto a donde entramos, a registrarla | Ir en la barca a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `mastil` — El puente de palos

*Escena* · Lugar: Cruce de los dos palos, sobre el agua · Posición: x 77.5 %, y 30 %

Llegan desde: `bodega-tras`, `pecio-combate`, `roca`

**Narración** (leer en voz alta):
> Os encaramáis al mástil caído y avanzáis a gatas, agarrados a la cuerda de las poleas, con el agua azul revolviéndose debajo. El viento silba y la madera cruje. En mitad del canal, el mástil se cruza con el palo largo que viene de la popa. Hay que cambiar de uno a otro con las manos heladas. Desde el cruce, el palo largo baja hacia el suroeste y acaba a un salto de una roca alargada. Más allá de la roca, la pared del acantilado tiene muescas talladas para las manos.

**Para el máster:** Cada héroe tira d20 al cruzar: con 8 o menos cae al agua, pierde 1 de vida y vuelve a subir.

**Pregunta:** Estáis en el cruce de los palos. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Pasamos al palo largo y fino y bajamos por él, hacia abajo y a la izquierda, hasta la roca alargada del centro del canal | Pasar al palo largo y fino y bajar por él, hacia abajo y a la izquierda, hasta la roca alargada del centro del canal. | `roca-media` | salvo `fardo` |  |
| 2 | Pasamos al palo largo y fino y bajamos por él, hacia abajo y a la izquierda, hasta la roca alargada del centro del canal | Pasar al palo largo y fino y bajar por él, hacia abajo y a la izquierda, hasta la roca alargada del centro del canal. | `roca-media-sin-fardo` | si `fardo` |  |
| 3 ᶜ | Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | Volver atrás hasta la barca, ir a la popa, la mitad del timón, y bajar a registrar su bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 4 ᶜ | Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | Volver atrás hasta la barca e ir a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `roca-media` — La roca alargada

*Escena* · Lugar: Roca alargada, en mitad del canal · Posición: x 67 %, y 50 %

Llegan desde: `mastil`

**Narración** (leer en voz alta):
> Os descolgáis del final del palo y caéis sobre la roca alargada, resbaladiza como el lomo de un pez. De un lado, la pared del acantilado, a un buen salto, con sus muescas talladas. Del otro, entre las tablas rotas que flotan, algo oscuro sube y baja con las olas: un bulto atado con cuerda, que se habrá caído de alguna carga.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Saltamos a la izquierda, a la pared del cabo, y subimos por las muescas | Saltar a la izquierda, a la pared del cabo, y subir por las muescas. | `cornisa` | siempre | Arriba está la cornisa de musgo, junto a la casa. |
| 2 | Intentamos pescar el bulto que flota entre las tablas, a la derecha de la roca | Intentar pescar el bulto que flota entre las tablas, a la derecha de la roca. | `fardo` | salvo `fardo` | +1 comida. |
| 3 ᶜ | Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | Volver atrás hasta la barca, ir a la popa, la mitad del timón, y bajar a registrar su bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 4 ᶜ | Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | Volver atrás hasta la barca e ir a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `fardo` — El bulto flotante

*Escena* · Lugar: Tablas flotantes junto a la roca · Posición: x 76 %, y 53 %

Llegan desde: `roca-media`

**Narración** (leer en voz alta):
> Os tumbáis en la roca y alargáis un trozo de tabla hasta enganchar la cuerda. El bulto pesa y se resiste, pero al final lo arrastráis hasta vuestros pies. Dentro, envueltos en tela encerada y todavía secos, hay tiras de carne ahumada y una hogaza dura. La Hermandad echará en falta la cena.

**Para el máster:** Ganan 1 comida.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Saltamos a la izquierda, a la pared del cabo, y subimos por las muescas | Saltar a la izquierda, a la pared del cabo, y subir por las muescas. | `cornisa` | siempre | Arriba está la cornisa de musgo, junto a la casa. |
| 2 ᶜ | Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | Volver atrás hasta la barca, ir a la popa, la mitad del timón, y bajar a registrar su bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 3 ᶜ | Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | Volver atrás hasta la barca e ir a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cornisa` — La cornisa de musgo

*Escena* · Lugar: Borde del acantilado, junto a la casa · Posición: x 53 %, y 47 %

Llegan desde: `fardo`, `roca-media-sin-fardo`, `roca-media`

**Narración** (leer en voz alta):
> Saltáis a la pared, claváis los dedos en las muescas y trepáis, una mano tras otra, mientras la espuma os muerde los talones. Arriba salís a una cornisa estrecha cubierta de musgo, entre el borde del abismo y la pared de piedra de la casa del faro. La pared no tiene puerta ni ventana. Hacia el sur, a través de ella, os llegan voces apagadas y olor a guiso. Hacia el norte, entre las peñas, sale un paso de tierra clara donde alguien ha dejado pisadas recientes.

**Pregunta:** Estáis arriba, junto a la casa. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Bajamos por la cornisa hasta la mitad de la pared de la casa, donde suenan las voces, y pegamos la oreja | Bajar por la cornisa hasta la mitad de la pared de la casa, donde suenan las voces, y pegar la oreja. | `muro-casa` | salvo `muro-casa` | Oyen a los dos hermanos de la cocina. |
| 2 | Seguimos por la cornisa hacia el sur, sin pararnos a escuchar, hasta la esquina de la casa | Seguir por la cornisa hacia el sur, sin pararos a escuchar, hasta la esquina de la casa. | `senda-sur` | siempre | Dobla la esquina de la casa hasta el camino del sur. |
| 3 | Vamos hacia el norte, dejando atrás la casa, y seguimos las pisadas del paso de tierra clara para ver adónde llevan | Ir hacia el norte, dejando atrás la casa, y seguir las pisadas del paso de tierra clara para ver adónde llevan. | `cofre-norte` | salvo `cofre-norte` | Trampa escondida: no la anunciéis. |
| 4 ᶜ | Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | Volver atrás hasta la barca, ir a la popa, la mitad del timón, y bajar a registrar su bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 5 ᶜ | Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | Volver atrás hasta la barca e ir a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre-norte` — Donde no hay nada

*Escena* · Lugar: Paso de arena del norte · Posición: x 48 %, y 19 %

Llegan desde: `cornisa`, `muro-casa`

**Narración** (leer en voz alta):
> Dais la espalda a la casa y seguís las pisadas hacia el norte por el paso de tierra clara. Mueren entre las peñas, donde alguien tropieza con tres piedras redondas, puestas demasiado juntas para ser casualidad. Debajo asoma la tapa de un cofre pequeño. Al levantarla suena un chasquido y salta un puñado de púas de hueso. Dentro solo hay guijarros y, pegada al fondo con brea, una triste moneda.

**Para el máster:** Cofre trampa: no es uno de los 4 y no se abre nada en la pestaña Cofres. Quien levantó la tapa tira d20: con 11 o menos, las púas lo alcanzan y pierde 3 de vida; con 12 o más, aparta la cara a tiempo. Ganan 1 moneda (para el que menos tenga).

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Volvemos al sur, junto a la casa, y pegamos la oreja a su pared | Volver al sur, junto a la casa, y pegar la oreja a su pared. | `muro-casa` | salvo `muro-casa` | Oyen a los dos hermanos de la cocina. |
| 2 | Volvemos al sur y pasamos de largo la casa por la cornisa de musgo | Volver al sur y pasar de largo la casa por la cornisa de musgo. | `senda-sur` | siempre | Dobla la esquina de la casa hasta el camino del sur. |
| 3 ᶜ | Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | Volver atrás hasta la barca, ir a la popa, la mitad del timón, y bajar a registrar su bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 4 ᶜ | Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | Volver atrás hasta la barca e ir a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `muro-casa` — Voces tras la pared

*Escena* · Lugar: Cornisa de musgo, pared de la casa · Posición: x 53 %, y 65 % · Pone marcas: `sabe-casa`, `sabe-parca`

Llegan desde: `cofre-norte`, `cornisa`

**Narración** (leer en voz alta):
> Avanzáis por la cornisa hasta donde las voces suenan más claras, os pegáis a la pared helada y contenéis el aliento. Al otro lado hablan dos voces: una grave y lenta, otra que suena dentro de vuestra cabeza. «El enano se retrasa, Grom. Sal a ver si ha subido algún tonel.» «Cuando acabe el guiso.» Una cuchara rasca un cuenco. «Si la llama flojea, la de la guadaña bajará ella misma a por aceite, y no quiero estar en la torre cuando baje.» «¿Y el viejo?» «Arriba, empujando la rueda. Mientras la llama arda, el señor de la calavera lo quiere vivo.» Luego solo se oyen ruidos de comer.

**Para el máster:** Ya saben que Tormund vive y está en la torre; que en la cocina comen Grom (el Paquidermo Acorazado) y el ilítido (Devorador de Mentes); que Grom saldrá a por un tonel; y que la Parca baja a por aceite cuando la llama flojea.

**Pregunta:** Ya sabéis quién hay dentro. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Seguimos la cornisa hacia abajo, hasta la esquina sur de la casa | Seguir la cornisa hacia abajo, hasta la esquina sur de la casa. | `senda-sur` | siempre | Dobla la esquina de la casa hasta el camino del sur. |
| 2 | Vamos hacia el norte, dejando atrás la casa, y seguimos las pisadas del paso de tierra clara para ver adónde llevan | Ir hacia el norte, dejando atrás la casa, y seguir las pisadas del paso de tierra clara para ver adónde llevan. | `cofre-norte` | salvo `cofre-norte` | Trampa escondida: no la anunciéis. |
| 3 ᶜ | Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | Volver atrás hasta la barca, ir a la popa, la mitad del timón, y bajar a registrar su bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 4 ᶜ | Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | Volver atrás hasta la barca e ir a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `senda-sur` — La esquina del sur

*Escena* · Lugar: Esquina sureste, al pie de la casa · Posición: x 47.5 %, y 94 %

Llegan desde: `cofre-norte`, `cornisa`, `muro-casa`

**Narración** (leer en voz alta):
> Seguís la cornisa de musgo hacia el sur, pegados a la pared, con el mar rugiendo allá abajo. La cornisa baja poco a poco hasta la esquina de la casa, donde el musgo se acaba y empieza un camino de piedra clara, entre rocas y tablas sueltas. Al oeste, al final del camino, una escalera de madera sube recta hacia lo alto. Y a sus pies, entre las rocas, algo dorado duerme enroscado: una mujer de larga cabellera y collar de oro, con el cuerpo de una cobra de bronce amontonado entre las rocas. Sin despertar, saca la lengua hacia la bolsa donde lleváis el amuleto de hueso. A su lado, los peldaños de la escalera se ven podridos de salitre.

**Para el máster:** Las Lamias Doradas guardan la escalera para la Parca: dejan pasar a quien huela a hueso (los amuletos de la Hermandad) y atacan a los demás. Están dormidas.

**Pregunta:** Algo duerme al pie de la escalera. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos acercamos de puntillas y atacamos a la bestia mientras duerme | Acercaros de puntillas y atacar a la bestia mientras duerme. | `engendro-sorpresa` | siempre | Los héroes atacan primero. |
| 2 ᶜ | Subimos en fila por los peldaños podridos, con el más fuerte al final: si despierta, tendrá que pasar por él | Subir en fila por los peldaños podridos, con el más fuerte al final: si despierta, tendrá que pasar por él. | `escalera-cruje` | siempre | La lamia despierta y ataca primero, pero en la escalera solo alcanza al último de la fila. |
| 3 ᶜ | Como olfatea nuestro amuleto, uno se adelanta y se lo enseña para ver si nos deja pasar | Como olfatea vuestro amuleto, que uno se adelante y se lo enseñe para ver si os deja pasar. | `amuleto-engendro` | siempre | Deja pasar al que lleva el amuleto, pero no a los demás: el grupo empieza separado. |
| 4 ᶜ | Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | Volver atrás hasta la barca, ir a la popa, la mitad del timón, y bajar a registrar su bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 5 ᶜ | Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | Volver atrás hasta la barca e ir a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `engendro-sorpresa` — Sin hacer ruido

*Escena* · Lugar: Camino del sur · Posición: x 19 %, y 93 %

Llegan desde: `senda-sur`

**Narración** (leer en voz alta):
> Avanzáis por el camino pisando solo la piedra, lejos de las tablas sueltas. El silbido de su respiración se oye cada vez más cerca. Huele a carne podrida y a agua de pozo. Estáis a un paso cuando una de sus orejas, pequeña y sin pelo, tiembla. Antes de que abra los ojos, ya tenéis las armas en alto.

**Para el máster:** Los héroes atacan primero.

**Sigue sin elegir →** `engendro`

### `escalera-cruje` — El cuarto peldaño

*Escena* · Lugar: Escalera de madera · Posición: x 4.5 %, y 78 %

Llegan desde: `senda-sur`

**Narración** (leer en voz alta):
> Os pegáis a la pared de roca y empezáis a subir la escalera de madera de puntillas, en fila, con el más fuerte cerrando la marcha. Un peldaño, dos, tres. El cuarto está podrido de salitre y cruje como un hueso partido. Abajo, el ser abre unos ojos sin párpados y se despliega de golpe, mucho más largo de lo que parecía, y trepa por las tablas. En la escalera estrecha solo puede llegar hasta el último de la fila, que ya se ha vuelto para recibirlo.

**Para el máster:** El grupo elige quién va el último. La lamia ataca primero, pero mientras peleen en la escalera solo puede alcanzar a ese héroe; los demás atacan desde arriba.

**Sigue sin elegir →** `engendro`

### `amuleto-engendro` — Huele a hueso

*Escena* · Lugar: Pie de la escalera de madera · Posición: x 10 %, y 87 %

Llegan desde: `senda-sur`

**Narración** (leer en voz alta):
> Quien lleva el amuleto del sátiro avanza despacio y lo alza ante el ser dormido. La lamia abre unos ojos sin párpados, alza el torso sobre sus anillos y lo olisquea con la lengua. Huele el hueso y se aparta, dejándole pasar hacia la escalera. Pero cuando el siguiente de vosotros se acerca, el ser vuelve a olfatear, no encuentra hueso y enseña unos colmillos largos como agujas. El que lleva el amuleto ya está en los peldaños, y el resto se queda abajo, a solas con él.

**Para el máster:** El que lleva el amuleto empieza el combate en la escalera, separado del grupo; nadie tiene ventaja.

**Sigue sin elegir →** `engendro`

### `engendro` — El guardián de la escalera

*Combate* · Lugar: Pie de la escalera de madera · Posición: x 6 %, y 88 %

Llegan desde: `amuleto-engendro` (sigue), `engendro-sorpresa` (sigue), `escalera-cruje` (sigue)

**Narración** (leer en voz alta):
> La lamia se alza sobre sus anillos de bronce, con el collar de oro brillando y la cabeza ladeada, como si escuchara vuestros corazones. Es la guardiana de la Parca: nadie sube esa escalera sin pasar por encima de ella. De la grieta junto a la escalera asoma otra igual, que enseña los colmillos.

**Combate:** Lamia Dorada + Lamia Dorada. Abajo, entre las rocas, solo dos héroes pueden alcanzarlos a la vez; si subieron en fila por la escalera, solo pueden alcanzar al último de la fila y los demás atacan desde arriba; si pasó uno solo con el amuleto, pelean de uno en uno hasta bajar. *Despliegue:* Lamia al pie de la escalera de madera; los héroes en el camino de piedra (o en la escalera, según cómo empezó). La segunda lamia sale de la grieta junto a la escalera.

**Tras el combate:**
> La segunda cae a los pies de la grieta. La lamia se retuerce una última vez y queda inmóvil entre las rocas. A su alrededor hay huesos roídos de pescado y de algo más grande, y, algo apartado entre las rocas, medio amuleto de hueso con el cordón roto: su dueño lo perdió por el camino y, sin él, la bestia no lo dejó pasar. La escalera de madera ya está libre, y a su lado se abre la grieta donde dormía la bestia. De arriba baja olor a leña y a guiso; nadie se asoma, porque el mar ha ahogado el ruido de la pelea. La luz azul de la torre late cada vez más deprisa.

**Pregunta:** La escalera está libre. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Subimos la escalera recta de madera, ya libre, hacia la casa | Subir la escalera recta de madera, ya libre, hacia la casa. | `plataforma` | siempre | Arriba, la estancia de tablas y la cocina de los hermanos. |
| 2 | Registramos la grieta bajo la escalera donde dormía la bestia | Registrar la grieta bajo la escalera donde dormía la bestia. | `guarida` | salvo `guarida` | +1 comida. |

### `guarida` — La guarida

*Escena* · Lugar: Bajo la escalera de madera · Posición: x 3 %, y 94 %

Llegan desde: `engendro`

**Narración** (leer en voz alta):
> Os agacháis junto a la grieta donde dormía la lamia, bajo la escalera. Huele tan mal que os lloran los ojos. Entre los huesos roídos encontráis una bolsa de tela encerada, rasgada por fuera pero aún atada: pan duro, queso y una bota de vino aguado, lo que la bestia robaba a los que subían la carga. Al lado está la otra mitad del amuleto, con un nombre grabado a punta de cuchillo: «Hermano Ulf». Nadie vino a buscarlo.

**Para el máster:** Ganan 1 comida.

**Pregunta:** ¿Qué hacéis ahora?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Subimos la escalera recta de madera, ya libre, hacia la casa | Subir la escalera recta de madera, ya libre, hacia la casa. | `plataforma` | siempre | Arriba, la estancia de tablas y la cocina de los hermanos. |

### `plataforma` — La plataforma de los toneles

*Escena* · Lugar: Estancia de tablas, ante la cocina · Posición: x 22 %, y 72 %

Llegan desde: `engendro`, `guarida`

**Narración** (leer en voz alta):
> Subís la escalera de madera, cruzáis el rellano de arriba y bajáis unos pocos peldaños hasta una estancia de tablas pegada a la roca. Hay barriles, cajas, sacos, una pila de toneles marcados con un hueso y una lona azul. Al este, la casa de piedra tiene la puerta entornada: dentro crepita un fuego, huele a guiso y dos voces hablan con la boca llena. A vuestra espalda, desde el rellano, una escalera de piedra sube abrazada a la torre redonda. Los peldaños de tablas por los que habéis bajado están helados y crujen. Arriba del todo arde la llama azul, y el amuleto late en vuestra bolsa como un corazón asustado.

**Para el máster:** En la cocina comen Grom (Paquidermo Acorazado) y el ilítido vigilante (Devorador de Mentes). Para subir a la torre hay que volver por los peldaños de tablas, a la vista de la puerta.

**Pregunta:** Los hermanos están en la cocina. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Abrimos de golpe la puerta de la cocina, a la derecha, y entramos con las armas en la mano | Abrir de golpe la puerta de la cocina, a la derecha, y entrar con las armas en la mano. | `cocina-irrumpir` | siempre | Combate sin ventaja: Grom está junto a la puerta. |
| 2 | Damos tres golpes en la puerta de la cocina y decimos la contraseña de la nota | Dar tres golpes en la puerta de la cocina y decir la contraseña de la nota. | `cocina-contrasena` | si `contrasena` | Los dejan entrar: los héroes atacan primero. |
| 3 | Llamamos a la puerta y nos hacemos pasar por gente de la Hermandad, enseñando el amuleto del sátiro | Llamar a la puerta y haceros pasar por gente de la Hermandad, enseñando el amuleto del sátiro. | `cocina-amuleto` | salvo `contrasena` | Grom ve la sangre del sátiro en el cordón: combate sin ventaja, ya dentro. |
| 4 | Como sabemos que Grom saldrá a por aceite, lo esperamos escondidos bajo la lona azul, junto a los toneles | Como sabéis que Grom saldrá a por aceite, esperarlo escondidos bajo la lona azul, junto a los toneles. | `cocina-emboscada` | si `sabe-casa` | Lo pillan solo en la estancia de tablas: los héroes atacan primero. |
| 5 | Volvemos a los peldaños de tablas y los hacemos crujir a propósito, para que los hermanos salgan y pelear desde arriba | Volver a los peldaños de tablas y hacerlos crujir a propósito, para que los hermanos salgan y pelear desde arriba. | `cruzar-plataforma` | siempre | Sin sorpresa, pero tienen la altura: en el primer turno solo Grom alcanza a los héroes. |

### `cocina-irrumpir` — A la fuerza

*Escena* · Lugar: Puerta de la cocina · Posición: x 29 %, y 71 %

Llegan desde: `plataforma`

**Narración** (leer en voz alta):
> Os acercáis pegados a la pared y empujáis la puerta con el hombro. Se abre de golpe y el calor del hogar os golpea la cara. En la mesa redonda, dos figuras con amuletos de hueso al cuello levantan la vista de sus cuencos: un gigante con cabeza de elefante y armadura pesada, que ya alarga la mano hacia su maza, y un ilítido de piel violeta y cabeza de pulpo, que se levanta despacio mientras los tentáculos se le erizan.

**Para el máster:** Nadie tiene ventaja. Grom es el más cercano a la puerta.

**Sigue sin elegir →** `cocina-combate`

### `cocina-contrasena` — El hueso no duerme

*Escena* · Lugar: Puerta de la cocina · Posición: x 29 %, y 74 %

Llegan desde: `plataforma`

**Narración** (leer en voz alta):
> Dais tres golpes en la puerta. «¿Quién va?», gruñe una voz grave. «El hueso no duerme», contestáis. La puerta se abre y asoma un gigante con cabeza de elefante, con un cuenco de guiso en la mano. Os mira de arriba abajo, frunce el ceño y se rasca la trompa. «¿Y el enano? Bah, pasad, que se enfría el guiso.» Os da la espalda para volver a la mesa redonda, donde un ilítido de piel violeta sigue comiendo sin levantar la cabeza de pulpo. Ninguno de los dos tiene el arma en la mano. Es vuestro momento: desenvaináis a su espalda y caéis sobre ellos antes de que lleguen a la mesa.

**Para el máster:** Los héroes atacan primero, ya dentro de la cocina.

**Sigue sin elegir →** `cocina-combate`

### `cocina-amuleto` — Sangre en el cordón

*Escena* · Lugar: Puerta de la cocina · Posición: x 29.5 %, y 72 %

Llegan desde: `plataforma`

**Narración** (leer en voz alta):
> Llamáis a la puerta y, cuando asoma un gigante con cabeza de elefante, le enseñáis el amuleto de hueso del sátiro con toda la calma que podéis fingir. Gruñe que llegáis tarde, que la de la guadaña quiere aceite y que no le gusta esperar, y os deja pasar a la cocina caliente. Pero mientras cerráis la puerta, sus ojos vuelven al amuleto y se detienen en una mancha oscura del cordón: sangre seca. «Este es el del músico», dice despacio. En la mesa redonda, un ilítido de piel violeta deja el cuenco y se pone en pie con los tentáculos erizados.

**Para el máster:** Combate sin ventaja, ya dentro de la cocina. Antes de descubrirlos, Grom ha dejado caer que la Parca quiere aceite: la llama flojea.

**Sigue sin elegir →** `cocina-combate`

### `cocina-emboscada` — Bajo la lona

*Escena* · Lugar: Junto a los toneles y la lona azul · Posición: x 25 %, y 77 %

Llegan desde: `plataforma`

**Narración** (leer en voz alta):
> Os escondéis entre los barriles y bajo la lona azul, junto a los toneles del hueso, y esperáis. La cena de Grom acaba pronto. La puerta se abre y sale el gigante de la trompa, bostezando, a por un tonel. Se agacha justo delante de vosotros. Cuando se da cuenta de que la lona respira, ya es tarde. Su barrito hace salir de la cocina a un ilítido de piel violeta con los tentáculos erizados.

**Para el máster:** Los héroes atacan primero a Grom, que está solo en la estancia de tablas; el ilítido llega desde la puerta.

**Sigue sin elegir →** `cocina-combate`

### `cruzar-plataforma` — El reclamo

*Escena* · Lugar: Al pie de la escalerilla de tablas · Posición: x 14 %, y 68 %

Llegan desde: `plataforma`

**Narración** (leer en voz alta):
> Cruzáis la estancia agachados, de barril en barril, y subís la escalerilla de tablas que lleva hacia la torre. Una vez arriba, uno de vosotros pisa con todas sus fuerzas y la madera helada cruje como un latigazo. Dentro de la cocina se hace el silencio. La puerta se abre de golpe: sale un gigante con cabeza de elefante con su maza, y tras él, un ilítido de piel violeta. La escalerilla es tan estrecha que solo uno puede subir a por vosotros.

**Para el máster:** Sin sorpresa para nadie, pero los héroes están en alto: durante el primer turno solo Grom puede alcanzarlos; el ilítido espera abajo.

**Sigue sin elegir →** `cocina-combate`

### `cocina-combate` — Maza y tentáculos

*Combate* · Lugar: Cocina de la casa del faro · Posición: x 40 %, y 71 %

Llegan desde: `cocina-amuleto` (sigue), `cocina-contrasena` (sigue), `cocina-emboscada` (sigue), `cocina-irrumpir` (sigue), `cruzar-plataforma` (sigue)

**Narración** (leer en voz alta):
> Grom blande su maza con una sola mano, y el ilítido alza los tentáculos, que se agitan como un nido de serpientes. Son los hermanos que suben el aceite a la torre, y saben que si caen, nadie más guarda el paso hasta la llama.

**Combate:** Paquidermo Acorazado + Devorador de Mentes. Grom protege la puerta y golpea al que tenga más cerca; el ilítido ataca desde el centro del grupo con la mente. *Despliegue:* Según cómo empezó: en la cocina (Grom junto a la puerta, el ilítido junto a la mesa redonda) o en la estancia de tablas, entre los barriles (si los hicieron salir con el crujido, los héroes en lo alto de la escalerilla y Grom al pie).

**Tras el combate:**
> Grom cae como un árbol talado y el ilítido se desploma con estrépito. Su armadura de espinas se abre y deja ver una piel violeta, helada por dentro. Del cinto le cuelga una llave de hierro con una calavera con cuernos grabada. Os la guardáis. En la cocina, el guiso sigue humeando en el hogar. Arriba, en la torre, algo metálico rechina, la luz azul parpadea y una voz seca y hueca llama desde lo alto: «¿Hermanos?». Nadie contesta.

**Para el máster (tras el combate):** La llave abre los grilletes de Tormund (todavía no lo saben). La Parca nota que pasa algo, pero no se aparta de la llama.

**Pregunta:** La casa es vuestra. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Subimos por la escalera de piedra que rodea la torre redonda, hacia la llama azul | Subir por la escalera de piedra que rodea la torre redonda, hacia la llama azul. | `torre` | siempre | Tormund y la Parca están en lo alto. |
| 2 ᶜ | Pasamos al cuartito del fondo de la cocina, hacia el norte, y lo registramos | Pasar al cuartito del fondo de la cocina, hacia el norte, y registrarlo. | `almacen` | salvo `almacen` | Búsqueda: comida y monedas. |
| 3 ᶜ | Nos sentamos a comer del guiso que humea en el hogar de la cocina | Sentaros a comer del guiso que humea en el hogar de la cocina. | `hogar` | salvo `hogar` | +1 de vida cada uno. |
| 4 ᶜ | Volvemos al cuartito del fondo de la cocina y abrimos los dos barriles de sus rincones | Volver al cuartito del fondo de la cocina y abrir los dos barriles de sus rincones. | `buscar-barriles` | si `almacen`; salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| 5 ᶜ | Volvemos al cuartito del fondo de la cocina y levantamos la alfombra parda del suelo | Volver al cuartito del fondo de la cocina y levantar la alfombra parda del suelo. | `buscar-alfombra` | si `almacen`; salvo `buscar-alfombra` | +2 monedas. |
| 6 ᶜ | Volvemos al cuartito del fondo de la cocina y movemos la piedra grande de la esquina de abajo a la derecha | Volver al cuartito del fondo de la cocina y mover la piedra grande de la esquina de abajo a la derecha. | `buscar-piedra` | si `almacen`; salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `hogar` — Guiso de los hermanos

*Escena* · Lugar: Hogar de la cocina · Posición: x 36 %, y 63 %

Llegan desde: `almacen`, `buscar-alfombra`, `buscar-barriles`, `buscar-piedra`, `cocina-combate`, `hogar`, `torre`

**Narración** (leer en voz alta):
> Os sentáis a la mesa redonda, junto al hogar de piedra, y os servís del guiso de los hermanos: pescado, nabos y mucha pimienta. El calor del fuego os devuelve los dedos y el ánimo, y por primera vez desde que zarpasteis dejáis de tiritar. Arriba, la luz azul sigue latiendo. Tarde o temprano habrá que subir.

**Para el máster:** +1 de vida cada uno.

**Pregunta:** La casa es vuestra. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Subimos por la escalera de piedra que rodea la torre redonda, hacia la llama azul | Subir por la escalera de piedra que rodea la torre redonda, hacia la llama azul. | `torre` | siempre | Tormund y la Parca están en lo alto. |
| 2 ᶜ | Pasamos al cuartito del fondo de la cocina, hacia el norte, y lo registramos | Pasar al cuartito del fondo de la cocina, hacia el norte, y registrarlo. | `almacen` | salvo `almacen` | Búsqueda: comida y monedas. |
| 3 ᶜ | Nos sentamos a comer del guiso que humea en el hogar de la cocina | Sentaros a comer del guiso que humea en el hogar de la cocina. | `hogar` | salvo `hogar` | +1 de vida cada uno. |
| 4 ᶜ | Volvemos al cuartito del fondo de la cocina y abrimos los dos barriles de sus rincones | Volver al cuartito del fondo de la cocina y abrir los dos barriles de sus rincones. | `buscar-barriles` | si `almacen`; salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| 5 ᶜ | Volvemos al cuartito del fondo de la cocina y levantamos la alfombra parda del suelo | Volver al cuartito del fondo de la cocina y levantar la alfombra parda del suelo. | `buscar-alfombra` | si `almacen`; salvo `buscar-alfombra` | +2 monedas. |
| 6 ᶜ | Volvemos al cuartito del fondo de la cocina y movemos la piedra grande de la esquina de abajo a la derecha | Volver al cuartito del fondo de la cocina y mover la piedra grande de la esquina de abajo a la derecha. | `buscar-piedra` | si `almacen`; salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `almacen` — El cuarto de los trastos

*Escena* · Lugar: Almacén pequeño, al norte de la cocina · Posición: x 43.5 %, y 63 %

Llegan desde: `cocina-combate`, `hogar`, `torre`

**Narración** (leer en voz alta):
> Cruzáis el hueco del fondo de la cocina y entráis en un cuarto pequeño de piedra que los hermanos usan de almacén. Hay un barril en cada rincón del fondo, un tablón largo entre ellos, un banco de madera contra la pared, una alfombra parda arrugada y, en la esquina, una piedra grande que no pinta nada ahí. Huele a pescado salado y a polvo. Si esos dos guardaban algo de valor, tiene que estar aquí.

**Para el máster:** Dinámica de búsqueda: cada sitio se registra una sola vez. Barriles: 1 comida y una pista. Alfombra: 2 monedas. Piedra: nada, y un pisotón con 8 o menos en d20.

**Pregunta:** Estáis en el cuartito. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Abrimos los dos barriles de los rincones del cuartito | Abrir los dos barriles de los rincones del cuartito. | `buscar-barriles` | salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| 2 ᶜ | Levantamos la alfombra parda arrugada en el suelo del cuartito | Levantar la alfombra parda arrugada en el suelo del cuartito. | `buscar-alfombra` | salvo `buscar-alfombra` | +2 monedas. |
| 3 ᶜ | Movemos la piedra grande de la esquina de abajo a la derecha del cuartito | Mover la piedra grande de la esquina de abajo a la derecha del cuartito. | `buscar-piedra` | salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |
| 4 ᶜ | Subimos por la escalera de piedra que rodea la torre redonda, hacia la llama azul | Subir por la escalera de piedra que rodea la torre redonda, hacia la llama azul. | `torre` | siempre | Tormund y la Parca están en lo alto. |
| 5 ᶜ | Salimos a la cocina y nos sentamos a comer del guiso que humea en el hogar | Salir a la cocina y sentaros a comer del guiso que humea en el hogar. | `hogar` | salvo `hogar` | +1 de vida cada uno. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `buscar-barriles` — Los barriles

*Escena* · Lugar: Almacén pequeño · Posición: x 40 %, y 47 % · Pone marcas: `sabe-parca`

Llegan desde: `almacen`, `buscar-alfombra`, `buscar-barriles`, `buscar-piedra`, `cocina-combate`, `hogar`, `torre`

**Narración** (leer en voz alta):
> Hacéis saltar las tapas de los barriles. En uno hay pescado en salazón y pan envuelto en un trapo. En el otro, flotando en un dedo de aceite, un cuaderno de cuentas con un hueso pintado: cuántos toneles suben cada día a la torre. Al margen, con letra temblorosa: «Cuando la llama flojea, ella baja a por aceite. No estar en la escalera cuando baje».

**Para el máster:** Ganan 1 comida. Saben que la Parca baja a las escaleras a por aceite cuando la llama flojea: podrán esperarla.

**Pregunta:** Estáis en el cuartito. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Abrimos los dos barriles de los rincones del cuartito | Abrir los dos barriles de los rincones del cuartito. | `buscar-barriles` | salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| 2 ᶜ | Levantamos la alfombra parda arrugada en el suelo del cuartito | Levantar la alfombra parda arrugada en el suelo del cuartito. | `buscar-alfombra` | salvo `buscar-alfombra` | +2 monedas. |
| 3 ᶜ | Movemos la piedra grande de la esquina de abajo a la derecha del cuartito | Mover la piedra grande de la esquina de abajo a la derecha del cuartito. | `buscar-piedra` | salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |
| 4 ᶜ | Subimos por la escalera de piedra que rodea la torre redonda, hacia la llama azul | Subir por la escalera de piedra que rodea la torre redonda, hacia la llama azul. | `torre` | siempre | Tormund y la Parca están en lo alto. |
| 5 ᶜ | Salimos a la cocina y nos sentamos a comer del guiso que humea en el hogar | Salir a la cocina y sentaros a comer del guiso que humea en el hogar. | `hogar` | salvo `hogar` | +1 de vida cada uno. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `buscar-alfombra` — Bajo la alfombra

*Escena* · Lugar: Almacén pequeño · Posición: x 40 %, y 55 %

Llegan desde: `almacen`, `buscar-alfombra`, `buscar-barriles`, `buscar-piedra`, `cocina-combate`, `hogar`, `torre`

**Narración** (leer en voz alta):
> Tiráis de la alfombra parda y una nube de polvo os hace toser. Debajo, una losa baila bajo el pie. La levantáis con la punta de un cuchillo y aparece un hueco con un calcetín anudado, que tintinea al cogerlo. Dentro hay dos monedas: los ahorros de alguno de los hermanos, que ya no va a gastarlos.

**Para el máster:** Ganan 2 monedas (se reparten al que menos tiene).

**Pregunta:** Estáis en el cuartito. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Abrimos los dos barriles de los rincones del cuartito | Abrir los dos barriles de los rincones del cuartito. | `buscar-barriles` | salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| 2 ᶜ | Levantamos la alfombra parda arrugada en el suelo del cuartito | Levantar la alfombra parda arrugada en el suelo del cuartito. | `buscar-alfombra` | salvo `buscar-alfombra` | +2 monedas. |
| 3 ᶜ | Movemos la piedra grande de la esquina de abajo a la derecha del cuartito | Mover la piedra grande de la esquina de abajo a la derecha del cuartito. | `buscar-piedra` | salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |
| 4 ᶜ | Subimos por la escalera de piedra que rodea la torre redonda, hacia la llama azul | Subir por la escalera de piedra que rodea la torre redonda, hacia la llama azul. | `torre` | siempre | Tormund y la Parca están en lo alto. |
| 5 ᶜ | Salimos a la cocina y nos sentamos a comer del guiso que humea en el hogar | Salir a la cocina y sentaros a comer del guiso que humea en el hogar. | `hogar` | salvo `hogar` | +1 de vida cada uno. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `buscar-piedra` — La piedra del rincón

*Escena* · Lugar: Almacén pequeño · Posición: x 47 %, y 58 %

Llegan desde: `almacen`, `buscar-alfombra`, `buscar-barriles`, `buscar-piedra`, `cocina-combate`, `hogar`, `torre`

**Narración** (leer en voz alta):
> Uno de vosotros abraza la piedra del rincón y la hace rodar, gruñendo por el esfuerzo. Debajo no hay más que una mancha de humedad y un cangrejo muy ofendido. La piedra, en cambio, tiene ideas propias: se balancea y vuelve a su sitio sin avisar, buscando el pie más cercano.

**Para el máster:** No hay nada. Quien movió la piedra tira d20: con 8 o menos, le aplasta el pie y pierde 1 de vida.

**Pregunta:** Estáis en el cuartito. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Abrimos los dos barriles de los rincones del cuartito | Abrir los dos barriles de los rincones del cuartito. | `buscar-barriles` | salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| 2 ᶜ | Levantamos la alfombra parda arrugada en el suelo del cuartito | Levantar la alfombra parda arrugada en el suelo del cuartito. | `buscar-alfombra` | salvo `buscar-alfombra` | +2 monedas. |
| 3 ᶜ | Movemos la piedra grande de la esquina de abajo a la derecha del cuartito | Mover la piedra grande de la esquina de abajo a la derecha del cuartito. | `buscar-piedra` | salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |
| 4 ᶜ | Subimos por la escalera de piedra que rodea la torre redonda, hacia la llama azul | Subir por la escalera de piedra que rodea la torre redonda, hacia la llama azul. | `torre` | siempre | Tormund y la Parca están en lo alto. |
| 5 ᶜ | Salimos a la cocina y nos sentamos a comer del guiso que humea en el hogar | Salir a la cocina y sentaros a comer del guiso que humea en el hogar. | `hogar` | salvo `hogar` | +1 de vida cada uno. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `torre` — Las escaleras de la torre

*Escena* · Lugar: Primer tramo de la escalera · Posición: x 19.5 %, y 55 %

Llegan desde: `almacen`, `buscar-alfombra`, `buscar-barriles`, `buscar-piedra`, `cocina-combate`, `hogar`

**Narración** (leer en voz alta):
> Subís desde la estancia de tablas hasta el rellano y empezáis la escalera de piedra que abraza la torre redonda. Los peldaños están oscuros de aceite derramado y cubiertos de escarcha azul. La escalera se pierde dando la vuelta a la torre, hacia lo alto. De allá arriba os llega un chirrido de hierro, una tos de viejo y una voz seca y hueca: «Más aceite, viejo. Que no se apague». Suena un golpe y el viejo suelta un grito.

**Para el máster:** La escalera rodea la torre y acaba en lo alto del faro, donde están la llama, Tormund y la Parca.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Subimos corriendo para que el viejo nos vea y se anime a ayudarnos, aunque ella nos oiga llegar | Subir corriendo para que el viejo os vea y se anime a ayudaros, aunque ella os oiga llegar. | `parca-carrera` | siempre | La Parca ataca primero, pero Tormund la traba con su cadena: ella pierde su segundo turno. |
| 2 | Subimos en silencio y nos asomamos a mirar antes de entrar | Subir en silencio y asomaros a mirar antes de entrar. | `ultimas-escaleras` | siempre | Pueden mirar antes de entrar. |
| 3 | Antes de subir, volvemos a la cocina a comer del guiso | Antes de subir, volver a la cocina a comer del guiso. | `hogar` | salvo `hogar` | +1 de vida cada uno. |
| 4 | Antes de subir, pasamos al cuartito del fondo de la cocina y lo registramos | Antes de subir, pasar al cuartito del fondo de la cocina y registrarlo. | `almacen` | salvo `almacen` | Búsqueda: comida y monedas. |
| 5 ᶜ | Volvemos al cuartito del fondo de la cocina y abrimos los dos barriles de sus rincones | Volver al cuartito del fondo de la cocina y abrir los dos barriles de sus rincones. | `buscar-barriles` | si `almacen`; salvo `buscar-barriles` | +1 comida y una pista de la Parca. |
| 6 ᶜ | Volvemos al cuartito del fondo de la cocina y levantamos la alfombra parda del suelo | Volver al cuartito del fondo de la cocina y levantar la alfombra parda del suelo. | `buscar-alfombra` | si `almacen`; salvo `buscar-alfombra` | +2 monedas. |
| 7 ᶜ | Volvemos al cuartito del fondo de la cocina y movemos la piedra grande de la esquina de abajo a la derecha | Volver al cuartito del fondo de la cocina y mover la piedra grande de la esquina de abajo a la derecha. | `buscar-piedra` | si `almacen`; salvo `buscar-piedra` | Nada; con 8 o menos en d20, −1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `ultimas-escaleras` — Lo alto del faro

*Escena* · Lugar: Últimas escaleras · Posición: x 5 %, y 23 %

Llegan desde: `torre`

**Narración** (leer en voz alta):
> Llegáis al último tramo y asomáis la cabeza. Lo alto del faro es una sala redonda, rodeada por un muro de piedra, con suelo de ladrillo, cuatro camas deshechas, cajas y barriles. En el centro, sobre una gran rueda de hierro, arde la llama azul alrededor de un trozo de hielo que palpita. Encadenado a la rueda, Tormund la empuja con las pocas fuerzas que le quedan. A su lado, una figura de túnica negra raída, con calavera bajo la capucha, afila una guadaña enorme. Aún no os ha visto.

**Para el máster:** La Parca no los ha visto todavía.

**Pregunta:** Aún no os ha visto. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Entramos todos juntos de frente a por la figura de la guadaña | Entrar todos juntos de frente a por la figura de la guadaña. | `parca-frente` | siempre | Sin ventaja para nadie. |
| 2 | Reptamos entre las cuatro camas para rodear a la figura de la guadaña sin que nos vea | Reptar entre las cuatro camas para rodear a la figura de la guadaña sin que os vea. | `parca-camas` | siempre | Tirada de todos: si nadie falla, atacan primero; si alguien falla, ataca primero la Parca. |
| 3 | Nos quedamos escondidos en la sombra de la escalera, esperando a que la de la guadaña baje a por aceite | Quedaros escondidos en la sombra de la escalera, esperando a que la de la guadaña baje a por aceite. | `parca-espera` | si `sabe-parca` | Los héroes atacan primero. |

### `parca-carrera` — A la carrera

*Escena* · Lugar: Últimas escaleras · Posición: x 4 %, y 26 %

Llegan desde: `torre`

**Narración** (leer en voz alta):
> Subís los peldaños de dos en dos, sin importaros el ruido. El primero que asoma arriba ve una sala redonda con cuatro camas y, en el centro, una gran rueda de hierro donde arde una llama azul alrededor de un trozo de hielo que palpita. Encadenado a ella está el viejo Tormund. Junto a la escalera os espera una figura de túnica negra raída, con una calavera bajo la capucha y la guadaña levantada. «Mi señor necesita esta luz», dice. «Nadie la apagará.» A su espalda, Tormund os ha visto y recoge en las manos un lazo de su cadena, listo para enredarle las piernas.

**Para el máster:** La Parca ataca primero al que asome. Después Tormund le enreda las piernas con la cadena: la Parca pierde su segundo turno.

**Sigue sin elegir →** `parca`

### `parca-frente` — Cara a cara

*Escena* · Lugar: Entrada a lo alto del faro · Posición: x 7 %, y 27 %

Llegan desde: `ultimas-escaleras`

**Narración** (leer en voz alta):
> Subís los últimos peldaños juntos y entráis en la sala redonda con las armas en alto. En el centro, sobre una gran rueda de hierro, arde la llama azul alrededor de un trozo de hielo que palpita. La figura de la túnica negra deja de afilar y se vuelve sin ninguna prisa. La llama azul le ilumina la calavera por dentro de la capucha. Se coloca entre vosotros y el viejo. «Mi señor necesita esta luz», dice. «Nadie la apagará.»

**Para el máster:** Sin ventaja para nadie.

**Sigue sin elegir →** `parca`

### `parca-camas` — Entre las camas

*Escena* · Lugar: Lo alto del faro, junto a las camas · Posición: x 15 %, y 40 %

Llegan desde: `ultimas-escaleras`

**Narración** (leer en voz alta):
> Os echáis al suelo y reptáis sobre el ladrillo helado, de cama en cama. Las mantas huelen a moho. La figura de la túnica negra sigue pasando la piedra por el filo, una y otra vez. Contenéis el aliento mientras cerráis el círculo a su alrededor. Tormund os ve, abre mucho los ojos y se pone a toser bien fuerte para tapar vuestro ruido.

**Para el máster:** Todos tiran d20 (con 8 o menos se falla): si nadie falla, los héroes atacan primero; si alguien falla, la Parca ataca primero a quien falló.

**Sigue sin elegir →** `parca`

### `parca-espera` — A por aceite

*Escena* · Lugar: Últimas escaleras · Posición: x 3 %, y 22 %

Llegan desde: `ultimas-escaleras`

**Narración** (leer en voz alta):
> Os apretáis contra el muro, en la sombra de la curva, y esperáis. Sin los hermanos, nadie sube aceite, y la llama empieza a temblar. La voz hueca llama dos veces. Al fin, unos pasos lentos se acercan, y con ellos un frío que escarcha los peldaños. La figura de la túnica negra pasa a vuestro lado, con la guadaña al hombro, sin mirar a la sombra.

**Para el máster:** Los héroes atacan primero.

**Sigue sin elegir →** `parca`

### `parca` — La guardiana de la llama

*Combate* · Lugar: Lo alto del faro · Posición: x 11 %, y 44 %

Llegan desde: `parca-camas` (sigue), `parca-carrera` (sigue), `parca-espera` (sigue), `parca-frente` (sigue)

**Narración** (leer en voz alta):
> La Parca se revuelve y la guadaña silba a ras de suelo. Cada vez que la llama azul late, su túnica se llena de escarcha. Detrás, Tormund tira de sus cadenas y os grita que tengáis cuidado con la hoja. El Hechicero la dejó aquí para que este fuego no se apagara nunca. Desde detrás de la rueda sale además una bruja de melena negra y capa rasgada, que alza una calavera envuelta en llamas y empieza a cantar sobre vuestras cabezas.

**Combate:** La Parca + Bruja Cazacráneos. Se queda entre los héroes y la llama; si alguien intenta liberar a Tormund, va a por él. Si subieron corriendo, la Parca pierde su segundo turno (Tormund la traba). *Despliegue:* De frente o entre las camas: la Parca delante de la rueda. A la carrera: junto a las últimas escaleras (arriba a la izquierda). Si la esperaron: en esas escaleras, de espaldas a los héroes. Tormund sigue encadenado a la rueda. La Bruja Cazacráneos canta junto a la llama.

**Tras el combate:**
> La bruja cae contra el ladrillo y la calavera que alzaba se apaga. La guadaña cae al suelo con un estruendo de hierro. La túnica se vacía y los huesos de la Parca se deshacen en escarcha. La llave de la calavera con cuernos que llevaba el ilítido abre los grilletes de Tormund, y el viejo os agarra del brazo, temblando: «La llama… hay que apagarla. Guía a la dragona hasta la costa». Alrededor de la gran rueda, sobre el ladrillo, brillan runas azules en cuadrícula que alimentan el fuego. Encima de una caja, junto al muro, hay un mapa pegado por una capa de hielo que no se suelta.

**Para el máster (tras el combate):** Tormund está libre. Para apagar la llama hay que apagar las runas (enigma). Apagar el fuego a golpes no sirve.

**Pregunta:** La llama sigue ardiendo. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Nos arrodillamos a apagar las runas azules que rodean la llama | Arrodillaros a apagar las runas azules que rodean la llama. | `runas` | siempre | Enigma: si lo resuelven, la llama se apaga sin más daño. |
| 2 ᶜ | Golpeamos con las armas el hielo que arde en el centro, para apagarlo | Golpear con las armas el hielo que arde en el centro, para apagarlo. | `llama-golpes` | salvo `llama-golpes` | No sirve de nada: al final tendrán que apagar las runas. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `llama-golpes` — El hielo no se raja

*Escena* · Lugar: La llama del faro · Posición: x 6 %, y 33 %

Llegan desde: `parca`

**Narración** (leer en voz alta):
> Descargáis las armas contra el trozo de hielo que arde en el centro de la rueda, con todas vuestras fuerzas. No se raja: cada golpe rebota con un tañido de campana y os entumece los brazos hasta el hombro. La llama azul, en cambio, se aviva con cada golpe, y la escarcha trepa por vuestras botas. Tormund os sujeta: «¡Así no! La alimentan las runas del suelo. Yo vi a la de la guadaña encenderlas una a una. Hay que apagarlas todas». No queda otra.

**Para el máster:** Golpear la llama no sirve: tienen que resolver el enigma de las runas.

**Sigue sin elegir →** `runas`

### `runas` — Las runas de la llama

*Enigma* · Lugar: La llama del faro · Posición: x 8.5 %, y 37 %

Llegan desde: `llama-golpes` (sigue), `parca`

**Narración** (leer en voz alta):
> Os arrodilláis alrededor de la gran rueda. Las runas del suelo forman una cuadrícula de cinco por cinco, y muchas brillan con luz azul. Al rozar una, se apaga o se enciende ella, y con ella las que la tocan por arriba, por abajo y por los lados. Tormund, con las manos temblando, os cuenta que la de la guadaña nunca tocaba una sin pensarlo mucho antes. Si todas quedan a oscuras, la llama morirá.

**Para el máster:** Abrid el enigma (Lights Out): solo hay tres toques de margen sobre el mínimo, y pueden señalar casillas sin tocarlas para planear. Volved a esta carta cuando lo resuelvan o se queden sin toques. Si fallan, no hay atajo: las runas solo se apagan con una ofrenda de sangre.

**Enigma** `lightsout` «Las runas de la llama». Respuesta: `—`. Si lo resuelven: Las runas se apagan una a una, la llama azul muere, el trozo de hielo cae de la rueda y el hielo que sellaba el mapa se derrite. Tormund os cuenta lo que sabe del Hechicero, del cristal y de la nave de hueso. Si fallan: Las runas se quedan encendidas y ya no responden al roce. Tormund recuerda que la de la guadaña las encendió con sangre. Solo queda una ofrenda de sangre sobre las runas.

**Pregunta:** ¿Habéis apagado todas las runas?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí: las runas están apagadas | Sí: las runas están apagadas. | `llama-apagada` | siempre | La llama muere sin más daño. |
| 2 | No: solo queda una ofrenda de sangre | No: solo queda una ofrenda de sangre. | `ofrenda-runas` | siempre | Cada héroe pierde 2 de vida (nadie baja de 1) y las runas se apagan. |

### `ofrenda-runas` — Sangre sobre el hielo

*Escena* · Lugar: La llama del faro · Posición: x 9 %, y 40 %

Llegan desde: `runas`

**Narración** (leer en voz alta):
> Las runas ya no responden: brillan, frías y burlonas, por mucho que las toquéis. Tormund se pasa la mano por la barba helada. «La vi encenderlas», susurra. «No con fuego: con sangre. La de los pobres que trajo aquí.» No queda otro camino. Pasáis un cuchillo por la palma y apoyáis la mano abierta sobre las runas, una tras otra. El hielo bebe vuestra sangre y os muerde hasta el hueso, pero runa a runa, la luz se va apagando.

**Para el máster:** Ofrenda de sangre: cada héroe pierde 2 de vida (nadie baja de 1). Sin ella, la llama no se apaga.

**Sigue sin elegir →** `llama-sangre`

### `llama-apagada` — La llama se apaga

*Escena* · Lugar: La llama del faro · Posición: x 8 %, y 34 % · Pone marcas: `llama`

Llegan desde: `runas`

**Narración** (leer en voz alta):
> La última runa se apaga. La llama azul se encoge y muere, y el trozo de hielo cae de la rueda, tan frío que humea. Lo envolvéis en una manta. Sobre la caja, el hielo del mapa se derrite y deja ver un valle, un riachuelo, un cristal azul y un camino que sale por el este. Despegáis el mapa de la Hermandad y os lo guardáis. «El de la máscara de calavera es un hechicero de otro mundo», dice Tormund. «Tiene atada a la dragona con hielo azul y, con esta llama, la traía cada noche a la costa para sacarle el aliento y guardarlo en su báculo. A mí me trajo porque de joven cuidé este faro y sé mover la rueda. Y fijaos en el de la cocina, el de piel violeta y cabeza de pulpo: no era de la Hermandad. Vigilaba al de la máscara, y el de la máscara le tenía miedo. Le oí decir que habría que dar cuenta a «los de abajo»». El viejo tose, toma aire y pone el dedo sobre el mapa. «Sin faro ya no puede llamarla: tendrá que llevarla él mismo, sujeta de la cadena. Le han clavado una cubierta sobre el lomo, como a un barco, y esa nave de hueso la cargan al este de este valle. Sus órdenes llegan por el cristal que veis aquí, en runas con números: si un número se repite en una hilera, una runa miente». Desde las montañas llega un rugido, y tras él una carcajada seca que se corta a la mitad, como si alguien la hubiera tragado.

**Para el máster:** El Hechicero se lo llevó porque de joven cuidó este faro y sabe hacer girar la rueda. Lo que sabe: el de la máscara de calavera es un Hechicero Demoníaco, amo de la Hermandad del Hueso: encadenó a la dragona Velgrima con hielo azul y usaba la luz del faro para traerla cada noche a la costa y robarle el aliento, que guarda en el orbe de su báculo. Sin faro, la llevará él mismo sujeta de la cadena: la dragona, con una cubierta sobre el lomo, es su nave de hueso. En el valle de las estribaciones hay un cristal del mismo hielo que esa cadena: por él el Hechicero manda sus órdenes a la Hermandad, escritas en runas numeradas (donde un número se repite en una hilera, una runa miente). Al este del valle carga su nave de hueso, que no es otra cosa que la propia dragona con una cubierta de tablas encima. El ilítido de la cocina (Devorador de Mentes) no era de la Hermandad: lo mandaron «los de abajo» (los Devoradores) para vigilar al Hechicero, que les tiene miedo. Tormund solo oyó eso; no sabe más. El Hechicero ya sabe quiénes son.

**Pregunta:** La llama azul se ha apagado. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Bajamos del faro con Tormund hasta nuestra barca y volvemos a la taberna | Bajar del faro con Tormund hasta vuestra barca y volver a la taberna. | `fin` | siempre |  |
| 2 ᶜ | Examinamos el hierro al pie de la gran rueda, donde ardía la llama | Examinar el hierro al pie de la gran rueda, donde ardía la llama. | `grabado` | salvo `grabado` | Pista del villano. |
| 3 ᶜ | Nos asomamos por encima del muro del faro a mirar hacia las montañas | Asomaros por encima del muro del faro a mirar hacia las montañas. | `mirador` | salvo `mirador` | Ven el brillo del cristal de las estribaciones y una sombra sobre el glaciar. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `llama-sangre` — La llama se apaga

*Escena* · Lugar: La llama del faro · Posición: x 8 %, y 34 % · Pone marcas: `llama`

Llegan desde: `ofrenda-runas` (sigue)

**Narración** (leer en voz alta):
> Con la última gota se apaga la última runa. Os escuece la palma, pero la llama muere y el trozo de hielo cae de la rueda. Lo envolvéis en una manta. Sobre la caja, el hielo del mapa se derrite y deja ver un valle, un riachuelo, un cristal azul y un camino que sale por el este. Despegáis el mapa de la Hermandad y os lo guardáis. «El de la máscara de calavera es un hechicero de otro mundo», dice Tormund. «Tiene atada a la dragona con hielo azul y, con esta llama, la traía cada noche a la costa para sacarle el aliento y guardarlo en su báculo. A mí me trajo porque de joven cuidé este faro y sé mover la rueda. Y fijaos en el de la cocina, el de piel violeta y cabeza de pulpo: no era de la Hermandad. Vigilaba al de la máscara, y el de la máscara le tenía miedo. Le oí decir que habría que dar cuenta a «los de abajo»». El viejo tose, toma aire y pone el dedo sobre el mapa. «Sin faro ya no puede llamarla: tendrá que llevarla él mismo, sujeta de la cadena. Le han clavado una cubierta sobre el lomo, como a un barco, y esa nave de hueso la cargan al este de este valle. Sus órdenes llegan por el cristal que veis aquí, en runas con números: si un número se repite en una hilera, una runa miente». Desde las montañas llega un rugido, y tras él una carcajada seca que se corta a la mitad, como si alguien la hubiera tragado.

**Para el máster:** El Hechicero se lo llevó porque de joven cuidó este faro y sabe hacer girar la rueda. Lo que sabe: el de la máscara de calavera es un Hechicero Demoníaco, amo de la Hermandad del Hueso: encadenó a la dragona Velgrima con hielo azul y usaba la luz del faro para traerla cada noche a la costa y robarle el aliento, que guarda en el orbe de su báculo. Sin faro, la llevará él mismo sujeta de la cadena: la dragona, con una cubierta sobre el lomo, es su nave de hueso. En el valle de las estribaciones hay un cristal del mismo hielo que esa cadena: por él el Hechicero manda sus órdenes a la Hermandad, escritas en runas numeradas (donde un número se repite en una hilera, una runa miente). Al este del valle carga su nave de hueso, que no es otra cosa que la propia dragona con una cubierta de tablas encima. El ilítido de la cocina (Devorador de Mentes) no era de la Hermandad: lo mandaron «los de abajo» (los Devoradores) para vigilar al Hechicero, que les tiene miedo. Tormund solo oyó eso; no sabe más. El Hechicero ya sabe quiénes son.

**Pregunta:** La llama azul se ha apagado. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Bajamos del faro con Tormund hasta nuestra barca y volvemos a la taberna | Bajar del faro con Tormund hasta vuestra barca y volver a la taberna. | `fin` | siempre |  |
| 2 ᶜ | Examinamos el hierro al pie de la gran rueda, donde ardía la llama | Examinar el hierro al pie de la gran rueda, donde ardía la llama. | `grabado` | salvo `grabado` | Pista del villano. |
| 3 ᶜ | Nos asomamos por encima del muro del faro a mirar hacia las montañas | Asomaros por encima del muro del faro a mirar hacia las montañas. | `mirador` | salvo `mirador` | Ven el brillo del cristal de las estribaciones y una sombra sobre el glaciar. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `grabado` — La calavera y la cadena

*Escena* · Lugar: Pie de la gran rueda · Posición: x 9 %, y 39 %

Llegan desde: `grabado`, `llama-apagada`, `llama-sangre`, `mirador`

**Narración** (leer en voz alta):
> Os agacháis junto al pie de la gran rueda, ahora a oscuras. En el hierro hay un grabado reciente, rayado con saña: una figura de túnica larga y máscara de calavera con cuernos que sostiene un báculo en una mano y, en la otra, una cadena atada al cuello de un dragón. Debajo, alguien ha vuelto a tallar al dragón: es todo costillas, con las alas abiertas y una cubierta de barco atada sobre el lomo. Es la misma calavera con cuernos de la llave de hierro que llevaba el ilítido. El viejo la mira y escupe al suelo: «Ese. Ese es el que me trajo».

**Para el máster:** Si en el capítulo I encontraron la moneda helada, es la misma calavera. Pista del villano: el Hechicero sujeta a Velgrima con una cadena de hielo y quiere usarla como nave de hueso (capítulos III y IV).

**Pregunta:** La llama azul se ha apagado. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Bajamos del faro con Tormund hasta nuestra barca y volvemos a la taberna | Bajar del faro con Tormund hasta vuestra barca y volver a la taberna. | `fin` | siempre |  |
| 2 ᶜ | Examinamos el hierro al pie de la gran rueda, donde ardía la llama | Examinar el hierro al pie de la gran rueda, donde ardía la llama. | `grabado` | salvo `grabado` | Pista del villano. |
| 3 ᶜ | Nos asomamos por encima del muro del faro a mirar hacia las montañas | Asomaros por encima del muro del faro a mirar hacia las montañas. | `mirador` | salvo `mirador` | Ven el brillo del cristal de las estribaciones y una sombra sobre el glaciar. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `mirador` — Tierra adentro

*Escena* · Lugar: Muro de lo alto del faro · Posición: x 3 %, y 46 %

Llegan desde: `grabado`, `llama-apagada`, `llama-sangre`, `mirador`

**Narración** (leer en voz alta):
> Os asomáis por encima del muro que rodea lo alto del faro. El viento helado os empuja la cara. Sin la luz azul, la niebla del mar empieza a deshacerse en jirones, y por primera vez veis la costa entera, con el humo de las chimeneas del pueblo a lo lejos. Tierra adentro, al pie de las montañas, algo brilla entre los pinos con un resplandor frío y azul, justo donde el mapa dibuja el cristal. Y más arriba, sobre el glaciar, se mueve una forma enorme del color del hueso viejo, con alas grises y una figura pequeña y oscura en pie sobre su cuello y una luz roja en la mano.

**Para el máster:** Ven el brillo del cristal de las estribaciones (capítulo III) y, a lo lejos, a Velgrima con el Hechicero encima.

**Pregunta:** La llama azul se ha apagado. ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Bajamos del faro con Tormund hasta nuestra barca y volvemos a la taberna | Bajar del faro con Tormund hasta vuestra barca y volver a la taberna. | `fin` | siempre |  |
| 2 ᶜ | Examinamos el hierro al pie de la gran rueda, donde ardía la llama | Examinar el hierro al pie de la gran rueda, donde ardía la llama. | `grabado` | salvo `grabado` | Pista del villano. |
| 3 ᶜ | Nos asomamos por encima del muro del faro a mirar hacia las montañas | Asomaros por encima del muro del faro a mirar hacia las montañas. | `mirador` | salvo `mirador` | Ven el brillo del cristal de las estribaciones y una sombra sobre el glaciar. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `fin` — Un faro a oscuras

*Fin* · Lugar: De vuelta a la barca · Posición: x 73 %, y 96 %

Llegan desde: `grabado`, `llama-apagada`, `llama-sangre`, `mirador`

**Narración** (leer en voz alta):
> Bajáis del faro con Tormund apoyado en vuestros hombros y el trozo de hielo envuelto en su manta. Deshacéis el camino: las escaleras de la torre, la casa, la escalera de madera, el camino del sur, la cornisa de musgo, la roca alargada y el puente de palos, pasando al viejo de mano en mano. La barca os espera donde la dejasteis. Remáis de vuelta sin niebla: el mar está gris y tranquilo, y a vuestra espalda el faro se queda a oscuras por primera vez en muchas noches. Lleváis al viejo a la taberna, donde le dan sopa caliente y a vosotros vino. Mañana seguiréis el mapa de la Hermandad hacia las estribaciones: hay que alcanzar a la dragona antes de que levante el vuelo convertida en nave.

**Para el máster:** Si en el mapa I pidieron prestado a Zorvan, cobra al volver a la taberna: el doble de lo prestado. Si no pagan, los precios suben un 100 % lo que resta de la partida.

**Fin del capítulo** (la carta añade la vuelta a la taberna: resumen del botín y compras; en la taberna no se dan monedas).

### `roca-media-sin-fardo` — La roca alargada

*Escena* · Lugar: Roca alargada, en mitad del canal · Posición: x 67 %, y 50 %

Llegan desde: `mastil`

**Narración** (leer en voz alta):
> Os descolgáis del final del palo y caéis sobre la roca alargada, resbaladiza como el lomo de un pez. De un lado, la pared del acantilado, a un buen salto, con sus muescas talladas. Del otro, entre las tablas rotas que flotan, ya solo flotan astillas y espuma.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Saltamos a la izquierda, a la pared del cabo, y subimos por las muescas | Saltar a la izquierda, a la pared del cabo, y subir por las muescas. | `cornisa` | siempre | Arriba está la cornisa de musgo, junto a la casa. |
| 2 ᶜ | Volvemos atrás hasta la barca, vamos a la popa, la mitad del timón, y bajamos a registrar su bodega | Volver atrás hasta la barca, ir a la popa, la mitad del timón, y bajar a registrar su bodega. | `bodega-tras` | salvo `bodega` | Cofre oculto y la contraseña de la cocina del faro. |
| 3 ᶜ | Volvemos atrás hasta la barca y vamos a la roca pelada del sur, junto a donde entramos, a registrarla | Volver atrás hasta la barca e ir a la roca pelada del sur, junto a donde entrasteis, a registrarla. | `roca` | salvo `roca` | En la punta de la roca hay un cofre oculto. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

## Cofres del mapa

| id | Nivel | Se ve | Dónde |
|---|---|---|---|
| `roca` | 2 | oculto | Encajado en una hendidura, en la punta de la roca grande del sur |
| `bodega` | 3 | oculto | Bajo una lona, tras el último tonel de la bodega de la popa |
| `corsario` | 2 | a la vista | El cofre sobre el que se sienta el capitán, en la roca grande del norte |
| `torno` | 3 | a la vista | El baúl de farero encadenado al torno de la tarima, a la derecha de la torre |

## Eventos opcionales

Cuelgan de las escenas que indican como una opción más y al acabar devuelven al grupo a esa escena.

### 🗯️ `corsario` — Las patrañas del capitán

Aparece en: `pecio-combate`, `bodega-tras`, `mastil`, `roca` · Condición: si `muelle` · Opción: «Alguien cuenta hazañas a gritos desde la roca grande del norte: vamos en la barca a ver quién es» (se lee: «Alguien cuenta hazañas a gritos desde la roca grande del norte: ir en la barca a ver quién es.») · Posición: x 72 %, y 5 % · Empieza en `arrimar`

#### `corsario.arrimar` — El capitán sin barco (PNJ: barbanegra-el-corsario)
> Arrimáis la barca a la roca. Un hombre de barba negra larguísima está sentado a horcajadas sobre un cofre, contando sus hazañas a gritos a las dos mitades del barco. «Era mío. Los del hueso me echaron a mi propia roca para meter su aceite. ¿Queréis lo que guardo? Os cuento tres hazañas. Decidme cuáles son verdad y cuáles patraña».

**Para el máster:** Verdad o patraña: el capitán cuenta tres hazañas y el grupo decide cada una. Sin tiradas: con dos aciertos o más ganan.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Aceptamos el reto: verdad o patraña | `duelo` | siempre | El grupo contra el máster: tres hazañas. |
| Le dejamos gritando y volvemos a la barca | `apartarse` | siempre |  |

#### `corsario.apartarse` — Otro día
> Empujáis la roca con el remo. El capitán se pone de pie sobre el cofre y os grita que os vais a perder las mejores hazañas de todos los mares. «¡Huid, huid, marineros de charco! Aquí estaré cuando os pique la curiosidad». Volvéis por donde habéis venido.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `corsario.duelo` — Verdad o patraña
> El capitán se acomoda sobre el cofre, se atusa la barba y levanta un dedo. «Primera: pasé tres días sobre un témpano en mitad del mar y no me morí de sed, porque me bebí el propio témpano». Levanta otro. «Segunda: yo fui hijo único, y esta cicatriz de la oreja me la hizo mi hermano de un mordisco». Y un tercero. «Tercera: llevé mi barco hacia donde nacía el viento, de cara a él, sin tocar un solo remo». Cruza los brazos. «¿Verdad o patraña?».

**Para el máster:** Respuestas: 1) VERDAD: el hielo viejo del mar suelta la sal y se puede beber. 2) PATRAÑA: si era hijo único no tenía hermano. 3) VERDAD: un velero avanza contra el viento haciendo zigzag. El grupo responde las tres antes de que digáis las soluciones. Ganan con dos aciertos o más.

**Pregunta:** ¿Cuántas habéis acertado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hemos acertado dos o las tres | `libre` | siempre |  |
| Hemos acertado una o ninguna | `derrota` | siempre |  |

#### `corsario.derrota` — Remojón de cortesía
> El capitán suelta una carcajada y os explica, una por una, en qué os ha pillado. Para celebrarlo, le planta una bota en el pecho a quien tiene más cerca y lo manda al agua helada. Luego se sienta otra vez sobre su cofre, muy satisfecho. «Con algo de comer en el estómago, quizá me sienta generoso».

**Para el máster:** El héroe más cercano al capitán pierde 1 de vida.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Le damos comida o bebida de nuestra mochila a cambio del cofre | `libre` | siempre | Gastan 1 comida o 1 bebida. Solo si la tienen. |
| Le dejamos con su victoria y nos vamos | `adios` | siempre |  |

#### `corsario.libre` — El cofre del capitán (abre el cofre `corsario`)
> El capitán se rasca la barba un buen rato y luego suelta una carcajada que espanta a las gaviotas. Se levanta del cofre, aprieta a la vez dos herrajes y la tapa cede. «Trato es trato. Y aún me falta algo: la botella de ron que perdí entre las tablas rotas. El que me la traiga cobra en plata».

**Para el máster:** Cofre (nivel 2): abridlo ahora en la pestaña Cofres («Gris mediano»).

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Buscamos su botella de ron entre las tablas rotas, para cobrar la plata que promete | `buscar` | siempre | Tirada d20: 11 o más la encuentran. Si no, quien busca pierde 1 de vida. |
| Nos despedimos y volvemos a lo nuestro | `adios` | siempre |  |

#### `corsario.buscar` — Entre las tablas
> Remáis hasta el hueco entre las dos mitades del barco. Las tablas rotas suben y bajan, chocan unas con otras y esconden cuerdas, astillas y espuma. Uno de vosotros se tumba en la punta de la barca y mete los brazos en el agua helada, tanteando por debajo de la madera.

**Para el máster:** Quien busca tira un d20.

**Pregunta:** ¿Qué dice el dado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Sacamos 11 o más | `ron` | siempre |  |
| Sacamos 10 o menos | `chapuzon` | siempre |  |

#### `corsario.ron` — Plata de capitán (+2 monedas)
> Los dedos tropiezan con una cuerda y, al final, una botella lacrada. El capitán la abraza como a un hijo y saca de la faja dos monedas. Luego baja la voz. «Y oíd: hace unas noches vi un círculo negro en lo alto del faro, y desde entonces allí arriba tose un viejo». Volvéis por donde habéis venido.

**Para el máster:** Ganan 2 monedas (al que menos tiene). El viejo es Tormund.

↩ **Vuelve** a la escena de la que salieron.

#### `corsario.chapuzon` — Al agua
> La tabla en la que os apoyáis se da la vuelta y quien buscaba acaba en el agua helada. De la botella, ni rastro. A lo lejos, el capitán os grita que hasta para ahogaros sois torpes. Subís al compañero a la barca, tiritando, y volvéis por donde habéis venido.

**Para el máster:** Quien buscaba pierde 1 de vida. No hay monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `corsario.adios` — Hasta la vista
> Soltáis la barca de la roca y remáis de vuelta por donde habéis venido. A vuestra espalda, el capitán se pone en pie sobre la piedra y os grita que sois los peores marineros que ha visto en su vida, y que ojalá volváis vivos para contárselo.

↩ **Vuelve** a la escena de la que salieron.

### 🤝 `zorro` — Las tres bolsas del ladrón

Aparece en: `engendro`, `guarida` · Condición: siempre · Opción: «Alguien se esconde entre las rocas del sur: retrocedemos a ver quién es» (se lee: «Alguien se esconde entre las rocas del sur: retroceder a ver quién es.») · Posición: x 36 %, y 96 % · Empieza en `pillado`

#### `zorro.pillado` — Pillado con las manos llenas (PNJ: rufo-el-zorro)
> Dobláis hacia el ruido y os dais de bruces con un zorro de gabardina abierta que aprieta tres bolsas contra el pecho. Da un brinco. «¡Bajad la voz! Se las acabo de quitar al ilítido de la cocina. Si no gritáis ni me delatáis, vamos a medias. Pero abrirla os toca a vosotros».

**Para el máster:** Rufo no ataca. Si intentan quitarle todo, huye con las bolsas.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Aceptamos el trato: abrimos nosotros una de sus bolsas y repartimos lo que haya | `bolsas` | siempre |  |
| Le agarramos de la gabardina para quedarnos con todo | `tiron` | siempre |  |
| No queremos líos con él, por ahora | `pasar` | siempre |  |

#### `zorro.tiron` — La gabardina vacía
> Cerráis el puño sobre la gabardina y tiráis. Os quedáis con la gabardina. El zorro, en mangas de camisa, salta entre las rocas con sus tres bolsas y os dedica una reverencia desde lo alto. En un bolsillo olvidado encontráis un trozo de queso duro, que algo es algo.

**Para el máster:** Ganan 1 comida. No hay monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `zorro.pasar` — Cada uno a lo suyo
> Levantáis las manos y le dejáis paso. El zorro os mira con desconfianza, retrocede hasta unos tablones caídos y se acurruca detrás, abrazado a sus bolsas. «Aquí me quedo hasta que se calme la cosa. La oferta sigue en pie». Volvéis a lo vuestro.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `zorro.bolsas` — Tres bolsas y tres carteles
> El zorro se agacha detrás de los tablones y alinea las tres bolsas, cada una con su cartel. «Así las marca el ilítido: dos llevan trampa, y solo un cartel dice la verdad. Por eso no las he abierto». La roja dice: «La plata está aquí». La parda: «La plata no está aquí». La negra: «La plata no está en la roja».

**Para el máster:** Respuesta (no la digáis): la parda. Es la única con la que solo un cartel dice la verdad (el de la negra). Las otras dos tienen trampa.

**Pregunta:** ¿Qué bolsa abrís?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Abrimos la bolsa roja, la del cartel «La plata está aquí» | `trampa` | siempre |  |
| Abrimos la bolsa parda, la del cartel «La plata no está aquí» | `plata` | siempre |  |
| Abrimos la bolsa negra, la del cartel «La plata no está en la roja» | `trampa` | siempre |  |
| No tocamos ninguna bolsa y seguimos nuestro camino | `negarse` | siempre |  |

#### `zorro.trampa` — Polvo de hueso
> Al deshacer el nudo salta un muelle y una nube de polvo de hueso os quema la mano y los ojos. Dentro no hay más que guijarros. El zorro mira las otras dos bolsas, decide que no quiere saber nada de ellas, las tira entre las rocas y se escabulle sin despedirse.

**Para el máster:** Quien abrió la bolsa pierde 2 de vida. No ganan nada.

↩ **Vuelve** a la escena de la que salieron.

#### `zorro.plata` — A medias (+3 monedas)
> El nudo cede sin ningún chasquido y sobre la piedra caen seis monedas. El zorro las cuenta dos veces, suspira como si le arrancaran un diente y os empuja la mitad. «Lo pactado. Y las otras bolsas, que las abra su dueño». Desaparece entre las rocas, silbando muy bajito.

**Para el máster:** Ganan 3 monedas (se reparten al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `zorro.negarse` — Cada uno por su lado
> Decidís que ya hay bastantes trampas en este cabo y apartáis las manos. El zorro recoge sus tres bolsas, las sopesa una por una y se las guarda en la gabardina con cara de pena. «Gracias por no gritar, al menos». Se aleja entre las rocas sin hacer ruido.

↩ **Vuelve** a la escena de la que salieron.

### 👅 `cocinero` — El trabalenguas del cocinero

Aparece en: `cocina-combate`, `hogar`, `almacen`, `buscar-barriles`, `buscar-alfombra`, `buscar-piedra` · Condición: siempre · Opción: «Un saco estornuda en la cocina: vamos a ver qué esconde» (se lee: «Un saco estornuda en la cocina: ir a ver qué esconde.») · Posición: x 35 %, y 80 % · Empieza en `saco`

#### `cocinero.saco` — El saco que tiembla (PNJ: ramiro-el-cocinero)
> Destapáis el saco grande y asoma un gorro alto seguido de un cucharón que os apunta a la nariz. Un cocinero cubierto de harina os mira con terror. «¿Sois de los del hueso? ¡Demostrad que no! Esos brutos no saben decir esto tres veces seguidas sin morderse la lengua». Y lo suelta de corrido: «Pepe Pecas pica papas con un pico, con un pico pica papas Pepe Pecas».

**Para el máster:** Trabalenguas en la mesa: «Pepe Pecas pica papas con un pico, con un pico pica papas Pepe Pecas» Un jugador lo dice tres veces seguidas y deprisa; el máster decide si se ha trabado. No hay tirada.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Uno de nosotros repite el trabalenguas tres veces | `turno` | siempre |  |
| Le decimos que su capitán, el de la roca del norte, nos ha dado su cofre | `noticia` | si `corsario.libre` |  |
| Volvemos a taparlo con el saco, por ahora | `luego` | siempre |  |

#### `cocinero.luego` — De vuelta al saco
> Le bajáis el saco sobre el gorro con mucha delicadeza. Desde dentro, el cocinero declara que no piensa salir hasta que alguien le demuestre con la lengua que es persona decente, y que mientras tanto agradecería menos corrientes de aire. Volvéis a lo que estabais haciendo.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `cocinero.turno` — Tres veces seguidas
> El cocinero se cruza de brazos, con el cucharón bajo el sobaco, y marca el ritmo con el pie. Uno de vosotros toma aire. Los demás aprietan los labios. Basta una sílaba fuera de sitio para que el cucharón entre en combate.

**Para el máster:** Escuchad el trabalenguas tres veces.

**Pregunta:** ¿Ha salido limpio?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Lo ha dicho sin trabarse | `bien` | siempre |  |
| Se ha trabado | `mal` | siempre |  |

#### `cocinero.mal` — Cucharonazo
> A la segunda vuelta las papas se convierten en otra cosa y el cucharón cae sin piedad. El cocinero os mira muy ofendido, con el arma en alto. «Esa boca es de bruto. Que pruebe otro, y despacio no vale».

**Para el máster:** Quien se trabó pierde 1 de vida. Queda un último intento, con otro jugador.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Lo intenta otro de nosotros | `turno2` | siempre |  |
| Nos rendimos y le dejamos en paz | `adios` | siempre |  |

#### `cocinero.turno2` — La última oportunidad
> El segundo valiente se frota la mandíbula, mueve la lengua en círculos y mira el cucharón de reojo. El cocinero vuelve a marcar el ritmo con el pie, esta vez más deprisa, porque le ha cogido el gusto.

**Para el máster:** Último intento.

**Pregunta:** ¿Ha salido limpio?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Lo ha dicho sin trabarse | `bien` | siempre |  |
| También se ha trabado | `negado` | siempre |  |

#### `cocinero.bien` — Persona decente (+2 monedas)
> El cocinero baja el cucharón, emocionado. «Con esa lengua no se puede ser mala gente». Mete el brazo hasta el hombro en el saco de la harina y saca un cacharrito de barro. «Los ahorros de Grom. Se creía que nadie miraría ahí. A mí me deben tres guisos».

**Para el máster:** Ganan 2 monedas (al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `cocinero.negado` — Ni una miga
> El cocinero niega con la cabeza, muy triste, se mete de nuevo en su saco y se lo ata por dentro. Desde ahí os informa de que lo que guarda no es para gente que no sabe hablar, y de que la harina está muy calentita.

**Para el máster:** No hay monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `cocinero.noticia` — Gente del capitán (+2 monedas)
> El cocinero se queda mudo, se suena la nariz con el gorro y suelta el cucharón. «Si el capitán os ha dado su cofre, sois de casa». Mete el brazo en el saco de la harina y saca un cacharrito de barro. «Los ahorros de Grom. Decidle al capitán que sigo vivo».

**Para el máster:** Ganan 2 monedas (al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `cocinero.adios` — Con la boca a salvo
> Levantáis las manos: ya habéis tenido bastante cucharón. El cocinero asiente con dignidad, se sacude la harina y se mete otra vez en su saco. «Practicad», os aconseja antes de desaparecer del todo.

↩ **Vuelve** a la escena de la que salieron.

### 🧠 `torno` — El baúl del farero

Aparece en: `torre`, `llama-apagada`, `llama-sangre`, `grabado`, `mirador` · Condición: siempre · Opción: «Hay un baúl encadenado a un torno, junto a la torre: vamos a por él» (se lee: «Hay un baúl encadenado a un torno, junto a la torre: ir a por él.») · Posición: x 26 %, y 35 % · Empieza en `borde`

#### `torno.borde` — La tarima del torno
> Desde la escalera de piedra se llega de un salto corto a la tarima donde los fareros izaban la carga. Encadenado al torno hay un baúl forrado de lona embreada, con las esquinas de latón: alguien rajó la lona y no se atrevió a seguir. La manivela del torno está suelta y tiembla: una sola mano no la sujetaría. Las tablas están grises y blandas de sal, y entre ellas silba el viento.

**Para el máster:** Pasar uno solo es seguro, pero hay un único intento con el candado. Saltar varios rompe una tabla (−2 de vida cada uno que salte), pero sujetan la manivela y tienen dos intentos. Si vienen antes del último combate, la Parca oye ruidos pero no se aparta de la llama.

**Pregunta:** ¿Cómo vais a por el cofre?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Pasa uno solo, atado con una cuerda y tanteando las tablas, sin que nadie se haga daño | `candado` | siempre | Sin daño; un solo intento con el candado. |
| Saltamos varios a la vez, aunque las tablas puedan romperse, para sujetar entre todos la manivela | `crujido` | siempre | Cada uno que salte pierde 2 de vida; dos intentos con el candado. |
| Dejamos el cofre y volvemos a la escalera | `atras` | siempre |  |

#### `torno.atras` — Mejor no
> Miráis las tablas, miráis la caída entre las rocas y decidís que el cofre puede esperar. Volvéis a la escalera de la torre y regresáis a donde estabais. A vuestra espalda, el torno rechina con el viento, como si os llamara.

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

#### `torno.crujido` — Demasiado peso
> Caéis varios sobre la tarima y la madera podrida no lo aguanta: una tabla se parte y las piernas se os hunden entre astillas. Salís arrastrándoos, arañados y sin aliento, hasta los tablones firmes que rodean el torno. Varias manos agarran la manivela y la dejan clavada. Mientras la sujetéis, el torno no podrá castigar el primer error.

**Para el máster:** Cada héroe que saltó pierde 2 de vida. A cambio tienen dos intentos con el candado.

**Sigue →** `candado-sujeto`

#### `torno.candado` — El candado de letras
> La cadena del cofre está enrollada en el torno y cerrada con un candado de tres anillas con letras. En una tablilla clavada al torno hay unas palabras pintadas con brea: «Mi marca está en el candado de mi almacén y en la llave que lo abre, para que nadie dude de quién son. Nombradla con una sola palabra, una letra en cada anilla, y el cofre es vuestro. Errad, y el torno os cobrará». Las anillas giran duras, heladas.

**Para el máster:** Respuesta (no la digáis): PEZ, el sello de Tormund (lo vieron en el candado y la llave del almacén, capítulo I). La mesa dice una sola palabra, sin pistas; si preguntan a Tormund, solo dice: «Lo habéis tenido en las manos».

**Pregunta:** Decid en voz alta vuestra palabra. ¿Habéis acertado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hemos acertado la palabra | `abierto` | siempre |  |
| Hemos fallado la palabra | `latigazo` | siempre |  |

#### `torno.latigazo` — El torno cobra
> Algo salta dentro del torno. La manivela, suelta de golpe, gira como un molino y golpea la mano que tocaba el candado antes de trabarse otra vez. El candado no cede. Queda la fuerza bruta: partir la cadena a golpes, aunque el torno vuelva a soltar su latigazo.

**Para el máster:** Quien tocó el candado pierde 1 de vida.

**Pregunta:** ¿Qué hacéis?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Partimos la cadena a golpes aunque el torno se suelte otra vez | `golpes` | siempre | El que golpea pierde 3 de vida y consiguen el cofre. |
| Desistimos y volvemos a la escalera de la torre | `desistir` | siempre |  |

#### `torno.golpes` — A golpes
> Un golpe, otro, un tercero. La cadena salta en dos y la manivela, libre, da una vuelta salvaje y alcanza de lleno a quien golpeaba, que sale rodando por las tablas. Se levanta dolorido, pero el cofre ya no está atado a nada.

**Para el máster:** Quien golpeó la cadena pierde 3 de vida.

**Sigue →** `abierto`

#### `torno.abierto` — El cofre del torno (abre el cofre `torno`)
> La cadena resbala del torno y cae sobre las tablas. Arrastráis el cofre hasta el borde firme y forzáis la tapa, tiesa de sal. Cuando termináis, volvéis de un salto a la escalera de la torre y regresáis a donde estabais.

**Para el máster:** Cofre (nivel 3): abridlo ahora en la pestaña Cofres («Gris grande»).

↩ **Vuelve** a la escena de la que salieron.

#### `torno.desistir` — El cofre se queda
> Os miráis la mano dolorida y miráis el torno, que parece esperar otra víctima. Ya basta. Volvéis de un salto a la escalera de la torre y regresáis a donde estabais. El cofre se queda encadenado en la tarima, para quien tenga más cabeza.

↩ **Vuelve** a la escena de la que salieron.

#### `torno.candado-sujeto` — El candado de letras, con la manivela sujeta
> La cadena del cofre está enrollada en el torno y cerrada con un candado de tres anillas con letras. En una tablilla clavada al torno hay unas palabras pintadas con brea: «Mi marca está en el candado de mi almacén y en la llave que lo abre, para que nadie dude de quién son. Nombradla con una sola palabra, una letra en cada anilla, y el cofre es vuestro. Errad, y el torno os cobrará». Vuestras manos aguantan la manivela: tenéis dos intentos.

**Para el máster:** Respuesta (no la digáis): PEZ, el sello de Tormund. Primer intento: la mesa dice una sola palabra, sin pistas.

**Pregunta:** Decid en voz alta vuestra palabra. ¿Habéis acertado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hemos acertado la palabra | `abierto` | siempre |  |
| Hemos fallado la palabra | `candado-segundo` | siempre |  |

#### `torno.candado-segundo` — El segundo intento
> El candado no cede. La manivela da un tirón furioso, pero vuestras manos la aguantan, temblando. Las anillas siguen ahí, heladas, esperando otra palabra. No podréis sujetarla mucho más: es el último intento.

**Para el máster:** Respuesta (no la digáis): PEZ. Último intento; si fallan, la manivela se suelta.

**Pregunta:** Decid en voz alta vuestra palabra. ¿Habéis acertado?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Hemos acertado la palabra | `abierto` | siempre |  |
| Hemos fallado la palabra | `latigazo` | siempre |  |

### 🍬 `plata` — El dulce de los ahogados

Aparece en: `parca`, `llama-apagada`, `llama-sangre`, `grabado`, `mirador` · Condición: siempre · Opción: «Una lata escarchada asoma entre las cajas, en lo alto del faro: miramos qué guarda» (se lee: «Una lata escarchada asoma entre las cajas, en lo alto del faro: mirar qué guarda.») · Posición: x 17 %, y 23 % · Empieza en `lata`

#### `plata.lata` — La lata escarchada
> Entre las cajas apiladas contra el muro hay una lata abollada, cubierta de escarcha. Dentro, sobre un trapo, queda un solo dulce negro. En la tapa, grabado: «Quien trague la amargura de los que no volvieron, cobrará su paga». Tormund habla sin mirarla. «Los hermanos obligaban a probarlo a quien quería parte de lo que sacaban a los ahogados, y se reían de la cara que ponía».

**Para el máster:** Cada jugador tira un d20 y el número más bajo come de verdad un dulce muy amargo (si no tenéis, una rodaja de limón). 30 segundos en la boca: 3 monedas. Si lo escupe: −1 de vida. Antes de jugar: preguntad por alergias o problemas de estómago, dejad claro que quien salga puede negarse y tened agua o leche a mano.

**Pregunta:** ¿Aceptáis el reto?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Aceptamos: cada uno tira un dado y quien saque el número más bajo se come el dulce | `amargo` | siempre | d20 cada jugador. |
| Cerramos la lata y la dejamos entre las cajas, de momento | `quietos` | siempre |  |

#### `plata.amargo` — Treinta segundos
> Los dados ruedan sobre la tapa de una caja. Quien ha sacado el número más bajo coge el dulce con dos dedos y lo mira largo rato. Tiene que aguantarlo en la boca mientras los demás cuentan en voz alta hasta treinta, sin escupirlo. Todavía puede negarse, y nadie dirá nada.

**Para el máster:** Antes de jugar: preguntad por alergias o problemas de estómago, dejad claro que quien salga puede negarse y tened agua o leche a mano. Contad hasta treinta.

**Pregunta:** ¿Cómo acaba la prueba?

| Opción | Va a | Condición | Nota |
|---|---|---|---|
| Aguanta los treinta segundos sin escupirlo | `paga` | siempre | 3 monedas. |
| Lo escupe antes de tiempo | `escupe` | siempre | Pierde 1 de vida. |
| Prefiere no probarlo: cerramos la lata | `quietos` | siempre | Sin castigo. |

#### `plata.paga` — La paga amarga (+3 monedas)
> Treinta. Con la cara retorcida y los ojos llorando, abre la boca para enseñar que lo ha conseguido. Dentro de la lata algo hace clic: el fondo se levanta y debajo del trapo aparecen tres monedas, limpias de escarcha. Tormund asiente. «Hacía mucho que nadie se las ganaba».

**Para el máster:** Ganan 3 monedas (al que menos tiene).

↩ **Vuelve** a la escena de la que salieron.

#### `plata.escupe` — Demasiado amargo
> El dulce sale disparado contra la nieve. La amargura se le queda pegada a la garganta, le revuelve las tripas y le dobla las rodillas. La lata se cierra sola de un golpe, con un chasquido seco, y por más que tiráis de la tapa no hay quien la abra.

**Para el máster:** Quien lo probó pierde 1 de vida. Sin monedas.

↩ **Vuelve** a la escena de la que salieron.

#### `plata.quietos` — La lata cerrada
> Cerráis la lata y la dejáis entre las cajas. Tormund suelta el aire que llevaba guardado. «Nadie os lo va a reprochar. Ahí va a seguir, por si cambiáis de idea».

↩ **Vuelve** a la escena de la que salieron (se puede repetir).

