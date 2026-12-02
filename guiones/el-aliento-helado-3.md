<!-- GENERADO con `make guiones` desde public/mapas/guiones/el-aliento-helado-3.json. NO EDITAR: los cambios se hacen en el JSON. -->
# El Aliento Helado · Capítulo III: El Cristal de la Escarcha

> **Fuente única:** `public/mapas/guiones/el-aliento-helado-3.json` (la app la carga tal cual). Esquema y flujo de trabajo: `guiones/LEEME.md`.
> Mapa: `public/mapas/imagenes/estribaciones.webp` · Validar: `make validar-guion CAMPANA=el-aliento-helado CAPITULO=3`

**Objetivo:** Seguir el camino del mapa de la Hermandad por las estribaciones hasta el cristal azul, descubrir dónde baja la nave de hueso y abrirse paso hasta el paso del este.

**Cómo es el mapa:** Ladera nevada de las estribaciones vista desde arriba, partida por riscos de roca oscura. Un arroyo de agua azul, con los bordes helados, baja del norte y cruza el mapa haciendo una S: arriba corre por x≈33-42 y allí el agua salta blanca y rápida entre piedras (y≈12-17); entre y≈20 y y≈55 corre hondo por x≈25-38; luego tuerce al sudeste hasta x≈45 en el borde sur. Entre y≈70 y y≈80 (x≈40-46) el agua corre baja y blanca sobre piedras planas: es el único sitio por donde se puede vadear. OESTE DEL ARROYO: arriba, un risco largo (y≈10-17) con nieve al norte; debajo, el prado por donde se entra (x≈0-25, y≈18-40), con una roca suelta. El prado lo cierra al sur otro risco (de x≈3 y≈40 a x≈25 y≈50), que baja luego junto al arroyo (x≈24-30, y≈50-65) y vuelve al oeste (y≈72-77): encierra una hondonada con pinos, a la que se baja por unos escalones viejos casi borrados (x≈10, y≈46). Entre el brazo este de ese risco y el arroyo queda una franja estrecha de nieve (x≈29-33, y≈48-65): el paso estrecho, el único camino del prado hacia el sur. Al sur, una llanura abierta de nieve (x≈0-35, y≈78-100), donde está la pala tirada y el cofre enterrado (x≈14, y≈90), y un círculo de roca con pinos junto al arroyo (x≈28-40, y≈72-100). ESTE DEL ARROYO: junto al vado, en la orilla este, una roca con matas donde crecen los hongos rojos (x≈52, y≈77). Una franja estrecha de orilla (x≈35-42, y≈20-55) sube al norte entre el arroyo y una cresta curva en forma de herradura (de x≈40 y≈22 baja hasta y≈47 y sigue al este como el risco largo, y≈40-47, hasta x≈88). Arriba, al norte, nieve abierta (x≈40-60, y≈0-30) con dos piedras redondas cubiertas de hongos morados (x≈47 y≈3 y x≈48 y≈10). Dentro de la herradura, abierta al norte y al este, la hondonada del cristal (x≈42-60, y≈30-45): dos pinos y, junto a ellos, el cristal azul medio hundido en la nieve (x≈52, y≈41). Al este de la hondonada sigue una franja alta de nieve (y≈28-40) entre el risco largo y la meseta de roca del noreste (x≈62-97, y≈5-28, cerrada por roca). El risco largo acaba al este (x≈82-90, y≈40-50) entre pinos, alto sobre el camino de salida: es donde espera la emboscada final. Por debajo del risco largo, la terraza de en medio (y≈47-58), cerrada al este por pinos y rocas, y una cresta baja (de x≈53 y≈60 a x≈82 y≈62). Al sur de la cresta baja, el valle: una piedra redonda (x≈55, y≈67) y un pasillo de nieve (x≈55-80, y≈62-70) entre la cresta baja y un gran círculo de roca con pinos (x≈60-78, y≈70-95): ahí espera el porteador. Al sudeste, fuera del círculo, una roca grande y redonda (x≈80, y≈77) y nieve abierta hasta la pared de roca del borde este (x≈93-100, y≈65-100); al pie de esa pared, el cuerpo envuelto en sábanas (x≈87, y≈88). SALIDA: borde este (x≈97, y≈61), un paso entre los pinos del final del risco largo y la pared de roca. QUÉ SE VE: desde el risco del norte, todo el valle (el vado, un destello azul dentro de la herradura, el valle del este), pero no lo que hay encima del risco del sur del prado; desde el vado no se ve el cristal (lo tapa la herradura) ni el cuerpo (lo tapa el círculo de roca con pinos); el cuerpo se ve desde el pasillo del porteador, al este del círculo.

**Escena inicial:** `llegada` · **Escenas:** 30 · **Combates:** 7 escenas de combate (cada camino pasa por 4)

## Marcas (estado del grupo)

Una marca existe si se visitó la escena con ese id o si una escena visitada la pone en `marca`. Las opciones se ven solo si tienen todas sus `si` y ninguna de sus `salvo`.

| Marca | La ponen | Se muestra al máster |
|---|---|---|
| `emboscada` | `emboscada-prado`, `emboscada-hondonada` | Ya los atacaron los centinelas del risco |
| `paso-abierto` | `paso-frente`, `paso-risco` | El paso estrecho está libre: pueden ir al sur y al vado |
| `cofre-secreto` | `cofre` | Desenterraron el cofre secreto: en la taberna abren un cofre más de nivel 3 |
| `hongos-rojos-comidos` | `hongos-rojos` | — |
| `vision` | `cristal-resuelto`, `cristal-sangre` | El cristal les mostró dónde baja la nave de hueso |
| `paso-libre` | `paquidermo-frente`, `paquidermo-cresta` | El porteador ha caído: el camino del este está libre |
| `maldito` | `espada-cogida` | Un héroe lleva la espada maldita: −2 de vida máxima para siempre |
| `emboscada-final` | `emboscada-final` | Vencieron la emboscada del paso del este: pueden salir |

## Personajes

- **Vórtiga** (villano): Gárgola de roca agrietada con alas y cuernos que encadenó a la dragona Velgrima y manda la Hermandad del Hueso. *Cómo interpretarlo:* No aparece: hablan de ella los guardianes («la señora de piedra»), su voz en el cristal y la orden sellada del emisario. *Qué sabe:* Que alguien apagó su faro. Deja sus órdenes en el cristal de las estribaciones y manda su nave a recoger los barriles del rellano.
- **Velgrima** (víctima): Dragona blanca de los glaciares, encadenada con hielo azul a la voluntad de Vórtiga. *Cómo interpretarlo:* No aparece: el trozo de hielo del faro se enfría al acercarse al cristal, que está hecho de la misma magia. *Qué sabe:* Nada que cuente.
- **Los centinelas del risco** (enemigo): Dos Humanos Corrompidos de la Hermandad del Hueso que vigilan la entrada de las estribaciones desde lo alto del risco del sur del prado. *Cómo interpretarlo:* No hablan: saltan desde el risco sin aviso y luchan en silencio, con el yelmo cerrado. *Qué sabe:* Llevan el broche de la gárgola de Vórtiga y un trozo del mismo mapa que los héroes: guardan el camino al cristal.
- **Los guardianes del paso** (enemigo): Un Coloso Calvo y un Enano Corrompido de la Hermandad: cierran el paso estrecho entre el risco y el arroyo, el único camino del prado hacia el sur. *Cómo interpretarlo:* El enano habla por los dos, gruñón y orgulloso: «Por aquí solo pasa la Hermandad». El coloso se ríe y se hace crujir los nudillos. *Qué sabe:* Que más allá del vado hay un cristal donde la señora de piedra deja sus órdenes, y que nadie de fuera lo puede leer.
- **El porteador** (enemigo): Paquidermo Acorazado de la Hermandad: carga barriles por el pasillo del valle hacia el paso del este, donde los recoge la nave de hueso. *Cómo interpretarlo:* Lento y obediente; resopla por la trompa y repite su orden: «Barriles al paso. Antes de la nave». *Qué sabe:* Que la nave baja mañana al anochecer. Lleva una tablilla con una raya por cada barril llevado al otro lado del paso.
- **El caballero amortajado** (neutral): Un caballero que plantó cara a la Hermandad hace años. Lo envolvieron en sábanas y lo dejaron al pie de la pared del este como aviso; Vórtiga maldijo su espada. *Cómo interpretarlo:* Solo es una voz fría y cansada que sale de las sábanas. Avisa de la maldición sin mentir y agradece que lo dejen en paz. *Qué sabe:* Que quien empuñe su espada cargará con el frío de la gárgola para siempre.
- **El emisario** (enemigo): Devorador de Mentes que la nave de hueso dejó aquí en su último viaje. Con la Bruja Cazacráneos guarda el paso del este desde lo alto del risco largo. *Cómo interpretarlo:* No mueve la boca: su voz suena dentro de las cabezas. Repite en voz alta lo que los héroes piensan. *Qué sabe:* La orden de Vórtiga: mañana al anochecer la nave baja sobre el rellano del otro lado del paso y sube los barriles con cuerdas.
- **La bruja** (enemigo): Bruja Cazacráneos que acompaña al emisario: espera con él encima del risco largo. *Cómo interpretarlo:* Ríe y canta todo el tiempo; quiere vuestras calaveras para su cinto. *Qué sabe:* Que Vórtiga ya sabe quiénes son desde lo del faro.

