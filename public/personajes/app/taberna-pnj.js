// Quién está en la taberna y la mecánica de robarles (solo máster). Sale en el prólogo, el final de cada capítulo y el epílogo
// del libro de campañas (Mapas) y en la pestaña Taberna. Primero se habla con uno; solo entonces sale la opción de robarle, y no
// se pasa a otro hasta cerrar el asunto. Un intento por PNJ y visita; cada momento del libro es una visita distinta y la pestaña
// Taberna muestra la última que se abrió. Los jugadores lo ven (publicarEnTaberna). `taberna` de pnj.json = quién está.
import { esc } from './util.js';
import { atenderNarracion } from './narracion.js?v=2';
import { forjaHtml, HERRERA } from './forja.js';
import { rehenesLibres, cargarBuscados, buscadosHtml, atenderBuscados, montarCaza, vistaBuscados } from './buscados.js?v=20';
import { fichaPnj, atenderRobo, roboHtml, montarPelea, olvidarPelea, retratoPnj, opcionRobar, vistaRobo, vistaPelea } from './robo-pnj.js?v=14';
import { guardado } from '../../tienda/js/nucleo/sala.js?v=2';
import { hayMaster, grupoActivo, suscribirSala, publicarEnTaberna, visitaEnVivo, PRINCIPAL } from '../../tienda/js/nucleo/sala-master.js?v=6';

const leerJson = async (r) => (await fetch(new URL(r, import.meta.url), { cache: 'no-cache' })).json();
let datos = null; // se carga una vez
const cargar = () => (datos ??= Promise.all([leerJson('../../pnj/pnj.json'), leerJson('../../enemigos/enemigos.json'), cargarBuscados()]).then(([pnj, enemigos, buscados]) => ({
  buscados,
  enemigos,
  d: { niveles: enemigos.niveles, reglas: pnj.reglas, pnj: pnj.pnj },
  // Los de siempre y, en algunos momentos, quien la narración sienta allí (`taberna_extra`: visita → ids)
  // `taberna_si`: quien solo está si el grupo pasó por una escena (Fortunato, preso en un barril del capítulo I, hasta que lo liberan)
  // `taberna_desde`: quien se queda en la taberna desde una página del libro en adelante (Tormund, tras rescatarlo en el II)
  alMorir: pnj.al_morir ?? {},
  caidosEn: (l) => pnj.pnj.filter((q) => estaMuerto(q.id, l)),
  presentesEn: (l) => [...new Set([...pnj.taberna, ...(pnj.taberna_extra?.[l] ?? []), ...quedadosEn(pnj.taberna_desde, l), ...encontradosHasta(l), ...extrasDe(l)])].filter((id) => cumple(pnj.taberna_si?.[id]) && !estaMuerto(id, l) && !secuestrado(pnj.secuestrados, id, l)).map((id) => pnj.pnj.find((q) => q.id === id)).filter(Boolean),
})));

