// Página de los jugadores: la historia que lleva el máster, la Taberna y la pestaña Héroes de siempre (cartas, efectos y
// zoom incluidos), conectada a la sala para que cada uno reclame su héroe y maneje su vida. Sin notas del máster.
import { chipsHtml, listaHtml } from '../personajes/app/equipo.js';
import { chipsPociones } from '../personajes/app/accesorios.js';
import { forjaHtml } from '../personajes/app/forja.js';
import { buscadosJugadoresHtml } from '../personajes/app/buscados.js?v=18';
import { cargarPartes } from '../tienda/js/nucleo/partes.js?v=3';
import { initAmbiente } from '../tienda/js/nucleo/ambiente.js';
import { initNavegacion } from '../tienda/js/nucleo/navegacion.js?v=6';
import { initTienda } from '../tienda/js/secciones/tienda.js?v=4';
import { initHeroes } from '../tienda/js/secciones/heroes.js?v=9';
import { initTablas } from '../tienda/js/secciones/tablas.js';
import { conectarSala, guardado } from '../tienda/js/nucleo/sala.js?v=2';
import { conectarPartida } from '../personajes/app/partida.js';
import { esc } from '../personajes/app/util.js';
import { MALDICION, HASTA, sumaMaldicion, describirMaldicion } from '../personajes/app/maldiciones.js';
import { initLightsOut } from '../tienda/js/puzzles/lightsout.js?v=4';
import { initCipher } from '../tienda/js/puzzles/cifrado.js?v=6';
import { initHitori } from '../tienda/js/puzzles/hitori.js?v=3';
import { initPolvora } from '../tienda/js/puzzles/polvora.js?v=2';
import { botonEnigma, crearEnigmas } from './enigmas.js?v=1';
import { ICONOS_BOTIN } from '../personajes/app/combate.js?v=22';

const SITIO = new URL('../', import.meta.url);
const GRUPO = new URLSearchParams(location.search).get('g') ?? undefined; // cada grupo tiene su enlace
const url = (ruta) => new URL(ruta, SITIO).href;
const $ = (id) => document.getElementById(id);

let estado = null, conectada = false, sala = null, espera = null, fuera = null, pidiendoSalir = false;
const pintado = {};
// Solo se redibuja lo que cambió, para no perder el scroll
const poner = (id, html) => { if (pintado[id] !== html) { pintado[id] = html; $(id).innerHTML = html; } };
const mio = () => estado?.heroes.find((h) => h.mio);
const barra = (v, max) => `<span class="jug-vida-barra"><i style="width:${(100 * v) / max}%"></i><em>${v} / ${max}</em></span>`;
const irA = (tab) => document.querySelector(`.tabs [data-tab="${tab}"]`).click();

let avisoT = null;
const avisar = (texto) => { $('jug-aviso').textContent = texto; $('jug-aviso').hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => { $('jug-aviso').hidden = true; }, 4000); };