## Diagrama

Flecha continua = opción (con su condición); discontinua = `sigue` (sin elección). Rojo = combate, morado = enigma, verde = fin.

```mermaid
flowchart TD
  llegada["El camino del mapa"]
  orilla["El arroyo"]
  risco_norte["Desde el risco del norte"]
  emboscada_prado(["⚔ Los centinelas del risco"])
  emboscada_hondonada(["⚔ Saltan desde el risco"])
  paso_estrecho["Los guardianes del paso"]
  paso_frente(["⚔ A golpes por el paso"])
  paso_risco(["⚔ Desde lo alto"])
  llanura["Al sur del paso"]
  pala["La pala tirada"]
  cofre["El cofre enterrado"]
  vado["El vado"]
  vado_vuelta["Otra vez el vado"]
  hongos_rojos["Los hongos rojos"]
  cristal["El cristal del mapa"]
  cristal_golpes["Ni un rasguño"]
  cristal_runas{{"🧩 Las runas del cristal"}}
  cristal_resuelto["Lo que guarda el cristal"]
  cristal_sangre["La ofrenda de sangre"]
  hongos_morados["Los hongos morados"]
  hongos_morados_comidos["Un sabor dulce"]
  camino_este["El porteador"]
  paquidermo_frente(["⚔ Colmillos y trompa"])
  paquidermo_cresta(["⚔ Desde la cresta baja"])
  cuerpo["El cuerpo envuelto"]
  cuerpo_abierto["La espada maldita"]
  espada_cogida["El frío de la gárgola"]
  espada_dejada["En paz"]
  emboscada_final(["⚔ La emboscada del paso"])
  fin((" Rumbo a la nave "))
  llegada -->|"Seguimos el camino del mapa, orilla abaj [salvo emboscada]"| emboscada_prado
  llegada -->|"Bajamos a la hondonada por los escalones [salvo emboscada]"| emboscada_hondonada
  llegada -->|"Bajamos por la orilla hasta el paso estr [si emboscada; salvo paso-abierto]"| paso_estrecho
  llegada -->|"Vamos al sur, hacia la llanura y el vado [si paso-abierto]"| llanura
  llegada -->|"Nos acercamos a la orilla a mirar el arr [salvo orilla]"| orilla
  llegada -->|"Subimos al risco del norte a mirar el va [salvo risco-norte]"| risco_norte
  orilla -->|"Seguimos el camino del mapa, orilla abaj [salvo emboscada]"| emboscada_prado
  orilla -->|"Bajamos a la hondonada por los escalones [salvo emboscada]"| emboscada_hondonada
  orilla -->|"Bajamos por la orilla hasta el paso estr [si emboscada; salvo paso-abierto]"| paso_estrecho
  orilla -->|"Vamos al sur, hacia la llanura y el vado [si paso-abierto]"| llanura
  orilla -->|"Nos acercamos a la orilla a mirar el arr [salvo orilla]"| orilla
  orilla -->|"Subimos al risco del norte a mirar el va [salvo risco-norte]"| risco_norte
  risco_norte -->|"Seguimos el camino del mapa, orilla abaj [salvo emboscada]"| emboscada_prado
  risco_norte -->|"Bajamos a la hondonada por los escalones [salvo emboscada]"| emboscada_hondonada
  risco_norte -->|"Bajamos por la orilla hasta el paso estr [si emboscada; salvo paso-abierto]"| paso_estrecho
  risco_norte -->|"Vamos al sur, hacia la llanura y el vado [si paso-abierto]"| llanura
  risco_norte -->|"Nos acercamos a la orilla a mirar el arr [salvo orilla]"| orilla
  risco_norte -->|"Subimos al risco del norte a mirar el va [salvo risco-norte]"| risco_norte
  emboscada_prado -->|"Seguimos el camino del mapa, orilla abaj [salvo emboscada]"| emboscada_prado
  emboscada_prado -->|"Bajamos a la hondonada por los escalones [salvo emboscada]"| emboscada_hondonada
  emboscada_prado -->|"Bajamos por la orilla hasta el paso estr [si emboscada; salvo paso-abierto]"| paso_estrecho
  emboscada_prado -->|"Vamos al sur, hacia la llanura y el vado [si paso-abierto]"| llanura
  emboscada_prado -->|"Nos acercamos a la orilla a mirar el arr [salvo orilla]"| orilla
  emboscada_prado -->|"Subimos al risco del norte a mirar el va [salvo risco-norte]"| risco_norte
  emboscada_hondonada -->|"Seguimos el camino del mapa, orilla abaj [salvo emboscada]"| emboscada_prado
  emboscada_hondonada -->|"Bajamos a la hondonada por los escalones [salvo emboscada]"| emboscada_hondonada
  emboscada_hondonada -->|"Bajamos por la orilla hasta el paso estr [si emboscada; salvo paso-abierto]"| paso_estrecho
  emboscada_hondonada -->|"Vamos al sur, hacia la llanura y el vado [si paso-abierto]"| llanura
  emboscada_hondonada -->|"Nos acercamos a la orilla a mirar el arr [salvo orilla]"| orilla
  emboscada_hondonada -->|"Subimos al risco del norte a mirar el va [salvo risco-norte]"| risco_norte
  paso_estrecho -->|"Los atacamos de frente"| paso_frente
  paso_estrecho -->|"Subimos al risco y les caemos encima"| paso_risco
  paso_frente -->|"Vamos a ver la pala tirada en la nieve [salvo pala]"| pala
  paso_frente -->|"Cruzamos el arroyo por donde corre bajo"| vado
  paso_frente -->|"Volvemos al prado a mirar el arroyo de c [salvo orilla]"| orilla
  paso_frente -->|"Volvemos al prado y subimos al risco del [salvo risco-norte]"| risco_norte
  paso_risco -->|"Vamos a ver la pala tirada en la nieve [salvo pala]"| pala
  paso_risco -->|"Cruzamos el arroyo por donde corre bajo"| vado
  paso_risco -->|"Volvemos al prado a mirar el arroyo de c [salvo orilla]"| orilla
  paso_risco -->|"Volvemos al prado y subimos al risco del [salvo risco-norte]"| risco_norte
  llanura -->|"Vamos a ver la pala tirada en la nieve [salvo pala]"| pala
  llanura -->|"Cruzamos el arroyo por donde corre bajo"| vado
  llanura -->|"Volvemos al prado a mirar el arroyo de c [salvo orilla]"| orilla
  llanura -->|"Volvemos al prado y subimos al risco del [salvo risco-norte]"| risco_norte
  pala -->|"Cavamos con la pala"| cofre
  pala -->|"Vamos a ver la pala tirada en la nieve [salvo pala]"| pala
  pala -->|"Cruzamos el arroyo por donde corre bajo"| vado
  pala -->|"Volvemos al prado a mirar el arroyo de c [salvo orilla]"| orilla
  pala -->|"Volvemos al prado y subimos al risco del [salvo risco-norte]"| risco_norte
  cofre -->|"Vamos a ver la pala tirada en la nieve [salvo pala]"| pala
  cofre -->|"Cruzamos el arroyo por donde corre bajo"| vado
  cofre -->|"Volvemos al prado a mirar el arroyo de c [salvo orilla]"| orilla
  cofre -->|"Volvemos al prado y subimos al risco del [salvo risco-norte]"| risco_norte
  vado -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  vado -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  vado -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  vado -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  vado -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  vado -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  vado -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  vado -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  vado_vuelta -->|"Vamos a ver la pala tirada en la nieve [salvo pala]"| pala
  vado_vuelta -->|"Cruzamos el arroyo por donde corre bajo"| vado
  vado_vuelta -->|"Volvemos al prado a mirar el arroyo de c [salvo orilla]"| orilla
  vado_vuelta -->|"Volvemos al prado y subimos al risco del [salvo risco-norte]"| risco_norte
  hongos_rojos -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  hongos_rojos -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  hongos_rojos -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  hongos_rojos -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  hongos_rojos -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  hongos_rojos -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  hongos_rojos -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  hongos_rojos -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  cristal -->|"Estudiamos las runas"| cristal_runas
  cristal -->|"Lo rompemos a golpes"| cristal_golpes
  cristal_golpes -.-> cristal_runas
  cristal_runas -->|"Sí: el cristal se aclara"| cristal_resuelto
  cristal_runas -->|"No: no hemos sabido leerlo"| cristal_sangre
  cristal_resuelto -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  cristal_resuelto -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  cristal_resuelto -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  cristal_resuelto -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  cristal_resuelto -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  cristal_resuelto -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  cristal_resuelto -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  cristal_resuelto -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  cristal_sangre -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  cristal_sangre -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  cristal_sangre -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  cristal_sangre -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  cristal_sangre -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  cristal_sangre -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  cristal_sangre -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  cristal_sangre -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  hongos_morados -->|"Sí, los probamos"| hongos_morados_comidos
  hongos_morados -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  hongos_morados -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  hongos_morados -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  hongos_morados -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  hongos_morados -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  hongos_morados -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  hongos_morados -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  hongos_morados -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  hongos_morados_comidos -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  hongos_morados_comidos -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  hongos_morados_comidos -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  hongos_morados_comidos -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  hongos_morados_comidos -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  hongos_morados_comidos -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  hongos_morados_comidos -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  hongos_morados_comidos -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  camino_este -->|"Lo atacamos de frente"| paquidermo_frente
  camino_este -->|"Subimos a la cresta baja y le caemos enc"| paquidermo_cresta
  paquidermo_frente -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  paquidermo_frente -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  paquidermo_frente -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  paquidermo_frente -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  paquidermo_frente -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  paquidermo_frente -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  paquidermo_frente -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  paquidermo_frente -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  paquidermo_cresta -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  paquidermo_cresta -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  paquidermo_cresta -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  paquidermo_cresta -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  paquidermo_cresta -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  paquidermo_cresta -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  paquidermo_cresta -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  paquidermo_cresta -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  cuerpo -->|"Lo desenvolvemos"| cuerpo_abierto
  cuerpo -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  cuerpo -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  cuerpo -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  cuerpo -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  cuerpo -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  cuerpo -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  cuerpo -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  cuerpo -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  cuerpo_abierto -->|"Sí, uno de nosotros la coge"| espada_cogida
  cuerpo_abierto -->|"No, la dejamos con su dueño"| espada_dejada
  espada_cogida -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  espada_cogida -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  espada_cogida -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  espada_cogida -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  espada_cogida -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  espada_cogida -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  espada_cogida -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  espada_cogida -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  espada_dejada -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  espada_dejada -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  espada_dejada -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  espada_dejada -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  espada_dejada -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  espada_dejada -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  espada_dejada -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  espada_dejada -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  emboscada_final -->|"Probamos los hongos rojos de la roca [salvo hongos-rojos-comidos]"| hongos_rojos
  emboscada_final -->|"Subimos por la orilla hasta el cristal d [salvo vision]"| cristal
  emboscada_final -->|"Vamos a ver los hongos morados del norte [si vision; salvo hongos-morados]"| hongos_morados
  emboscada_final -->|"Seguimos las huellas hacia el este, por  [salvo paso-libre]"| camino_este
  emboscada_final -->|"Vamos a ver el cuerpo envuelto en sábana [si paso-libre; salvo cuerpo]"| cuerpo
  emboscada_final -->|"Vamos hacia el paso del este, a salir de [si vision y paso-libre; salvo emboscada-final]"| emboscada_final
  emboscada_final -->|"Nos asomamos al paso del este y volvemos [si emboscada-final]"| fin
  emboscada_final -->|"Volvemos a cruzar el arroyo para ver la  [salvo pala o vado-vuelta]"| vado_vuelta
  class emboscada_prado combate
  class emboscada_hondonada combate
  class paso_frente combate
  class paso_risco combate
  class cristal_runas enigma
  class paquidermo_frente combate
  class paquidermo_cresta combate
  class emboscada_final combate
  class fin fin
  classDef combate fill:#f8d7d7,stroke:#a33
  classDef enigma fill:#e6dcf5,stroke:#63a
  classDef fin fill:#d7f0d7,stroke:#393
```

