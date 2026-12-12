import { groups } from "../datos/tienda.js";

const MONEDA = '<i class="fa-solid fa-coins tienda-moneda" aria-hidden="true"></i>';
const limpio = (t) => String(t).replace(/<[^>]*>/g, "").trim();

function stockClass(n) {
  if (n <= 2) return "stock-low";
  if (n <= 5) return "stock-med";
  return "stock-high";
}

const stock = (n) => `<span class="card-stock ${stockClass(n)}">×${n}</span>`;
const precio = (n) => `<span class="tienda-precio">${n} ${MONEDA}</span>`;

// Cómo se pinta cada columna según su cabecera (la primera es el nombre).
const FORMATO = {
  Unidades: stock,
  Precio: precio,
  Cura: (v) => typeof v === "number" ? `<span class="tienda-valor tienda-cura">+${v}</span>` : `<span class="tienda-valor tienda-misterio">?</span>`,
  Daño: (v) => `<span class="tienda-valor tienda-dano">+${v}</span>`,
  Reduce: (v) => `<span class="tienda-valor tienda-reduce">−${v}</span>`,
  Manos: (v) => `<span class="tienda-manos" title="${v === 1 ? "1 mano" : `${v} manos`}">${'<i class="fa-solid fa-hand"></i>'.repeat(v)}</span>`
};

const reglasHtml = (reglas = []) => `
  <ul class="tienda-reglas">
    ${reglas.map(r => `
      <li class="tienda-regla${r.tono === "aviso" ? " tienda-regla-aviso" : ""}">
        <i class="fa-solid fa-${r.icono}" aria-hidden="true"></i>
        <div><strong>${r.titulo}</strong><p>${r.texto}</p></div>
      </li>`).join("")}
  </ul>`;

function tablaHtml(group) {
  return `
    <table class="loot-table food-table">
      <thead>
        <tr>${group.headers.map((h, i) => `<th class="${i ? "num-cell" : ""}">${h}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${group.table.map(row => `
          <tr>${row.map((v, i) => i
            ? `<td class="num-cell">${(FORMATO[group.headers[i]] || String)(v)}</td>`
            : `<td class="loot-cell">${v}</td>`).join("")}</tr>`).join("")}
      </tbody>
    </table>`;
}

// d4 = triángulo, d6 = cuadrado (como en Cofres).
const FORMA_DADO = {
  4: '<polygon points="50,8 94,88 6,88"/>',
  6: '<rect x="12" y="12" width="76" height="76" rx="10"/>'
};
const dadoSvg = (caras, color) => `
  <svg class="tienda-dado-forma" viewBox="0 0 100 100" aria-hidden="true" style="--dado-color:${color}">
    ${FORMA_DADO[caras]}
  </svg>`;

// Cajas con lo que hace cada tipo y, debajo, la tabla de precios como en el resto de la tienda.
function dadosHtml(group) {
  const tipoDe = (nombre) => group.tipos.find(t => limpio(nombre).toLowerCase().startsWith(`dado de ${t.nombre.toLowerCase()}`));
  return `
    <div class="tienda-dados">
      ${group.tipos.map(tipo => `
        <article class="tienda-dado" style="--dado-color:${tipo.color}">
          <header><i class="fa-solid fa-${tipo.icono}" aria-hidden="true"></i><h4>Dado de ${tipo.nombre.toLowerCase()}</h4></header>
          <p>${tipo.texto}</p>
        </article>`).join("")}
    </div>
    <table class="loot-table food-table">
      <thead>
        <tr><th>Dado</th><th class="num-cell">Unidades</th><th class="num-cell">Precio</th></tr>
      </thead>
      <tbody>
        ${group.table.map(([nombre, unidades, coste]) => {
          const caras = Number(limpio(nombre).match(/d(\d+)$/)?.[1]);
          return `
            <tr>
              <td class="loot-cell"><span class="tienda-dado-nombre">${dadoSvg(caras, tipoDe(nombre)?.color)}${limpio(nombre)}</span></td>
              <td class="num-cell">${stock(unidades)}</td>
              <td class="num-cell">${precio(coste)}</td>
            </tr>`;
        }).join("")}
      </tbody>
    </table>`;
}

function groupCard(group) {
  const card = document.createElement("div");
  card.className = "card group-card";
  card.dataset.grupo = group.name;
  card.innerHTML = `
    <div class="card-header" data-alternar-tarjeta>
      <div class="card-title-group">
        <span class="card-icon">${group.icon}</span>
        <span class="card-name">${group.name}</span>
      </div>
      <div class="card-meta">
        <span class="expand-icon"><i class="fa-solid fa-chevron-down"></i></span>
      </div>
    </div>
    <div class="card-body">
      <div class="card-content">
        ${group.lema ? `<p class="tienda-lema">${group.lema}</p>` : ""}
        ${reglasHtml(group.reglas)}
        ${group.vista === "dados" ? dadosHtml(group) : tablaHtml(group)}
      </div>
    </div>`;
  return card;
}

// Escasez (p. ej. murió el cantinero): las bebidas suben. Lo avisa la taberna con el evento «taberna:recargo»
function encarecerBebidas(extra) {
  const grupo = groups.find(g => g.name === "Bebidas");
  const card = document.querySelector('#shop [data-grupo="Bebidas"]');
  if (!card) return;
  const columna = grupo.headers.indexOf("Precio");
  card.querySelectorAll("tbody tr").forEach((tr, i) => { tr.cells[columna].innerHTML = precio(grupo.table[i][columna] + extra); });
  card.querySelector(".tienda-escasez")?.remove();
  if (extra) card.querySelector(".card-content").insertAdjacentHTML("afterbegin", `<p class="tienda-escasez">💀 Escasez en la taberna: cada bebida cuesta ${extra} monedas más.</p>`);
}

export function initTienda() {
  document.addEventListener("taberna:recargo", e => encarecerBebidas(e.detail.bebidas));
  const shop = document.getElementById("shop");
  groups.forEach(group => shop.appendChild(groupCard(group)));
  shop.addEventListener("click", e => {
    const cabecera = e.target.closest("[data-alternar-tarjeta]");
    if (cabecera) cabecera.parentElement.classList.toggle("open");
  });
}