// ---------- Historia ----------
const objeto = (o) => { const [icono, color] = ICONOS_BOTIN[o.tipo] ?? ICONOS_BOTIN.nada; return `<span class="jug-objeto${o.robado ? ' jug-robado' : ''}"><i class="fa-solid fa-${icono}" style="color:${color}"></i> <b>${esc(o.texto)}</b>${o.detalle ? ` · ${esc(o.detalle)}` : ''}${o.robado ? ' <em>(robado)</em>' : ''}</span>`; };
const bestia = (b) => `<li${b.vida === 0 ? ' class="jug-caida"' : ''}>
  ${b.imagen ? `<img src="${url(b.imagen)}" alt="">` : ''}<div><b>${esc(b.nombre)}</b>${b.nivel ? `<small>Nivel ${b.nivel}${b.vida === 0 ? ' · 💀 Derrotado' : ''}</small>` : ''}${b.max ? barra(b.vida, b.max) : ''}</div>
  ${b.dano || b.area ? `<details class="jug-habilidades jug-danos"${narracionAbierta.has(`dano:${b.nombre}`) ? ' open' : ''} data-leer="dano:${esc(b.nombre)}"><summary><i class="fa-solid fa-burst"></i> Daño que hace${b.dano ? ` <small>${b.dano.basico} · ${b.dano.fuerte}${b.area ? ' + área' : ''}</small>` : ''} <i class="jug-flecha fa-solid fa-chevron-down"></i></summary>
    ${b.dano ? `<div class="jug-golpes"><span class="jug-golpe"><small>Golpe básico</small><b>${b.dano.basico}</b></span><span class="jug-golpe jug-golpe-fuerte"><small>Golpe fuerte</small><b>${b.dano.fuerte}</b></span><em>La armadura reduce el daño al objetivo</em></div>` : ''}
    ${b.area ? `<div class="jug-area"><h4><i class="fa-solid fa-burst"></i> ${esc(b.areaCausa?.nombre ?? 'Daño en área')} <span>en área</span></h4><p>${b.areaCausa ? `${esc(b.areaCausa.descripcion)} ` : ''}Cada golpe básico hace además <b>${b.area.basico}</b> y cada golpe fuerte <b>${b.area.fuerte}</b> de daño a todos los demás jugadores, y la armadura no lo reduce.</p></div>` : ''}</details>` : ''}
  ${b.habilidades ? `<details class="jug-habilidades"${narracionAbierta.has(`hab:${b.nombre}`) || !narracionCerrada.has(`hab:${b.nombre}`) ? ' open' : ''} data-leer="hab:${esc(b.nombre)}"><summary><i class="fa-solid fa-wand-sparkles"></i> Habilidades especiales (${b.habilidades.length}) <i class="jug-flecha fa-solid fa-chevron-down"></i></summary>${b.habilidades.map((h) => `<p><b>${esc(h.nombre)}.</b> ${esc(h.descripcion)}</p>`).join('')}</details>` : ''}
  ${b.botin ? `<div class="jug-botin"><h4>Botín que deja</h4>${objeto(b.botin)}</div>` : ''}
  ${b.lleva ? `<div class="jug-botin"><h4>Lo que lleva encima</h4>${b.lleva.length ? b.lleva.map(objeto).join('') : '<span class="jug-objeto">No lleva nada</span>'}</div>` : ''}</li>`;
// Intento de robo a un PNJ: la cifra del dado, lo que se llevan o que les han pillado
const roboJug = (r) => (r ? `<div class="jug-robo jug-robo-${esc(r.estado)}"><h3>🤏 Robo a ${esc(r.nombre)}</h3>
  <p>${r.estado === 'tirando' ? `Quien roba tira un d20: necesita ${r.cifra} o más (suma sus dados de destreza).` : esc(r.texto)}</p>${r.objetos.map(objeto).join('')}</div>` : '');
const personajeJug = (q) => `<li><img src="${url(q.imagen)}" alt="${esc(q.nombre)}"><div><b>${esc(q.nombre)}</b><small>${esc(q.oficio)} · Nivel ${q.nivel}</small>
  ${q.trato ? `<p class="jug-trato"><i class="fa-solid fa-handshake"></i> <b>Trato:</b> ${esc(q.trato.via)}${q.trato.cifra ? ` · d20 ${q.trato.cifra}+` : ''}. ${esc(q.trato.texto)}</p>` : ''}</div></li>`;
const decisionJug = (pregunta, opciones) => (opciones.length ? `<div class="jug-decision"><h2>${esc(pregunta)}</h2><ol>${opciones.map((o) => `<li><span>${esc(o.letra)}</span>${esc(o.texto)}</li>`).join('')}</ol><p>Decídanlo y díganselo al máster.</p></div>` : '');
// La Taberna de los jugadores es un hub como la del máster: un menú de lugares y cada uno es su propia pantalla
const LUGARES = {
  barra: { icono: 'beer-mug-empty', nombre: 'La barra', nota: 'Comprar y vender con el tabernero' },
  gente: { icono: 'users', nombre: 'La gente', nota: 'Quién está y con quién tratar' },
  buscados: { icono: 'scroll', nombre: 'Se busca', nota: 'El tablón de cazas con recompensa' },
  forja: { icono: 'hammer', nombre: 'La forja de Hilda', nota: 'Subir de nivel las armas' },
};
let lugarJug = null; // null = el menú; cada jugador navega por su cuenta
const lugaresDe = (t) => ['barra', t && 'gente', t?.buscados && 'buscados', t?.forja && 'forja'].filter(Boolean);
const menuJug = (t) => `<ul class="taberna-menu">${lugaresDe(t).map((id) => { const l = LUGARES[id];
  const pasa = id === 'gente' && (t.robo || t.pelea);
  return `<li><button type="button" data-jug-lugar="${id}"><i class="fa-solid fa-${l.icono}"></i><b>${esc(l.nombre)}</b><small>${pasa ? '¡Algo está pasando!' : esc(l.nota)}</small></button></li>`; }).join('')}</ul>`;