const zonas = new Set();
// Añadidos a mano por el máster en esa visita (para probar o por si algo falla): ids de PNJ
const claveExtras = (l) => `taberna:tienda:extras:${l}${delGrupo()}`;
const extrasDe = (l) => { try { return JSON.parse(guardado.leer(claveExtras(l))) ?? []; } catch { return []; } };
const guardarExtras = (l, ids) => guardado.escribir(claveExtras(l), ids.length ? JSON.stringify(ids) : null);
// `l` = «campaña:página[:taberna]»
function quedadosEn(desde = {}, l) {
  const m = /^(.+):(\d+)(?::taberna)?$/.exec(l ?? '');
  return m ? Object.keys(desde).filter((id) => desde[id].campana === m[1] && Number(m[2]) >= desde[id].pagina) : [];
}
// `secuestrados`: quien no está en la taberna desde una página porque se lo llevó una banda, hasta que el grupo la caza (Se busca)
function secuestrado(lista = {}, id, l) {
  const m = /^(.+):(\d+)(?::taberna)?$/.exec(l ?? '');
  return Boolean(m) && Object.entries(lista).some(([caza, s]) => s.ids.includes(id) && s.campana === m[1] && Number(m[2]) >= s.pagina && !rehenesLibres(caza, delGrupo()));
}
// Quienes encontraron por el camino y acabaron bien (los guarda el libro por capítulo): están en la taberna tras ese capítulo
// y en el epílogo. `l` = «campaña:página[:taberna]»; en el prólogo no hay nadie todavía
function encontradosHasta(l) {
  const m = /^(.+):(\d+)(?::taberna)?$/.exec(l ?? '');
  if (!m) return [];
  const prefijo = `taberna:tienda:encontrados:${m[1]}:`;
  const ids = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      const n = k.startsWith(prefijo) && /^(\d+)(@.*)?$/.exec(k.slice(prefijo.length));
      if (n && (n[2] ?? '') === delGrupo() && Number(n[1]) <= Number(m[2])) ids.push(...JSON.parse(localStorage.getItem(k)));
    }
  } catch {}
  return ids;
}
// ¿Pasó este grupo por la escena que pide? Se mira el recorrido guardado de ese capítulo
const cumple = (c) => {
  if (!c) return true;
  try { return JSON.parse(guardado.leer(`taberna:mapas:${c.campana}:${c.capitulo}:aventura${delGrupo()}`))?.pasos?.some((p) => p.e === c.escena) ?? false; } catch { return false; }
};
// Muertos del grupo. Quien quedó a 0 en una pelea (la vida guardada de su ficha, en el libro o en la taberna) está muerto
// mientras esa pelea siga guardada; además, el máster puede marcarlo o desmentirlo a mano (id → { l } o { vivo: true }).
// Quien murió ya no está desde ese momento del libro en adelante
const claveMuertos = () => `taberna:tienda:muertos${delGrupo()}`;
const marcados = () => { try { return JSON.parse(guardado.leer(claveMuertos())) ?? {}; } catch { return {}; } };
const momento = (l) => /^(.+):(\d+)(?::taberna)?$/.exec(l ?? '');
const PELEAS = [/^taberna:mapas:([^:]+):(\d+):combate(@[^:]*)?:robo-([^:]+):\4:vida:\d+$/,
  /^taberna:tienda:pelea:([^:]+):(\d+)(?::taberna)?(@[^:]*)?:([^:]+):\4:vida:\d+$/];
const caidosEnPelea = () => {
  const caidos = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      const m = PELEAS.map((r) => r.exec(k)).find(Boolean);
      if (m && (m[3] ?? '') === delGrupo() && localStorage.getItem(k) === '0') caidos[m[4]] = { l: `${m[1]}:${m[2]}` };
    }
  } catch {}
  return caidos;
};
const muertos = () => ({ ...caidosEnPelea(), ...marcados() });
const estaMuerto = (id, l) => {
  const x = muertos()[id];
  if (!x || x.vivo) return false;
  const [cuando, ahora] = [momento(x.l), momento(l)];
  return !cuando || !ahora || (cuando[1] === ahora[1] && Number(ahora[2]) >= Number(cuando[2]));
};
const anotarMuerte = (id, valor) => guardado.escribir(claveMuertos(), JSON.stringify({ ...marcados(), [id]: valor }));
const avisados = new Set();
/** Lo que pinta una pelea con un PNJ: al llegar a 0 (o levantarse) se repinta la taberna */
export function registrarPelea(id, l, v) {
  const caido = v?.vida === 0;
  if (caido === avisados.has(`${l}:${id}`)) return;
  avisados[caido ? 'add' : 'delete'](`${l}:${id}`);
  setTimeout(dibujar, 0);
}
const recargoDe = ({ alMorir, caidosEn }, l) => caidosEn(l).reduce((n, q) => n + (alMorir[q.id]?.bebidas ?? 0), 0);
// La tienda escucha este aviso y sube el precio de las bebidas
const encarecer = (bebidas) => document.dispatchEvent(new CustomEvent('taberna:recargo', { detail: { bebidas } }));
const peleas = new Map(); // prefijo → lo que va pintando la ficha de combate
let repetirVisita = false;

