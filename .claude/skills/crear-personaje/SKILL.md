---
name: crear-personaje
description: Crea una clase de personaje completa para el juego de D&D de La Taberna (JSON, imágenes generadas con Qwen-Image 2512 local, narraciones de audio con Qwen3-TTS local, efectos, registro en el catálogo (pestaña Héroes)), usando la clase Druida como plantilla exacta. Úsala cuando el usuario pida crear/añadir un personaje, clase o héroe nuevo, siempre a partir de una descripción escrita (nunca de una foto).
---

# Crear una clase de personaje

> **GPU: cada modelo se carga una sola vez.** Si hay varios personajes, trabaja por fases: primero TODAS las imágenes en un solo `generar_imagen.py --lote` (ComfyUI mantiene Qwen-Image cargado), luego `parar_comfyui.sh` una vez, luego TODOS los audios en una sola ejecución (la narración va en batch, `LOTE_QWEN` en `narracion/generar_audio.py`). Nunca alternar imagen → audio por personaje.

Hay **dos clases de referencia** ya iteradas (más las demás clases existentes, que se revisan en la sección 0b); léelas siempre (JSON, `efectos.js`/`efectos.css` y mira sus imágenes con Read) antes de crear nada y úsalas como contexto:
- **Druida** (`public/personajes/clases/druida/`): plantilla base de **2 poderes + 2 dones** (18 imágenes).
- **Paladín** (`public/personajes/clases/paladin/`): referencia de **3 roles** (tanque / sanador / DPS), de descripciones claras y de texto largo con scroll (24 imágenes).
Toda clase nueva replica su estructura, cantidad de cartas y convención de imágenes. No inventes otro esquema. Idioma: todo en español (ids, textos); archivos y ids en kebab-case sin tildes.

## Flujo de trabajo (orden obligatorio)
0. **Revisa las clases existentes (sección 0b)**: inventario de habilidades, balance y mecánicas, antes de diseñar nada.
1. Datos de partida (sección 1) y JSON de la clase (sección 2), con la `descripcion` final de las 2 cartas de personaje: **esa descripción es el texto de la narración**, así que debe quedar definitiva *antes* de generar el audio.
2. **Etapa de imágenes** (sección 3): asegura ComfyUI, genera **todas** las imágenes y, al terminar, **apágalo** con `bash .claude/skills/crear-personaje/scripts/parar_comfyui.sh`.
3. **Etapa de audio** (sección 3b, obligatoria; solo con ComfyUI apagado): genera un mp3 por cada carta de personaje. El audio se enlaza en el JSON (`narracion`) y se reproduce desde el medallón ▶ del frente de la carta.
4. Efectos y registro en `clases.json` (sección 4), desbordes (sección 5) y verificación (sección 6).
**Imágenes y audio van siempre por separado, nunca a la vez: los dos modelos no caben juntos en la GPU de 12 GB** (medido: con Qwen-Image cargado en ComfyUI la GPU está en ~10-11 GB; el audio necesita ~6-9 GB en batch). Una etapa, se libera la GPU, la otra. No arranques ComfyUI mientras generas audios, ni lances audios mientras ComfyUI esté encendido.
No des la clase por terminada sin sus 2 narraciones: una carta de personaje sin audio es una clase incompleta.

## 0. Entorno y modelos locales (imágenes y audio)
**Dependencias de Python: un único `pyproject.toml` en la raíz del repo** (+ `uv.lock`), con `uv` y un solo `.venv/` (`make setup` = `uv sync --all-groups`). Nunca `pip install` global, `requirements.txt` sueltos ni otro `.toml` (tampoco en `~/ia`). **Sin forzar versiones**: nada de `override-dependencies` ni pins artificiales; si hay que añadir un paquete, prueba `uv lock` en una copia y descártalo si no resuelve de forma natural (Chatterbox se descartó así: exige `torch 2.6` y ComfyUI usa `2.11`). Grupos: base (`edge-tts`, `pedalboard`), `imagenes` (ComfyUI) y `voces` (`qwen-tts`).

| | Imágenes | Audio (narración) |
|---|---|---|
| Modelo | Stable Diffusion XL Base 1.0 en ComfyUI v0.46.0 | Qwen3-TTS 1.7B Base (clona una voz) |
| Dónde vive | código y checkpoint (~7 GB) en `~/ia/ComfyUI`; servidor en `http://127.0.0.1:8188` | pesos (~4,3 GB) en la caché de Hugging Face (`~/.cache/huggingface`); voz de referencia en `narracion/voz/` (en el repo) |
| Asegurar el despliegue | `bash .claude/skills/crear-personaje/scripts/asegurar_comfyui.sh` | `bash .claude/skills/crear-personaje/scripts/asegurar_voz.sh` |
| Si falta algo | sale con código 2 → **pregunta al usuario** (descargas grandes) y reejecuta con `--instalar` | igual: código 2 → pregunta y `--instalar` |
| Generar | `scripts/generar_imagen.py` (sección 3) | `make audio ARGS="..."` (sección 3b) |

