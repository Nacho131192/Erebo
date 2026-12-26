/* SIMULADOR DE EQUILIBRIO del motor en tiempo real (2026-12-05). Uso, desde la carpeta Erebo:
     node tools/simulador.mjs            (rápido: pocas partidas, para comprobar que funciona)
     node tools/simulador.mjs 100        (100 partidas por héroe y prueba; tarda más)
   Usa la lógica de verdad del motor (tools/motor-node.mjs) sin dibujar, a toda velocidad, con semillas distintas.
   Tres pruebas:
     A · Duelo: el héroe, quieto, contra UN Borrado que viene desde lejos. Cuánto tarda en deshacerlo y cuánto le quita.
     B · Rodeado: el héroe, quieto, contra grupos de 3, 5 y 10 Borrados. Cuánto aguanta y a cuántos deshace.
     C · Partida entera: un PILOTO AUTOMÁTICO juega las Ruinas de prueba (va a los objetivos, se aparta de los Borrados si
         lleva arma a distancia, usa habilidades) hasta ganar, caer o 15 minutos.
   AVISO: el piloto no juega como una persona (no esquiva con cabeza ni elige bien). Las cifras sirven para COMPARAR héroes,
   armas y enemigos entre sí, no como la dificultad real. El informe se guarda en docs/simulacion-equilibrio.md. */
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {motor} from "./motor-node.mjs";

const N = Math.max(1, +process.argv[2] || 12);
/* opciones: --don=15 (porcentaje de cada don temporal; por defecto 10) · --solo-partida (solo la prueba C; escribe docs/simulacion-dones-<don>.md) */
const OPC = process.argv.slice(3), opc = k => (OPC.find(a => a.startsWith(k)) || "").split("=")[1];
const SOLO_C = OPC.includes("--solo-partida");
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const M = motor(), R = M.RTR, P = M.PASOS;
/* --asistido (2026-12-26): con el combate asistido. El piloto aprende a esquivar: reacciona a tres de cada cuatro golpes que le van a dar, cuando les
   queda menos de una quinta de segundo. Escribe docs/simulacion-asistido.md, para comparar con la de siempre */
const ASIS = OPC.includes("--asistido") || process.argv[2] === "--asistido", partida0 = M.partida, paso0 = M.paso;
if (ASIS) { M.partida = o => partida0(Object.assign({combate: "asistido"}, o));
  M.paso = (e, ent) => { let esq = false; for (const a of e.avisos || []) if (a.t < .2 && !a.visto && M.RTN.dentro(e.heroe, a)) { a.visto = 1; if (e.azar() < .75) esq = true; } return paso0(e, Object.assign({}, ent, {esq})); }; }
M.RTM.MAPAS.push({id: "arena", nombre: "Arena", tam: [3000, 3000], inicio: [1500, 1500], muros: [], obstaculos: [], objetivos: []});

