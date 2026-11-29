// Efectos de la clase Cazadora de Dragones: gigante (polvo y rocas de una caída enorme), colmillos (colmillos partidos que saltan),
// trofeo (espada que cae desde arriba con onda de choque), presa (diana roja que se cierra). Estilos en efectos.css.
import { rnd } from '../../app/util.js';

const rocas = (n) => Array.from({ length: n }, () =>
  `<i class="roca-cd" style="left:${rnd(0, 100)}%;--dx:${rnd(-120, 120).toFixed(0)}px;--rot:${rnd(-540, 540).toFixed(0)}deg;--t:${rnd(1, 1.9).toFixed(2)}s;--r:${rnd(0, .5).toFixed(2)}s"></i>`).join('');
const colmillos = (n) => Array.from({ length: n }, () =>
  `<i class="colmillo-cd" style="left:${rnd(30, 70)}%;top:${rnd(30, 60)}%;--dx:${rnd(-45, 45).toFixed(0)}vw;--dy:${rnd(-40, 40).toFixed(0)}vh;--rot:${rnd(-720, 720).toFixed(0)}deg;--t:${rnd(1, 1.8).toFixed(2)}s;--r:${rnd(0, .6).toFixed(2)}s"></i>`).join('');

export const efectos = {
  gigante: () => `<div class="aura-cd"></div><div class="onda-cd"></div>${rocas(26)}`,
  colmillos: () => `<div class="aura-cd"></div>${colmillos(22)}`,
  trofeo: () => `<div class="aura-cd"></div><div class="espada-cd"></div><div class="onda-cd onda-cd-tarde"></div>${rocas(18)}`,
  presa: () => `<div class="aura-cd aura-cd-roja"></div><div class="diana-cd"></div><div class="diana-cd diana-cd-2"></div>`,
};

// efecto → tema de la pantalla final (acero y carmesí)
export const temas = { gigante: 'cazadora-acero', trofeo: 'cazadora-acero', colmillos: 'cazadora-carmesi', presa: 'cazadora-carmesi' };
