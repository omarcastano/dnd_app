// Pestaña «Mapas»: libro de campañas (mapas/campanas.json) y catálogo de mapas de batalla (mapas/mapas.json).
// Libro: portada de campañas → prólogo, 4 capítulos (uno por mapa: ficha, llegada, pasos en orden, cierre) y epílogo.
// Imágenes en mapas/imagenes/<id>.webp; audios en mapas/narraciones/ (rutas en los campos `audio*` del JSON).
import { MEDALLON } from '../../../personajes/app/cartas.js';
import { atenderNarracion } from '../../../personajes/app/narracion.js?v=2';
import { abrirEnigmaDeHistoria, cerrarEnigmaDeHistoria, nombreEnigma, existeEnigma } from '../puzzles/api.js?v=7';
import { montarFicha, golpesVista, habilidadesVista, JUGADORES, CLAVE_JUGADORES } from '../../../personajes/app/combate.js?v=22';
import { RAIZ_ENEMIGOS, cartaEnemigo, subtituloEnemigo } from '../../../enemigos/carta.js?v=16';
import { cartaPnj, subtituloPnj, RAIZ_PNJ as RAIZ_CARTA_PNJ } from '../../../pnj/carta.js?v=11';
import { fichaPnj, atenderRobo, roboHtml, lecturaRobo, montarPelea, olvidarPelea, opcionRobar, vistaRobo, vistaPelea, TEXTOS_ROBO } from '../../../personajes/app/robo-pnj.js?v=14';
import { montarTaberna, olvidarVisita, registrarPelea, lugaresTaberna } from '../../../personajes/app/taberna-pnj.js?v=34';
import { hayMaster, capituloEnMesa, ponerEnMesa, publicarVista, suscribirSala, grupoActivo, PRINCIPAL } from '../nucleo/sala-master.js?v=6';

// Modo historia: intentos del equipo por enigma y aspecto (tema) del tablero según lo que representa
const INTENTOS = {};
const TEMAS = { cipher: 'libro', lightsout: 'runas', hitori: 'cristal', polvora: 'polvora' };
// Botón «Abrir enigma», o un aviso si ese enigma aún no está construido (solo existen los que usa una campaña ya escrita)
const botonEnigma = (id, datos) => (existeEnigma(id)
  ? `<button type="button" class="boton-enigma" data-enigma="${esc(id)}" ${datos}><i class="fa-solid fa-hat-wizard"></i> Abrir enigma</button>`
  : '<span class="boton-enigma pendiente" title="Este enigma aún no está construido"><i class="fa-solid fa-hammer"></i> Enigma por construir</span>');

const RAIZ = new URL('../../../mapas/', import.meta.url);
const V = '?v=142';
const ROMANOS = ['I', 'II', 'III', 'IV', 'V'];
const MONEDAS_EVENTOS = [5, 10, 15, 30];
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const img = (id) => new URL(`imagenes/${id}.webp${V}`, RAIZ).href;
const audio = (ruta) => (ruta ? MEDALLON(new URL(ruta + V, RAIZ).href) : '');
const leer = (archivo) => fetch(new URL(archivo + V, RAIZ)).then((r) => r.json());

const LETRAS = 'ABCDEFGHIJKLMN';
// En el prólogo, el final de cada capítulo y el epílogo: quién está en la taberna y cómo robarles, sin salir del libro
const HUECO_TABERNA = '<div data-taberna-pnj></div>';
const enEl = (o) => o && Number.isFinite(o.x) && Number.isFinite(o.y);
const pos = (o) => `left:${o.x}%;top:${o.y}%`;
// Una escena puede pasar en otro mapa (`mapa` propio: los portales del capítulo final); si no, es el del capítulo
const mapaEsc = (e, s) => s?.mapa ?? e.mapa;
const corto = (t, n = 26) => { const s = String(t ?? ''); return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s; };
const tipoPaso = (p) => (p.jefe ? 'jefe' : p.combate ? 'combate' : p.enigma ? 'enigma' : 'evento');
const rolClase = (q) => `rol-${esc((q.rol ?? '').replace(/\s+/g, '-'))}`;
const PROPORCION = 1200 / 896; // ancho/alto de las imágenes de mapas; se corrige al cargar cada imagen

// Ruta del plano en SVG con flechas que marcan el sentido del recorrido. El viewBox sigue la proporción
// de la imagen para que las flechas no se deformen (preserveAspectRatio="none").
function rutaSvg(ruta, ar = PROPORCION) {
  const pts = (ruta ?? []).filter((q) => Array.isArray(q) && q.length >= 2).map(([x, y]) => [x, y / ar]);
  if (pts.length < 2) return '';
  const flechas = [];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]; const [x1, y1] = pts[i];
    const largo = Math.hypot(x1 - x0, y1 - y0);
    if (largo < 4) continue;
    const ux = (x1 - x0) / largo; const uy = (y1 - y0) / largo;
    const mx = (x0 + x1) / 2; const my = (y0 + y1) / 2;
    const r = (v) => v.toFixed(2);
    // Punta de flecha: triángulo centrado en el punto medio del tramo
    flechas.push(`<polygon points="${r(mx + ux * 1.6)},${r(my + uy * 1.6)} ${r(mx - ux * 1.2 - uy * 1.3)},${r(my - uy * 1.2 + ux * 1.3)} ${r(mx - ux * 1.2 + uy * 1.3)},${r(my - uy * 1.2 - ux * 1.3)}"/>`);
  }
  return `<svg class="plano-ruta" viewBox="0 0 100 ${(100 / ar).toFixed(2)}" preserveAspectRatio="none" aria-hidden="true">
    <polyline points="${pts.map(([x, y]) => `${x},${y.toFixed(2)}`).join(' ')}"/><g class="plano-flechas">${flechas.join('')}</g></svg>`;
}
// Redibuja la ruta con la proporción real de la imagen en cuanto se conoce
function ajustarRutas(zona, ruta) {
  zona.querySelectorAll('.plano-lienzo').forEach((l) => {
    const im = l.querySelector('img');
    const svg = l.querySelector('.plano-ruta');
    if (!im || !svg) return;
    const trazar = () => { if (im.naturalWidth) svg.outerHTML = rutaSvg(ruta, im.naturalWidth / im.naturalHeight); };
    if (im.complete) trazar(); else im.addEventListener('load', trazar, { once: true });
  });
}

// Acomoda las letras de destino según el tamaño real del mapa: ninguna debe tapar a otra ni a «Estáis aquí», y en lo
// posible tampoco los iconos y cofres. Cada letra se queda lo más cerca que pueda de su sitio (solo cambia `translate`) y,
// si tiene que apartarse, una línea la une con el punto del mapa al que se refiere.
const GIROS = Array.from({ length: 16 }, (_, i) => (i * Math.PI) / 8);
function separarLetras(lienzo) {
  const W = lienzo.clientWidth; const H = lienzo.clientHeight;
  if (!W || !H) return;
  const circulo = (el, peso) => ({ x: el.offsetLeft, y: el.offsetTop, r: el.offsetWidth / 2, peso });
  const fijos = [...[...lienzo.querySelectorAll(':scope > .aventura-aqui')].map((el) => circulo(el, 100)),
    ...[...lienzo.querySelectorAll(':scope > .plano-punto, :scope > .plano-cofre')].map((el) => circulo(el, 3))];
  const guias = []; const puestas = [];
  lienzo.querySelectorAll(':scope > .aventura-destino').forEach((el) => {
    // el sitio real es su `left`/`top` en % de la imagen
    const r = el.offsetWidth / 2; const base = { x: (parseFloat(el.style.left) / 100) * W, y: (parseFloat(el.style.top) / 100) * H };
    const dentro = (v, max) => Math.min(Math.max(v, r), max - r);
    let mejor = null;
    for (let d = 0; d <= r * 6; d += 4) {
      for (const a of d ? GIROS : [0]) {
        const x = dentro(base.x + d * Math.cos(a), W); const y = dentro(base.y + d * Math.sin(a), H);
        const coste = fijos.reduce((n, o) => n + o.peso * Math.max(0, 1 - Math.hypot(x - o.x, y - o.y) / ((r + o.r) * 0.95)), Math.hypot(x - base.x, y - base.y) / (r * 6));
        if (!mejor || coste < mejor.coste) mejor = { x, y, coste };
      }
    }
    el.style.translate = `${Math.round(mejor.x - el.offsetLeft)}px ${Math.round(mejor.y - el.offsetTop)}px`;
    fijos.push({ x: mejor.x, y: mejor.y, r, peso: 100 });
    const apartada = Math.hypot(mejor.x - base.x, mejor.y - base.y) > r;
    const enPorciento = (x, y) => ({ x: +((x / W) * 100).toFixed(2), y: +((y / H) * 100).toFixed(2) });
    puestas.push({ letra: el.textContent, ...enPorciento(mejor.x, mejor.y), sitio: { x: parseFloat(el.style.left), y: parseFloat(el.style.top) }, guia: apartada });
    if (apartada) guias.push(`<line x1="${base.x}" y1="${base.y}" x2="${Math.round(mejor.x)}" y2="${Math.round(mejor.y)}"/><circle cx="${base.x}" cy="${base.y}" r="3"/>`);
  });
  lienzo.querySelector(':scope > .aventura-guias')?.remove();
  if (guias.length) lienzo.insertAdjacentHTML('beforeend', `<svg class="aventura-guias" viewBox="0 0 ${W} ${H}" aria-hidden="true">${guias.join('')}</svg>`);
  // La mesa en vivo copia las letras tal como quedan aquí: se avisa solo cuando cambian
  const antes = JSON.stringify(lienzo.letrasPuestas ?? null);
  lienzo.letrasPuestas = puestas;
  if (JSON.stringify(puestas) !== antes) lienzo.dispatchEvent(new CustomEvent('letras-puestas', { bubbles: true }));
}
// Un mismo observador para el mapa pequeño y el plano ampliado; suelta los mapas que ya no están en la página
const observadorLetras = new ResizeObserver((cambios) => cambios.forEach((c) => (c.target.isConnected ? separarLetras(c.target) : observadorLetras.unobserve(c.target))));
function vigilarLetras(zona) {
  zona.querySelectorAll('.plano-lienzo').forEach((l) => { observadorLetras.observe(l); separarLetras(l); });
}

// Una marca del plano; `ref` enlaza la marca con su ficha del panel (resaltado mutuo)
const marca = (o, clase, contenido, titulo, etiqueta = '', ref = '') => `<span class="plano-marca ${clase}${o.x > 68 ? ' etiqueta-izq' : ''}" style="${pos(o)}"${ref ? ` data-plano-ref="${ref}"` : ''} title="${esc(titulo)}">${contenido}${etiqueta ? `<span class="plano-etiqueta">${esc(corto(etiqueta))}</span>` : ''}</span>`;

// Capas del plano. Base (siempre): ruta con flechas, entrada, salida y pasos numerados.
// Capa «llegada»: opciones de decision_llegada y personajes sin paso. Capa k (número): sus bestias,
// las opciones de su decisión y los personajes con paso = k. Las letras empiezan en A en cada capa.
// `camino` (recorrido de la capa): lo ya elegido se marca con huellas y solo se ven las opciones de la decisión abierta.
function capasPlano(e, { capa = 'general', detalle = true, camino = null, extra = '' } = {}) {
  const pl = e.plano ?? {};
  const marcas = [];
  if (enEl(pl.entrada)) marcas.push(marca(pl.entrada, 'marca-entrada', '<i class="fa-solid fa-flag"></i>', `Entrada: ${pl.entrada.texto ?? ''}`, detalle && capa === 'llegada' ? 'Entrada' : ''));
  if (enEl(pl.salida)) marcas.push(marca(pl.salida, 'marca-salida', '<i class="fa-solid fa-flag-checkered"></i>', `Salida: ${pl.salida.texto ?? ''}`));
  const k = typeof capa === 'number' ? capa : -1;
  (e.pasos ?? []).forEach((p, i) => {
    if (!enEl(p)) return;
    const et = detalle ? 'button' : 'span';
    marcas.push(`<${et}${detalle ? ` type="button" data-plano-capa="${i}"` : ''} class="plano-marca marca-paso ${tipoPaso(p)}${i === k ? ' destacada' : ''}${k >= 0 && i !== k ? ' apagada' : ''}" style="${pos(p)}"${i === k ? ' data-plano-ref="paso"' : ''} title="${i + 1}. ${esc(p.titulo)}">${i + 1}${p.enigma ? '<i class="fa-solid fa-puzzle-piece"></i>' : ''}</${et}>`);
  });
  if (detalle) {
    (camino?.tramos ?? []).forEach((t, n, todos) => {
      if (!enEl(t.o)) return;
      const ultima = n === todos.length - 1 && !camino.abierta;
      marcas.push(marca(t.o, `marca-opcion ${ultima ? 'plano-elegida' : 'plano-recorrida'}`, ultima ? LETRAS[t.j] : '<i class="fa-solid fa-shoe-prints"></i>', `Elegido: ${t.o.opcion}`, ultima ? t.o.opcion : ''));
    });
    (camino?.abierta?.opciones ?? []).forEach((o, j) => { if (enEl(o)) marcas.push(marca(o, 'marca-opcion', LETRAS[j], `Opción ${LETRAS[j]}: ${o.opcion}`, o.opcion, `op-${j}`)); });
    if (k >= 0 && e.pasos?.[k]) (e.pasos[k].bestias ?? []).forEach((b, j) => { if (enEl(b)) marcas.push(marca(b, `marca-bestia${e.pasos[k].jefe ? ' jefe' : ''}`, `<i class="fa-solid fa-${e.pasos[k].jefe ? 'crown' : 'skull'}"></i>`, b.nombre, b.nombre, `be-${j}`)); });
    (e.personajes ?? []).forEach((q, j) => {
      const suyo = capa === 'llegada' ? !Number.isInteger(q.paso) : q.paso === k;
      if (suyo && enEl(q)) marcas.push(marca(q, `marca-pnj ${rolClase(q)}`, '<i class="fa-solid fa-user"></i>', `${q.nombre}: ${q.quien ?? ''}`, q.nombre, `pj-${j}`));
    });
  }
  return `${rutaSvg(pl.ruta)}${cofresHtml(e)}${puntosHtml(e)}${marcas.join('')}${extra}`;
}

// Cofres del capítulo (`cofres`: [{ id, x, y, nivel, visible, texto }]): siempre marcados para el máster, con su nivel y la seña
// de si el grupo lo ve (👁️) o está escondido (⛏️)
const COFRE = '<svg viewBox="0 0 24 20" aria-hidden="true"><path d="M2 9V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v2z" fill="#b5762f"/><path d="M2 9h20v9H2z" fill="#8a5424"/><path d="M2 9h20M7 2.5V18M17 2.5V18" stroke="#f2c94c" stroke-width="1.6"/><rect x="10" y="7.5" width="4" height="5" rx="1" fill="#ffe066"/></svg>';
const claseCofre = (c, abiertos) => `${c.visible === true ? ' cofre-visible' : c.visible === false ? ' cofre-escondido' : ''}${abiertos?.has(c.id) ? ' cofre-abierto' : ''}`;
const nombreCofre = (c) => (c.visible === true ? 'Cofre a la vista' : c.visible === false ? 'Cofre oculto' : 'Cofre');
const senaCofre = (c) => (c.visible === true ? '<em aria-hidden="true">👁️</em>' : c.visible === false ? '<em aria-hidden="true">⛏️</em>' : '');
const cofresHtml = (e, abiertos) => (e.cofres ?? []).filter(enEl).map((c) => `<span class="plano-cofre${claseCofre(c, abiertos)}" style="${pos(c)}" title="${nombreCofre(c)}: ${esc(c.texto ?? '')}${c.nivel ? ` (nivel ${esc(c.nivel)})` : ''}${abiertos?.has(c.id) ? ' · ya abierto' : ''}">${COFRE}${c.nivel ? `<b>${esc(c.nivel)}</b>` : ''}${senaCofre(c)}</span>`).join('');

// Puntos de interés del capítulo (`puntos`: [{ x, y, tipo, texto, emoji? }]) y eventos opcionales (`eventos`, cada uno con su
// emoji en el mapa): recordatorio para el máster de qué hay en cada sitio
const ICONO_PUNTO = { combate: '⚔️', antefinal: '👑', enigma: '🧩', monedas: '🪙', cristal: '💎', 'hongos-morados': '🍄', 'hongos-rojos': '🍄', pala: '⛏️', cuerpo: '⚰️' };
const iconoPunto = (p) => p.emoji ?? ICONO_PUNTO[p.tipo] ?? '📍';
const puntosDe = (e, hechos) => [...(e.puntos ?? []), ...Object.entries(e.eventos ?? {}).map(([id, v]) => ({ x: v.x, y: v.y, emoji: v.emoji, tipo: 'evento', texto: v.titulo, resumen: v.resumen, hecho: hechos?.has(id) }))];
const puntosHtml = (e, hechos) => puntosDe(e, hechos).filter(enEl).map((p) => `<span class="plano-punto punto-${esc(p.tipo)}${p.hecho ? ' punto-hecho' : ''}" style="${pos(p)}" title="${esc(p.texto ?? '')}${p.hecho ? ' · ya hecho' : ''}">${iconoPunto(p)}</span>`).join('');
// Nivel de cada bestia por su nombre (se rellena al cargar el Bestiario)
let nivelPorNombre = {};
let idPorNombre = {};
// Enemigos de un combate, agrupados por nombre: cuántos hay, cuáles son y de qué nivel
const enemigosHtml = (nombres) => Object.entries(nombres.reduce((total, n) => ({ ...total, [n]: (total[n] ?? 0) + 1 }), {})).map(([n, cuantos]) => {
  const nivel = nivelPorNombre[n];
  const id = idPorNombre[n];
  const ficha = `${cuantos} × <span class="mapas-enemigo-nombre">${esc(n)}</span>${nivel ? ` <span class="nivel nivel-${nivel}">Nivel ${nivel}</span>` : ''}`;
  return id ? `<button type="button" class="mapas-enemigo" data-ver-bestia="${esc(id)}" title="Ver ${esc(n)} en el Bestiario">${ficha}</button>` : ficha;
}).join(' + ');
// Un punto de combate (`escena`) toma sus enemigos de esa escena; de su `texto` solo se usa el sitio
const textoPunto = (e, p) => {
  const enemigos = e.escenas?.[p.escena]?.combate?.enemigos;
  return enemigos ? `${esc(p.texto.split(':')[0])}: ${enemigosHtml(enemigos)}` : esc(p.texto ?? 'Cofre oculto');
};
const puntosLeyenda = (e, conCofres = true, abiertos, hechos) => {
  const lista = [...puntosDe(e, hechos), ...(conCofres ? e.cofres ?? [] : []).map((c) => ({ ...c, cofre: true, hecho: abiertos?.has(c.id) }))];
  return lista.length ? `<ul class="puntos-leyenda">${lista.map((p) => `<li${p.hecho ? ' class="leyenda-hecha"' : ''}><span class="punto-mini punto-${esc(p.tipo ?? 'cofre')}${p.cofre ? claseCofre(p, abiertos) : ''}">${p.cofre ? COFRE : iconoPunto(p)}</span> <span>${p.cofre && p.visible !== undefined ? `<b>${p.visible ? '👁️ A la vista' : '⛏️ Oculto'} (nivel ${esc(p.nivel)}):</b> ` : ''}${p.resumen ? `<b>${esc(p.texto)}</b><small class="leyenda-resumen">${esc(p.resumen)}</small>` : textoPunto(e, p)}</span></li>`).join('')}</ul>` : '';
};