/* héroes que se comparan: todos de nivel 1 y Vida 9 salvo que se diga */
const BALLESTA = {g: "equipo", n: "Arco", k: '18", A1'};   /* 2026-12-11: armas iniciales (un golpe) y Defensa por clase */
const HEROES = [
  {id: "bal-d4", nombre: "Arco A1 · Paladín (Defensa 10)", f: {prof: "Paladín", sk: [BALLESTA]}, dist: true},
  {id: "bal-d6", nombre: "Arco A1 · Mago (Defensa 3)", f: {prof: "Mago", sk: [BALLESTA]}, dist: true},
  {id: "bal-p2", nombre: "Arco A1 Penetración 2 · Guerrero (Defensa 9)", f: {sk: [{g: "equipo", n: "Arco pesado", k: '18", A1, Penetración(2)'}]}, dist: true},
  {id: "esp-d4", nombre: "Espada A1 · Guerrero (cuerpo a cuerpo)", f: {sk: [{g: "equipo", n: "Espada", k: "A1"}]}, dist: false},
  {id: "bal-n15", nombre: "Arco A1 · Guerrero · nivel 15", f: {nivel: 15, sk: [BALLESTA]}, dist: true},
];
const TIPOS = ["errante", "acechador", "capataz"];
const media = L => L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0;
const q = (L, p) => { if (!L.length) return 0; const s = [...L].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const n1 = x => x.toFixed(1).replace(".", ","), n0 = x => Math.round(x).toString(), pc = x => Math.round(x * 100) + " %";
const ficha = H => M.heroe(Object.assign({name: H.nombre}, H.f));
function arena(semilla, H) { const e = M.partida({semilla, mapa: "arena", ficha: ficha(H)}); e.borrados.length = 0; return e; }
function pon(e, tipo, x, y) { const b = M.RTI.crea(e, tipo, x, y); b.nace = 0; b.brote = 0; return b; }
/* el que pega cuerpo a cuerpo solo acierta en el arco hacia donde mira: el jugador se gira hacia el más cercano; el piloto, también */
function mira(e) { const h = e.heroe; let m = null, md = 1e9; for (const b of e.borrados) { if (b.muerto || b.nace > 0) continue; const d = Math.hypot(b.x - h.x, b.y - h.y); if (d < md) { md = d; m = b; } } if (m) h.ang = Math.atan2(m.y - h.y, m.x - h.x); }

/* ---------------- A · duelo ---------------- */
function duelo(H, tipo, semilla) {
  const e = arena(semilla, H), h = e.heroe, b = pon(e, tipo, h.x + 260, h.y);
  const hp0 = h.hp;
  for (let i = 0; i < P * 120; i++) { if (!H.dist) mira(e); M.paso(e, {}); if (b.hp <= 0 || b.muerto) return {t: e.t, dano: hp0 - h.hp, gana: true}; if (e.fin) return {t: e.t, dano: hp0, gana: false}; }
  return {t: 120, dano: hp0 - h.hp, gana: false};
}
/* ---------------- B · rodeado ---------------- */
function rodeado(H, n, semilla) {
  const e = arena(semilla, H), h = e.heroe, az = M.azarDe(semilla * 7 + n);
  const tipoDe = () => { const r = az() * 10; return r < 6 ? "errante" : r < 9 ? "acechador" : "capataz"; };
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; pon(e, tipoDe(), h.x + Math.cos(a) * 240, h.y + Math.sin(a) * 240); }
  for (let i = 0; i < P * 180; i++) { if (!H.dist) mira(e); M.paso(e, {}); if (e.fin) return {t: e.t, bajas: e.bajas, limpio: false}; if (!e.borrados.some(b => !b.muerto)) return {t: e.t, bajas: e.bajas, limpio: true, vida: h.hp}; }
  return {t: 180, bajas: e.bajas, limpio: false};
}

/* ---------------- C · partida entera con piloto ---------------- */
/* mapa de caminos: rejilla de casillas; las que pisan muros u obstáculos están cerradas. Distancia al destino por anchura (8 vecinos). */
const CAS = 32;
function rejilla(e) {
  const m = e.mapa, cols = Math.ceil(m.tam[0] / CAS), fil = Math.ceil(m.tam[1] / CAS), libre = new Uint8Array(cols * fil).fill(1), marg = e.heroe.r + 8;
  for (let j = 0; j < fil; j++) for (let i = 0; i < cols; i++) {
    const x = i * CAS + CAS / 2, y = j * CAS + CAS / 2;
    for (const w of m.muros) if (x > w[0] - marg && x < w[0] + w[2] + marg && y > w[1] - marg && y < w[1] + w[3] + marg) { libre[j * cols + i] = 0; break; }
    if (libre[j * cols + i]) for (const o of m.obstaculos || []) if (Math.hypot(x - o.x, y - o.y) < o.r * R.OBSTACULO.ajuste + marg) { libre[j * cols + i] = 0; break; }
  }
  return {cols, fil, libre, cache: new Map()};
}
function campo(G, tx, ty) {
  const k = Math.round(tx / CAS) + "," + Math.round(ty / CAS); if (G.cache.has(k)) return G.cache.get(k);
  const D = new Float32Array(G.cols * G.fil).fill(1e9), cola = [];
  const ci = Math.max(0, Math.min(G.cols - 1, Math.floor(tx / CAS))), cj = Math.max(0, Math.min(G.fil - 1, Math.floor(ty / CAS)));
  D[cj * G.cols + ci] = 0; cola.push(cj * G.cols + ci);
  for (let h = 0; h < cola.length; h++) {
    const c = cola[h], i = c % G.cols, j = (c / G.cols) | 0;
    for (const [di, dj, w] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.41], [1, -1, 1.41], [-1, 1, 1.41], [-1, -1, 1.41]]) {
      const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= G.cols || b >= G.fil) continue; const v = b * G.cols + a;
      if (!G.libre[v]) continue; if (di && dj && (!G.libre[j * G.cols + a] || !G.libre[b * G.cols + i])) continue;
      if (D[c] + w < D[v]) { D[v] = D[c] + w; cola.push(v); }
    }
  }
  G.cache.set(k, D); return D;
}
function rumbo(G, D, x, y) {
  const i = Math.floor(x / CAS), j = Math.floor(y / CAS); let mejor = null, bv = D[j * G.cols + i] ?? 1e9;
  for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= G.cols || b >= G.fil) continue; const v = D[b * G.cols + a]; if (v < bv) { bv = v; mejor = [a * CAS + CAS / 2 - x, b * CAS + CAS / 2 - y]; } }
  if (!mejor) return [0, 0]; const l = Math.hypot(mejor[0], mejor[1]) || 1; return [mejor[0] / l, mejor[1] / l];
}
/* DONES TEMPORALES (solo del simulador, 2026-12-05, a petición de Nacho): el juego todavía no tiene dones. Se inventan cinco para medir
   cuánto ayudan al llegar a la torre: el jugador ha podido abrir cofres y cumplir el estandarte, y con ello llevar 3 o 4 dones.
   Regla de Nacho: cada don sube un porcentaje de la estadística BASE (la que tenía al empezar), sin acumularse sobre otros dones.
   Cada vez se ofrecen 3 al azar (fijo desde el 2026-12-10; sin repetir los ya elegidos) y el piloto coge el primero de esta lista de preferencias. */
