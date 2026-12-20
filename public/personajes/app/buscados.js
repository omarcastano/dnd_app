// Tablón de «Se busca»: bestias con recompensa (enemigos/buscados.json). Sale en la taberna desde que rescatan a Tormund. Cada
// cartel lleva a su propio mapa con un solo combate; al dejar la bestia en 0 queda cazada y se cobra. Lo monta la taberna
// (taberna-pnj.js), así que lo ven el máster y los jugadores.
import { esc } from './util.js';
import { MEDALLON } from './cartas.js';
import { montarFicha, botinHtml, golpesVista, JUGADORES, CLAVE_JUGADORES, ROMANOS } from './combate.js?v=22';
import { olvidarPelea } from './robo-pnj.js?v=14';
import { cartaEnemigo, subtituloEnemigo, RAIZ_ENEMIGOS } from '../../enemigos/carta.js';
import { guardado } from '../../tienda/js/nucleo/sala.js?v=2';

const leerJson = async (r) => (await fetch(new URL(r, import.meta.url), { cache: 'no-cache' })).json();
/** ¿Está cazada esa caza en este grupo? */
export const estaCazada = (id, g) => Boolean(estado(g).cazadas[id]);
/** ¿Quedaron libres los rehenes de esa caza? (cazada y no los dejaron atados) */
export const rehenesLibres = (id, g) => { const st = estado(g); return Boolean(st.cazadas[id]) && !['sin-liberar', 'con-monedas'].includes(st.tratos[id]); };
// Al volver de la visita del libro (mapas.js) se anota cómo acabó la caza: cazada o pacto. `grupo`: sufijo del grupo en la sala
document.addEventListener('caza:resultado', (ev) => {
  const { caza, resultado, grupo = '' } = ev.detail;
  const st = estado(grupo);
  // «cazada-sin-liberar»: derrotaron a la banda pero dejaron atados a los rehenes (no vuelven a la taberna)
  // «cazada-con-monedas»: además se quedaron las 60 monedas y no avisaron a Bartolo (no cobran el cartel)
  if (resultado.startsWith('cazada')) { st.cazadas[caza] = true; if (resultado === 'cazada') delete st.tratos[caza]; else st.tratos[caza] = resultado === 'cazada-con-monedas' ? 'con-monedas' : 'sin-liberar'; }
  else st.tratos[caza] = resultado;
  st.activa = null;
  guardar(grupo, st);
  document.dispatchEvent(new CustomEvent('caza:cambio'));
});
export const cargarBuscados = () => leerJson('../../enemigos/buscados.json').catch(() => null);

const imagenBestia = (id) => `enemigos/imagenes/${id}.webp`;
const imagenMapa = (id) => `mapas/imagenes/${id}.webp`;
const sitio = (ruta) => new URL(`../../${ruta}`, import.meta.url).href;

const clave = (g) => `taberna:tienda:caza${g}`;
const prefijo = (id, g) => `taberna:tienda:cazando${g}:${id}`;
const estado = (g) => { let e = null; try { e = JSON.parse(guardado.leer(clave(g))); } catch {} return { activa: e?.activa ?? null, cazadas: e?.cazadas ?? {}, tratos: e?.tratos ?? {} }; };
const guardar = (g, st) => guardado.escribir(clave(g), JSON.stringify(st));
const vidas = new Map(); // prefijo → lo último que pintó la ficha (para los jugadores)

