// Las cargas del cañón: deducir cinco saquitos distintos (de siete) y su orden a partir de las cargas que dejó
// apuntadas el artillero, cada una con sus «chispas» (en su sitio) y su «humo» (en otro sitio). Los apuntes son fijos y
// dejan una única solución: no hay respuesta a cada tanteo. En el libro de campañas (El Aliento Helado, cap. IV) es el
// cañón que rompe la pared de hielo de la proa.
import { entero, mezclar, setPuzzleMsg } from "../nucleo/utilidades.js";
import { enHistoria, comprobarHistoria, bloqueado } from "./historia.js?v=2";

const ID = "polvora";
const SACOS = [
  { nombre: "Azufre", color: "#e3b81f", tinta: "#2b1d10" },
  { nombre: "Brasa", color: "#b3321f", tinta: "#fff6e6" },
  { nombre: "Carbón", color: "#2b2724", tinta: "#fff6e6" },
  { nombre: "Escarcha", color: "#4f9fd0", tinta: "#07202e" },
  { nombre: "Musgo", color: "#4d7a2a", tinta: "#fff6e6" },
  { nombre: "Salitre", color: "#e9e4d6", tinta: "#2b1d10" },
  { nombre: "Violeta", color: "#6d3f94", tinta: "#fff6e6" }
];
const HUECOS = 5;

let solucion = [];
let pistas = [];
let carga = Array(HUECOS).fill(null);
let libreta = [];
let resuelto = false;

const todas = (() => {
  const lista = [];
  const rec = (c) => {
    if (c.length === HUECOS) { lista.push(c); return; }
    for (let s = 0; s < SACOS.length; s++) if (!c.includes(s)) rec([...c, s]);
  };
  rec([]);
  return lista;
})();

export function respuesta(prueba, buena) {
  let chispa = 0, comunes = 0;
  prueba.forEach((s, i) => { if (buena[i] === s) chispa++; if (buena.includes(s)) comunes++; });
  return { chispa, humo: comunes - chispa };
}

const encaja = (codigo, p) => { const r = respuesta(p.carga, codigo); return r.chispa === p.chispa && r.humo === p.humo; };
const posibles = (lista) => todas.filter((c) => lista.every((p) => encaja(c, p)));

// Genera la carga buena y entre 5 y 7 apuntes que solo ella cumple; ningún apunte tiene más de 2 chispas
export function generarCargas() {
  for (let intento = 0; intento < 200; intento++) {
    const buena = todas[entero(todas.length)];
    let quedan = todas;
    let lista = [];
    for (let n = 0; n < 12 && quedan.length > 1; n++) {
      const cand = mezclar(todas).slice(0, 60)
        .map((c) => ({ carga: c, ...respuesta(c, buena) }))
        .filter((p) => p.chispa <= 2)
        .map((p) => ({ p, resto: quedan.filter((c) => encaja(c, p)) }))
        .filter((x) => x.resto.length < quedan.length)
        .sort((a, b) => a.resto.length - b.resto.length);
      if (!cand.length) break;
      // ni siempre el mejor apunte (serían demasiado pocos) ni uno que apenas descarte
      const elegido = cand[entero(Math.max(1, Math.ceil(cand.length / 4)))];
      lista.push(elegido.p);
      quedan = elegido.resto;
    }
    if (quedan.length !== 1) continue;
    for (const p of mezclar(lista)) {
      const sin = lista.filter((q) => q !== p);
      if (posibles(sin).length === 1) lista = sin;
    }
    if (lista.length >= 5 && lista.length <= 7) return { solucion: buena, pistas: lista };
  }
  return null;
}

const ficha = (s) => `<span class="polvora-saco" style="--saco:${SACOS[s].color};--tinta:${SACOS[s].tinta}" title="${SACOS[s].nombre}"><b>${SACOS[s].nombre[0]}</b><small>${SACOS[s].nombre}</small></span>`;

