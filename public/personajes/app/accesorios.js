// Joyas y abalorios de la taberna (grupo «Joyería» de la tienda). El máster anota en la sala cuáles lleva cada héroe
// (`accesorios` del héroe: lista de claves) y el jugador las ve en su carta. Aquí solo cómo se dicen.
export const ACCESORIOS = {
  'collar-sanador': {
    icono: '💚', nombre: 'Collar del Ojo Sanador',
    texto: 'Puede curar en área',
  },
};
export const tieneAccesorio = (h, clave) => Boolean(h?.accesorios?.includes(clave));

// Pociones permanentes: el máster anota cuántas se tomó cada héroe (`pociones` del héroe: { vida: n, dano: n }).
export const POCIONES = {
  vida: { icono: '❤️', nombre: 'Poción de vida máxima extendida', por: 10, texto: (n) => `+${10 * n} de vida máxima`, chip: (n) => `❤️ +${10 * n} vida máx.` },
  dano: { icono: '🧪', nombre: 'Poción de daño', por: 2, texto: (n) => `+${2 * n} de daño en todas las habilidades`, chip: (n) => `🧪 +${2 * n} daño` },
};
export const nPociones = (h, k) => h?.pociones?.[k] ?? 0;
export const chipsPociones = (h) => Object.entries(POCIONES).filter(([k]) => nPociones(h, k)).map(([k, p]) => `<span class="eq-chip eq-pocion" title="${p.nombre}">${p.chip(nPociones(h, k))}</span>`).join('');
