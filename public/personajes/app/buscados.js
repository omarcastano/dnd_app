// Tablón de «Se busca»: bestias con recompensa (enemigos/buscados.json). Sale en la taberna desde que rescatan a Tormund. Cada
// cartel lleva a su propio mapa con un solo combate; al dejar la bestia en 0 queda cazada y se cobra. Lo monta la taberna
// (taberna-pnj.js), así que lo ven el máster y los jugadores.
import { esc } from './util.js';
import { MEDALLON } from './cartas.js';
import { montarFicha, botinHtml, JUGADORES, CLAVE_JUGADORES, ROMANOS } from './combate.js?v=17';
import { olvidarPelea } from './robo-pnj.js?v=10';
import { cartaEnemigo, subtituloEnemigo, RAIZ_ENEMIGOS } from '../../enemigos/carta.js';
import { guardado } from '../../tienda/js/nucleo/sala.js?v=2';

const leerJson = async (r) => (await fetch(new URL(r, import.meta.url), { cache: 'no-cache' })).json();
export const cargarBuscados = () => leerJson('../../enemigos/buscados.json').catch(() => null);

const imagenBestia = (id) => `enemigos/imagenes/${id}.webp`;
const imagenMapa = (id) => `mapas/imagenes/${id}.webp`;
const sitio = (ruta) => new URL(`../../${ruta}`, import.meta.url).href;

const clave = (g) => `taberna:tienda:caza${g}`;
const prefijo = (id, g) => `taberna:tienda:cazando${g}:${id}`;
const estado = (g) => { let e = null; try { e = JSON.parse(guardado.leer(clave(g))); } catch {} return { activa: e?.activa ?? null, cazadas: e?.cazadas ?? {} }; };
const guardar = (g, st) => guardado.escribir(clave(g), JSON.stringify(st));
const vidas = new Map(); // prefijo → lo último que pintó la ficha (para los jugadores)

// `l` = «campaña:página[:taberna]»
const abierto = (b, l) => { const m = /^(.+):(\d+)(?::taberna)?$/.exec(l ?? ''); return Boolean(b && m && m[1] === b.campana && Number(m[2]) >= b.desde_pagina); };
const bestiaDe = (enemigos, x) => enemigos.enemigos.find((e) => e.id === x?.enemigo);
const activaDe = (b, enemigos, g) => { const x = b.buscados.find((y) => y.id === estado(g).activa && !y.pendiente); return x && bestiaDe(enemigos, x) ? x : null; };
const monedas = (n) => `${n} <i class="fa-solid fa-coins" aria-hidden="true"></i>`;

export function buscadosHtml(b, enemigos, l, g) {
  if (!abierto(b, l)) return '';
  const st = estado(g);
  const activa = activaDe(b, enemigos, g);
  const cartel = (x) => {
    const bestia = bestiaDe(enemigos, x);
    const cazada = st.cazadas[x.id];
    return `<li class="buscado-cartel${cazada ? ' buscado-cazado' : ''}${activa?.id === x.id ? ' buscado-activo' : ''}">
      <p class="buscado-titulo">Se busca</p>
      ${bestia ? `<img src="${sitio(imagenBestia(bestia.id))}" alt="${esc(bestia.nombre)}">` : '<div class="buscado-incognita">?</div>'}
      <b>${esc(bestia?.nombre ?? 'Por anunciar')}</b><small>Nivel ${ROMANOS[x.nivel]}</small><p>${esc(x.cartel)}</p>
      <p class="buscado-pago">${monedas(x.recompensa)}</p>
      ${x.pendiente || !bestia ? '' : cazada ? `<em>Cazada</em><button type="button" data-caza-reponer="${esc(x.id)}">Volver a poner el cartel</button>`
        : `<button type="button" data-caza-ir="${esc(x.id)}">${activa?.id === x.id ? 'Dejar la caza' : 'Ir a cazarla'}</button><button type="button" data-caza-marcar="${esc(x.id)}">Marcar cazada</button>`}</li>`;
  };
  const caza = activa ? `<div class="buscado-caza"><h4>${esc(activa.lugar)}</h4>
    <img class="buscado-mapa" src="${sitio(imagenMapa(activa.mapa))}" alt="Mapa: ${esc(activa.lugar)}">
    <div class="buscado-lectura"><p>${esc(activa.narracion)}</p>${MEDALLON(sitio(`enemigos/${activa.audio}`))}</div>
    ${st.cazadas[activa.id] ? `<p class="buscado-premio">💰 ¡Cazada! Cobrad <b>${activa.recompensa} monedas</b> entre todos.</p>` : ''}
    <div data-caza-mesa></div>
    <button type="button" data-caza-salir><i class="fa-solid fa-beer-mug-empty"></i> Volver a la taberna</button></div>` : '';
  return `<section class="buscado-tablon"><h3><i class="fa-solid fa-scroll"></i> Se busca</h3>
    <ul>${b.buscados.map(cartel).join('')}</ul>${caza}</section>`;
}

