// Quién está en la taberna y la mecánica de robarles (solo máster). Sale en el prólogo, el final de cada capítulo y el epílogo
// del libro de campañas (Mapas) y en la pestaña Taberna. Primero se habla con uno; solo entonces sale la opción de robarle, y no
// se pasa a otro hasta cerrar el asunto. Un intento por PNJ y visita; cada momento del libro es una visita distinta y la pestaña
// Taberna muestra la última que se abrió. Los jugadores lo ven (publicarEnTaberna). `taberna` de pnj.json = quién está.
import { esc } from './util.js';
import { atenderNarracion } from './narracion.js?v=2';
import { atenderRobo, roboHtml, lecturaRobo, montarPelea, olvidarPelea, retratoPnj, opcionRobar, vistaRobo, vistaPelea, TEXTOS_ROBO } from './robo-pnj.js?v=2';
import { guardado } from '../../tienda/js/nucleo/sala.js?v=2';
import { hayMaster, grupoActivo, suscribirSala, publicarEnTaberna, visitaEnVivo, PRINCIPAL } from '../../tienda/js/nucleo/sala-master.js?v=6';

const leerJson = async (r) => (await fetch(new URL(r, import.meta.url), { cache: 'no-cache' })).json();
let datos = null; // se carga una vez
const cargar = () => (datos ??= Promise.all([leerJson('../../pnj/pnj.json'), leerJson('../../enemigos/enemigos.json')]).then(([pnj, enemigos]) => ({
  d: { niveles: enemigos.niveles, reglas: pnj.reglas, pnj: pnj.pnj },
  // Los de siempre y, en algunos momentos, quien la narración sienta allí (`taberna_extra`: visita → ids)
  presentesEn: (l) => [...pnj.taberna, ...(pnj.taberna_extra?.[l] ?? [])].map((id) => pnj.pnj.find((q) => q.id === id)).filter(Boolean),
})));

const zonas = new Set();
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
const actual = (presentes, l) => { const st = estado(l); const q = presentes.find((x) => x.id === st.hablando); return { st, q, reg: q && st.robos[q.id] }; };

function vistaDe({ d, presentesEn }, l) {
  const presentes = presentesEn(l);
  const { q, reg } = actual(presentes, l);
  return {
    personajes: presentes.map((x) => ({ nombre: x.nombre, oficio: x.oficio, nivel: x.nivel, imagen: `pnj/imagenes/${x.id}.webp` })),
    hablando: q?.nombre ?? null,
    opciones: q && !reg ? [{ letra: 'A', texto: opcionRobar(q) }, { letra: 'B', texto: 'Dejarlo en paz' }] : [],
    robo: reg ? vistaRobo(d, q, reg) : null,
    pelea: reg?.estado === 'pillado' ? vistaPelea(q, peleas.get(prefijo(q.id, l))) : null,
  };
}
async function publicar() {
  const todo = await cargar();
  publicarEnTaberna((visita) => vistaDe(todo, visita ?? lugarActual()));
}

function pintar(zona, { d, presentesEn }) {
  const l = lugarDe(zona);
  const presentes = presentesEn(l);
  const { st, q, reg } = actual(presentes, l);
  const ocupado = reg && !reg.cerrado; // con una tirada o una pelea a medias no se cambia de persona
  const tarjeta = (x) => {
    const r = st.robos[x.id];
    const hecho = r?.cerrado;
    return `<li><button type="button" class="robo-pnj-persona${x.id === st.hablando ? ' robo-pnj-actual' : ''}" data-tpnj-hablar="${esc(x.id)}"${hecho || (ocupado && x.id !== st.hablando) ? ' disabled' : ''}>
      <img src="${retratoPnj(x)}" alt=""><b>${esc(x.nombre)}</b><small>${esc(x.oficio)} · Nivel ${x.nivel}</small>
      <em>${hecho ? (r.estado === 'pillado' ? 'Os pilló' : 'Ya le robaron') : x.id === st.hablando ? 'Hablando' : 'Hablar'}</em></button></li>`;
  };
  let panel = '';
  if (q && !reg) {
    const volver = TEXTOS_ROBO.dejar.replace(/\.$/, '');
    panel = `${lecturaRobo(`Estáis hablando con ${q.nombre}. ¿Qué hacéis?`, [[opcionRobar(q), `robar-${q.id}`], [volver, 'dejar']], `hablar-${q.id}`)}
      <div class="robo-pnj-opciones">
        <button type="button" data-tpnj-robar><span>A</span><b>${esc(opcionRobar(q))}</b></button>
        <button type="button" data-tpnj-dejar><span>B</span><b>Dejarlo en paz</b></button></div>`;
  } else if (reg) {
    panel = roboHtml(d, q, reg, (e) => `<button type="button" class="robo-pnj-boton robo-pnj-si" data-tpnj-cerrar><i class="fa-solid fa-flag-checkered"></i> ${e === 'pillado' ? 'Pelea terminada' : 'Seguir a lo vuestro'}</button>`);
  }
  zona.innerHTML = `<section class="robo-pnj-taberna"><h3><i class="fa-solid fa-users"></i> Quién está en la taberna</h3>
    <ul class="robo-pnj-gente">${presentes.map(tarjeta).join('')}</ul>${panel}
    ${reg?.estado === 'pillado' ? '<div data-tpnj-pelea></div>' : ''}
    ${Object.keys(st.robos).length ? `<button type="button" class="robo-pnj-boton robo-pnj-nueva" data-tpnj-nueva><i class="fa-solid fa-door-open"></i> ${repetirVisita ? '¿Seguro? Toca otra vez' : 'Nueva visita a la taberna'}</button>` : ''}</section>`;
  if (reg?.estado === 'pillado') {
    const p = prefijo(q.id, l);
    montarPelea(zona.querySelector('[data-tpnj-pelea]'), d, q, { prefijo: p, alPintar: (v) => { peleas.set(p, v); publicar(); } });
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
  if (b.dataset.tpnjNueva !== undefined) {
    if (!repetirVisita) { repetirVisita = true; return dibujar(); }
    olvidarVisita(l);
  } else if (b.dataset.tpnjHablar) { st.hablando = b.dataset.tpnjHablar; guardar(l, st); }
  else if (b.dataset.tpnjRobar !== undefined) { st.robos[q.id] = { estado: 'tirando' }; guardar(l, st); }
  else if (b.dataset.tpnjDejar !== undefined) { st.hablando = null; guardar(l, st); }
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
export function olvidarVisita(l) {
  guardado.escribir(clave(l), null);
  olvidarPelea(`taberna:tienda:pelea:${l}${delGrupo()}`);
  [...peleas.keys()].filter((k) => k.startsWith(`taberna:tienda:pelea:${l}${delGrupo()}:`)).forEach((k) => peleas.delete(k));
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
