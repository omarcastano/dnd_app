// Pestaña «Taberna» (solo máster): quién está en la taberna (`taberna` de pnj.json) y la mecánica de robarles. Primero se
// habla con uno; solo entonces sale la opción de robarle, y no se pasa a otro hasta cerrar el asunto. Un intento por PNJ y
// visita. Los jugadores lo ven en su Taberna (publicarEnTaberna).
import { esc } from '../../../personajes/app/util.js';
import { atenderNarracion } from '../../../personajes/app/narracion.js?v=2';
import { atenderRobo, roboHtml, lecturaRobo, montarPelea, olvidarPelea, retratoPnj, opcionRobar, vistaRobo, vistaPelea, TEXTOS_ROBO } from '../../../personajes/app/robo-pnj.js?v=1';
import { guardado } from '../nucleo/sala.js?v=2';
import { hayMaster, grupoActivo, suscribirSala, publicarEnTaberna, PRINCIPAL } from '../nucleo/sala-master.js?v=5';

export async function initTabernaPnj() {
  const zona = document.getElementById('taberna-pnj');
  if (!zona) return;
  const leer = async (r) => (await fetch(new URL(r, import.meta.url), { cache: 'no-cache' })).json();
  const [pnj, enemigos] = await Promise.all([leer('../../../pnj/pnj.json'), leer('../../../enemigos/enemigos.json')]);
  const d = { niveles: enemigos.niveles, reglas: pnj.reglas, pnj: pnj.pnj };
  const presentes = pnj.taberna.map((id) => pnj.pnj.find((q) => q.id === id)).filter(Boolean);

  // Cada grupo de la mesa en vivo tiene su propia visita a la taberna
  const delGrupo = () => (hayMaster() && grupoActivo() !== PRINCIPAL ? `@${grupoActivo()}` : '');
  const clave = () => `taberna:tienda:robos${delGrupo()}`;
  const prefijo = (id) => `taberna:tienda:pelea${delGrupo()}:${id}`;
  const leerVisita = () => { try { return JSON.parse(guardado.leer(clave())); } catch { return null; } };
  const estado = () => { const g = leerVisita(); return { hablando: g?.hablando ?? null, robos: g?.robos ?? {} }; };
  const guardar = (st) => guardado.escribir(clave(), st && JSON.stringify(st));
  let pelea = null; // lo que va pintando la ficha de combate abierta
  let repetirVisita = false;

  const publicar = () => {
    const st = estado();
    const q = presentes.find((x) => x.id === st.hablando);
    const reg = q && st.robos[q.id];
    publicarEnTaberna({
      personajes: presentes.map((x) => ({ nombre: x.nombre, oficio: x.oficio, nivel: x.nivel, imagen: `pnj/imagenes/${x.id}.webp` })),
      hablando: q?.nombre ?? null,
      opciones: q && !reg ? [{ letra: 'A', texto: opcionRobar(q) }, { letra: 'B', texto: 'Dejarlo en paz' }] : [],
      robo: reg ? vistaRobo(d, q, reg) : null,
      pelea: reg?.estado === 'pillado' ? vistaPelea(q, pelea) : null,
    });
  };

  const dibujar = () => {
    const st = estado();
    const q = presentes.find((x) => x.id === st.hablando);
    const reg = q && st.robos[q.id];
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
      panel = `${lecturaRobo(`Estáis hablando con ${q.nombre}. ¿Qué hacéis?`, [[opcionRobar(q), `robar-${q.id}`], [volver, 'dejar']])}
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
    pelea = null;
    if (reg?.estado === 'pillado') montarPelea(zona.querySelector('[data-tpnj-pelea]'), d, q, { prefijo: prefijo(q.id), alPintar: (v) => { pelea = v; publicar(); } });
    publicar();
  };

  zona.addEventListener('click', (ev) => {
    if (atenderNarracion(ev)) return;
    const b = ev.target.closest('button');
    if (!b) return;
    const st = estado();
    const q = presentes.find((x) => x.id === st.hablando);
    if (b.dataset.tpnjNueva !== undefined) {
      if (!repetirVisita) { repetirVisita = true; return dibujar(); }
      presentes.forEach((x) => olvidarPelea(prefijo(x.id)));
      guardar(null);
    } else if (b.dataset.tpnjHablar) st.hablando = b.dataset.tpnjHablar, guardar(st);
    else if (b.dataset.tpnjRobar !== undefined) st.robos[q.id] = { estado: 'tirando' }, guardar(st);
    else if (b.dataset.tpnjDejar !== undefined) st.hablando = null, guardar(st);
    else if (b.dataset.tpnjCerrar !== undefined) { st.robos[q.id].cerrado = true; st.hablando = null; guardar(st); }
    else if (b.dataset.robo) {
      const nuevo = atenderRobo(d, q, st.robos[q.id], b.dataset.robo);
      if (b.dataset.robo === 'repetir') olvidarPelea(prefijo(q.id));
      if (nuevo) st.robos[q.id] = nuevo; else delete st.robos[q.id];
      guardar(st);
    } else return;
    repetirVisita = false;
    dibujar();
  });

  // Al entrar como máster o cambiar de grupo se muestra la visita de ese grupo
  let visto = null;
  suscribirSala(() => { const g = `${hayMaster()}${delGrupo()}`; if (g !== visto) { visto = g; repetirVisita = false; dibujar(); } });
}
