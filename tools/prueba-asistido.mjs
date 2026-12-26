/* PRUEBA DEL COMBATE ASISTIDO (2026-12-26). node tools/prueba-asistido.mjs
   Reglas en src/template/rt-nuevo.js (RTN), cifras en RTR.NUEVO. Comprueba cada pieza por separado, que el combate clásico no cambia, que se puede
   pasar de uno a otro a mitad de partida y que los doce héroes juegan con él sin romperse. */
import {motor} from "./motor-node.mjs";
const M = motor(), R = M.RTR, N = R.NUEVO, RTN = M.RTN;
let mal = 0, n = 0; const ok = (c, t, x) => { n++; if (!c) { mal++; console.log("FALLO  " + t + (x != null ? "  (" + x + ")" : "")); } else console.log("correcto  " + t + (x != null ? "  (" + x + ")" : "")); };
M.RTM.MAPAS.push({id: "arena", nombre: "Arena", tam: [3000, 3000], inicio: [1500, 1500], muros: [], obstaculos: [], objetivos: []});
/* una partida en la arena vacía, con el combate asistido */
function arena(semilla = 1, ficha = {}, combate = "asistido") {
  const est = {t: 0, n: 0, semilla, azar: M.azarDe(semilla), mods: [], opc: {auto: false, combate}, enc0: [], bonos: {}};
  M.RTM.inicia(est, "arena", M.RTC.ficha(M.heroe(Object.assign({hp: 90, hpMax: 90}, ficha)))); est.sinTiradores = 1; return est; }
const pon = (e, tipo, x, y, o) => { const b = M.RTI.crea(e, tipo, x, y); b.nace = b.brote = 0; b.cd = 9; return Object.assign(b, o || {}); };
const corre = (e, seg, ent) => { for (let i = 0; i < Math.round(seg * M.PASOS) && !e.fin; i++) M.paso(e, typeof ent === "function" ? ent(i, e) : ent || {}); };
const ESPADA = {sk: [{g: "equipo", n: "Espada", k: "A10"}]}, ARCO = {prof: "Explorador", sk: [{g: "equipo", n: "Arco", k: '18", A10'}]};
const inmortal = b => { b.hp = b.hpMax = 1e6; b.kNv = 1; return b; };

console.log("1 · el interruptor");
{ const c = arena(1, ESPADA, "clasico"); ok(c.nuevo === null, "con el combate clásico, RTN no interviene");
  const sin = arena(1, ESPADA, ""); ok(sin.nuevo === null, "sin la opción, tampoco (las pruebas de siempre siguen valiendo)");
  const e = arena(1, ESPADA), b = pon(e, "capataz", 1700, 1500); corre(e, .1); const hpN = b.hpMax;
  RTN.pon(e, false); ok(!e.nuevo && Math.abs(b.hpMax - R.BORRADOS.capataz.vida) < 1e-9 && hpN > b.hpMax, "pasar a clásico a mitad de partida devuelve la vida de los Capataces", hpN + " → " + b.hpMax);
  corre(e, 1); RTN.pon(e, true); corre(e, 1); ok(!!e.nuevo, "y se puede volver al asistido"); }

console.log("\n2 · ataca solo y mira al enemigo");
{ const e = arena(2, ESPADA), h = e.heroe, b = inmortal(pon(e, "errante", 1540, 1500)); corre(e, 3); ok(b.hp < b.hpMax, "pega sin pulsar nada");
  const f = arena(2, ARCO), q = inmortal(pon(f, "errante", 1680, 1500, {vel: 0})); corre(f, .35, {x: -1, y: 0}); ok(Math.cos(f.heroe.ang) > .9 && q.hp < q.hpMax && f.heroe.x < 1500, "camina hacia un lado y dispara hacia el otro");
  const g = arena(2, ARCO); corre(g, 1, {x: 0, y: 1}); ok(Math.abs(g.heroe.ang - Math.PI / 2) < .1 && !g.proy.length, "sin nadie a tiro mira hacia donde camina y no dispara"); }

