import { tablaLoot } from "../nucleo/utilidades.js";
import { botinHtml, ITEMS_BOTIN } from "./botin.js?v=2";

const RANGOS_COFRE = [[1, 8], [9, 13], [14, 17], [18, 19], [20, 20]];

const COFRES = [
  {
    id: "chest-1",
    nombre: "Gris pequeño",
    fondo: ["#c9ced3", "#8d949b"],
    texto: "#2a1a0a",
    botines: [
      [["nada"]],
      [["moneda", 1]],
      [["moneda", 1], ["comida", 2]],
      [["moneda", 2], ["comida", 2], ["dado"]],
      [["moneda", 2], ["comida", 2], ["bebida", 2], ["arma", 1], ["dado"]]
    ]
  },
  {
    id: "chest-2",
    nombre: "Gris mediano",
    fondo: ["#aab1b8", "#6a7178"],
    texto: "#1a1008",
    botines: [
      [["comida", 1]],
      [["moneda", 1], ["comida", 1]],
      [["moneda", 2], ["comida", 1]],
      [["moneda", 2], ["comida", 1], ["bebida", 1]],
      [["moneda", 3], ["comida", 2], ["bebida", 1], ["dado"]]
    ]
  },
  {
    id: "chest-3",
    nombre: "Gris grande",
    fondo: ["#8a9198", "#4f565d"],
    texto: "#f0e6d0",
    botines: [
      [["moneda", 1], ["comida", 1]],
      [["moneda", 2], ["comida", 1]],
      [["moneda", 2], ["comida", 2], ["bebida", 1]],
      [["moneda", 3], ["comida", 2], ["bebida", 2], ["dado"]],
      [["moneda", 3], ["comida", 3], ["bebida", 3], ["arma", 1], ["dado"]]
    ]
  },
  {
    id: "chest-4",
    nombre: "Gris extra grande",
    fondo: ["#6b7279", "#353b41"],
    texto: "#f0e6d0",
    botines: [
      [["moneda", 1], ["comida", 1]],
      [["moneda", 2], ["comida", 2]],
      [["moneda", 3], ["comida", 2], ["bebida", 2]],
      [["moneda", 3], ["comida", 3], ["bebida", 2], ["dado"]],
      [["moneda", 4], ["comida", 3], ["bebida", 3], ["arma", 1], ["dado"]]
    ]
  },
  {
    id: "chest-5",
    nombre: "Café grande",
    fondo: ["#a0673a", "#5a3317"],
    texto: "#f0e6d0",
    botines: [
      [["moneda", 2], ["comida", 1]],
      [["moneda", 3], ["comida", 2]],
      [["moneda", 3], ["comida", 2], ["bebida", 1]],
      [["moneda", 4], ["comida", 2], ["bebida", 1], ["dado"]],
      [["moneda", 4], ["comida", 3], ["bebida", 2], ["armadura", 1], ["dado"]]
    ]
  }
];

// Con 5 o 6 jugadores cada cofre da una moneda más (hay más héroes que equipar)
const EXTRA_COFRE_GRUPO_GRANDE = 1;
const conExtra = botin => {
  if (estado.jugadores < 5) return botin;
  const filas = botin.filter(([tipo]) => tipo !== "nada");
  const monedas = filas.find(([tipo]) => tipo === "moneda")?.[1] ?? 0;
  return [["moneda", monedas + EXTRA_COFRE_GRUPO_GRANDE], ...filas.filter(([tipo]) => tipo !== "moneda")];
};

// --- Vista ---------------------------------------------------------------

const TOPE = 20;
const MAX_DADOS = 4;
const CLAVE_DADOS = "taberna:cofres:dados";
const CLAVE_JUGADORES = "taberna:bestiario:jugadores";
const ROMANOS = ["I", "II", "III", "IV", "V"];

const estado = { cofre: 0, dados: { 4: 0, 6: 0 }, jugadores: 4, tirando: false };

const $ = id => document.getElementById(id);
const tirar = caras => Math.floor(Math.random() * caras) + 1;

