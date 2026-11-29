# Héroes nuevos — noche del 2026-11-28/29 (versión 0.0.225)

Creadas y registradas en `public/personajes/clases.json` las 6 clases del CSV. Sin commit.
Narraciones con la **voz final** (Qwen3-TTS, `make audio-final`, 0 pendientes) → escúchalas, yo no puedo.
`make check`: 0 errores, 0 avisos · `make check-css`: 0 errores · desbordes: 0 en las 6 · `make probar`: referencias actualizadas (Héroes cambió a propósito).

| Clase | Personajes | Poderes | Dones |
|---|---|---|---|
| mago | Isolda Ventoalto (humana), Brom Roblespiral (enano, raza nueva) | Mago de Fuego (a todos, −1 si hay 2+), Mago de Hielo (escarcha; al romperla +2) | Lluvia de Meteoros, Corazón de Invierno |
| cazador | Garrik y Mirela Zarzanegra (humanos) | Maestro de Bestias (pollo-dragón Crestón, daño sobrante pasa a otro), Maestro de Venenos (1 ahora + 1 por ronda) | Domador de Bestias, Nube Venenosa |
| nigromante | Nerea Aullatumba (lupina, solo mujer) | Ejército de Huesos (esqueletos reparten daño), Llama Oscura (pagar 1 vida por +2) | Resurrección Maldita, Cabeza del Diablo |
| chamana | Tula Hondarraíz (raícena, solo mujer) | Voz de los Ancestros (limpia estados), Raíces de Vida (fuerza a un aliado); 17+ revive | Eco de los Ancestros, Tótem de Raíces |
| cazadora-de-dragones | Ilka Rompescamas (brasina, solo mujer) | Matagigantes (+1 si el enemigo tiene más vida), Quiebracolmillos (enemigo −1 de daño) | Trofeo de Dragón, Ojo de Cazadora |
| berserker | Brann Cuevahonda (ermitaño, solo hombre), 30/40 vida | Marca de Sangre (sangrado + provoca), Trago del Barril (aguante = vida temporal + provoca) | Furia Total, Frenesí |

## Simulador (`simulacion/simular.py`, reporte en `simulacion/reporte.html`)
Programadas todas las mecánicas nuevas (300 corridas por mapa; 2000 tardaría >1 h).
- DPS nuevas dentro del rango de las existentes (55,8–58,5 % vs 53,6–60,2 %).
- Berserker 67 % vs Guerrero 65 % / Paladín 74 %. Ajustados números de Marca de Sangre y Trago del Barril.
- **Chamana ~10 puntos por encima** de los otros sanadores aun bajando sus curas básicas en 1. La causa es revivir con media vida (17+). **Decisión tuya**: revivir con 1/4 de vida o una vez por combate.

## Para que decidas / revises
- **Dones sin simular**: Furia Total (Berserker) quita media vida al jefe final sin tirar → quizá demasiado fuerte; Frenesí (2d6 pareja, 1/6) parece flojo y no excluye al jefe.
- `.pergamino` (dorso del personaje) está con `overflow-y: hidden` (commit «fix»): no lo cambié; acorté reglas de cazador, chamana y cazadora para que quepan. **El Pícaro (humanos) ya se corta 29 px** — reglas de raza Humano compartidas.
- Bastón y Libro de conjuros (mago, nigromante) aún no están en la tienda.
- Imágenes que quizá repetir: Brom (libro/bastón en manos cambiadas), don Corazón de Invierno (enano con túnica); Garrik (ballesta = medio arco), iconos aleteo-de-dragon y patada-de-espolones; trofeo-de-dragon (espada poco gigante), icono caida-del-coloso; Nerea podría ser más femenina; iconos Llama Negra/Infierno Negro parecidos; Berserker: pantalones de malla, barril de más en Frenesí, iconos Jarra Rebosante/Sorbo de Hidromiel parecidos.
- Arreglado `revisar_desbordes.py` de la skill (servía la raíz del repo en vez de `public/`).
- El CSV `heroes-pendientes.csv` tiene la columna `estado` marcada como creado.
