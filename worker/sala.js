// Sala de la partida en vivo: un Worker + un Durable Object que guarda todos los grupos. El resto del sitio se sirve como
// archivos estáticos. El máster (con CLAVE_MASTER) administra los grupos y publica lo que ve cada uno; cada jugador solo
// puede elegir su héroe y cambiar su propia vida y nivel. Los permisos se comprueban aquí, no en la pantalla.
import { DurableObject } from 'cloudflare:workers';

const MAX_HEROES = 8;
const MAX_GRUPOS = 12;
const MAX_PERSONAS = 40;
const PRINCIPAL = 'mesa'; // grupo del enlace /jugadores sin ?g=

const grupoNuevo = (id, nombre) => ({ id, nombre, cerrado: false, vista: null, heroes: {}, personas: {} });
const texto24 = (t) => String(t ?? '').trim().slice(0, 24);
const MAX_MENSAJE = 64 * 1024;
const MAX_MALDICIONES = 12;
const TIPOS_MALDICION = ['vida', 'ataque'];
const MAX_ARMAS = 4;
const MAX_ARMADURAS = 4;
// Dados que lleva cada héroe (solo registro): cuántos de cada tipo
const DADOS = ['ataque-d4', 'ataque-d6', 'sanacion-d4', 'sanacion-d6', 'destreza-d4', 'destreza-d6'];
const ACCESORIOS = ['collar-sanador', 'ojo-alado', 'ojo-arcano', 'pluma-baluarte', 'corona-caido', 'mano-ladrona', 'tablilla-sol', 'murcielago', 'linterna-vigia', 'lupa-rastreador']; // joyas de la tienda que el máster anota en cada héroe
const POCIONES = { vida: 10, dano: 2 }; // pociones permanentes: lo que suma cada una
const MAX_POCIONES = 5;
const MAX_DADOS = 9; // el máster solo registra lo que lleva cada héroe: no cambia ninguna cifra

// Maldiciones de un héroe: «vida» quita vida máxima, «ataque» quita daño a cada ataque. Duran para siempre o hasta la
// próxima taberna. La vida máxima real = la del nivel − las maldiciones de vida (nunca menos de 1).
const castigo = (h, tipo) => (h.maldiciones ?? []).filter((x) => x.tipo === tipo).reduce((t, x) => t + x.puntos, 0);
function ajustarMax(h) {
  h.maldiciones ??= [];
  h.max = Math.max(1, (h.nivel === 2 ? h.max2 : h.max1) + POCIONES.vida * (h.pociones?.vida ?? 0) - castigo(h, 'vida'));
  h.vida = Math.min(h.max, h.vida);
}

export default {
  async fetch(peticion, env) {
    const url = new URL(peticion.url);
    if (url.pathname !== '/api/sala') return env.ASSETS.fetch(peticion);
    if (peticion.headers.get('Upgrade') !== 'websocket') return new Response('Se esperaba un WebSocket', { status: 426 });
    const origen = peticion.headers.get('Origin');
    if (origen && new URL(origen).host !== url.host) return new Response('Origen no permitido', { status: 403 });
    return env.SALA.get(env.SALA.idFromName('mesa')).fetch(peticion);
  },
};