Protocolo (para imágenes y audio): **antes de generar, ejecuta el script `asegurar_*` correspondiente**; es idempotente (si ya está listo no hace nada). Scripts de `scripts/`: `asegurar_comfyui.sh`, `parar_comfyui.sh` y `asegurar_voz.sh`. Códigos de `asegurar_comfyui.sh`: 0 listo, 2 falta algo instalable, 3 faltan `git`/`uv`, 4-6 falló el clonado/entorno/descarga, 7 no respondió a tiempo. De `asegurar_voz.sh`: 0 listo, 2 falta algo instalable, 3 falta la voz de referencia (`narracion/voz/narradora.wav` + `.txt`, la aporta el repo; no se instala), 4 poca VRAM libre, 5 falló la instalación. Ante un fallo lee el mensaje y el log (`~/ia/comfyui.log`) y corrige la causa; no te saltes la generación ni cambies de modelo ni uses servicios externos.
- **Imágenes y audio nunca a la vez (GPU de 12 GB)**: ComfyUI es un servidor que **mantiene Qwen-Image cargado en la GPU mientras esté encendido** (~10-11 GB en uso); el audio es un proceso que carga Qwen3-TTS (~6 GB), genera y termina (libera la GPU solo). Por eso: primero la etapa de imágenes completa, luego `bash .claude/skills/crear-personaje/scripts/parar_comfyui.sh` (apaga ComfyUI, espera a que la GPU quede libre y muestra la VRAM; idempotente), luego la etapa de audio. `asegurar_voz.sh` se niega a seguir (código 4) si hay menos de ~6 GB libres, y te dice que ejecutes `parar_comfyui.sh`. Si necesitas más imágenes después de los audios, vuelve a ejecutar `asegurar_comfyui.sh` (el audio ya habrá terminado y liberado la GPU). Usa siempre estos scripts para apagar ComfyUI: no uses `pkill -f` con el nombre del proceso (puede matar tu propia shell).
- El primer arranque de ComfyUI tras `make setup` puede tardar varios minutos; `asegurar_comfyui.sh` espera hasta 3 min (código 7 = no respondió a tiempo, pero puede seguir cargando: reejecuta el script). `generar_imagen.py` usa siempre el puerto 8188: no cambies `PUERTO`.
- Avisos que **no** son errores: ComfyUI "PYTORCH CUDA VERSION BELOW 13.0" (se usa cu128 a propósito por el driver) y Qwen3-TTS "SoX could not be found" / "flash-attn is not installed".
- Esta skill cubre **imagen y audio**; no hay ningún modelo de vídeo desplegado.

## 0b. Revisar las clases existentes (obligatorio, antes de diseñar)
Antes de proponer poderes, dones, habilidades o reglas, **lee los JSON de todos los personajes ya creados** para no repetirte y respetar el balance. Cubre **todas** las carpetas de `public/personajes/clases/` (también las aún no registradas en `clases.json`), no solo Druida y Paladín.
1. Ejecuta el inventario: `python3 .claude/skills/crear-personaje/scripts/inventario_clases.py` (por clase: armas, reglas de clase y de raza, poderes con rango/valor/subtítulo, dones y nombres de habilidad compartidos). Para el detalle completo abre cada `clases/<clase>/<clase>.json` con Read.
2. Haz una **tabla mental (o en el resumen)** de: roles cubiertos, mecánicas ya usadas (curar, escudo/reducción de daño, daño a varios, resurrección, duplicar daño, repetir tirada, +1 a tiradas…), armas usadas y temáticas/elementos de las clases.
3. **Variedad (regla)**: la clase nueva debe aportar mecánicas distintas. Ninguna habilidad especial ni don puede ser un calco de otra de otra clase con distinto nombre: si el efecto ya existe, cambia el *qué* (otro objetivo, otra condición, otro tipo de efecto: robar vida, empujar, aturdir, marcar, tirada extra, etc.) o el *cuándo*. Nombres de habilidad **únicos entre clases** (cada nombre = un icono) salvo los ataques básicos, que comparten nombres y valores a propósito (sección 2). Las `reglas` de clase y `reglas_raza` también deben ser nuevas, no copias de las existentes con otras palabras.
4. **Balance (regla)**: los números salen de la sección 2b y deben ser comparables a las clases ya creadas (mismos umbrales por rol, mismos rangos de valor, mismo valor esperado). Un don o regla nueva no debe ser claramente más fuerte ni más débil que los existentes de su tipo (p. ej. un don «una vez por tablero» comparable en potencia a *Instinto Salvaje*, *Égida Inquebrantable* o *Plegaria de Resurrección*). Si una mecánica existente es la referencia, compara contra ella.
5. **Qué conservar**: es normal que se repita lo estructural (esquema, cantidad de cartas, ataques básicos, tabla `11-16 / 17+`, títulos de bloque). Lo que debe variar es lo creativo: temática, mecánicas de las habilidades especiales, dones, reglas de clase/raza, armas y estética.
6. En el resumen final di brevemente en qué se diferencia la clase nueva de las existentes y con qué clase comparaste el balance.

