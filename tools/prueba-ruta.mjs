/* PRUEBA DEL MAPA DE RUTA Y DE LA EXPEDICIÓN POR ZONAS (2026-12-08). node tools/prueba-ruta.mjs
   Comprueba el generador del mapa (200 semillas), las zonas de cada tipo de nodo, el arrastre del héroe entre zonas, la amenaza,
   repetir, el cobro 100/50/0 y las paradas. */
import {motor} from "./motor-node.mjs";
const M = motor(), U = M.RTRU, K = M.RTR.RUTA;
let mal = 0; const ok = (c, t) => { if (!c) { mal++; console.log("FALLO  " + t); } else console.log("correcto  " + t); };

/* 1 · el mapa */
let malos = 0, intentos = 0, tipos = {}, peor = 0;
for (let s = 1; s <= 200; s++) { const R = U.genera(s * 7919), c = U.comprueba(R); if (!c.ok) { malos++; if (malos < 4) console.log("   semilla " + s * 7919 + ": " + c.fallos.join(", ")); } intentos += R.intentos; peor = Math.max(peor, R.intentos); for (const n of R.nodos) tipos[n.tipo] = (tipos[n.tipo] || 0) + 1; }
ok(malos === 0, "200 semillas: todos los caminos tienen 3 o 4 zonas de combate (" + (intentos / 200).toFixed(1) + " intentos de media, " + peor + " el peor)");
ok(["combate", "elite", "tesoro", "descanso", "tienda", "evento"].every(t => tipos[t] > 60), "salen todos los tipos de nodo: " + JSON.stringify(tipos));
const A = U.genera(48213), B = U.genera(48213);
ok(JSON.stringify(A) === JSON.stringify(B), "la misma semilla da el mismo mapa");
ok(A.cols === K.pasos + 2 && A.nodos.filter(n => n.tipo === "final").length === 3 && new Set(A.nodos.filter(n => n.tipo === "final").map(n => n.final)).size === 3, "entrada + " + K.pasos + " pasos + tres finales distintos");
ok(A.nodos.every(n => n.x > 24 && n.x < 73 && n.y > 18 && n.y < 84), "los nodos caben en la hoja del pergamino");

/* 2 · las zonas de cada tipo se generan, pasan la comprobación del generador y arrancan */
const X0 = U.nueva(48213), porTipo = {};
for (let s = 1; s < 60; s++) for (const n of U.genera(s).nodos) if (!porTipo[n.tipo + n.final]) porTipo[n.tipo + n.final] = n;
for (const k of Object.keys(porTipo)) { const n = porTipo[k]; if (!U.TIPOS[n.tipo].juega) continue;
  const m = U.zona(X0, n, false), c = M.RTG.comprueba(m), pr = m.objetivos.filter(o => o.mision === "principal");
  ok(c.ok && pr.length > 0 && (k === "finalheraldo") === !!m.jefe, "zona de «" + k + "»: válida, " + pr.map(o => o.tipo).join(" + ") + (m.jefe ? " (con el Heraldo)" : "")); }

/* 3 · una expedición simulada: arrastre, amenaza, repetir y cobro */
function juega(X, n, rep, pasos, enc) {
  const m = U.zona(X, n, rep); for (let i = M.RTM.MAPAS.length - 1; i >= 0; i--) if (/^ruta-/.test(M.RTM.MAPAS[i].id)) M.RTM.MAPAS.splice(i, 1); M.RTM.MAPAS.push(m);
  const est = {t: 0, n: 0, semilla: n.sem, azar: M.azarDe(n.sem), mods: [], opc: {auto: true}, bonos: {}, enc0: enc || []};
  U.antes(est, X, n, rep); M.RTM.inicia(est, m.id, M.RTC.ficha(M.heroe({hp: 30, hpMax: 30}))); U.despues(est, X);
  for (let i = 0; i < pasos && !est.fin; i++) M.paso(est, {x: Math.cos(i / 40), y: Math.sin(i / 55), atq: true});
  return est; }