// Cada grupo de la mesa en vivo lleva sus visitas aparte. Cada copia del libro muestra la visita de su momento
// (data-tpnj-visita); la pestaña Taberna, la que ven los jugadores o, si no hay, la última abierta
const delGrupo = () => (hayMaster() && grupoActivo() !== PRINCIPAL ? `@${grupoActivo()}` : '');
const claveLugar = () => `taberna:tienda:lugar${delGrupo()}`;
const lugarActual = () => visitaEnVivo() ?? guardado.leer(claveLugar()) ?? 'taberna';
const lugarDe = (zona) => zona.dataset.tpnjVisita || lugarActual();
const clave = (l) => `taberna:tienda:robos:${l}${delGrupo()}`;
const prefijo = (id, l) => `taberna:tienda:pelea:${l}${delGrupo()}:${id}`;
const estado = (l) => { let g = null; try { g = JSON.parse(guardado.leer(clave(l))); } catch {} return { hablando: g?.hablando ?? null, robos: g?.robos ?? {} }; };
const guardar = (l, st) => guardado.escribir(clave(l), st && JSON.stringify(st));
// Solo cuenta quien tiene un intento abierto: un «hablando» suelto (de una versión anterior) no bloquea a nadie
const actual = (presentes, l) => { const st = estado(l); const q0 = presentes.find((x) => x.id === st.hablando); const reg = q0 && st.robos[q0.id]; return { st, q: reg ? q0 : undefined, reg }; };

function vistaDe(todo, l) {
  const { d, presentesEn, caidosEn } = todo;
  const presentes = presentesEn(l);
  const { q, reg } = actual(presentes, l);
  return {
    personajes: presentes.map((x) => fichaPnj(d, x, true)),
    recargo: recargoDe(todo, l),
    muertos: caidosEn(l).map((x) => x.nombre),
    buscados: vistaBuscados(todo.buscados, todo.enemigos, l, delGrupo()),
    forja: presentes.some((x) => x.id === HERRERA),
    hablando: q?.nombre ?? null,
    opciones: reg && !reg.cerrado ? [] : presentes.filter((x) => !estado(l).robos[x.id]?.cerrado).map((x, n) => ({ letra: 'ABCDEFGH'[n], texto: opcionRobar(x) })),
    robo: reg ? vistaRobo(d, q, reg) : null,
    pelea: reg?.estado === 'pillado' ? vistaPelea(q, peleas.get(prefijo(q.id, l)), d) : null,
  };
}
async function publicar() {
  const todo = await cargar();
  publicarEnTaberna((visita) => vistaDe(todo, visita ?? lugarActual()));
}

