// Estadísticas del equipo de un héroe (máster y jugadores): daño extra de las armas (con los niveles de la forja de
// Hilda) y daño que quitan las armaduras a cada golpe recibido.
import { esc } from './util.js';

export const NIVELES_FORJA = 3;

export const nivelArma = (x) => x.nivel ?? 1;
export const piezasArmadura = (h) => h.armaduras ?? (h.armadura ? [h.armadura] : []);

export function totalesEquipo(h) {
  const armas = h.armas ?? [];
  const dano = armas.reduce((t, x) => t + x.valor, 0);
  const forja = armas.reduce((t, x) => t + nivelArma(x) - 1, 0);
  const mitiga = piezasArmadura(h).reduce((t, x) => t + x.valor, 0);
  return { dano, forja, mitiga };
}

// Detalle de un arma: de dónde sale su daño («base +2 · forja +1»)
export const origenArma = (x) => {
  const f = nivelArma(x) - 1;
  return `${x.manos} ${x.manos === 1 ? 'mano' : 'manos'}${f ? ` · base +${x.valor - f} · forja +${f}` : ''}`;
};

// Dos etiquetas con el resultado final: «⚔ +3 daño» y «🛡 +7 armadura»
export function chipsHtml(h, extra = '') {
  const { dano, mitiga } = totalesEquipo(h);
  const chips = [
    h.armas?.length ? `<span class="eq-chip eq-arma" title="Daño extra que suman las armas a cada ataque que acierta">⚔ +${dano} daño</span>` : '',
    piezasArmadura(h).length ? `<span class="eq-chip eq-armadura" title="Cada punto quita 1 de daño a cada golpe recibido (un golpe siempre hace al menos 1)">🛡 +${mitiga} armadura</span>` : '',
    extra
  ].filter(Boolean);
  return chips.length ? `<span class="eq-chips">${chips.join('')}</span>` : '';
}

// Lista de solo lectura: cada pieza con su valor y el total de cada grupo
export function listaHtml(h) {
  const { dano, mitiga } = totalesEquipo(h);
  const arm = piezasArmadura(h);
  if (!h.armas?.length && !arm.length) return '';
  const fila = (nombre, sub, val) => `<li><span class="eq-n">${esc(nombre)}${sub ? `<span class="eq-sub">${sub}</span>` : ''}</span><span class="eq-val">${val}</span></li>`;
  const grupo = (titulo, filas, total) => `<div class="eq-grupo"><p class="eq-titulo"><span>${titulo}</span><span class="eq-total">${total}</span></p><ul>${filas}</ul></div>`;
  return `<div class="eq-lista">
    ${h.armas?.length ? grupo('⚔ Armas', h.armas.map((x) => fila(x.nombre, origenArma(x) + (nivelArma(x) > 1 ? ` · nivel ${nivelArma(x)}` : ''), `+${x.valor}`)).join(''), `Total +${dano} daño por ataque`) : ''}
    ${arm.length ? grupo('🛡 Armadura', arm.map((x) => fila(x.nombre, '', `+${x.valor}`)).join(''), `Total +${mitiga} de armadura (quita ${mitiga} por golpe)`) : ''}
  </div>`;
}
