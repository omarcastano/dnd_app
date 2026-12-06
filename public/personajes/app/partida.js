// Partida en vivo: la página de los jugadores conecta aquí un adaptador y la pestaña Héroes (seleccion.js) usa la
// sala en vez del almacenamiento local. En la mesa del máster no hay adaptador y todo funciona como siempre.
// Adaptador: heroe() · ocupado(clase, carta) · elegir(datos) → Promise<boolean> · dejar() · vida(delta) · nivel(n) · registrar(instancia)
let actual = null;
export const conectarPartida = (adaptador) => { actual = adaptador; };
export const partida = () => actual;