## 1. Entrada y datos de partida
El usuario da siempre una **descripción** (rasgos, ropa, colores, objeto/arma, temática). **Nunca esperes ni pidas una foto o imagen de referencia** (regla del usuario: las fotos daban imágenes poco fieles); todas las imágenes salen de la descripción con txt2img. Pide solo lo que falte (y comprueba las armas contra la tienda, sección 1c) y no puedas decidir con criterio propio: nombre de la clase, **qué personajes hay (sección 1d)**, raza(s), temática de los 2 poderes y de los 2 dones. Si dejan libertad, propón todo coherente y avanza.

## 1b. Variante de tres roles (referencia: Paladín)
Por defecto la clase tiene **2 poderes y 2 dones** (Druida). Si el usuario pide **tres roles** (tanque / sanador / DPS u otra terna), o la descripción lo implica, sigue el **Paladín** (`clases/paladin/paladin.json`): **un rol = un poder (niveles 1 y 2)** y el paso 2 pasa a ser "Elige tu poder" con 3 opciones. Hay **3 dones** (el paladín: *Plegaria de Resurrección*, *Égida Inquebrantable* y *Furia Divina*; ninguno tira dado, ver sección 2). Todo lo demás es igual:

| | 2 poderes (Druida) | 3 roles (Paladín) |
|---|---|---|
| Cartas `tabla` | 4 | 6 (3 roles × 2 niveles) |
| Cartas `ilustrada` (dones) | 2 | 3 (sin tirada; con o sin `nombre_habilidad`) |
| Opciones en "Elige tu poder" y "Elige tu don" | 2 y 2 | 3 y 3 |
| Ataques básicos (mismos nombres y valores; umbral por rol, ver 2b) | 4 | 4 |
| Habilidades especiales | 8 | 12 |
| Iconos de habilidad | 12 | 16 |
| Imágenes totales | 18 | 24 (2 retratos + 3 portadas + 3 dones + 16 iconos) |
| Efectos en `efectos.js` | 2 | los que haga falta: uno por rol y los dones pueden tener el suyo (el paladín: `castigo`, `luz`, `egida`, `resurreccion`; `temas` agrupa en 3 pantallas finales) |

Cómo se diferencian los roles en el paladín (copia el patrón; los números exactos y su porqué están en la sección 2b):
- **DPS** (*Castigo Divino*): ataques básicos `5-11 / 12+`; tabla `11-16 / 17+`, subtítulo "Ataque especial", valores 2-3 (nivel 1) y 3-4 (nivel 2).
- **Tanque** (*Bastión Sagrado*): ataques básicos **más difíciles** `7-13 / 14+`; tabla `11-16 / 17+`, subtítulo "Conjuro de protección", valores 1-2 y 2-3; la descripción explica la mecánica (reduce el siguiente ataque enemigo en tantos puntos como indique la habilidad, se suma el escudo).
- **Sanador** (*Luz Sanadora*): ataques básicos **los más difíciles** `9-15 / 16+`; tabla `11-16 / 17+`, subtítulo "Conjuro de sanación", valores 1-2 y 2-3.
- Los ataques básicos mantienen **mismos nombres, mismos valores y subtítulo "Ataque básico"** en los 3 roles (en el druida, "Conjuro de ataque"): solo cambia el umbral del d20 según el rol (mismo nombre → mismo icono, se genera una vez). La carta del personaje incluye `reglas_raza` (p. ej. dracónidos: +1 de vida máxima e inmunes al fuego).
Si los roles son otros, aplica la misma lógica según su función. El catálogo ya admite 3 opciones por paso (carrusel); no hay que tocar código.