const DON = (+opc("--don") || 10) / 100, PCT = Math.round(DON * 100);
const DONES = [
  {id: "vida", nombre: "Piel de ceniza", txt: `+${PCT} % de la vida máxima base (y la cura)`},
  {id: "esq", nombre: "Velo del Olvido", txt: `+2 de Defensa`},
  {id: "atq", nombre: "Mano presta", txt: `+${PCT} % de la velocidad de ataque base`},
  {id: "ac", nombre: "Pulso firme", txt: `+1 de Penetración`},
  {id: "vel", nombre: "Paso ligero", txt: `+${PCT} % de la velocidad de movimiento base`},
];
function daDones(e, base, n) {
  const h = e.heroe, tiene = [];
  for (let k = 0; k < n; k++) {
    const libres = DONES.filter(d => !tiene.includes(d.id)); if (!libres.length) break;
    const ofrece = libres.map(d => [e.azar(), d]).sort((a, b) => a[0] - b[0]).slice(0, 2 + Math.floor(e.azar() * 4)).map(x => x[1]);
    const d = DONES.find(x => ofrece.includes(x)); tiene.push(d.id);
    if (d.id === "vida") { const m = base.hp * DON; h.hpMax += m; h.hp += m; }
    if (d.id === "esq") h.defensa += 20 * DON;
    if (d.id === "atq") h.kAtq += base.atq * DON;
    if (d.id === "ac") h.dPen = (h.dPen || 0) + 10 * DON;
    if (d.id === "vel") h.kEq += base.vel * DON;
  }
  return tiene;
}
function destino(e) {
  const O = e.obj, h = e.heroe;
  const pr = O.L.find(o => o.mis === "principal" && o.estado === "activo");
  if (pr && pr.d.x != null) return {x: pr.d.x, y: pr.d.y, r: pr.d.r, quieto: true, que: pr.d.texto};
  if (O.salida && O.salida.activa) return {x: O.salida.x, y: O.salida.y, r: O.salida.r * .5, quieto: false, que: "salida"};
  return {x: h.x, y: h.y, r: 50, quieto: true, que: "nada"};
}
function partida(H, semilla, nDones = 0) {
  const e = M.partida({semilla, ficha: ficha(H)}), h = e.heroe, G = rejilla(e), hp0 = h.hp;
  const base = {hp: h.hpMax, atq: h.kAtq || 1, vel: h.kEq || 1};
  const torre = e.obj.L.find(o => o.id === "torre"); let donado = false, llega = false;
  const porTipo = {}; let atasco = 0, ultX = h.x, ultY = h.y, tAt = 0, desvio = [0, 0], hab = 0, recibido = 0, hpAnt = h.hp, dondeCae = "";
  const LIM = P * 60 * 15;
  for (let n = 0; n < LIM; n++) {
    /* al activarse la torre (bandera arrancada), el héroe llega con sus dones de cofres y del estandarte */
    /* al activarse la torre, el héroe llega con los dones de los cofres y del estandarte: se le abren las ofertas que falten hasta nDones */
    if (torre && torre.estado === "activo" && !donado) { donado = true; llega = true; if (nDones && e.dones) e.dones.cola += Math.max(0, nDones - e.dones.tiene.length); }
    /* dones del JUEGO (rt-objetivos.js, con su crecimiento de oleadas): el piloto coge por preferencia hasta tener nDones; después, «No coger ninguno» */
    if (e.dones && e.dones.oferta) { const D = e.dones; let id = "ninguno";
      if (D.tiene.length < nDones) for (const p of ["vida", "esq", "atq", "ac", "vel"]) if (D.oferta.includes(p)) { id = p; break; }
      M.RTO.elige(e, id); }
    const d = destino(e), dx = d.x - h.x, dy = d.y - h.y, dd = Math.hypot(dx, dy);
    let mx = 0, my = 0;
    if (dd > d.r * .6) { const [ux, uy] = rumbo(G, campo(G, d.x, d.y), h.x, h.y); mx = ux; my = uy; }
    /* con arma a distancia, se aparta de los Borrados que se le echan encima */
    if (H.dist) {
      let fx = 0, fy = 0;
      for (const b of e.borrados) { if (b.muerto || b.nace > 0) continue; const bx = h.x - b.x, by = h.y - b.y, bd = Math.hypot(bx, by); if (bd < 140) { const w = (140 - bd) / 140; fx += bx / bd * w; fy += by / bd * w; } }
      const fl = Math.hypot(fx, fy);
      if (fl > .25) { mx = mx * .35 + fx / fl; my = my * .35 + fy / fl; }
      /* en un objetivo de quedarse, no se sale del círculo */
      if (d.quieto && dd > d.r * .75) { mx += dx / dd * 1.2; my += dy / dd * 1.2; }
    }
    if (n % P === 0) { if (Math.hypot(h.x - ultX, h.y - ultY) < 12 && (Math.abs(mx) + Math.abs(my)) > .3) atasco++; else atasco = 0; ultX = h.x; ultY = h.y;
      if (atasco >= 2) { const a = e.azar() * Math.PI * 2; desvio = [Math.cos(a), Math.sin(a)]; tAt = P; atasco = 0; } }
    if (tAt > 0) { tAt--; mx = desvio[0]; my = desvio[1]; }
    const l = Math.hypot(mx, my); if (l > 1) { mx /= l; my /= l; }
    let pulsa = -1; if (n % (P / 2) === 0) { pulsa = hab % 4; hab++; }
    M.paso(e, {x: mx, y: my, hab: pulsa});
    if (!H.dist && Math.hypot(mx, my) < .2) mira(e);
    if (h.hp < hpAnt) { const dn = hpAnt - h.hp; recibido += dn;
      /* quién ha pegado: el Borrado que acaba de lanzar su zarpazo y está pegado al héroe */
      const q = e.borrados.find(b => !b.muerto && b.emb > R.COMBATE.embDura - M.DT * 1.5 && Math.hypot(b.x - h.x, b.y - h.y) < b.r + h.r + 20);
      const k = q ? q.tipo : "otros"; porTipo[k] = (porTipo[k] || 0) + dn; }
    hpAnt = h.hp;
    if (e.fin) { if (e.fin.motivo !== "victoria") dondeCae = d.que; break; }
  }
  const O = e.obj, principal = O.L.filter(o => o.mis === "principal"), hechas = principal.filter(o => o.estado === "hecho").length;
  return {gana: !!(e.fin && e.fin.motivo === "victoria"), cae: !!(e.fin && e.fin.motivo !== "victoria"), t: e.t, bajas: e.bajas, recibido,
    principal: hechas, totalP: principal.length, dondeCae, cofres: e.botin ? e.botin.cofres : 0, porTipo, llega, superaTorre: !!(torre && torre.estado === "hecho")};
}

