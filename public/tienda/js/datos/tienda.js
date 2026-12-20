// Mercancía de la taberna.
// `table` es la fuente de verdad de precios y unidades: la leen también el botín de bestias/PNJ
// (personajes/app/combate.js) y el simulador (simulacion/simular.py), así que cada fila mantiene
// su forma: [nombre, unidades, precio, valor, (manos)].
// `lema` es la frase de entrada y `reglas` las normas, cada una con su icono y un título corto.
export const groups = [
  {
    name: "Comida",
    icon: '<i class="fa-solid fa-utensils" style="color:var(--cobre)"></i>',
    lema: "Comer es la forma de recuperar vida. Fuera de las habilidades de sanación, no hay otra.",
    reglas: [
      { icono: "clock", titulo: "Cuándo", texto: "Puedes comer dentro y fuera de combate." },
      { icono: "hourglass-half", titulo: "En combate", texto: "Comer ocupa tu turno: ese turno no atacas, te curas." },
      { icono: "circle-question", titulo: "Sushi mágico", texto: "Nadie sabe cuánto cura hasta que se lo come." }
    ],
    headers: ["Comida", "Unidades", "Precio", "Cura"],
    table: [
      ["Tarta de fresa", 4, 3, 2],
      ["Huevos fritos", 3, 4, 3],
      ["Postres", 8, 2, 1],
      ["Calentado", 3, 5, 4],
      ["Panes", 4, 3, 2],
      ["Sushi magico", 1, 6, "Desconocido"]
    ],
    items: []
  },
  {
    name: "Bebidas",
    icon: '<i class="fa-solid fa-beer-mug-empty" style="color:var(--oro)"></i>',
    lema: "Beber también cura, igual que comer. La de alcohol cura más, pero se sube a la cabeza.",
    reglas: [
      { icono: "clock", titulo: "Cuándo", texto: "Puedes beber dentro y fuera de combate." },
      { icono: "hourglass-half", titulo: "En combate", texto: "Beber ocupa tu turno: ese turno no atacas, te curas." },
      { icono: "face-dizzy", titulo: "Embriagado", tono: "aviso", texto: "La bebida con alcohol te deja <b>−3 en tus tiradas de ataque durante 2 turnos</b>. Si la bebes en combate, cuenta desde ese momento; si la bebes fuera, te dura los 2 primeros turnos del siguiente combate." }
    ],
    headers: ["Bebida", "Unidades", "Precio", "Cura"],
    table: [
      ["Con alcohol", 8, 4, 4],
      ["Sin alcohol", 8, 3, 2]
    ],
    items: []
  },
  {
    name: "Armas",
    icon: '<i class="fa-solid fa-khanda" style="color:var(--sangre)"></i>',
    lema: "Cada arma suma daño a todo lo que golpeas.",
    reglas: [
      { icono: "hand", titulo: "Dos manos", texto: "Tienes 2 manos. Un arma de <b>1 mano</b> te deja la otra libre para una segunda arma; una de <b>2 manos</b> las ocupa las dos y no puedes llevar otra." },
      { icono: "burst", titulo: "Daño", texto: "Cuando aciertas un ataque, sumas el daño (+) de las armas que llevas al daño de tu habilidad. Si fallas, no suman nada." },
      { icono: "scroll", titulo: "Tu clase", tono: "aviso", texto: "Solo puedes usar las armas que aparecen en la carta de tu clase. Mírala antes de comprar." }
    ],
    headers: ["Arma", "Unidades", "Precio", "Daño", "Manos"],
    table: [
      ["Espada corta", 7, 4, 1, 1],
      ["Espada larga", 1, 5, 2, 1],
      ["Alabarda", 6, 7, 3, 2],
      ["Espada doble", 1, 7, 3, 2],
      ["Puñal", 1, 3, 1, 1],
      ["Daga", 4, 4, 1, 1],
      ["Arco", 2, 6, 2, 2],
      ["Hacha corta", 2, 4, 1, 1],
      ["Maza", 1, 5, 2, 1],
      ["Bastón", 3, 4, 1, 1],
      ["Libro de conjuros", 3, 4, 1, 1]
    ],
    items: []
  },
  {
    name: "Armaduras",
    icon: '<i class="fa-solid fa-user-shield" style="color:var(--hielo)"></i>',
    lema: "La armadura te quita daño de cada golpe que recibes.",
    reglas: [
      { icono: "user-shield", titulo: "Solo una", texto: "Puedes llevar una sola armadura a la vez (los escudos cuentan como armadura)." },
      { icono: "shield-halved", titulo: "Cómo protege", texto: "A cada golpe que te dan le restas los puntos de tu armadura. Un golpe que acierta siempre hace <b>al menos 1</b> de daño." },
      { icono: "scroll", titulo: "Tu clase", tono: "aviso", texto: "Los escudos, grande o pequeño, solo los pueden llevar las clases que tienen escudo en su carta." }
    ],
    headers: ["Armadura", "Unidades", "Precio", "Reduce"],
    table: [
      ['<i class="fa-solid fa-shield-halved" style="color:var(--hielo)"></i> Escudo grande', 3, 5, 4],
      ['<i class="fa-solid fa-shield" style="color:var(--hielo)"></i> Escudo pequeño', 3, 3, 2],
      ['<svg viewBox="0 0 64 64" width="28" height="28"><path d="M32 8 L48 20 L50 44 L42 54 L22 54 L14 44 L16 20 Z" fill="none" stroke="#8e6b3e" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 20 L32 14 L40 20" fill="none" stroke="#8e6b3e" stroke-width="2.5" stroke-linejoin="round"/><line x1="32" y1="14" x2="32" y2="48" stroke="#8e6b3e" stroke-width="2" opacity="0.5"/><line x1="18" y1="32" x2="46" y2="32" stroke="#8e6b3e" stroke-width="2" opacity="0.5"/></svg> Pechera', 5, 7, 5],
      ['<svg viewBox="0 0 64 64" width="28" height="28"><path d="M12 38c0-16 8-26 20-26s20 10 20 26" fill="none" stroke="#7f8c8d" stroke-width="4" stroke-linecap="round"/><rect x="8" y="36" width="48" height="8" rx="3" fill="#7f8c8d" opacity="0.9"/><rect x="28" y="20" width="8" height="24" rx="2" fill="#1a1008" opacity="0.6"/><path d="M14 44v8M50 44v8" stroke="#7f8c8d" stroke-width="3" stroke-linecap="round"/></svg> Casco', 6, 6, 3]
    ],
    items: []
  },
  {
    name: "Joyería",
    icon: '<i class="fa-solid fa-gem" style="color:var(--esmeralda)"></i>',
    nuevo: true,
    lema: "Collares, anillos, aretes y abalorios: objetos que no pegan ni protegen, pero cambian cómo funcionan tus habilidades.",
    reglas: [
      { icono: "ring", titulo: "Se llevan puestos", texto: "Una joya funciona mientras la lleves puesta. La compras en la barra y el máster la anota en tu héroe." },
      { icono: "heart-pulse", titulo: "Solo sanadores", tono: "aviso", texto: "El collar solo sirve a quien tiene habilidades de sanación en su carta (druida, paladín, chamana)." }
    ],
    headers: ["Joya", "Unidades", "Precio", "Efecto"],
    table: [
      ['<svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true"><path d="M32 56C12 42 6 32 6 22a13 13 0 0 1 26-4 13 13 0 0 1 26 4c0 10-6 20-26 34z" fill="none" stroke="#2f9e6b" stroke-width="4" stroke-linejoin="round"/><path d="M18 30q14-14 28 0q-14 14-28 0z" fill="none" stroke="#c9a24b" stroke-width="3"/><circle cx="32" cy="30" r="4.5" fill="#2f9e6b"/></svg> Collar del Ojo Sanador <span class="tienda-nuevo">NUEVO</span>', 2, 6, "Puede curar en área"]
    ],
    items: []
  },
  {
    name: "Consumibles",
    icon: '<i class="fa-solid fa-flask-vial" style="color:var(--rubi)"></i>',
    nuevo: true,
    lema: "Pociones y pergaminos de un solo uso: se gastan al usarlos y no son comida ni bebida.",
    reglas: [
      { icono: "hourglass-half", titulo: "Un solo uso", texto: "Cada poción o pergamino se gasta al usarlo." },
      { icono: "bolt", titulo: "En cualquier momento", texto: "La poción de curación y el pergamino de resurrección se usan en cualquier instante y <b>no gastan tu turno</b>." },
      { icono: "dice-d20", titulo: "Antes de atacar", texto: "La <b>poción de furia</b> se bebe antes de un ataque: tira el dado (0 a 9) y ese valor se <b>suma al daño</b> de ese ataque." },
      { icono: "infinity", titulo: "Permanentes", tono: "aviso", texto: "Las pociones de <b>vida máxima</b> y de <b>daño</b> duran para siempre: el máster anota en tu héroe que te la tomaste." }
    ],
    headers: ["Consumible", "Unidades", "Precio", "Efecto"],
    table: [
      ['<i class="fa-solid fa-flask" style="color:var(--rubi)"></i> Poción de curación <span class="tienda-nuevo">NUEVO</span>', 11, 6, "Cura de 0 a 8 de vida, según la suerte del dado"],
      ['<i class="fa-solid fa-fire-flame-curved" style="color:var(--sangre)"></i> Poción de furia <span class="tienda-nuevo">NUEVO</span>', 5, 9, "Te la bebes antes de atacar: suma de 0 a 9 de daño a ese ataque, según la suerte del dado"],
      ['<i class="fa-solid fa-scroll" style="color:var(--oro)"></i> Pergamino de resurrección <span class="tienda-nuevo">NUEVO</span>', 2, 10, "Revive a un aliado caído con 3 de vida"],
      ['<i class="fa-solid fa-heart-circle-plus" style="color:var(--sangre)"></i> Poción de vida máxima extendida <span class="tienda-nuevo">NUEVO</span>', 1, 15, "+10 de vida máxima, para siempre"],
      ['<i class="fa-solid fa-hand-fist" style="color:var(--rubi)"></i> Poción de daño <span class="tienda-nuevo">NUEVO</span>', 1, 15, "+2 de daño en todas tus habilidades, para siempre"]
    ],
    items: []
  },
  {
    name: "Dados",
    icon: '<i class="fa-solid fa-dice" style="color:var(--rubi)"></i>',
    vista: "dados",
    lema: "Un dado extra que tiras junto al d20 y sumas a la tirada.",
    reglas: [
      { icono: "plus", titulo: "Cómo se usa", texto: "Tiras el d20 y, a la vez, tu dado. Sumas los dos. Ejemplo: sacas <b>12</b> en el d20 y <b>3</b> en el d4 → tienes <b>15</b>." },
      { icono: "dice", titulo: "d4 o d6", texto: "El <b>d4</b> suma de 1 a 4 y es más barato. El <b>d6</b> suma de 1 a 6 y cuesta más. Los dos existen en los tres tipos." },
      { icono: "scale-balanced", titulo: "Precios", texto: "Los de ataque y destreza cuestan más porque los usa cualquiera; el de sanación solo sirve a quien cura." }
    ],
    // Cada tipo explica a qué tirada se suma; sus filas de `table` empiezan por «Dado de <tipo>».
    tipos: [
      { id: "ataque", nombre: "Ataque", color: "var(--rubi)", icono: "hand-fist", texto: "Se suma a tus tiradas de ataque y al resto de tus habilidades, menos las de curar." },
      { id: "sanacion", nombre: "Sanación", color: "var(--esmeralda)", icono: "heart-pulse", texto: "Se suma a la tirada de tus habilidades de curar. No suma al comer ni al beber." },
      { id: "destreza", nombre: "Destreza", color: "var(--hielo)", icono: "hand-sparkles", texto: "Se suma al abrir cofres, al intentar robar al tabernero y a la iniciativa (quién ataca primero)." }
    ],
    headers: ["Dado", "Unidades", "Precio", "Sirve para"],
    table: [
      ["Dado de ataque d4", 5, 4, "Ataque"],
      ["Dado de ataque d6", 2, 6, "Ataque"],
      ["Dado de sanación d4", 4, 3, "Curar"],
      ["Dado de sanación d6", 2, 5, "Curar"],
      ["Dado de destreza d4", 4, 4, "Destreza"],
      ["Dado de destreza d6", 2, 6, "Destreza"]
    ],
    items: []
  }
];
