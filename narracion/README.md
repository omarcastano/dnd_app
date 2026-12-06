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
La narradora es **VoxCPM2** clonando **siempre la misma voz**, servido por **nano-vllm en Docker** (`narracion/nano-vllm/docker-compose.yml`),
que genera en lotes de 8 (en una RTX 4070 SUPER, unas 25 veces tiempo real). La referencia está en `narracion/voz/`:
- `narradora.wav` — audio de referencia (grabación propia de unos 24 s).
- `narradora.txt` — el texto exacto que dice ese audio.

Para cambiar de voz se sustituyen esos dos archivos (audio limpio y su transcripción) y se regeneran los audios.
`generar_audio.py` arranca el servidor, genera y lo apaga (libera la GPU). Si ya estaba encendido, lo deja encendido.
Si un audio sale con una duración imposible para su texto, lo repite con otra semilla y, si sigue raro, avisa.
La GPU debe estar libre (ComfyUI apagado): el servidor usa unos 10 GB.

### Requisitos del equipo (una sola vez)
1. Docker y tu usuario en el grupo `docker`: `sudo usermod -aG docker $USER` y volver a iniciar sesión.
2. `nvidia-container-toolkit`, configurado con `sudo nvidia-ctk runtime configure --runtime=docker && sudo systemctl restart docker`
   (instalación: documentación oficial de NVIDIA Container Toolkit).
3. El primer arranque descarga la imagen (~4,7 GB comprimida) y el modelo (~4,7 GB, en `~/ia/voxcpm-docker/hf`).

No hace falta compilar nada (ni CUDA Toolkit ni `flash-attn` en el equipo).

El audio se guarda en `public/personajes/clases/<clase>/narraciones/<id>.mp3` y el script añade al JSON de la carta
`"narracion": "narraciones/<id>.mp3"` (ruta relativa a la clase, justo tras `descripcion`). `app/datos.js` la resuelve y
`make check` comprueba que el archivo exista. El texto narrado es la `descripcion` de la carta.

**Enemigos:** `make audio ARGS="public/enemigos/enemigos.json --id lobo-espinoso"` escribe `public/enemigos/narraciones/<id>.mp3` y enlaza `narracion` en `enemigos.json`. Aquí se narra la `descripcion` **y** cada habilidad («Habilidad, Sangrado. …»).

Opciones: `--id`, `--salida` (carpeta distinta; en ese caso no se modifica el JSON), `--motor voxcpm|edge`.
Con `--motor edge` (edge-tts, sin GPU): `--acento` (es-CO, es-MX, es-ES), `--voz` (p. ej. `es-ES-XimenaNeural`), `--estilo` (normal, epico, villano).

## Dependencias
Van **solo** en el `pyproject.toml` de la raíz del proyecto (gestionado con `uv`, entorno `.venv/`); no hay `requirements.txt`
ni instalaciones globales. Las mismas dependencias sirven para las imágenes (ComfyUI) y las voces; ver "Dependencias de Python"
en `CLAUDE.md`. Las voces habladas de PNJ y humanoides siguen usando Qwen3-TTS VoiceDesign (grupo `voces`). La narradora no es una
dependencia de Python: corre en Docker.
