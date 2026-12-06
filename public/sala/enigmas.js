// Enigmas en el celular de cada jugador: se abren desde la historia con los mismos puzzles y el modo historia de siempre.
// Los intentos son los de ese celular y se recuerdan aunque recargue; al resolverlo o agotarlos vuelve a la historia.
import { abrirEnigmaDeHistoria, cerrarEnigmaDeHistoria, intentosDeHistoria } from '../tienda/js/puzzles/api.js?v=7';
import { guardado } from '../tienda/js/nucleo/sala.js?v=2';
import { esc } from '../personajes/app/util.js';

let abierto = null; // { clave, enigma }
let regreso = null;
const claveDe = (en) => `taberna:sala:enigma:${en.sello}:${en.id}:${en.titulo}`;
const progreso = (en) => { try { return JSON.parse(guardado.leer(claveDe(en))) ?? null; } catch { return null; } };

// Botón del enigma dentro de la historia
export function botonEnigma(en) {
  if (!en) return '';
  const p = progreso(en);
  const titulo = `<p class="jug-enigma">🧩 Enigma: ${esc(en.titulo)}</p>`;
  if (!en.disponible) return titulo;
  if (p?.fin) return `${titulo}<p class="jug-enigma">${p.fin === 'exito' ? '✅ Lo resolviste' : '💀 Gastaste tus intentos'}. Cuéntaselo al máster.</p>`;
  return `${titulo}<button type="button" class="jug-abrir-enigma" data-abrir-enigma><i class="fa-solid fa-hat-wizard"></i> ${p ? `Seguir el enigma (${p.quedan} ${p.quedan === 1 ? 'intento' : 'intentos'})` : 'Abrir el enigma'}</button>`;
}

export function crearEnigmas({ mostrarTab, volver, alCambiar, avisar }) {
  const zona = document.getElementById('tab-puzzles');
  const cerrar = () => { clearTimeout(regreso); regreso = null; cerrarEnigmaDeHistoria({ cerrarVista: true }); abierto = null; };
  // Tras cada jugada se apuntan los intentos; si ya terminó, se deja leer el veredicto y se vuelve a la historia
  const apuntar = () => {
    if (!abierto || !zona.querySelector('.modo-historia')) return;
    const { enigma } = abierto;
    const vista = zona.querySelector('.modo-historia');
    const fin = vista.classList.contains('historia-exito') ? 'exito' : vista.classList.contains('historia-fallo') ? 'fallo' : null;
    const quedan = intentosDeHistoria(enigma.id);
    if (!Number.isFinite(quedan) || (!fin && quedan === enigma.intentos)) return;
    const texto = JSON.stringify({ quedan, fin });
    if (guardado.leer(claveDe(enigma)) === texto) return;
    guardado.escribir(claveDe(enigma), texto);
    alCambiar();
    if (fin && !regreso) regreso = setTimeout(() => { regreso = null; if (zona.classList.contains('active')) volver(); }, 4500);
  };
  new MutationObserver(apuntar).observe(zona, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });

  return {
    abrir(en) {
      const clave = claveDe(en);
      const p = progreso(en);
      if (p?.fin) return;
      // Si ya está abierto solo se vuelve a él: reabrirlo regalaría intentos y cambiaría el tablero
      if (abierto?.clave !== clave) {
        cerrar();
        abierto = { clave, enigma: en };
        abrirEnigmaDeHistoria(en.id, {
          historia: { intentos: en.intentos, quedan: p?.quedan, rotulo: 'Tus intentos', tema: en.tema, mensaje: en.mensaje, datos: en.datos },
          pergamino: `<aside class="enigma-historia mapas-zona">
            <p class="enigma-historia-origen"><i class="fa-solid fa-book-open"></i> ${esc(en.origen)}</p><h3>${esc(en.titulo)}</h3>
            ${en.contexto ? `<p class="enigma-historia-texto">${esc(en.contexto)}</p>` : ''}
            ${en.recompensa ? `<p><i class="fa-solid fa-trophy"></i> <b>Si lo resolvéis:</b> ${esc(en.recompensa)}</p>` : ''}
            ${en.fallo ? `<p><i class="fa-solid fa-skull"></i> <b>Si os rendís:</b> ${esc(en.fallo)}</p>` : ''}</aside>`,
        });
      }
      mostrarTab('puzzles');
      zona.scrollIntoView({ block: 'start', behavior: 'instant' });
    },
    // La escena cambió: si el enigma abierto ya no es el de la historia, se cierra y se vuelve
    revisar(en) {
      if (!abierto || (en && claveDe(en) === abierto.clave)) return;
      const estaba = zona.classList.contains('active');
      cerrar();
      if (estaba) { volver(); avisar('La historia avanzó: el enigma se cerró'); }
    },
  };
}