const lugarJugHtml = (id, t) => {
  const cabeza = `<button type="button" class="taberna-volver" data-jug-lugar=""><i class="fa-solid fa-arrow-left"></i> La taberna</button><h3 class="jug-lugar-titulo"><i class="fa-solid fa-${LUGARES[id].icono}"></i> ${esc(LUGARES[id].nombre)}</h3>`;
  if (id === 'gente') return `<div class="jug-gente">${cabeza}<ul class="jug-bestias jug-personajes">${t.personajes.map(personajeJug).join('')}</ul>
    ${decisionJug('En la taberna, ¿qué hacéis?', t.opciones)}${roboJug(t.robo)}
    ${t.pelea ? `<ul class="jug-bestias">${bestia(t.pelea)}</ul>` : ''}${(t.muertos ?? []).map((n) => `<p>💀 <b>${esc(n)}</b> ha muerto.</p>`).join('')}</div>`;
  if (id === 'forja') return `<div class="jug-gente">${cabeza}${forjaHtml()}</div>`;
  if (id === 'buscados') return `<div class="jug-gente">${cabeza}${buscadosJugadoresHtml(t.buscados, url, bestia)}</div>`;
  return cabeza;
};
const gente = () => {
  const t = estado?.vista?.enTaberna;
  document.dispatchEvent(new CustomEvent('taberna:recargo', { detail: { bebidas: t?.recargo ?? 0 } }));
  if (!lugaresDe(t).includes(lugarJug)) lugarJug = null;
  // Solo se ve lo del lugar: la tienda y su imagen, en la barra y el menú; lo demás, en su pantalla
  const tienda = lugarJug === 'barra';
  const [escena, aviso, caja, pie] = ['.tienda-escena', '.sell-banner', '#shop', '#tab-shop .tab-footer'].map((q) => document.querySelector(q));
  if (escena) escena.hidden = lugarJug !== null;
  [aviso, caja, pie].forEach((x) => { if (x) x.hidden = !tienda; });
  poner('taberna-pnj', lugarJug === null ? menuJug(t) : tienda ? lugarJugHtml('barra', t) : lugarJugHtml(lugarJug, t));
};
const marca = (q, clase) => `<span class="${clase}" style="left:${q.x}%;top:${q.y}%"></span>`;
// Letras donde las puso el mapa del máster; las que se apartaron llevan una línea hasta su sitio real
const letrasMapa = (letras) => {
  const guiadas = letras.filter((q) => q.sitio);
  return `${guiadas.length ? `<svg class="jug-guias" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${guiadas.map((q) => `<line x1="${q.sitio.x}" y1="${q.sitio.y}" x2="${q.x}" y2="${q.y}"/>`).join('')}</svg>${guiadas.map((q) => marca(q.sitio, 'jug-sitio')).join('')}` : ''}${letras.map((q) => `<span class="jug-letra" style="left:${q.x}%;top:${q.y}%">${esc(q.letra)}</span>`).join('')}`;
};
// La Taberna se abre sola en el prólogo, el epílogo y el fin de cada capítulo (lo marca la vista publicada)
const invitacionTaberna = () => (estado?.vista?.taberna ? `<button type="button" class="jug-taberna" data-ir-taberna><img src="${url('tienda/imagenes/taberna.webp')}" alt="La taberna"><span><i class="fa-solid fa-beer-mug-empty"></i> La taberna está abierta: entrar a comprar</span></button>` : '');
let tabernaAntes = false;
function taberna() {
  const abierta = Boolean(estado?.vista?.taberna);
  const pestana = document.querySelector('.tabs [data-tab="shop"]');
  pestana.hidden = !abierta;
  if (!abierta) lugarJug = null;
  if (!abierta && $('tab-shop').classList.contains('active')) irA('historia');
  if (abierta && !tabernaAntes) avisar('🍺 ¡La taberna está abierta!');
  tabernaAntes = abierta;
}
// La narración va plegada; se recuerda cuáles se abrieron para que cada actualización no las cierre
const narracionAbierta = new Set(), narracionCerrada = new Set(); // las habilidades salen abiertas salvo que el jugador las cierre
document.addEventListener('toggle', (ev) => { const k = ev.target.dataset?.leer; if (k === undefined) return; if (ev.target.open) { narracionAbierta.add(k); narracionCerrada.delete(k); } else { narracionAbierta.delete(k); narracionCerrada.add(k); } }, true);
function historia() {
  const v = estado?.vista;
  if (!v) return poner('jug-historia', `${invitacionTaberna()}<p class="jug-espera">${estado ? 'El máster todavía no ha iniciado la partida.' : 'Entrando en la taberna…'}</p>`);
  poner('jug-historia', `
    ${invitacionTaberna()}
    <p class="jug-capitulo">${esc(v.capitulo)}${v.botin ? ` <span>🪙 ${v.botin.monedas}/${v.botin.meta} · 🧰 ${v.botin.cofres}/${v.botin.total}</span>` : ''}</p>
    <div class="tab-subtitle"><h2>${esc(v.titulo)}</h2></div><p class="jug-lugar">${esc(v.lugar)}</p>
    ${v.mapa ? `<div class="jug-mapa"><img src="${url(v.mapa)}" alt="Mapa">${v.huellas.map((q) => marca(q, 'jug-huella')).join('')}${v.aqui ? marca(v.aqui, 'jug-aqui') : ''}${letrasMapa(v.letras ?? [])}</div>` : ''}
    ${v.personajes?.length ? `<ul class="jug-bestias jug-personajes">${v.personajes.map(personajeJug).join('')}</ul>` : ''}
    ${roboJug(v.robo)}
    ${v.bestias.length ? `<ul class="jug-bestias">${v.bestias.map(bestia).join('')}</ul>` : ''}
    ${v.narracion ? `<details class="jug-leer"${narracionAbierta.has(v.narracion.slice(0, 60)) ? ' open' : ''} data-leer="${esc(v.narracion.slice(0, 60))}"><summary><i class="fa-solid fa-scroll"></i> Lo que ocurre <i class="jug-flecha fa-solid fa-chevron-down" aria-hidden="true"></i></summary><p class="jug-narracion">${esc(v.narracion)}</p></details>` : ''}
    ${botonEnigma(v.enigma)}
    ${decisionJug(v.pregunta, v.opciones)}
    ${v.fin ? '<p class="jug-enigma">🏁 Fin del capítulo</p>' : ''}`);
}