console.log("\n3 · golpe fuerte");
{ const e = arena(3, ESPADA), h = e.heroe, b = inmortal(pon(e, "errante", 1540, 1500, {vel: 0, defensa: 0})); h.eco = 0; const g = []; let hp = b.hp;
  corre(e, 6, () => { if (b.hp < hp - .01) { g.push(+(hp - b.hp).toFixed(1)); hp = b.hp; } b.x = h.x + 40; b.y = h.y; h.hp = h.hpMax; return {}; });
  ok(g.length >= 6 && Math.abs(g[2] / g[0] - N.fuerte.k) < .05 && Math.abs(g[5] / g[3] - N.fuerte.k) < .05 && Math.abs(g[1] - g[0]) < .2, "uno de cada tres hace el doble", g.slice(0, 6).join(" · "));
  const k = arena(4, ESPADA), L = []; for (let i = 0; i < 10; i++) L.push(inmortal(pon(k, "acechador", 1500 + Math.cos(i * .33 - 1.6) * 45, 1500 + Math.sin(i * .33 - 1.6) * 45, {vel: 0})));
  k.heroe.ritmo = 2; corre(k, .1); const f = L.filter(b => b.hp < b.hpMax).length; ok(f > R.COMBATE.barrido[0] && k.nuevo.cuenta.fuertes === 1, "y barre a más enemigos", f + " alcanzados");
  const p = arena(5, {prof: "Paladín", pwMax: 2, sk: [{g: "equipo", n: "Espada del coro", k: "A10"}]}), hp0 = p.heroe; inmortal(pon(p, "errante", 1700, 1500, {vel: 0})); hp0.ritmo = 2; corre(p, 4); ok(hp0.ritmo === 2 && p.nuevo.cuenta.fuertes === 0, "el Paladín lo guarda: su Luz ni cuenta ni lo gasta");
  hp0.pw = 1; inmortal(pon(p, "errante", 1540, 1500, {vel: 0})); corre(p, .9); ok(p.nuevo.cuenta.fuertes === 1 && Math.abs(hp0.pw - 2) < .01, "al darlo recupera 1 de Poder", hp0.pw);
  const pw = hp0.pw; for (const b of p.borrados) b.muerto = 1; corre(p, 10); ok(Math.abs(hp0.pw - pw) < 1e-9, "el Poder no vuelve con el tiempo");
  const x = arena(6, Object.assign({arbol: {p: {a7: 1, a13: 1}}}, ARCO)), hx = x.heroe; inmortal(pon(x, "errante", 1650, 1500, {vel: 0})); hx.todas.forEach(s => s.cd = 8); hx.ritmo = 2; const cd0 = hx.todas[0].cd; corre(x, .8);
  ok(cd0 - hx.todas[0].cd > .8 + N.fuerte.recarga - .1, "a quien no usa Poder le recorta la recarga", (cd0 - hx.todas[0].cd).toFixed(1) + " s en 0,8 s");
  const y = arena(7, ARCO), A = [0, 1, 2, 3].map(i => inmortal(pon(y, "errante", 1620 + i * 40, 1500, {vel: 0}))); y.heroe.ritmo = 2; corre(y, .7); ok(A.filter(b => b.hp < b.hpMax).length >= 3, "la flecha fuerte atraviesa", A.filter(b => b.hp < b.hpMax).length + " de 4"); }

console.log("\n4 · la esquiva");
{ const e = arena(8, ESPADA), h = e.heroe; corre(e, .4, i => ({x: 1, y: 0, esq: i === 0})); const d = h.x - 1500; ok(d > N.esquiva.dist * .95 && h.esqN === 0, "avanza de golpe y gasta la carga", Math.round(d));
  corre(e, .3, i => ({x: 1, y: 0, esq: i === 0})); ok(e.nuevo.cuenta.esquivas === 1, "sin carga no esquiva"); corre(e, N.esquiva.rec); ok(h.esqN === 1, "la carga vuelve en " + N.esquiva.rec + " s");
  const f = arena(9, ESPADA), hf = f.heroe; hf.esqN = 0; hf.esqR = .1; corre(f, .3, i => ({x: 1, y: 0, esq: i === 0})); ok(f.nuevo.cuenta.esquivas === 1, "una pulsación hecha un poco antes de tiempo no se pierde");
  const g = arena(10, ESPADA), hg = g.heroe; for (let i = 0; i < 9; i++) inmortal(pon(g, "errante", 1560, 1440 + i * 15, {vel: 0, peso: 50})); corre(g, .3, i => ({x: 1, y: 0, esq: i === 0})); ok(hg.x > 1590, "atraviesa un muro de Borrados", Math.round(hg.x - 1500));
  const m = arena(11, ESPADA); m.mapa = Object.assign({}, m.mapa); corre(m, 2, i => ({x: -1, y: 0, esq: i % 40 === 0})); ok(m.heroe.x > 14 && m.heroe.x === m.heroe.x, "no se sale del mapa ni pierde la posición");
  const r = arena(12, ESPADA); r.heroe.enraizado = 3; corre(r, .1, i => ({x: 1, y: 0, esq: i === 0})); ok(!(r.heroe.enraizado > 0), "rodar arranca las raíces"); }