export class Sala extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.grupos = {}; // id → { nombre, cerrado, vista, heroes: token → héroe, personas: token → { pid, nombre, expulsado } }
    ctx.blockConcurrencyWhile(async () => {
      for (const g of (await ctx.storage.list({ prefix: 'grupo:' })).values()) this.grupos[g.id] = g;
      if (!this.grupos[PRINCIPAL]) {
        // Primera vez (o datos de la versión de un solo grupo, que pasan al principal)
        const g = grupoNuevo(PRINCIPAL, 'Mi grupo');
        g.vista = (await ctx.storage.get('vista')) ?? null;
        g.heroes = (await ctx.storage.get('heroes')) ?? {};
        for (const [token, h] of Object.entries(g.heroes)) g.personas[token] = { pid: crypto.randomUUID(), nombre: h.jugador, expulsado: false };
        this.grupos[g.id] = g;
        await this.guardar(g);
        await ctx.storage.delete(['vista', 'heroes']);
      }
    });
    // El latido de los clientes se responde sin despertar el objeto
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  async fetch() {
    const [cliente, servidor] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(servidor);
    return new Response(null, { status: 101, webSocket: cliente });
  }

  guardar(g) { return this.ctx.storage.put(`grupo:${g.id}`, g); }
  primero() { return this.grupos[PRINCIPAL] ?? Object.values(this.grupos)[0]; }
  // Cierra una conexión explicando por qué (el cliente no se reconecta solo)
  echar(ws, codigo, texto) {
    try { ws.send(JSON.stringify({ t: 'error', codigo, texto })); } catch {}
    ws.serializeAttachment(null);
    try { ws.close(1000); } catch {}
  }

  async webSocketMessage(ws, texto) {
    if (typeof texto !== 'string' || texto.length > MAX_MENSAJE) return;
    let m;
    try { m = JSON.parse(texto); } catch { return; }
    if (m?.t === 'hola') return this.saludar(ws, m);
    const yo = ws.deserializeAttachment();
    if (!yo) return;
    if (yo.master) await this.ordenMaster(ws, yo, m);
    else await this.ordenJugador(ws, yo, m);
  }

  async ordenMaster(ws, yo, m) {
    if (m.t === 'crear') {
      if (Object.keys(this.grupos).length >= MAX_GRUPOS) return;
      const g = grupoNuevo(crypto.randomUUID().slice(0, 6), texto24(m.nombre) || 'Grupo nuevo');
      this.grupos[g.id] = g;
      ws.serializeAttachment({ ...yo, grupo: g.id });
      await this.guardar(g);
      return this.difundir();
    }
    const g = this.grupos[m.grupo];
    if (!g) return;
    if (m.t === 'ver') { ws.serializeAttachment({ ...yo, grupo: g.id }); return this.difundir(); }
    if (m.t === 'vista') {
      g.vista = m.vista ?? null;
      // Al llegar a la taberna se levantan solas las maldiciones que duraban hasta entonces
      if (g.vista?.taberna) for (const h of Object.values(g.heroes)) if (h.maldiciones?.some((x) => x.hasta === 'taberna')) { h.maldiciones = h.maldiciones.filter((x) => x.hasta !== 'taberna'); ajustarMax(h); }
    }
    else if (m.t === 'maldecir') {
      const h = Object.values(g.heroes).find((x) => x.id === m.id);
      const puntos = Number(m.puntos);
      if (!h || !TIPOS_MALDICION.includes(m.tipo) || !Number.isInteger(puntos) || puntos < 1 || puntos > 10) return;
      h.maldiciones ??= [];
      if (h.maldiciones.length >= MAX_MALDICIONES) return;
      h.maldiciones.push({ id: crypto.randomUUID().slice(0, 8), tipo: m.tipo, puntos, hasta: m.hasta === 'taberna' ? 'taberna' : 'siempre', motivo: String(m.motivo ?? '').trim().slice(0, 60) });
      ajustarMax(h);
    } else if (m.t === 'levantar') {
      const h = Object.values(g.heroes).find((x) => x.id === m.id);
      if (!h?.maldiciones?.some((x) => x.id === m.mid)) return;
      h.maldiciones = h.maldiciones.filter((x) => x.id !== m.mid);
      ajustarMax(h); // al levantar una de vida sube el máximo, pero la vida perdida no vuelve sola
    }
    else if (m.t === 'equipar') {
      // Registro del equipo: armas (varias) y una sola armadura; el máster lo anota y el jugador lo ve
      const h = Object.values(g.heroes).find((x) => x.id === m.id);
      const valor = Number(m.valor);
      const nombre = String(m.nombre ?? '').trim().slice(0, 40);
      if (!h || !nombre || !['arma', 'armadura'].includes(m.tipo) || !Number.isInteger(valor) || valor < 0 || valor > 20) return;
      const pieza = { id: crypto.randomUUID().slice(0, 8), nombre, valor };
      if (m.tipo === 'arma') {
        h.armas ??= [];
        if (h.armas.length >= MAX_ARMAS) return;
        h.armas.push({ ...pieza, base: valor, nivel: 1, manos: m.manos === 2 ? 2 : 1 }); // valor = daño actual (base + niveles de la forja)
      } else {
        // Varias piezas a la vez (casco, pechera, escudo…), pero no la misma dos veces
        if (h.armadura) { h.armaduras ??= [h.armadura]; h.armadura = null; }
        h.armaduras ??= [];
        if (h.armaduras.length >= MAX_ARMADURAS || h.armaduras.some((x) => x.nombre === nombre)) return;
        h.armaduras.push(pieza);
      }
    } else if (m.t === 'forjar') {
      // La herrera sube (o baja, si se anotó mal) un arma de nivel: nivel 1-3, cada nivel suma +1 de daño
      const h = Object.values(g.heroes).find((x) => x.id === m.id);
      const arma = h?.armas?.find((x) => x.id === m.eid);
      if (!arma || ![1, -1].includes(m.delta)) return;
      arma.nivel ??= 1; arma.base ??= arma.valor - (arma.nivel - 1);
      arma.nivel = Math.min(3, Math.max(1, arma.nivel + m.delta));
      arma.valor = arma.base + arma.nivel - 1;
    } else if (m.t === 'dado') {
      const h = Object.values(g.heroes).find((x) => x.id === m.id);
      if (!h || !DADOS.includes(m.clave) || ![1, -1].includes(m.delta)) return;
      h.dados ??= {};
      const n = Math.min(MAX_DADOS, Math.max(0, (h.dados[m.clave] ?? 0) + m.delta));
      if (n) h.dados[m.clave] = n; else delete h.dados[m.clave];
    } else if (m.t === 'pocion') {
      const h = Object.values(g.heroes).find((x) => x.id === m.id);
      if (!h || !(m.clave in POCIONES) || ![1, -1].includes(m.delta)) return;
      h.pociones ??= {};
      const antes = h.pociones[m.clave] ?? 0;
      const n = Math.min(MAX_POCIONES, Math.max(0, antes + m.delta));
      if (n === antes) return;
      if (n) h.pociones[m.clave] = n; else delete h.pociones[m.clave];
      ajustarMax(h);
      // Al tomarla, la vida sube lo mismo que el máximo; al deshacerla, la vida se recorta sola al nuevo máximo
      if (m.clave === 'vida' && m.delta === 1) h.vida = Math.min(h.max, h.vida + POCIONES.vida);
    } else if (m.t === 'accesorio') {
      const h = Object.values(g.heroes).find((x) => x.id === m.id);
      if (!h || !ACCESORIOS.includes(m.clave)) return;
      h.accesorios = (h.accesorios ?? []).filter((x) => x !== m.clave);
      if (m.puesto) h.accesorios.push(m.clave);
    } else if (m.t === 'desequipar') {
      const h = Object.values(g.heroes).find((x) => x.id === m.id);
      if (!h) return;
      if (h.armadura) { h.armaduras ??= [h.armadura]; h.armadura = null; } // dato de la versión de una sola armadura
      if (h.armaduras?.some((x) => x.id === m.eid)) h.armaduras = h.armaduras.filter((x) => x.id !== m.eid);
      else h.armas = (h.armas ?? []).filter((x) => x.id !== m.eid);
    }
    else if (m.t === 'renombrar') g.nombre = texto24(m.nombre) || g.nombre;
    else if (m.t === 'entrada') g.cerrado = Boolean(m.cerrado);
    else if (m.t === 'nueva') { g.vista = null; g.heroes = {}; g.personas = {}; }
    else if (m.t === 'liberar') {
      const token = Object.keys(g.heroes).find((k) => g.heroes[k].id === m.id);
      if (!token) return;
      delete g.heroes[token];
    } else if (m.t === 'expulsar' || m.t === 'readmitir') {
      const token = Object.keys(g.personas).find((k) => g.personas[k].pid === m.pid);
      if (!token) return;
      g.personas[token].expulsado = m.t === 'expulsar';
      if (m.t === 'expulsar') {
        delete g.heroes[token];
        for (const s of this.ctx.getWebSockets()) {
          const a = s.deserializeAttachment();
          if (a && !a.master && a.grupo === g.id && a.token === token) this.echar(s, 'expulsado', 'El máster te sacó de este grupo');
        }
      }
    } else if (m.t === 'borrar') {
      if (g.id === PRINCIPAL) return; // el del enlace /jugadores no se borra
      delete this.grupos[g.id];
      await this.ctx.storage.delete(`grupo:${g.id}`);
      for (const s of this.ctx.getWebSockets()) {
        const a = s.deserializeAttachment();
        if (a?.grupo !== g.id) continue;
        if (a.master) s.serializeAttachment({ ...a, grupo: this.primero().id });
        else this.echar(s, 'grupo', 'Este grupo ya no existe');
      }
      return this.difundir();
    } else return;
    await this.guardar(g);
    this.difundir();
  }

  async ordenJugador(ws, yo, m) {
    const g = this.grupos[yo.grupo];
    if (!g) return;
    if (m.t === 'elegir') { if (!(await this.elegir(ws, g, yo.token, m))) return; }
    else if (m.t === 'dejar') delete g.heroes[yo.token];
    else if (m.t === 'salir') {
      // Se va de la partida: libera su héroe y deja de figurar en el grupo (en todas sus pestañas)
      delete g.heroes[yo.token];
      delete g.personas[yo.token];
      for (const s of this.ctx.getWebSockets()) {
        const a = s.deserializeAttachment();
        if (a && !a.master && a.grupo === g.id && a.token === yo.token) this.echar(s, 'salio', 'Saliste de la partida');
      }
    }
    else if (m.t === 'vida') {
      const h = g.heroes[yo.token];
      if (!h || !Number.isInteger(m.delta)) return;
      h.vida = Math.min(h.max, Math.max(0, h.vida + m.delta));
    } else if (m.t === 'nivel') {
      const h = g.heroes[yo.token];
      if (!h || ![1, 2].includes(m.nivel) || m.nivel === h.nivel) return;
      h.nivel = m.nivel;
      if (m.nivel === 2) h.vida += h.max2 - h.max1;
      ajustarMax(h);
    } else return;
    await this.guardar(g);
    this.difundir();
  }

  webSocketClose(ws, codigo) { try { ws.close(codigo === 1005 || codigo === 1006 ? 1000 : codigo); } catch {} this.difundir(ws); }
  webSocketError(ws) { this.difundir(ws); }

  async saludar(ws, m) {
    const token = String(m.token ?? '').slice(0, 64);
    if (token.length < 8) return;
    if (m.clave !== undefined) {
      if (!this.env.CLAVE_MASTER || m.clave !== this.env.CLAVE_MASTER) return this.echar(ws, 'clave', 'Clave de máster incorrecta');
      ws.serializeAttachment({ token, master: true, grupo: (this.grupos[m.grupo] ?? this.primero()).id });
      return this.difundir();
    }
    const g = this.grupos[m.grupo || PRINCIPAL];
    if (!g) return this.echar(ws, 'grupo', 'Este grupo ya no existe: pide el enlace al máster');
    let persona = g.personas[token];
    if (persona?.expulsado) return this.echar(ws, 'expulsado', 'El máster te sacó de este grupo');
    if (!persona) {
      // Con la entrada cerrada solo vuelven quienes ya estaban
      if (g.cerrado) return this.echar(ws, 'cerrado', 'El grupo está cerrado: pide al máster que abra la entrada');
      if (Object.keys(g.personas).length >= MAX_PERSONAS) {
        const dentro = this.presentes(g.id);
        for (const [k, p] of Object.entries(g.personas)) if (!dentro.has(k) && !p.expulsado && !g.heroes[k]) delete g.personas[k];
        if (Object.keys(g.personas).length >= MAX_PERSONAS) return this.echar(ws, 'cerrado', 'El grupo está lleno');
      }
      persona = g.personas[token] = { pid: crypto.randomUUID(), nombre: '', expulsado: false };
    }
    persona.nombre = texto24(m.nombre) || persona.nombre;
    ws.serializeAttachment({ token, master: false, grupo: g.id });
    await this.guardar(g);
    this.difundir();
  }

  presentes(grupo, saliente) {
    return new Set(this.ctx.getWebSockets().filter((s) => s !== saliente).map((s) => s.deserializeAttachment())
      .filter((a) => a && !a.master && a.grupo === grupo).map((a) => a.token));
  }

  // El héroe se valida contra el JSON de la clase publicado: de ahí salen nombre, retrato y vida máxima
  async elegir(ws, g, token, m) {
    const error = (texto) => { ws.send(JSON.stringify({ t: 'error', codigo: 'elegir', texto })); return false; };
    if (!/^[a-z0-9-]{1,40}$/.test(m.clase ?? '')) return error('Clase desconocida');
    const r = await this.env.ASSETS.fetch(new URL(`https://sitio/personajes/clases/${m.clase}/${m.clase}.json`));
    if (!r.ok) return error('Clase desconocida');
    const datos = await r.json();
    const [quien, poderes, dones] = datos.seleccion ?? [];
    const opcion = quien?.opciones.find((o) => o.cartas[0] === m.personaje);
    const poder = poderes?.opciones[m.poder];
    const don = dones?.opciones[m.don];
    const carta = datos.cartas.find((c) => c.id === m.personaje);
    if (!opcion || !poder || !don || !carta) return error('Ese héroe no existe');
    if (!g.personas[token] || g.personas[token].expulsado) return false;
    // Nadie puede llevar exactamente el mismo personaje que otro del grupo (la clase sí puede repetirse)
    if (Object.entries(g.heroes).some(([t, h]) => t !== token && h.clase === m.clase && h.personaje === m.personaje)) return error('Ese personaje ya está elegido');
    if (!g.heroes[token] && Object.keys(g.heroes).length >= MAX_HEROES) return error('El grupo está lleno');
    const max1 = poder.vida ?? 10;
    const jugador = texto24(m.jugador) || 'Jugador';
    g.personas[token].nombre = jugador;
    // Las maldiciones y el equipo son de quien juega: si cambia de héroe, se los lleva
    const maldiciones = g.heroes[token]?.maldiciones ?? [];
    const armas = g.heroes[token]?.armas ?? [];
    const prev = g.heroes[token];
    const dados = prev?.dados ?? {};
    const accesorios = prev?.accesorios ?? [];
    const pociones = prev?.pociones ?? {};
    const armaduras = prev?.armaduras ?? (prev?.armadura ? [prev.armadura] : []);
    g.heroes[token] = {
      id: g.heroes[token]?.id ?? crypto.randomUUID(), jugador,
      clase: m.clase, claseNombre: datos.clase?.nombre ?? m.clase, personaje: m.personaje, nombre: carta.nombre,
      imagen: `personajes/clases/${m.clase}/${carta.imagen ?? `imagenes/${carta.id}.webp`}`,
      poder: m.poder, poderNombre: poder.etiqueta, don: m.don, donNombre: don.etiqueta,
      nivel: 1, max1, max2: poder.vida_nivel_2 ?? max1, max: max1, vida: max1, maldiciones, armas, armaduras, dados, accesorios, pociones,
    };
    ajustarMax(g.heroes[token]);
    return true;
  }

  // Cada conexión recibe el estado de su grupo (los tokens nunca salen de aquí); el máster, además, la administración
  difundir(saliente) {
    const sockets = this.ctx.getWebSockets().filter((s) => s !== saliente);
    for (const s of sockets) {
      const yo = s.deserializeAttachment();
      const g = yo && this.grupos[yo.grupo];
      if (!g) continue;
      const dentro = this.presentes(g.id, saliente);
      const heroes = Object.entries(g.heroes).map(([token, h]) => ({ ...h, pid: yo.master ? g.personas[token]?.pid : undefined, mio: !yo.master && token === yo.token, conectado: dentro.has(token) }));
      const estado = { t: 'estado', master: yo.master, grupo: g.id, nombreGrupo: g.nombre, cerrado: g.cerrado, vista: g.vista, heroes, mirando: dentro.size };
      if (yo.master) {
        estado.grupos = Object.values(this.grupos).sort((a, b) => (b.id === PRINCIPAL) - (a.id === PRINCIPAL)).map((x) => ({ id: x.id, nombre: x.nombre, heroes: Object.keys(x.heroes).length, conectados: this.presentes(x.id, saliente).size }));
        estado.personas = Object.entries(g.personas).map(([token, p]) => ({ pid: p.pid, nombre: p.nombre, expulsado: p.expulsado, conectado: dentro.has(token), conHeroe: Boolean(g.heroes[token]) }));
      }
      try { s.send(JSON.stringify(estado)); } catch {}
    }
  }
}
