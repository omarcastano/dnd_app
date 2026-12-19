// Panel «Mesa» del máster. Arriba, los grupos (uno por mesa, cada uno con su enlace); debajo, tres secciones:
// · Héroes: una ficha por héroe (vida, maldiciones). Al tocarla se despliega para maldecir, levantar maldiciones,
//   quitar el héroe o expulsar a quien lo lleva. La vida solo se mira: la cambia cada jugador.
// · Gente: quién está dentro sin héroe y los expulsados.
// · Grupo: nombre, enlace, entrada, vaciar y borrar.
import { groups } from '../datos/tienda.js';
import { esc } from '../../../personajes/app/util.js';
import { ACCESORIOS, tieneAccesorio, POCIONES, nPociones, chipsPociones } from '../../../personajes/app/accesorios.js';
import { NIVELES_FORJA, nivelArma, piezasArmadura, totalesEquipo, origenArma, chipsHtml } from '../../../personajes/app/equipo.js';
import { MALDICION, HASTA, sumaMaldicion } from '../../../personajes/app/maldiciones.js';
import { salaDisponible, suscribirSala, entrarComoMaster, salirDeMaster, ordenMaster, verGrupo, capituloEnMesa, PRINCIPAL } from '../nucleo/sala-master.js?v=6';

const suma = sumaMaldicion;

// Catálogo de la tienda: [nombre, daño|reduce, manos] (las armaduras traen un icono en el nombre: se le quita)
const sinHtml = (t) => String(t).replace(/<[^>]*>/g, '').trim();
const catalogo = (grupo) => (groups.find((x) => x.name === grupo)?.table ?? []).map((f) => ({ nombre: sinHtml(f[0]), valor: f[3], manos: f[4] ?? 1 }));
// Dados: clave «ataque-d4»… y su nombre corto
const DADOS = ['ataque', 'sanacion', 'destreza'].flatMap((t) => ['d4', 'd6'].map((d) => ({ clave: `${t}-${d}`, tipo: t, dado: d })));
const TIPO_DADO = { ataque: ['⚔', 'Ataque'], sanacion: ['💚', 'Sanación'], destreza: ['🤲', 'Destreza'] };
const totalDados = (h) => Object.values(h.dados ?? {}).reduce((t, n) => t + n, 0);
const ARMAS = catalogo('Armas'), ARMADURAS = catalogo('Armaduras');