console.log("\n5 · los Borrados avisan");
{ const e = arena(13, ESPADA), h = e.heroe; h.cuerpo = null; h.dist = null; const b = inmortal(pon(e, "errante", 1535, 1500, {cd: 0})); corre(e, .1); ok(b.prep > 0 && e.avisos.length === 1 && h.hp === h.hpMax, "al llegar prepara el golpe y no hace daño todavía");
  corre(e, .6); ok(h.hp < h.hpMax, "si no te mueves, te da", (h.hpMax - h.hp).toFixed(1));
  const f = arena(13, ESPADA); f.heroe.cuerpo = f.heroe.dist = null; const q = inmortal(pon(f, "capataz", 1545, 1500, {cd: 0})); corre(f, .1); corre(f, .8, {x: -1, y: 0}); ok(f.heroe.hp === f.heroe.hpMax && !(q.prep > 0), "si sales de la zona a tiempo, falla");
  const g = arena(14, ESPADA); g.heroe.cuerpo = g.heroe.dist = null; g.heroe.hp = g.heroe.hpMax = 1e6; for (let i = 0; i < 24; i++) inmortal(pon(g, "errante", 1500 + Math.cos(i * .26) * 90, 1500 + Math.sin(i * .26) * 90, {cd: 0})); let mx = 0, pega = 0; corre(g, 6, () => { mx = Math.max(mx, g.borrados.filter(b => b.prep > 0).length); return {}; });
  ok(mx <= N.aLaVez && mx >= 2, "con 24 encima, como mucho cuatro preparan golpe a la vez", mx); const lejos = g.borrados.filter(b => Math.hypot(b.x - g.heroe.x, b.y - g.heroe.y) > 60).length; ok(lejos >= 10, "y el resto espera alrededor", lejos + " de 24");
  const s = arena(15, ESPADA); s.heroe.cuerpo = s.heroe.dist = null; const z = inmortal(pon(s, "errante", 1535, 1500, {cd: 0})); corre(s, .1); M.RTS.pone(s, z, "aturdido", 2); corre(s, .5); ok(!s.avisos.length && s.heroe.hp === s.heroe.hpMax, "aturdirlo le corta el golpe"); }

console.log("\n6 · esquiva justa y quiebre");
{ const mk = (tarda) => { const e = arena(16, ESPADA), h = e.heroe; h.cuerpo = h.dist = null; const b = inmortal(pon(e, "capataz", 1545, 1500, {cd: 0})); corre(e, .07); const t = b.prep - tarda; corre(e, t); corre(e, .1, i => ({x: -1, y: 0, esq: i === 0})); return {e, h, b}; };
  const j = mk(.1), p = mk(.45); ok(j.h.justa === 1 && j.b.marcas === 1, "salir en el último instante es una esquiva justa y deja una marca"); ok(!p.h.justa && !p.b.marcas, "salir pronto, no");
  const e = arena(17, ESPADA), h = e.heroe, b = inmortal(pon(e, "capataz", 1545, 1500, {vel: 0, defensa: 0})); h.eco = 0; let hp = b.hp; h.justa = 1; corre(e, .1); const d1 = hp - b.hp; hp = b.hp; corre(e, .75); ok(Math.abs(d1 / (hp - b.hp) - N.justa.k) < .05, "el golpe siguiente hace el doble", d1.toFixed(1) + " y " + (hp - b.hp).toFixed(1));
  const f = arena(18, ESPADA), q = inmortal(pon(f, "capataz", 1545, 1500, {vel: 0, defensa: 0})); let roto = 0; corre(f, 6, () => { if (q.roto > 0) roto = 1; f.heroe.hp = f.heroe.hpMax; return {}; }); ok(roto && f.nuevo.cuenta.quiebres >= 1, "dos golpes fuertes quiebran a un Capataz", f.nuevo.cuenta.quiebres);
  const a = arena(19, ESPADA), c = inmortal(pon(a, "capataz", 1545, 1500, {vel: 0, defensa: 0})); const dn = r => { c.roto = r; const x = c.hp; M.RTC.hiere(a, c, 1, 1, 0, 1, 1, 0); return x - c.hp; }; ok(Math.abs(dn(2) / dn(0) - N.quiebre.k) < .02, "quebrado recibe la mitad más de daño");
  const z = arena(20, ESPADA), hz = z.heroe; M.RTJ.acude(z, {x: 1600, y: 1500}); const J = z.jefe.e; J.nace = 0; hz.hp = hz.hpMax = 1e6; J.hp = J.hpMax = 1e6; corre(z, .1); ok(M.RTN.quiebreDe(J)[0] === N.quiebre.heraldo[0], "el Heraldo también se quiebra, con más marcas");
  J.roto = 3; z.avisos.length = 0; const h0 = hz.hp; hz.cuerpo = hz.dist = null; corre(z, 2.5); ok(hz.hp === h0 && !z.avisos.length, "quebrado no ataca"); hz.esqT = 9; const h1 = hz.hp; corre(z, 5); ok(hz.hp === h1, "y la esquiva vale contra sus golpes"); }

