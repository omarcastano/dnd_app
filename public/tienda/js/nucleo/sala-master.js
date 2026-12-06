// Estado de la sala visto por el máster: lo comparten el panel «Mesa en vivo» (secciones/sala.js) y el libro de
// campañas (Mapas), que publica la escena del capítulo marcado como «en la mesa».
import { conectarSala, guardado } from './sala.js?v=2';

const CLAVE = 'taberna:sala:clave';
const CAPITULO = 'taberna:sala:capitulo';
const GRUPO = 'taberna:sala:grupo';
export const PRINCIPAL = 'mesa';
// La sala solo existe donde corre el Worker (Cloudflare o `make sala`); en GitHub Pages o `make run` no se muestra nada
export const salaDisponible = () => location.hostname.endsWith('.workers.dev') || location.port === '8787' || Boolean(guardado.leer('taberna:sala:forzar'));

let conexion = null, ultimaVista, enviada = null, enTaberna = null, fuenteTaberna = null;
const estado = { clave: guardado.leer(CLAVE), grupo: guardado.leer(GRUPO) ?? PRINCIPAL, grupos: [], personas: [], cerrado: false, conectada: false, heroes: [], mirando: 0, error: '' };
const oyentes = new Set();
const avisar = () => oyentes.forEach((f) => f(estado));
export function suscribirSala(f) { oyentes.add(f); f(estado); }

const enviarVista = () => {
  if (ultimaVista === undefined) return;
  if (fuenteTaberna) enTaberna = fuenteTaberna(ultimaVista?.visita);
  const m = { t: 'vista', grupo: estado.grupo, vista: ultimaVista?.taberna ? { ...ultimaVista, enTaberna } : ultimaVista };
  const texto = JSON.stringify(m);
  if (texto !== enviada && conexion?.enviar(m)) enviada = texto;
};
// Al cambiar de grupo se olvida lo pendiente: la vista de un grupo nunca se envía a otro
const adoptarGrupo = (id) => {
  if (estado.grupo === id) return;
  Object.assign(estado, { grupo: id, heroes: [], personas: [], mirando: 0 });
  ultimaVista = undefined; enviada = null; enTaberna = null;
  guardado.escribir(GRUPO, id);
};
export function entrarComoMaster(clave) {
  conexion?.cerrar();
  Object.assign(estado, { clave, error: '', conectada: false, heroes: [], personas: [] });
  guardado.escribir(CLAVE, clave);
  conexion = conectarSala({
    clave,
    grupo: () => estado.grupo,
    alEstado: (m) => {
      adoptarGrupo(m.grupo);
      Object.assign(estado, { grupos: m.grupos, personas: m.personas, heroes: m.heroes, cerrado: m.cerrado, mirando: m.mirando, error: '' });
      // Tras recargar, se retoma lo que ya veían para poder seguir actualizando su taberna
      if (ultimaVista === undefined && m.vista) { const { enTaberna: antes, ...vista } = m.vista; ultimaVista = vista; enTaberna ??= antes ?? null; }
      enviarVista(); avisar();
    },
    alConexion: (v) => { estado.conectada = v; if (!v) enviada = null; avisar(); },
    alError: (m) => { if (m.codigo === 'clave') { estado.clave = null; guardado.escribir(CLAVE, null); } estado.error = m.texto; avisar(); },
  });
  avisar();
}
export function salirDeMaster() {
  conexion?.cerrar();
  conexion = null;
  Object.assign(estado, { clave: null, conectada: false, grupos: [], heroes: [], personas: [], error: '' });
  guardado.escribir(CLAVE, null);
  avisar();
}
const claveCapitulo = () => `${CAPITULO}:${estado.grupo}`;
export const verGrupo = (id) => { conexion?.enviar({ t: 'ver', grupo: id }); };
// Órdenes de administración: siempre sobre el grupo que se está viendo
export const ordenMaster = (m) => {
  if (m.t === 'nueva') { enviada = null; ultimaVista = undefined; guardado.escribir(claveCapitulo(), null); }
  if (m.t === 'borrar') guardado.escribir(claveCapitulo(), null);
  conexion?.enviar({ grupo: estado.grupo, ...m });
  avisar();
};

export const hayMaster = () => salaDisponible() && Boolean(estado.clave);
export const grupoActivo = () => estado.grupo;
export const capituloEnMesa = () => guardado.leer(claveCapitulo());
export const ponerEnMesa = (id) => { guardado.escribir(claveCapitulo(), id); if (!id) publicarVista(null); avisar(); };
export function publicarVista(vista) { ultimaVista = vista; enviarVista(); }
// Quién está en la taberna y lo que pasa con ellos (pestaña Taberna): se añade a la vista cuando los jugadores la tienen abierta
// `fuente(visita)` devuelve la taberna del momento que ven (el prólogo, el fin de tal capítulo…), no la que el máster hojea
export function publicarEnTaberna(fuente) { fuenteTaberna = fuente; enviarVista(); }
export const visitaEnVivo = () => ultimaVista?.visita ?? null;
