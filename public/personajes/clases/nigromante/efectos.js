// Efectos de la clase Nigromante: huesos (niebla verde y huesos que caen), llama (aura y brasas violetas). Estilos en efectos.css.
import { rnd } from '../../app/util.js';

const elegir = (xs) => xs[Math.floor(Math.random() * xs.length)];
const huesos = (n) => Array.from({ length: n }, () =>
  `<i class="hueso-n" style="left:${rnd(2, 98)}%;--dx:${rnd(-50, 50).toFixed(0)}px;--t:${rnd(1.8, 2.8).toFixed(2)}s;--r:${rnd(0, .9).toFixed(2)}s;--rot:${rnd(-360, 360).toFixed(0)}deg"></i>`).join('');
const brasas = (n, colores) => Array.from({ length: n }, () =>
  `<i class="brasa-n" style="left:${rnd(2, 98)}%;--dx:${rnd(-60, 60).toFixed(0)}px;--t:${rnd(1.6, 2.6).toFixed(2)}s;--r:${rnd(0, .8).toFixed(2)}s;background:${elegir(colores)}"></i>`).join('');

export const efectos = {
  huesos: () => `<div class="niebla-n"></div>${huesos(22)}`,
  llama: () => `<div class="aura-n"></div><div class="anillo-n"></div>${brasas(28, ['#b14dff', '#6a1fb0', '#2b0a3d', '#e0b0ff'])}`,
};

// efecto → tema de la pantalla final
export const temas = { huesos: 'cripta', llama: 'llama-oscura' };
