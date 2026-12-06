#!/usr/bin/env bash
# Comprueba que el motor de narración está listo (VoxCPM2 en Docker clonando la voz de narracion/voz/). No instala nada
# que necesite sudo. Con --instalar descarga la imagen. El servidor lo arranca y apaga narracion/generar_audio.py.
# Códigos: 0 listo · 2 falta algo (ver mensaje) · 3 falta la voz de referencia · 4 poca VRAM libre (apaga ComfyUI)
set -u
PROY="$(cd "$(dirname "$0")/../../../.." && pwd)"; COMPOSE="$PROY/narracion/nano-vllm/docker-compose.yml"
if [ ! -s "$PROY/narracion/voz/narradora.wav" ] || [ ! -s "$PROY/narracion/voz/narradora.txt" ]; then
  echo "Falta la voz de referencia: narracion/voz/narradora.wav y narradora.txt (ver narracion/README.md)"; exit 3
fi
docker info >/dev/null 2>&1 || { echo "Docker no responde: instálalo o añade tu usuario al grupo docker (narracion/README.md)"; exit 2; }
command -v nvidia-ctk >/dev/null || { echo "Falta nvidia-container-toolkit (requiere sudo; ver narracion/README.md)"; exit 2; }
imagen=$(awk '$1=="image:"{print $2}' "$COMPOSE")
if ! docker image inspect "$imagen" >/dev/null 2>&1; then
  [ "${1:-}" = "--instalar" ] || { echo "Falta la imagen de voz (~4,7 GB). Pide confirmación y reejecuta con --instalar."; exit 2; }
  docker pull "$imagen" || exit 2
fi
libre=$(nvidia-smi --query-gpu=memory.total,memory.used --format=csv,noheader,nounits | awk -F', ' 'NR==1{print $1-$2}')
if [ "${libre:-99999}" -lt 10000 ]; then
  echo "Solo hay ${libre} MiB de VRAM libre (hacen falta ~10000). Apaga ComfyUI con bash .claude/skills/crear-personaje/scripts/parar_comfyui.sh"; exit 4
fi
echo "Motor de voz listo (VoxCPM2 en Docker + voz de narracion/voz/)"
