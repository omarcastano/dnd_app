// Efectos de la clase Chamana: ancestros (espíritus turquesa que suben), raices (raíces que crecen y hojas verdes). Estilos en efectos.css.
import { rnd } from '../../app/util.js';

const elegir = (xs) => xs[Math.floor(Math.random() * xs.length)];
const espiritus = (n) => Array.from({ length: n }, () =>
  `<i class="espiritu-ch" style="left:${rnd(2, 98)}%;--dx:${rnd(-40, 40).toFixed(0)}px;--t:${rnd(2, 3).toFixed(2)}s;--r:${rnd(0, .9).toFixed(2)}s"></i>`).join('');
const hojas = (n, colores) => Array.from({ length: n }, () =>
  `<i class="hoja-ch" style="left:${rnd(2, 98)}%;--dx:${rnd(-60, 60).toFixed(0)}px;--t:${rnd(1.8, 2.8).toFixed(2)}s;--r:${rnd(0, .8).toFixed(2)}s;--rot:${rnd(-200, 200).toFixed(0)}deg;background:${elegir(colores)}"></i>`).join('');
const raices = (n) => Array.from({ length: n }, () =>
  `<i class="raiz-ch" style="left:${rnd(4, 96)}%;--h:${rnd(25, 60).toFixed(0)}vh;--rot:${rnd(-14, 14).toFixed(0)}deg;--r:${rnd(0, .5).toFixed(2)}s"></i>`).join('');

export const efectos = {
  ancestros: () => `<div class="aura-ch"></div>${espiritus(18)}`,
  raices: () => `<div class="suelo-ch"></div>${raices(9)}${hojas(24, ['#5fa84a', '#8bc34a', '#3d7a2e', '#c5e1a5'])}`,
};

// efecto → tema de la pantalla final
export const temas = { ancestros: 'chamana-ancestros', raices: 'chamana-raices' };
