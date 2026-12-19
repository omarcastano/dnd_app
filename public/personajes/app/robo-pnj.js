// Robar a un PNJ tranquilo (pestaña Taberna y libro de campañas): la tirada se hace con un d20 de verdad y aquí solo se marca
// si salió. Si lo consigue se ve lo que se lleva (más cuanto más nivel); si le pillan hay pelea, con la carta y la vida del PNJ
// (mismo motor que el Bestiario). Cada pestaña guarda su registro { estado: 'tirando'|'logrado'|'pillado', objetos } donde quiera.
// Datos: d = { niveles (enemigos.json), reglas y pnj (pnj.json) }.
import { esc } from './util.js';
import { MEDALLON } from './cartas.js';
import { montarFicha, botinRobado, botinHtml, golpesVista, habilidadesVista, JUGADORES, CLAVE_JUGADORES } from './combate.js?v=22';
import { RAIZ_PNJ, cartaPnj, subtituloPnj } from '../../pnj/carta.js?v=11';

export const TEXTOS_ROBO = {
  pregunta: '¿Qué hacéis antes de separaros?',
  volver: 'Volver a lo vuestro.',
  dejar: 'Dejarlo en paz y seguir a lo vuestro.',
  logrado: 'Lo habéis conseguido sin que se dé cuenta.',
  pillado: '¡Os han pillado! Se revuelve contra vosotros: hay pelea.',
};
export const opcionRobar = (q) => `Intentar robarle a ${q.nombre}`;
// Audios en pnj/narraciones/robo/: los textos comunes por su clave y uno por PNJ («robar-<id>»)
export const audioRobo = (nombre) => new URL(`narraciones/robo/${nombre}.mp3`, RAIZ_PNJ).href;
export const retratoPnj = (q) => new URL(`imagenes/${q.id}.webp`, RAIZ_PNJ).href;
export const cifraRobo = (d, q) => d.reglas.robo_cd[q.nivel];
const nivelDe = (d, q) => d.niveles.find((n) => n.nivel === q.nivel);

// Pregunta y opciones para leer en voz alta (audios seguidos)
export const lecturaRobo = (pregunta, opciones, audioPregunta) => `<div class="robo-pnj-lectura">
  <div><span><i class="fa-solid fa-signs-post"></i> Leer en voz alta</span>${MEDALLON([audioPregunta, ...opciones.map(([, a]) => a)].filter(Boolean).map(audioRobo).join('|'))}</div>
  <p>${esc(pregunta)}</p><ol>${opciones.map(([t], i) => `<li><b>${'ABCD'[i]}.</b> ${esc(t)}.</li>`).join('')}</ol></div>`;

/** Aplica un botón del panel (data-robo) y devuelve el registro nuevo; null = se echaron atrás */
export function atenderRobo(d, q, registro, accion) {
  const { objetos, ...resto } = registro;
  if (accion === 'exito') return { ...resto, estado: 'logrado', objetos: botinRobado(nivelDe(d, q), d.reglas.robo_objetos[q.nivel]) };
  if (accion === 'fallo') return { ...resto, estado: 'pillado' };
  if (accion === 'repetir') return { ...resto, estado: 'tirando' };
  return null;
}

const boton = (accion, clase, icono, texto) => `<button type="button" class="robo-pnj-boton ${clase}" data-robo="${accion}"><i class="fa-solid fa-${icono}"></i> ${texto}</button>`;
const aviso = (clave, texto) => `<div class="robo-pnj-aviso"><p>${esc(texto)}</p>${MEDALLON(audioRobo(clave))}</div>`;

/** Panel del intento. `fin(estado)` = botón con el que cada pestaña cierra el asunto cuando ya hay resultado */
export function roboHtml(d, q, registro, fin) {
  const cifra = cifraRobo(d, q);
  const cabeza = `<header class="robo-pnj-quien"><img src="${retratoPnj(q)}" alt="${esc(q.nombre)}"><div><b>${esc(q.nombre)}</b><small>${esc(q.oficio)} · Nivel ${q.nivel}</small></div></header>`;
  let cuerpo;
  if (registro.estado === 'tirando') {
    cuerpo = `<p class="robo-pnj-que">${esc(q.robo.texto)}</p>
      <p class="robo-pnj-dado"><i class="fa-solid fa-dice-d20"></i> Quien roba tira un d20 en la mesa: necesita <strong>${cifra} o más</strong> <small>(se suman sus dados de destreza, tope 20)</small></p>
      <div class="robo-pnj-botones">${boton('exito', 'robo-pnj-si', 'check', `Sacó ${cifra} o más`)}${boton('fallo', 'robo-pnj-no', 'xmark', `Sacó menos: le pillan`)}${boton('cancelar', '', 'rotate-left', 'Mejor no')}</div>`;
  } else if (registro.estado === 'logrado') {
    cuerpo = `${aviso('logrado', TEXTOS_ROBO.logrado)}<p class="robo-pnj-titulo">Os lleváis</p>
      <ul class="robo-pnj-botin">${(registro.objetos ?? []).map((o) => `<li>${botinHtml(o)}</li>`).join('')}</ul>
      <div class="robo-pnj-botones">${fin(registro.estado)}${boton('repetir', '', 'rotate-left', 'Me equivoqué')}</div>`;
  } else {
    cuerpo = `${aviso('pillado', TEXTOS_ROBO.pillado)}
      <p class="robo-pnj-que"><i class="fa-solid fa-arrow-down"></i> Debajo tenéis su carta: vida, ataques, reacción, trato y el botín si cae.</p>
      <div class="robo-pnj-botones">${fin(registro.estado)}${boton('repetir', '', 'rotate-left', 'Me equivoqué')}</div>`;
  }
  return `<section class="robo-pnj-panel robo-pnj-${registro.estado}" aria-live="polite">${cabeza}${cuerpo}</section>`;
}

