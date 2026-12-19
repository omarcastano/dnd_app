import { cargarPartes } from "./nucleo/partes.js?v=3";
import { initAmbiente } from "./nucleo/ambiente.js";
import { initNavegacion } from "./nucleo/navegacion.js?v=6";
import { initTienda } from "./secciones/tienda.js?v=4";
import { initCofres } from "./secciones/cofres.js?v=4";
import { initAdmin } from "./secciones/admin.js?v=5";
import { initHeroes } from "./secciones/heroes.js?v=9";
import { initBestiario } from "./secciones/bestiario.js?v=19";
import { initPnj } from "./secciones/pnj.js?v=13";
import { initMapas } from "./secciones/mapas.js?v=172";
import { initTabernaPnj } from "./secciones/taberna-pnj.js?v=30";
import { initTablas } from "./secciones/tablas.js";
import { initSala } from "./secciones/sala.js?v=23";
import { initMenu } from "./puzzles/menu.js?v=5";
import { initLightsOut } from "./puzzles/lightsout.js?v=4";
import { initCipher } from "./puzzles/cifrado.js?v=6";
import { initHitori } from "./puzzles/hitori.js?v=3";
import { initPolvora } from "./puzzles/polvora.js?v=2";

// Se ejecutan en orden una vez cargadas las partes HTML. initTablas va al final: envuelve las tablas ya generadas.
const MODULOS = [
  initAmbiente, initNavegacion,
  () => initTienda({ editable: true }), initTabernaPnj, initCofres, initAdmin, initHeroes, initBestiario, initPnj, initMapas,
  initMenu, initLightsOut, initCipher, initHitori, initPolvora,
  initTablas, initSala
];

async function iniciar() {
  try {
    await cargarPartes();
  } catch (error) {
    const aviso = document.createElement("p");
    aviso.className = "puzzle-message";
    aviso.textContent = `La tienda no se pudo abrir. ${error.message}`;
    document.body.prepend(aviso);
    return;
  }
  // Cada módulo arranca aislado: si uno falla (síncrono o async), solo se queda sin funcionar su pestaña.
  MODULOS.forEach(iniciarModulo => {
    const nombre = iniciarModulo.name || "módulo";
    try {
      const resultado = iniciarModulo();
      if (resultado && typeof resultado.catch === "function") {
        resultado.catch(error => console.error(`[${nombre}] falló al arrancar:`, error));
      }
    } catch (error) {
      console.error(`[${nombre}] falló al arrancar:`, error);
    }
  });
}

iniciar();