## Opciones comunes

### `prado` — ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Seguimos el camino del mapa, orilla abajo | `emboscada-prado` | salvo `emboscada` | Al pasar bajo el risco del sur, dos centinelas saltan sobre ellos: atacan primero. |
| Bajamos a la hondonada por los escalones viejos | `emboscada-hondonada` | salvo `emboscada` | A mitad de los escalones, los centinelas saltan desde el risco: atacan primero. |
| Bajamos por la orilla hasta el paso estrecho | `paso-estrecho` | si `emboscada`; salvo `paso-abierto` | Dos guardianes cierran el paso. |
| Vamos al sur, hacia la llanura y el vado | `llanura` | si `paso-abierto` |  |
| Nos acercamos a la orilla a mirar el arroyo | `orilla` | salvo `orilla` | Solo información: aquí no se puede cruzar. |
| Subimos al risco del norte a mirar el valle | `risco-norte` | salvo `risco-norte` | Solo información: ven el vado, un destello azul y unas huellas que suben al risco del sur. |

### `sur` — ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Vamos a ver la pala tirada en la nieve | `pala` | salvo `pala` | Hay un cofre enterrado. |
| Cruzamos el arroyo por donde corre bajo | `vado` | siempre | Tirada para cada héroe: quien falle cae al agua y pierde 1 de vida. |
| Volvemos al prado a mirar el arroyo de cerca | `orilla` | salvo `orilla` | Solo información. |
| Volvemos al prado y subimos al risco del norte | `risco-norte` | salvo `risco-norte` | Solo información. |

### `este` — ¿Qué hacéis?

| Opción | Va a | Condición | Nota para el máster |
|---|---|---|---|
| Probamos los hongos rojos de la roca | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| Subimos por la orilla hasta el cristal del mapa | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| Vamos a ver los hongos morados del norte | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| Seguimos las huellas hacia el este, por el valle | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| Vamos a ver el cuerpo envuelto en sábanas | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| Vamos hacia el paso del este, a salir de aquí | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| Nos asomamos al paso del este y volvemos a la taberna | `fin` | si `emboscada-final` |  |
| Volvemos a cruzar el arroyo para ver la pala tirada | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

## Escenas

### `llegada` — El camino del mapa

*Escena* · Lugar: Prado del oeste · Posición: x 5 %, y 28 %

Llegan desde: — (inicio)

**Narración** (leer en voz alta):
> Al alba salís de la taberna, donde se queda Tormund reponiéndose, y tras medio día de camino entráis en las estribaciones por un prado de nieve. Hace un frío que muerde. El mapa de la Hermandad marca un camino: orilla abajo, cruzar el arroyo por el sur y subir hasta un cristal azul pintado en mitad del valle. Envuelto en su manta, el trozo de hielo del faro se enfría a cada paso. Delante corre el arroyo, azul y hondo. Al norte se alza un risco desde el que se vería todo el valle. Al sur, otro risco cierra el prado, y desde lo alto unos escalones viejos bajan por el otro lado a una hondonada con pinos.

**Para el máster:** Los centinelas de la Hermandad esperan encima del risco del sur: vayan por la orilla o por los escalones, les saltan encima y atacan primero. La orilla y el risco del norte son solo información.

**Pregunta:** ¿Por dónde empezáis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Seguimos el camino del mapa, orilla abajo | Seguir el camino del mapa, orilla abajo. | `emboscada-prado` | salvo `emboscada` | Al pasar bajo el risco del sur, dos centinelas saltan sobre ellos: atacan primero. |
| 2 ᶜ | Bajamos a la hondonada por los escalones viejos | Bajar a la hondonada por los escalones viejos. | `emboscada-hondonada` | salvo `emboscada` | A mitad de los escalones, los centinelas saltan desde el risco: atacan primero. |
| 3 ᶜ | Bajamos por la orilla hasta el paso estrecho | Bajar por la orilla hasta el paso estrecho. | `paso-estrecho` | si `emboscada`; salvo `paso-abierto` | Dos guardianes cierran el paso. |
| 4 ᶜ | Vamos al sur, hacia la llanura y el vado | Ir al sur, hacia la llanura y el vado. | `llanura` | si `paso-abierto` |  |
| 5 ᶜ | Nos acercamos a la orilla a mirar el arroyo | Acercarse a la orilla a mirar el arroyo. | `orilla` | salvo `orilla` | Solo información: aquí no se puede cruzar. |
| 6 ᶜ | Subimos al risco del norte a mirar el valle | Subir al risco del norte a mirar el valle. | `risco-norte` | salvo `risco-norte` | Solo información: ven el vado, un destello azul y unas huellas que suben al risco del sur. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `orilla` — El arroyo

*Escena* · Lugar: Orilla oeste del arroyo · Posición: x 26 %, y 24 %

Llegan desde: `cofre`, `emboscada-hondonada`, `emboscada-prado`, `llanura`, `llegada`, `orilla`, `pala`, `paso-frente`, `paso-risco`, `risco-norte`, `vado-vuelta`

