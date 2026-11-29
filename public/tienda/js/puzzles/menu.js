import { setPuzzleMsg } from "../nucleo/utilidades.js";
import { puzzleCodes } from "../datos/puzzles.js?v=2";
import { openPuzzle } from "./vistas.js";

const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Portada de Enigmas: índice de los enigmas que usa la campaña (dónde salen y en qué consisten)
// y el sello del máster: un código de 4 cifras que abre el enigma para practicar.
function pintarIndice() {
  const indice = document.getElementById("enigmasIndice");
  if (!puzzleCodes.length) {
    indice.innerHTML = '<p class="enigmas-vacio">Aún no hay enigmas: se irán escribiendo con cada capítulo.</p>';
    return;
  }
  indice.innerHTML = puzzleCodes.map(p => {
    const donde = p.aparece?.[0];
    return `<article class="enigmas-ficha">
      <div class="enigmas-medallon" aria-hidden="true">${p.icon}</div>
      <div>
        ${donde ? `<p class="enigmas-ficha-donde">${esc(donde.campana)} · Capítulo ${esc(donde.capitulo)}</p>` : ""}
        <h4>${esc(donde?.titulo ?? p.name)}</h4>
        <p class="enigmas-ficha-tipo">${esc(p.name)}<span class="enigmas-dificultad">${esc(p.difficulty)}</span></p>
        <p class="enigmas-ficha-resumen">${esc(p.resumen)}</p>
      </div>
    </article>`;
  }).join("");
}

export function initMenu() {
  pintarIndice();
  const input = document.getElementById("puzzleCodeInput");

  function abrirPorCodigo() {
    const match = puzzleCodes.find(p => p.code === input.value.trim());
    if (!match) {
      setPuzzleMsg("puzzleCodeMessage", "Ese sello no abre ningún enigma.");
      return;
    }
    setPuzzleMsg("puzzleCodeMessage", "");
    input.value = "";
    openPuzzle(match.id);
  }

  input.addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, ""); });
  input.addEventListener("keydown", e => { if (e.key === "Enter") abrirPorCodigo(); });
  document.getElementById("puzzleCodeBtn").addEventListener("click", abrirPorCodigo);
}