/** Atiende los botones del tablón; devuelve true si hay que repintar */
export function atenderBuscados(boton, g) {
  const st = estado(g);
  const { cazaIr, cazaMarcar, cazaReponer } = boton.dataset;
  if (cazaIr) st.activa = st.activa === cazaIr ? null : cazaIr; // otro toque la deja
  else if (cazaMarcar) { st.cazadas[cazaMarcar] = true; if (st.activa === cazaMarcar) st.activa = null; }
  else if (boton.dataset.cazaSalir !== undefined) st.activa = null;
  else if (cazaReponer) { delete st.cazadas[cazaReponer]; olvidarPelea(prefijo(cazaReponer, g)); vidas.delete(prefijo(cazaReponer, g)); }
  else return false;
  guardar(g, st);
  return true;
}

/** La ficha de combate de la bestia que se está cazando. `alCambiar` publica; `alCazar` repinta */
export function montarCaza(zona, b, enemigos, g, { alCambiar, alCazar }) {
  const hueco = zona.querySelector('[data-caza-mesa]');
  const x = activaDe(b, enemigos, g);
  if (!hueco || !x) return;
  hueco.innerHTML = `<section class="robo-pnj-mesa" aria-label="Combate">
    <div class="robo-pnj-jugadores" role="group" aria-label="Número de jugadores"><span>Jugadores</span>${JUGADORES.map((j) => `<button type="button" data-caza-jugadores="${j}">${j}</button>`).join('')}</div>
    <div class="robo-pnj-ficha"></div></section>`;
  const mesa = hueco.firstElementChild;
  const ficha = mesa.querySelector('.robo-pnj-ficha');
  const p = prefijo(x.id, g);
  const montar = () => {
    let cuantos = 4;
    try { cuantos = Number(JSON.parse(localStorage.getItem(CLAVE_JUGADORES))) || 4; } catch {}
    mesa.querySelectorAll('[data-caza-jugadores]').forEach((q) => q.classList.toggle('activo', Number(q.dataset.cazaJugadores) === cuantos));
    const ancho = ficha.clientWidth || Math.min(innerWidth - 32, 360);
    montarFicha(mesa, ficha, { niveles: enemigos.niveles, fichas: enemigos.enemigos }, bestiaDe(enemigos, x), { carta: cartaEnemigo, subtitulo: subtituloEnemigo, raizUrl: RAIZ_ENEMIGOS, prefijo: p,
      escala: Math.min(innerWidth < 700 ? 1.3 : 1.1, (ancho - 16) / 306).toFixed(3), alPintar: (_z, _e, v) => {
        vidas.set(p, v);
        alCambiar();
        const st = estado(g);
        if (v.vida === 0 && !st.cazadas[x.id]) { st.cazadas[x.id] = true; guardar(g, st); setTimeout(alCazar, 0); }
      } });
  };
  montar();
  mesa.addEventListener('click', (ev) => {
    ev.stopPropagation();
    const j = ev.target.closest('[data-caza-jugadores]');
    if (j) { try { localStorage.setItem(CLAVE_JUGADORES, j.dataset.cazaJugadores); } catch {} montar(); }
  });
}