**Narración** (leer en voz alta):
> Os acercáis a la orilla. El arroyo es más ancho de lo que parecía: el agua azul corre honda y rápida entre dos bordes de hielo que crujen al pisarlos. Más arriba, al norte, salta blanca entre piedras y brama tanto que no se oye otra cosa. Por aquí no hay manera de cruzar sin que la corriente os arrastre. En la nieve de la orilla hay huellas de botas pesadas que bajan hacia el sur, pegadas al agua, por donde dice el mapa. Algunas se desvían y suben por la ladera del risco del sur.

**Para el máster:** Solo información. Las huellas que suben al risco son de los centinelas (si aún no los han vencido, esperan arriba).

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Seguimos el camino del mapa, orilla abajo | Seguir el camino del mapa, orilla abajo. | `emboscada-prado` | salvo `emboscada` | Al pasar bajo el risco del sur, dos centinelas saltan sobre ellos: atacan primero. |
| 2 ᶜ | Bajamos a la hondonada por los escalones viejos | Bajar a la hondonada por los escalones viejos. | `emboscada-hondonada` | salvo `emboscada` | A mitad de los escalones, los centinelas saltan desde el risco: atacan primero. |
| 3 ᶜ | Bajamos por la orilla hasta el paso estrecho | Bajar por la orilla hasta el paso estrecho. | `paso-estrecho` | si `emboscada`; salvo `paso-abierto` | Dos guardianes cierran el paso. |
| 4 ᶜ | Vamos al sur, hacia la llanura y el vado | Ir al sur, hacia la llanura y el vado. | `llanura` | si `paso-abierto` |  |
| 5 ᶜ | Nos acercamos a la orilla a mirar el arroyo | Acercarse a la orilla a mirar el arroyo. | `orilla` | salvo `orilla` | Solo información: aquí no se puede cruzar. |
| 6 ᶜ | Subimos al risco del norte a mirar el valle | Subir al risco del norte a mirar el valle. | `risco-norte` | salvo `risco-norte` | Solo información: ven el vado, un destello azul y unas huellas que suben al risco del sur. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `risco-norte` — Desde el risco del norte

*Escena* · Lugar: Lo alto del risco del norte · Posición: x 15 %, y 12 %

Llegan desde: `cofre`, `emboscada-hondonada`, `emboscada-prado`, `llanura`, `llegada`, `orilla`, `pala`, `paso-frente`, `paso-risco`, `risco-norte`, `vado-vuelta`

**Narración** (leer en voz alta):
> Subís por la roca helada hasta lo alto del risco. El viento os corta la cara, pero desde aquí se ve todo el valle. El arroyo baja haciendo una ese y, muy al sur, corre blanco y bajo sobre piedras planas: por ahí se podrá cruzar. Al otro lado, dentro de una cresta curva como una herradura, algo brilla con un destello azul entre dos pinos. Más allá, el valle sigue hacia el este entre riscos y pinos. Abajo, en la ladera del risco del sur del prado, unas huellas suben hasta perderse arriba.

**Para el máster:** Solo información. Los centinelas están tumbados en el risco del sur: no se les ve, y la emboscada sigue siendo por sorpresa.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Seguimos el camino del mapa, orilla abajo | Seguir el camino del mapa, orilla abajo. | `emboscada-prado` | salvo `emboscada` | Al pasar bajo el risco del sur, dos centinelas saltan sobre ellos: atacan primero. |
| 2 ᶜ | Bajamos a la hondonada por los escalones viejos | Bajar a la hondonada por los escalones viejos. | `emboscada-hondonada` | salvo `emboscada` | A mitad de los escalones, los centinelas saltan desde el risco: atacan primero. |
| 3 ᶜ | Bajamos por la orilla hasta el paso estrecho | Bajar por la orilla hasta el paso estrecho. | `paso-estrecho` | si `emboscada`; salvo `paso-abierto` | Dos guardianes cierran el paso. |
| 4 ᶜ | Vamos al sur, hacia la llanura y el vado | Ir al sur, hacia la llanura y el vado. | `llanura` | si `paso-abierto` |  |
| 5 ᶜ | Nos acercamos a la orilla a mirar el arroyo | Acercarse a la orilla a mirar el arroyo. | `orilla` | salvo `orilla` | Solo información: aquí no se puede cruzar. |
| 6 ᶜ | Subimos al risco del norte a mirar el valle | Subir al risco del norte a mirar el valle. | `risco-norte` | salvo `risco-norte` | Solo información: ven el vado, un destello azul y unas huellas que suben al risco del sur. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `emboscada-prado` — Los centinelas del risco

*Combate* · Lugar: Al pie del risco del sur del prado · Posición: x 23 %, y 44 % · Pone marcas: `emboscada`

Llegan desde: `emboscada-hondonada`, `emboscada-prado`, `llegada`, `orilla`, `risco-norte`

**Narración** (leer en voz alta):
> Seguís la orilla hacia el sur, como marca el mapa, con el risco del sur del prado a vuestra derecha. Cae un puñado de nieve desde arriba, luego otro. Antes de que levantéis la vista, dos figuras con armadura negra saltan desde lo alto del risco y caen entre vosotros con un golpe sordo. Llevan el yelmo cerrado y no dicen ni una palabra: los dos hacen girar un hacha con una hoja en cada extremo del mango. Os han estado esperando, y golpean antes de que podáis desenvainar.

**Combate:** Humano Corrompido + Humano Corrompido. Emboscada: los centinelas atacan primero. *Despliegue:* Los dos centinelas caen en medio del grupo, al pie del risco.

**Tras el combate:**
> El segundo centinela cae y su yelmo rueda por la nieve. Debajo hay un hombre de ojos grises, sin vida en la mirada, como si hiciera mucho que no fuera dueño de sí mismo. Los dos llevan en el pecho el broche de la gárgola de Vórtiga, y uno guarda un trozo del mismo mapa que lleváis vosotros. Vigilaban el camino al cristal. Al sureste, entre el brazo del risco y el arroyo, la orilla se estrecha hasta quedar en una franja de nieve: el único camino hacia el sur.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Seguimos el camino del mapa, orilla abajo | Seguir el camino del mapa, orilla abajo. | `emboscada-prado` | salvo `emboscada` | Al pasar bajo el risco del sur, dos centinelas saltan sobre ellos: atacan primero. |
| 2 ᶜ | Bajamos a la hondonada por los escalones viejos | Bajar a la hondonada por los escalones viejos. | `emboscada-hondonada` | salvo `emboscada` | A mitad de los escalones, los centinelas saltan desde el risco: atacan primero. |
| 3 ᶜ | Bajamos por la orilla hasta el paso estrecho | Bajar por la orilla hasta el paso estrecho. | `paso-estrecho` | si `emboscada`; salvo `paso-abierto` | Dos guardianes cierran el paso. |
| 4 ᶜ | Vamos al sur, hacia la llanura y el vado | Ir al sur, hacia la llanura y el vado. | `llanura` | si `paso-abierto` |  |
| 5 ᶜ | Nos acercamos a la orilla a mirar el arroyo | Acercarse a la orilla a mirar el arroyo. | `orilla` | salvo `orilla` | Solo información: aquí no se puede cruzar. |
| 6 ᶜ | Subimos al risco del norte a mirar el valle | Subir al risco del norte a mirar el valle. | `risco-norte` | salvo `risco-norte` | Solo información: ven el vado, un destello azul y unas huellas que suben al risco del sur. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `emboscada-hondonada` — Saltan desde el risco

*Combate* · Lugar: Escalones de la hondonada · Posición: x 10 %, y 47 % · Pone marcas: `emboscada`

Llegan desde: `emboscada-hondonada`, `emboscada-prado`, `llegada`, `orilla`, `risco-norte`

**Narración** (leer en voz alta):
> Bajáis por los escalones viejos, casi borrados por la nieve, buscando el abrigo de los pinos. A mitad de la bajada, una sombra pasa sobre vosotros. Dos figuras con armadura negra saltan desde lo alto del risco y caen en los escalones, una delante y otra detrás, cerrando el paso arriba y abajo. No dicen ni una palabra: los dos hacen girar un hacha con una hoja en cada extremo del mango. Os han estado esperando, y golpean antes de que podáis desenvainar.

**Combate:** Humano Corrompido + Humano Corrompido. Emboscada: los centinelas atacan primero. *Despliegue:* Un centinela arriba y otro abajo de los escalones; el grupo, en medio.

