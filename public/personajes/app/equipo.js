// Estadísticas del equipo de un héroe (máster y jugadores): daño extra de las armas (con los niveles de la forja de
// Hilda) y daño que quitan las armaduras a cada golpe recibido.
export const NIVELES_FORJA = 3;

export const nivelArma = (x) => x.nivel ?? 1;
export const piezasArmadura = (h) => h.armaduras ?? (h.armadura ? [h.armadura] : []);

export function totalesEquipo(h) {
  const armas = h.armas ?? [];
  const dano = armas.reduce((t, x) => t + x.valor, 0);
  const forja = armas.reduce((t, x) => t + nivelArma(x) - 1, 0);
  const mitiga = piezasArmadura(h).reduce((t, x) => t + x.valor, 0);
  return { dano, forja, mitiga };
}

// «⚔ +5 de daño por ataque (2 de la forja) · 🛡 −3 por golpe»; vacío si no lleva nada
export function estadisticasHtml(h) {
  const { dano, forja, mitiga } = totalesEquipo(h);
  const partes = [
    h.armas?.length ? `⚔ <b>+${dano}</b> de daño por ataque${forja ? ` (${forja} de la forja)` : ''}` : '',
    piezasArmadura(h).length ? `🛡 <b>−${mitiga}</b> por golpe recibido` : ''
  ].filter(Boolean);
  return partes.length ? `<span class="equipo-total sala-equipo-total">${partes.join(' · ')}</span>` : '';
}
