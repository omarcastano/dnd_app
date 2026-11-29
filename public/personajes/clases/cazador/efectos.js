// Efectos de la clase Cazador: cazador-bestia (plumas y aura ámbar de Crestón), cazador-veneno (burbujas y niebla verde). Estilos en efectos.css.
import { rnd } from '../../app/util.js';

const elegir = (xs) => xs[Math.floor(Math.random() * xs.length)];
const plumas = (n, colores) => Array.from({ length: n }, () =>
  `<i class="pluma-cz" style="left:${rnd(2, 98)}%;--dx:${rnd(-80, 80).toFixed(0)}px;--rot:${rnd(-260, 260).toFixed(0)}deg;--t:${rnd(1.8, 3).toFixed(2)}s;--r:${rnd(0, .9).toFixed(2)}s;background:${elegir(colores)}"></i>`).join('');
const burbujas = (n, colores) => Array.from({ length: n }, () =>
  `<i class="burbuja-cz" style="left:${rnd(2, 98)}%;--dx:${rnd(-40, 40).toFixed(0)}px;--t:${rnd(1.6, 2.8).toFixed(2)}s;--r:${rnd(0, 1).toFixed(2)}s;--s:${rnd(6, 16).toFixed(0)}px;background:${elegir(colores)}"></i>`).join('');

export const efectos = {
  'cazador-bestia': () => `<div class="aura-cz-bestia"></div><div class="anillo-cz"></div>${plumas(24, ['#c4632a', '#e8a33d', '#7a3b1a', '#4f8a3a'])}`,
  'cazador-veneno': () => `<div class="niebla-cz-veneno"></div>${burbujas(26, ['#7bd34a', '#3fa34d', '#b6f06a'])}`,
};

// efecto → tema de la pantalla final
export const temas = { 'cazador-bestia': 'cazador-bestia', 'cazador-veneno': 'cazador-veneno' };
