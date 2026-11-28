#!/usr/bin/env bash
# Deja ComfyUI (v0.46.0) escuchando en 127.0.0.1:8188 con Qwen-Image 2512 (respaldo de Gemini en generar_imagen.py). Idempotente.
#   asegurar_comfyui.sh              → comprueba; si no corre, lo arranca; si no está instalado, dice qué falta
#   asegurar_comfyui.sh --instalar   → además instala lo que falte (clona, venv con uv, descarga ~30 GB de Qwen-Image)
# Dependencias de Python: SOLO en el pyproject.toml de la raíz del proyecto (grupo `imagenes`, entorno `.venv`,
# se crea con `make setup`). ~/ia solo guarda el código de ComfyUI (~/ia/ComfyUI), el modelo y comfyui.log.
# Variables: IA_DIR, PUERTO.
set -u
PROY="$(cd "$(dirname "$0")/../../../.." && pwd)"; VENV="$PROY/.venv"
IA="${IA_DIR:-$HOME/ia}"; PUERTO="${PUERTO:-8188}"; URL="http://127.0.0.1:$PUERTO"
M="$IA/ComfyUI/models"; QI="https://huggingface.co/Comfy-Org/Qwen-Image_ComfyUI/resolve/main/split_files"
# archivo local | URL de descarga
MODELOS=(
  "$M/diffusion_models/qwen_image_2512_fp8_comfyui_4steps.safetensors|https://huggingface.co/lightx2v/Qwen-Image-2512-Lightning/resolve/main/qwen_image_2512_fp8_e4m3fn_scaled_comfyui_4steps_v1.0.safetensors"
  "$M/text_encoders/qwen_2.5_vl_7b_fp8_scaled.safetensors|$QI/text_encoders/qwen_2.5_vl_7b_fp8_scaled.safetensors"
  "$M/vae/qwen_image_vae.safetensors|$QI/vae/qwen_image_vae.safetensors"
)
activo() { curl -sf -m 3 "$URL/system_stats" >/dev/null; }
instalar=0; [ "${1:-}" = "--instalar" ] && instalar=1

if activo; then echo "ComfyUI ya responde en $URL"; exit 0; fi

faltan=()
[ -f "$IA/ComfyUI/main.py" ] || faltan+=("ComfyUI en $IA/ComfyUI")
[ -x "$VENV/bin/python" ] || faltan+=("entorno $VENV (make setup)")
for par in "${MODELOS[@]}"; do [ -s "${par%%|*}" ] || faltan+=("modelo ${par%%|*}"); done

if [ ${#faltan[@]} -gt 0 ]; then
  echo "Falta: ${faltan[*]}"
  if [ $instalar -eq 0 ]; then
    echo "Pide confirmación al usuario (descarga ~30 GB + dependencias) y reejecuta con --instalar."; exit 2
  fi
  command -v git >/dev/null && command -v uv >/dev/null || { echo "Necesitas git y uv (https://docs.astral.sh/uv/)"; exit 3; }
  mkdir -p "$IA"
  [ -f "$IA/ComfyUI/main.py" ] || git clone --branch v0.46.0 --depth 1 https://github.com/comfyanonymous/ComfyUI "$IA/ComfyUI" || exit 4
  [ -x "$VENV/bin/python" ] || ( cd "$PROY" && make setup ) || exit 5
  for par in "${MODELOS[@]}"; do
    f="${par%%|*}"; [ -s "$f" ] && continue
    mkdir -p "$(dirname "$f")"
    curl -L --fail -C - -o "$f" "${par#*|}" || { echo "Descarga falló: $f"; exit 6; }
  done
fi

echo "Arrancando ComfyUI…"
( cd "$IA/ComfyUI" && nohup "$VENV/bin/python" main.py --listen 127.0.0.1 --port "$PUERTO" >>"$IA/comfyui.log" 2>&1 & )
for _ in $(seq 1 90); do
  activo && { echo "ComfyUI listo en $URL"; exit 0; }
  sleep 2
done
echo "No respondió en 3 min; revisa $IA/comfyui.log"; tail -15 "$IA/comfyui.log"; exit 7
