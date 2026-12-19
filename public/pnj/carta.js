// Carta de un PNJ (frente con retrato y dorso con descripción, reacción, trato y ataques). La comparten la pestaña PNJ
// y las peleas por robo (libro de campañas y Taberna), para que el personaje se vea igual en todos los sitios.
import { esc } from '../personajes/app/util.js';
import { MEDALLON } from '../personajes/app/cartas.js';
import { ROMANOS, ESQUINAS, filaAtaque, cartaVolteable } from '../personajes/app/combate.js?v=21';

export const RAIZ_PNJ = new URL('./', import.meta.url);
const RAIZ = RAIZ_PNJ;

const frente = (e) => `${ESQUINAS}
  <div class="retrato-p"><img src="${new URL(`imagenes/${e.id}.webp`, RAIZ).href}" alt="${esc(e.nombre)}"${e.encuadre ? ` style="object-position:${esc(e.encuadre)}"` : ''}></div>
  <div class="pie-p"><div class="nombre-carta">${esc(e.nombre)}</div>${e.narracion ? MEDALLON(new URL(e.narracion, RAIZ).href) : '<div class="divisor"><i>◆</i></div>'}
  <div class="linaje">${esc(e.oficio)}<b>◆</b>Nivel ${ROMANOS[e.nivel]}</div></div>`;

// Cifra del d20 que pide el trato (por nivel, en reglas.trato_cd). Con `trato.tirada: false` no hay tirada (contar un chiste, invitarle a una ronda…)
const cifraTrato = (reglas, e) => reglas.trato_cd[e.nivel];

const bloqueTrato = (reglas, e, t) => `<div class="habilidad-e pnj-trato"><b>${esc(t.via)}</b><p>${t.tirada === false ? '' : `<strong>d20 ${cifraTrato(reglas, e)}+</strong> · `}${esc(t.descripcion)}</p></div>`;

const dorso = (e, n, reglas) => `${ESQUINAS}
  <div class="placa"><h3>${esc(e.nombre)}</h3><div class="nivel-p">Nivel ${ROMANOS[e.nivel]}</div></div>
  <div class="cuerpo-p">
    <div class="bloque desc-e"><p class="desc-p">${esc(e.descripcion)}</p></div>
    <div class="bloque"><h5>Reacción</h5><div class="habilidad-e"><b>${esc(e.reaccion.nombre)}</b><p>${esc(e.reaccion.descripcion)}</p></div></div>
    <div class="bloque"><h5>${e.trato_taberna ? 'Trato en el camino' : 'Trato'}</h5>${bloqueTrato(reglas, e, e.trato)}</div>
    ${e.trato_taberna ? `<div class="bloque"><h5>Trato en la taberna</h5>${bloqueTrato(reglas, e, e.trato_taberna)}</div>` : ''}
    <div class="bloque"><h5>Ataques</h5>${e.ataques.map((a) => filaAtaque(a, n, e)).join('')}<p class="nota-e">${e.nunca_falla || n.d20?.nunca_falla ? 'Nunca falla: con cualquier tirada golpea.' : 'Con 1-2 falla.'}</p>${e.area ? `<p class="nota-e">Círculo rojo: daño de área a los demás (ignora la armadura).</p>${e.area_causa ? `<div class="habilidad-e"><b>${esc(e.area_causa.nombre)}</b><p>${esc(e.area_causa.descripcion)}</p></div>` : ''}` : ''}</div>
  </div>`;

// Carta volteable completa (n = fila de `niveles` de ese nivel; reglas = las de pnj.json) y subtítulo de la ficha
export const cartaPnj = (reglas) => (e, n) => cartaVolteable(e.nombre, frente(e), dorso(e, n, reglas), 'enemigo pnj-dorso');
export const subtituloPnj = (e) => `${e.oficio} · Nivel ${ROMANOS[e.nivel]}`;