export function initSala() {
  if (!salaDisponible()) return;
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'sala-boton';
  const panel = document.createElement('dialog');
  panel.className = 'sala-panel';
  panel.setAttribute('aria-label', 'Mesa en vivo');
  document.body.append(boton, panel);

  let estado, confirmar = null, copiado = false, seccion = 'heroes', abierto = null, creando = false;
  // Lo que se está preparando para maldecir: sobrevive a las actualizaciones que llegan a cada rato
  const nueva = { tipo: 'vida', puntos: 0, hasta: 'siempre' };
  const enlace = () => {
    const u = new URL('../../../jugadores', import.meta.url);
    if (estado.grupo !== PRINCIPAL) u.searchParams.set('g', estado.grupo);
    return u.href;
  };
  const actual = () => estado.grupos.find((g) => g.id === estado.grupo);
  const peligro = (id, texto) => `<button type="button" class="sala-peligro" data-sala="${id}">${confirmar === id ? '¿Seguro? Toca otra vez' : texto}</button>`;
  const punto = (si) => `<i class="sala-punto${si ? ' sala-si' : ''}"></i>`;
  const elegido = (activo) => `aria-pressed="${activo}"`;

  // ---------- Héroes ----------
  const sellos = (h) => Object.entries(MALDICION).map(([tipo, m]) => {
    const n = suma(h, tipo);
    return n ? `<span class="sala-sello sala-sello-${tipo}">${m.icono} −${n} ${m.nombre.toLowerCase()}</span>` : '';
  }).join('');
  const maldicion = (h, x) => `<li class="sala-maldicion sala-maldicion-${x.tipo}">
    <span>${MALDICION[x.tipo].icono}</span>
    <div><b>${MALDICION[x.tipo].texto(x.puntos)}</b><small>${HASTA[x.hasta]}${x.motivo ? ` · ${esc(x.motivo)}` : ''}</small></div>
    <button type="button" data-sala="levantar:${h.id}:${x.id}">Levantar</button></li>`;
  const formaMaldicion = (h) => `<div class="sala-maldecir">
    <h4>Nueva maldición</h4>
    <div class="sala-opciones" role="group" aria-label="Tipo">${Object.entries(MALDICION).map(([tipo, m]) => `<button type="button" data-sala="tipo:${tipo}" ${elegido(nueva.tipo === tipo)}>${m.icono} ${m.nombre}</button>`).join('')}</div>
    <div class="sala-puntos" role="group" aria-label="Puntos">
      <button type="button" data-sala="puntos:-1" aria-label="Menos" ${nueva.puntos <= 0 ? 'disabled' : ''}>−</button>
      <b>${nueva.puntos}</b>
      <button type="button" data-sala="puntos:1" aria-label="Más" ${nueva.puntos >= 10 ? 'disabled' : ''}>+</button>
      <span>${nueva.puntos ? MALDICION[nueva.tipo].texto(nueva.puntos) : 'Elige cuántos puntos'}</span>
    </div>
    <div class="sala-opciones" role="group" aria-label="Duración">${Object.entries(HASTA).map(([k, t]) => `<button type="button" data-sala="hasta:${k}" ${elegido(nueva.hasta === k)}>${t[0].toUpperCase()}${t.slice(1)}</button>`).join('')}</div>
    <input name="motivo" maxlength="60" placeholder="Motivo (opcional): moneda negra, espada maldita…" aria-label="Motivo">
    <button type="button" class="sala-maldecir-boton" data-sala="maldecir:${h.id}" data-puntos="${nueva.puntos}" ${nueva.puntos < 1 ? 'disabled' : ''}>☠ Maldecir a ${esc(h.nombre.split(' ')[0])}</button>
  </div>`;
  const forjaControl = (h, x) => `<span class="sala-forja" title="Nivel de la forja de Hilda: cada nivel suma +1 de daño"><small>Forja</small><button type="button" data-sala="forjar:${h.id}:${x.id}:-1" aria-label="Bajar nivel" ${nivelArma(x) <= 1 ? 'disabled' : ''}>−</button><b>${nivelArma(x)}/${NIVELES_FORJA}</b><button type="button" data-sala="forjar:${h.id}:${x.id}:1" aria-label="Subir nivel (forja)" ${nivelArma(x) >= NIVELES_FORJA ? 'disabled' : ''}>+</button></span>`;
  const equipoFila = (h, x, sub, val, extra = '') => `<li class="sala-pieza"><span class="eq-n">${esc(x.nombre)}<span class="eq-sub">${sub}</span></span><span class="eq-val">${val}</span><button type="button" class="sala-quitar" data-sala="desequipar:${h.id}:${x.id}" aria-label="Quitar ${esc(x.nombre)}">✕</button>${extra}</li>`;
  const formaEquipo = (h) => {
    const manos = (h.armas ?? []).reduce((t, x) => t + x.manos, 0);
    const avisos = [manos > 2 ? `Lleva ${manos} manos de armas (solo hay 2).` : '', (h.armas ?? []).length >= 4 ? 'Máximo 4 armas anotadas.' : ''].filter(Boolean);
    const { dano, mitiga } = totalesEquipo(h);
    const arm = piezasArmadura(h);
    return `<div class="sala-equipo">
      <h4>⚔ Armas <span class="eq-total">${h.armas?.length ? `Total +${dano} de daño por ataque` : ''}</span></h4>
      ${h.armas?.length ? `<ul class="sala-piezas">${h.armas.map((x) => equipoFila(h, x, origenArma(x), `+${x.valor}`, forjaControl(h, x))).join('')}</ul>` : '<p class="sala-ayuda">Sin armas anotadas.</p>'}
      ${avisos.map((a) => `<p class="sala-aviso">⚠ ${a}</p>`).join('')}
      <select data-equipar="arma:${h.id}" aria-label="Añadir arma"><option value="">＋ Añadir arma…</option>${ARMAS.map((a, i) => `<option value="${i}">${esc(a.nombre)} (+${a.valor}, ${a.manos}M)</option>`).join('')}</select>
      <h4>🛡 Armadura <span class="eq-total">${arm.length ? `Total +${mitiga} de armadura (quita ${mitiga} por golpe)` : ''}</span></h4>
      ${arm.length ? `<ul class="sala-piezas">${arm.map((x) => equipoFila(h, x, 'Se resta a cada golpe', `+${x.valor}`)).join('')}</ul>` : '<p class="sala-ayuda">Sin armadura anotada.</p>'}
      <select data-equipar="armadura:${h.id}" aria-label="Añadir armadura"><option value="">＋ Añadir pieza de armadura…</option>${ARMADURAS.filter((a) => !arm.some((x) => x.nombre === a.nombre)).map((a) => `<option value="${ARMADURAS.indexOf(a)}">${esc(a.nombre)} (+${a.valor})</option>`).join('')}</select>
    </div>`;
  };
  const formaDados = (h) => `<div class="sala-equipo">
      <h4>🎲 Dados (${totalDados(h)})</h4>
      <ul class="sala-piezas">${DADOS.map((d) => { const n = h.dados?.[d.clave] ?? 0; return `<li class="sala-pieza sala-dado${n ? ' sala-tiene' : ''}"><span><b>${TIPO_DADO[d.tipo][0]} ${TIPO_DADO[d.tipo][1]} ${d.dado}</b></span>
        <span class="sala-puntos"><button type="button" data-sala="dado:${h.id}:${d.clave}:-1" aria-label="Quitar uno" ${n ? '' : 'disabled'}>−</button><b>${n}</b><button type="button" data-sala="dado:${h.id}:${d.clave}:1" aria-label="Añadir uno" ${n >= 9 ? 'disabled' : ''}>+</button></span></li>`; }).join('')}</ul>
    </div>`;
  const formaJoyas = (h) => `<div class="sala-equipo">
      <h4>💎 Joyas</h4>
      <ul class="sala-piezas">${Object.entries(ACCESORIOS).map(([k, a]) => { const puesto = tieneAccesorio(h, k); return `<li class="sala-pieza${puesto ? ' sala-tiene' : ''}"><span class="eq-n"><b>${a.icono} ${esc(a.nombre)}</b><span class="eq-sub">${esc(a.texto)}</span></span>
        <button type="button" data-sala="accesorio:${h.id}:${k}:${puesto ? 0 : 1}" aria-pressed="${puesto}">${puesto ? 'Quitar' : 'Poner'}</button></li>`; }).join('')}</ul>
    </div>`;
  const formaPociones = (h) => `<div class="sala-equipo">
      <h4>🧪 Pociones permanentes</h4>
      <ul class="sala-piezas">${Object.entries(POCIONES).map(([k, p]) => { const n = nPociones(h, k); return `<li class="sala-pieza sala-dado${n ? ' sala-tiene' : ''}"><span class="eq-n"><b>${p.icono} ${esc(p.nombre)}</b><span class="eq-sub">${n ? `Lleva ${n}: ${p.texto(n)}` : `Cada una: ${p.texto(1)}`}</span></span>
        <span class="sala-puntos"><button type="button" data-sala="pocion:${h.id}:${k}:-1" aria-label="Deshacer una" ${n ? '' : 'disabled'}>−</button><b>${n}</b><button type="button" data-sala="pocion:${h.id}:${k}:1" aria-label="Se la tomó" ${n >= 5 ? 'disabled' : ''}>+</button></span></li>`; }).join('')}</ul>
    </div>`;
  const resumenDados = (h) => DADOS.filter((d) => h.dados?.[d.clave]).map((d) => `${h.dados[d.clave]}× ${TIPO_DADO[d.tipo][0]}${d.dado}`).join(' ');
  const joyasChip = (h) => ((h.accesorios ?? []).filter((k) => ACCESORIOS[k]).map((k) => `<span class="eq-chip eq-joya" title="${esc(ACCESORIOS[k].nombre)}">${ACCESORIOS[k].icono}</span>`).join(''));
  const resumenEquipo = (h) => chipsHtml(h, chipsPociones(h) + joyasChip(h) + (totalDados(h) ? `<span class="eq-chip eq-dado" title="${esc(resumenDados(h))}">🎲 ${totalDados(h)} ${totalDados(h) === 1 ? 'dado' : 'dados'}</span>` : ''));
  const heroe = (h) => {
    const abierta = abierto === h.id;
    const atacar = suma(h, 'ataque');
    return `<li class="sala-heroe${abierta ? ' sala-abierta' : ''}${h.vida === 0 ? ' sala-caido' : ''}">
      <button type="button" class="sala-ficha" data-sala="abrir:${h.id}" aria-expanded="${abierta}">
        <img src="${new URL(`../../../${h.imagen}`, import.meta.url).href}" alt="">
        <span class="sala-datos"><b>${esc(h.nombre)}</b><small>${punto(h.conectado)} ${esc(h.jugador)} · ${esc(h.claseNombre)} nivel ${h.nivel}</small>
          <span class="sala-barra"><i style="width:${(100 * h.vida) / h.max}%"></i><em>${h.vida} / ${h.max}${suma(h, 'vida') ? ` <s>${h.nivel === 2 ? h.max2 : h.max1}</s>` : ''}</em></span>
          <span class="sala-sellos">${sellos(h)}</span>${resumenEquipo(h)}</span>
        <i class="sala-flecha" aria-hidden="true">▾</i>
      </button>
      ${abierta ? `<div class="sala-detalle">
        <p class="sala-ayuda">${esc(h.poderNombre)} · ${esc(h.donNombre)}${atacar ? ` · cada ataque hace ${atacar} menos de daño` : ''}</p>
        ${h.maldiciones?.length ? `<ul class="sala-maldiciones">${h.maldiciones.map((x) => maldicion(h, x)).join('')}</ul>` : '<p class="sala-ayuda">Sin maldiciones.</p>'}
        ${formaEquipo(h)}
        ${formaDados(h)}
        ${formaJoyas(h)}
        ${formaPociones(h)}
        ${formaMaldicion(h)}
        <div class="sala-zona">${peligro(`liberar:${h.id}`, 'Quitar héroe')}${h.pid ? peligro(`expulsar:${h.pid}`, 'Expulsar al jugador') : ''}</div>
      </div>` : ''}
    </li>`;
  };
  const vistaHeroes = () => `
    <button type="button" class="sala-iniciar" data-sala="iniciar">${capituloEnMesa() ? '▶ Ir a la historia en curso' : '▶ Iniciar la historia'}</button>
    ${estado.heroes.length ? `<p class="sala-ayuda">Toca un héroe para maldecirlo o gestionarlo.</p><ul class="sala-heroes">${estado.heroes.map(heroe).join('')}</ul>` : '<p class="sala-ayuda">Todavía nadie tiene héroe. Comparte el enlace del grupo.</p>'}`;

  // ---------- Gente ----------
  const persona = (p, extra) => `<li class="sala-persona"><span>${punto(p.conectado)} ${esc(p.nombre || 'Sin nombre')}</span>${extra}</li>`;
  const lista = (titulo, filas) => (filas.length ? `<h3>${titulo}</h3><ul class="sala-heroes">${filas.join('')}</ul>` : '');
  const mirando = () => estado.personas.filter((p) => !p.expulsado && !p.conHeroe && p.conectado);
  const fuera = () => estado.personas.filter((p) => p.expulsado);
  const vistaGente = () => (lista('Dentro sin héroe', mirando().map((p) => persona(p, peligro(`expulsar:${p.pid}`, 'Expulsar'))))
    + lista('Expulsados', fuera().map((p) => persona(p, `<button type="button" data-sala="readmitir:${p.pid}">Readmitir</button>`))))
    || '<p class="sala-ayuda">Nadie más: todos los que entraron tienen héroe.</p>';

  // ---------- Grupo ----------
  const vistaGrupo = (g) => `
    <form class="sala-linea" data-forma="renombrar"><input name="nombre" maxlength="24" value="${esc(g.nombre)}" data-grupo="${g.id}" aria-label="Nombre de este grupo" required><button type="submit">Renombrar</button></form>
    <div class="sala-enlace"><span>${esc(enlace())}</span><button type="button" data-sala="compartir">${copiado ? '¡Copiado!' : 'Compartir enlace'}</button></div>
    <button type="button" class="sala-entrada" data-sala="entrada" aria-pressed="${estado.cerrado}">${estado.cerrado ? '🔒 Entrada cerrada (tocar para abrir)' : '🔓 Entrada abierta (tocar para cerrar)'}</button>
    <p class="sala-ayuda">${capituloEnMesa() ? 'Este grupo ya está en partida: ve lo que vas eligiendo.' : 'Elige campaña y capítulo y toca «Iniciar partida».'}</p>
    <div class="sala-zona">${peligro('nueva', 'Vaciar grupo')}${g.id !== PRINCIPAL ? peligro('borrar', 'Borrar grupo') : ''}</div>`;

  const cuerpo = () => {
    const g = actual();
    const secciones = { heroes: `🛡 Héroes (${estado.heroes.length})`, gente: `👥 Gente (${mirando().length + fuera().length})`, grupo: '⚙ Grupo' };
    return `<div class="sala-grupos" role="group" aria-label="Grupos">${estado.grupos.map((x) => `<button type="button" data-sala="ver:${x.id}" ${elegido(x.id === estado.grupo)}>${esc(x.nombre)} <small>${x.heroes} 🛡 · ${x.conectados} en línea</small></button>`).join('')}
        <button type="button" class="sala-mas" data-sala="crear" ${elegido(creando)} aria-label="Crear grupo">＋</button></div>
      ${creando ? '<form class="sala-linea" data-forma="crear"><input name="nuevo" maxlength="24" placeholder="Nombre del grupo nuevo" aria-label="Nombre del grupo nuevo" required><button type="submit">Crear</button></form>' : ''}
      ${g ? `<nav class="sala-secciones" role="tablist">${Object.entries(secciones).map(([k, t]) => `<button type="button" role="tab" data-sala="seccion:${k}" aria-selected="${seccion === k}">${t}</button>`).join('')}</nav>
      <section class="sala-grupo">${seccion === 'gente' ? vistaGente() : seccion === 'grupo' ? vistaGrupo(g) : vistaHeroes()}</section>` : ''}`;
  };

  const pintar = () => {
    boton.innerHTML = `${punto(estado.conectada)} Mesa${estado.conectada ? ` · ${estado.heroes.length}` : ''}`;
    if (!panel.open) return;
    // El estado llega a cada rato: se conserva lo que se esté escribiendo, el foco y el desplazamiento
    const campos = [...panel.querySelectorAll('input')].map((i) => ({ nombre: i.name, grupo: i.dataset.grupo, valor: i.value, tocado: i.value !== i.defaultValue, foco: i === document.activeElement }));
    const cuerpoEl = panel.querySelector('.sala-cuerpo');
    const alto = cuerpoEl?.scrollTop ?? 0;
    panel.innerHTML = `<header class="sala-cabecera"><h2>Mesa en vivo</h2>${estado.clave ? `<span class="sala-estado">${punto(estado.conectada)} ${estado.conectada ? 'Conectado' : 'Reconectando…'}</span>` : ''}<button type="button" data-sala="cerrar" aria-label="Cerrar">✕</button></header>
      ${estado.error ? `<p class="sala-error">${esc(estado.error)}</p>` : ''}
      <div class="sala-cuerpo">${estado.clave ? cuerpo() : '<form class="sala-forma" data-forma="clave"><label>Clave de máster<input name="clave" type="password" autocomplete="current-password" required></label><button type="submit">Entrar como máster</button></form>'}</div>
      ${estado.clave ? '<footer class="sala-pie"><button type="button" data-sala="salir">Salir de máster</button></footer>' : ''}`;
    for (const c of campos) {
      const i = panel.querySelector(`input[name="${c.nombre}"]`);
      if (!i || i.dataset.grupo !== c.grupo) continue;
      if (c.tocado) i.value = c.valor;
      if (c.foco) i.focus();
    }
    const nuevo = panel.querySelector('.sala-cuerpo');
    if (nuevo) nuevo.scrollTop = alto;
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
    else {
      if (forma === 'crear') { creando = false; seccion = 'heroes'; abierto = null; }
      ordenMaster({ t: forma, nombre: texto });
    }
  });
  panel.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-equipar]');
    if (!sel || sel.value === '') return;
    const [tipo, id] = sel.dataset.equipar.split(':');
    const x = (tipo === 'arma' ? ARMAS : ARMADURAS)[Number(sel.value)];
    if (x) ordenMaster({ t: 'equipar', id, tipo, nombre: x.nombre, valor: x.valor, manos: x.manos });
    sel.value = '';
  });
  panel.addEventListener('click', async (e) => {
    if (e.target === panel) return panel.close();
    const b = e.target.closest('[data-sala]');
    if (!b) return;
    const accion = b.dataset.sala;
    const [que, id, otro, delta] = accion.split(':');
    if (que === 'cerrar') return panel.close();
    if (que === 'salir') return salirDeMaster();
    if (que === 'iniciar') {
      // Lleva al libro de campañas (y hasta el botón de la partida, si ya hay un capítulo abierto)
      panel.close();
      document.querySelector('.tabs [data-tab="mapas"]')?.click();
      setTimeout(() => (document.querySelector('#tab-mapas [data-av-mesa]') ?? document.querySelector('#tab-mapas'))?.scrollIntoView({ block: 'center' }), 60);
      return;
    }
    // Navegación del panel: no toca la sala
    if (que === 'seccion') { seccion = id; confirmar = null; return pintar(); }
    if (que === 'crear') { creando = !creando; pintar(); panel.querySelector('input[name="nuevo"]')?.focus(); return; }
    if (que === 'abrir') { abierto = abierto === id ? null : id; confirmar = null; return pintar(); }
    if (que === 'tipo') { nueva.tipo = id; return pintar(); }
    if (que === 'hasta') { nueva.hasta = id; return pintar(); }
    if (que === 'puntos') { nueva.puntos = Math.min(10, Math.max(0, nueva.puntos + Number(id))); return pintar(); }
    if (que === 'ver') { confirmar = null; copiado = false; abierto = null; return verGrupo(id); }
    if (que === 'entrada') return ordenMaster({ t: 'entrada', cerrado: !estado.cerrado });
    if (que === 'readmitir') return ordenMaster({ t: 'readmitir', pid: id });
    if (que === 'pocion') return ordenMaster({ t: 'pocion', id, clave: otro, delta: Number(delta) });
    if (que === 'accesorio') return ordenMaster({ t: 'accesorio', id, clave: otro, puesto: Number(delta) === 1 });
    if (que === 'dado') return ordenMaster({ t: 'dado', id, clave: otro, delta: Number(delta) });
    if (que === 'forjar') return ordenMaster({ t: 'forjar', id, eid: otro, delta: Number(delta) });
    if (que === 'desequipar') return ordenMaster({ t: 'desequipar', id, eid: otro });
    if (que === 'levantar') return ordenMaster({ t: 'levantar', id, mid: otro });
    if (que === 'maldecir') {
      if (nueva.puntos < 1) return;
      // El campo se vacía antes de enviar: la orden repinta el panel y lo escrito se conservaría
      const motivo = panel.querySelector('input[name="motivo"]');
      const texto = motivo?.value.trim() ?? '';
      if (motivo) motivo.value = '';
      nueva.puntos = 0;
      ordenMaster({ t: 'maldecir', id, ...nueva, puntos: Number(b.dataset.puntos), motivo: texto });
      return pintar();
    }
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
    else if (que === 'liberar') { ordenMaster({ t: 'liberar', id }); abierto = null; }
    else ordenMaster({ t: que });
    pintar();
  });

  suscribirSala((e) => { estado = e; pintar(); });
  // Enlace directo del máster: …/mesa-k7q2#clave=XXXX (la clave no viaja al servidor en la URL y se borra de la barra)
  const m = /[#&]clave=([^&]+)/.exec(location.hash);
  if (m) { history.replaceState(null, '', location.pathname + location.search); entrarComoMaster(decodeURIComponent(m[1])); }
  else if (estado.clave) entrarComoMaster(estado.clave);
}