/** La pelea tras ser pillado: ficha de combate del PNJ en `zona`. Vida y botín se guardan bajo `prefijo` */
export function montarPelea(zona, d, q, { prefijo, alPintar = () => {} }) {
  zona.innerHTML = `<section class="robo-pnj-mesa" aria-label="Pelea con ${esc(q.nombre)}">
    <h4><i class="fa-solid fa-khanda"></i> Pelea con ${esc(q.nombre)}</h4>
    <div class="robo-pnj-jugadores" role="group" aria-label="Número de jugadores"><span>Jugadores</span>${JUGADORES.map((j) => `<button type="button" data-robo-jugadores="${j}">${j}</button>`).join('')}</div>
    <div class="robo-pnj-ficha"></div></section>`;
  const mesa = zona.firstElementChild;
  const ficha = mesa.querySelector('.robo-pnj-ficha');
  const montar = () => {
    let guardados = 4;
    try { guardados = Number(JSON.parse(localStorage.getItem(CLAVE_JUGADORES))) || 4; } catch {}
    mesa.querySelectorAll('[data-robo-jugadores]').forEach((b) => b.classList.toggle('activo', Number(b.dataset.roboJugadores) === guardados));
    const ancho = ficha.clientWidth || Math.min(innerWidth - 32, 360);
    montarFicha(mesa, ficha, { niveles: d.niveles, fichas: d.pnj }, q, { carta: cartaPnj(d.reglas), subtitulo: subtituloPnj, raizUrl: RAIZ_PNJ, prefijo,
      escala: Math.min(innerWidth < 700 ? 1.3 : 1.1, (ancho - 16) / 306).toFixed(3), alPintar: (_z, _e, v) => alPintar(v) });
  };
  montar();
  // Lo que se toca en la pelea es solo de la pelea
  mesa.addEventListener('click', (ev) => {
    ev.stopPropagation();
    const j = ev.target.closest('[data-robo-jugadores]');
    if (j) { try { localStorage.setItem(CLAVE_JUGADORES, j.dataset.roboJugadores); } catch {} montar(); }
  });
}
export function olvidarPelea(prefijo) {
  try { Object.keys(localStorage).filter((k) => k.startsWith(`${prefijo}:`)).forEach((k) => localStorage.removeItem(k)); } catch {}
}

// ---------- Lo que ven los jugadores ----------
// Cada PNJ que se encuentran, con el trato que pueden hacerle (vía, qué da y cifra del d20 si pide tirada)
// En la taberna cuenta `trato_taberna` (si lo tiene): el que se vio asustado en una casa no trata igual sentado en una mesa
export const fichaPnj = (d, q, enTaberna = false) => {
  const t = (enTaberna && q.trato_taberna) || q.trato;
  return { nombre: q.nombre, oficio: q.oficio, nivel: q.nivel, imagen: `pnj/imagenes/${q.id}.webp`,
    trato: t ? { via: t.via, texto: t.descripcion, cifra: t.tirada === false ? null : d.reglas.trato_cd[q.nivel] } : null };
};
const objeto = (x) => ({ tipo: x.tipo, texto: x.texto, detalle: x.detalle ?? null, robado: Boolean(x.robado) });
export const vistaRobo = (d, q, registro) => ({ nombre: q.nombre, estado: registro.estado, cifra: cifraRobo(d, q),
  texto: TEXTOS_ROBO[registro.estado] ?? null, objetos: (registro.objetos ?? []).map(objeto) });
export const vistaPelea = (q, v, d) => ({ ...golpesVista(nivelDe(d, q), q), habilidades: habilidadesVista(q), nombre: q.nombre, nivel: q.nivel, imagen: `pnj/imagenes/${q.id}.webp`, vida: v?.vida ?? null, max: v?.maximo ?? null,
  botin: v?.botin ? objeto(v.botin) : null, lleva: v?.robo ? v.robo.map(objeto) : null });
