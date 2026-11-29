// Efectos de la clase Mago: fuego (llamas y brasas), hielo (copos y escarcha), meteoros (rocas en llamas que caen), invierno (ventisca de esquirlas). Estilos en efectos.css.
import { rnd } from '../../app/util.js';

const elegir = (xs) => xs[Math.floor(Math.random() * xs.length)];
const brasas = (n, colores) => Array.from({ length: n }, () =>
  `<i class="brasa-m" style="left:${rnd(0, 100)}%;--dx:${rnd(-60, 60).toFixed(0)}px;--t:${rnd(1.2, 2.4).toFixed(2)}s;--r:${rnd(0, .9).toFixed(2)}s;background:${elegir(colores)}"></i>`).join('');
const copos = (n) => Array.from({ length: n }, () =>
  `<i class="copo-m" style="left:${rnd(2, 98)}%;--dx:${rnd(-80, 80).toFixed(0)}px;--rot:${rnd(-360, 360).toFixed(0)}deg;--t:${rnd(1.8, 3).toFixed(2)}s;--r:${rnd(0, .9).toFixed(2)}s"></i>`).join('');
const meteoros = (n) => Array.from({ length: n }, () =>
  `<i class="meteoro-m" style="left:${rnd(10, 110)}%;--t:${rnd(.7, 1.3).toFixed(2)}s;--r:${rnd(0, 1.2).toFixed(2)}s"></i>`).join('');
const esquirlas = (n) => Array.from({ length: n }, () =>
  `<i class="esquirla-m" style="top:${rnd(5, 90)}%;--dy:${rnd(-100, 100).toFixed(0)}px;--t:${rnd(.9, 1.6).toFixed(2)}s;--r:${rnd(0, 1).toFixed(2)}s"></i>`).join('');

export const efectos = {
  fuego: () => `<div class="aura-m-fuego"></div><div class="anillo-m-fuego"></div>${brasas(30, ['#ffb030', '#ff6a1a', '#ffe08a'])}`,
  hielo: () => `<div class="aura-m-hielo"></div><div class="anillo-m-hielo"></div>${copos(30)}`,
  meteoros: () => `<div class="aura-m-fuego"></div>${meteoros(12)}${brasas(18, ['#ffb030', '#ff6a1a'])}`,
  invierno: () => `<div class="aura-m-hielo"></div>${esquirlas(22)}${copos(18)}`,
};

// efecto → tema de la pantalla final (fuego = rojos y naranjas, hielo = azules)
export const temas = { fuego: 'mago-fuego', meteoros: 'mago-fuego', hielo: 'mago-hielo', invierno: 'mago-hielo' };