function nuevo() {
  const g = generarCargas() ?? generarCargas();
  solucion = g.solucion;
  pistas = g.pistas;
  carga = Array(HUECOS).fill(null);
  libreta = SACOS.map(() => Array(HUECOS).fill(0)); // 0 nada, 1 ✗, 2 ✓
  resuelto = false;
  setPuzzleMsg("polvoraMessage", "");
  render();
}

function render() {
  document.getElementById("polvoraPistas").innerHTML = pistas.map((p) => `<li data-carga="${p.carga.join(",")}" data-chispa="${p.chispa}" data-humo="${p.humo}">
    <span class="polvora-fila">${p.carga.map(ficha).join("")}</span>
    <span class="polvora-marcas"><span class="polvora-chispa"><i class="fa-solid fa-burst"></i> ${p.chispa} chispa${p.chispa === 1 ? "" : "s"}</span><span class="polvora-humo"><i class="fa-solid fa-smog"></i> ${p.humo} humo</span></span></li>`).join("");
  document.getElementById("polvoraCarga").innerHTML = carga.map((s, i) => `<button type="button" class="polvora-hueco" data-hueco="${i}" aria-label="Hueco ${i + 1}${s === null ? ", vacío" : `: ${SACOS[s].nombre}`}">${s === null ? `<em>${i + 1}</em>` : ficha(s)}</button>`).join("");
  document.getElementById("polvoraSacos").innerHTML = SACOS.map((_, s) => `<button type="button" class="polvora-elegir" data-saco="${s}"${carga.includes(s) ? " disabled" : ""}>${ficha(s)}</button>`).join("");
  document.getElementById("polvoraLibreta").innerHTML = `<tr><th></th>${carga.map((_, i) => `<th>${i + 1}</th>`).join("")}</tr>` + SACOS.map((q, s) => `<tr><th>${q.nombre}</th>${libreta[s].map((v, i) => `<td><button type="button" class="polvora-nota n${v}" data-nota="${s},${i}" aria-label="${q.nombre} en el hueco ${i + 1}">${["", "✗", "✓"][v]}</button></td>`).join("")}</tr>`).join("");
}

export function initPolvora() {
  const vista = document.getElementById("view-" + ID);
  vista.querySelector(".enigmas-mesa").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || resuelto || bloqueado(ID)) return;
    const { saco, hueco, nota } = b.dataset;
    if (saco !== undefined) { const i = carga.indexOf(null); if (i < 0 || carga.includes(Number(saco))) return; carga[i] = Number(saco); }
    else if (hueco !== undefined) carga[Number(hueco)] = null;
    else if (nota !== undefined) { const [s, i] = nota.split(",").map(Number); libreta[s][i] = (libreta[s][i] + 1) % 3; }
    setPuzzleMsg("polvoraMessage", "");
    render();
  });
  document.getElementById("polvoraCheck").addEventListener("click", () => {
    if (resuelto || bloqueado(ID)) return;
    if (carga.includes(null)) { setPuzzleMsg("polvoraMessage", "Faltan saquitos: el cañón necesita cinco."); return; }
    const ok = carga.every((s, i) => s === solucion[i]);
    if (comprobarHistoria(ID, ok)) { resuelto = ok; return; }
    resuelto = ok;
    setPuzzleMsg("polvoraMessage", ok ? "¡Cañonazo limpio!" : "El cañón escupe humo: esa no es la carga.", ok);
  });
  document.getElementById("polvoraReset").addEventListener("click", () => {
    if (bloqueado(ID)) return;
    carga = Array(HUECOS).fill(null); resuelto = false;
    setPuzzleMsg("polvoraMessage", "");
    render();
  });
  document.getElementById("polvoraNew").addEventListener("click", () => { if (!enHistoria(ID)) nuevo(); });

  // Al entrar o salir del modo historia: carga nueva (no vale traerla resuelta desde la práctica)
  let enLibro = false;
  new MutationObserver(() => {
    const ahora = vista.classList.contains("modo-historia");
    if (ahora !== enLibro) { enLibro = ahora; nuevo(); }
  }).observe(vista, { attributes: true, attributeFilter: ["class"] });
  nuevo();
}