// Letra de cada opción en el sitio al que lleva (o donde diga su `x`/`y`); `separarLetras` las aparta si se tapan
const destinosHtml = (e, opciones, mapa = e.mapa) => opciones.map(([o, letra]) => {
  const d = enEl(o) ? o : e.escenas[o.va_a];
  return enEl(d) && mapaEsc(e, d) === mapa ? `<span class="aventura-destino" style="${pos(d)}" data-av-ref="${letra}" title="${letra}: ${esc(o.opcion)}">${letra}</span>` : '';
}).join('');

// Texto para leer en voz alta, con su botón de audio. Va plegado (el ▶ se ve siempre en la cabecera, sin desplegar) y recuerda
// cuáles se abrieron mientras no cambie de texto, para que repintar la escena no los cierre
const abiertas = new Set();
const claveLectura = (texto) => String(texto).slice(0, 60);
const lectura = (texto, ruta, etiqueta = 'Leer en voz alta') => (texto ? `<details class="lectura lectura-plegable"${abiertas.has(claveLectura(texto)) ? ' open' : ''} data-lectura="${esc(claveLectura(texto))}">
  <summary class="lectura-cabecera"><span><i class="fa-solid fa-scroll"></i> ${etiqueta}</span>${audio(ruta)}<i class="lectura-flecha fa-solid fa-chevron-down" aria-hidden="true"></i></summary><p>${esc(texto)}</p></details>` : '');

// Elecciones de las decisiones, recordadas en este dispositivo (si no hay localStorage, no se recuerdan)
const leerGuardado = (clave) => { try { const v = localStorage.getItem(clave); return v === null ? null : JSON.parse(v); } catch { return null; } };
const guardar = (clave, valor) => { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch {} };
const olvidar = (clave) => { try { localStorage.removeItem(clave); } catch {} };
const sinMovimiento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Paso al que seguir tras una opción: el suyo; si es desvío, el que cite `que_pasa` («paso N») o el de la primera opción con paso
function pasoSiguiente(o, d, e) {
  if (Number.isInteger(o.paso)) return o.paso;
  const n = Number(/paso\s+(\d+)/i.exec(o.que_pasa ?? '')?.[1]) - 1;
  if (Number.isInteger(n) && e.pasos[n]) return n;
  const otra = d.opciones.find((x) => Number.isInteger(x.paso));
  return otra ? otra.paso : null;
}

// Decisión que sigue a una opción: `luego` en línea ({ pregunta, opciones, consejo }) o el id de una decisión
// con nombre de `e.decisiones` (así varias opciones pueden llevar a la misma, o volver a una anterior)
const decisionLuego = (o, e) => (typeof o?.luego === 'string' ? e.decisiones?.[o.luego] : o?.luego) ?? null;
// Recorre las elecciones guardadas desde la decisión raíz: tramos ya elegidos y la decisión abierta (null = fin del recorrido)
function recorrer(d0, elecciones, e) {
  const tramos = [];
  let d = d0;
  for (const j of elecciones) {
    const o = d?.opciones?.[j];
    if (!o) break;
    tramos.push({ d, j, o });
    d = decisionLuego(o, e);
    if (!d?.opciones?.length) { d = null; break; }
  }
  return { tramos, abierta: d };
}

// ---------- Aventura por escenas (capítulos con `escenas`) ----------
// Cada escena: narración → (combate: «Combate ganado» → `despues`) → pregunta y opciones que llevan a otra escena
// (`va_a`), o `sigue` (sin elección: p. ej. una emboscada que lleva al combate) o `fin`. Las escenas visitadas y sus
// `marca` forman el estado del grupo; cada opción se ve solo si cumple `si` (todas) y ninguna de `salvo`.
// Una entrada `{ comunes: id, si, salvo }` dentro de la lista mete ahí las opciones comunes (sumando sus `si`/`salvo`);
// al mostrar, una común que va al mismo sitio que otra opción ya visible no se repite (las propias de la escena van antes).
const opcionesEscena = (e, s) => {
  const ref = typeof s.opciones === 'string' ? e.opciones_comunes?.[s.opciones] : null;
  const lista = (ref ? ref.opciones : (s.opciones ?? [])).flatMap((o) => (o.comunes
    ? (e.opciones_comunes?.[o.comunes]?.opciones ?? []).map((c) => ({ ...c, si: [...(c.si ?? []), ...(o.si ?? [])], salvo: [...(c.salvo ?? []), ...(o.salvo ?? [])], comun: true }))
    : [o]));
  return { pregunta: s.pregunta ?? ref?.pregunta ?? '¿Qué hacéis?', lista };
};
const marcasDe = (e, pasos) => {
  const m = new Set(e.previas ?? []); // `previas`: marcas heredadas de otro capítulo (visitas)
  for (const p of pasos) {
    const s = e.escenas[p.e];
    m.add(p.e); (s?.marca ?? []).forEach((x) => m.add(x));
    if (s?.vuelve && !s.repetible) m.add(`hecho:${s.evento}`);
  }
  return m;
};
const opcionVisible = (o, m) => (o.si ?? []).every((x) => m.has(x)) && !(o.salvo ?? []).some((x) => m.has(x));

// ---------- Eventos opcionales (`eventos`) ----------
// Cada evento es un desvío que cuelga de escenas de la historia (`en`) como una opción más y, al acabar (`vuelve`), devuelve
// al grupo a la escena de la que salió, sin tocar la red principal. Sus escenas se añaden a `escenas` con el id
// «evento.escena». Una vez terminado no se repite, salvo que acabe en una escena `repetible` (se echaron atrás).
function aplanarEventos(e) {
  if (!e.escenas) return;
  for (const [id, v] of Object.entries(e.eventos ?? {})) {
    const largo = (x) => `${id}.${x}`;
    for (const [local, s] of Object.entries(v.escenas)) {
      e.escenas[largo(local)] = { lugar: v.titulo, x: v.x, y: v.y, ...s, evento: id,
        ...(s.sigue ? { sigue: largo(s.sigue) } : {}),
        ...(s.opciones ? { opciones: s.opciones.map((o) => ({ ...o, va_a: largo(o.va_a) })) } : {}) };
    }
  }
}
const eventosDe = (e, sid, m, pillados = new Set()) => {
  const s = e.escenas[sid];
  if (s.evento || s.enigma || s.sigue || s.fin) return [];
  // Con `eventos_recordados`, un lugar ya visto (se ofreció antes o se entró en él) sigue disponible desde cualquier escena,
  // con su texto de `vuelta`; van detrás de los nuevos.
  const visto = (id, v) => Boolean(e.eventos_recordados) && (m.has(`${id}.${v.inicio}`) || v.en.some((x) => x !== sid && m.has(x)));
  return Object.entries(e.eventos ?? {}).filter(([id, v]) => (v.en.includes(sid) || visto(id, v)) && !m.has(`hecho:${id}`) && opcionVisible(v, m)
    && !(v.escenas[v.inicio].pnj ?? []).some((x) => pillados.has(x))) // quien les pilló robando ya no les ofrece nada
    .map(([id, v]) => {
      const recordado = visto(id, v);
      const texto = recordado ? v.vuelta ?? v : v;
      return { id, recordado, opcion: texto.opcion, lectura: texto.lectura, audio: texto.audio, emoji: v.emoji, x: v.x, y: v.y, va_a: `${id}.${v.inicio}` };
    }).sort((p, q) => p.recordado - q.recordado);
};
// Escenas ya resueltas (una escena de combate cuenta cuando se gana)
const resueltas = (e, st) => new Set(st.pasos.filter((p, i) => !e.escenas[p.e].combate || i < st.pasos.length - 1 || st.fase === 1).map((p) => p.e));
// Botín del mapa: monedas (`monedas`: ganadas o perdidas) y cofres (`cofre`) de las escenas resueltas
const botinMapa = (e, st) => {
  const ids = [...resueltas(e, st)];
  return {
    monedas: ids.reduce((n, id) => n + (e.escenas[id].monedas ?? 0), 0),
    cofres: new Set(ids.map((id) => e.escenas[id].cofre).filter(Boolean)),
    hechos: new Set(ids.filter((id) => e.escenas[id].vuelve && !e.escenas[id].repetible).map((id) => e.escenas[id].evento)),
  };
};

