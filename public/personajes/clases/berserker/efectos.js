// Efectos de la clase Berserker: sangre (tajos y gotas rojas), barril (espuma dorada), furia (destello rojo y temblor), frenesi (dos dados que caen). Estilos en efectos.css.
import { rnd } from '../../app/util.js';

const elegir = (xs) => xs[Math.floor(Math.random() * xs.length)];
const gotas = (n, colores) => Array.from({ length: n }, () =>
  `<i class="gota-ermi" style="left:${rnd(2, 98)}%;--dx:${rnd(-30, 30).toFixed(0)}px;--t:${rnd(1.2, 2.2).toFixed(2)}s;--r:${rnd(0, .9).toFixed(2)}s;background:${elegir(colores)}"></i>`).join('');
const burbujas = (n) => Array.from({ length: n }, () =>
  `<i class="burbuja-ermi" style="left:${rnd(2, 98)}%;--dx:${rnd(-50, 50).toFixed(0)}px;--t:${rnd(1.6, 2.8).toFixed(2)}s;--r:${rnd(0, .9).toFixed(2)}s;--s:${rnd(6, 18).toFixed(0)}px"></i>`).join('');

export const efectos = {
  sangre: () => `<div class="halo-ermi"></div><i class="tajo-ermi t1"></i><i class="tajo-ermi t2"></i>${gotas(26, ['#b00d0d', '#7a0606', '#e03030'])}`,
  barril: () => `<div class="halo-ermi barril"></div>${burbujas(30)}`,
  furia: () => `<div class="halo-ermi furia"></div><div class="destello-ermi"></div>${gotas(30, ['#ff2a1a', '#b00d0d', '#ffb030'])}`,
  frenesi: () => `<div class="halo-ermi"></div><i class="dado-ermi d1"></i><i class="dado-ermi d2"></i>${gotas(14, ['#b00d0d', '#e03030'])}`,
};

// efecto → tema de la pantalla final
export const temas = { sangre: 'ermitano-sangre', barril: 'ermitano-barril', furia: 'ermitano-furia', frenesi: 'ermitano-sangre' };