## 1c. Armas: solo las de la tienda (regla obligatoria)
Las armas que puede usar un personaje son **únicamente las que se venden en la tienda** (`public/mesa-k7q2.html` → datos en `public/tienda/js/datos/tienda.js`, grupo `"Armas"`). **No inventes armas** (ni "martillo rúnico", "katana", etc.). Lee la lista actual del archivo cada vez (puede cambiar):
```bash
sed -n '/name: "Armas"/,/items:/p' public/tienda/js/datos/tienda.js     # nombre, unidades, precio, daño (+), manos
```
Hoy: Espada corta (1 mano, +1), Espada larga (1, +2), Alabarda (2, +3), Espada doble (2, +3), Puñal (1, +1), Daga (1, +1), Arco (2, +2), Hacha corta (1, +1), Maza (1, +2). Reglas de la tienda: máximo 2 armas, una por mano; las de 2 manos ocupan ambas. El **Escudo** no es arma: está en el grupo "Armaduras" (también de la tienda).
- `clase.armas` (**las que hagan sentido, no hay máximo**: 2, 3, 4… según la temática; el "máximo 2" de la tienda es lo que se *lleva a la vez*, no cuántas puede usar la clase) y cualquier mención de armas en `clase.reglas`, descripciones de personaje, habilidades y dones salen **solo de esa lista**, con el nombre exacto de la tienda. Elige las que encajen con la temática y el rol (el pícaro: Daga/Puñal; el arquero: Arco…). Si una de las dos es de 2 manos, la otra no puede ser usada a la vez: acláralo en `reglas` o elige dos de 1 mano.
- Una clase puede incluir además el escudo (Armaduras) si encaja. Si la temática pide algo que no está en la tienda (p. ej. un libro de conjuros, un martillo), **no lo pongas como arma**: usa la más cercana de la tienda (Maza por martillo) o pregunta al usuario, y dilo en el resumen.
- Los retratos y dones: pinta al personaje **empuñando esas armas** (prompt con "holding a short sword", "a mace", etc.) para que la imagen coincida con la carta.
- Los números de daño de habilidades y el "Daño (+)" del arma no se contradicen: las habilidades no deben duplicar ni anular lo que ya da el arma.

### Sin topes artificiales en armas, habilidades de clase y de raza
Los ejemplos del druida y el paladín tienen 2 de cada, pero **no es un límite**. `clase.armas`, `clase.reglas` y `reglas_raza` pueden tener las entradas que hagan sentido para el personaje (un guerrero puede usar 5 armas; una raza puede tener 3 habilidades). No rellenes por cuota ni recortes por cuota: cada entrada debe aportar algo y ser clara. Si hay muchas, el scroll del dorso (sección 5) las contiene. **Las `reglas` de clase no pueden ser restricciones obvias**: ni «solo puede ser DPS/tanque/sanador» (ya lo dicen sus poderes) ni «no puede usar armas de 2 manos / escudo» (ya se ve en `armas`). Cada regla debe dar algo nuevo y jugable (p. ej. «Ataque furtivo: el primer ataque que aciertes en cada combate hace 2 puntos de daño extra»). Los topes de 2 que sí aplican son otros (2 ataques básicos por nivel, 2 habilidades especiales por poder y nivel).

## 1d. Personajes: hombre, mujer y raza de cada uno (regla del usuario)
El usuario juega con figuritas reales y no las tiene de todos los sexos, así que **la instrucción debe decir explícitamente qué personajes tiene la clase**: hombre y mujer, solo hombre o solo mujer. Si no lo dice, **pregúntalo** antes de generar (no des por hecho que hay los dos).
- **Razas**: cada carta `personaje` tiene su propia `raza`. Pueden ser **iguales** (p. ej. Dracónido / Dracónida) o **distintas** (p. ej. Pícaro: Valerian Nox, humano; Lirien Hojaplata, elfa) según la instrucción. Si no se dice nada de la raza de uno de ellos, usa la misma que la del otro.
- **Nombres**: si son de la misma raza pueden compartir apellido (familia). Si son de razas distintas, vienen de otra familia y otro linaje: **nombre y apellido totalmente distintos**.
- **`reglas_raza` iguales para una misma raza en todo el juego**: si la raza ya existe en otra clase (corre `inventario_clases.py`), copia sus `reglas_raza` exactas (p. ej. la guerrera tiefling Zarya Brasanegra lleva las mismas que antes tenía el Pícaro tiefling). Si esas reglas no encajan con la nueva clase, cámbialas en todas las clases donde aparezca la raza, para que sigan coincidiendo. Una raza nueva lleva reglas nuevas (pasivas, sin copiar las de otras razas).
- **Solo un personaje**: una sola carta `personaje` y una sola opción en «¿Quién eres?» (Hombre o Mujer), con su retrato y su narración.
- Si cambia la raza de un personaje existente o se sustituye uno, regenera su retrato, su narración y las ilustraciones de los dones que muestren a la raza anterior.

## 2. Estructura obligatoria (idéntica al druida)
Parte de `references/plantilla.json` (copia fiel del esquema del druida con marcadores). Resultado en `public/personajes/clases/<clase>/<clase>.json`:

