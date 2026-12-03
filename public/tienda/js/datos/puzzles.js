// Enigmas que existen. Solo los que usa una campaña: se irán añadiendo a medida que se construyan los capítulos.
// `code`: código de 4 cifras que da el máster para practicar el enigma fuera del libro (lo lista el panel Admin).
// `aparece`: dónde sale en el libro de campañas (solo para mostrarlo en la portada de Enigmas).
export const puzzleCodes = [
  {
    id: "cipher", name: "Cifrado César", code: "2211", difficulty: "Muy difícil", icon: '<i class="fa-solid fa-scroll"></i>',
    resumen: "Un mensaje con cada letra corrida el mismo número de puestos. Deducid el salto con una palabra conocida y traducid a mano.",
    aparece: [{ campana: "El Aliento Helado", capitulo: "I", titulo: "El cuaderno de Tormund" }]
  },
  {
    id: "lightsout", name: "Lights Out", code: "7309", difficulty: "Difícil", icon: '<i class="fa-solid fa-sun"></i>',
    resumen: "Cada toque cambia una casilla y sus cuatro vecinas. Dejadlas todas apagadas con los toques justos.",
    aparece: [{ campana: "El Aliento Helado", capitulo: "II", titulo: "Las runas de la llama" }]
  },
  {
    id: "hitori", name: "Hitori", code: "4826", difficulty: "Difícil", icon: '<i class="fa-solid fa-table-cells"></i>',
    resumen: "Tachad casillas hasta que ningún número se repita en su fila ni en su columna, sin tachadas pegadas y con las demás unidas.",
    aparece: [{ campana: "El Aliento Helado", capitulo: "III", titulo: "Las runas del cristal" }]
  },
  {
    id: "polvora", name: "Las cargas del cañón", code: "5163", difficulty: "Difícil", icon: '<i class="fa-solid fa-bomb"></i>',
    resumen: "Cinco saquitos de pólvora distintos, de siete, en su orden exacto. Cruzad los apuntes de tiza del artillero y deducid la carga.",
    aparece: [{ campana: "El Aliento Helado", capitulo: "IV", titulo: "Las cargas del cañón" }]
  }
];