**Tras el combate:**
> Subís de nuevo los escalones hasta el prado. El segundo centinela cae y su yelmo rueda por la nieve. Debajo hay un hombre de ojos grises, sin vida en la mirada, como si hiciera mucho que no fuera dueño de sí mismo. Los dos llevan en el pecho el broche de la gárgola de Vórtiga, y uno guarda un trozo del mismo mapa que lleváis vosotros. Vigilaban el camino al cristal. Al sureste, entre el brazo del risco y el arroyo, la orilla se estrecha hasta quedar en una franja de nieve: el único camino hacia el sur.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Seguimos el camino del mapa, orilla abajo | Seguir el camino del mapa, orilla abajo. | `emboscada-prado` | salvo `emboscada` | Al pasar bajo el risco del sur, dos centinelas saltan sobre ellos: atacan primero. |
| 2 ᶜ | Bajamos a la hondonada por los escalones viejos | Bajar a la hondonada por los escalones viejos. | `emboscada-hondonada` | salvo `emboscada` | A mitad de los escalones, los centinelas saltan desde el risco: atacan primero. |
| 3 ᶜ | Bajamos por la orilla hasta el paso estrecho | Bajar por la orilla hasta el paso estrecho. | `paso-estrecho` | si `emboscada`; salvo `paso-abierto` | Dos guardianes cierran el paso. |
| 4 ᶜ | Vamos al sur, hacia la llanura y el vado | Ir al sur, hacia la llanura y el vado. | `llanura` | si `paso-abierto` |  |
| 5 ᶜ | Nos acercamos a la orilla a mirar el arroyo | Acercarse a la orilla a mirar el arroyo. | `orilla` | salvo `orilla` | Solo información: aquí no se puede cruzar. |
| 6 ᶜ | Subimos al risco del norte a mirar el valle | Subir al risco del norte a mirar el valle. | `risco-norte` | salvo `risco-norte` | Solo información: ven el vado, un destello azul y unas huellas que suben al risco del sur. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `paso-estrecho` — Los guardianes del paso

*Escena* · Lugar: Paso estrecho, entre el risco y el arroyo · Posición: x 30 %, y 52 %

Llegan desde: `emboscada-hondonada`, `emboscada-prado`, `llegada`, `orilla`, `risco-norte`

**Narración** (leer en voz alta):
> Bajáis por la orilla hasta donde el brazo del risco se acerca tanto al arroyo que solo queda una franja de nieve. Antes de que os vean, distinguís a dos figuras en medio: un hombre calvo de más de dos metros, sin camisa a pesar del frío, sentado en una roca, y un enano de barba gris que golpea su escudo con la maza y le gruñe: «Por aquí solo pasa la Hermandad». No hay otro camino: a un lado, la roca; al otro, el agua honda.

**Para el máster:** Dos formas: de frente o subiendo al risco para caerles encima (los héroes atacan primero).

**Pregunta:** ¿Cómo pasáis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Los atacamos de frente | Atacarlos de frente. | `paso-frente` | siempre | Combate normal en la franja estrecha. |
| 2 | Subimos al risco y les caemos encima | Subir al risco y caerles encima. | `paso-risco` | siempre | Los héroes atacan primero. |

### `paso-frente` — A golpes por el paso

*Combate* · Lugar: Paso estrecho, entre el risco y el arroyo · Posición: x 31 %, y 58 % · Pone marcas: `paso-abierto`

Llegan desde: `paso-estrecho`

**Narración** (leer en voz alta):
> Avanzáis de frente por la franja de nieve. «Por aquí solo pasa la Hermandad», os grita el enano, y se planta delante con el escudo y el gigante se lanza sobre vosotros con una maza enorme en la mano izquierda. No hay sitio para rodearlos; a vuestra izquierda el agua honda espera al primero que pierda el pie. Apretad los dientes: hay que pasar por encima de ellos.

**Combate:** Coloso Calvo + Enano Corrompido. Combate normal. La franja es estrecha: no hay sitio para rodearlos. *Despliegue:* Enano delante con el escudo, el coloso detrás; el grupo en fila por la orilla.

**Tras el combate:**
> El gigante se desploma en la nieve y el enano cae a su lado, todavía agarrado al escudo. El paso queda libre. Más abajo, la orilla se abre hacia el sur a una llanura de nieve. Al sudeste, el arroyo corre blanco y bajo sobre piedras planas: es el sitio por donde el mapa dice que hay que cruzar.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a ver la pala tirada en la nieve | Ir a ver la pala tirada en la nieve. | `pala` | salvo `pala` | Hay un cofre enterrado. |
| 2 ᶜ | Cruzamos el arroyo por donde corre bajo | Cruzar el arroyo por donde corre bajo. | `vado` | siempre | Tirada para cada héroe: quien falle cae al agua y pierde 1 de vida. |
| 3 ᶜ | Volvemos al prado a mirar el arroyo de cerca | Volver al prado a mirar el arroyo de cerca. | `orilla` | salvo `orilla` | Solo información. |
| 4 ᶜ | Volvemos al prado y subimos al risco del norte | Volver al prado y subir al risco del norte. | `risco-norte` | salvo `risco-norte` | Solo información. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `paso-risco` — Desde lo alto

*Combate* · Lugar: Brazo del risco, sobre el paso estrecho · Posición: x 28 %, y 52 % · Pone marcas: `paso-abierto`

Llegan desde: `paso-estrecho`

**Narración** (leer en voz alta):
> Dais un rodeo y trepáis por el brazo del risco sin que os vean. Desde arriba, los dos guardianes parecen más pequeños: el gigante bosteza y el enano sigue golpeando su escudo, mirando hacia el prado. Os asomáis al borde, contáis hasta tres y saltáis sobre ellos. El enano se gira demasiado tarde. Ahora sois vosotros los que golpeáis primero.

**Combate:** Coloso Calvo + Enano Corrompido. Los héroes atacan primero. *Despliegue:* El grupo cae sobre los guardianes desde el risco, en medio de la franja.

**Tras el combate:**
> El gigante se desploma en la nieve y el enano cae a su lado, todavía agarrado al escudo. El paso queda libre. Más abajo, la orilla se abre hacia el sur a una llanura de nieve. Al sudeste, el arroyo corre blanco y bajo sobre piedras planas: es el sitio por donde el mapa dice que hay que cruzar.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a ver la pala tirada en la nieve | Ir a ver la pala tirada en la nieve. | `pala` | salvo `pala` | Hay un cofre enterrado. |
| 2 ᶜ | Cruzamos el arroyo por donde corre bajo | Cruzar el arroyo por donde corre bajo. | `vado` | siempre | Tirada para cada héroe: quien falle cae al agua y pierde 1 de vida. |
| 3 ᶜ | Volvemos al prado a mirar el arroyo de cerca | Volver al prado a mirar el arroyo de cerca. | `orilla` | salvo `orilla` | Solo información. |
| 4 ᶜ | Volvemos al prado y subimos al risco del norte | Volver al prado y subir al risco del norte. | `risco-norte` | salvo `risco-norte` | Solo información. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `llanura` — Al sur del paso

*Escena* · Lugar: Llanura del suroeste · Posición: x 22 %, y 84 %

Llegan desde: `emboscada-hondonada`, `emboscada-prado`, `llegada`, `orilla`, `risco-norte`

**Narración** (leer en voz alta):
> Pasáis por la franja de nieve donde luchasteis contra los guardianes y bajáis hacia el sur. La orilla se abre a una llanura blanca y abierta, donde el viento levanta remolinos de nieve. Al suroeste asoma el mango de una pala tirada en la nieve. Al este, detrás de un círculo de roca con pinos, se oye el agua correr baja sobre piedras: por ahí está el vado.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a ver la pala tirada en la nieve | Ir a ver la pala tirada en la nieve. | `pala` | salvo `pala` | Hay un cofre enterrado. |
| 2 ᶜ | Cruzamos el arroyo por donde corre bajo | Cruzar el arroyo por donde corre bajo. | `vado` | siempre | Tirada para cada héroe: quien falle cae al agua y pierde 1 de vida. |
| 3 ᶜ | Volvemos al prado a mirar el arroyo de cerca | Volver al prado a mirar el arroyo de cerca. | `orilla` | salvo `orilla` | Solo información. |
| 4 ᶜ | Volvemos al prado y subimos al risco del norte | Volver al prado y subir al risco del norte. | `risco-norte` | salvo `risco-norte` | Solo información. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `pala` — La pala tirada

*Escena* · Lugar: Llanura del suroeste · Posición: x 14 %, y 90 %

Llegan desde: `cofre`, `llanura`, `pala`, `paso-frente`, `paso-risco`, `vado-vuelta`

**Narración** (leer en voz alta):
> Cruzáis la llanura hasta la pala. Está tirada en la nieve, con el mango helado y la hoja llena de tierra oscura, como si alguien la hubiera soltado con prisa. A su lado, la nieve está hundida en un rectángulo del tamaño de un baúl, y por debajo asoma tierra removida. Alguien enterró algo aquí hace poco y lo tapó deprisa.