| Elemento | Cantidad | Detalle |
|---|---|---|
| `clase` | 1 | `nombre`, `reglas` (habilidades de clase: **bonificaciones o mecánicas propias, nunca restricciones evidentes**; no hay tope, las que hagan sentido), `armas` (**de la tienda**, ver 1c; **sin tope de 2**) |
| Cartas `personaje` | 1-2 | Hombre y/o mujer según lo dictado (sección 1d; cada una con su `raza`, que puede ser distinta; `reglas_raza` = habilidades de raza, **las que hagan sentido, sin tope de 2**), con `descripcion` (~160-180 caracteres, ver 3b) **y `narracion`** (el mp3 de esa descripción, sección 3b) |
| Cartas `tabla` | 4 | 2 poderes × niveles 1 y 2. id `<poder>-nivel-<n>` |
| Cartas `ilustrada` | 2 | Los 2 dones, "una vez por tablero de mazmorra". **Regla del usuario: un don siempre se aplica, nunca pide tirar un d20 y sacar 12+** (sin `tabla`; y sin escribir «sin tirar dados», es obvio). Solo se conservan dados que sean la mecánica propia del don (p. ej. el 2d6 «pareja» de *Frenesí* del Berserker o el 1d4 de *El Curandero*). Pueden llevar `nombre_habilidad` |
| `seleccion` | 3 pasos | "¿Quién eres?" (Hombre/Mujer, o una sola opción si solo hay uno) → "Elige tu poder" (2 opciones, `portada: true`, cartas nivel-1 y nivel-2) → "Elige tu don" (2 opciones) |

Cada carta `tabla`: `ataques` = **2 ataques básicos por nivel** (umbrales según el rol, sección 2b; subtítulo "Conjuro de ataque" o equivalente) y `tabla` = **2 habilidades especiales** (sin fila «No ocurre nada»). Los ataques básicos del nivel tienen **los mismos nombres y valores en todos los poderes** (mismo icono, se genera una vez); solo el umbral d20 cambia por rol. Totales por clase base: **4 ataques básicos + 8 habilidades especiales = 12 iconos** (16 con tres roles).
Valores y rangos: **ver la sección 2b (balance por rol)**; no los inventes. `rango_d20` siempre texto. Toda fila con `nombre` lleva `valor` y `subtitulo`. Nombres de habilidades distintos entre sí (cada uno = un icono propio).

## 2b. Balance de dados por rol (obligatorio)
Todo poder pertenece a un **rol** (DPS, tanque o sanador; en la variante de 2 poderes: ofensivo = DPS y apoyo = sanador). El rol decide la dificultad del **ataque básico**; la **tabla especial** es igual para todos los roles. Un tanque o un sanador debe costar más hacer daño que a un DPS, pero sus poderes siguen siendo útiles.

**Ataques básicos por rol** (mismos nombres y valores en todos; solo cambia el umbral). Cada nivel tiene 2 ataques: el normal y el fuerte. **Los ataques básicos se escriben siempre como rangos (`5-11` y `12+`), nunca como `5+ / 12+` solapados**: así cada tirada da un solo resultado y el formato es igual al de la tabla especial. **Nunca se escribe la fila «No ocurre nada»** (ni en ataques básicos ni en la tabla especial ni en los dones): las tiradas por debajo del primer rango no hacen nada y no se muestran, así se gana espacio para el texto.

| Rol | Umbrales d20 | Valores nv1 | Valores nv2 | Valor esperado nv1 / nv2 |
|---|---|---|---|---|
| DPS | `5-11` / `12+` | 1 y 2 | 2 y 3 | 1.25 / 2.05 |
| Tanque | `7-13` / `14+` | 1 y 2 | 2 y 3 | 1.05 / 1.75 |
| Sanador | `9-15` / `16+` | 1 y 2 | 2 y 3 | 0.85 / 1.45 |

**Tabla especial (todos los roles igual)**: `11-16` / `17+` (1-10 no hace nada y no se muestra). Valores: DPS (ataque especial) 2-3 en nivel 1 y 3-4 en nivel 2; tanque y sanador 1-2 y 2-3. Así el ataque especial falla el 50 % (como las sanaciones y protecciones) y no queda peor que el ataque básico (antes `1-14 / 15-18 / 19+` fallaba el 70 % y no compensaba).

Los títulos de los dos bloques de la carta son genéricos para todos los roles: **«Habilidades básicas»** y **«Habilidades especiales»** (`ETIQUETAS` en `app/datos.js`; no los cambies por clase). El `subtitulo` de cada fila sí describe su tipo ("Ataque básico", "Conjuro de sanación", "Conjuro de protección"…).

