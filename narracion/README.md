# Narración

Genera las narraciones (mp3) de las cartas a partir de los JSON de `public/personajes/`.

```bash
make setup   # uv sync --all-groups: instala todo en .venv desde el pyproject.toml de la raíz (alias: make audio-setup)
make audio ARGS="public/personajes/clases/druida/druida.json --id pipo-bigotegris"   # una carta
make audio ARGS="public/personajes/clases/druida/druida.json"                         # todas las de la clase
```

(Las rutas son relativas a la raíz del repo, desde donde corre `make`.)

## Borradores y voz final
Mientras se revisa el contenido, los audios se generan con la voz rápida de borrador (edge-tts, `es-ES-ElviraNeural`):
`make audio-borrador ARGS="narracion/pendiente-aliento-1.json --salida public/mapas/narraciones"`. Cada audio queda anotado en
`narracion/pendientes-voz-final.json` (ruta, id y texto). Cuando el usuario da el visto bueno, `make audio-final` los regenera
todos con la voz narradora (VoxCPM2) en su misma ruta y vacía la lista. Generar un audio con VoxCPM2 lo quita también de la lista.

## Estándar de voz
El motor por defecto es **VoxCPM2** (`--motor voxcpm`), que **clona siempre la misma voz narradora**, para que todas las
narraciones suenen igual. Su referencia está en `narracion/voz/`:
- `narradora.wav` — audio de referencia (grabación propia de unos 24 s; la narradora anterior se guarda en `voz/anterior/`).
- `narradora.txt` — el texto exacto que dice ese audio.

Para cambiar de narradora se sustituyen esos dos archivos (≈10-15 s de audio limpio y su transcripción) y se regeneran los audios.
La primera ejecución descarga el modelo `openbmb/VoxCPM2` (varios GB, en la caché de Hugging Face) y necesita GPU NVIDIA.
Regenerar con esta voz produce un clon de la narradora, casi idéntico pero no byte a byte.

El audio se guarda en `public/personajes/clases/<clase>/narraciones/<id>.mp3` y el script añade al JSON de la carta
`"narracion": "narraciones/<id>.mp3"` (ruta relativa a la clase, justo tras `descripcion`). `app/datos.js` la resuelve y
`make check` comprueba que el archivo exista. El texto narrado es la `descripcion` de la carta.

**Enemigos:** `make audio ARGS="public/enemigos/enemigos.json --id lobo-espinoso"` escribe `public/enemigos/narraciones/<id>.mp3` y enlaza `narracion` en `enemigos.json`. Aquí se narra la `descripcion` **y** cada habilidad («Habilidad, Sangrado. …»).

Opciones: `--id`, `--salida` (carpeta distinta; en ese caso no se modifica el JSON), `--motor voxcpm|edge`.
Con `--motor edge` (edge-tts, sin GPU): `--acento` (es-CO, es-MX, es-ES), `--voz` (p. ej. `es-ES-XimenaNeural`), `--estilo` (normal, epico, villano).

## Dependencias
Van **solo** en el `pyproject.toml` de la raíz del proyecto (gestionado con `uv`, entorno `.venv/`); no hay `requirements.txt`
ni instalaciones globales. Las mismas dependencias sirven para las imágenes (ComfyUI) y las voces; ver "Dependencias de Python"
en `CLAUDE.md`. Las voces habladas de PNJ y humanoides siguen usando Qwen3-TTS VoiceDesign.