// ---------- Maldiciones (las pone el máster) ----------
const sellos = (h) => Object.entries(MALDICION).map(([tipo, m]) => { const n = sumaMaldicion(h, tipo); return n ? `<span class="jug-sello jug-sello-${tipo}">${m.icono} ${esc(m.texto(n))}</span>` : ''; }).join('');
// Cada maldición nueva del propio héroe se anuncia una vez (también tras recargar: se recuerdan las ya vistas)
const VISTAS = 'taberna:sala:maldiciones-vistas';
let conocidas = null;
function revisarMaldiciones() {
  const h = mio();
  if (!h) return;
  const ahora = h.maldiciones ?? [];
  const enSesion = conocidas !== null; // lo levantado mientras no se miraba no se anuncia
  if (!conocidas) { try { conocidas = new Set(JSON.parse(guardado.leer(VISTAS) ?? '[]')); } catch { conocidas = new Set(); } }
  const nuevas = ahora.filter((x) => !conocidas.has(x.id));
  const levantadas = [...conocidas].filter((id) => !ahora.some((x) => x.id === id));
  if (nuevas.length) {
    $('jug-maldicion-lista').innerHTML = nuevas.map((x) => `<li class="jug-sello-${esc(x.tipo)}"><span>${MALDICION[x.tipo]?.icono ?? '☠'}</span><div><b>${esc(MALDICION[x.tipo]?.texto(x.puntos) ?? '')}</b><small>${esc(HASTA[x.hasta] ?? '')}${x.motivo ? ` · ${esc(x.motivo)}` : ''}</small></div></li>`).join('');
    $('jug-maldicion-vida').textContent = `Tu vida máxima ahora es ${h.max}.`;
    $('jug-maldicion-vida').hidden = !nuevas.some((x) => x.tipo === 'vida');
    document.querySelectorAll('dialog[open]:not(#jug-maldicion)').forEach((d) => d.close());
    if (!$('jug-maldicion').open) $('jug-maldicion').showModal();
  } else if (levantadas.length && enSesion) avisar('✨ Se levantó una maldición');
  conocidas = new Set(ahora.map((x) => x.id));
  guardado.escribir(VISTAS, JSON.stringify([...conocidas]));
}