**Para el máster:** Si cavan, encuentran el cofre secreto.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Cavamos con la pala | Cavar con la pala. | `cofre` | siempre | Un cofre más de nivel 3 para abrir en la taberna. |
| 2 ᶜ | Vamos a ver la pala tirada en la nieve | Ir a ver la pala tirada en la nieve. | `pala` | salvo `pala` | Hay un cofre enterrado. |
| 3 ᶜ | Cruzamos el arroyo por donde corre bajo | Cruzar el arroyo por donde corre bajo. | `vado` | siempre | Tirada para cada héroe: quien falle cae al agua y pierde 1 de vida. |
| 4 ᶜ | Volvemos al prado a mirar el arroyo de cerca | Volver al prado a mirar el arroyo de cerca. | `orilla` | salvo `orilla` | Solo información. |
| 5 ᶜ | Volvemos al prado y subimos al risco del norte | Volver al prado y subir al risco del norte. | `risco-norte` | salvo `risco-norte` | Solo información. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cofre` — El cofre enterrado

*Escena* · Lugar: Llanura del suroeste · Posición: x 14 %, y 92 % · Pone marcas: `cofre-secreto`

Llegan desde: `pala`

**Narración** (leer en voz alta):
> Os turnáis con la pala. La tierra está dura de escarcha, pero a un palmo la hoja golpea madera. Sacáis un cofre pequeño, con refuerzos de hierro y la gárgola de la Hermandad grabada en la tapa. Está cerrado con un candado tan helado que se parte de un golpe. Es uno de los escondites que la Hermandad deja en su camino. Os lo lleváis: lo abriréis con calma en la taberna.

**Para el máster:** Cofre secreto: al volver a la taberna, el equipo abre un cofre más de nivel 3 (pestaña Cofres), además de los 4 del mapa.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a ver la pala tirada en la nieve | Ir a ver la pala tirada en la nieve. | `pala` | salvo `pala` | Hay un cofre enterrado. |
| 2 ᶜ | Cruzamos el arroyo por donde corre bajo | Cruzar el arroyo por donde corre bajo. | `vado` | siempre | Tirada para cada héroe: quien falle cae al agua y pierde 1 de vida. |
| 3 ᶜ | Volvemos al prado a mirar el arroyo de cerca | Volver al prado a mirar el arroyo de cerca. | `orilla` | salvo `orilla` | Solo información. |
| 4 ᶜ | Volvemos al prado y subimos al risco del norte | Volver al prado y subir al risco del norte. | `risco-norte` | salvo `risco-norte` | Solo información. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `vado` — El vado

*Escena* · Lugar: El vado del sur · Posición: x 44 %, y 76 %

Llegan desde: `cofre`, `llanura`, `pala`, `paso-frente`, `paso-risco`, `vado-vuelta`

**Narración** (leer en voz alta):
> Llegáis al sitio donde el arroyo corre bajo y blanco sobre piedras planas. El agua os llega a las rodillas y está tan fría que duele. Cruzáis de uno en uno, agarrados unos a otros, mientras la corriente empuja y las piedras resbalan bajo las botas. En la otra orilla, junto a una roca con matas, crecen unos hongos rojos sobre la nieve, y alrededor hay huellas de liebre por todas partes. Al este, unas huellas grandes y redondas se pierden por el valle. Al norte, la orilla sube junto al agua hacia una cresta curva.

**Para el máster:** Tirada para cada héroe al cruzar: quien falle resbala, cae al agua helada y pierde 1 de vida.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `vado-vuelta` — Otra vez el vado

*Escena* · Lugar: El vado del sur · Posición: x 44 %, y 76 %

Llegan desde: `cristal-resuelto`, `cristal-sangre`, `cuerpo`, `emboscada-final`, `espada-cogida`, `espada-dejada`, `hongos-morados-comidos`, `hongos-morados`, `hongos-rojos`, `paquidermo-cresta`, `paquidermo-frente`, `vado`

**Narración** (leer en voz alta):
> Volvéis al vado y os metéis otra vez en el agua helada. La corriente no ha perdido fuerza y las piedras siguen igual de resbaladizas. Cruzáis de uno en uno, agarrados unos a otros, y salís a la llanura del suroeste con las piernas entumecidas. Allí sigue asomando el mango de la pala.

**Para el máster:** Tirada para cada héroe al cruzar: quien falle cae al agua y pierde 1 de vida. Para volver al este tendrán que cruzar de nuevo.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Vamos a ver la pala tirada en la nieve | Ir a ver la pala tirada en la nieve. | `pala` | salvo `pala` | Hay un cofre enterrado. |
| 2 ᶜ | Cruzamos el arroyo por donde corre bajo | Cruzar el arroyo por donde corre bajo. | `vado` | siempre | Tirada para cada héroe: quien falle cae al agua y pierde 1 de vida. |
| 3 ᶜ | Volvemos al prado a mirar el arroyo de cerca | Volver al prado a mirar el arroyo de cerca. | `orilla` | salvo `orilla` | Solo información. |
| 4 ᶜ | Volvemos al prado y subimos al risco del norte | Volver al prado y subir al risco del norte. | `risco-norte` | salvo `risco-norte` | Solo información. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `hongos-rojos` — Los hongos rojos

*Escena* · Lugar: Roca con matas, junto al vado · Posición: x 52 %, y 77 % · Pone marcas: `hongos-rojos-comidos`

Llegan desde: `cristal-resuelto`, `cristal-sangre`, `cuerpo`, `emboscada-final`, `espada-cogida`, `espada-dejada`, `hongos-morados-comidos`, `hongos-morados`, `hongos-rojos`, `paquidermo-cresta`, `paquidermo-frente`, `vado`

**Narración** (leer en voz alta):
> Os agacháis junto a la roca. Los hongos son de un rojo vivo y, aunque crecen en la nieve, están tibios al tacto. Huelen a pan recién hecho. Muchos están mordisqueados, y las huellas de liebre llegan hasta ellos y se alejan saltando. Quien se atreve a probar uno nota un calor suave que le baja por la garganta y le llega a las manos heladas. Las heridas dejan de doler un poco.

**Para el máster:** Quien se los coma recupera 2 de vida (cada héroe decide si los prueba).

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cristal` — El cristal del mapa

*Escena* · Lugar: Hondonada del cristal · Posición: x 52 %, y 38 %

Llegan desde: `cristal-resuelto`, `cristal-sangre`, `cuerpo`, `emboscada-final`, `espada-cogida`, `espada-dejada`, `hongos-morados-comidos`, `hongos-morados`, `hongos-rojos`, `paquidermo-cresta`, `paquidermo-frente`, `vado`

**Narración** (leer en voz alta):
> Desde el vado subís por la orilla, entre el agua y la cresta curva, y al llegar arriba la rodeáis por el norte. Junto a dos piedras redondas crecen unos hongos morados. Entráis en la hondonada y allí está, junto a dos pinos: un cristal azul del tamaño de un hombre, medio hundido en la nieve. El trozo de hielo del faro se pone tan frío que quema a través de la manta. Dentro del cristal brillan runas con números, en hileras, y en su corazón hay dos monedas de oro con la gárgola grabada. El camino del mapa acaba aquí.

**Para el máster:** El enigma no se salta: romperlo a golpes no sirve y lleva igualmente a las runas.

**Pregunta:** ¿Qué hacéis con el cristal?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Estudiamos las runas | Estudiar las runas. | `cristal-runas` | siempre | El enigma (Hitori). |
| 2 | Lo rompemos a golpes | Romperlo a golpes. | `cristal-golpes` | siempre | No le hacen ni un rasguño: al final, las runas. |

### `cristal-golpes` — Ni un rasguño

*Escena* · Lugar: Hondonada del cristal · Posición: x 52 %, y 40 %

Llegan desde: `cristal`

**Narración** (leer en voz alta):
> Descargáis las armas contra el cristal con todas vuestras fuerzas. Las hojas rebotan, las manos se os duermen por el golpe y el cristal no tiene ni un rasguño. Las runas ni siquiera parpadean. El trozo de hielo del faro zumba dentro de su manta, como si se riera de vosotros. Este cristal no se abre a golpes: se abre leyendo. No queda otra que estudiar las runas.

**Sigue sin elegir →** `cristal-runas`

### `cristal-runas` — Las runas del cristal

*Enigma* · Lugar: Hondonada del cristal · Posición: x 52 %, y 41 %

Llegan desde: `cristal-golpes` (sigue), `cristal`

**Narración** (leer en voz alta):
> Os acercáis hasta casi tocar el cristal con la nariz. Las runas forman una cuadrícula de siete por siete, y cada una lleva un número del uno al siete. Al pie del cristal, medio tapada por la nieve, hay una inscripción: «Donde un número se repite en su fila o en su columna, solo uno dice verdad. Apagad las falsas: dos apagadas nunca se tocan y las encendidas siguen un solo camino. Quien no sepa leerme, que me dé su calor».