// `l` = «campaña:página[:taberna]»
const abierto = (b, l) => { const m = /^(.+):(\d+)(?::taberna)?$/.exec(l ?? ''); return Boolean(b && m && m[1] === b.campana && Number(m[2]) >= b.desde_pagina); };
// Un cartel puede ser de una sola bestia (`enemigo`) o de una banda entera (`enemigos`, un solo combate con todos; `nombre` es el de la banda)
const idsDe = (x) => x?.enemigos ?? [x?.enemigo];
const bestiasDe = (enemigos, x) => idsDe(x).map((id) => enemigos.enemigos.find((e) => e.id === id)).filter(Boolean);
const bestiaDe = (enemigos, x) => bestiasDe(enemigos, x)[0];
const completa = (enemigos, x) => bestiasDe(enemigos, x).length === idsDe(x).length;
const nombreDe = (enemigos, x) => x.nombre ?? bestiaDe(enemigos, x)?.nombre ?? 'Por anunciar';
const pagina = (l) => Number(/^.+:(\d+)/.exec(l ?? '')?.[1] ?? -1);
// Cada cartel puede salir más tarde que el tablón (`desde_pagina` propio)
const visibles = (b, l) => b.buscados.filter((x) => pagina(l) >= (x.desde_pagina ?? b.desde_pagina));
const imagenes = (enemigos, x, url, cls) => { const bs = bestiasDe(enemigos, x); return bs.length > 1 ? `<span class="buscado-banda">${bs.map((e) => `<img src="${url(imagenBestia(e.id))}" alt="${esc(e.nombre)}">`).join('')}</span>` : bs[0] ? `<img src="${url(imagenBestia(bs[0].id))}" alt="${esc(bs[0].nombre)}">` : '<div class="buscado-incognita">?</div>'; };
const activaDe = (b, enemigos, g) => { const x = b.buscados.find((y) => y.id === estado(g).activa && !y.pendiente); return x && completa(enemigos, x) ? x : null; };
// Algunas cazas empiezan con un diálogo (`dialogo` del cartel): hasta que el máster elige, no hay combate. `st.tratos[id]` = id de la opción elegida
const tratoDe = (x, st) => (x?.dialogo ? st.tratos[x.id] ?? null : 'sin-dialogo');
const opcionDe = (x, id) => x.dialogo?.opciones.find((o) => o.id === id);
const LETRAS = 'ABCDE';
const monedas = (n) => `${n} <i class="fa-solid fa-coins" aria-hidden="true"></i>`;

// El diálogo de la caza: lo que dicen los bandidos, las opciones A/B y, ya elegida una, su resultado
const dialogoHtml = (x, st) => {
  const d = x.dialogo;
  if (!d) return '';
  const elegido = st.tratos[x.id];
  if (elegido === 'sin-liberar') return '<p class="buscado-premio">Derrotasteis a la banda, pero dejasteis atados a los rehenes.</p>';
  if (elegido === 'con-monedas') return '<p class="buscado-premio">Derrotasteis a la banda, dejasteis atados a los rehenes y os quedasteis las 60 monedas.</p>';
  const o = elegido && opcionDe(x, elegido);
  if (!o) return `<div class="buscado-lectura"><p>${esc(d.narracion)}</p>${MEDALLON(sitio(`enemigos/${d.audio}`))}</div>
    <p class="buscado-nota">${esc(d.master)}</p>
    <ul class="buscado-opciones">${d.opciones.map((q, i) => `<li><button type="button" data-caza-trato="${esc(x.id)}:${esc(q.id)}"><b>${LETRAS[i]}</b> ${esc(q.opcion)}</button></li>`).join('')}</ul>`;
  return `<div class="buscado-lectura"><p>${esc(o.resultado)}</p>${MEDALLON(sitio(`enemigos/${o.audio}`))}</div>
    ${o.pago ? `<p class="buscado-premio">💰 Cobrad <b>${o.pago} monedas</b> entre todos. Los rehenes siguen con la banda.</p>` : ''}
    <button type="button" class="buscado-cambiar" data-caza-trato="${esc(x.id)}:">↶ Cambiar la decisión</button>`;
};