/** Lo que ven los jugadores */
export function vistaBuscados(b, enemigos, l, g) {
  if (!abierto(b, l)) return null;
  const st = estado(g);
  const x = activaDe(b, enemigos, g);
  const v = x && vidas.get(prefijo(x.id, g));
  return {
    carteles: b.buscados.map((y) => ({ texto: y.cartel, activa: x?.id === y.id, dificultad: y.nivel - 3, nombre: bestiaDe(enemigos, y)?.nombre ?? 'Por anunciar', nivel: ROMANOS[y.nivel], imagen: bestiaDe(enemigos, y) ? imagenBestia(y.enemigo) : null,
      recompensa: y.recompensa, cazada: Boolean(st.cazadas[y.id]) })),
    caza: x ? { nombre: bestiaDe(enemigos, x).nombre, lugar: x.lugar, mapa: imagenMapa(x.mapa), narracion: x.narracion, cazada: Boolean(st.cazadas[x.id]), recompensa: x.recompensa,
      vida: v?.vida ?? null, max: v?.maximo ?? null, botin: v?.botin ? { texto: v.botin.texto, detalle: v.botin.detalle ?? null } : null } : null,
  };
}

/** El tablón de los jugadores: un muro de misiones con los carteles clavados (sin botones) */
export function buscadosJugadoresHtml(t, url) {
  if (!t) return '';
  const c = t.caza;
  const cartel = (x) => `<li class="buscado-hoja${x.cazada ? ' buscado-hoja-cazada' : ''}${x.activa && !x.cazada ? ' buscado-hoja-activa' : ''}">
    <span class="buscado-clavo" aria-hidden="true"></span>
    <p class="buscado-grito">Se busca</p>
    <div class="buscado-marco">${x.imagen ? `<img src="${url(x.imagen)}" alt="${esc(x.nombre)}">` : '<div class="buscado-incognita">?</div>'}</div>
    <h4>${esc(x.nombre)}</h4>
    <p class="buscado-peligro" title="Peligro ${x.dificultad} de 5">${'☠'.repeat(x.dificultad)}<i>${'☠'.repeat(5 - x.dificultad)}</i></p>
    <p class="buscado-texto">${esc(x.texto ?? '')}</p>
    <div class="buscado-recompensa"><small>Recompensa</small><b>${x.recompensa}</b><small>monedas</small></div>
    <span class="buscado-lacre" aria-label="Nivel ${x.nivel}">${x.nivel}</span>
    ${x.cazada ? '<span class="buscado-sello">Cazada</span>' : x.activa ? '<span class="buscado-cinta">¡En marcha!</span>' : ''}</li>`;
  return `<section class="buscado-muro"><header class="buscado-letrero"><h3>Tablón de cazas</h3><p>El que se atreva, que arranque un cartel</p></header>
    <ul>${t.carteles.map(cartel).join('')}</ul>
    ${c ? `<div class="buscado-caza"><h4>${esc(c.lugar)}: ${esc(c.nombre)}</h4><img class="buscado-mapa" src="${url(c.mapa)}" alt="Mapa: ${esc(c.lugar)}">
      <div class="buscado-lectura"><p>${esc(c.narracion)}</p></div>
      ${c.vida === null ? '' : `<p class="buscado-vida">❤ ${c.vida} / ${c.max}</p>`}
      ${c.botin ? `<p>Botín: ${esc(c.botin.texto)}${c.botin.detalle ? ` · ${esc(c.botin.detalle)}` : ''}</p>` : ''}
      ${c.cazada ? `<p class="buscado-premio">💰 ¡Cazada! Cobráis ${c.recompensa} monedas entre todos.</p>` : ''}</div>` : ''}</section>`;
}