**Para el máster:** Abrid el enigma (Hitori): tres intentos del equipo, y solo «Comprobar» dice si está bien. Volved a esta carta cuando lo resuelvan o se queden sin intentos. Si fallan, no hay atajo: ofrenda de sangre, y el máster decide cuánta vida pierde cada héroe.

**Enigma** `hitori` «Las runas del cristal». Respuesta: `—`. Si lo resuelven: Las runas falsas se apagan, el cristal se vuelve claro como el agua y os muestra dónde baja la nave de hueso. Las dos monedas de oro caen en la mano de quien lo resolvió. Si fallan: Las runas se encienden todas de golpe y el cristal se cierra. Solo queda la ofrenda de sangre: cada héroe pierde la vida que decida el máster, y las monedas se rompen dentro.

**Pregunta:** ¿Habéis apagado las runas falsas?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí: el cristal se aclara | Sí: el cristal se aclara. | `cristal-resuelto` | siempre | Quien lo resolvió gana 2 monedas. |
| 2 | No: no hemos sabido leerlo | No: no hemos sabido leerlo. | `cristal-sangre` | siempre | El precio del fallo: el máster decide cuánta vida pierde cada héroe. |

### `cristal-resuelto` — Lo que guarda el cristal

*Escena* · Lugar: Hondonada del cristal · Posición: x 52 %, y 41 % · Pone marcas: `vision`

Llegan desde: `cristal-runas`

**Narración** (leer en voz alta):
> La última runa falsa se apaga y el cristal se vuelve claro como el agua de un pozo. Dentro aparece una imagen: el valle hacia el este, un paso entre pinos y una pared de roca y, al otro lado, un rellano de piedra con barriles apilados. Sobre él, al caer la noche, baja una nave enorme hecha de hueso, con alas que crujen, y sube los barriles con cuerdas. Una voz de piedra dice: «Mañana, al anochecer». Luego el cristal se abre con un chasquido y las dos monedas de oro caen en la mano de quien lo resolvió, frías como la nieve. Ya sabéis adónde hay que ir: al paso del este.

**Para el máster:** Quien resolvió el enigma gana 2 monedas.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cristal-sangre` — La ofrenda de sangre

*Escena* · Lugar: Hondonada del cristal · Posición: x 52 %, y 41 % · Pone marcas: `vision`

Llegan desde: `cristal-runas`

**Narración** (leer en voz alta):
> Las runas se encienden todas de golpe y el cristal se cierra como un puño. Recordáis la última línea de la inscripción: «Quien no sepa leerme, que me dé su calor». Uno a uno, os hacéis un corte en la palma y la apoyáis en el cristal. Está tan frío que la sangre se congela al tocarlo, y el cristal se la bebe. Entonces se aclara. Dentro aparece una imagen: el valle hacia el este, un paso entre pinos y una pared de roca y, al otro lado, un rellano de piedra con barriles apilados. Sobre él, al caer la noche, baja una nave enorme hecha de hueso, con alas que crujen, y sube los barriles con cuerdas. Una voz de piedra dice: «Mañana, al anochecer». Las dos monedas se rompen dentro como hielo fino. Ya sabéis adónde hay que ir: al paso del este.

**Para el máster:** El precio del fallo: el máster decide cuánta vida pierde cada héroe. No hay monedas.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `hongos-morados` — Los hongos morados

*Escena* · Lugar: Nieve abierta del norte · Posición: x 48 %, y 8 %

Llegan desde: `cristal-resuelto`, `cristal-sangre`, `cuerpo`, `emboscada-final`, `espada-cogida`, `espada-dejada`, `hongos-morados-comidos`, `hongos-morados`, `hongos-rojos`, `paquidermo-cresta`, `paquidermo-frente`, `vado`

**Narración** (leer en voz alta):
> Volvéis al norte, a las dos piedras redondas que visteis al subir. Están cubiertas de hongos morados, grandes y carnosos, que brillan un poco, como si estuvieran húmedos. Huelen dulce, casi a fruta. Alrededor la nieve está limpia: ni una huella de liebre, ni de pájaro, ni de nada. Ningún animal se acerca a ellos.

**Para el máster:** Si alguien se los come, pierde 2 de vida (cada héroe decide).

**Pregunta:** ¿Alguien se los come?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí, los probamos | Sí, probarlos. | `hongos-morados-comidos` | siempre | Quien se los coma pierde 2 de vida. |
| 2 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 3 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 4 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 5 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 6 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 7 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 8 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 9 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `hongos-morados-comidos` — Un sabor dulce

*Escena* · Lugar: Nieve abierta del norte · Posición: x 48 %, y 9 %

Llegan desde: `hongos-morados`

**Narración** (leer en voz alta):
> El primer bocado es dulce. El segundo, amargo. Al momento, a quien los ha probado se le revuelve el estómago, se le nubla la vista y cae de rodillas en la nieve, temblando de frío por dentro. Tarda un buen rato en poder levantarse. Ahora entendéis por qué ningún animal se acerca a esas piedras.

**Para el máster:** Quien se los haya comido pierde 2 de vida.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `camino-este` — El porteador

*Escena* · Lugar: Pasillo del valle, al este del vado · Posición: x 60 %, y 65 %

Llegan desde: `cristal-resuelto`, `cristal-sangre`, `cuerpo`, `emboscada-final`, `espada-cogida`, `espada-dejada`, `hongos-morados-comidos`, `hongos-morados`, `hongos-rojos`, `paquidermo-cresta`, `paquidermo-frente`, `vado`

**Narración** (leer en voz alta):
> Desde el vado seguís las huellas grandes y redondas hacia el este. Pasáis junto a una piedra redonda y entráis en un pasillo de nieve entre una cresta baja, a la izquierda, y un gran círculo de roca con pinos, a la derecha. En medio del pasillo, de espaldas, hay un guerrero enorme con cabeza de elefante y armadura pesada, con un barril atado a la espalda. Resopla por la trompa y repite: «Barriles al paso. Antes de la nave». Al oíros, se da la vuelta y os cierra el camino con una maza en la mano.

**Para el máster:** Dos formas: de frente o subiendo a la cresta baja para caerle encima (los héroes atacan primero).

**Pregunta:** ¿Cómo lo enfrentáis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Lo atacamos de frente | Atacarlo de frente. | `paquidermo-frente` | siempre | Combate normal en el pasillo. |
| 2 | Subimos a la cresta baja y le caemos encima | Subir a la cresta baja y caerle encima. | `paquidermo-cresta` | siempre | Los héroes atacan primero; el porteador ya los ha visto, pero no puede subir. |

### `paquidermo-frente` — Colmillos y trompa

*Combate* · Lugar: Pasillo del valle · Posición: x 66 %, y 66 % · Pone marcas: `paso-libre`

Llegan desde: `camino-este`

**Narración** (leer en voz alta):
> Os lanzáis de frente por el pasillo. El porteador baja la cabeza y carga como una avalancha, con la maza en alto y el barril golpeándole la espalda. La nieve salta a cada paso que da. A un lado, la cresta; al otro, la roca del círculo: no hay sitio para esquivarlo. Aguantad el golpe.

**Combate:** Paquidermo Acorazado. Combate normal. El pasillo es estrecho: carga en línea recta. *Despliegue:* El porteador en medio del pasillo; el grupo delante, entre la cresta y el círculo de roca.

**Tras el combate:**
> El porteador se derrumba y el barril de su espalda se parte contra la nieve y suelta un polvo negro que huele a pólvora. En el cinto lleva una tablilla con muchas rayas, una por cada barril llevado al otro lado del paso del este. El pasillo queda libre. Al salir por su extremo este, al sudeste, al pie de la pared de roca, veis un bulto largo envuelto en sábanas blancas, atado con cuerdas. Al este, entre los pinos del final del risco largo y la pared de roca, se abre el paso.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `paquidermo-cresta` — Desde la cresta baja

*Combate* · Lugar: Cresta baja, sobre el pasillo · Posición: x 63 %, y 61 % · Pone marcas: `paso-libre`

Llegan desde: `camino-este`

**Narración** (leer en voz alta):
> Subís a la cresta baja por su extremo oeste y avanzáis por encima, agachados. El porteador os sigue por abajo resoplando, sin poder subir con su peso. Cuando lo tenéis justo debajo, saltáis todos a la vez sobre su espalda y su barril. Se tambalea y brama, pero ya le estáis golpeando.

**Combate:** Paquidermo Acorazado. Los héroes atacan primero. *Despliegue:* El grupo cae sobre el porteador desde la cresta, en medio del pasillo.

**Tras el combate:**
> El porteador se derrumba y el barril de su espalda se parte contra la nieve y suelta un polvo negro que huele a pólvora. En el cinto lleva una tablilla con muchas rayas, una por cada barril llevado al otro lado del paso del este. El pasillo queda libre. Al salir por su extremo este, al sudeste, al pie de la pared de roca, veis un bulto largo envuelto en sábanas blancas, atado con cuerdas. Al este, entre los pinos del final del risco largo y la pared de roca, se abre el paso.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cuerpo` — El cuerpo envuelto