const X = U.nueva(48213), e0 = U.nodo(X.ruta, "c0n0");
ok(U.opciones(X).avanzar.join() === "c0n0" && !U.opciones(X).repetir.length, "al empezar solo se puede ir a la entrada");
let est = juega(X, e0, false, 300);
ok(est.kVida === 1 && est.kOleada === 1, "primera zona sin amenaza");
/* se le da un don y se le quita Vida a mano, se cumple la principal y se sale */
est.dones.oferta = ["vida"]; M.RTO.elige(est, "vida"); est.heroe.hp = est.heroe.hpMax - 13; est.obj.principal = true; est.botin.oro = 20;
const hpMax1 = est.heroe.hpMax, hp1 = est.heroe.hp;
let g = U.sale(est, X, e0, false, M.RTO.resumen(est), {ling: 2, ascua: 1, esq: 0});
ok(X.amenaza === 1 && X.pos === "c0n0" && X.camino.length === 1, "al salir sube la amenaza y se avanza");
ok(g.oro === 5 + 20 && g.xp === 2 && X.total.m.ling === 2, "lo ganado se suma al total (oro " + g.oro + ", experiencia " + g.xp + ")");
const op = U.opciones(X);
ok(op.avanzar.length >= 2 && op.repetir.join() === "c0n0", "se puede avanzar a " + op.avanzar.length + " nodos o repetir la entrada");
/* repetir: otra semilla, sin cofres, sin dones, solo experiencia */
est = juega(X, e0, true, 60);
ok(est.mapa.cofres.length === 0 && est.sinDones === 1 && est.mapa.gen.semilla !== e0.sem, "la zona repetida es otra, sin cofres ni dones");
ok(Math.abs(est.kVida - (1 + K.amenaza.vida)) < 1e-9 && est.borrados.every(b => b.hpMax > 0), "amenaza 1: los Borrados tienen un " + Math.round(K.amenaza.vida * 100) + " % más de Vida");
ok(est.heroe.hpMax === hpMax1 && est.heroe.hp === hp1 && est.dones.tiene.join() === "vida", "el héroe llega con sus dones y su Vida (" + est.heroe.hp + " de " + est.heroe.hpMax + ")");
est.obj.principal = true; est.botin.oro = 50; const oro0 = X.total.oro;
g = U.sale(est, X, e0, true, M.RTO.resumen(est), {ling: 5});
ok(g.oro === 0 && g.xp > 0 && X.total.oro === oro0 && X.total.m.ling === 2 && X.amenaza === 2 && X.camino.length === 1, "repetir da solo experiencia, sube la amenaza y no mueve el sitio");
ok(U.cobro(X, {motivo: "vuelve"}) === 1 && U.cobro(X, {motivo: "cae", principal: true}) === .5 && U.cobro(X, {motivo: "cae"}) === 0 && U.cobro(X, {motivo: "cae", rep: true}) === .5, "cobro: volver 100 %, caer con la principal 50 %, caer sin ella 0 %, caer repitiendo 50 %");
/* nodos cerrados: lo que no cuelga del nodo actual */
const paso1 = U.nodo(X.ruta, op.avanzar[0]);
/* paradas: se fuerza una de cada tipo sobre ese nodo */
const como = (t, enc) => Object.assign({}, paso1, {tipo: t, enc: enc || ""});
const Xp = JSON.parse(JSON.stringify(X)); Xp.hp = 10; Xp.hpMax = 100; Xp.total.oro = 100;
let r = U.parada(Xp, como("descanso"), "cura", 0);
ok(r.ok && r.fin && Xp.hp === 10 + 40 && Xp.pos === paso1.id, "refugio: descansar cura un 40 % y la parada queda usada");
const Xb = JSON.parse(JSON.stringify(X)); Xb.hp = 10; Xb.hpMax = 100; Xb.total.oro = 20;
r = U.parada(Xb, como("tienda"), "cura", 50);
ok(r.ok && !r.fin && r.deHeroe === 10 && Xb.total.oro === 0 && Xb.hp === 40, "buhonero: gasta primero el oro de la expedición y el resto sale del héroe (" + r.deHeroe + ")");
ok(!U.parada(Xb, como("tienda"), "don", 5).ok, "buhonero: sin oro no se compra");
r = U.parada(Xb, como("tienda"), "sal", 0); ok(r.fin && Xb.pos === paso1.id, "buhonero: al seguir camino se avanza");
for (const E of U.ENCUENTROS) for (let i = 0; i < E.op.length; i++) { const Xe = JSON.parse(JSON.stringify(X)); Xe.hp = 50; Xe.hpMax = 100; Xe.total.oro = 100; Xe.dones = ["vida", "atq"];
  const q = U.parada(Xe, como("evento", E.id), "o" + i, 0, () => .5); if (!q.ok || !q.fin || !(Xe.hp > 0) || Xe.total.oro < 0 || Xe.amenaza < 0) { mal++; console.log("FALLO  encuentro " + E.id + " opción " + i); } }
ok(true, U.ENCUENTROS.length + " encuentros, todas sus opciones se aplican");
/* un don comprado llega como oferta al empezar la zona siguiente */
X.cola = 1; const n2 = Object.assign({}, paso1, {tipo: "combate"}); est = juega(X, n2, false, 5);
ok(est.dones.oferta && est.dones.oferta.length > 0 && X.cola === 0, "un don de una parada se ofrece al empezar la zona siguiente");
/* élite: los señalados son más duros */
est = juega(X, Object.assign({}, paso1, {tipo: "elite"}), false, 5);
const el = est.borrados.filter(b => b.enc === "elite");
ok(el.length === K.elite.n && el.every(b => b.nombre === "Capataz mayor" && b.hpMax > M.RTR.BORRADOS.capataz.vida * M.RTR.COMBATE.herida * 2), "élite: " + el.length + " Capataces mayores con más Vida (" + Math.round(el[0].hpMax) + ")");
/* final del Heraldo: el jefe es la principal y se le puede llamar tras el estandarte */
const fh = porTipo.finalheraldo; est = juega(X, fh, false, 5);
est.obj.L.find(o => o.id === "estandarte").estado = "hecho"; est.obj.L.find(o => o.id === "jefe").estado = "activo"; M.paso(est, {});
ok(est.jefe && est.jefe.estado === "llamada" && !est.obj.principal, "final del Heraldo: tras el estandarte se le puede llamar, y la principal sigue abierta");
est.jefe.estado = "ido"; M.paso(est, {});
ok(est.obj.principal && est.obj.salida.activa, "final del Heraldo: cuando se desvanece se cumple la principal y se abre la salida");
console.log(mal ? "\n" + mal + " FALLOS" : "\nTodo correcto");
process.exit(mal ? 1 : 0);