function grupo() {
  const hs = estado?.heroes ?? [];
  poner('jug-grupo', `<div class="tab-subtitle"><h2><i class="fa-solid fa-user-group"></i> ${esc(estado?.nombreGrupo ?? 'El grupo')}</h2></div>${hs.length ? `<ul class="jug-bestias">${hs.map((h) => `<li${h.vida === 0 ? ' class="jug-caida"' : ''}><img src="${url(h.imagen)}" alt="">
    <div><b>${esc(h.nombre)}${h.mio ? ' (tú)' : ''}</b><small><i class="jug-punto${h.conectado ? ' jug-si' : ''}"></i> ${esc(h.jugador)} · ${esc(h.claseNombre)} nivel ${h.nivel}<br>${esc(h.poderNombre)} · ${esc(h.donNombre)}</small>${barra(h.vida, h.max)}${chipsHtml(h, chipsPociones(h) + (Object.keys(h.dados ?? {}).length ? `<span class="eq-chip eq-dado" title="${esc(Object.entries(h.dados).map(([k, n]) => `${n}× ${k.replace('-', ' ')}`).join(' · '))}">🎲 ${Object.values(h.dados).reduce((t, n) => t + n, 0)} dados</span>` : ''))}${listaHtml(h) ? `<details class="eq-detalle"><summary>Ver equipo pieza a pieza</summary>${listaHtml(h)}</details>` : ''}${h.maldiciones?.length ? `<span class="jug-sellos" title="${esc(h.maldiciones.map(describirMaldicion).join(' · '))}">${sellos(h)}</span>` : ''}</div></li>`).join('')}</ul>` : '<p class="jug-espera">Aún no se ha unido nadie.</p>'}
    ${estado ? `<button type="button" class="jug-salir" data-salir${conectada ? '' : ' disabled'}>${pidiendoSalir ? '¿Seguro? Se libera tu héroe. Toca otra vez' : '<i class="fa-solid fa-right-from-bracket"></i> Salir de la partida'}</button>` : ''}`);
}

function pintar() {
  const h = mio();
  const b = $('jug-estado');
  b.innerHTML = `<i class="jug-punto${conectada ? ' jug-si' : ''}"></i> ${fuera ? 'Fuera del grupo' : !conectada ? 'Reconectando…' : h ? `${esc(h.nombre.split(' ')[0])} <span>♥ ${h.vida}/${h.max}${h.maldiciones?.length ? ' ☠' : ''}</span>` : 'En vivo · elige héroe'}`;
  taberna();
  gente();
  historia();
  grupo();
}

// ---------- Enigmas y regreso a la historia ----------
let enigmas = null;
// Los enigmas no tienen pestaña en la barra: se entra desde la historia
const mostrarTab = (tab) => {
  document.querySelectorAll('.tab-content').forEach((t) => t.classList.toggle('active', t.id === `tab-${tab}`));
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
};
const volverAHistoria = () => { irA('historia'); document.querySelector('.tabs').scrollIntoView({ block: 'start', behavior: 'instant' }); };

