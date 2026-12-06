// Panel «Mesa» del máster: grupos (cada uno con su enlace, héroes y avance), quién está dentro y qué hacer con cada uno.
// La vida de los héroes solo se mira.
import { esc } from '../../../personajes/app/util.js';
import { salaDisponible, suscribirSala, entrarComoMaster, salirDeMaster, ordenMaster, verGrupo, capituloEnMesa, abrirTaberna, PRINCIPAL } from '../nucleo/sala-master.js?v=3';

export function initSala() {
  if (!salaDisponible()) return;
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'sala-boton';
  const panel = document.createElement('dialog');
  panel.className = 'sala-panel';
  panel.setAttribute('aria-label', 'Mesa en vivo');
  document.body.append(boton, panel);

  let estado, confirmar = null, copiado = false;
  const enlace = () => {
    const u = new URL('../../../jugadores', import.meta.url);
    if (estado.grupo !== PRINCIPAL) u.searchParams.set('g', estado.grupo);
    return u.href;
  };
  const actual = () => estado.grupos.find((g) => g.id === estado.grupo);
  const peligro = (id, texto) => `<button type="button" class="sala-peligro" data-sala="${id}">${confirmar === id ? '¿Seguro? Toca otra vez' : texto}</button>`;
  const punto = (si) => `<i class="sala-punto${si ? ' sala-si' : ''}"></i>`;
  const heroe = (h) => `<li class="sala-heroe">
    <img src="${new URL(`../../../${h.imagen}`, import.meta.url).href}" alt="">
    <div><b>${esc(h.nombre)}</b><small>${punto(h.conectado)} ${esc(h.jugador)} · ${esc(h.claseNombre)} nivel ${h.nivel}<br>${esc(h.poderNombre)} · ${esc(h.donNombre)}</small>
      <span class="sala-barra"><i style="width:${(100 * h.vida) / h.max}%"></i><em>${h.vida} / ${h.max}</em></span></div>
    <div class="sala-acciones">${peligro(`liberar:${h.id}`, 'Quitar héroe')}${h.pid ? peligro(`expulsar:${h.pid}`, 'Expulsar') : ''}</div></li>`;
  const persona = (p, extra) => `<li class="sala-persona"><span>${punto(p.conectado)} ${esc(p.nombre || 'Sin nombre')}</span>${extra}</li>`;
  const lista = (titulo, filas) => (filas.length ? `<h3>${titulo}</h3><ul class="sala-heroes">${filas.join('')}</ul>` : '');

  const cuerpo = () => {
    const g = actual();
    const mirando = estado.personas.filter((p) => !p.expulsado && !p.conHeroe && p.conectado);
    const fuera = estado.personas.filter((p) => p.expulsado);
    return `<p class="sala-estado">${estado.conectada ? 'Conectado' : 'Reconectando…'}</p>
      <div class="sala-grupos" role="group" aria-label="Grupos">${estado.grupos.map((x) => `<button type="button" data-sala="ver:${x.id}" aria-pressed="${x.id === estado.grupo}">${esc(x.nombre)} <small>${x.heroes} 🛡 · ${x.conectados} en línea</small></button>`).join('')}</div>
      <form class="sala-linea" data-forma="crear"><input name="nuevo" maxlength="24" placeholder="Nombre del grupo nuevo" aria-label="Nombre del grupo nuevo" required><button type="submit">Crear grupo</button></form>
      ${g ? `<section class="sala-grupo">
        <form class="sala-linea" data-forma="renombrar"><input name="nombre" maxlength="24" value="${esc(g.nombre)}" data-grupo="${g.id}" aria-label="Nombre de este grupo" required><button type="submit">Renombrar</button></form>
        <div class="sala-enlace"><span>${esc(enlace())}</span><button type="button" data-sala="compartir">${copiado ? '¡Copiado!' : 'Compartir enlace'}</button></div>
        <button type="button" class="sala-entrada" data-sala="entrada" aria-pressed="${estado.cerrado}">${estado.cerrado ? '🔒 Entrada cerrada (tocar para abrir)' : '🔓 Entrada abierta (tocar para cerrar)'}</button>
        <button type="button" class="sala-taberna" data-sala="taberna" aria-pressed="${estado.taberna}">${estado.taberna ? '🍺 Taberna abierta (tocar para cerrar)' : '🚪 Taberna cerrada (tocar para abrir)'}</button>
        <button type="button" class="sala-iniciar" data-sala="iniciar">${capituloEnMesa() ? '▶ Ir a la historia en curso' : '▶ Iniciar la historia'}</button>
        <p class="sala-ayuda">${capituloEnMesa() ? 'Este grupo ya está en partida: ve lo que vas eligiendo.' : 'Elige campaña y capítulo y toca «Iniciar partida».'}</p>
        ${lista(`Héroes (${estado.heroes.length})`, estado.heroes.map(heroe)) || '<p class="sala-ayuda">Todavía nadie tiene héroe.</p>'}
        ${lista('Dentro sin héroe', mirando.map((p) => persona(p, peligro(`expulsar:${p.pid}`, 'Expulsar'))))}
        ${lista('Expulsados', fuera.map((p) => persona(p, `<button type="button" data-sala="readmitir:${p.pid}">Readmitir</button>`)))}
        <div class="sala-zona">${peligro('nueva', 'Vaciar grupo')}${g.id !== PRINCIPAL ? peligro('borrar', 'Borrar grupo') : ''}</div>
      </section>` : ''}
      <footer class="sala-pie"><span></span><button type="button" data-sala="salir">Salir de máster</button></footer>`;
  };

  const pintar = () => {
    boton.innerHTML = `${punto(estado.conectada)} Mesa${estado.conectada ? ` · ${estado.heroes.length}` : ''}`;
    if (!panel.open) return;
    // El estado llega a cada rato: se conserva lo que se esté escribiendo, el foco y el desplazamiento
    const campos = [...panel.querySelectorAll('input')].map((i) => ({ nombre: i.name, grupo: i.dataset.grupo, valor: i.value, tocado: i.value !== i.defaultValue, foco: i === document.activeElement }));
    const alto = panel.scrollTop;
    panel.innerHTML = `<header class="sala-cabecera"><h2>Mesa en vivo</h2><button type="button" data-sala="cerrar" aria-label="Cerrar">✕</button></header>
      ${estado.error ? `<p class="sala-error">${esc(estado.error)}</p>` : ''}
      ${estado.clave ? cuerpo() : '<form class="sala-forma" data-forma="clave"><label>Clave de máster<input name="clave" type="password" autocomplete="current-password" required></label><button type="submit">Entrar como máster</button></form>'}`;
    for (const c of campos) {
      const i = panel.querySelector(`input[name="${c.nombre}"]`);
      if (!i || i.dataset.grupo !== c.grupo) continue;
      if (c.tocado) i.value = c.valor;
      if (c.foco) i.focus();
    }
    panel.scrollTop = alto;
  };

  boton.addEventListener('click', () => { confirmar = null; copiado = false; panel.showModal(); pintar(); });
  panel.addEventListener('submit', (e) => {
    e.preventDefault();
    const forma = e.target.dataset.forma;
    const texto = String([...new FormData(e.target).values()][0] ?? '').trim();
    if (!texto) return;
    document.activeElement?.blur();
    e.target.reset();
    if (forma === 'clave') entrarComoMaster(texto);
    else ordenMaster({ t: forma, nombre: texto });
  });
  panel.addEventListener('click', async (e) => {
    if (e.target === panel) return panel.close();
    const b = e.target.closest('[data-sala]');
    if (!b) return;
    const accion = b.dataset.sala;
    const [que, id] = accion.split(':');
    if (que === 'cerrar') return panel.close();
    if (que === 'salir') return salirDeMaster();
    if (que === 'iniciar') {
      // Lleva al libro de campañas (y hasta el botón de la partida, si ya hay un capítulo abierto)
      panel.close();
      document.querySelector('.tabs [data-tab="mapas"]')?.click();
      setTimeout(() => (document.querySelector('#tab-mapas [data-av-mesa]') ?? document.querySelector('#tab-mapas'))?.scrollIntoView({ block: 'center' }), 60);
      return;
    }
    if (que === 'ver') { confirmar = null; copiado = false; return verGrupo(id); }
    if (que === 'entrada') return ordenMaster({ t: 'entrada', cerrado: !estado.cerrado });
    if (que === 'taberna') return abrirTaberna(!estado.taberna);
    if (que === 'readmitir') return ordenMaster({ t: 'readmitir', pid: id });
    if (que === 'compartir') {
      try {
        if (navigator.share) await navigator.share({ title: `La Taberna · ${actual()?.nombre ?? ''}`, url: enlace() });
        else { await navigator.clipboard.writeText(enlace()); copiado = true; }
      } catch {}
      return pintar();
    }
    // Lo que echa o borra pide un segundo toque
    if (confirmar !== accion) { confirmar = accion; return pintar(); }
    confirmar = null;
    if (que === 'expulsar') ordenMaster({ t: 'expulsar', pid: id });
    else if (que === 'liberar') ordenMaster({ t: 'liberar', id });
    else ordenMaster({ t: que });
    pintar();
  });

  suscribirSala((e) => { estado = e; pintar(); });
  // Enlace directo del máster: …/mesa-k7q2#clave=XXXX (la clave no viaja al servidor en la URL y se borra de la barra)
  const m = /[#&]clave=([^&]+)/.exec(location.hash);
  if (m) { history.replaceState(null, '', location.pathname + location.search); entrarComoMaster(decodeURIComponent(m[1])); }
  else if (estado.clave) entrarComoMaster(estado.clave);
}
