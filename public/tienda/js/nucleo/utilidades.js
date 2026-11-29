export const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export function gridOf(rows, cols, value) {
  return Array.from({ length: rows }, () => Array(cols).fill(value));
}

export function copyGrid(grid) {
  return grid.map(row => row.slice());
}

export function setPuzzleMsg(id, text, ok = false) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = ok ? "puzzle-message ok" : "puzzle-message";
}

export function tablaLoot(cabecera, filas) {
  return `
    <table class="loot-table">
      <thead>
        <tr>${cabecera.join("")}</tr>
      </thead>
      <tbody>${filas.join("")}</tbody>
    </table>`;
}

export function mezclar(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export const entero = n => Math.floor(Math.random() * n);