export function buscadosHtml(b, enemigos, l, g) {
  if (!abierto(b, l)) return '';
  const st = estado(g);
  const activa = activaDe(b, enemigos, g);
  const cartel = (x) => {
    const bestia = completa(enemigos, x) ? bestiaDe(enemigos, x) : null;
    const cazada = st.cazadas[x.id];
    return `<li class="buscado-cartel${cazada ? ' buscado-cazado' : ''}${activa?.id === x.id ? ' buscado-activo' : ''}">
      <p class="buscado-titulo">Se busca</p>
      ${bestia ? imagenes(enemigos, x, sitio) : '<div class="buscado-incognita">?</div>'}
      <b>${esc(bestia ? nombreDe(enemigos, x) : 'Por anunciar')}</b><small>Nivel ${ROMANOS[x.nivel]}</small><p>${esc(x.cartel)}</p>
      <p class="buscado-pago">${monedas(x.recompensa)}</p>
      ${st.tratos[x.id] === 'aceptar' && !cazada ? '<em class="buscado-pacto">Pacto</em>' : ''}${st.tratos[x.id] === 'sin-liberar' ? '<small class="buscado-pacto">Rehenes sin liberar</small>' : ''}${st.tratos[x.id] === 'con-monedas' ? '<small class="buscado-pacto">Os quedasteis las monedas</small>' : ''}
      ${x.pendiente || !bestia ? '' : cazada ? `<em>Cazada</em><button type="button" data-caza-reponer="${esc(x.id)}">Volver a poner el cartel</button>`
        : `<button type="button" data-caza-ir="${esc(x.id)}"${x.dialogo ? ' data-caza-visita="1"' : ''}>${activa?.id === x.id ? 'Dejar la caza' : 'Ir a cazarla'}</button><button type="button" data-caza-marcar="${esc(x.id)}">Marcar cazada</button>`}</li>`;
  };
  const caza = activa ? `<div class="buscado-caza"><h4>${esc(activa.lugar)}</h4>
    <img class="buscado-mapa" src="${sitio(imagenMapa(activa.mapa))}" alt="Mapa: ${esc(activa.lugar)}">
    <div class="buscado-lectura"><p>${esc(activa.narracion)}</p>${MEDALLON(sitio(`enemigos/${activa.audio}`))}</div>
    ${dialogoHtml(activa, st)}
    ${st.cazadas[activa.id] && st.tratos[activa.id] !== 'con-monedas' ? `<p class="buscado-premio">💰 ¡Cazada! Cobrad <b>${activa.recompensa} monedas</b> entre todos.${activa.al_cazar ? ` ${esc(activa.al_cazar)}` : ''}</p>` : ''}
    ${tratoDe(activa, st) === 'sin-dialogo' || tratoDe(activa, st) === 'pelear' ? '<div data-caza-mesa></div>' : ''}
    <button type="button" data-caza-salir><i class="fa-solid fa-beer-mug-empty"></i> Volver a la taberna</button></div>` : '';
  return `<section class="buscado-tablon"><h3><i class="fa-solid fa-scroll"></i> Se busca</h3>
    <ul>${visibles(b, l).map(cartel).join('')}</ul>${caza}</section>`;
}

/** Atiende los botones del tablón; devuelve true si hay que repintar */
export function atenderBuscados(boton, g) {
  const st = estado(g);
  const { cazaIr, cazaMarcar, cazaReponer, cazaTrato } = boton.dataset;
  if (cazaIr) {
    // Las cazas con diálogo se juegan como un capítulo en el libro (mapas.js); sin libro delante, esta versión corta del tablón
    if (boton.dataset.cazaVisita && st.activa !== cazaIr) {
      const d = { caza: cazaIr, manejado: false };
      document.dispatchEvent(new CustomEvent('caza:visita', { detail: d }));
      if (d.manejado) return false;
    }
    st.activa = st.activa === cazaIr ? null : cazaIr; // otro toque la deja
  }
  else if (cazaTrato !== undefined) { const [id, op] = cazaTrato.split(':'); if (op) st.tratos[id] = op; else { delete st.tratos[id]; olvidarPelea(prefijo(id, g)); vidas.delete(prefijo(id, g)); } }
  else if (cazaMarcar) { st.cazadas[cazaMarcar] = true; if (st.activa === cazaMarcar) st.activa = null; }
  else if (boton.dataset.cazaSalir !== undefined) st.activa = null;
  else if (cazaReponer) { delete st.cazadas[cazaReponer]; delete st.tratos[cazaReponer]; document.dispatchEvent(new CustomEvent('caza:reiniciar', { detail: { caza: cazaReponer } })); olvidarPelea(prefijo(cazaReponer, g)); vidas.delete(prefijo(cazaReponer, g)); }
  else return false;
  guardar(g, st);
  return true;
}