Reglas del criterio (aplícalas también a roles que no sean estos tres):
- Jerarquía del daño: **DPS > tanque > sanador**. Cada escalón baja ~15-20 % el valor esperado del ataque básico, subiendo el umbral (nunca cambies los `valor` de los básicos para eso: la carta se mantiene uniforme).
- Cuanto más difícil es sacar un rango, mayor es el valor (probabilidad × valor ≈ constante por nivel).
- Una habilidad con riesgo no debe tener **valor esperado menor** que un ataque básico del mismo rol y nivel sin una ventaja clara (efecto extra, a varios objetivos, etc.); si la tiene, escríbela en la `descripcion`.
- Evita rangos de 2 caras o menos (p. ej. `19+` = 10 %): casi nunca salen. El escalón alto empieza en `17+`.
- Un rol nuevo (p. ej. un controlador o apoyo ofensivo): ubícalo entre los escalones anteriores, calcula el valor esperado y explica la decisión al usuario en el resumen.
- Comprueba los cálculos antes de dar la clase por terminada (valor esperado = Σ probabilidad × valor; cada cara del d20 = 5 %).

### Las habilidades deben entenderse (regla de contenido)
Un jugador debe saber qué hace cada habilidad con solo leer la carta. **Prohibido** nombres o descripciones ambiguos o solo "bonitos" ("Danza de las sombras", "Bendición eterna", "Furia primigenia" sin decir qué hacen).
- **Nombre de habilidad**: evocador pero con el verbo/efecto reconocible (Golpe de Escudo, Luz Sanadora, Muro de Fe). Si el nombre es poético, el subtítulo lo aclara (`subtitulo`: "Ataque cuerpo a cuerpo", "Curación a un aliado", "Reduce el daño recibido"…); nunca dejes un subtítulo genérico que no informe.
- Modelo a imitar: la descripción de *Bastión Sagrado* ("elige a un aliado (o a ti). El próximo ataque enemigo que reciba ese aliado se reduce en tantos puntos como indique la habilidad…") y la de *Égida Inquebrantable* (cuándo, a quién, cuánto, hasta cuándo).
- **`descripcion`** de cada carta `tabla` y de los dones: di explícitamente **qué ocurre, a quién (a ti, a un aliado, a todos los aliados, a un enemigo), cuánto (dados/puntos), cuántas veces (una vez por tablero de mazmorra, por turno…) y las excepciones** (como "no afecta a no-muertos" en el curandero). Sin metáforas que oculten la regla.
- Todo efecto con número lleva el número ("1d4", "+2", "el doble de daño"); el `valor` de la fila coincide con lo que dice el texto.
- **Texto largo = scroll, no recortar**: prefiere una explicación clara y completa antes que una corta y ambigua (ver sección de desbordes).
- Antes de terminar, relee cada habilidad como si fuera la primera vez que ves el juego: ¿se entiende qué hace y cuánto? Si no, reescribe.

## 3. Imágenes (`clases/<clase>/imagenes/`)
Total esperado: **18** (24 con tres roles). Rutas por convención (las resuelve `app/datos.js`; si no coinciden la carta sale sin imagen):

| Imagen | Ruta | Tamaño final | `--tipo` | Complejidad |
|---|---|---|---|---|
| Retrato personaje (×2) | `<id-carta>.webp` | 907×1117 | `retrato` | Alta, sin límite. Estilo cómic de tinta como Pipo/Selene |
| Portada de poder (×2) | `<slug(etiqueta)>.webp` | 512×512 circular | `portada` | Emblema plano, simple |
| Don (×2) | `<id-carta>.webp` | 800×800 | `don` | Alta, sin límite (son grandes) |
| Icono habilidad (×12) | `habilidades/<slug(nombre)>.webp` | 256×256 circular | `habilidad` | **Muy simple**: un símbolo, 3 colores planos |

`slug` = minúsculas, sin tildes, no alfanumérico → `-`. Todo `.webp`. Los iconos y portadas son circulares con alfa (el script ya aplica la máscara). **Los iconos se ven diminutos (~28 px en la carta): un solo símbolo grande, siluetas gruesas, cero detalle, nada de texto.** Nunca prompts complejos para `habilidad`/`portada`.

### Generación: Qwen-Image 2512 local (ComfyUI)

> **Generador: Qwen-Image 2512** (modelo por defecto de `generar_imagen.py`): fp8 con Lightning 4 pasos fusionado (`qwen_image_2512_fp8_comfyui_4steps.safetensors`), text encoder `qwen_2.5_vl_7b_fp8_scaled`, VAE `qwen_image_vae`; ~30 s por imagen, ~10 GB de VRAM. El usuario lo eligió por su calidad («demasiado bueno»; con él se rehicieron todos los héroes, dones, portadas e iconos el 2026-11-28: «fue un upgrade muy grande»). SDXL y Z-Image están descartados y borrados. Gemini vía Antigravity solo si el usuario lo pide (`--modelo gemini`). Genera pocas imágenes (1-3 por imagen final) y quédate con la primera que cumpla.

