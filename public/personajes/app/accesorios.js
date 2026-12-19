// Joyas y abalorios de la taberna (grupo «Joyería» de la tienda). El máster anota en la sala cuáles lleva cada héroe
// (`accesorios` del héroe: lista de claves) y el jugador las ve en su carta. Aquí solo cómo se dicen.
export const ACCESORIOS = {
  'collar-sanador': {
    icono: '💚', nombre: 'Collar del Ojo Sanador',
    texto: 'Puede curar en área',
  },
};
export const tieneAccesorio = (h, clave) => Boolean(h?.accesorios?.includes(clave));
