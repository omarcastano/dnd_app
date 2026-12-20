// Joyas y abalorios de la taberna (grupo «Joyería» de la tienda). El máster anota en la sala cuáles lleva cada héroe
// (`accesorios` del héroe: lista de claves) y el jugador las ve en su carta. Aquí solo cómo se dicen.
export const ACCESORIOS = {
  'collar-sanador': {
    icono: '💚', nombre: 'Collar del Ojo Sanador',
    texto: 'Puede curar en área',
  },
  'ojo-alado': {
    icono: '👁️', nombre: 'Abalorio del Ojo Alado',
    texto: '+2 de daño en todos tus ataques físicos',
  },
  'ojo-arcano': {
    icono: '🔺', nombre: 'Colgante del Ojo Arcano',
    texto: '+2 de daño en todos tus ataques mágicos',
  },
  'pluma-baluarte': {
    icono: '🪶', nombre: 'Pluma del Baluarte',
    texto: 'Solo el tanque: recupera 2 de vida al inicio de cada uno de sus turnos',
  },
  'corona-caido': {
    icono: '👑', nombre: 'Corona del Rey Caído',
    texto: 'Una vez por combate, repite una tirada de d20 propia y te quedas con la mejor',
  },
  'mano-ladrona': {
    icono: '✋', nombre: 'Mano del Ojo Ladrón',
    texto: '+2 a la tirada al robar a una bestia o a un PNJ',
  },
  'tablilla-sol': {
    icono: '☀️', nombre: 'Tablilla del Sol Dador',
    texto: 'Solo sanadores: cada cura que haces da 2 de vida más',
  },
  'murcielago': {
    icono: '🦇', nombre: 'Abalorio del Murciélago Sediento',
    texto: 'Cada ataque tuyo que quite vida a un enemigo te cura 1',
  },
  'linterna-vigia': {
    icono: '🏮', nombre: 'Linterna del Vigía',
    texto: 'Antes de elegir, el máster te dice si una opción esconde una trampa o una maldición',
  },
  'lupa-rastreador': {
    icono: '🔍', nombre: 'Lupa del Rastreador',
    texto: 'En cada enigma, el equipo gana 1 intento extra',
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