*Escena* · Lugar: Al pie de la pared del este · Posición: x 87 %, y 88 %

Llegan desde: `cristal-resuelto`, `cristal-sangre`, `cuerpo`, `emboscada-final`, `espada-cogida`, `espada-dejada`, `hongos-morados-comidos`, `hongos-morados`, `hongos-rojos`, `paquidermo-cresta`, `paquidermo-frente`, `vado`

**Narración** (leer en voz alta):
> Cruzáis la nieve hasta el pie de la pared de roca. El bulto es un cuerpo envuelto en sábanas viejas, tiesas de escarcha y atadas con cuerdas. Bajo la tela se adivina la forma de una espada sobre el pecho. Cuando os acercáis, de las sábanas sale una voz fría y cansada: «Quien me desenvuelva, que no toque mi espada. La gárgola la maldijo. Quien la empuñe cargará con su frío hasta el último de sus días».

**Para el máster:** La maldición es real: si alguien coge la espada, pierde 2 de vida máxima para siempre.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Lo desenvolvemos | Desenvolverlo. | `cuerpo-abierto` | siempre | Aparece la espada. |
| 2 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 3 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 4 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 5 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 6 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 7 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 8 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 9 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `cuerpo-abierto` — La espada maldita

*Escena* · Lugar: Al pie de la pared del este · Posición: x 87 %, y 89 %

Llegan desde: `cuerpo`

**Narración** (leer en voz alta):
> Cortáis las cuerdas y apartáis las sábanas. Debajo hay un caballero con una armadura vieja, helado y en paz, y alguien le ha grabado a golpes la gárgola de Vórtiga en el pecho, como castigo. Tiene las manos cruzadas sobre una espada larga de hoja azulada, cubierta de escarcha, que brilla como si estuviera recién forjada. Es la mejor espada que habéis visto nunca. La voz repite, más baja: «Quien la empuñe, cargará con su frío».

**Para el máster:** Espada larga: +2 de daño, 1 mano (solo la puede usar una clase que tenga espada en su carta). Quien la coja queda maldito: −2 de vida máxima para siempre; no se quita con nada.

**Pregunta:** ¿Alguien coge la espada?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 | Sí, uno de nosotros la coge | Sí, uno la coge. | `espada-cogida` | siempre | Espada larga (+2 de daño) y −2 de vida máxima para siempre. |
| 2 | No, la dejamos con su dueño | No, dejarla con su dueño. | `espada-dejada` | siempre |  |

### `espada-cogida` — El frío de la gárgola

*Escena* · Lugar: Al pie de la pared del este · Posición: x 87 %, y 89 % · Pone marcas: `maldito`

Llegan desde: `cuerpo-abierto`

**Narración** (leer en voz alta):
> En cuanto los dedos se cierran sobre la empuñadura, un frío terrible sube por el brazo y se mete en el pecho, como si el corazón se llenara de escarcha. Por un momento cuesta respirar. Luego pasa, pero no del todo: algo de ese frío se queda dentro para siempre. La espada, en cambio, es ligera y perfecta. La voz de las sábanas suspira: «Ya es tuya. Y su frío también». Y se calla.

**Para el máster:** El héroe que la cogió gana la Espada larga (+2 de daño) y pierde 2 de vida máxima para siempre. La maldición no se quita con nada.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `espada-dejada` — En paz

*Escena* · Lugar: Al pie de la pared del este · Posición: x 87 %, y 89 %

Llegan desde: `cuerpo-abierto`

**Narración** (leer en voz alta):
> Nadie toca la espada. Volvéis a cubrir al caballero con las sábanas y le dejáis las manos cruzadas sobre la empuñadura, como estaba. La voz suspira, aliviada: «Gracias. Que la gárgola no os encuentre nunca». Después, solo se oye el viento contra la pared de roca.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `emboscada-final` — La emboscada del paso

*Combate* · Lugar: Al pie del final del risco largo · Posición: x 89 %, y 57 % · Pone marcas: `emboscada-final`

Llegan desde: `cristal-resuelto`, `cristal-sangre`, `cuerpo`, `emboscada-final`, `espada-cogida`, `espada-dejada`, `hongos-morados-comidos`, `hongos-morados`, `hongos-rojos`, `paquidermo-cresta`, `paquidermo-frente`, `vado`

**Narración** (leer en voz alta):
> Camináis hacia el paso del este y pasáis bajo el final del risco largo, alto y coronado de pinos. De pronto oís una voz que no suena en el aire, sino dentro de vuestra cabeza: «Os estábamos esperando». Una risa aguda baja del risco. Dos figuras saltan desde lo alto: un ser de piel violeta con tentáculos en la cara y una bruja de melena negra rodeada de llamas, con una calavera en la mano. Caen delante de vosotros, cerrando el paso, y atacan antes de que podáis reaccionar.

**Combate:** Devorador de Mentes + Bruja Cazacráneos. Emboscada: atacan primero. *Despliegue:* Los dos caen del risco entre el grupo y el paso del este.

**Tras el combate:**
> La bruja cae entre sus propias llamas y el emisario se desploma en la nieve, con los tentáculos quietos. La voz de vuestra cabeza se apaga de golpe. En su armadura lleva una orden sellada con la gárgola de Vórtiga: «Mañana, al anochecer, la nave bajará al rellano del otro lado del paso a por los barriles. Que nadie se acerque». Es lo mismo que os mostró el cristal. El paso del este está libre.

**Pregunta:** ¿Qué hacéis?

| # | Opción (botón) | Se lee | Va a | Condición | Nota para el máster |
|---|---|---|---|---|---|
| 1 ᶜ | Probamos los hongos rojos de la roca | Probar los hongos rojos de la roca. | `hongos-rojos` | salvo `hongos-rojos-comidos` | Quien se los coma recupera 2 de vida. |
| 2 ᶜ | Subimos por la orilla hasta el cristal del mapa | Subir por la orilla hasta el cristal del mapa. | `cristal` | salvo `vision` | El enigma del capítulo: no se puede saltar. |
| 3 ᶜ | Vamos a ver los hongos morados del norte | Ir a ver los hongos morados del norte. | `hongos-morados` | si `vision`; salvo `hongos-morados` | Quien se los coma pierde 2 de vida. |
| 4 ᶜ | Seguimos las huellas hacia el este, por el valle | Seguir las huellas hacia el este, por el valle. | `camino-este` | salvo `paso-libre` | El porteador cierra el pasillo: combate. |
| 5 ᶜ | Vamos a ver el cuerpo envuelto en sábanas | Ir a ver el cuerpo envuelto en sábanas. | `cuerpo` | si `paso-libre`; salvo `cuerpo` | Habla de una maldición; dentro hay una espada. |
| 6 ᶜ | Vamos hacia el paso del este, a salir de aquí | Ir hacia el paso del este, a salir de aquí. | `emboscada-final` | si `vision` y `paso-libre`; salvo `emboscada-final` | Emboscada: saltan desde el risco largo y atacan primero. |
| 7 ᶜ | Nos asomamos al paso del este y volvemos a la taberna | Asomarse al paso del este y volver a la taberna. | `fin` | si `emboscada-final` |  |
| 8 ᶜ | Volvemos a cruzar el arroyo para ver la pala tirada | Volver a cruzar el arroyo para ver la pala tirada. | `vado-vuelta` | salvo `pala` o `vado-vuelta` | Otra tirada al cruzar: quien falle pierde 1 de vida. |

ᶜ = viene de opciones comunes; si va al mismo destino que otra opción ya visible, no se muestra.

### `fin` — Rumbo a la nave

*Fin* · Lugar: Paso del este · Posición: x 97 %, y 61 %

Llegan desde: `cristal-resuelto`, `cristal-sangre`, `cuerpo`, `emboscada-final`, `espada-cogida`, `espada-dejada`, `hongos-morados-comidos`, `hongos-morados`, `hongos-rojos`, `paquidermo-cresta`, `paquidermo-frente`, `vado`

**Narración** (leer en voz alta):
> Os asomáis al paso del este, entre los pinos y la pared de roca. Al otro lado, más abajo, está el rellano de piedra que os mostró el cristal, con los barriles de la Hermandad apilados. Volvéis a la taberna con el frío metido en los huesos, coméis, dormís un poco y se lo contáis todo a Tormund. El viejo os da un abrazo de oso y una advertencia: «Esa gárgola no baja nunca de su nave». Al caer la tarde siguiente volvéis al rellano, vaciáis unos barriles, os metéis dentro y cerráis las tapas. Al anochecer, una sombra enorme tapa las estrellas: la nave de hueso ha llegado.

**Fin del capítulo** (la carta añade la vuelta a la taberna: monedas de eventos, cofres, compras).