export async function initMapas() {
  const zonaLibro = document.getElementById('mapas-campanas');
  const zonaCatalogo = document.getElementById('mapas-catalogo');
  if (!zonaLibro || !zonaCatalogo) return;
  const [{ mapas, ambientes }, { campanas }, bestiario, datosPnj] = await Promise.all([leer('mapas.json'), leer('campanas.json'),
    fetch(new URL('../enemigos/enemigos.json' + V, RAIZ)).then((r) => r.json()).catch(() => ({ enemigos: [] })),
    fetch(new URL('../pnj/pnj.json' + V, RAIZ)).then((r) => r.json()).catch(() => ({ pnj: [] }))]);
  const listaPnj = datosPnj.pnj;
  const datosRobo = { niveles: bestiario.niveles, reglas: datosPnj.reglas, pnj: listaPnj };
  // Un capítulo puede tener su guion aparte (`guion`: escenas, opciones, estados… en mapas/guiones/<campaña>-<n>.json):
  // se carga y se mezcla con la ficha de campanas.json, así el guion es la única fuente de la historia.
  await Promise.all(campanas.flatMap((c) => c.escenarios.filter((e) => e.guion)
    .map((e) => leer(e.guion).then((g) => { const { _acerca, ...resto } = g; Object.assign(e, resto); }).catch(() => {}))));
  // Una visita (`visita` de un entreacto, p. ej. Elyndra) es un mini-capítulo con su guion aparte: se carga igual
  await Promise.all(campanas.flatMap((c) => Object.values(c.entreactos ?? {}).flatMap((q) => [q.visita, ...(q.visitas ?? [])]).filter((v) => v?.guion)
    .map((v) => leer(v.guion).then((g) => { const { _acerca, ...resto } = g; Object.assign(v, resto); }).catch(() => {}))));
  campanas.forEach((c) => c.escenarios.forEach(aplanarEventos));
  const mapaDe = Object.fromEntries(mapas.map((m) => [m.id, m]));
  const raiz = zonaLibro.closest('.mapas-zona');

  // ---------- Libro de campañas ----------
  let campana = null; // índice de la campaña abierta
  let pagina = 0;     // 0 = prólogo, 1..n = capítulos, n+1 = epílogo
  const ultima = (c) => c.escenarios.length + 1;
  const nombreCap = (c, i) => (c.final ? 'Final' : ROMANOS[i]);
  // Recorrido de cada decisión (lista de índices elegidos, uno por nivel), recordado en este dispositivo.
  // Compatibilidad: la clave antigua `eleccion` guardaba un solo índice.
  const claveDe = (capa, tipo) => `taberna:mapas:${campanas[campana]?.id ?? campana}:${pagina}:${capa}:${tipo}`;
  const elecciones = (capa) => {
    const r = leerGuardado(claveDe(capa, 'recorrido'));
    if (Array.isArray(r)) return r.filter(Number.isInteger);
    const j = leerGuardado(claveDe(capa, 'eleccion'));
    return Number.isInteger(j) ? [j] : [];
  };
  const fijarElecciones = (capa, lista) => {
    olvidar(claveDe(capa, 'eleccion'));
    if (lista.length) guardar(claveDe(capa, 'recorrido'), lista); else olvidar(claveDe(capa, 'recorrido'));
  };
  const decisionDe = (e, capa) => (capa === 'llegada' ? e.decision_llegada : e.pasos[capa]?.decision);
  const caminoDe = (e, capa) => (capa === 'general' ? null : recorrer(decisionDe(e, capa), elecciones(capa), e));

  // Destino de una opción, en pequeño: abre otra decisión, va a un paso o es un desvío que reconduce
  const destinoDe = (o, d, e) => {
    if (decisionLuego(o, e)) return { clase: 'sigue', texto: '⤷ Nueva decisión' };
    if (Number.isInteger(o.paso)) return { clase: '', texto: `→ Paso ${o.paso + 1}: ${e.pasos[o.paso]?.titulo ?? ''}` };
    const k = pasoSiguiente(o, d, e);
    return { clase: 'desvio', texto: `↯ Desvío${k === null ? '' : ` → Paso ${k + 1}`}` };
  };

  // Recorrido de una decisión (libro y plano). Arriba, lo ya elegido como una línea de tiempo (pregunta, opción,
  // narración para leer y nota del máster, con «Cambiar» para volver a elegir ahí). Abajo, la decisión abierta con
  // todas sus opciones; o, si el recorrido terminó, el botón para seguir al paso que toca.
  const recorridoHtml = (d0, e, capa, pre) => {
    if (!d0?.opciones?.length) return '';
    const { tramos, abierta } = recorrer(d0, elecciones(capa), e);
    const hechas = new Set(tramos.map((t) => t.o));
    const ver = (j) => (pre === 'libro' ? `<button type="button" class="boton-ver-paso" data-ver-paso="${capa}" data-ver-ref="op-${j}"><i class="fa-solid fa-map-location-dot"></i> Ver en el mapa</button>` : '');
    const tramo = (t, n) => `<li class="${pre}-tramo">
      <p class="${pre}-tramo-pregunta"><i class="fa-solid fa-signs-post"></i> ${esc(t.d.pregunta ?? '¿Qué hacéis?')}
        <button type="button" class="${pre}-cambiar" data-volver-a="${capa},${n}" title="Volver a esta decisión y elegir otra cosa"><i class="fa-solid fa-pen"></i> Cambiar</button></p>
      <p class="${pre}-tramo-eleccion"><span class="${pre}-tramo-letra">${LETRAS[t.j]}</span> <b>${esc(t.o.opcion)}</b></p>
      ${t.o.narracion ? lectura(t.o.narracion, t.o.audio) : ''}
      ${t.o.que_pasa ? `<p class="${pre}-nota-master"><i class="fa-solid fa-hat-wizard"></i> <b>Para el máster:</b> ${esc(t.o.que_pasa)}</p>` : ''}</li>`;
    const opciones = (d, n) => `<ol class="${pre === 'libro' ? 'decision-opciones' : 'plano-opciones'}">${d.opciones.map((o, j) => {
      const dest = destinoDe(o, d, e);
      const hecha = hechas.has(o) ? ` <span class="${pre}-ya-hecha" title="Ya la eligieron antes en este recorrido"><i class="fa-solid fa-shoe-prints"></i> Ya fueron</span>` : '';
      return `<li${pre === 'plano' ? ` data-plano-ref="op-${j}"` : ''}><span class="${pre === 'libro' ? 'decision-letra' : 'plano-letra'}">${LETRAS[j]}</span>
        <div><button type="button" class="${pre}-opcion-elegir" data-elegir="${capa},${n},${j}" title="Marcar lo que eligen los jugadores"><b>${esc(o.opcion)}</b></button>${hecha}${pre === 'plano' ? sinSitio(o) : ''}
          <span class="${pre}-destino ${dest.clase}">${esc(dest.texto)}</span>
          ${o.que_pasa ? `<p>${esc(o.que_pasa)}</p>` : ''}${ver(j)}</div></li>`;
    }).join('')}</ol>`;
    const botones = (extra = '') => (tramos.length || extra ? `<div class="${pre}-resultado-botones">${extra}${tramos.length ? `
      <button type="button" class="${pre}-reiniciar" data-deshacer="${capa}"><i class="fa-solid fa-arrow-rotate-left"></i> Deshacer la última</button>
      <button type="button" class="${pre}-reiniciar" data-reiniciar-eleccion="${capa}"><i class="fa-solid fa-rotate-left"></i> Reiniciar</button>` : ''}</div>` : '');
    let final = '';
    if (abierta) {
      final = `<div class="${pre}-abierta">
        <p class="${pre === 'libro' ? 'decision-pregunta' : 'plano-pregunta'}"><i class="fa-solid fa-signs-post"></i> ${tramos.length ? '<small>Y ahora…</small> ' : ''}${esc(abierta.pregunta ?? '¿Qué hacéis?')}</p>
        ${opciones(abierta, tramos.length)}
        ${abierta.consejo ? `<p class="${pre === 'libro' ? 'decision-consejo' : 'plano-consejo'}"><i class="fa-solid fa-hat-wizard"></i> <b>Para el máster:</b> ${esc(abierta.consejo)}</p>` : ''}
        ${botones()}</div>`;
    } else {
      const { d, o } = tramos.at(-1);
      const k = pasoSiguiente(o, d, e);
      const seguir = k === null ? '' : pre === 'plano'
        ? `<button type="button" class="plano-continuar" data-plano-capa="${k}"><i class="fa-solid fa-arrow-right"></i> Continuar: Paso ${k + 1} — ${esc(e.pasos[k]?.titulo)}</button>`
        : `<button type="button" class="libro-continuar" data-ir-paso="${k}"><i class="fa-solid fa-arrow-right"></i> Continuar: Paso ${k + 1} — ${esc(e.pasos[k]?.titulo)}</button>`;
      final = `<div class="${pre}-fin">
        ${Number.isInteger(o.paso) ? '' : `<p class="${pre}-nota-desvio"><i class="fa-solid fa-route"></i> <b>Desvío:</b> después, reconduce al camino.</p>`}
        ${botones(seguir)}</div>`;
    }
    return `${tramos.length ? `<ol class="${pre}-camino" aria-label="Lo que han elegido">${tramos.map(tramo).join('')}</ol>` : ''}<div aria-live="polite">${final}</div>`;
  };

  const portada = () => `<div class="libro-portadas">${campanas.map((c, i) => `<button type="button" class="libro-portada${c.final ? ' portada-final' : ''}" data-abrir-campana="${i}">
    <span class="portada-mapas">${c.escenarios.map((e) => `<img src="${img(e.mapa)}" alt="" loading="lazy">`).join('')}</span>
    <span class="portada-texto"><small>${c.final ? 'Gran final' : `Campaña ${i + 1}`}${c.dificultad === 'alta' ? ' · <span class="portada-dificultad">Dificultad alta</span>' : ''}</small><b>${esc(c.nombre)}</b><em>${esc(c.gancho)}</em>
    ${c.requisito ? `<span class="portada-requisito"><i class="fa-solid fa-lock"></i> ${esc(c.requisito)}</span>` : ''}<span class="portada-ruta">${c.escenarios.map((e) => esc(mapaDe[e.mapa]?.nombre)).join(' → ')}</span></span></button>`).join('')}</div>`;

  // Entreactos (`entreactos` de la campaña: página del capítulo → recuento y, si lo hay, un cobro): salen arriba en la taberna
  // que sigue a ese capítulo y tienen su propia entrada en el índice
  const entreactoDe = (c, p) => c?.entreactos?.[p];
  const indice = (c) => `<ol class="libro-indice">${['Prólogo', ...c.escenarios.map((e, i) => `${nombreCap(c, i)}. ${e.titulo}`), 'Epílogo']
    .map((t, i) => {
      const enEntreacto = (enTabernaCap() || enExcursion()) && entreactoDe(c, pagina); // la visita también es del entreacto
      const marca = (activo) => (activo ? ' class="actual" aria-current="page"' : '');
      const extra = entreactoDe(c, i) ? `<li><button type="button" data-entreacto="${i}"${marca(enEntreacto && i === pagina)}>Entreacto</button></li>` : '';
      return `<li><button type="button" data-pagina="${i}"${marca(i === pagina && !enEntreacto)}>${esc(t)}</button></li>${extra}`;
    }).join('')}</ol>`;
  // La taberna de después de cada capítulo es un hub: un menú de lugares y cada uno es su propia pantalla (volver con «‹ La taberna»)
  const claveSala = () => `${raizCap()}:aventura${delGrupo()}:sala`;
  const salaActual = () => leerGuardado(claveSala());
  const LUGARES = {
    historia: { icono: 'book-open', nombre: 'La historia hasta aquí', nota: 'Lo que sabéis y lo que toca ahora' },
    denuncia: { icono: 'user-ninja', nombre: 'Lo que cuenta Bartolo', nota: 'Le han robado en la taberna' },
    encuentro: { icono: 'wand-sparkles', nombre: 'Lo que cuenta Tormund', nota: 'Una historia junto al fuego' },
    barra: { icono: 'beer-mug-empty', nombre: 'La barra', nota: 'Comprar y vender con el tabernero' },
    gente: { icono: 'users', nombre: 'La gente', nota: 'Quién está, hablar con ellos y robarles' },
    buscados: { icono: 'scroll', nombre: 'Se busca', nota: 'El tablón de cazas con recompensa', oculto: true },
    forja: { icono: 'hammer', nombre: 'La forja de Hilda', nota: 'Subir de nivel las armas', oculto: true },
  };
  const lugaresDe = (q) => [q && 'historia', q?.denuncia && 'denuncia', q?.encuentro && 'encuentro', 'barra', 'gente', 'buscados', 'forja'].filter(Boolean);
  const menuTaberna = (q) => `<ul class="taberna-menu">${lugaresDe(q).map((id) => { const l = LUGARES[id];
      return `<li${l.oculto ? ' hidden' : ''} data-lugar="${id}"><button type="button" data-sala="${id}"><i class="fa-solid fa-${l.icono}"></i><b>${esc(l.nombre)}</b><small>${esc(l.nota)}</small></button></li>`; }).join('')}
    ${q?.visita ? `<li><button type="button" data-av-excursion><i class="fa-solid fa-tree"></i><b>${esc(q.visita.boton)}</b><small>Una excursión fuera de la taberna</small></button></li>` : ''}</ul>`;
  const lugarHtml = (id, q) => {
    const l = LUGARES[id];
    const cabeza = `<button type="button" class="taberna-volver" data-sala=""><i class="fa-solid fa-arrow-left"></i> La taberna</button><h4><i class="fa-solid fa-${l.icono}"></i> ${esc(l.nombre)}</h4>`;
    if (id === 'historia') return `${cabeza}<p class="capitulo-num">${esc(q.titulo)}</p>${lectura(q.recuento, q.audio_recuento, 'La historia hasta aquí')}
      ${q.cobro ? `${lectura(q.cobro.narracion, q.cobro.audio, 'Lo que toca ahora')}<p class="aventura-nota"><i class="fa-solid fa-coins"></i> ${esc(q.cobro.master)}</p>` : ''}`;
    if (id === 'denuncia') return `${cabeza}${lectura(q.denuncia.narracion, q.denuncia.audio, 'Lo que cuenta Bartolo')}<p class="aventura-nota"><i class="fa-solid fa-user-ninja"></i> ${esc(q.denuncia.master)}</p>`;
    if (id === 'encuentro') return `${cabeza}${lectura(q.encuentro.narracion, q.encuentro.audio, 'Lo que cuenta Tormund')}<p class="aventura-nota"><i class="fa-solid fa-wand-sparkles"></i> ${esc(q.encuentro.master)}</p>`;
    if (id === 'barra') return `${cabeza}${resumenTaberna() ? `<p class="aventura-nota"><i class="fa-solid fa-beer-mug-empty"></i> ${esc(resumenTaberna())}</p>` : ''}<div data-barra></div><div data-taberna-pnj data-tpnj-seccion="barra"></div>`;
    return `${cabeza}<div data-taberna-pnj data-tpnj-seccion="${id}"></div>`;
  };
  // El tablón y la forja solo salen cuando existen en ese momento de la campaña
  const revelarLugares = () => {
    const menu = zonaLibro.querySelector('.taberna-menu');
    if (menu) lugaresTaberna(visitaDe()).then((h) => menu.querySelectorAll('li[hidden]').forEach((li) => { if (h[li.dataset.lugar]) li.hidden = false; }));
  };
  // La tienda es una sola: cuando se abre «La barra» se traslada aquí y, al salir, vuelve a la pestaña Taberna
  const barraAlHogar = () => {
    const [tienda, aviso, pie] = [document.getElementById('shop'), document.querySelector('.sell-banner'), document.querySelector('#tab-shop .tab-footer')];
    if (!tienda || !pie) return;
    [aviso, tienda].forEach((x) => { if (x && x.parentNode !== pie.parentNode) pie.parentNode.insertBefore(x, pie); });
  };
  const barraAlLibro = () => {
    const hueco = zonaLibro.querySelector('[data-barra]');
    if (hueco) hueco.append(document.querySelector('.sell-banner'), document.getElementById('shop'));
  };
  const fichaFinal = (c) => `<ul class="capitulo-ficha">
    <li><i class="fa-solid fa-lock"></i><b>Requisito</b><span>${esc(c.requisito ?? 'Completar las cinco campañas')}</span></li>
    <li><i class="fa-solid fa-dragon"></i><b>Jefe final</b><span><span class="nivel nivel-7">Nivel 7</span></span></li>
    <li><i class="fa-solid fa-khanda"></i><b>Combates</b><span>${c.escenarios[0].pasos.filter((p) => p.combate).length}, el último contra la Hidra</span></li></ul>`;
  nivelPorNombre = Object.fromEntries([...bestiario.enemigos, ...listaPnj].map((b) => [b.nombre, b.nivel]));
  idPorNombre = Object.fromEntries(bestiario.enemigos.map((b) => [b.nombre, b.id]));
  // Tocar un enemigo abre su ficha en el Bestiario (que atiende el aviso «bestiario:abrir»). En document: el plano cuelga de <body>
  document.addEventListener('click', (ev) => {
    const boton = ev.target.closest('[data-ver-bestia]');
    if (!boton) return;
    boton.closest('dialog')?.close();
    document.querySelector('[data-tab="bestiario"]')?.click();
    document.dispatchEvent(new CustomEvent('bestiario:abrir', { detail: boton.dataset.verBestia }));
  });
  const NIVEL_BESTIA = Object.fromEntries(bestiario.enemigos.map((b) => [b.id, b.nivel]));
  // Capítulo IV con combate «antefinal» (`antefinal: true`): el último gran combate antes de que el villano escape; se le combate en un capítulo posterior
  const antefinalDe = (e) => Object.values(e?.escenas ?? {}).find((s) => s.combate?.antefinal)?.combate;
  const fichaAntefinal = (a) => `<li class="ficha-jefe"><i class="fa-solid fa-crown"></i><b>Combate antefinal</b><span>${a.enemigos.map((n) => `${esc(n)} <span class="nivel nivel-${bestiario.enemigos.find((b) => b.nombre === n)?.nivel ?? 6}">Nivel ${bestiario.enemigos.find((b) => b.nombre === n)?.nivel ?? 6}</span>`).join(' + ')}</span></li>`;
  const cofresDelMapa = (e) => (e?.cofres ?? []).some((c) => c.del_mapa);
  // Capítulo final de una sola batalla (`solo_jefe: true`): el jefe con sus esbirros, sin los 4 combates ni cofres
  const fichaSoloJefe = (e) => {
    const nombres = Object.values(e.escenas ?? {}).find((s) => s.combate?.jefe)?.combate.enemigos ?? [];
    return `<ul class="capitulo-ficha"><li class="ficha-jefe"><i class="fa-solid fa-crown"></i><b>Batalla final</b><span>${nombres.map((n) => { const nivel = bestiario.enemigos.find((b) => b.nombre === n)?.nivel; return `${esc(n)} <span class="nivel nivel-${nivel}">Nivel ${nivel}</span>`; }).join(' ')}</span></li></ul>`;
  };
  // Capítulo final con combates en varios lugares y una batalla final (`final: true`, `combates`, `ficha_combates`)
  const fichaUltimoCapitulo = (e) => {
    const jefe = Object.values(e.escenas ?? {}).find((s) => s.combate?.jefe)?.combate.enemigos ?? [];
    const nivelDe = (n) => bestiario.enemigos.find((b) => b.nombre === n)?.nivel;
    return `<ul class="capitulo-ficha"><li><i class="fa-solid fa-khanda"></i><b>Combates</b><span>${esc(e.ficha_combates ?? `${e.combates} obligatorios`)}</span></li>
    <li class="ficha-jefe"><i class="fa-solid fa-crown"></i><b>Batalla final</b><span>${jefe.map((n) => `${esc(n)} <span class="nivel nivel-${nivelDe(n)}">Nivel ${nivelDe(n)}</span>`).join(' ')}</span></li></ul>`;
  };
  const ficha = (i, c) => c.escenarios[i].final ? fichaUltimoCapitulo(c.escenarios[i]) : c.escenarios[i].solo_jefe ? fichaSoloJefe(c.escenarios[i]) : `<ul class="capitulo-ficha">
    <li><i class="fa-solid fa-dragon"></i><b>Bestias</b><span><span class="nivel nivel-${i + 1}">Nivel ${i + 1}</span> <span class="nivel nivel-${i + 2}">Nivel ${i + 2}</span></span></li>
    <li><i class="fa-solid fa-khanda"></i><b>Combates</b><span>4 obligatorios, de 2 bestias</span></li>
    <li><i class="fa-solid fa-box-open"></i><b>Cofres</b><span>2 de nivel ${i + 1} + 2 de nivel ${i + 2}, ${c.escenarios[i].eventos ? '2 a la vista y 2 ocultos: solo se abren si dan con ellos en el mapa' : cofresDelMapa(c.escenarios[i]) ? 'marcados en el mapa (los que no abran, al superarlo)' : 'al superar el mapa'}</span></li>
    <li><i class="fa-solid fa-coins"></i><b>Monedas de eventos</b><span>${c.escenarios[i].eventos ? `unas ${MONEDAS_EVENTOS[i]}, solo las que ganen en el mapa (nada se regala)` : `unas ${MONEDAS_EVENTOS[i]}, solo las que ganen en el mapa (nada se regala)`}</span></li>
    ${antefinalDe(c.escenarios[i]) ? fichaAntefinal(antefinalDe(c.escenarios[i])) : ''}
    ${i === 3 && c.villano && !antefinalDe(c.escenarios[i]) ? `<li class="ficha-jefe"><i class="fa-solid fa-crown"></i><b>Jefe final</b><span>${esc(c.villano.nombre)} <span class="nivel nivel-${NIVEL_BESTIA[c.villano.bestia] ?? 6}">Nivel ${NIVEL_BESTIA[c.villano.bestia] ?? 6}</span></span></li>` : ''}</ul>`;

  const paso = (p, k) => `<li class="libro-paso">
    <div class="paso-num">${k + 1}</div>
    <div class="paso-cuerpo">
      <h5>${esc(p.titulo)}${p.jefe ? ' <span class="etiqueta-combate etiqueta-jefe"><i class="fa-solid fa-crown"></i> Jefe</span>' : p.combate ? ' <span class="etiqueta-combate"><i class="fa-solid fa-khanda"></i> Combate</span>' : ''}</h5>
      <p class="paso-meta"><span><i class="fa-solid fa-location-dot"></i> ${esc(p.lugar)}${p.ubicacion ? ` — ${esc(p.ubicacion)}` : ''}</span>
        ${p.cuando ? `<span><i class="fa-regular fa-clock"></i> ${esc(p.cuando)}</span>` : ''}</p>
      ${lectura(p.narracion, p.audio)}
      ${decision(p.decision, campanas[campana].escenarios[pagina - 1], k)}
      ${p.prueba ? `<p class="paso-dato prueba"><i class="fa-solid fa-dice-d20"></i> ${esc(p.prueba)}</p>` : ''}
      ${p.combate ? `<p class="paso-dato combate"><i class="fa-solid fa-khanda"></i> <b>${enemigosHtml(p.combate.enemigos)}</b>${p.combate.nota ? ` · ${esc(p.combate.nota)}` : ''}</p>` : ''}
      ${p.enigma ? `<div class="paso-dato enigma"><i class="fa-solid fa-puzzle-piece"></i> <b>Enigma: ${esc(p.enigma.titulo ?? nombreEnigma(p.enigma.id))}</b> <small>(${esc(nombreEnigma(p.enigma.id) || p.enigma.id)})</small> · ${esc(p.enigma.recompensa ?? p.enigma.motivo)}
        ${botonEnigma(p.enigma.id, `data-enigma-paso="${k}"`)}</div>` : ''}
      ${p.pista ? `<p class="paso-dato pista"><i class="fa-solid fa-key"></i> <b>Pista:</b> ${esc(p.pista)}</p>` : ''}
      ${p.despliegue ? `<p class="paso-dato despliegue"><i class="fa-solid fa-chess-board"></i> <b>Despliegue:</b> ${esc(p.despliegue)}</p>` : ''}
      ${`<button type="button" class="boton-ver-paso" data-ver-paso="${k}"><i class="fa-solid fa-map-location-dot"></i> Ver en el mapa</button>`}
    </div></li>`;

  const decision = (d, e, capa) => (d?.opciones?.length
    ? `<div class="decision${elecciones(capa).length ? ' libro-con-eleccion' : ''}" data-decision="${capa}">${recorridoHtml(d, e, capa, 'libro')}</div>` : '');
  // Vuelve a dibujar solo los cuadros de decisión del capítulo (sin perder el scroll)
  const refrescarDecisiones = () => {
    const e = escenarioActual();
    if (!e) return;
    zonaLibro.querySelectorAll('[data-decision]').forEach((el) => {
      const capa = el.dataset.decision === 'llegada' ? 'llegada' : Number(el.dataset.decision);
      el.outerHTML = decision(decisionDe(e, capa), e, capa);
    });
  };
  const irAPaso = (k) => {
    const el = zonaLibro.querySelectorAll('.libro-paso')[k];
    if (!el) return;
    el.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' });
    el.classList.remove('libro-paso-resaltado');
    void el.offsetWidth;
    el.classList.add('libro-paso-resaltado');
    setTimeout(() => el.classList.remove('libro-paso-resaltado'), 2200);
  };

  const pnj = (q) => `<article class="pnj rol-${esc((q.rol ?? '').replace(/\s+/g, '-'))}">
    <header><i class="fa-solid fa-user"></i><b>${esc(q.nombre)}</b><span class="pnj-rol">${esc(q.rol)}</span></header>
    <p>${esc(q.quien)}</p>
    ${q.como_interpretarlo ? `<p class="pnj-dato"><i class="fa-solid fa-masks-theater"></i> ${esc(q.como_interpretarlo)}</p>` : ''}
    ${q.que_sabe ? `<p class="pnj-dato"><i class="fa-solid fa-comment-dots"></i> ${esc(q.que_sabe)}</p>` : ''}
    ${Number.isInteger(q.paso) ? `<p class="pnj-dato"><i class="fa-solid fa-location-dot"></i> Aparece en el paso ${q.paso + 1}</p>` : ''}</article>`;

  const capitulo = (c, i, visita = null) => {
    const e = visita ?? c.escenarios[i];
    const m = mapaDe[e.mapa];
    const final = c.final && !visita;
    const cabecera = `<header class="capitulo-cabecera">
      <button type="button" class="capitulo-mapa" data-ver-paso="-1" aria-label="Abrir el plano del capítulo"><span class="plano-lienzo"><img src="${img(e.mapa)}" alt="${esc(m?.nombre)}">${capasPlano(e, { detalle: false })}</span><span class="capitulo-mapa-boton"><i class="fa-solid fa-map-location-dot"></i> Abrir plano</span></button>
      <div><p class="capitulo-num">${visita ? 'Visita' : final ? 'Gran final' : `Capítulo ${ROMANOS[i]}`} · ${esc(m?.nombre)}</p><h3>${esc(e.titulo)}</h3>
      <p class="capitulo-objetivo"><i class="fa-solid fa-bullseye"></i> ${esc(e.objetivo)}</p>${visita ? '' : final ? fichaFinal(c) : ficha(i, c)}</div></header>`;
    if (e.escenas) {
      return `${cabecera}
      ${e.personajes?.length ? `<details class="capitulo-seccion aventura-pnj"><summary><i class="fa-solid fa-user"></i> Personajes de este capítulo (${e.personajes.length})</summary><div class="pnj-lista">${e.personajes.map(pnj).join('')}</div></details>` : ''}
      <section class="aventura" data-aventura aria-label="Aventura: escena a escena"></section>
      ${guiaAventura(e)}`;
    }
    return `<header class="capitulo-cabecera">
      <button type="button" class="capitulo-mapa" data-ver-paso="-1" aria-label="Abrir el plano del capítulo"><span class="plano-lienzo"><img src="${img(e.mapa)}" alt="${esc(m?.nombre)}">${capasPlano(e, { detalle: false })}</span><span class="capitulo-mapa-boton"><i class="fa-solid fa-map-location-dot"></i> Abrir plano</span></button>
      <div><p class="capitulo-num">${final ? 'Gran final' : `Capítulo ${ROMANOS[i]}`} · ${esc(m?.nombre)}</p><h3>${esc(e.titulo)}</h3>
      <p class="capitulo-objetivo"><i class="fa-solid fa-bullseye"></i> ${esc(e.objetivo)}</p>${final ? fichaFinal(c) : ficha(i, c)}</div></header>
      ${e.personajes?.length ? `<section class="capitulo-seccion"><h4>Personajes de este capítulo</h4><div class="pnj-lista">${e.personajes.map(pnj).join('')}</div></section>` : ''}
      <section class="capitulo-seccion"><h4>Llegada</h4>${lectura(e.llegada, e.audio_llegada)}${decision(e.decision_llegada, e, 'llegada')}</section>
      <section class="capitulo-seccion"><h4>Desarrollo</h4><ol class="libro-pasos">${e.pasos.map(paso).join('')}</ol></section>
      <section class="capitulo-seccion"><h4>${final || i === 3 ? 'Desenlace' : 'Cierre del capítulo'}</h4>${lectura(e.cierre, e.audio_cierre)}
      ${!final && i < 3 ? `<p class="capitulo-taberna"><i class="fa-solid fa-beer-mug-empty"></i> <b>De vuelta en la taberna:</b> en la taberna no se dan monedas; el equipo abre los 4 cofres, los caídos vuelven con 1 PV y cada héroe compra al tabernero. La vida solo se recupera comiendo.</p>` : ''}</section>`;
  };

  // ----- Aventura -----
  // Cada grupo de la mesa en vivo lleva su propio avance (el principal, y sin mesa, usa las claves de siempre)
  const delGrupo = () => (hayMaster() && grupoActivo() !== PRINCIPAL ? `@${grupoActivo()}` : '');
  // La visita (excursión) de un entreacto es un mini-capítulo con su propio avance, dentro de la taberna del capítulo:
  // `claveTaberna` sigue siendo la del capítulo y la visita vuelve a ella al terminar
  const raizCap = () => `taberna:mapas:${campanas[campana]?.id ?? campana}:${pagina}`;
  const claveTaberna = () => `${raizCap()}:aventura${delGrupo()}:taberna`;
  const claveExcursion = () => `${raizCap()}:aventura${delGrupo()}:excursion`;
  // Una visita es una excursión del entreacto (`visita`: Elyndra, desde un botón del hub; `visitas`: cazas del tablón, desde su cartel).
  // Lo guardado es `true` (la primera) o el id de la visita
  const visitasDe = (q) => [q?.visita, ...(q?.visitas ?? [])].filter(Boolean);
  const visitaActiva = () => {
    if (campana === null || pagina <= 0 || pagina >= ultima(campanas[campana])) return null;
    const id = leerGuardado(claveExcursion());
    const vs = visitasDe(entreactoDe(campanas[campana], pagina));
    return (id === true ? vs[0] : id ? vs.find((v) => v.id === id) : null) ?? null;
  };
  const enExcursion = () => Boolean(visitaActiva()?.escenas);
  const enTabernaCap = () => campana !== null && pagina > 0 && pagina < ultima(campanas[campana]) && !enExcursion() && leerGuardado(claveTaberna()) === true;
  const claveAventura = () => `${raizCap()}${enExcursion() ? '-visita' : ''}:aventura${delGrupo()}`;
  const estadoAventura = (e) => {
    const g = leerGuardado(claveAventura());
    const ok = g && Array.isArray(g.pasos) && g.pasos.length && g.pasos.every((p) => e.escenas[p?.e]);
    return ok ? { pasos: g.pasos, fase: g.fase === 1 ? 1 : 0 } : { pasos: [{ e: e.inicio, o: null }], fase: 0 };
  };
  const guardarAventura = (st) => guardar(claveAventura(), st);

  // Mesa de combate: en cada escena con combate, una ficha por bestia (la misma carta y el mismo motor que el Bestiario:
  // vida según 4/5/6 jugadores, voltear la carta, botín al llegar a 0 y robo del Pícaro). Vida y botín se guardan por escena.
  // Usa el mismo enemigos.json que ya se cargó al arrancar (`bestiario`).
  const prefijoMesa = () => `${raizCap()}${enExcursion() ? '-visita' : ''}:combate${delGrupo()}`;
  const olvidarMesa = () => { try { Object.keys(localStorage).filter((k) => k.startsWith(prefijoMesa() + ':')).forEach((k) => localStorage.removeItem(k)); } catch {} };
  const MOVIL_MESA = 700; // por debajo, la mesa es un carrusel: una bestia por pantalla y se pasa deslizando
  const mesaHtml = (s) => {
    const varias = s.combate.enemigos.length > 1;
    return `<section class="mapas-mesa" aria-label="Bestias del combate">
      <header class="mapas-mesa-cabecera">
        <h4 class="mapas-mesa-titulo"><i class="fa-solid fa-${s.combate.jefe || s.combate.antefinal ? 'crown' : 'skull'}"></i> ${varias ? `Las bestias <span class="mapas-mesa-cuenta">(${s.combate.enemigos.length})</span>` : 'La bestia'}</h4>
        <div class="mapas-mesa-jugadores" role="group" aria-label="Número de jugadores"><span>Jugadores</span>${JUGADORES.map((j) => `<button type="button" data-mesa-jugadores="${j}">${j}</button>`).join('')}</div>
        <p class="mapas-mesa-ayuda">Toca la carta para voltearla · baja su vida con − y +${varias ? '<span class="mapas-mesa-deslizar"> · desliza para pasar de bestia</span>' : ''}</p>
      </header>
      <div class="mapas-mesa-fichas">${s.combate.enemigos.map((_, i) => `<div class="mapas-bestia" data-mesa-bestia="${i}"></div>`).join('')}</div>
      ${varias ? `<nav class="mapas-mesa-paso" aria-label="Pasar de bestia"><button type="button" data-mesa-paso="-1" aria-label="Bestia anterior"><i class="fa-solid fa-chevron-left"></i></button>
        <span class="mapas-mesa-n"></span><span class="mapas-mesa-puntos">${s.combate.enemigos.map(() => '<i></i>').join('')}</span>
        <button type="button" data-mesa-paso="1" aria-label="Bestia siguiente"><i class="fa-solid fa-chevron-right"></i></button></nav>` : ''}
    </section>`;
  };
  const montarMesa = (caja, sid, s) => {
    const mesa = caja.querySelector('.mapas-mesa');
    if (!mesa) return;
    const fichas = mesa.querySelector('.mapas-mesa-fichas');
    if (!bestiario.niveles) { fichas.innerHTML = '<p class="mapas-bestia-falta">No se pudo cargar el Bestiario.</p>'; return; }
    const d = { niveles: bestiario.niveles, fichas: bestiario.enemigos };
    // La carta ocupa todo el ancho de la mesa: en el móvil puede pasar del tamaño original;
    // en escritorio, un poco más grande que en el Bestiario. Si no cabe en alto, se baja con el scroll.
    const escala = () => Math.min(innerWidth < MOVIL_MESA ? 1.3 : 1.1, (fichas.clientWidth - 32) / 306).toFixed(3);
    const montar = () => {
      const guardados = Number(leerGuardado(CLAVE_JUGADORES));
      const jugadores = JUGADORES.includes(guardados) ? guardados : 4;
      mesa.querySelectorAll('[data-mesa-jugadores]').forEach((b) => b.classList.toggle('activo', Number(b.dataset.mesaJugadores) === jugadores));
      s.combate.enemigos.forEach((nombre, i) => {
        const zona = mesa.querySelector(`[data-mesa-bestia="${i}"]`);
        const bestia = bestiario.enemigos.find((x) => x.nombre === nombre);
        const personaje = bestia ? null : listaPnj.find((x) => x.nombre === nombre); // un PNJ también puede ser el rival (p. ej. Elyndra)
        if (!bestia && !personaje) { zona.innerHTML = `<p class="mapas-bestia-falta">${esc(nombre)}: no está en el Bestiario ni entre los PNJ.</p>`; return; }
        const tipo = personaje ? { d: { niveles: bestiario.niveles, fichas: listaPnj }, carta: cartaPnj(datosPnj.reglas), subtitulo: subtituloPnj, raizUrl: RAIZ_CARTA_PNJ }
          : { d, carta: cartaEnemigo, subtitulo: subtituloEnemigo, raizUrl: RAIZ_ENEMIGOS };
        montarFicha(mesa, zona, tipo.d, bestia ?? personaje, { carta: tipo.carta, subtitulo: tipo.subtitulo, raizUrl: tipo.raizUrl, prefijo: `${prefijoMesa()}:${sid}:${i}`, escala: escala(),
          alPintar: (_z, _b, v) => { vidasBestias.set(`${prefijoMesa()}:${sid}:${i}`, v); programarPublicacion(); } });
      });
    };
    montar();
    // Carrusel (móvil): contador «1 / 2», puntos y flechas según la bestia que quede centrada
    const zonas = [...fichas.children];
    const actual = () => { const c = fichas.scrollLeft + fichas.clientWidth / 2; return zonas.reduce((m, z, i) => (Math.abs(z.offsetLeft + z.offsetWidth / 2 - c) < Math.abs(zonas[m].offsetLeft + zonas[m].offsetWidth / 2 - c) ? i : m), 0); };
    const irA = (i) => { const z = zonas[Math.max(0, Math.min(zonas.length - 1, i))]; fichas.scrollTo({ left: z.offsetLeft - fichas.offsetLeft - (fichas.clientWidth - z.offsetWidth) / 2, behavior: sinMovimiento() ? 'auto' : 'smooth' }); };
    const pintarPaso = () => {
      const i = actual();
      const n = mesa.querySelector('.mapas-mesa-n');
      if (n) n.textContent = `${i + 1} / ${zonas.length}`;
      mesa.querySelectorAll('.mapas-mesa-puntos i').forEach((p, k) => p.classList.toggle('activo', k === i));
      mesa.querySelector('[data-mesa-paso="-1"]')?.toggleAttribute('disabled', i === 0);
      mesa.querySelector('[data-mesa-paso="1"]')?.toggleAttribute('disabled', i === zonas.length - 1);
    };
    fichas.addEventListener('scroll', pintarPaso, { passive: true });
    pintarPaso();
    // Respaldo del deslizamiento: Chrome móvil a veces no desplaza sobre las cartas que giran (capas 3D); un gesto
    // horizontal claro pasa a la bestia de al lado (si el navegador ya desplazó, lleva al mismo sitio)
    let toque = null;
    fichas.addEventListener('touchstart', (ev) => { const t = ev.touches[0]; toque = { x: t.clientX, y: t.clientY, i: actual() }; }, { passive: true });
    fichas.addEventListener('touchend', (ev) => {
      if (!toque || innerWidth >= MOVIL_MESA) return;
      const t = ev.changedTouches[0]; const dx = t.clientX - toque.x; const dy = t.clientY - toque.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) irA(toque.i + (dx < 0 ? 1 : -1));
      toque = null;
    }, { passive: true });
    // Lo que se toca en la mesa es solo de la mesa (la narración de la carta ya la atiende la ficha). El número de
    // jugadores es uno para toda la mesa (y el mismo que el del Bestiario): al cambiarlo se repintan todas las bestias.
    mesa.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const j = ev.target.closest('[data-mesa-jugadores]');
      const paso = ev.target.closest('[data-mesa-paso]');
      if (j) { guardar(CLAVE_JUGADORES, Number(j.dataset.mesaJugadores)); montar(); }
      else if (paso) irA(actual() + Number(paso.dataset.mesaPaso));
    });
  };
  // ----- Robar a un PNJ -----
  // Durante todo su encuentro: en cada escena con decisión sale como una opción más (la siguiente letra) y en la del final
  // (`vuelve`), junto a «Volver a lo vuestro»; nunca en `sin_robo` (no está a su alcance) ni fuera del encuentro, así no
  // queda colgada para siempre. Un intento por PNJ y capítulo. Registro: id → { estado, objetos, sid, paso } (en qué paso
  // del recorrido fue, para que «Atrás» y otra ruta lo dejen sin efecto en pantalla)
  const claveRobos = () => `${claveAventura()}:robos`;
  const robos = () => leerGuardado(claveRobos()) ?? {};
  const pillados = (st) => new Set(Object.entries(robos()).filter(([, r]) => r.estado === 'pillado' && st.pasos[r.paso]?.e === r.sid).map(([id]) => id));
  const pnjDe = (e, s) => { const ids = s.pnj ?? (s.evento ? e.escenas[`${s.evento}.${e.eventos[s.evento].inicio}`]?.pnj : null); return listaPnj.find((x) => x.id === ids?.[0]); };
  const roboDe = (e, st) => {
    const paso = st.pasos.length - 1;
    const sid = st.pasos[paso].e;
    const s = e.escenas[sid];
    const q = s.evento && !s.sin_robo && !s.sigue && !s.combate && !s.enigma && datosRobo.reglas && bestiario.niveles ? pnjDe(e, s) : null;
    if (!q) return null;
    let reg = robos()[q.id];
    const deOtroPaso = reg && (reg.sid !== sid || reg.paso !== paso);
    if (deOtroPaso && reg.estado === 'tirando') reg = undefined; // se fueron sin tirar el dado: no cuenta como intento
    else if (deOtroPaso) return null;
    return { q, reg, sid, paso };
  };
  const prefijoPelea = (r) => `${prefijoMesa()}:robo-${r.q.id}`;
  const botonPeleaFin = '<button type="button" class="aventura-ganado" data-av-regresar><i class="fa-solid fa-flag-checkered"></i> Pelea terminada: volver a lo vuestro</button>';
  const botonVolver = '<button type="button" class="aventura-ganado" data-av-regresar><i class="fa-solid fa-rotate-left"></i> Volver a lo vuestro</button>';
  const botonRobar = (r, letra) => `<button type="button" class="aventura-opcion aventura-extra" data-av-robar data-av-ref="${letra}"><span class="aventura-letra">${letra}</span><span class="aventura-texto"><b>🤏 ${esc(opcionRobar(r.q))}</b><small>Tirada de d20 en la mesa. Si le pillan, hay pelea.</small></span></button>`;
  const opcionLectura = (r, letra) => [{ lectura: `${opcionRobar(r.q)}.`, audio: `../pnj/narraciones/robo/robar-${r.q.id}.mp3`, especial: true }, letra];
  const decisionRobo = (r) => {
    if (r.reg) return roboHtml(datosRobo, r.q, r.reg, (x) => (x === 'pillado' ? botonPeleaFin : botonVolver));
    const volver = TEXTOS_ROBO.volver.replace(/\.$/, '');
    return `${lecturaRobo(TEXTOS_ROBO.pregunta, [[volver, 'volver'], [opcionRobar(r.q), `robar-${r.q.id}`]], 'pregunta')}
      <div class="aventura-opciones">
        <button type="button" class="aventura-opcion" data-av-regresar data-av-ref="A"><span class="aventura-letra">A</span><span class="aventura-texto"><b>${esc(volver)}</b></span></button>
        ${botonRobar(r, 'B')}</div>`;
  };

  // ----- Mesa en vivo: lo que ven los jugadores del capítulo marcado (nunca notas del máster, ni lo que aún no ha pasado) -----
  const vidasBestias = new Map(); // «prefijo:escena:i» → { vida, maximo }, según lo va pintando cada ficha
  // Primer sitio libre cerca del punto: se prueba una lista cerrada de desplazamientos (nunca un bucle abierto)
  const DESPLAZOS = [0, 1, -1, 2, -2, 3, -3].flatMap((f) => [0, 1, -1, 2, -2, 3, -3].map((c) => [c * 7.5, f * 9]))
    .sort(([a, b], [c, d]) => Math.hypot(a, b) - Math.hypot(c, d));
  const hueco = (q, puestas) => {
    for (const [dx, dy] of DESPLAZOS) {
      const x = q.x + dx; const y = q.y + dy;
      if ((dx || dy) && (x < 3 || x > 97 || y < 4 || y > 96)) continue;
      if (!puestas.some((p) => Math.abs(p.x - x) < 7 && Math.abs(p.y - y) < 9)) return { x, y };
    }
    return q;
  };
  // El enigma de la escena para que cada jugador lo abra en su celular. El sello cambia al reiniciar el capítulo
  // (así se les devuelven los intentos)
  const claveSello = () => `${claveAventura()}:sello`;
  const enigmaJugadores = (en) => {
    let sello = leerGuardado(claveSello());
    if (!sello) { sello = Math.random().toString(36).slice(2, 8); guardar(claveSello(), sello); }
    return {
      id: en.id, sello, titulo: en.titulo ?? nombreEnigma(en.id), disponible: existeEnigma(en.id),
      origen: `${campanas[campana].nombre} · Capítulo ${ROMANOS[pagina - 1]}`,
      contexto: en.contexto ?? null, recompensa: en.recompensa ?? null, fallo: en.fallo ?? null,
      intentos: en.intentos ?? INTENTOS[en.id] ?? 3, tema: en.tema ?? TEMAS[en.id] ?? '', mensaje: en.mensaje ?? null, datos: en,
    };
  };
  const vistaJugadores = (e) => {
    const { st, sid, s, antesDelCombate, pregunta, visibles, extras } = vistaAventura(e);
    const regreso = st.pasos.at(-1).regreso;
    const botin = botinMapa(e, st);
    const conOpciones = !antesDelCombate && !s.sigue && !s.fin && !s.vuelve;
    const punto = (q) => (enEl(q) && mapaEsc(e, q) === mapaEsc(e, s) ? { x: q.x, y: q.y } : null);
    const r = roboDe(e, st);
    const enRobo = Boolean(r?.reg && r.reg.estado !== 'logrado'); // tirando o pillados: no hay otra cosa que decidir
    const ofrecidas = conOpciones && !enRobo ? [...visibles, ...extras] : [];
    // Letras sobre el mapa: copia exacta de dónde quedaron en el mapa del máster (con la línea hasta su sitio si se
    // apartaron). Mientras ese mapa aún no se ha medido (imagen cargando) se reparten con `hueco`
    const medidas = zonaLibro.querySelector('.aventura-mapa .plano-lienzo')?.letrasPuestas ?? [];
    const letras = [];
    for (const [o, letra] of ofrecidas) {
      const q = punto(enEl(o) ? o : e.escenas[o.va_a]);
      if (!q) continue;
      const m = medidas.find((x) => x.letra === letra && Math.abs(x.sitio.x - q.x) < 0.01 && Math.abs(x.sitio.y - q.y) < 0.01);
      letras.push(m ? { letra, x: m.x, y: m.y, ...(m.guia ? { sitio: q } : {}) } : { letra, ...hueco(q, letras) });
    }
    // Personajes presentes: los de la escena y, dentro de un encuentro, los que salieron al empezarlo mientras dure
    const presentes = s.pnj ?? (s.evento ? e.escenas[`${s.evento}.${e.eventos[s.evento].inicio}`]?.pnj : null) ?? [];
    return {
      letras,
      personajes: presentes.filter((id) => !(r?.reg?.estado === 'pillado' && id === r.q.id)).map((id) => listaPnj.find((x) => x.id === id)).filter(Boolean)
        .map((q) => fichaPnj(datosRobo, q)),
      capitulo: e.titulo, titulo: s.titulo, lugar: s.lugar,
      narracion: antesDelCombate ? s.narracion : regreso ? 'Estáis de vuelta aquí.' : s.combate ? s.despues : s.narracion,
      mapa: `mapas/imagenes/${mapaEsc(e, s)}.webp${V}`,
      aqui: punto(s), huellas: st.pasos.slice(0, -1).map((p) => punto(e.escenas[p.e])).filter(Boolean),
      pregunta: r && !r.reg && s.vuelve ? TEXTOS_ROBO.pregunta : conOpciones && !enRobo ? pregunta : null,
      opciones: [...(r && !r.reg && s.vuelve ? [{ letra: 'A', texto: TEXTOS_ROBO.volver.replace(/\.$/, '') }] : ofrecidas.map(([o, letra]) => ({ letra, texto: o.opcion }))),
        ...(r && !r.reg ? [{ letra: s.vuelve ? 'B' : LETRAS[ofrecidas.length], texto: opcionRobar(r.q) }] : [])],
      robo: r?.reg ? vistaRobo(datosRobo, r.q, r.reg) : null,
      // Durante el combate y justo después de ganarlo (para que sigan viendo el botín): vida, botín al caer y, si ya se
      // develó con «Ver qué lleva», lo que carga cada bestia
      bestias: r?.reg?.estado === 'pillado' ? [vistaPelea(r.q, vidasBestias.get(prefijoPelea(r)), datosRobo)] : s.combate && !regreso ? s.combate.enemigos.map((nombre, i) => {
        const b = bestiario.enemigos.find((x) => x.nombre === nombre);
        const pj = b ? null : listaPnj.find((x) => x.nombre === nombre);
        const v = vidasBestias.get(`${prefijoMesa()}:${sid}:${i}`);
        const objeto = (x) => ({ tipo: x.tipo, texto: x.texto, detalle: x.detalle ?? null, robado: Boolean(x.robado) });
        return { nombre, nivel: (b ?? pj)?.nivel ?? null, imagen: b ? `enemigos/imagenes/${b.id}.webp` : pj ? `pnj/imagenes/${pj.id}.webp` : null, vida: v?.vida ?? null, max: v?.maximo ?? null,
          botin: v?.botin ? objeto(v.botin) : null, lleva: v?.robo ? v.robo.map(objeto) : null,
          // Lo que los jugadores deben saber de la bestia: su daño de área (círculo rojo de la carta) y sus habilidades especiales
          ...((b ?? pj) ? golpesVista(bestiario.niveles.find((x) => x.nivel === (b ?? pj).nivel), b ? null : pj, b ?? pj) : { dano: null, area: null }),
          habilidades: habilidadesVista(b ?? pj) };
      }) : [],
      enigma: !antesDelCombate && s.enigma ? enigmaJugadores(s.enigma) : null,
      fin: Boolean(s.fin),
      // La Taberna de los jugadores se abre sola al acabar el capítulo
      taberna: false, // la taberna de los jugadores se abre en su propia página del libro, no en el mapa
      visita: visitaDe(),
      botin: e.eventos ? { monedas: botin.monedas, meta: MONEDAS_EVENTOS[pagina - 1], cofres: botin.cofres.size, total: e.cofres.length } : null,
    };
  };
  // Prólogo y epílogo: los jugadores ven el texto que se lee en voz alta (nada de villano ni ruta)
  const paginaSuelta = () => {
    const c = campanas[campana];
    if (c && enTabernaCap()) {
      const q = entreactoDe(c, pagina);
      const sala = salaActual();
      const texto = sala === 'historia' ? [q?.recuento, q?.cobro?.narracion] : sala === 'encuentro' ? [q?.encuentro?.narracion] : sala === 'denuncia' ? [q?.denuncia?.narracion] : [resumenTaberna()];
      return { campana: c, titulo: LUGARES[sala]?.nombre ?? 'La taberna', texto: texto.filter(Boolean).join(' ') };
    }
    if (!c || (pagina !== 0 && pagina !== ultima(c))) return null;
    return { campana: c, titulo: pagina === 0 ? 'Prólogo' : 'Epílogo', texto: pagina === 0 ? c.introduccion : c.epilogo };
  };
  const publicar = () => {
    if (!hayMaster() || campana === null || capituloEnMesa() !== claveAventura()) return;
    const suelta = paginaSuelta();
    const e = escenarioActual();
    if (suelta) publicarVista({ capitulo: suelta.campana.nombre, titulo: suelta.titulo, lugar: suelta.campana.gancho, narracion: suelta.texto, mapa: null, aqui: null, huellas: [], pregunta: null, opciones: [], bestias: [], enigma: null, fin: false, taberna: true, visita: visitaDe(), botin: null });
    else if (e?.escenas && zonaLibro.querySelector('[data-aventura]')) publicarVista(vistaJugadores(e));
  };
  let publicacion = null;
  const programarPublicacion = () => { clearTimeout(publicacion); publicacion = setTimeout(publicar, 60); };
  const botonMesa = (texto = 'Iniciar partida', enVivo = 'En vivo') => {
    if (!hayMaster()) return '';
    const puesto = capituloEnMesa() === claveAventura();
    return `<button type="button" class="aventura-boton aventura-en-vivo${puesto ? ' aventura-en-vivo-si' : ''}" data-av-mesa aria-pressed="${puesto}" title="${puesto ? 'Los jugadores lo ven (tocar para dejar de mostrar)' : 'Mostrar esto en los celulares de los jugadores'}">
      <i class="fa-solid fa-${puesto ? 'tower-broadcast' : 'play'}" aria-hidden="true"></i> ${puesto ? enVivo : texto}</button>`;
  };

  const esJefe = (s) => Boolean(s.combate?.jefe || s.combate?.antefinal);
  const tiposEscena = (s) => (esJefe(s) ? 'jefe' : s.combate ? 'combate' : s.enigma ? 'enigma' : s.fin ? 'fin' : s.evento ? 'extra' : 'evento');
  const ICONO_ESCENA = { jefe: 'crown', combate: 'khanda', enigma: 'puzzle-piece', fin: 'flag-checkered', evento: 'feather', extra: 'star' };
  // `jefes`: cuenta aparte el jefe final o el combate antefinal; no entran en los 4 obligatorios
  const combatesHechos = (e, st, jefes = false) => [...resueltas(e, st)].filter((id) => { const s = e.escenas[id]; return s.combate && !s.evento && esJefe(s) === jefes; }).length;

  // El rastro entra y sale de los edificios por sus puertas: `accesos` = [{ zona: [x1, y1, x2, y2], puertas: [[[x, y]…]] }]
  // (cada puerta es un tramo de fuera hacia dentro; se usa la que empieza más cerca del punto de fuera)
  const porPuertas = (puntos, accesos = []) => accesos.reduce((pts, { zona: [x1, y1, x2, y2], puertas }) => {
    const dentro = ([x, y]) => x >= x1 && x <= x2 && y >= y1 && y <= y2;
    return pts.flatMap((q, i) => {
      const p = pts[i - 1];
      if (!p || dentro(p) === dentro(q)) return [q];
      const fuera = dentro(p) ? q : p;
      const lejos = (t) => Math.hypot(t[0][0] - fuera[0], t[0][1] - fuera[1]);
      const tramo = puertas.reduce((a, b) => (lejos(b) < lejos(a) ? b : a));
      return [...(dentro(p) ? [...tramo].reverse() : tramo), q];
    });
  }, puntos);

  // Marcas del mapa: rastro recorrido, escena actual y adónde lleva cada opción
  const marcasAventura = (e, st, opciones = []) => {
    const actual = e.escenas[st.pasos.at(-1).e];
    const mm = mapaEsc(e, actual);
    const enEste = (q) => enEl(q) && mapaEsc(e, q) === mm;
    const pts = st.pasos.map((p) => e.escenas[p.e]).filter(enEste);
    const linea = pts.length > 1 ? `<svg class="aventura-rastro" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${porPuertas(pts.map((q) => [q.x, q.y]), e.accesos).map((q) => q.join(',')).join(' ')}"/></svg>` : '';
    const hechas = st.pasos.slice(0, -1).map((p) => e.escenas[p.e]).filter(enEste)
      .map((q) => `<span class="aventura-huella" style="${pos(q)}" title="${esc(q.titulo)}"></span>`).join('');
    const ops = destinosHtml(e, opciones, mm);
    const b = botinMapa(e, st);
    const delCapitulo = mm === e.mapa;
    return `${linea}${delCapitulo ? cofresHtml(e, b.cofres) : ''}${delCapitulo ? puntosHtml(e, b.hechos) : ''}${hechas}${ops}${enEste(actual) ? `<span class="aventura-aqui" style="${pos(actual)}" title="Estáis aquí: ${esc(actual.titulo)}"><i class="fa-solid fa-${ICONO_ESCENA[tiposEscena(actual)]}"></i></span>` : ''}`;
  };

  // La pregunta y las opciones que se ven ahora, para leer en voz alta (audio de la pregunta y de cada opción, seguidos)
  const lecturaDecision = (e, s, pregunta, visibles) => {
    const ap = s.audio_pregunta ?? (typeof s.opciones === 'string' ? e.opciones_comunes?.[s.opciones]?.audio_pregunta : null);
    const rutas = [ap, ...visibles.map(([o]) => o.audio)].filter(Boolean).map((r) => new URL(r + V, RAIZ).href);
    return `<details class="lectura lectura-plegable aventura-lectura-decision"${abiertas.has(claveLectura(`d:${pregunta}`)) ? ' open' : ''} data-lectura="${esc(claveLectura(`d:${pregunta}`))}">
      <summary class="lectura-cabecera"><span><i class="fa-solid fa-signs-post"></i> Leer las opciones en voz alta</span>${rutas.length ? MEDALLON(rutas.join('|')) : ''}<i class="lectura-flecha fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
      <p class="aventura-pregunta">${esc(pregunta)}</p>
      <ol class="aventura-lecturas">${visibles.map(([o, letra]) => `<li${o.id || o.especial ? ' class="aventura-lectura-extra"' : ''}><b>${letra}.</b> ${esc(o.lectura ?? o.opcion)}</li>`).join('')}</ol></details>`;
  };

  // Estado que se ve ahora (escena, opciones visibles con su letra, estados activos): lo comparten la carta, el mapa pequeño y el plano ampliado
  const vistaAventura = (e) => {
    const st = estadoAventura(e);
    const sid = st.pasos.at(-1).e;
    const s = e.escenas[sid];
    const m = marcasDe(e, st.pasos);
    const antesDelCombate = s.combate && st.fase === 0;
    const { pregunta, lista } = opcionesEscena(e, s);
    const destinos = new Set();
    const visibles = lista.map((o, i) => [o, i]).filter(([o]) => opcionVisible(o, m) && !(o.comun && destinos.has(o.va_a)) && destinos.add(o.va_a))
      .sort(([p], [q]) => Boolean(p.especial) - Boolean(q.especial)).map(([o, i], n) => [o, LETRAS[n], i]);
    // lo que marca una escena de combate no se anuncia hasta ganarlo
    const sabidas = antesDelCombate ? marcasDe(e, st.pasos.slice(0, -1)) : m;
    const estados = Object.entries(e.estados ?? {}).filter(([k]) => sabidas.has(k));
    const extras = antesDelCombate ? [] : eventosDe(e, sid, m, pillados(st)).map((o, n) => [o, LETRAS[visibles.length + n], o.id]);
    const enMapa = antesDelCombate || s.sigue || s.fin || s.vuelve ? [] : [...visibles, ...extras];
    return { st, sid, s, antesDelCombate, pregunta, visibles, extras, estados, marcas: marcasAventura(e, st, enMapa) };
  };
  const estadosHtml = (estados) => (estados.length ? `<ul class="aventura-estados">${estados.map(([, v]) => `<li><i class="fa-solid fa-${esc(v.icono ?? 'circle-info')}"></i> ${esc(v.texto)}</li>`).join('')}</ul>` : '');

  const extrasHtml = (lista, icono, titulo) => (lista.length ? `<p class="aventura-extras-titulo"><i class="fa-solid fa-${icono}"></i> ${titulo}</p>
            <div class="aventura-opciones">${lista.map(([o, letra, i]) => `<button type="button" class="aventura-opcion aventura-extra" ${o.id ? `data-av-evento="${esc(o.id)}"` : `data-av-opcion="${i}"`} data-av-ref="${letra}">
              <span class="aventura-letra">${letra}</span><span class="aventura-texto"><b>${esc(o.emoji ?? '')} ${esc(o.opcion)}</b>${!o.id && o.nota ? `<small>${esc(o.nota)}</small>` : ''}</span></button>`).join('')}</div>` : '');

  // La lista de puntos y cofres bajo el mapa ocupa mucho: va recogida y solo se queda abierta si el máster la abre
  document.addEventListener('toggle', (ev) => { const k = ev.target.dataset?.lectura; if (k !== undefined) (ev.target.open ? abiertas.add(k) : abiertas.delete(k)); }, true);
  let puntosAbiertos = false;
  zonaLibro.addEventListener('toggle', (ev) => { if (ev.target.matches?.('.aventura-puntos')) puntosAbiertos = ev.target.open; }, true);
  const puntosDesplegable = (lista) => (lista ? `<details class="aventura-puntos"${puntosAbiertos ? ' open' : ''}><summary><i class="fa-solid fa-list" aria-hidden="true"></i> Puntos y cofres del mapa</summary>${lista}</details>` : '');

  const aventuraHtml = (e) => {
    const { st, sid, s, antesDelCombate, pregunta, visibles, extras, estados, marcas } = vistaAventura(e);
    const robo = roboDe(e, st);
    const letraRobo = LETRAS[visibles.length + extras.length];
    const ofrecerRobo = Boolean(robo && !robo.reg && !s.vuelve);
    const botin = botinMapa(e, st);
    const regreso = st.pasos.at(-1).regreso;
    const prev = st.pasos.at(-2);
    const sPrev = prev ? e.escenas[prev.e] : null;
    const opPrev = sPrev && prev.o >= 0 ? opcionesEscena(e, sPrev).lista[prev.o] : null;
    const nota = (t, clase = '') => (t ? `<p class="aventura-nota ${clase}"><i class="fa-solid fa-hat-wizard"></i> <b>Para el máster:</b> ${esc(t)}</p>` : '');

    let cuerpo;
    if (antesDelCombate) {
      const como = opPrev?.nota ?? (sPrev?.sigue === sid ? sPrev.master : null);
      cuerpo = `${lectura(s.narracion, s.audio)}${pnjHtml(s)}
        ${como ? `<p class="aventura-nota aventura-como"><i class="fa-solid fa-route"></i> <b>Cómo empieza:</b> ${esc(como)}</p>` : ''}
        ${nota(s.master)}
        <div class="aventura-combate">
          <p><i class="fa-solid fa-khanda"></i> <b>${enemigosHtml(s.combate.enemigos)}</b></p>
          ${s.combate.nota ? `<p>${esc(s.combate.nota)}</p>` : ''}
          ${s.combate.despliegue ? `<p><i class="fa-solid fa-chess-board"></i> <b>Despliegue:</b> ${esc(s.combate.despliegue)}</p>` : ''}
          <p class="aventura-mesa-aviso"><i class="fa-solid fa-arrow-down"></i> Debajo del mapa tenéis las cartas de ${s.combate.enemigos.length > 1 ? 'las bestias' : 'la bestia'}: vida, botín y lo que se puede robar.</p>
          ${s.combate.derrota ? '<p class="aventura-mesa-aviso"><i class="fa-solid fa-skull"></i> Este combate no se puede ganar: termina cuando todos los héroes están KO.</p>' : ''}
          <button type="button" class="aventura-ganado" data-av-ganado>${s.combate.derrota ? '<i class="fa-solid fa-bed"></i> Todos caídos (KO): ¿qué pasa después?' : '<i class="fa-solid fa-trophy"></i> Combate ganado: ¿qué pasa después?'}</button>
        </div>`;
    } else {
      const decision = s.fin && e.excursion
        ? `<div class="aventura-fin"><p class="aventura-nota"><i class="fa-solid fa-beer-mug-empty"></i> <b>De vuelta en la taberna.</b> La visita ha terminado.</p>
            <button type="button" class="aventura-ganado" data-av-excursion-fin><i class="fa-solid fa-beer-mug-empty"></i> Volver a la taberna</button></div>`
        : s.fin && (e.solo_jefe || e.final)
        ? `<div class="aventura-fin"><p class="aventura-nota"><i class="fa-solid fa-flag-checkered"></i> <b>Fin de la campaña.</b></p>
            <button type="button" class="aventura-ganado" data-pagina="${pagina + 1}"><i class="fa-solid fa-book-open"></i> Ir al epílogo</button></div>`
        : s.fin && e.eventos
        ? `<div class="aventura-fin"><p class="aventura-nota"><i class="fa-solid fa-beer-mug-empty"></i> <b>De vuelta en la taberna:</b> en este mapa habéis sacado <b>${botin.monedas}</b> monedas de eventos y <b>${botin.cofres.size} de ${e.cofres.length}</b> cofres. Aquí no se regala nada: lo que no encontrasteis se queda atrás. Los caídos vuelven con 1 PV y cada héroe compra al tabernero. La vida solo se recupera comiendo.</p>
            ${pagina < campanas[campana].escenarios.length ? `<button type="button" class="aventura-ganado" data-av-taberna><i class="fa-solid fa-beer-mug-empty"></i> Ir a la taberna</button>` : ''}</div>`
        : s.vuelve
        ? (robo ? decisionRobo(robo) : botonVolver)
        : robo?.reg && robo.reg.estado !== 'logrado' // tirando o pillados: nada más hasta resolverlo
        ? roboHtml(datosRobo, robo.q, robo.reg, () => botonPeleaFin)
        : s.fin
        ? `<div class="aventura-fin"><p class="aventura-nota"><i class="fa-solid fa-beer-mug-empty"></i> <b>De vuelta en la taberna:</b> aquí no se dan monedas. El equipo ${cofresDelMapa(e) ? 'abre los cofres del mapa que le queden sin abrir' : 'abre los 4 cofres'}, los caídos vuelven con 1 PV y cada héroe compra al tabernero. La vida solo se recupera comiendo.</p>
            ${pagina < campanas[campana].escenarios.length ? `<button type="button" class="aventura-ganado" data-av-taberna><i class="fa-solid fa-beer-mug-empty"></i> Ir a la taberna</button>` : ''}</div>`
        : s.sigue
          ? `<button type="button" class="aventura-ganado" data-av-sigue>${e.escenas[s.sigue]?.combate ? '<i class="fa-solid fa-khanda"></i> ¡Al combate!' : '<i class="fa-solid fa-arrow-right"></i> Continuar'}</button>`
          : `${robo?.reg ? roboHtml(datosRobo, robo.q, robo.reg, () => '') : ''}
            ${lecturaDecision(e, s, pregunta, [...visibles, ...extras, ...(ofrecerRobo ? [opcionLectura(robo, letraRobo)] : [])])}
            <div class="aventura-opciones">${visibles.filter(([o]) => !o.especial).map(([o, letra, i]) => `<button type="button" class="aventura-opcion" data-av-opcion="${i}" data-av-ref="${letra}">
              <span class="aventura-letra">${letra}</span><span class="aventura-texto"><b>${esc(o.opcion)}</b>${o.nota ? `<small>${esc(o.nota)}</small>` : ''}</span></button>`).join('')}</div>
            ${extrasHtml([...visibles.filter(([o]) => o.especial), ...extras.filter(([o]) => !o.recordado)], 'star', 'Además, si queréis')}
            ${extrasHtml(extras.filter(([o]) => o.recordado), 'clock-rotate-left', 'Lugares que dejasteis pendientes (podéis volver)')}
            ${ofrecerRobo ? `<div class="aventura-opciones aventura-robar">${botonRobar(robo, letraRobo)}</div>` : ''}`;
      cuerpo = `${regreso ? `<p class="aventura-tras"><i class="fa-solid fa-rotate-left"></i> Estáis de vuelta aquí. ¿Qué hacéis ahora?</p>`
        : s.combate ? `<p class="aventura-tras"><i class="fa-solid fa-${s.combate.derrota ? 'bed' : 'trophy'}"></i> ${s.combate.derrota ? 'Todos caídos' : 'Tras el combate'}</p>${lectura(s.despues, s.audio_despues)}${botinHtml(e, s)}${nota(s.master_despues)}`
        : `${lectura(s.narracion, s.audio)}${pnjHtml(s)}${botinHtml(e, s)}${nota(s.master)}`}
        ${s.enigma ? `<div class="aventura-enigma"><p><i class="fa-solid fa-puzzle-piece"></i> <b>Enigma${s.enigma.opcional ? ' opcional' : ''}: ${esc(s.enigma.titulo ?? nombreEnigma(s.enigma.id))}</b> <small>(${esc(nombreEnigma(s.enigma.id) || s.enigma.id)})</small></p>
          ${botonEnigma(s.enigma.id, `data-enigma-escena="${esc(sid)}"`)}</div>` : ''}
        ${decision}`;
    }

    return `<div class="aventura-barra">
        <button type="button" class="aventura-boton" data-av-atras${st.pasos.length === 1 && !(s.combate && st.fase === 1) ? ' disabled' : ''} title="Volver a la escena anterior (←)"><i class="fa-solid fa-arrow-left"></i> Atrás</button>
        <ol class="aventura-migas" aria-label="Escenas recorridas">${st.pasos.map((p, i) => `<li><button type="button" data-av-volver="${i}"${i === st.pasos.length - 1 ? ' aria-current="step"' : ''} title="${esc(e.escenas[p.e].titulo)}"><i class="fa-solid fa-${ICONO_ESCENA[tiposEscena(e.escenas[p.e])]}"></i> ${esc(corto(e.escenas[p.e].titulo, 22))}</button></li>`).join('')}</ol>
        <span class="aventura-contador" title="Combates obligatorios ganados">${e.solo_jefe ? `<i class="fa-solid fa-crown"></i> ${combatesHechos(e, st, true)}/1` : `<i class="fa-solid fa-khanda"></i> ${combatesHechos(e, st)}/${e.combates ?? 4}${combatesHechos(e, st, true) ? ' <i class="fa-solid fa-crown"></i>' : ''}`}</span>
        ${e.eventos ? `<span class="aventura-botin" title="Monedas de eventos sacadas en este mapa (meta: ${MONEDAS_EVENTOS[pagina - 1]})">🪙 ${botin.monedas}/${MONEDAS_EVENTOS[pagina - 1]}</span><span class="aventura-botin" title="Cofres abiertos">🧰 ${botin.cofres.size}/${e.cofres.length}</span>` : ''}
        <button type="button" class="aventura-boton" data-av-reiniciar title="Empezar el capítulo de nuevo"><i class="fa-solid fa-rotate-left"></i></button>
        ${botonMesa()}
      </div>
      <div class="aventura-escenario">
        <div class="aventura-lado">
          <button type="button" class="aventura-mapa" data-ver-paso="-1" aria-label="Ampliar el plano"><span class="plano-lienzo"><img src="${img(mapaEsc(e, s))}" alt="">${marcas}</span></button>
          ${estadosHtml(estados)}
          ${puntosDesplegable(puntosLeyenda(e, true, botin.cofres, botin.hechos))}
        </div>
        <article class="aventura-carta" aria-live="polite">
          <header class="aventura-cabecera"><span class="aventura-tipo ${tiposEscena(s)}"><i class="fa-solid fa-${ICONO_ESCENA[tiposEscena(s)]}"></i></span>
            <div><p class="aventura-lugar"><i class="fa-solid fa-location-dot"></i> ${esc(s.lugar)}</p><h4>${esc(s.titulo)}</h4></div></header>
          ${cuerpo}
        </article>
      </div>
      ${antesDelCombate ? mesaHtml(s) : ''}
      ${robo?.reg?.estado === 'pillado' ? '<div data-robo-pelea></div>' : ''}`;
  };

  // Personajes del juego que aparecen en una escena (`pnj`: ids de pnj/pnj.json): solo el retrato; su saludo de la pestaña PNJ
  // es de taberna y chocaría con la situación en la que se le encuentra aquí
  const RAIZ_PNJ = new URL('../pnj/', RAIZ);
  const pnjHtml = (s) => (s.pnj ?? []).map((id) => listaPnj.find((x) => x.id === id)).filter(Boolean).map((q) => `<figure class="aventura-pnj-ficha">
      <img src="${new URL(`imagenes/${q.id}.webp`, RAIZ_PNJ).href}" alt="${esc(q.nombre)}" loading="lazy">
      <figcaption><b>${esc(q.nombre)}</b><small>${esc(q.oficio)} · Nivel ${q.nivel}</small></figcaption>
      </figure>`).join('');
  const botinHtml = (e, s) => {
    const c = (e.cofres ?? []).find((x) => x.id === s.cofre);
    return `${s.monedas ? `<p class="aventura-cambio ${s.monedas > 0 ? 'gana' : 'pierde'}">🪙 ${s.monedas > 0 ? 'Ganáis' : 'Perdéis'} ${Math.abs(s.monedas)} ${Math.abs(s.monedas) === 1 ? 'moneda' : 'monedas'}</p>` : ''}
      ${c ? `<p class="aventura-cambio gana">🧰 ${c.cantidad > 1 ? `${c.cantidad} cofres de nivel ${esc(c.nivel)}: abridlos ahora` : `Cofre de nivel ${esc(c.nivel)}: abridlo ahora`} en la pestaña Cofres</p>` : ''}`;
  };

  // Guía del máster: todas las escenas, para preparar la sesión
  const guiaAventura = (e) => `<details class="aventura-guia"><summary><i class="fa-solid fa-book"></i> Guía del máster: las ${Object.values(e.escenas).filter((s) => !s.evento).length} escenas del capítulo${e.eventos ? ` y ${Object.keys(e.eventos).length} eventos opcionales` : ''}</summary>
    ${e.geografia ? `<p class="aventura-geografia"><i class="fa-solid fa-map"></i> <b>Cómo es el mapa:</b> ${esc(e.geografia)}</p>` : ''}
    <ol>${Object.entries(e.escenas).map(([id, s]) => {
      const { lista } = opcionesEscena(e, s);
      const destinos = s.fin ? 'Fin del capítulo' : s.vuelve ? '↩ Vuelve a la escena de la que salisteis' : s.sigue ? `→ ${e.escenas[s.sigue]?.titulo}` : [...new Set(lista.map((o) => `${o.opcion} → ${e.escenas[o.va_a]?.titulo ?? '¿?'}`))].join(' · ');
      return `<li><b><i class="fa-solid fa-${ICONO_ESCENA[tiposEscena(s)]}"></i> ${s.evento ? `${esc(e.eventos[s.evento].emoji ?? '')} ` : ''}${esc(s.titulo)}</b> <small>(${esc(s.lugar)})</small>${s.combate ? ` — <i>${enemigosHtml(s.combate.enemigos)}</i>` : ''}<br><small>${esc(destinos)}</small></li>`;
    }).join('')}</ol></details>`;

  // Cada momento del libro es su propia visita a la taberna
  // La taberna de después de cada capítulo es su propia página (sin mapa ni escenas): cada una es una visita aparte
  const baseVisita = () => `${campanas[campana]?.id ?? campana}:${pagina}`;
  const visitaDe = () => `${baseVisita()}${enExcursion() ? ':visita' : enTabernaCap() ? ':taberna' : ''}`;
  const abrirTaberna = () => zonaLibro.querySelectorAll('[data-taberna-pnj]').forEach((hueco) => montarTaberna(hueco, visitaDe()));

  let direccion = 'adelante';
  // Quienes se encuentran por el camino y acaban bien (`taberna` del evento: escenas de «los salvan», «los ayudan»…) pasan a la
  // taberna tras ese capítulo, salvo los que les pilló robando o los que mataron. Se guarda por capítulo y lo lee la taberna.
  const claveEncontrados = () => `taberna:tienda:encontrados:${campanas[campana]?.id ?? campana}:${pagina}${delGrupo()}`;
  const registrarEncontrados = (e) => {
    if (!e?.eventos) return;
    const st = estadoAventura(e);
    const vistas = new Set(st.pasos.map((p) => p.e));
    const malos = pillados(st);
    const ids = Object.entries(e.eventos).filter(([id, v]) => (v.taberna ?? []).some((x) => vistas.has(`${id}.${x}`)))
      .map(([, v]) => v.escenas[v.inicio].pnj?.[0]).filter((id) => id && !malos.has(id));
    if (ids.length) guardar(claveEncontrados(), ids); else olvidar(claveEncontrados());
  };
  const dibujarAventura = () => {
    const e = escenarioActual();
    const caja = zonaLibro.querySelector('[data-aventura]');
    if (!e?.escenas || !caja) return;
    caja.innerHTML = aventuraHtml(e);
    registrarEncontrados(e);
    const { sid, s } = vistaAventura(e);
    montarMesa(caja, sid, s);
    abrirTaberna();
    const r = roboDe(e, estadoAventura(e));
    if (r?.reg?.estado === 'pillado') montarPelea(caja.querySelector('[data-robo-pelea]'), datosRobo, r.q, { prefijo: prefijoPelea(r), alPintar: (v) => { vidasBestias.set(prefijoPelea(r), v); registrarPelea(r.q.id, baseVisita(), v); programarPublicacion(); } });
    vigilarLetras(caja);
    programarPublicacion();
    const carta = caja.querySelector('.aventura-carta');
    if (!sinMovimiento()) carta.classList.add(`aventura-entra-${direccion}`);
    caja.querySelector('.aventura-migas [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  // Acciones de la aventura; devuelve true si el botón era suyo
  const atenderAventura = (b) => {
    if (b.dataset.avMesa !== undefined) { ponerEnMesa(capituloEnMesa() === claveAventura() ? null : claveAventura()); redibujarMesa(); return true; }
    const e = escenarioActual();
    if (!e?.escenas || !b.closest('[data-aventura]')) return false;
    const st = estadoAventura(e);
    const actual = st.pasos.at(-1);
    const s = e.escenas[actual.e];
    const ir = (o, destino) => { actual.o = o; st.pasos.push({ e: destino, o: null }); st.fase = 0; direccion = 'adelante'; };
    const d = b.dataset;
    if (d.avRobar !== undefined || d.robo !== undefined) {
      const r = roboDe(e, st);
      if (!r) return true;
      const todos = robos();
      const nuevo = d.avRobar !== undefined ? { estado: 'tirando', sid: r.sid, paso: r.paso } : atenderRobo(datosRobo, r.q, r.reg, d.robo);
      if (d.robo === 'repetir') olvidarPelea(prefijoPelea(r));
      if (nuevo) todos[r.q.id] = nuevo; else delete todos[r.q.id];
      guardar(claveRobos(), todos);
      direccion = 'adelante';
      dibujarAventura();
      enfocarAventura();
      return true;
    }
    if (d.avOpcion !== undefined) { const o = opcionesEscena(e, s).lista[Number(d.avOpcion)]; if (!e.escenas[o?.va_a]) return true; ir(Number(d.avOpcion), o.va_a); }
    else if (d.avSigue !== undefined) ir(-1, s.sigue);
    else if (d.avEvento !== undefined) { const v = e.eventos?.[d.avEvento]; if (!v) return true; ir(-2, `${d.avEvento}.${v.inicio}`); }
    else if (d.avRegresar !== undefined) {
      const origen = st.pasos.findLast((p) => !e.escenas[p.e].evento)?.e;
      if (!origen) return true;
      actual.o = -3; st.pasos.push({ e: origen, o: null, regreso: true }); st.fase = e.escenas[origen].combate ? 1 : 0; direccion = 'adelante';
    }
    else if (d.avGanado !== undefined) { st.fase = 1; direccion = 'adelante'; }
    else if (d.avAtras !== undefined) {
      if (s.combate && st.fase === 1 && !actual.regreso) st.fase = 0;
      else if (st.pasos.length > 1) { st.pasos.pop(); st.pasos.at(-1).o = null; st.fase = e.escenas[st.pasos.at(-1).e].combate ? 1 : 0; }
      direccion = 'atras';
    } else if (d.avVolver !== undefined) {
      const i = Number(d.avVolver);
      if (i === st.pasos.length - 1) return true;
      st.pasos = st.pasos.slice(0, i + 1); st.pasos.at(-1).o = null; st.fase = e.escenas[st.pasos.at(-1).e].combate ? 1 : 0;
      direccion = 'atras';
    } else if (d.avReiniciar !== undefined) { olvidar(claveAventura()); olvidar(claveSello()); olvidar(claveRobos()); if (!enExcursion()) { olvidar(claveTaberna()); olvidar(claveEncontrados()); } olvidarMesa(); olvidarVisita(visitaDe()); if (!enExcursion()) olvidarVisita(baseVisita()); direccion = 'atras'; dibujarAventura(); enfocarAventura(); return true; }
    else return false;
    guardarAventura(st);
    dibujarAventura();
    enfocarAventura();
    return true;
  };
  const enfocarAventura = () => {
    const caja = zonaLibro.querySelector('[data-aventura]');
    if (!caja) return;
    if (caja.getBoundingClientRect().top < 0) caja.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' });
    caja.querySelector('.aventura-carta .aventura-opcion, .aventura-carta .aventura-ganado, .aventura-carta button')?.focus({ preventScroll: true });
  };

  const paginaEnVivo = () => (hayMaster() ? `<div class="libro-en-vivo">${botonMesa(pagina === 0 ? 'Iniciar partida' : 'Mostrar a los jugadores', 'En vivo: los jugadores lo ven')}</div>` : '');
  // Tras tocar el botón o cambiar de grupo: en prólogo y epílogo se repinta la página; en un capítulo, solo la aventura
  const redibujarMesa = () => {
    if (!paginaSuelta()) return dibujarAventura();
    const caja = zonaLibro.querySelector('[data-en-vivo]');
    if (caja) caja.innerHTML = paginaEnVivo();
    programarPublicacion();
  };

  const prologo = (c) => `<section class="capitulo-seccion"><h3 class="libro-titulo-pagina">Prólogo</h3><div data-en-vivo>${paginaEnVivo()}</div>${lectura(c.introduccion, c.audio_introduccion)}
    ${HUECO_TABERNA}
    ${c.villano ? `<div class="libro-villano"><i class="fa-solid fa-skull"></i><div><small>Jefe final${NIVEL_BESTIA[c.villano.bestia] ? ` · nivel ${NIVEL_BESTIA[c.villano.bestia]}` : ''}</small><b>${esc(c.villano.nombre)}</b><p>${esc(c.villano.descripcion)}</p></div></div>` : ''}
    ${c.villano?.lugarteniente ? `<div class="libro-villano libro-lugarteniente"><i class="fa-solid fa-crown"></i><div><small>En las sombras · nivel 6</small><b>${esc(c.villano.lugarteniente.nombre)}</b><p>${esc(c.villano.lugarteniente.descripcion)}</p></div></div>` : ''}
    <h4>La ruta</h4><ol class="libro-ruta">${c.escenarios.map((e, i) => `<li><button type="button" data-pagina="${i + 1}">
      <img src="${img(e.mapa)}" alt="" loading="lazy"><span><small>${c.final ? 'Gran final' : `Capítulo ${ROMANOS[i]}`} · ${esc(mapaDe[e.mapa]?.nombre)}</small><b>${esc(e.titulo)}</b>
      ${c.final ? '<span class="nivel nivel-7">Nivel 7</span>' : e.final ? '<span class="nivel nivel-7">Batalla final</span>' : e.solo_jefe ? `<span class="nivel nivel-${NIVEL_BESTIA[c.villano?.bestia] ?? 6}">Batalla final</span>` : `<span class="nivel nivel-${i + 1}">Nivel ${i + 1}–${i + 2}</span>`}</span></button></li>`).join('')}</ol></section>`;

  const resumenTaberna = () => {
    const e = escenarioActual();
    if (!e?.escenas) return '';
    const b = botinMapa(e, estadoAventura(e));
    return e.eventos
      ? `De vuelta en la taberna. En este mapa habéis sacado ${b.monedas} monedas de eventos y ${b.cofres.size} de ${e.cofres.length} cofres. Aquí no se regala nada. Los caídos vuelven con 1 PV y cada héroe compra al tabernero. La vida solo se recupera comiendo.`
      : 'De vuelta en la taberna. Los caídos vuelven con 1 PV y cada héroe compra al tabernero. La vida solo se recupera comiendo.';
  };
  const paginaTaberna = (c, i) => {
    const q = entreactoDe(c, pagina);
    const sala = lugaresDe(q).includes(salaActual()) ? salaActual() : null;
    return `<section class="capitulo-seccion"><h3 class="libro-titulo-pagina"><i class="fa-solid fa-beer-mug-empty"></i> La taberna</h3>
    <p class="capitulo-num">Después del capítulo ${ROMANOS[i]} · ${esc(c.escenarios[i].titulo)}</p><div data-en-vivo>${paginaEnVivo()}</div>
    ${sala ? lugarHtml(sala, q) : `<p class="aventura-nota"><i class="fa-solid fa-beer-mug-empty"></i> ${esc(resumenTaberna())}</p>${menuTaberna(q)}
    <div class="aventura-fin"><button type="button" class="aventura-ganado" data-pagina="${pagina + 1}"><i class="fa-solid fa-book-open"></i> Ir al capítulo ${ROMANOS[pagina]}</button>
      <button type="button" class="aventura-boton" data-av-sin-taberna><i class="fa-solid fa-arrow-left"></i> Volver al capítulo</button></div>`}</section>`;
  };
  // El epílogo acaba en la taberna: el texto y el mismo menú de lugares que los entreactos (sin «La historia hasta aquí»)
  const epilogo = (c) => {
    const sala = lugaresDe(null).includes(salaActual()) ? salaActual() : null;
    return `<section class="capitulo-seccion"><h3 class="libro-titulo-pagina">${sala ? '<i class="fa-solid fa-beer-mug-empty"></i> La taberna' : 'Epílogo'}</h3><div data-en-vivo>${paginaEnVivo()}</div>
    ${sala ? lugarHtml(sala, null) : `${lectura(c.epilogo, c.audio_epilogo)}
    <p class="aventura-nota"><i class="fa-solid fa-beer-mug-empty"></i> <b>De vuelta en la taberna.</b> La aventura ha terminado: elegid a dónde vais.</p>${menuTaberna(null)}`}</section>`;
  };

  const etiquetaPagina = (c, i) => (i === 0 ? 'Prólogo' : i === ultima(c) ? 'Epílogo' : c.final ? 'Gran final' : `Capítulo ${ROMANOS[i - 1]}`);

  function dibujarLibro() {
    barraAlHogar();
    if (campana === null) { zonaLibro.innerHTML = portada(); return; }
    const c = campanas[campana];
    const cuerpo = pagina === 0 ? prologo(c) : pagina === ultima(c) ? epilogo(c) : enExcursion() ? capitulo(c, pagina - 1, escenarioActual()) : enTabernaCap() ? paginaTaberna(c, pagina - 1) : capitulo(c, pagina - 1);
    zonaLibro.innerHTML = `<article class="libro">
      <header class="libro-cabecera"><button type="button" class="libro-volver" data-cerrar-campana><i class="fa-solid fa-arrow-left"></i> Todas las campañas</button>
        <h2>${esc(c.nombre)}</h2><p>${esc(c.gancho)}</p>${indice(c)}</header>
      <div class="libro-pagina">${cuerpo}</div>
      <footer class="libro-pie">
        <button type="button" data-pagina="${pagina - 1}"${pagina === 0 ? ' disabled' : ''}>‹ ${pagina > 0 ? etiquetaPagina(c, pagina - 1) : ''}</button>
        <span>${etiquetaPagina(c, pagina)}</span>
        <button type="button" data-pagina="${pagina + 1}"${pagina === ultima(c) ? ' disabled' : ''}>${pagina < ultima(c) ? etiquetaPagina(c, pagina + 1) : ''} ›</button>
      </footer></article>`;
    if (pagina > 0 && pagina < ultima(c) && !enTabernaCap()) ajustarRutas(zonaLibro, escenarioActual()?.plano?.ruta);
    direccion = 'adelante';
    dibujarAventura();
    programarPublicacion();
    barraAlLibro();
    revelarLugares();
    abrirTaberna();
  }

  const modoMesa = () => `${hayMaster()}:${grupoActivo()}`;
  let modo = modoMesa();
  zonaLibro.addEventListener('letras-puestas', () => programarPublicacion());
  suscribirSala(() => { if (modoMesa() !== modo) { modo = modoMesa(); redibujarMesa(); } });

  // ---------- Catálogo de mapas ----------
  let filtro = 'todos';
  const usos = (id) => campanas.flatMap((c, ci) => c.escenarios.map((e, ei) => (e.mapa === id ? { ci, ei, c } : null)).filter(Boolean));

  function dibujarCatalogo() {
    document.getElementById('mapas-filtros').innerHTML = [['todos', 'Todos'], ...Object.entries(ambientes)]
      .map(([k, t]) => `<button type="button" data-filtro="${k}"${k === filtro ? ' class="activo"' : ''}>${esc(t)}</button>`).join('');
    zonaCatalogo.innerHTML = mapas.filter((m) => filtro === 'todos' || m.ambiente === filtro).map((m) => `<button type="button" class="mapa-ficha" data-ver-mapa="${m.id}">
      <img src="${img(m.id)}" alt="${esc(m.nombre)}" loading="lazy"><b>${esc(m.nombre)}</b><small>${esc(m.resumen)}</small>
      <span class="ficha-campanas">${usos(m.id).map((u) => `<i class="fa-solid fa-book-open"></i> ${esc(u.c.nombre)}`).join('<br>')}</span></button>`).join('');
  }

  // ---------- Visor de un mapa ----------
  const visor = document.createElement('dialog');
  visor.className = 'mapa-visor mapas-zona';
  document.body.append(visor);
  const verMapa = (id) => {
    const m = mapaDe[id];
    visor.innerHTML = `<button type="button" class="mapa-visor-cerrar" data-visor="cerrar" aria-label="Cerrar">✕</button>
      <img src="${img(m.id)}" alt="${esc(m.nombre)}"><h3>${esc(m.nombre)}</h3>${audio(m.narracion)}
      <p class="mapa-visor-desc">${esc(m.descripcion ?? m.resumen)}</p>
      ${m.elementos?.length ? `<ul class="mapa-visor-elementos">${m.elementos.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${usos(id).length ? `<div class="mapa-visor-usos">${usos(id).map((u) => `<button type="button" data-ir-capitulo="${u.ci},${u.ei}"><i class="fa-solid fa-book-open"></i> ${esc(u.c.nombre)} · ${u.c.final ? 'Gran final' : `Capítulo ${ROMANOS[u.ei]}`}</button>`).join('')}</div>` : ''}`;
    if (!visor.open) visor.showModal();
  };

  // ---------- Plano de un capítulo (por capas) ----------
  const plano = document.createElement('dialog');
  plano.className = 'plano-visor mapas-zona';
  plano.setAttribute('aria-label', 'Plano del capítulo');
  document.body.append(plano);
  let capaPlano = 'general';
  // Marcas del capítulo de esta taberna que la visita necesita (`hereda`), p. ej. «libro-mago»
  const marcasPrevias = (v) => {
    const cap = campanas[campana]?.escenarios[pagina - 1];
    const g = leerGuardado(`${raizCap()}:aventura${delGrupo()}`);
    if (!cap?.escenas || !v.hereda?.length || !g || !Array.isArray(g.pasos) || !g.pasos.every((x) => cap.escenas[x?.e])) return [];
    const m = marcasDe(cap, g.pasos);
    return v.hereda.filter((x) => m.has(x));
  };
  // Al volver de la caza de la banda se anota en el tablón cómo acabó (lo atiende buscados.js): cazada (derrotó a los cinco) o pacto
  const anotarCaza = () => {
    const v = visitaActiva();
    if (!v?.desde_cartel) return;
    let pasos = [];
    try { pasos = JSON.parse(localStorage.getItem(claveAventura()))?.pasos ?? []; } catch {}
    const resultado = pasos.some((x) => x.e === 'liberados') ? 'cazada' : pasos.some((x) => x.e === 'abandonados') ? 'cazada-sin-liberar' : pasos.some((x) => x.e === 'quedarse') ? 'cazada-con-monedas' : pasos.some((x) => x.e === 'pacto') ? 'aceptar' : null;
    if (resultado) document.dispatchEvent(new CustomEvent('caza:resultado', { detail: { caza: v.desde_cartel, resultado, grupo: delGrupo() } }));
  };
  // El cartel del tablón abre su visita en el libro (si no hay libro delante, nadie lo atiende y el tablón sigue con su versión corta)
  document.addEventListener('caza:visita', (ev) => {
    const v = enTabernaCap() && visitasDe(entreactoDe(campanas[campana], pagina)).find((x) => x.desde_cartel === ev.detail.caza);
    if (!v) return;
    ev.detail.manejado = true;
    olvidar(claveSala());
    guardar(claveExcursion(), v.id);
    direccion = 'adelante';
    dibujarLibro();
    zonaLibro.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' });
  });
  // «Volver a poner el cartel»: la visita vuelve a empezar de cero
  document.addEventListener('caza:reiniciar', (ev) => {
    if (campana === null) return;
    const q = entreactoDe(campanas[campana], pagina);
    if (!visitasDe(q).some((x) => x.desde_cartel === ev.detail.caza)) return;
    const pre = `${raizCap()}-visita:`;
    try { Object.keys(localStorage).filter((k) => k.startsWith(pre) && (!delGrupo() || k.includes(delGrupo()))).forEach((k) => localStorage.removeItem(k)); } catch {}
  });
  const escenarioActual = () => {
    if (!enExcursion()) return campanas[campana]?.escenarios[pagina - 1];
    const v = visitaActiva();
    v.previas = marcasPrevias(v);
    return v;
  };
  const ordenCapas = (e) => (e.escenas ? ['general'] : ['general', 'llegada', ...e.pasos.map((_, k) => k)]);
  const nombreCapa = (e, capa) => (capa === 'general' ? (e.escenas ? 'Recorrido' : 'Vista general') : capa === 'llegada' ? 'Llegada' : `${capa + 1}. ${e.pasos[capa].titulo}`);
  const sinSitio = (o) => (enEl(o) ? '' : ' <small class="plano-sin-sitio">(sin sitio en el mapa)</small>');

  const opcionesPanel = (d, e, capa) => (d?.opciones?.length
    ? `<section class="plano-bloque plano-decision" data-decision-plano="${capa}">${recorridoHtml(d, e, capa, 'plano')}</section>` : '');

  const personajesPanel = (e, suyo, titulo) => {
    const lista = (e.personajes ?? []).map((q, j) => [q, j]).filter(([q]) => suyo(q));
    return lista.length ? `<section class="plano-bloque"><h4><i class="fa-solid fa-user"></i> ${titulo}</h4>${lista.map(([q, j]) => `<article class="plano-pnj ${rolClase(q)}" data-plano-ref="pj-${j}" tabindex="0">
      <header><b>${esc(q.nombre)}</b>${q.rol ? `<span class="plano-rol">${esc(q.rol)}</span>` : ''}${sinSitio(q)}</header>
      ${q.quien ? `<p>${esc(q.quien)}</p>` : ''}
      ${q.como_interpretarlo ? `<p><i class="fa-solid fa-masks-theater"></i> ${esc(q.como_interpretarlo)}</p>` : ''}
      ${q.que_sabe ? `<p><i class="fa-solid fa-comment-dots"></i> ${esc(q.que_sabe)}</p>` : ''}</article>`).join('')}</section>` : '';
  };

  const panelGeneral = (e) => {
    const pl = e.plano ?? {};
    if (e.escenas) {
      const { st, s, pregunta, visibles, extras, estados, marcas } = vistaAventura(e);
      const conOpciones = /aventura-destino/.test(marcas);
      return `<section class="plano-bloque"><h4><i class="fa-solid fa-${ICONO_ESCENA[tiposEscena(s)]}"></i> Estáis aquí: ${esc(s.titulo)}</h4><p><small>${esc(s.lugar)}</small></p>
        ${conOpciones ? `<p>${esc(pregunta)}</p><ol class="plano-pasos">${[...visibles, ...extras].filter(([o]) => enEl(e.escenas[o.va_a])).map(([o, letra]) => `<li><span class="plano-recorrido-item"><span class="leyenda-num">${letra}</span><span><b>${esc(o.opcion)}</b><small>${esc(e.escenas[o.va_a].titulo)}</small></span></span></li>`).join('')}</ol>` : ''}
        ${estadosHtml(estados)}</section>
        ${puntosLeyenda(e, false, null, botinMapa(e, st).hechos)}
        <ul class="plano-claves">
        <li><span class="marca-mini entrada"><i class="fa-solid fa-flag"></i></span> <b>Entrada</b>${pl.entrada?.texto ? `: ${esc(pl.entrada.texto)}` : ''}</li>
        <li><span class="marca-mini salida"><i class="fa-solid fa-flag-checkered"></i></span> <b>Salida</b>${pl.salida?.texto ? `: ${esc(pl.salida.texto)}` : ''}</li>
        ${(e.cofres ?? []).map((c) => `<li><span class="cofre-mini">${COFRE}</span> <b>${nombreCofre(c)}${c.nivel ? ` de nivel ${esc(c.nivel)}` : ''}</b>${c.texto ? `: ${esc(c.texto)}` : ''}</li>`).join('')}</ul>
        <h4 class="plano-capa-nombre">Recorrido del grupo</h4>
        <ol class="plano-pasos">${st.pasos.map((p) => { const s = e.escenas[p.e]; return `<li><span class="plano-recorrido-item"><span class="leyenda-num ${tiposEscena(s)}"><i class="fa-solid fa-${ICONO_ESCENA[tiposEscena(s)]}"></i></span><span><b>${esc(s.titulo)}</b><small>${esc(s.lugar)}</small></span></span></li>`; }).join('')}</ol>`;
    }
    return `<ul class="plano-claves">
      <li><span class="marca-mini entrada"><i class="fa-solid fa-flag"></i></span> <b>Entrada</b>${pl.entrada?.texto ? `: ${esc(pl.entrada.texto)}` : ''}</li>
      <li><span class="marca-mini salida"><i class="fa-solid fa-flag-checkered"></i></span> <b>Salida</b>${pl.salida?.texto ? `: ${esc(pl.salida.texto)}` : ''}</li>
      <li><span class="marca-mini ruta"></span> Recorrido: las flechas marcan el sentido</li></ul>
      <p class="plano-ayuda">Elige una capa arriba (o usa ← →) para ver solo lo de ese momento: las opciones al llegar, o las bestias, decisiones y personajes de cada paso.</p>
      <ol class="plano-pasos">${e.pasos.map((p, k) => `<li><button type="button" data-plano-capa="${k}">
        <span class="leyenda-num ${tipoPaso(p)}">${k + 1}</span><span><b>${esc(p.titulo)}</b><small>${esc(p.lugar)}${p.cuando ? ` · ${esc(p.cuando)}` : ''}</small></span></button></li>`).join('')}</ol>`;
  };

  const panelLlegada = (e) => `${e.plano?.entrada?.texto ? `<p class="plano-dato"><i class="fa-solid fa-flag"></i> <b>Entrada:</b> ${esc(e.plano.entrada.texto)}</p>` : ''}
    ${opcionesPanel(e.decision_llegada, e, 'llegada') || '<p class="plano-ayuda">Este capítulo no tiene decisión al llegar.</p>'}
    ${personajesPanel(e, (q) => !Number.isInteger(q.paso), 'Personajes del capítulo')}`;

  const panelPaso = (e, k) => {
    const p = e.pasos[k];
    return `<p class="plano-meta"><span><i class="fa-solid fa-location-dot"></i> ${esc(p.lugar)}${p.ubicacion ? ` — ${esc(p.ubicacion)}` : ''}</span>
        ${p.cuando ? `<span><i class="fa-regular fa-clock"></i> ${esc(p.cuando)}</span>` : ''}${enEl(p) ? '' : ' <small class="plano-sin-sitio">(sin sitio en el mapa)</small>'}</p>
      ${p.combate ? `<section class="plano-bloque plano-combate"><h4><i class="fa-solid fa-${p.jefe ? 'crown' : 'khanda'}"></i> ${p.jefe ? 'Jefe' : 'Combate'}</h4>
        <ul class="plano-bestias">${(p.bestias?.length ? p.bestias : p.combate.enemigos.map((nombre) => ({ nombre }))).map((b, j) => `<li data-plano-ref="be-${j}" tabindex="0"><i class="fa-solid fa-${p.jefe ? 'crown' : 'skull'}"></i> ${esc(b.nombre)}${sinSitio(b)}</li>`).join('')}</ul>
        ${p.combate.nota ? `<p>${esc(p.combate.nota)}</p>` : ''}
        ${p.despliegue ? `<p><i class="fa-solid fa-chess-board"></i> <b>Despliegue:</b> ${esc(p.despliegue)}</p>` : ''}</section>`
        : p.despliegue ? `<p class="plano-dato"><i class="fa-solid fa-chess-board"></i> <b>Despliegue:</b> ${esc(p.despliegue)}</p>` : ''}
      ${p.prueba ? `<p class="plano-dato"><i class="fa-solid fa-dice-d20"></i> <b>Prueba:</b> ${esc(p.prueba)}</p>` : ''}
      ${p.enigma ? `<section class="plano-bloque plano-enigma"><h4><i class="fa-solid fa-puzzle-piece"></i> Enigma: ${esc(p.enigma.titulo ?? nombreEnigma(p.enigma.id))}</h4>
        <p><small>(${esc(nombreEnigma(p.enigma.id) || p.enigma.id)})</small> ${esc(p.enigma.recompensa ?? p.enigma.motivo)}</p>
        ${botonEnigma(p.enigma.id, `data-enigma-paso="${k}"`)}</section>` : ''}
      ${p.pista ? `<p class="plano-dato"><i class="fa-solid fa-key"></i> <b>Pista:</b> ${esc(p.pista)}</p>` : ''}
      ${opcionesPanel(p.decision, e, k)}
      ${personajesPanel(e, (q) => q.paso === k, 'Personajes en este paso')}`;
  };

  const verPlano = (capa = 'general', ref = '', mantenerScroll = false) => {
    const scroll = mantenerScroll ? plano.querySelector('.plano-leyenda')?.scrollTop ?? 0 : 0;
    const c = campanas[campana];
    const e = escenarioActual();
    if (!e) return;
    capaPlano = ordenCapas(e).includes(capa) ? capa : 'general';
    const capas = ordenCapas(e);
    plano.innerHTML = `<button type="button" class="mapa-visor-cerrar" data-plano="cerrar" aria-label="Cerrar">✕</button>
      <div class="plano-cuerpo">
        <div class="plano-zona-mapa">
          <nav class="plano-capas" aria-label="Capas del plano">${capas.map((k) => {
            const p = typeof k === 'number' ? e.pasos[k] : null;
            return `<button type="button" data-plano-capa="${k}" class="${p ? `capa-paso ${tipoPaso(p)}` : ''}${k === capaPlano ? ' actual' : ''}"${k === capaPlano ? ' aria-current="true"' : ''} title="${esc(nombreCapa(e, k))}">${p ? k + 1 : k === 'general' ? '<i class="fa-solid fa-map"></i> General' : '<i class="fa-solid fa-signs-post"></i> Llegada'}</button>`;
          }).join('')}</nav>
          <p class="plano-capa-titulo">${esc(nombreCapa(e, capaPlano))} <small>← → para cambiar de capa</small></p>
          <div class="plano-lienzo grande capa-${typeof capaPlano === 'number' ? 'paso' : capaPlano}"><img src="${img(e.escenas ? mapaEsc(e, vistaAventura(e).s) : e.mapa)}" alt="${esc(mapaDe[e.escenas ? mapaEsc(e, vistaAventura(e).s) : e.mapa]?.nombre)}">${e.escenas ? vistaAventura(e).marcas : capasPlano(e, { capa: capaPlano, camino: caminoDe(e, capaPlano) })}</div>
        </div>
        <aside class="plano-leyenda">
          <p class="capitulo-num">${esc(c.nombre)} · ${enExcursion() ? 'Visita' : c.final ? 'Gran final' : `Capítulo ${ROMANOS[pagina - 1]}`}</p><h3>${esc(e.titulo)}</h3>
          <h4 class="plano-capa-nombre">${esc(nombreCapa(e, capaPlano))}</h4>
          ${capaPlano === 'general' ? panelGeneral(e) : capaPlano === 'llegada' ? panelLlegada(e) : panelPaso(e, capaPlano)}
        </aside></div>`;
    ajustarRutas(plano, e.plano?.ruta);
    if (!plano.open) plano.showModal();
    vigilarLetras(plano);
    if (mantenerScroll) { const l = plano.querySelector('.plano-leyenda'); if (l) l.scrollTop = scroll; }
    else plano.querySelector('.plano-capas .actual')?.focus({ preventScroll: true });
    if (ref) resaltar(ref, true);
  };
  const resaltar = (ref, si) => plano.querySelectorAll(`[data-plano-ref="${ref}"]`).forEach((el) => el.classList.toggle('plano-resaltada', si));
  const capaDe = (v) => (v === 'llegada' ? v : v === 'general' || Number(v) < 0 ? 'general' : Number(v)); // -1 = vista general
  // Abre el puzzle en la pestaña Enigmas con un pergamino que cuenta qué representa en la historia
  const abrirEnigma = (id, paso, escena) => {
    const c = campanas[campana];
    const e = c?.escenarios[pagina - 1];
    const en = escena ? e?.escenas?.[escena]?.enigma : e?.pasos?.[paso]?.enigma;
    plano.open && plano.close();
    document.querySelector('.tab-btn[data-tab="puzzles"]')?.click();
    abrirEnigmaDeHistoria(id, {
      historia: en ? { intentos: en.intentos ?? INTENTOS[id] ?? 3, tema: en.tema ?? TEMAS[id], mensaje: en.mensaje, datos: en } : null,
      pergamino: en ? `<aside class="enigma-historia mapas-zona">
        <p class="enigma-historia-origen"><i class="fa-solid fa-book-open"></i> ${esc(c.nombre)} · ${c.final ? 'Gran final' : `Capítulo ${ROMANOS[pagina - 1]}`}</p>
        <h3>${esc(en.titulo ?? nombreEnigma(id))}</h3>
        ${en.contexto ? `<p class="enigma-historia-texto">${esc(en.contexto)}</p>` : ''}
        ${en.recompensa ? `<p><i class="fa-solid fa-trophy"></i> <b>Si lo resolvéis:</b> ${esc(en.recompensa)}</p>` : ''}
        ${en.fallo ? `<p><i class="fa-solid fa-skull"></i> <b>Si os rendís:</b> ${esc(en.fallo)}</p>` : ''}
        <button type="button" class="boton-volver-libro" data-volver-libro><i class="fa-solid fa-arrow-left"></i> Volver al libro</button></aside>` : '',
    });
    document.getElementById('tab-puzzles')?.scrollIntoView({ behavior: 'smooth' });
  };
  document.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-volver-libro]')) {
      cerrarEnigmaDeHistoria({ cerrarVista: true });
      document.querySelector('.tab-btn[data-tab="mapas"]')?.click();
      zonaLibro.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (ev.target.closest('[data-cerrar-puzzle]')) cerrarEnigmaDeHistoria();
  });
  // Elegir / reiniciar una opción (compartido por libro y plano)
  // Devuelve la capa tocada, o null si el botón no es de decisiones
  const atenderEleccion = (b) => {
    const { elegir, volverA, deshacer, reiniciarEleccion } = b.dataset;
    if (elegir) {
      const [capa, n, j] = elegir.split(',');
      fijarElecciones(capa, [...elecciones(capa).slice(0, Number(n)), Number(j)]);
      return capa;
    }
    if (volverA) {
      const [capa, n] = volverA.split(',');
      fijarElecciones(capa, elecciones(capa).slice(0, Number(n)));
      return capa;
    }
    if (deshacer !== undefined) { fijarElecciones(deshacer, elecciones(deshacer).slice(0, -1)); return deshacer; }
    if (reiniciarEleccion !== undefined) { fijarElecciones(reiniciarEleccion, []); return reiniciarEleccion; }
    return null;
  };
  // Tras elegir, lleva la vista a lo último narrado (o a las opciones nuevas) y deja el foco en lo siguiente que tocar
  const enfocarRecorrido = (caja) => {
    if (!caja) return;
    const ultimo = caja.querySelector('[class$="-tramo"]:last-child');
    (ultimo ?? caja).scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'nearest' });
    caja.querySelector('[class$="-opcion-elegir"], [class$="-continuar"], [class$="-reiniciar"]')?.focus({ preventScroll: true });
  };
  plano.addEventListener('close', refrescarDecisiones);
  plano.addEventListener('click', (ev) => {
    if (atenderNarracion(ev)) return;
    const b = ev.target.closest('button');
    if (b && atenderEleccion(b) !== null) { verPlano(capaPlano, '', true); enfocarRecorrido(plano.querySelector('[data-decision-plano]')); return; }
    if (ev.target === plano || b?.dataset.plano === 'cerrar') return plano.close();
    if (b?.dataset.enigma) return abrirEnigma(b.dataset.enigma, Number(b.dataset.enigmaPaso), b.dataset.enigmaEscena);
    if (b?.dataset.planoCapa !== undefined) verPlano(capaDe(b.dataset.planoCapa));
  });
  plano.addEventListener('keydown', (ev) => {
    if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
    if (ev.target.closest('input, textarea, select')) return;
    const capas = ordenCapas(escenarioActual());
    const i = capas.indexOf(capaPlano) + (ev.key === 'ArrowRight' ? 1 : -1);
    ev.preventDefault();
    verPlano(capas[(i + capas.length) % capas.length]);
  });
  // Resaltado mutuo marca ↔ ficha del panel
  for (const [tipo, si] of [['mouseover', true], ['mouseout', false], ['focusin', true], ['focusout', false]]) {
    plano.addEventListener(tipo, (ev) => { const el = ev.target.closest('[data-plano-ref]'); if (el) resaltar(el.dataset.planoRef, si); });
  }

  // ---------- Eventos ----------
  // La tienda viaja entre la pestaña Taberna y «La barra» del libro según la pestaña que se mire
  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('.tabs [data-tab]');
    if (t) setTimeout(() => (t.dataset.tab === 'mapas' ? barraAlLibro() : barraAlHogar()), 0);
  });
  const mostrarVista = (v) => {
    raiz.querySelectorAll('[data-vista-mapas]').forEach((b) => b.classList.toggle('activa', b.dataset.vistaMapas === v));
    raiz.querySelectorAll('.mapas-vista').forEach((s) => { s.hidden = s.dataset.vista !== v; });
    if (v === 'campanas') abrirTaberna();
  };
  const irA = (ci, p) => { if (campana !== null) { olvidar(claveTaberna()); olvidar(claveExcursion()); olvidar(claveSala()); } campana = ci; pagina = p; dibujarLibro(); mostrarVista('campanas'); zonaLibro.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  raiz.addEventListener('click', (ev) => {
    if (atenderNarracion(ev)) return;
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.vistaMapas) return mostrarVista(b.dataset.vistaMapas);
    if (b.dataset.abrirCampana) return irA(Number(b.dataset.abrirCampana), 0);
    if (b.hasAttribute('data-cerrar-campana')) { campana = null; return dibujarLibro(); }
    if (b.dataset.pagina !== undefined) return irA(campana, Number(b.dataset.pagina));
    if (b.dataset.entreacto !== undefined) { irA(campana, Number(b.dataset.entreacto)); guardar(claveTaberna(), true); return dibujarLibro(); }
    if (b.dataset.sala !== undefined) {
      if (b.dataset.sala) guardar(claveSala(), b.dataset.sala); else olvidar(claveSala());
      dibujarLibro();
      return zonaLibro.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' });
    }
    if (b.dataset.filtro) { filtro = b.dataset.filtro; return dibujarCatalogo(); }
    if (b.dataset.verMapa) return verMapa(b.dataset.verMapa);
    if (b.dataset.verPaso !== undefined) return verPlano(capaDe(b.dataset.verPaso), b.dataset.verRef);
    if (b.dataset.enigma) return abrirEnigma(b.dataset.enigma, Number(b.dataset.enigmaPaso), b.dataset.enigmaEscena);
    if (b.dataset.avExcursion !== undefined || b.dataset.avExcursionFin !== undefined) {
      if (b.dataset.avExcursion !== undefined) guardar(claveExcursion(), true);
      else { anotarCaza(); olvidar(claveExcursion()); }
      direccion = 'adelante';
      dibujarLibro();
      return zonaLibro.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' });
    }
    if (b.dataset.avTaberna !== undefined || b.dataset.avSinTaberna !== undefined) {
      olvidar(claveSala());
      if (b.dataset.avTaberna !== undefined) guardar(claveTaberna(), true); else olvidar(claveTaberna());
      dibujarLibro();
      return zonaLibro.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' });
    }
    if (atenderAventura(b)) return;
    if (b.dataset.irPaso !== undefined) return irAPaso(Number(b.dataset.irPaso));
    const capa = atenderEleccion(b);
    if (capa !== null) {
      refrescarDecisiones();
      enfocarRecorrido(zonaLibro.querySelector(`[data-decision="${capa}"]`));
    }
  });
  visor.addEventListener('click', (ev) => {
    if (atenderNarracion(ev)) return;
    const b = ev.target.closest('button');
    if (ev.target === visor || b?.dataset.visor === 'cerrar') return visor.close();
    if (b?.dataset.irCapitulo) { const [ci, ei] = b.dataset.irCapitulo.split(',').map(Number); visor.close(); irA(ci, ei + 1); }
  });

  for (const [tipo, si] of [['mouseover', true], ['mouseout', false], ['focusin', true], ['focusout', false]]) {
    zonaLibro.addEventListener(tipo, (ev) => {
      const el = ev.target.closest?.('.aventura-opcion[data-av-ref]');
      if (el) zonaLibro.querySelectorAll(`.aventura-destino[data-av-ref="${el.dataset.avRef}"]`).forEach((x) => x.classList.toggle('aventura-resaltada', si));
    });
  }
  document.addEventListener('keydown', (ev) => {
    const caja = zonaLibro.querySelector('[data-aventura]');
    if (!caja || caja.closest('[hidden]') || !caja.offsetParent || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.target.closest('input, textarea, select, dialog') || document.querySelector('dialog[open]')) return;
    const tecla = ev.key.toUpperCase();
    const b = tecla === 'ARROWLEFT' ? caja.querySelector('[data-av-atras]:not([disabled])') : /^[A-N]$/.test(tecla) ? caja.querySelector(`.aventura-opcion[data-av-ref="${tecla}"]`) : null;
    if (b) { ev.preventDefault(); b.click(); }
  });

  dibujarLibro();
  dibujarCatalogo();
}
