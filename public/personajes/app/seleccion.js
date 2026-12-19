// Asistente de selección: un paso por pantalla; al final, las cartas de las opciones elegidas.
// La elección se recuerda en este dispositivo (localStorage); si no está disponible, simplemente no se guarda.
import { esc } from './util.js';
import { carasDeCarta, esperarImagenes, bloqueRoles, cartaCompanero } from './cartas.js';
import { activarContador, ajustarEscala } from './carrusel.js?v=9';
import { reproducirEfecto, temaDe, ponerAmbiente } from './efectos.js';
import { partida } from './partida.js';
import { MALDICION, HASTA } from './maldiciones.js';
import { ACCESORIOS, tieneAccesorio, POCIONES, nPociones } from './accesorios.js';

// Portada de una opción con niveles (Forma Salvaje, Sanación): retrato + nombre + descripción. Es la primera cara del volteo.
const portada = (o, cartas = []) => `<article class="carta-p portada"><i class="esquina a"></i><i class="esquina b"></i><i class="esquina c"></i><i class="esquina d"></i>
  <div class="placa"><h3>${esc(o.etiqueta)}</h3></div>
  <div class="icono-portada"><img src="${o.portada}" alt=""></div>
  <div class="divisor"><i>◆</i></div>
  <p class="detalle-portada">${esc(o.detalle ?? '')}</p>
  ${bloqueRoles(cartas)}
</article>`;

// Caras de una opción: las cartas reales. Personaje: frente y dorso. Habilidades de dos niveles: portada + nivel 1 + nivel 2.
function carasDeOpcion(o, porId, etiquetas) {
  const cartas = o.cartas.map((id) => porId.get(id)).filter(Boolean);
  const caras = cartas.flatMap((c) => carasDeCarta(c, etiquetas));
  if (o.portada && caras.length > 1) caras.unshift(portada(o, cartas));
  return caras;
}

const tarjetaOpcion = (o, k, caras, boton = true, extra = '') => {
  const gira = caras.length > 1;
  return `
    <div class="opcion-caja">
      <div class="carta-sel volteo${gira ? ' gira' : ''}"${gira ? ' role="button" tabindex="0" aria-label="Voltear la carta"' : ''}>
        <div class="volteo-in">
          <div class="cara">${caras[0]}</div>
          ${gira ? `<div class="cara dorso">${caras[1]}</div>` : ''}
        </div>
      </div>
      ${gira ? `<p class="pista-voltear">↻ Toca la carta para voltearla · <b>1</b>/${caras.length}</p>` : ''}
      ${extra}
      ${boton ? `<button type="button" class="btn-pri" data-elegir="${k}" aria-label="Elegir ${esc(o.etiqueta)}">Elegir</button>` : ''}
    </div>`;
};

// Cada toque gira 180°; la cara oculta se rellena con la siguiente antes de girar (sirve para 2, 3 o más caras)
function voltear(v, caras) {
  const giro = Number(v.dataset.giro ?? 0);
  const idx = (Number(v.dataset.idx ?? 0) + 1) % caras.length;
  v.querySelector(giro % 2 === 0 ? '.dorso' : '.cara:not(.dorso)').innerHTML = caras[idx];
  v.dataset.giro = giro + 1;
  v.dataset.idx = idx;
  v.style.setProperty('--giro', giro + 1);
  const n = v.closest('.opcion-caja').querySelector('.pista-voltear b');
  if (n) n.textContent = idx + 1;
  return idx;
}

const indiceCaja = (el) => [...el.closest('.opciones').children].indexOf(el.closest('.opcion-caja'));

