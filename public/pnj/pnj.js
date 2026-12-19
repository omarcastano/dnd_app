// Pestaña «PNJ»: personajes no jugadores (tabernera, capitán de la guardia, contrabandista…). Misma vista que el Bestiario
// (motor común de personajes/app/combate.js: vida 4/5/6, botín, robo del Pícaro) y los números del mismo nivel de enemigos.json.
// Lo que les hace distintos de las bestias: una REACCIÓN (una vez por combate, la dispara algo que hace el grupo), un TRATO
// (se les puede convencer sin pelear: d20 contra la cifra de su nivel). El panel de combate es el mismo que el de las bestias, sin nada propio.
import { montarCatalogo } from '../personajes/app/combate.js?v=22';
import { RAIZ_PNJ as RAIZ, cartaPnj, subtituloPnj } from './carta.js?v=10';

export async function initPnj() {
  const raiz = document.querySelector('.bestiario.pnj');
  const zona = document.getElementById('pnj-catalogo');
  if (!raiz || !zona) return;
  try {
    const [pnj, enemigos] = await Promise.all(['pnj.json', '../enemigos/enemigos.json']
      .map(async (r) => (await fetch(new URL(r, RAIZ), { cache: 'no-cache' })).json()));
    const reglas = pnj.reglas;
    montarCatalogo(raiz, zona, { niveles: enemigos.niveles, fichas: pnj.pnj }, {
      carta: cartaPnj(reglas),
      subtitulo: subtituloPnj,
      raizUrl: RAIZ, atributo: 'pnj', columna: 'Personaje', volver: '← Personajes', vacio: 'Aún no hay personajes', prefijo: 'taberna:pnj',
    });
  } catch (err) {
    console.error(err);
    zona.innerHTML = '<p class="estado alerta">No se pudieron cargar los personajes</p>';
  }
}