/** Cofre dibujado en SVG: cuerpo y tapa con los colores del cofre; la tapa se abre con CSS (.abierto). */
function cofreSvg(cofre, i, sufijo) {
  const g = `cofre-${sufijo}-${i}`;
  const [claro, oscuro] = cofre.fondo;
  const remaches = [22, 98].map(x => `<circle cx="${x}" cy="58" r="2.2"/><circle cx="${x}" cy="82" r="2.2"/>`).join("");
  return `
    <svg class="cofre-svg" viewBox="0 0 120 100" aria-hidden="true">
      <defs>
        <linearGradient id="${g}-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${claro}"/><stop offset="1" stop-color="${oscuro}"/></linearGradient>
        <linearGradient id="${g}-o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2d27a"/><stop offset=".5" stop-color="#c08a2e"/><stop offset="1" stop-color="#7a5214"/></linearGradient>
        <radialGradient id="${g}-l" cx=".5" cy=".9" r=".7"><stop offset="0" stop-color="#fff3c4"/><stop offset=".4" stop-color="#f2c24f" stop-opacity=".85"/><stop offset="1" stop-color="#f2c24f" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse class="cofre-sombra" cx="60" cy="93" rx="52" ry="5"/>
      <g class="cofre-luz"><path d="M20 46 L-10 -20 L130 -20 L100 46 Z" fill="url(#${g}-l)"/></g>
      <path class="cofre-hueco" d="M14 44 H106 V50 H14 Z" fill="#1a0e05"/>
      <g class="cofre-cuerpo">
        <rect x="10" y="46" width="100" height="44" rx="3" fill="url(#${g}-m)" stroke="#1a0e05" stroke-width="2"/>
        <path d="M10 60 H110 M10 76 H110" stroke="rgba(0,0,0,.22)" stroke-width="1"/>
        <rect x="16" y="46" width="12" height="44" fill="url(#${g}-o)" stroke="#3a250a" stroke-width="1"/>
        <rect x="92" y="46" width="12" height="44" fill="url(#${g}-o)" stroke="#3a250a" stroke-width="1"/>
        <g fill="#3a250a">${remaches}</g>
        <rect x="50" y="50" width="20" height="22" rx="3" fill="url(#${g}-o)" stroke="#3a250a" stroke-width="1.5"/>
        <path d="M60 57 a3 3 0 1 1 0.01 0 M58.5 60 h3 l1 7 h-5 z" fill="#2a1a08"/>
      </g>
      <g class="cofre-tapa">
        <path d="M10 46 V32 Q10 12 60 12 Q110 12 110 32 V46 Z" fill="url(#${g}-m)" stroke="#1a0e05" stroke-width="2"/>
        <path d="M10 34 Q60 26 110 34" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.5"/>
        <path d="M16 46 V30 Q16 17 28 15 V46 Z" fill="url(#${g}-o)" stroke="#3a250a" stroke-width="1"/>
        <path d="M104 46 V30 Q104 17 92 15 V46 Z" fill="url(#${g}-o)" stroke="#3a250a" stroke-width="1"/>
        <rect x="52" y="38" width="16" height="10" rx="2" fill="url(#${g}-o)" stroke="#3a250a" stroke-width="1.5"/>
      </g>
    </svg>`;
}