console.log("\n7 · tiradores");
{ const e = arena(21, ESPADA), h = e.heroe; h.cuerpo = h.dist = null; const b = inmortal(pon(e, "tirador", 1650, 1500, {cd: 9})); corre(e, 3); const d = Math.hypot(b.x - h.x, b.y - h.y); ok(d > 250, "se aleja si te tiene encima", Math.round(d));
  b.x = b.px = 1500 + 380; b.y = b.py = 1500; b.cd = 0; corre(e, .1); ok(e.avisos.some(a => a.forma === "raya"), "avisa con una raya"); const hp = h.hp; corre(e, 1); ok(h.hp < hp && e.nuevo, "y da a distancia si no te apartas", (hp - h.hp).toFixed(1));
  const x = arena(22, ESPADA); x.sinTiradores = 0; x.t = 60; x.ruta = {amenaza: 3}; let t = 0; for (let i = 0; i < 120; i++) { const q = M.RTI.crea(x, "errante", 1500 + i, 900); if (q && q.tipo === "tirador") t++; } ok(t > 0 && t <= N.tirador.tope, "parte de los Errantes son tiradores, con tope", t);
  const y = arena(23, ESPADA); y.sinTiradores = 0; y.t = 5; let u = 0; for (let i = 0; i < 80; i++) if (M.RTI.crea(y, "errante", 1500 + i, 900).tipo === "tirador") u++; ok(u === 0, "en la primera zona no salen al principio");
  const c = arena(24, ESPADA, "clasico"); c.t = 99; c.ruta = {amenaza: 5}; let v = 0; for (let i = 0; i < 80; i++) if (M.RTI.crea(c, "errante", 1500 + i, 900).tipo === "tirador") v++; ok(v === 0, "con el clásico no hay ninguno"); }

console.log("\n8 · paso de camino");
{ const e = arena(25, ESPADA); corre(e, 3, {x: 1, y: 0}); const x = e.heroe.x; corre(e, 1, {x: 1, y: 0}); const v = e.heroe.x - x; ok(v > R.HEROE.vel * 1.28, "sin enemigos cerca se anda más deprisa", Math.round(v) + " por segundo");
  inmortal(pon(e, "errante", e.heroe.x + 300, 1500, {vel: 0})); corre(e, .2, {x: -1, y: 0}); ok(e.heroe.kCam === 1, "con uno a la vista, a la velocidad de siempre"); }

