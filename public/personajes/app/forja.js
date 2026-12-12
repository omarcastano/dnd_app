// La forja de Hilda: sale en la taberna cuando el grupo la trajo en el trineo (capítulo III). La ven el máster y los jugadores.
// Cada arma tiene tres niveles (el 1 es como se compra); subir un nivel cuesta 1 moneda y suma +1 de daño.
import { groups } from '../../tienda/js/datos/tienda.js';
import { esc } from './util.js';

export const HERRERA = 'hilda-yunquefuerte';
const NIVELES = 3;

export const forjaHtml = () => {
  const armas = groups.find((g) => g.name === 'Armas').table;
  const niveles = Array.from({ length: NIVELES }, (_, i) => i);
  return `<section class="forja-hilda"><h3><i class="fa-solid fa-hammer"></i> La forja de Hilda</h3>
    <p>Subir un arma un nivel cuesta <b>1 moneda</b> y le suma <b>+1 de daño</b>.</p>
    <table><thead><tr><th>Arma</th>${niveles.map((i) => `<th>Nivel ${i + 1}</th>`).join('')}</tr></thead>
    <tbody>${armas.map(([nombre, , , dano]) => `<tr><td>${esc(nombre)}</td>${niveles.map((i) => `<td>+${dano + i}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`;
};
