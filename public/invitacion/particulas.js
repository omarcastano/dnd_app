// Partículas ligeras en un <canvas> de la invitación: brasas de chimenea que suben o nieve que cae.
// Un sprite pre-dibujado por tipo (nada de shadowBlur), se pausa fuera de pantalla y con la pestaña oculta,
// y no se anima con prefers-reduced-motion.

const TIPOS = {
  brasas: {
    color: (a) => `hsla(${22 + Math.random() * 22}, 100%, ${58 + Math.random() * 14}%, ${a})`,
    nacer: (w, h) => ({ x: Math.random() * w, y: h + 10, vx: (Math.random() - 0.5) * 12, vy: -(18 + Math.random() * 46),
      r: 0.8 + Math.random() * 2.6, vida: 4 + Math.random() * 6, fase: Math.random() * 6.3 }),
    ondulacion: 14,
    luz: 'lighter',
  },
  nieve: {
    color: (a) => `rgba(255, 255, 255, ${a})`,
    nacer: (w, h, inicio) => ({ x: Math.random() * w, y: inicio ? Math.random() * h : -10, vx: -6 + Math.random() * 4, vy: 14 + Math.random() * 26,
      r: 0.8 + Math.random() * 2.2, vida: 40, fase: Math.random() * 6.3 }),
    ondulacion: 10,
    luz: 'source-over',
  },
};

function sprite(tipo) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, TIPOS[tipo].color(1));
  grad.addColorStop(0.25, TIPOS[tipo].color(0.75));
  grad.addColorStop(1, TIPOS[tipo].color(0));
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  return c;
}

export function particulas(lienzo, { tipo = 'brasas', densidad = 1 } = {}) {
  if (!lienzo || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const t = TIPOS[tipo];
  const ctx = lienzo.getContext('2d');
  // Varios sprites con tonos algo distintos para que las brasas no sean todas iguales
  const sprites = Array.from({ length: 4 }, () => sprite(tipo));
  let ancho = 0, alto = 0, lista = [], visible = false, cuadro = 0, antes = 0;

  const medir = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    ancho = lienzo.clientWidth; alto = lienzo.clientHeight;
    lienzo.width = Math.round(ancho * dpr); lienzo.height = Math.round(alto * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const total = Math.round(Math.min(140, (ancho * alto) / 9000) * densidad);
    while (lista.length < total) lista.push(nueva(true));
    lista.length = total;
  };
  const nueva = (inicio) => {
    const p = t.nacer(ancho, alto, inicio);
    if (inicio && tipo === 'brasas') p.y = alto * (0.3 + Math.random() * 0.8);
    p.edad = inicio ? Math.random() * p.vida : 0;
    p.s = sprites[Math.floor(Math.random() * sprites.length)];
    return p;
  };

  const paso = (ahora) => {
    cuadro = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, (ahora - (antes || ahora)) / 1000);
    antes = ahora;
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalCompositeOperation = t.luz;
    lista.forEach((p, i) => {
      p.edad += dt;
      p.x += (p.vx + Math.sin(p.edad * 1.3 + p.fase) * t.ondulacion) * dt;
      p.y += p.vy * dt;
      if (p.edad > p.vida || p.y < -20 || p.y > alto + 20 || p.x < -20 || p.x > ancho + 20) { lista[i] = nueva(false); return; }
      // Las brasas titilan y se apagan al final de su vida; la nieve aparece y desaparece suave
      const f = p.edad / p.vida;
      const a = tipo === 'brasas'
        ? Math.min(1, f * 6) * (1 - f) * (0.65 + 0.35 * Math.sin(p.edad * 9 + p.fase))
        : 0.75 * Math.min(1, p.edad * 2);
      ctx.globalAlpha = Math.max(0, a);
      const d = p.r * 6;
      ctx.drawImage(p.s, p.x - d / 2, p.y - d / 2, d, d);
    });
    ctx.globalAlpha = 1;
    cuadro = requestAnimationFrame(paso);
  };
  const arrancar = () => { if (!cuadro && visible && !document.hidden) { antes = 0; cuadro = requestAnimationFrame(paso); } };

  medir();
  new ResizeObserver(medir).observe(lienzo);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; arrancar(); }).observe(lienzo);
  document.addEventListener('visibilitychange', arrancar);
}
