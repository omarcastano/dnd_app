// Maldiciones de los héroes en la mesa en vivo (las pone el máster en el panel «Mesa»; el Worker recalcula la vida máxima).
// Cada una: { id, tipo: 'vida' | 'ataque', puntos, hasta: 'siempre' | 'taberna', motivo }. Aquí solo cómo se dicen.
export const MALDICION = {
  vida: { icono: '💔', nombre: 'Vida', texto: (n) => `−${n} de vida máxima` },
  ataque: { icono: '🗡️', nombre: 'Ataque', texto: (n) => `−${n} de daño en cada ataque` },
};
export const HASTA = { siempre: 'para siempre', taberna: 'hasta la taberna' };
export const sumaMaldicion = (h, tipo) => (h?.maldiciones ?? []).filter((x) => x.tipo === tipo).reduce((t, x) => t + x.puntos, 0);
export const describirMaldicion = (x) => `${MALDICION[x.tipo]?.texto(x.puntos) ?? ''} (${HASTA[x.hasta] ?? HASTA.siempre})`;
