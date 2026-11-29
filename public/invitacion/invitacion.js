// Carta de invitación (public/index.html): saludo, héroes, bestias, tráiler de la campaña 1 y cierre con el grupo de WhatsApp.
// Reutiliza el código de la app (cartas de Héroes, carta de bestia, narraciones) sin duplicarlo.
// Solo lee invitacion/teaser.json, clases.json/<clase>.json y enemigos.json: nunca campanas.json ni guiones/ (la campaña no se destripa).
import { esc } from '../personajes/app/util.js';
import { cargarClase, RAIZ } from '../personajes/app/datos.js';
import { carasDeCarta } from '../personajes/app/cartas.js';
import { atenderNarracion } from '../personajes/app/narracion.js?v=2';
import { cartaEnemigo, cargarEnemigos } from '../enemigos/carta.js';

const BASE = new URL('./', import.meta.url);
const ruta = (r) => new URL(r, BASE).href;
const $ = (id) => document.getElementById(id);

// Píldora «Escuchar» (mismo botón que las cartas; varias rutas con «|» se leen seguidas)
const ESCUCHAR = (rutas) => `<button type="button" class="btn-narracion" data-narracion="${esc(rutas.map(ruta).join('|'))}" aria-label="Escuchar la narración"><span class="nar-icono"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1l13 7-13 7z"/></svg><span class="nar-ondas" aria-hidden="true"><i></i><i></i><i></i><i></i></span></span><span class="nar-play">Escuchar</span><span class="nar-pausa">Pausar</span></button>`;

const volteable = (frente, dorso, nombre) => `<div class="carta-sel volteo gira" role="button" tabindex="0" aria-label="Voltear la carta de ${esc(nombre)}">
  <div class="volteo-in"><div class="cara">${frente}</div><div class="cara dorso">${dorso}</div></div></div>`;

// Escala de las cartas (306×572) para que quepan en la pantalla
function escalar() {
  const e = Math.min(1, (innerWidth - 48) / 306, (innerHeight - 140) / 572);
  document.documentElement.style.setProperty('--escala-sel', Math.max(e, 0.5).toFixed(3));
}

function saludo({ saludo: s }) {
  $('inv-saludo').innerHTML = `<p class="inv-texto inv-capitular">${esc(s.texto)}</p><div class="inv-escuchar">${ESCUCHAR([s.audio])}</div>`;
}

// Un héroe por cada carta de personaje (hombre y mujer de cada clase), con su dorso
async function heroes() {
  const destino = $('inv-heroes');
  const clases = await (await fetch(new URL('clases.json', RAIZ), { cache: 'no-cache' })).json();
  const datos = await Promise.all(clases.map(({ id }) => cargarClase(id).catch(() => null)));
  destino.innerHTML = datos.filter(Boolean).flatMap((d) => d.cartas.filter((c) => c.tipo === 'personaje').map((c) => {
    const [frente, dorso] = carasDeCarta(c, d.etiquetas);
    return `<figure class="inv-ficha">${volteable(frente, dorso, c.nombre)}<figcaption>${esc(d.titulo)}</figcaption></figure>`;
  })).join('');
}

async function bestias({ bestias: ids }) {
  const { niveles, enemigos } = await cargarEnemigos();
  $('inv-bestias').innerHTML = ids.map((id) => enemigos.find((e) => e.id === id)).filter(Boolean).map((e) => {
    const n = niveles.find((x) => x.nivel === e.nivel);
    return `<figure class="inv-ficha">${cartaEnemigo(e, n)}<figcaption>${esc(e.tipo ?? '')}</figcaption></figure>`;
  }).join('');
}

// Tráiler: introducción, el mapa en niebla y la primera escena hasta su pregunta; elegir cualquier opción cierra el tráiler
function trailer({ campana: c }) {
  const e = c.escena;
  const raiz = $('inv-trailer');
  raiz.innerHTML = `
    <p class="inv-antetitulo">Campaña I</p>
    <h2 class="inv-cabecera inv-campana">${esc(c.nombre)}</h2>
    <article class="inv-pergamino"><p class="inv-texto inv-capitular">${esc(c.introduccion)}</p><div class="inv-escuchar">${ESCUCHAR([c.audio_introduccion])}</div></article>
    <figure class="inv-mapa"><img src="${esc(ruta(c.mapa))}" alt="La cala de Tormund, cubierta de nieve y niebla" loading="lazy"><figcaption>${esc(c.capitulo)}</figcaption></figure>
    <article class="inv-pergamino inv-escena">
      <h3 class="inv-escena-titulo">${esc(e.titulo)}</h3>
      <p class="inv-texto">${esc(e.narracion)}</p>
      <div class="inv-escuchar">${ESCUCHAR([e.audio])}</div>
      <div class="inv-decision">
        <p class="inv-pregunta">${esc(e.pregunta)}</p>
        <div class="inv-escuchar">${ESCUCHAR([e.audio_pregunta, ...e.opciones.map((o) => o.audio)])}</div>
        <div class="inv-opciones">${e.opciones.map((o, i) => `<button type="button" class="inv-opcion" data-inv-opcion="${i}"><b>${'ABCD'[i]}</b>${esc(o.opcion)}</button>`).join('')}</div>
      </div>
      <div class="inv-continuara" hidden><p class="inv-texto">${esc(c.eleccion.texto)}</p><div class="inv-escuchar">${ESCUCHAR([c.eleccion.audio])}</div><p class="inv-firma">Continuará en la mesa…</p></div>
    </article>`;
  raiz.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-inv-opcion]');
    if (!b) return;
    raiz.querySelectorAll('.inv-opcion').forEach((x) => { x.disabled = true; x.classList.toggle('inv-elegida', x === b); });
    const fin = raiz.querySelector('.inv-continuara');
    fin.hidden = false;
    fin.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// Cierre: solo el botón al grupo de WhatsApp