console.log("\n9 · dones que cambian la forma de jugar");
{ const da = (e, id, k = 1) => { for (let i = 0; i < k; i++) { e.dones.oferta = [id]; M.RTO.elige(e, id); } };
  const ofr = combate => { const S = new Set(); for (let s = 0; s < 250; s++) { const e = arena(400 + s, ESPADA, combate); e.dones.cola = 1; M.paso(e, {}); M.RTO.oferta(e).L.forEach(d => S.add(d.id)); } return S; };
  const nuevos = R.DONES.L.filter(d => d.nuevo).map(d => d.id), A = ofr("asistido"), C = ofr("clasico"); ok(nuevos.length === 7 && nuevos.every(i => A.has(i)) && !nuevos.some(i => C.has(i)), "los siete se ofrecen con el asistido y nunca con el clásico");
  const e = arena(26, ESPADA); da(e, "doble"); corre(e, 2); ok(e.heroe.esqN === 2, "Paso de ceniza: dos cargas"); const f = arena(27, ESPADA); da(f, "compas"); ok(RTN.cada(f) === 2, "Compás roto: uno de cada dos");
  const g = arena(28, ESPADA); da(g, "onda"); g.heroe.ritmo = 2; inmortal(pon(g, "errante", 1540, 1500, {vel: 0})); const o = inmortal(pon(g, "errante", 1640, 1500, {vel: 0})); corre(g, .1); ok(o.hp < o.hpMax, "Onda del recuerdo alcanza al de al lado");
  const s = arena(29, ESPADA); da(s, "estela"); s.heroe.cuerpo = null; const c = inmortal(pon(s, "errante", 1560, 1500, {vel: 0})); corre(s, 1, i => ({x: 1, y: 0, esq: i === 0})); ok(c.hp < c.hpMax, "Estela ardiente quema a quien la pisa");
  const k = arena(30, ESPADA); da(k, "cadena"); k.heroe.ritmo = 2; pon(k, "acechador", 1535, 1500, {vel: 0}); corre(k, .1); ok(k.heroe.ritmo === 2 && k.bajas === 1, "Cadena de nombres: si deshace, el siguiente también es fuerte");
  const w = arena(31, ESPADA); da(w, "espejo"); w.heroe.cuerpo = w.heroe.dist = null; const b = inmortal(pon(w, "capataz", 1545, 1500, {cd: 0})); corre(w, .07); corre(w, b.prep - .1); corre(w, .1, i => ({x: -1, y: 0, esq: i === 0})); ok(b.hp < b.hpMax, "Espejo del Olvido devuelve el golpe");
  const v = arena(32, ESPADA); da(v, "siega"); v.heroe.hp = 40; v.heroe.ritmo = 2; inmortal(pon(v, "capataz", 1545, 1500, {vel: 0, marcas: 1})); corre(v, .1); ok(v.heroe.hp > 45, "Siega cura al quebrar", v.heroe.hp); }

console.log("\n10 · convive con lo demás");
{ const CL = {"Paladín": "pal", "Bárbaro": "orco", "Clérigo": "enana", Monje: "saurio", Explorador: "elfa", "Pícaro": "rata", Druida: "druida", Mago: "mago", Hechicero: "demonio", Brujo: "brujo", Bardo: "cuervo", Guerrero: "forjado"}; let err = "", fu = 0;
  for (const prof in CL) { const p = {}; for (const T of M.RTB.RAMAS) if (T.arbol === CL[prof] || T.arbol === "com") for (const q of T.N) p[q.id] = q.r;
    try { const est = {t: 0, n: 0, semilla: 7, azar: M.azarDe(7), mods: [], opc: {auto: false, combate: "asistido"}, enc0: [], bonos: {}}; M.RTM.inicia(est, "ruinas-prueba", M.RTC.ficha(M.heroe({prof, nivel: 30, hp: 12, hpMax: 12, pwMax: 2, arbol: {p}})));
      const h = est.heroe; for (let i = 0; i < 30 * 45 && !est.fin; i++) { h.hp = Math.max(h.hp, h.hpMax * .5); M.paso(est, {x: Math.cos(i / 50), y: Math.sin(i / 70), esq: i % 47 === 0, hab: i % 9 === 0 ? (i / 9) % 4 : -1}); if (!(h.x === h.x && h.hp === h.hp && h.pw === h.pw)) throw new Error("valor perdido en el paso " + i); }
      fu += est.nuevo.cuenta.fuertes > 0 ? 1 : 0; } catch (x) { err += prof + ": " + x.message + " | "; } }
  ok(!err, "los doce héroes, con el árbol entero, juegan 45 s sin romperse", err || fu + " de 12 dieron golpes fuertes");
  const b = {t: 0, n: 0, semilla: 3, azar: M.azarDe(3), mods: [], opc: {auto: false, combate: "asistido"}, enc0: [], bonos: {}}; M.RTM.inicia(b, "brecha", M.RTC.ficha(M.heroe(Object.assign({nivel: 20}, ARCO)))); for (let i = 0; i < 30 * 120 && !b.fin; i++) { b.heroe.hp = b.heroe.hpMax; if (b.dones.oferta) M.RTO.elige(b, b.dones.oferta[0]); if (b.brecha.campana) M.RTBR.campana(b, true); M.paso(b, {x: Math.cos(i / 40), y: Math.sin(i / 40), esq: i % 40 === 0}); }
  ok(b.brecha.L >= 2 && !b.fin, "la Brecha avanza con él", "oleada " + b.brecha.L); }
console.log(mal ? `\n${mal} FALLOS de ${n}` : `\nTodo correcto (${n} comprobaciones)`); process.exit(mal ? 1 : 0);