/** La ficha de combate de la bestia que se está cazando. `alCambiar` publica; `alCazar` repinta */
export function montarCaza(zona, b, enemigos, g, { alCambiar, alCazar }) {
  const hueco = zona.querySelector('[data-caza-mesa]');
  const x = activaDe(b, enemigos, g);
  if (!hueco || !x) return;
  const bestias = bestiasDe(enemigos, x);
  hueco.innerHTML = `<section class="robo-pnj-mesa" aria-label="Combate">
    <div class="robo-pnj-jugadores" role="group" aria-label="Número de jugadores"><span>Jugadores</span>${JUGADORES.map((j) => `<button type="button" data-caza-jugadores="${j}">${j}</button>`).join('')}</div>
    ${bestias.map((_, i) => `<div class="robo-pnj-ficha" data-caza-ficha="${i}"></div>`).join('')}</section>`;
  const mesa = hueco.firstElementChild;
  const p = prefijo(x.id, g);
  const montar = () => {
    let cuantos = 4;
    try { cuantos = Number(JSON.parse(localStorage.getItem(CLAVE_JUGADORES))) || 4; } catch {}
    mesa.querySelectorAll('[data-caza-jugadores]').forEach((q) => q.classList.toggle('activo', Number(q.dataset.cazaJugadores) === cuantos));
    bestias.forEach((bestia, i) => {
      const ficha = mesa.querySelector(`[data-caza-ficha="${i}"]`);
      const ancho = ficha.clientWidth || Math.min(innerWidth - 32, 360);
      const pi = bestias.length > 1 ? `${p}:${i}` : p; // una sola bestia conserva su clave de siempre
      montarFicha(mesa, ficha, { niveles: enemigos.niveles, fichas: enemigos.enemigos }, bestia, { carta: cartaEnemigo, subtitulo: subtituloEnemigo, raizUrl: RAIZ_ENEMIGOS, prefijo: pi,
        escala: Math.min(innerWidth < 700 ? 1.3 : 1.1, (ancho - 16) / 306).toFixed(3), alPintar: (_z, _e, v) => {
          vidas.set(pi, v);
          alCambiar();
          const st = estado(g);
          // La banda queda cazada cuando todos están a 0
          const todos = bestias.every((_b, k) => vidas.get(bestias.length > 1 ? `${p}:${k}` : p)?.vida === 0);
          if (todos && !st.cazadas[x.id]) { st.cazadas[x.id] = true; guardar(g, st); setTimeout(alCazar, 0); }
        } });
    });
  };
  montar();
  mesa.addEventListener('click', (ev) => {
    ev.stopPropagation();
    const j = ev.target.closest('[data-caza-jugadores]');
    if (j) { try { localStorage.setItem(CLAVE_JUGADORES, j.dataset.cazaJugadores); } catch {} montar(); }
  });
}

/** Lo que ven los jugadores */
// Lo que ven los jugadores del diálogo: nunca la nota del máster; las opciones solo con letra
const dialogoVista = (x, st) => {
  const d = x.dialogo;
  if (!d) return null;
  if (['sin-liberar', 'con-monedas'].includes(st.tratos[x.id])) return null;
  const o = st.tratos[x.id] && opcionDe(x, st.tratos[x.id]);
  return o ? { texto: o.resultado, opciones: null, pago: o.pago ?? null } : { texto: d.narracion, opciones: d.opciones.map((q, i) => ({ letra: LETRAS[i], texto: q.opcion })), pago: null };
};