/* ---------------- informe ---------------- */
const lineas = [];
const sal = s => { console.log(s); lineas.push(s); };
const t0 = Date.now();
sal(`# Simulación de equilibrio del motor${ASIS ? " · combate asistido" : ""}`);
sal(`\nGenerado el ${new Date().toLocaleString("es-ES")} con \`node tools/simulador.mjs ${N}\`: ${N} partidas por héroe en cada prueba, semillas distintas. Cifras actuales de \`rt-reglas.js\`.`);
sal(`\n**Aviso:** el piloto automático no juega como una persona. Las cifras sirven para comparar héroes, armas y enemigos, no como la dificultad real.`);

if (!SOLO_C) {
sal(`\n## A · Duelo: el héroe, quieto, contra un Borrado que viene desde 260 de distancia\n`);
sal(`| Héroe | Contra | Segundos para deshacerlo (media) | Vida que le quita (media / peor caso) |`);
sal(`|---|---|---|---|`);
for (const H of HEROES) for (const tp of TIPOS) {
  const L = Array.from({length: N}, (_, s) => duelo(H, tp, 1000 + s));
  sal(`| ${H.nombre} | ${R.BORRADOS[tp].nombre} | ${n1(media(L.map(x => x.t)))} s | ${n0(media(L.map(x => x.dano)))} / ${n0(Math.max(...L.map(x => x.dano)))} |`);
}

sal(`\n## B · Rodeado: el héroe, quieto, contra un grupo que llega a la vez (6 Errantes, 3 Acechadores y 1 Capataz de cada 10)\n`);
sal(`| Héroe | Grupo | Lo limpia | Segundos (media) | Bajas (media) |`);
sal(`|---|---|---|---|---|`);
for (const H of HEROES) for (const n of [3, 5, 10]) {
  const L = Array.from({length: N}, (_, s) => rodeado(H, n, 2000 + s));
  sal(`| ${H.nombre} | ${n} | ${pc(L.filter(x => x.limpio).length / N)} | ${n1(media(L.map(x => x.t)))} s | ${n1(media(L.map(x => x.bajas)))} |`);
}

}
sal(`\n## C · Partida entera en las Ruinas de prueba con piloto automático (límite: 15 minutos)\n`);
const TODAS = [];
const TORRE = M.RTM.mapa("ruinas-prueba").objetivos.find(o => o.id === "torre");
sal(`Torre («Resiste junto a la torre»): círculo de ${TORRE.r}, ${TORRE.seg} s.`);
M.RTR.DONES.pct = DON;   /* --don cambia el porcentaje de los dones del juego solo para esta simulación */
sal(`\n**Dones de prueba del juego** (\`RTR.DONES\`): ${M.RTR.DONES.L.map(d => d.n).join(", ")} (la mayoría, +${PCT} % de una estadística base; cada uno dice lo suyo en el juego). **Cada don elegido trae un ${Math.round(M.RTR.DONES.oleadas * 100)} % más de Borrados por oleada.** El piloto llega a la torre con N dones (como si vinieran de los cofres y del estandarte), elige por preferencia (vida, Defensa, velocidad de ataque, Penetración, movimiento) y, con 0, pulsa siempre «No coger ninguno».\n`);
sal(`| Héroe | Dones al llegar a la torre | Gana | Cae | Supera la torre (de los que llegan) | Duración (media) | Bajas (media) | Dónde cae más |`);
sal(`|---|---|---|---|---|---|---|---|`);
for (const H of HEROES) for (const nd of [0, 3, 4]) {
  const L = Array.from({length: N}, (_, s) => partida(H, 3000 + s, nd)); TODAS.push(...L);
  const caidas = {}; for (const x of L) if (x.cae) caidas[x.dondeCae] = (caidas[x.dondeCae] || 0) + 1;
  const peor = Object.entries(caidas).sort((a, b) => b[1] - a[1])[0], llegan = L.filter(x => x.llega);
  sal(`| ${H.nombre} | ${nd} | ${pc(L.filter(x => x.gana).length / N)} | ${pc(L.filter(x => x.cae).length / N)} | ${llegan.length ? pc(llegan.filter(x => x.superaTorre).length / llegan.length) : "—"} (${llegan.length}) | ${n1(media(L.map(x => x.t)) / 60)} min | ${n0(media(L.map(x => x.bajas)))} | ${peor ? peor[0] + " (" + peor[1] + ")" : "—"} |`);
}
sal(`\n**Quién le quita la vida al héroe en la partida entera** (parte del daño recibido, todos los héroes juntos):\n`);
{ const T = {}; for (const x of TODAS) for (const k in x.porTipo) T[k] = (T[k] || 0) + x.porTipo[k]; const tot = Object.values(T).reduce((a, b) => a + b, 0) || 1;
  for (const [k, v] of Object.entries(T).sort((a, b) => b[1] - a[1])) sal(`- ${R.BORRADOS[k] ? R.BORRADOS[k].nombre : "Otros (estados, jefe…)"}: ${pc(v / tot)}`); }
sal(`\nTiempo de cálculo: ${n0((Date.now() - t0) / 1000)} s.`);
fs.writeFileSync(path.join(RAIZ, "docs", ASIS ? "simulacion-asistido.md" : SOLO_C ? `simulacion-dones-${PCT}.md` : "simulacion-equilibrio.md"), lineas.join("\n") + "\n", "utf8");