function pintar(zona, todo) {
  const { d, presentesEn, caidosEn, alMorir } = todo;
  const l = lugarDe(zona);
  const presentes = presentesEn(l);
  const { st, q, reg } = actual(presentes, l);
  const ocupado = reg && !reg.cerrado; // con una tirada o una pelea a medias no se pasa a otro
  // Cada persona de la taberna trae su opción de robarle (A, B, C…): no hay que elegir con quién hablar
  let letra = 0;
  const opcion = (x) => {
    const r = st.robos[x.id];
    const hecho = r?.cerrado;
    const l2 = hecho ? '' : 'ABCDEFGH'[letra++];
    return `<li><button type="button" class="robo-pnj-persona${x.id === st.hablando ? ' robo-pnj-actual' : ''}" data-tpnj-robar="${esc(x.id)}"${hecho || ocupado ? ' disabled' : ''}>
      <img src="${retratoPnj(x)}" alt=""><b>${esc(x.nombre)}</b><small>${esc(x.oficio)} · Nivel ${x.nivel}</small>
      <em>${hecho ? (r.estado === 'pillado' ? 'Os pilló' : 'Ya le robaron') : `${l2} · 🤏 Intentar robarle`}</em></button><button type="button" class="robo-pnj-murio" data-tpnj-murio="${esc(x.id)}">💀 Murió</button></li>`;
  };
  const panel = reg ? roboHtml(d, q, reg, (e) => `<button type="button" class="robo-pnj-boton robo-pnj-si" data-tpnj-cerrar><i class="fa-solid fa-flag-checkered"></i> ${e === 'pillado' ? 'Pelea terminada' : 'Seguir a lo vuestro'}</button>`) : '';
  encarecer(recargoDe(todo, l));
  const caidos = caidosEn(l).map((x) => `<p class="robo-pnj-caido">💀 <b>${esc(x.nombre)}</b> ha muerto. ${esc(alMorir[x.id]?.texto ?? '')}
    <button type="button" class="robo-pnj-boton" data-tpnj-revivir="${esc(x.id)}">Sigue vivo</button></p>`).join('');
  // `data-tpnj-seccion`: dentro del hub de la taberna cada lugar pinta solo lo suyo (gente, forja, buscados, barra); sin él, todo junto
  const sec = zona.dataset.tpnjSeccion;
  const quiere = (x) => !sec || sec === x;
  const ids = new Set(presentes.map((x) => x.id));
  const extras = extrasDe(l);
  const faltan = d.pnj.filter((x) => !ids.has(x.id));
  const anadir = `<details class="robo-pnj-anadir"${extras.length ? " open" : ""}><summary><i class="fa-solid fa-user-plus"></i> Añadir a alguien a la taberna</summary>
    ${faltan.length ? `<div><select data-tpnj-elegir>${faltan.map((x) => `<option value="${esc(x.id)}">${esc(x.nombre)} · ${esc(x.oficio)}</option>`).join('')}</select>
      <button type="button" class="robo-pnj-boton" data-tpnj-anadir><i class="fa-solid fa-plus"></i> Añadir</button></div>` : '<p>Ya están todos.</p>'}
    ${extras.length ? `<ul>${extras.map((id) => `<li>${esc(d.pnj.find((x) => x.id === id)?.nombre ?? id)} <button type="button" class="robo-pnj-boton" data-tpnj-quitar="${esc(id)}">Quitar</button></li>`).join('')}</ul>` : ''}</details>`;
  const gente = `<section class="robo-pnj-taberna"><h3><i class="fa-solid fa-users"></i> Quién está en la taberna</h3>
    <ul class="robo-pnj-gente">${presentes.map(opcion).join('')}</ul>${caidos}${panel}
    ${reg?.estado === 'pillado' ? '<div data-tpnj-pelea></div>' : ''}
    ${Object.keys(st.robos).length ? `<button type="button" class="robo-pnj-boton robo-pnj-nueva" data-tpnj-nueva><i class="fa-solid fa-door-open"></i> ${repetirVisita ? '¿Seguro? Toca otra vez' : 'Nueva visita a la taberna'}</button>` : ''}${anadir}</section>`;
  zona.innerHTML = `${quiere('gente') ? gente : ''}${quiere('forja') && presentes.some((x) => x.id === HERRERA) ? forjaHtml() : ''}${quiere('buscados') ? buscadosHtml(todo.buscados, todo.enemigos, l, delGrupo()) : ''}`;
  montarCaza(zona, todo.buscados, todo.enemigos, delGrupo(), { alCambiar: publicar, alCazar: dibujar });
  if (quiere('gente') && reg?.estado === 'pillado') {
    const p = prefijo(q.id, l);
    montarPelea(zona.querySelector('[data-tpnj-pelea]'), d, q, { prefijo: p, alPintar: (v) => { peleas.set(p, v); registrarPelea(q.id, l, v); publicar(); } });
  }
}

// Solo se dibuja la copia que está a la vista (así nunca hay dos fichas de la misma pelea desacompasadas)
async function dibujar() {
  const todo = await cargar();
  zonas.forEach((z) => {
    if (!z.isConnected) return zonas.delete(z);
    if (z.offsetParent) pintar(z, todo); else z.innerHTML = '';
  });
  publicar();
}