- ComfyUI en `~/ia/ComfyUI` (solo código y modelos; las dependencias de Python están en el `pyproject.toml` del proyecto, nunca en `~/ia`), escuchando en `http://127.0.0.1:8188`. `generar_imagen.py` lo arranca solo con `asegurar_comfyui.sh` si no responde (protocolo, códigos y `--instalar` en la sección 0; log en `~/ia/comfyui.log`). Al acabar la fase de imágenes: `parar_comfyui.sh`.
- **Qwen no tiene prompt negativo**: describe solo lo que debe salir (escribir «no X» hace que salga X). Armas por su forma («a spiked flanged mace», no solo «mace») y en qué mano; número exacto de cabezas/brazos/colas. **Cambiar la semilla apenas cambia la imagen**: para repetir, cambia el prompt.
- Usa `scripts/generar_imagen.py` (añade el estilo del tipo y convierte/redimensiona/enmascara a .webp). Prompts en **inglés**, descriptivos. El estilo de cada tipo ya está en el script; tú solo describes el sujeto.
- Primero el **retrato de referencia** y mantén coherencia: si hombre y mujer son de la misma raza, reutiliza en sus prompts los mismos rasgos (raza, pelo, colores de ropa, objeto); si son de razas distintas, cada uno lleva su propia descripción, pero deben hacer pareja (mismo fondo, misma pose y mismas armas si comparten) (la semilla apenas cambia nada: varía el prompt).
- Todas las imágenes de la clase en **un solo lote** (una carga del modelo); revisa el retrato con Read y, si sale mal, cambia el prompt:
```bash
python3 .claude/skills/crear-personaje/scripts/generar_imagen.py --lote lote.json   # lista de {tipo, prompt, salida, [semilla, referencia, fuerza]}
python3 .claude/skills/crear-personaje/scripts/generar_imagen.py --tipo retrato --prompt "..." --salida public/personajes/clases/<clase>/imagenes/<id>.webp [--referencia img --fuerza 0.6] [--forzar]
```
  Pon `lote.json` en el scratchpad. El script omite imágenes que ya existen (`--forzar` para rehacer). ~30 s por imagen.
- **Siempre desde la descripción** (txt2img): no uses `--referencia` con fotos del usuario; la coherencia entre retratos y dones se logra repitiendo los mismos rasgos en cada prompt.
- Revisa con Read al menos los retratos, las portadas y 3-4 iconos. Rehaz cambiando el prompt los que tengan texto, manos mal, o iconos demasiado detallados (simplifica el prompt: "a single X, minimal").
- Prompts de iconos: sujeto + una palabra de color de la clase, p. ej. `a crescent moon and a star`, `a bear claw swipe`, `a glowing leaf heart`. Mantén una paleta común por clase (añade `green and cream palette`) para que el set parezca uno.

## 3b. Narraciones de audio (obligatorio en las cartas de personaje)
**Siempre que crees un personaje hay que generar su audio.** Cada carta `personaje` (hombre, mujer o las dos) lleva una narración: el audio narra su `descripcion` (el detalle del personaje) y se enlaza en el JSON (`"narracion": "narraciones/<id>.mp3"`, ruta relativa a la clase; `app/datos.js` la resuelve y `make check` comprueba que exista). **En la carta**, `app/cartas.js` dibuja con ese campo un medallón dorado ▶/❚❚ en el **frente** (en el divisor entre el nombre y la raza; `app/narracion.js` lo reproduce, con anillo de progreso); sin `narracion` la carta no muestra botón y se queda con el divisor normal. La `descripcion` sigue visible en el dorso.
1. **Texto**: la `descripcion` es lo que se narra **y** lo que se ve en el dorso de la carta. Escríbela **más larga y algo épica, pero contenida**: ~160-180 caracteres, dos frases, rasgos físicos + un gesto ligado a su temática/poder (ej.: «Elfa etérea de túnicas verdes tejidas con hojas y enredaderas vivas. Su bastón, coronado por un orbe luminoso, despierta el bosque entero con apenas un susurro.»). Más larga desborda el dorso (el pergamino hace scroll, pero no abuses). Menciona solo armas de la tienda (1c).
2. **ComfyUI debe estar apagado** (`bash .claude/skills/crear-personaje/scripts/parar_comfyui.sh`; imágenes y audio no caben juntos en la GPU) y luego `bash .claude/skills/crear-personaje/scripts/asegurar_voz.sh` (sección 0).
3. Genera **una por carta de personaje** (nunca sin `--id`: sin él narraría también poderes y dones, que no se pidieron):
```bash
make audio ARGS="public/personajes/clases/<clase>/<clase>.json --id <id-carta>"
```
   Escribe `clases/<clase>/narraciones/<id>.mp3` y añade `narracion` al JSON justo tras `descripcion` (no lo edites a mano). Cada audio dura ~12-17 s; la primera llamada tarda más por la carga del modelo.