/** Icono de dado: d20 hexágono, d4 triángulo, d6 cuadrado. */
function dadoSvg(caras) {
  const forma = {
    20: '<polygon points="50,4 92,28 92,72 50,96 8,72 8,28"/><path d="M50 4 L28 62 H72 Z M28 62 L8 28 M72 62 L92 28 M28 62 L50 96 L72 62" class="cofre-dado-aristas"/>',
    4: '<polygon points="50,6 95,88 5,88" />',
    6: '<rect x="10" y="10" width="80" height="80" rx="14"/>'
  }[caras];
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${forma}</svg>`;
}

/** Probabilidad de cada total (ya con tope) para 1d20 + los dados de destreza. */
function distribucion() {
  let dist = new Map([[0, 1]]);
  const dados = [20, ...Array(estado.dados[4]).fill(4), ...Array(estado.dados[6]).fill(6)];
  for (const caras of dados) {
    const nueva = new Map();
    for (const [suma, p] of dist) for (let c = 1; c <= caras; c++) {
      const t = suma + c;
      nueva.set(t, (nueva.get(t) ?? 0) + p / caras);
    }
    dist = nueva;
  }
  const tope = new Map();
  for (const [t, p] of dist) tope.set(Math.min(t, TOPE), (tope.get(Math.min(t, TOPE)) ?? 0) + p);
  return tope;
}

function probabilidadFila([min, max], dist) {
  let p = 0;
  for (let t = min; t <= max; t++) p += dist.get(t) ?? 0;
  return p;
}

const porcentaje = p => p === 0 ? "—" : p < 0.01 ? "<1 %" : `${Math.round(p * 100)} %`;

function objetosHtml(botin) {
  return botin.map(([tipo, cantidad], k) => {
    const item = ITEMS_BOTIN[tipo];
    const icono = `<i class="fa-solid fa-${item.icono}" style="color:${item.color}"></i>`;
    const cuerpo = item.texto
      ? `<span class="cofre-objeto-texto">${tipo === "dado" ? "<b>Dado</b>" : ""}${item.texto}</span>`
      : `<b>${cantidad}</b><span>${cantidad === 1 ? item.singular : item.plural}</span>`;
    return `<div class="cofre-objeto cofre-objeto-${tipo}" style="--retraso:${k * 0.14 + 0.25}s">${icono}${cuerpo}</div>`;
  }).join("");
}

// --- Pintar --------------------------------------------------------------

function pintarEstante() {
  $("chestSelectRow").innerHTML = COFRES.map((cofre, i) => `
    <button type="button" class="chest-select cofre-estante-boton" role="tab" data-chest="${i}" style="--escala:${0.7 + i * 0.075}">
      ${cofreSvg(cofre, i, "mini")}
      <span class="cofre-estante-rango">${ROMANOS[i]}</span>
      <span class="cofre-estante-nombre">${cofre.nombre}</span>
    </button>`).join("");
}

function pintarDados() {
  for (const caras of [4, 6]) {
    document.querySelector(`[data-cuenta="${caras}"]`).textContent = estado.dados[caras];
    document.querySelector(`.cofre-ficha-dado[data-dado="${caras}"]`).classList.toggle("vacia", !estado.dados[caras]);
    document.querySelector(`[data-cambiar-dado="${caras}"][data-paso="-1"]`).disabled = !estado.dados[caras];
    document.querySelector(`[data-cambiar-dado="${caras}"][data-paso="1"]`).disabled = estado.dados[caras] >= MAX_DADOS;
  }
  const partes = ["1d20"];
  if (estado.dados[4]) partes.push(`${estado.dados[4]}d4`);
  if (estado.dados[6]) partes.push(`${estado.dados[6]}d6`);
  $("cofreFormula").textContent = partes.join(" + ");
  const dist = distribucion();
  const mejor = probabilidadFila(RANGOS_COFRE.at(-1), dist);
  $("cofreProbable").textContent = `Botín máximo: ${porcentaje(mejor)}`;
  pintarTabla(dist);
}

function pintarTabla(dist = distribucion(), filaActiva = null) {
  const cofre = COFRES[estado.cofre];
  $("cofreTabla").innerHTML = tablaLoot(
    ['<th><i class="fa-solid fa-dice-d20"></i> Tirada</th>', "<th>Botín</th>", "<th>Prob.</th>"],
    RANGOS_COFRE.map(([min, max], f) => `
      <tr class="${f === filaActiva ? "cofre-fila-activa" : ""}">
        <td class="roll-cell">${min === max ? min : `${min} – ${max}`}</td>
        <td class="loot-cell">${botinHtml(conExtra(cofre.botines[f]))}</td>
        <td class="num-cell">${porcentaje(probabilidadFila([min, max], dist))}</td>
      </tr>`)
  );
}

function elegirCofre(i) {
  if (estado.tirando) return;
  estado.cofre = i;
  const cofre = COFRES[i];
  document.querySelectorAll(".cofre-estante-boton").forEach(b => {
    const activo = Number(b.dataset.chest) === i;
    b.classList.toggle("active", activo);
    b.setAttribute("aria-selected", activo);
  });
  $("cofreRango").textContent = `Cofre ${ROMANOS[i]}`;
  $("cofreNombre").textContent = cofre.nombre;
  $("cofreGrande").innerHTML = cofreSvg(cofre, i, "grande");
  $("cofreGrande").classList.remove("abierto");
  $("cofreDados").innerHTML = "";
  $("cofreBotin").innerHTML = '<p class="cofre-aviso">Toca el cofre o pulsa «Forzar la cerradura».</p>';
  pintarTabla();
}

// El número de jugadores es el mismo que usan el Bestiario y la mesa de combate
function leerJugadores() {
  try { estado.jugadores = Number(JSON.parse(localStorage.getItem(CLAVE_JUGADORES))) || 4; } catch { estado.jugadores = 4; }
  document.querySelectorAll("[data-cofre-jugadores]").forEach(b => b.classList.toggle("activo", Number(b.dataset.cofreJugadores) === estado.jugadores));
}

// --- Tirada --------------------------------------------------------------

function fichaDado(caras, valor) {
  return `<span class="cofre-dado" data-caras="${caras}">${dadoSvg(caras)}<b>${valor}</b></span>`;
}

function mostrarResultado(total, detalle) {
  const final = Math.min(total, TOPE);
  const fila = RANGOS_COFRE.findIndex(([min, max]) => final >= min && final <= max);
  const botin = conExtra(COFRES[estado.cofre].botines[fila]);
  $("cofreGrande").classList.add("abierto");
  $("cofreBotin").innerHTML = `
    <div class="cofre-total${fila === RANGOS_COFRE.length - 1 ? " cofre-critico" : botin[0][0] === "nada" ? " cofre-pifia" : ""}">
      ${detalle}<strong>${final}</strong>${total > TOPE ? `<small>(${total}, tope ${TOPE})</small>` : ""}
    </div>
    <div class="cofre-objetos">${objetosHtml(botin)}</div>`;
  pintarTabla(distribucion(), fila);
}

function abrir() {
  if (estado.tirando) return;
  estado.tirando = true;
  const caja = $("cofreGrande");
  const boton = $("cofreAbrir");
  caja.classList.remove("abierto");
  caja.classList.add("agitando");
  boton.disabled = true;
  $("cofreBotin").innerHTML = "";

  const dados = [20, ...Array(estado.dados[4]).fill(4), ...Array(estado.dados[6]).fill(6)];
  const valores = dados.map(tirar);
  const zona = $("cofreDados");
  zona.innerHTML = dados.map((c, k) => (k ? '<span class="cofre-mas">+</span>' : "") + fichaDado(c, "?")).join("");
  zona.classList.add("rodando");
  const numeros = Array.from(zona.querySelectorAll(".cofre-dado b"));

  let vueltas = 0;
  const giro = setInterval(() => {
    numeros.forEach((n, k) => { n.textContent = tirar(dados[k]); });
    if (++vueltas < 12) return;
    clearInterval(giro);
    numeros.forEach((n, k) => { n.textContent = valores[k]; });
    zona.classList.remove("rodando");
    caja.classList.remove("agitando");
    const total = valores.reduce((a, b) => a + b, 0);
    if (valores[0] === 20) zona.querySelector(".cofre-dado").classList.add("cofre-veinte");
    if (valores[0] === 1) zona.querySelector(".cofre-dado").classList.add("cofre-uno");
    setTimeout(() => {
      mostrarResultado(total, "");
      estado.tirando = false;
      boton.disabled = false;
    }, 180);
  }, 60);
}

function usarTotalManual(evento) {
  evento.preventDefault();
  const total = Number($("cofreTotal").value);
  if (!Number.isInteger(total) || total < 1 || estado.tirando) return;
  $("cofreDados").innerHTML = `<span class="cofre-mesa-etiqueta"><i class="fa-solid fa-hand"></i> Tirada en la mesa</span>`;
  mostrarResultado(total, "");
  $("cofreTotal").value = "";
}

// --- Arranque ------------------------------------------------------------

function cargarDados() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_DADOS) ?? "{}");
    for (const c of [4, 6]) {
      const n = Number(guardado[c]);
      if (Number.isInteger(n)) estado.dados[c] = Math.max(0, Math.min(MAX_DADOS, n));
    }
  } catch { /* sin guardado */ }
}

export function initCofres() {
  cargarDados();
  leerJugadores();
  pintarEstante();
  pintarDados();
  elegirCofre(0);

  const pestana = document.getElementById("tab-loot");
  // Si se cambió en otra pestaña, se vuelve a leer al entrar
  document.addEventListener("click", evento => { if (evento.target.closest('[data-tab]')) { leerJugadores(); pintarTabla(); } });
  pestana.addEventListener("click", evento => {
    const grupo = evento.target.closest("[data-cofre-jugadores]");
    if (grupo) {
      if (estado.tirando) return;
      localStorage.setItem(CLAVE_JUGADORES, grupo.dataset.cofreJugadores);
      leerJugadores();
      return elegirCofre(estado.cofre);
    }
    const estante = evento.target.closest(".cofre-estante-boton");
    if (estante) return elegirCofre(Number(estante.dataset.chest));
    const cambio = evento.target.closest("[data-cambiar-dado]");
    if (cambio) {
      const caras = Number(cambio.dataset.cambiarDado);
      estado.dados[caras] = Math.max(0, Math.min(MAX_DADOS, estado.dados[caras] + Number(cambio.dataset.paso)));
      localStorage.setItem(CLAVE_DADOS, JSON.stringify(estado.dados));
      return pintarDados();
    }
    if (evento.target.closest("#cofreAbrir, #cofreGrande")) abrir();
  });
  $("cofreManual").addEventListener("submit", usarTotalManual);
}