function atender(ev, zona, { d, presentesEn }) {
  ev.stopPropagation(); // lo de la taberna no lo atiende el libro que la contiene
  if (atenderNarracion(ev)) return;
  const b = ev.target.closest('button');
  if (!b) return;
  const l = lugarDe(zona);
  const { st, q } = actual(presentesEn(l), l);
  const p = presentesEn(l);
  if (atenderBuscados(b, delGrupo())) return dibujar();
  if (b.dataset.tpnjAnadir !== undefined) {
    const id = zona.querySelector('[data-tpnj-elegir]')?.value;
    if (id) guardarExtras(l, [...new Set([...extrasDe(l), id])]);
    return dibujar();
  }
  if (b.dataset.tpnjQuitar) { guardarExtras(l, extrasDe(l).filter((x) => x !== b.dataset.tpnjQuitar)); return dibujar(); }
  if (b.dataset.tpnjMurio) {
    // Se pide un segundo toque: borra a alguien de la taberna
    if (b.dataset.seguro === undefined) { b.dataset.seguro = ''; b.textContent = '¿Seguro? Toca otra vez'; return; }
    anotarMuerte(b.dataset.tpnjMurio, { l });
    if (st.hablando === b.dataset.tpnjMurio) { st.hablando = null; guardar(l, st); }
  } else if (b.dataset.tpnjRevivir) anotarMuerte(b.dataset.tpnjRevivir, { vivo: true });
  else if (b.dataset.tpnjNueva !== undefined) {
    if (!repetirVisita) { repetirVisita = true; return dibujar(); }
    olvidarVisita(l, false);
  } else if (b.dataset.tpnjRobar) {
    const x = p.find((y) => y.id === b.dataset.tpnjRobar);
    if (!x || (q && !st.robos[q.id]?.cerrado) || st.robos[x.id]) return;
    st.hablando = x.id; st.robos[x.id] = { estado: 'tirando' }; guardar(l, st);
  }
  else if (b.dataset.tpnjCerrar !== undefined) { st.robos[q.id].cerrado = true; st.hablando = null; guardar(l, st); }
  else if (b.dataset.robo) {
    const nuevo = atenderRobo(d, q, st.robos[q.id], b.dataset.robo);
    if (b.dataset.robo === 'repetir') { olvidarPelea(prefijo(q.id, l)); peleas.delete(prefijo(q.id, l)); }
    if (nuevo) st.robos[q.id] = nuevo; else delete st.robos[q.id];
    guardar(l, st);
  } else return;
  repetirVisita = false;
  dibujar();
}

/** Olvida lo robado y las peleas de una visita (al reiniciar un capítulo o pedir una visita nueva) */
export function olvidarVisita(l, revivir = true) {
  guardado.escribir(clave(l), null);
  // Lo que pasó en ese momento se deshace con él
  if (revivir) guardado.escribir(claveMuertos(), JSON.stringify(Object.fromEntries(Object.entries(marcados()).filter(([, x]) => x.l !== l))));
  olvidarPelea(`taberna:tienda:pelea:${l}${delGrupo()}`);
  [...peleas.keys()].filter((k) => k.startsWith(`taberna:tienda:pelea:${l}${delGrupo()}:`)).forEach((k) => peleas.delete(k));
}

/** Qué lugares extra tiene la taberna en ese momento (para el menú del libro): el tablón y la forja */
export async function lugaresTaberna(l) {
  const todo = await cargar();
  return { buscados: Boolean(vistaBuscados(todo.buscados, todo.enemigos, l, delGrupo())), forja: todo.presentesEn(l).some((x) => x.id === HERRERA) };
}

let enganchado = false;
/** Monta la taberna en `zona`. Con `momento` (p. ej. «el-aliento-helado:0») pasa a ser la visita en curso */
export async function montarTaberna(zona, momento = null) {
  if (momento) { zona.dataset.tpnjVisita = momento; guardado.escribir(claveLugar(), momento); }
  const todo = await cargar();
  if (!zona.dataset.tpnjLista) {
    zona.dataset.tpnjLista = '1';
    zona.addEventListener('click', (ev) => atender(ev, zona, todo));
  }
  zonas.add(zona);
  if (!enganchado) {
    enganchado = true;
    // Al cambiar de pestaña se repinta la copia que queda a la vista; al entrar como máster o cambiar de grupo, también
    document.addEventListener('click', (ev) => { if (ev.target.closest('.tabs [data-tab]')) setTimeout(dibujar, 0); });
    let visto = `${hayMaster()}${delGrupo()}`;
    suscribirSala(() => { const g = `${hayMaster()}${delGrupo()}`; if (g !== visto) { visto = g; repetirVisita = false; dibujar(); } });
  }
  dibujar();
}