4. **La voz es un estándar ya aprobado**: el motor por defecto (Qwen3-TTS) **clona siempre la misma narradora** de `narracion/voz/` (mujer cálida, voz de cuento de fantasía), así todas las clases suenan igual. **No cambies de voz, motor (`--motor edge`) ni uses VoiceDesign** salvo que el usuario lo pida expresamente; si pide otra voz, se sustituyen `narradora.wav` y `narradora.txt` (ver `narracion/README.md`) y se regeneran todas.
5. Comprueba que el mp3 existe, que `narracion` quedó en el JSON y que el medallón aparece en el frente de la carta (`make catalogo`, o una captura con Chrome headless). Si cambias después la `descripcion`, regenera ese audio. No puedes escuchar el audio: dilo al usuario y pídele que lo escuche.

## 4. Efectos (`efectos.js`, `efectos.css`) y registro
Cada valor de `efecto` en `seleccion` necesita una función en `efectos.js` (ver `references/efectos.md`, con los patrones del druida: partículas, aura, tema de pantalla final y ambiente). Tema/paleta acorde a la temática de cada poder.
1. Crear `public/personajes/clases/<clase>/{<clase>.json,efectos.js,efectos.css,imagenes/...}`.
2. Registrar en `public/personajes/clases.json`: añadir `{ "id": "<clase>", "efectos": true }` (mantén el resto).
3. No tocar `public/mesa-k7q2.html` ni `app/`: el catálogo carga cada clase de `clases.json` y permite elegir personajes desde ahí.

## 5. Textos que no caben (referencia: Bastión Sagrado del Paladín)
Las cartas miden 306×572 px y recortan lo que sobra. **Regla: si un texto no cabe, que sea scrollable; no lo recortes ni lo acortes si perdería claridad** (se prioriza la explicación clara de las habilidades). Patrón ya iterado en el paladín: en *Bastión Sagrado* la descripción larga hace scroll **solo en su párrafo** (`.bloque.especial .desc-p { max-height: 5.4em; overflow-y: auto; scrollbar-width: thin }` en `public/personajes/app/cartas.css`), mientras los ataques y las filas de la tabla quedan siempre visibles y nada se solapa. Imítalo: scrollea **el párrafo largo**, no la carta entera ni las filas.
Ya hay scroll en: la descripción de las cartas de poder (patrón anterior), `.pergamino` (dorso del personaje), `.bloque.desc` (descripción de dones) y `.cuerpo-p` como red de seguridad (`justify-content: safe center` evita perder la parte superior de textos centrados). Pasos:
1. `python3 .claude/skills/crear-personaje/scripts/revisar_desbordes.py <clase> --captura <scratchpad>` (Chrome headless; mide cada cara y detecta texto que se sale de su caja o de la carta salvo dentro de un contenedor con scroll; la captura PNG se revisa con Read). Paladín y druida dan 0 problemas: úsalos de contraste.
2. Si reporta `DESBORDE` en un elemento sin scroll: añade `overflow-y: auto; scrollbar-width: thin;` (y un `max-height` si hace falta, como el paladín) al párrafo o contenedor, en `clases/<clase>/efectos.css` o en `cartas.css` si afecta a todas las clases; repite hasta 0 problemas. Para nombres que desbordan en **ancho** (título, nombre de habilidad) acorta el nombre o baja `font-size` en ese selector: un nombre no se scrollea.
3. Reducir texto solo si es redundante; nunca a costa de dejar la habilidad ambigua.

## 6. Verificación (obligatoria)
- Armas: cada entrada de `clase.armas` figura en `tienda.js` (grupo "Armas") o en "Armaduras" si es el escudo.
- Variedad y balance (sección 0b): vuelve a ejecutar `inventario_clases.py` y confirma que no hay nombres de habilidad repetidos entre clases (salvo ataques básicos) ni mecánicas duplicadas, y que los números son comparables a las demás.
- `make check CLASE=<clase>`: debe dar 0 errores y 0 avisos (sin "falta imagen", "imagen sin usar", "falta el audio" ni "audio sin enlazar"). **Las 2 cartas `personaje` deben tener su `narracion` y su mp3 en `clases/<clase>/narraciones/` (sección 3b); si falta, genéralo antes de terminar.**
- `revisar_desbordes.py <clase>`: 0 problemas (sección 5).
- `make catalogo` → http://localhost:8081: ver que la clase aparece, cartas con imágenes, la selección de 3 pasos funciona y los efectos se disparan (haz un recorrido con navegador si hay herramienta disponible).
- No hagas commit salvo que lo pidan. Resume al usuario: ids, poderes, dones, qué imágenes quizá quiera repetir y que escuche las narraciones (no puedes oírlas).