// ---------- Puente con la pestaña Héroes (personajes/app/partida.js) ----------
const instancias = new Set();
const sincronizar = () => instancias.forEach((x) => { if (x.contenedor.isConnected) x.sincronizar(); else instancias.delete(x); });
const resolver = (v) => { if (!espera) return; const e = espera; espera = null; clearTimeout(e.tiempo); e.ok(v); };
const pedirNombre = () => new Promise((ok) => {
  const d = $('jug-dialogo');
  $('jug-nombre').value = guardado.leer('taberna:sala:jugador') ?? '';
  d.returnValue = 'no';
  d.addEventListener('close', () => {
    const n = $('jug-nombre').value.trim();
    if (d.returnValue !== 'si') return ok(null);
    if (n) guardado.escribir('taberna:sala:jugador', n);
    ok(n || 'Jugador');
  }, { once: true });
  d.showModal();
});
const enviar = (m) => { const ok = sala?.enviar(m); if (!ok) avisar('Sin conexión: espera a que vuelva «En vivo»'); return ok; };
conectarPartida({
  heroe: mio,
  ocupado: (clase, carta) => estado?.heroes.find((h) => !h.mio && h.clase === clase && h.personaje === carta)?.jugador ?? null,
  async elegir(datos) {
    const jugador = await pedirNombre();
    if (!jugador || !enviar({ t: 'elegir', jugador, ...datos })) return false;
    return new Promise((ok) => { espera = { datos, ok, tiempo: setTimeout(() => { avisar('La sala no respondió, inténtalo de nuevo'); resolver(false); }, 8000) }; });
  },
  dejar: () => enviar({ t: 'dejar' }),
  vida: (delta) => enviar({ t: 'vida', delta }),
  nivel: (nivel) => enviar({ t: 'nivel', nivel }),
  registrar: (instancia) => instancias.add(instancia),
});

async function iniciar() {
  await cargarPartes();
  for (const init of [initAmbiente, initNavegacion, initTienda, initHeroes, initLightsOut, initCipher, initHitori, initPolvora, initTablas]) {
    try { init()?.catch?.((e) => console.error(e)); } catch (e) { console.error(e); }
  }
  enigmas = crearEnigmas({ mostrarTab, volver: volverAHistoria, avisar, alCambiar: () => pintar() });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-abrir-enigma]') && estado?.vista?.enigma) enigmas.abrir(estado.vista.enigma);
    if (e.target.closest('#jug-volver')) volverAHistoria();
    const lugar = e.target.closest('[data-jug-lugar]');
    if (lugar) { lugarJug = lugar.dataset.jugLugar || null; gente(); $('tab-shop').scrollIntoView({ block: 'start' }); }
    if (e.target.closest('[data-ir-taberna]')) { irA('shop'); document.querySelector('.tabs').scrollIntoView({ block: 'start' }); }
  });
  pintar();
  let primera = true;
  sala = conectarSala({
    grupo: () => GRUPO,
    nombre: () => guardado.leer('taberna:sala:jugador') ?? undefined,
    alEstado: (m) => {
      estado = m;
      const h = mio();
      if (espera && h && ['clase', 'personaje', 'poder', 'don'].every((k) => h[k] === espera.datos[k])) resolver(true);
      pintar();
      sincronizar();
      revisarMaldiciones();
      enigmas.revisar(m.vista?.enigma);
      if (primera) { primera = false; if (!h) irA('heroes'); }
    },
    alConexion: (v) => { conectada = v; pintar(); },
    alError: (m) => {
      resolver(false);
      if (!['expulsado', 'grupo', 'cerrado', 'salio'].includes(m.codigo)) return avisar(m.texto);
      // Fuera del grupo: se borra lo que se veía y se explica por qué
      fuera = m.texto; estado = null;
      pintar(); sincronizar();
      $('jug-fuera-texto').textContent = m.texto;
      $('jug-reintentar').textContent = m.codigo === 'salio' ? 'Volver a entrar' : 'Volver a intentar';
      document.querySelectorAll('dialog[open]').forEach((d) => d.close());
      $('jug-fuera').showModal();
    },
  });
  $('jug-fuera').addEventListener('cancel', (e) => e.preventDefault());
  $('jug-reintentar').addEventListener('click', () => location.reload());
  // Salir pide un segundo toque; tocar cualquier otra cosa lo cancela
  document.addEventListener('click', (e) => {
    const salir = e.target.closest('[data-salir]');
    if (!salir) { if (pidiendoSalir) { pidiendoSalir = false; pintar(); } return; }
    if (pidiendoSalir) enviar({ t: 'salir' });
    pidiendoSalir = !pidiendoSalir;
    pintar();
  });
  // La píldora de abajo lleva a tu héroe
  $('jug-estado').addEventListener('click', () => {
    irA('heroes');
    const h = mio();
    if (h && location.hash !== `#${h.clase}`) location.hash = h.clase;
  });
}
iniciar();