function cierre({ cierre: c }) {
  $('inv-cierre').innerHTML = `<a class="inv-boton" href="${esc(c.whatsapp || '#')}" target="_blank" rel="noopener">Unirme al grupo de WhatsApp</a>`;
}

// Carruseles: flechas a los lados y contador «3 / 16» con la carta centrada
function carrusel(hoja) {
  const caja = hoja.closest('.inv-deslizador');
  const cuenta = caja.nextElementSibling;
  const fichas = [...hoja.children];
  const actual = () => {
    const centro = hoja.scrollLeft + hoja.clientWidth / 2;
    let mejor = 0, dist = Infinity;
    fichas.forEach((f, i) => { const d = Math.abs(f.offsetLeft + f.offsetWidth / 2 - centro); if (d < dist) { dist = d; mejor = i; } });
    return mejor;
  };
  const pintar = () => {
    const i = actual();
    cuenta.textContent = `${i + 1} / ${fichas.length}`;
    caja.querySelector('.inv-anterior').disabled = i === 0;
    caja.querySelector('.inv-siguiente').disabled = i === fichas.length - 1;
  };
  caja.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-inv-mover]');
    if (!b) return;
    const f = fichas[Math.min(fichas.length - 1, Math.max(0, actual() + Number(b.dataset.invMover)))];
    hoja.scrollTo({ left: f.offsetLeft + f.offsetWidth / 2 - hoja.clientWidth / 2, behavior: 'smooth' });
  });
  hoja.addEventListener('scroll', pintar, { passive: true });
  pintar();
}

// Texto de la carta que no se lee bien: al tocarlo se abre entero en una ventana (el mismo visor de la pestaña Héroes, estilos de catalogo.css)
function abrirVisor(ev) {
  if (ev.target.closest('.visor')) return false;
  const clic = ev.target.closest('.inv-ficha .bloque, .inv-ficha .pergamino');
  const caja = clic?.closest('.cuerpo-p') ?? clic;
  if (!caja) return false;
  ev.stopPropagation();
  const visor = document.createElement('div');
  visor.className = 'visor';
  visor.innerHTML = `<div class="visor-caja ${caja.className}">${caja.innerHTML}</div><button class="btn-pri visor-cerrar" type="button">Cerrar</button>`;
  const cerrar = () => { visor.remove(); document.body.classList.remove('visor-abierto'); removeEventListener('keydown', tecla); };
  const tecla = (e) => { if (e.key === 'Escape') cerrar(); };
  visor.addEventListener('click', (e) => { if (e.target === visor || e.target.closest('.visor-cerrar')) cerrar(); });
  addEventListener('keydown', tecla);
  document.body.classList.add('visor-abierto');
  document.body.append(visor);
  return true;
}

async function iniciar() {
  escalar();
  addEventListener('resize', escalar);
  // Narraciones y volteo de cartas por delegación
  document.addEventListener('click', (ev) => {
    if (atenderNarracion(ev) || abrirVisor(ev)) return;
    const carta = ev.target.closest('.volteo.gira');
    if (carta) { const giro = Number(carta.dataset.giro ?? 0) + 1; carta.dataset.giro = giro; carta.style.setProperty('--giro', giro); }
  });
  document.addEventListener('keydown', (ev) => {
    const carta = ev.target.closest?.('.volteo.gira');
    if (carta && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); carta.click(); }
  });
  const datos = await (await fetch(new URL('teaser.json', BASE), { cache: 'no-cache' })).json();
  saludo(datos);
  trailer(datos);
  cierre(datos);
  const fallo = (id) => (e) => { console.error(e); $(id).innerHTML = '<p class="inv-guia">No se pudieron cargar las cartas.</p>'; };
  await Promise.all([heroes().catch(fallo('inv-heroes')), bestias(datos).catch(fallo('inv-bestias'))]);
  document.querySelectorAll('.inv-carrusel').forEach(carrusel);
}

iniciar();
