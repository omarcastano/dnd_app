// Conexión en vivo con la sala (worker/sala.js). La usan la mesa del máster y la página de los jugadores.
// Se reconecta sola (pantalla bloqueada, cambio de red) y al volver recibe el estado completo.
const URL_SALA = new URL('../../../api/sala', import.meta.url);
URL_SALA.protocol = URL_SALA.protocol === 'https:' ? 'wss:' : 'ws:';

const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const escribir = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {} };
export const guardado = { leer, escribir };

// Identificador de este dispositivo: con él se recupera el héroe elegido
export function tokenLocal() {
  let t = leer('taberna:sala:token');
  if (!t) {
    t = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
    escribir('taberna:sala:token', t);
  }
  return t;
}

export function conectarSala({ clave, grupo = () => undefined, nombre = () => undefined, alEstado, alConexion = () => {}, alError = () => {} }) {
  const token = tokenLocal();
  let ws = null, cerrada = false, listo = false, espera = 500, reintento = null, vigia = null, ultimoPong = 0;
  const marcar = (v) => { if (listo !== v) { listo = v; alConexion(v); } };
  const soltar = () => {
    clearInterval(vigia);
    if (!ws) return;
    ws.onopen = ws.onmessage = ws.onclose = null;
    try { ws.close(); } catch {}
    ws = null;
  };
  const reconectar = () => {
    soltar(); marcar(false);
    if (cerrada) return;
    clearTimeout(reintento);
    reintento = setTimeout(abrir, espera);
    espera = Math.min(espera * 2, 8000);
  };
  function abrir() {
    clearTimeout(reintento);
    soltar();
    ws = new WebSocket(URL_SALA);
    ultimoPong = Date.now();
    ws.onopen = () => ws.send(JSON.stringify({ t: 'hola', token, clave, grupo: grupo(), nombre: nombre() }));
    ws.onmessage = (ev) => {
      ultimoPong = Date.now();
      if (ev.data === 'pong') return;
      let m;
      try { m = JSON.parse(ev.data); } catch { return; }
      if (m.t === 'estado') { espera = 500; marcar(true); alEstado(m); }
      else if (m.t === 'error') { if (['clave', 'expulsado', 'grupo', 'cerrado', 'salio'].includes(m.codigo)) { cerrada = true; soltar(); marcar(false); } alError(m); }
    };
    ws.onclose = reconectar;
    // Latido: detecta conexiones muertas (frecuentes en el móvil) sin esperar al sistema
    vigia = setInterval(() => {
      if (Date.now() - ultimoPong > 45000) return reconectar();
      if (ws?.readyState === WebSocket.OPEN) ws.send('ping');
    }, 20000);
  }
  const revisar = () => { if (!cerrada && document.visibilityState === 'visible') { espera = 500; marcar(false); abrir(); } };
  document.addEventListener('visibilitychange', revisar);
  addEventListener('online', revisar);
  addEventListener('offline', () => marcar(false));
  abrir();
  return {
    enviar(m) { if (!listo || ws?.readyState !== WebSocket.OPEN) return false; ws.send(JSON.stringify(m)); return true; },
    cerrar() { cerrada = true; clearTimeout(reintento); document.removeEventListener('visibilitychange', revisar); soltar(); marcar(false); },
  };
}