export function iniciarSeleccion(contenedor, datos) {
  const pasos = datos.seleccion;
  const porId = new Map(datos.cartas.map((c) => [c.id, c]));
  const indices = []; // opción elegida en cada paso
  const clave = `taberna:${datos.id}:seleccion`;
  const enVivo = partida(); // página de los jugadores: la elección y la vida las guarda la sala
  let mostrando = null;     // en vivo: firma del héroe cuyo resultado se ve (null = eligiendo)
  let uniendo = false;
  let refrescar = () => {};
  const firma = (h) => `${h.personaje}:${h.poder}:${h.don}`;
  const miHeroe = () => { const h = enVivo?.heroe(); return h?.clase === datos.id ? h : null; };
  const indicesDe = (h) => [pasos[0].opciones.findIndex((o) => o.cartas[0] === h.personaje), h.poder, h.don];
  const guardar = () => { if (enVivo) return; try { localStorage.setItem(clave, JSON.stringify(indices)); } catch {} };
  const olvidar = () => { try { localStorage.removeItem(clave); } catch {} };
  const recordada = () => {
    if (enVivo) { const h = miHeroe(); return h ? indicesDe(h) : null; }
    try {
      const g = JSON.parse(localStorage.getItem(clave));
      if (Array.isArray(g) && g.length === pasos.length && g.every((k, i) => pasos[i].opciones[k])) return g;
    } catch {}
    return null;
  };
  // Vida: 0 hasta el máximo (10; o el `vida_nivel_2` / `vida` del poder elegido, p. ej. 20 → 30 el tanque guerrero), se recuerda por clase en este dispositivo
  const claveVida = `taberna:${datos.id}:vida`;
  let VIDA_MAX = 10, VIDA_INI = 10;   // máximo (con `vida_nivel_2` si el poder lo tiene) y vida inicial
  const leerVida = () => { try { const v = Number(localStorage.getItem(claveVida)); if (localStorage.getItem(claveVida) !== null && Number.isInteger(v) && v >= 0 && v <= VIDA_MAX) return v; } catch {} return VIDA_INI; };
  const guardarVida = (v) => { try { localStorage.setItem(claveVida, String(v)); } catch {} };
  const olvidarVida = () => { try { localStorage.removeItem(claveVida); } catch {} };
  const elegidas = () => indices.map((k, i) => pasos[i].opciones[k]);
  const companero = (o, nivel = 1) => (o.companero ? cartaCompanero(porId.get(o.companero), datos.etiquetas, nivel) : '');   // cartita del compañero bajo la carta del poder
  // Al voltear el poder, el compañero muestra el mismo nivel que la cara visible (la portada cuenta como nivel 1)
  const nivelCompanero = (v, o, html) => {
    const c = o.companero && v.closest('.opcion-caja').querySelector('.carta-companero');
    if (c) c.outerHTML = companero(o, Number(/data-nivel="(\d)"/.exec(html)?.[1] ?? 1));
  };

  function paso(i) {
    ponerAmbiente('seleccion');
    mostrando = null;
    contenedor.closest('.heroes')?.classList.remove('con-resultado');
    const p = pasos[i];
    const caras = p.opciones.map((o) => carasDeOpcion(o, porId, datos.etiquetas));
    contenedor.innerHTML = `
      <div class="paso">
        <p class="progreso">Paso ${i + 1} de ${pasos.length}</p>
        <h3>${esc(p.titulo)}</h3>
        <p class="ayuda">Desliza para ver las opciones y elige</p>
        <div class="contador"></div>
        <div class="opciones">${p.opciones.map((o, k) => tarjetaOpcion(o, k, caras[k], true, companero(o))).join('')}</div>
        ${i ? '<button type="button" class="btn-sec" data-atras>← Atrás</button>' : ''}
      </div>`;
    const opciones = contenedor.querySelector('.opciones');
    if (contenedor.closest('.heroes')?.classList.contains('con-clase')) contenedor.querySelector('.paso').scrollIntoView({ block: 'start', behavior: 'instant' });
    const elegir = async (k) => {
      if (uniendo) return;
      if (p.opciones[k].efecto) await reproducirEfecto(p.opciones[k].efecto);
      indices.length = i;
      indices[i] = k;
      if (i + 1 < pasos.length) return paso(i + 1);
      if (enVivo) {
        uniendo = true;
        const [quien, poder, don] = indices;
        const dentro = await enVivo.elegir({ clase: datos.id, personaje: pasos[0].opciones[quien].cartas[0], poder, don });
        uniendo = false;
        if (!dentro) { indices.length = 0; return paso(0); }
        if (mostrando) return;
      }
      guardar();
      resultado();
    };
    opciones.addEventListener('click', (e) => {
      const elige = e.target.closest('[data-elegir]');
      if (elige) return elegir(Number(elige.dataset.elegir));
      const v = e.target.closest('.volteo.gira');
      if (v) { const k = indiceCaja(v); nivelCompanero(v, p.opciones[k], caras[k][voltear(v, caras[k])]); }
    });
    opciones.addEventListener('keydown', (e) => {
      const v = e.target.closest('.volteo.gira');
      if (v && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const k = indiceCaja(v); nivelCompanero(v, p.opciones[k], caras[k][voltear(v, caras[k])]); }
    });
    activarContador(contenedor.querySelector('.contador'), opciones);
    ajustarEscala(true);
    if (i === 0) marcarOcupados();
    contenedor.querySelector('[data-atras]')?.addEventListener('click', () => paso(i - 1));
  }

  // En vivo: nadie puede llevar exactamente el mismo personaje que otro
  function marcarOcupados() {
    if (!enVivo || indices.length) return;
    contenedor.querySelectorAll('.opciones [data-elegir]').forEach((b) => {
      const quien = enVivo.ocupado(datos.id, pasos[0].opciones[Number(b.dataset.elegir)]?.cartas[0]);
      b.disabled = Boolean(quien);
      b.textContent = quien ? `Lo lleva ${quien}` : 'Elegir';
      b.closest('.opcion-caja').classList.toggle('opcion-ocupada', Boolean(quien));
    });
  }

  async function resultado(desplazar = true) {
    const sel = elegidas();
    const poderVida = sel.find((o) => o.vida);
    VIDA_INI = poderVida?.vida ?? 10;
    VIDA_MAX = poderVida?.vida_nivel_2 ?? VIDA_INI;
    contenedor.closest('.heroes')?.classList.add('con-resultado');
    ponerAmbiente(temaDe(sel.map((o) => o.efecto)));
    // Tres tarjetas volteables: personaje (frente/dorso), poder (nivel 1/nivel 2) y don
    const caras = sel.map((o) => o.cartas.map((id) => porId.get(id)).filter(Boolean).flatMap((c) => carasDeCarta(c, datos.etiquetas)));
    contenedor.innerHTML = `
      <div class="resumen">
        <div class="vida" role="group" aria-label="Vida">
          <button type="button" class="vida-btn" data-vida="-1" aria-label="Bajar vida">−</button>
          <span class="vida-valor" aria-live="polite"><svg viewBox="0 0 32 29" class="vida-corazon" aria-hidden="true"><path d="M16 28C6 20 1 15 1 9a7.5 7.5 0 0 1 15-2 7.5 7.5 0 0 1 15 2c0 6-5 11-15 19z"/></svg><b></b></span>
          <button type="button" class="vida-btn" data-vida="1" aria-label="Subir vida">+</button>
        </div>
        <button type="button" class="btn-sec" data-reiniciar>Elegir de nuevo</button>
      </div>
      <div class="heroe-maldiciones" hidden></div>
      <div class="heroe-accesorios" hidden></div>
      <div class="contador"></div>
      <div class="opciones">${sel.map((o, k) => tarjetaOpcion(o, k, caras[k], false, companero(o))).join('')}</div>`;
    const h0 = miHeroe();
    if (enVivo) mostrando = h0 ? firma(h0) : null;
    let vida = h0 ? h0.vida : Math.min(leerVida(), VIDA_INI);   // las cartas arrancan en nivel 1
    let tope = h0 ? h0.max : VIDA_INI;                          // máximo según la cara del poder (nivel 1 o 2)
    const vidaEl = contenedor.querySelector('.vida');
    const pintarVida = () => {
      vidaEl.querySelector('b').textContent = vida;
      vidaEl.classList.toggle('baja', vida <= 3);
      vidaEl.querySelector('[data-vida="-1"]').disabled = vida <= 0;
      vidaEl.querySelector('[data-vida="1"]').disabled = vida >= tope;
    };
    vidaEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-vida]');
      if (!b) return;
      if (enVivo) return enVivo.vida(Number(b.dataset.vida));
      vida = Math.min(tope, Math.max(0, vida + Number(b.dataset.vida)));
      guardarVida(vida);
      pintarVida();
    });
    pintarVida();
    contenedor.querySelector('[data-reiniciar]').addEventListener('click', (e) => { if (enVivo) { enVivo.dejar(); indices.length = 0; return paso(0); } indices.length = 0; olvidar(); olvidarVida(); e.target.dispatchEvent(new CustomEvent('heroes:reiniciar', { bubbles: true })); });
    const girar = (v) => {                        // al girar el poder con vida: nivel 2 → +10 de vida (hasta el máximo del nivel 2); vuelta a nivel 1 → -10
      const k = indiceCaja(v), idx = voltear(v, caras[k]);
      nivelCompanero(v, sel[k], caras[k][idx]);
      if (enVivo) { if (k === 1) enVivo.nivel(idx + 1); return; }   // girar el poder sube o baja de nivel en la sala
      if (!sel[k].vida || !sel[k].vida_nivel_2) return;
      if (idx === 1) { tope = VIDA_MAX; vida = Math.min(tope, vida + 10); }
      else { tope = VIDA_INI; vida = Math.min(tope, vida); }
      guardarVida(vida); pintarVida();
    };
    const opciones = contenedor.querySelector('.opciones');
    opciones.addEventListener('click', (e) => {
      const v = e.target.closest('.volteo.gira');
      if (v) girar(v);
    });
    opciones.addEventListener('keydown', (e) => {
      const v = e.target.closest('.volteo.gira');
      if (v && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); girar(v); }
    });
    activarContador(contenedor.querySelector('.contador'), opciones);
    ajustarEscala(true);
    // En vivo: si el héroe ya está en nivel 2, la carta del poder aparece girada; la vida llega de la sala
    const cartaPoder = opciones.children[1]?.querySelector('.volteo.gira');
    if (h0?.nivel === 2 && cartaPoder) nivelCompanero(cartaPoder, sel[1], caras[1][voltear(cartaPoder, caras[1])]);
    // Maldiciones que el máster le puso en la mesa en vivo (en la mesa del máster no hay ninguna)
    const malEl = contenedor.querySelector('.heroe-maldiciones');
    const pintarMaldiciones = (lista = []) => {
      malEl.hidden = !lista.length;
      malEl.innerHTML = lista.length ? `<h4>☠ Maldiciones</h4><ul>${lista.map((x) => `<li class="heroe-maldicion-${esc(x.tipo)}"><span>${MALDICION[x.tipo]?.icono ?? '☠'}</span><div><b>${esc(MALDICION[x.tipo]?.texto(x.puntos) ?? '')}</b><small>${esc(HASTA[x.hasta] ?? '')}${x.motivo ? ` · ${esc(x.motivo)}` : ''}</small></div></li>`).join('')}</ul>` : '';
    };
    pintarMaldiciones(h0?.maldiciones);
    // Joyas que el máster anotó en este héroe: el collar enciende las bolitas verdes de cura en área de las cartas
    const accEl = contenedor.querySelector('.heroe-accesorios');
    const pintarAccesorios = (h) => {
      const lista = (h?.accesorios ?? []).filter((k) => ACCESORIOS[k]);
      contenedor.classList.toggle('con-collar', tieneAccesorio(h, 'collar-sanador'));
      const pots = Object.entries(POCIONES).filter(([k]) => nPociones(h, k));
      const filas = [...lista.map((k) => `<li><span>${ACCESORIOS[k].icono}</span><div><b>${esc(ACCESORIOS[k].nombre)}</b><small>${esc(ACCESORIOS[k].texto)}</small></div></li>`),
        ...pots.map(([k, p]) => `<li><span>${p.icono}</span><div><b>${esc(p.nombre)}${nPociones(h, k) > 1 ? ` ×${nPociones(h, k)}` : ''}</b><small>${esc(p.texto(nPociones(h, k)))}</small></div></li>`)];
      accEl.hidden = !filas.length;
      accEl.innerHTML = filas.length ? `<h4>💎 Joyas y pociones</h4><ul>${filas.join('')}</ul>` : '';
    };
    pintarAccesorios(h0);
    refrescar = (h) => { vida = h.vida; tope = h.max; pintarVida(); pintarMaldiciones(h.maldiciones); pintarAccesorios(h); };
    await esperarImagenes(opciones);
    if (desplazar) contenedor.querySelector('.contador')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); // las pestañas y el título quedan arriba; el foco es la carta
  }

  enVivo?.registrar({
    contenedor,
    sincronizar() {
      if (uniendo) return;
      const h = miHeroe();
      if (!h) { if (mostrando) { indices.length = 0; paso(0); } else marcarOcupados(); return; }
      if (mostrando === firma(h)) return refrescar(h);
      indices.length = 0;
      indices.push(...indicesDe(h));
      resultado(false);
    },
  });

  const previa = recordada();
  if (previa) { indices.push(...previa); resultado(false); } else paso(0);
}