export function vistaBuscados(b, enemigos, l, g) {
  if (!abierto(b, l)) return null;
  const st = estado(g);
  const x = activaDe(b, enemigos, g);
  const bs = x ? bestiasDe(enemigos, x) : [];
  const vs = bs.map((_e, i) => vidas.get(bs.length > 1 ? `${prefijo(x.id, g)}:${i}` : prefijo(x.id, g)));
  const objeto = (o) => ({ tipo: o.tipo, texto: o.texto, detalle: o.detalle ?? null, robado: Boolean(o.robado) });
  return {
    carteles: visibles(b, l).map((y) => ({ texto: y.cartel, activa: x?.id === y.id, dificultad: y.dificultad ?? y.nivel - 3, // calaveras: por defecto nivel − 3; un cartel puede fijarlas con `dificultad` (1-5)
      nombre: completa(enemigos, y) ? nombreDe(enemigos, y) : 'Por anunciar', nivel: ROMANOS[y.nivel], imagenes: completa(enemigos, y) ? bestiasDe(enemigos, y).map((e) => imagenBestia(e.id)) : [],
      recompensa: y.recompensa, cazada: Boolean(st.cazadas[y.id]) })),
    // Cada bestia con la misma forma que en los combates del mapa: así los jugadores la ven igual (vida, área, habilidades, botín)
    caza: x ? { dialogo: dialogoVista(x, st), nombre: nombreDe(enemigos, x), lugar: x.lugar, mapa: imagenMapa(x.mapa), narracion: x.narracion, cazada: Boolean(st.cazadas[x.id]) && st.tratos[x.id] !== 'con-monedas', recompensa: x.recompensa, alCazar: x.al_cazar ?? null,
      bestias: !['sin-dialogo', 'pelear'].includes(tratoDe(x, st)) ? [] : bs.map((e, i) => ({ nombre: e.nombre, nivel: e.nivel, imagen: imagenBestia(e.id), vida: vs[i]?.vida ?? null, max: vs[i]?.maximo ?? null,
        botin: vs[i]?.botin ? objeto(vs[i].botin) : null, lleva: vs[i]?.robo ? vs[i].robo.map(objeto) : null,
        ...golpesVista(enemigos.niveles.find((n) => n.nivel === e.nivel), null, e),
        habilidades: e.habilidades?.length ? e.habilidades.map((h) => ({ nombre: h.nombre, descripcion: h.descripcion })) : null })) } : null,
  };
}

/** El tablón de los jugadores: un muro de misiones con los carteles clavados (sin botones) */
export function buscadosJugadoresHtml(t, url, bestia) {
  if (!t) return '';
  const c = t.caza;
  const cartel = (x) => `<li class="buscado-hoja${x.cazada ? ' buscado-hoja-cazada' : ''}${x.activa && !x.cazada ? ' buscado-hoja-activa' : ''}">
    <span class="buscado-clavo" aria-hidden="true"></span>
    <p class="buscado-grito">Se busca</p>
    <div class="buscado-marco">${x.imagenes.length > 1 ? `<span class="buscado-banda">${x.imagenes.map((i) => `<img src="${url(i)}" alt="">`).join('')}</span>` : x.imagenes[0] ? `<img src="${url(x.imagenes[0])}" alt="${esc(x.nombre)}">` : '<div class="buscado-incognita">?</div>'}</div>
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
      ${c.dialogo ? `<div class="buscado-lectura"><p>${esc(c.dialogo.texto)}</p></div>${c.dialogo.opciones ? `<ul class="buscado-opciones">${c.dialogo.opciones.map((q) => `<li><b>${q.letra}</b> ${esc(q.texto)}</li>`).join('')}</ul>` : ''}${c.dialogo.pago ? `<p class="buscado-premio">💰 Cobráis ${c.dialogo.pago} monedas entre todos. Los rehenes siguen con la banda.</p>` : ''}` : ''}
      ${c.bestias.length ? `<ul class="jug-bestias">${c.bestias.map(bestia).join('')}</ul>` : ''}
      ${c.cazada ? `<p class="buscado-premio">💰 ¡Cazada! Cobráis ${c.recompensa} monedas entre todos.${c.alCazar ? ` ${esc(c.alCazar)}` : ''}</p>` : ''}</div>` : ''}</section>`;
}
