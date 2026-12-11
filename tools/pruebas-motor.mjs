/* PRUEBAS AUTOMÁTICAS del motor en tiempo real (2026-12-05). Uso, desde la carpeta Erebo:  node tools/pruebas-motor.mjs
   Carga la lógica de verdad (tools/motor-node.mjs) y comprueba que las reglas acordadas con Nacho se cumplen.
   Dice «correcto» o «FALLO» en cada prueba y, al final, cuántas pasan. Si alguna falla, termina con código 1.
   Las pruebas de azar juegan muchas veces con semilla fija y admiten un margen pequeño.
   Cuando se cambie una regla A PROPÓSITO (por ejemplo, la vida de un Borrado), hay que cambiar aquí la cifra esperada. */
import {motor} from "./motor-node.mjs";

const M = motor();
const R = M.RTR;
let bien = 0, mal = 0;
const pct = x => (x * 100).toFixed(1).replace(".", ",") + " %";
function prueba(nombre, ok, detalle = "") {
  if (ok) bien++; else mal++;
  console.log((ok ? "  correcto  " : "  FALLO     ") + nombre + (detalle ? "  (" + detalle + ")" : ""));
}
const cerca = (a, b, m = 1e-9) => Math.abs(a - b) <= m;

/* arena vacía, sin oleadas ni objetivos, para aislar cada prueba */
M.RTM.MAPAS.push({id: "arena", nombre: "Arena de pruebas", tam: [3000, 3000], inicio: [1500, 1500], muros: [], obstaculos: [], objetivos: []});
const arena = (semilla, ficha) => { const e = M.partida({semilla, mapa: "arena", ficha}); e.borrados.length = 0; return e; };
/* un Borrado ya formado junto al héroe */
function pon(est, tipo, dx = 30, dy = 0) { const h = est.heroe, b = M.RTI.crea(est, tipo, h.x + dx, h.y + dy); b.nace = 0; b.brote = 0; return b; }

console.log("\nPruebas del motor en tiempo real\n");

console.log("1 · Carga");
{
  const e = M.partida({semilla: 1});
  prueba("El motor carga y empieza una partida en las Ruinas de prueba", e.heroe && e.heroe.hp > 0 && e.mapa.id === "ruinas-prueba");
  prueba("El Héroe de prueba tiene 90 puntos de vida (Vida 9 × 10)", e.heroe.hp === 90 && e.heroe.hpMax === 90, e.heroe.hp + " / " + e.heroe.hpMax);
}

console.log("\n2 · Atributos: los mismos siete para héroes y enemigos (Nacho, 11-12-2026)");
{
  const B = R.BORRADOS, SIETE = ["vida", "ataque", "defensa", "velAtq", "cuerpo", "dist", "vel"], VIEJOS = ["cal", "acierta", "def", "evita", "evita5", "a", "ap", "dano"];
  const fila = (k, vida, ataque, defensa) => prueba(`${B[k].nombre}: Vida ${vida}, Ataque ${ataque}, Defensa ${defensa}`,
    B[k].vida === vida && B[k].ataque === ataque && B[k].defensa === defensa && SIETE.every(q => typeof B[k][q] === "number") && VIEJOS.every(q => !(q in B[k])),
    SIETE.map(q => q + " " + B[k][q]).join(", "));
  fila("errante", 15, 2, 3); fila("acechador", 8, 1, 0); fila("capataz", 30, 6, 12);   /* 2026-12-12: el Capataz, acorazado (antes 38 y 8) */
  const J = R.JEFES.heraldo;
  prueba("El Heraldo tiene los mismos siete atributos", SIETE.every(q => typeof J[q] === "number") && VIEJOS.every(q => !(q in J)), SIETE.map(q => q + " " + J[q]).join(", "));
  const e = arena(2), b = pon(e, "capataz"), h = e.heroe;
  prueba("Un Capataz recién creado lleva sus atributos", b.hp === 30 && b.ataque === 6 && b.defensa === 12 && cerca(b.velAtq, .67) && b.cuerpo === 8 && b.dist === 0);
  prueba("El héroe lleva los suyos: Ataque 10, 1,4 golpes y 1,1 disparos por segundo", h.ataque === 10 && h.velAtq === 1.4 && h.velAtqDist === 1.1 && typeof h.defensa === "number" && !("acierto" in h) && !("esquiva" in h), `Ataque ${h.ataque}, Defensa ${h.defensa}`);
  prueba("La velocidad de movimiento del héroe sube un 20 % (230 → 276)", R.HEROE.vel === 276);
  prueba("El Ataque sube un 1 % por nivel (nivel 30: 12,9)", M.RTC.ficha(M.heroe({nivel: 30})).ataque === 12.9);
  prueba("La Defensa es la de la clase: paladín 10, mago 3", M.RTC.ficha(M.heroe({prof: "Paladín"})).defensa === 10 && M.RTC.ficha(M.heroe({prof: "Mago"})).defensa === 3);
}

console.log("\n3 · La fórmula: daño = Ataque × 20 / (20 + Defensa)  (2026-12-12; antes, 30)");
{
  const r = M.RTC.reduce;
  prueba("Defensa 0 deja pasar todo; 3, el 87 %; 12, el 62,5 %; 20, la mitad", r(0) === 1 && cerca(r(3), 20 / 23) && cerca(r(12), 20 / 32) && r(20) === .5);
  prueba("La Defensa nunca anula un golpe", r(1e6) > 0);
  prueba("Cada punto de Penetración ignora 2 de Defensa", cerca(r(12, 2), 20 / 28) && cerca(r(12, 5), 20 / 22) && r(12, 6) === 1);
  const e = arena(3), c = pon(e, "capataz"); M.RTC.hiere(e, c, 1, 1, 0);
  prueba("Un golpe base (10) a un Capataz le quita 6,3", cerca(30 - c.hp, 6.3), String(30 - c.hp));
  const c2 = pon(e, "capataz"); M.RTC.hiere(e, c2, 1, 1, 0, 1, 1, Infinity);
  prueba("El daño que no cuenta la Defensa entra entero (10)", cerca(30 - c2.hp, 10), String(30 - c2.hp));
}

console.log("\n4 · Golpes para caer con el arma inicial, cuerpo a cuerpo y a distancia (Nacho: 1, 2 y 5)");
{
  const ESPADA = [{g: "equipo", n: "Espada", k: "A1"}], ARCO = [{g: "equipo", n: "Arco", k: '18", A1'}];
  /* el héroe ataca solo; el Borrado, quieto y sin pegar. Se cuentan los tajos o disparos hasta que cae; ninguno puede fallar */
  const cuenta = (sk, tipo, dx, semilla) => { const e = arena(semilla, M.heroe({sk})), h = e.heroe; h.hp = h.hpMax = 1e9; h.ang = 0;
    const b = pon(e, tipo, dx, 0); b.vel = 0; b.rg = {}; let n = 0;
    for (let i = 0; i < 30 * 30 && !b.muerto && b.hp > 0; i++) { b.x = h.x + dx; b.y = h.y; b.cd = 9; e.t += M.DT; e.n++; M.RTM.paso(e, M.DT, {x: 0, y: 0, atq: false, hab: -1});
      n += (e.son || []).filter(q => q[0] === "tajo" || q[0] === "disparo").length; e.son = []; }
    return b.hp <= 0 ? n : -1; };
  for (const [tipo, golpes] of [["acechador", 1], ["errante", 2], ["capataz", 5]]) {
    const cu = new Set(), di = new Set();
    for (let sem = 0; sem < 25; sem++) { cu.add(cuenta(ESPADA, tipo, 30, 400 + sem)); di.add(cuenta(ARCO, tipo, 200, 500 + sem)); }
    prueba(`${R.BORRADOS[tipo].nombre}: cae de ${golpes} golpe${golpes > 1 ? "s" : ""} cuerpo a cuerpo, siempre`, cu.size === 1 && cu.has(golpes), [...cu].join(", "));
    prueba(`${R.BORRADOS[tipo].nombre}: cae de ${golpes} disparo${golpes > 1 ? "s" : ""}, siempre`, di.size === 1 && di.has(golpes), [...di].join(", "));
  }
  /* el Heraldo: unos 65 golpes */
  const J = R.JEFES.heraldo, n = Math.ceil(J.vida / (Math.round(10 * M.RTC.reduce(J.defensa) * 10) / 10));
  prueba("El Heraldo cae de unos 65 golpes del arma inicial", n >= 60 && n <= 70, n + " golpes");
}

console.log("\n5 · Vida de los Borrados y amenaza");
{
  const e = arena(4), b = pon(e, "errante");
  M.RTC.hiere(e, b, 1, 1, 0);
  prueba("Un Errante aguanta un golpe base y cae con el segundo", b.hp > 0 && (M.RTC.hiere(e, b, 1, 1, 0), b.hp <= 0));
  { const z = arena(4); z.kVida = 1.15; const y = pon(z, "errante");
    prueba("La amenaza multiplica la vida tal cual (× 1,15: 15 → 17,3)", cerca(y.hp, 17.3) && y.hpMax === y.hp, String(y.hp)); }
  const a = pon(e, "acechador"); M.RTC.hiere(e, a, 1, 1, 0);
  prueba("Un Acechador cae con un golpe base", a.hp <= 0);
  const hd = arena(5), hh = hd.heroe; hh.defensa = 10; hh.eq = {};
  prueba("La hoz del Heraldo (Ataque 24, Penetración 2) contra Defensa 10 quita 18,5", cerca(M.RTC.danoHeroe(hd, null, 24, 2), 18.5), String(M.RTC.danoHeroe(hd, null, 24, 2)));
}

console.log("\n6 · Golpes de los Borrados contra el héroe: siempre impactan (partida simulada en la arena)");
for (const [tipo, def, dano] of [["errante", 0, 2], ["acechador", 0, 1], ["capataz", 0, 6], ["capataz", 10, 4]]) {
  /* héroe con vida enorme y sin atacar; un Borrado pegado. Se cuentan ataques y lo que quitan */
  const e = arena(10 + dano * 2 + def, M.heroe()); e.opc.auto = false;
  const h = e.heroe; h.hp = h.hpMax = 1e9; h.defensa = def;
  const b = pon(e, tipo); let ataques = 0, golpes = 0, dist = new Set(), prev = 0, hp = h.hp, ini = null, ult = 0;
  for (let i = 0; i < 30 * 300; i++) {
    b.x = h.x + 30; b.y = h.y; b.fuera = 0;  /* siempre pegado y sin cargar: así se mide el ataque normal */
    M.paso(e, {});
    if (b.emb > 0 && prev <= 0) { ataques++; if (ini === null) ini = e.t; ult = e.t; }
    prev = b.emb;
    if (h.hp < hp) { golpes++; dist.add(Math.round((hp - h.hp) * 10) / 10); hp = h.hp; }
  }
  const ritmo = (ult - ini) / (ataques - 1);
  prueba(`${R.BORRADOS[tipo].nombre} contra Defensa ${def}: cada golpe quita ${String(dano).replace(".", ",")}`, dist.size === 1 && dist.has(dano), [...dist].join(", "));
  prueba(`${R.BORRADOS[tipo].nombre}: todos sus ataques impactan`, ataques > 100 && golpes === ataques, golpes + " de " + ataques);
  prueba(`${R.BORRADOS[tipo].nombre}: ataca cada 1,5 s de media`, Math.abs(ritmo - 1.5) < .08, ritmo.toFixed(2).replace(".", ",") + " s");
}
{ /* la carga: el Acechador × 5 y el Capataz × 1,25 */
  const mide = tipo => { const e = arena(77, M.heroe()); e.opc.auto = false; const h = e.heroe; h.hp = h.hpMax = 1e9; h.defensa = 0; const b = pon(e, tipo); b.cd = 0; b.fuera = 9; const hp = h.hp; M.paso(e, {}); return Math.round((hp - h.hp) * 10) / 10; };
  prueba("Cargando, el Acechador quita 3 y el Capataz 7,5", mide("acechador") === 3 && mide("capataz") === 7.5, mide("acechador") + " y " + mide("capataz"));
}

console.log("\n7 · Dones de prueba (provisionales, 2026-12-05)");
{
  const e = arena(20), h = e.heroe, D = e.dones, B = Object.assign({}, D.base);
  D.cola = 1; M.paso(e, {});
  const o = M.RTO.oferta(e);
  prueba("Al cumplir un objetivo o abrir un cofre se ofrecen 3 dones", o && o.L.length === 3, o ? o.L.length + " ofrecidos" : "sin oferta");
  let tam = new Set(); for (let s = 0; s < 200; s++) { const x = arena(100 + s); x.dones.cola = 1; M.paso(x, {}); tam.add(M.RTO.oferta(x).L.length); }
  prueba("Siempre se ofrecen 3 dones (fijo desde el 2026-12-10)", tam.size === 1 && tam.has(3), [...tam].sort().join(", "));
  const hp = h.hp; D.oferta = ["vida", "esq", "ac", "atq", "vel"];
  M.RTO.elige(e, "vida");
  prueba("Piel de ceniza: +10 % de la vida máxima base y cura eso", h.hpMax === B.hp + 9 && h.hp === Math.min(h.hpMax, hp + 9), `vida máxima ${h.hpMax}`);
  D.oferta = ["esq", "ac", "atq", "vel"]; M.RTO.elige(e, "ac");
  prueba("Pulso firme: +1 de Penetración en todos los golpes", cerca(h.dPen, 1, 1e-9), String(h.dPen));
  D.oferta = ["esq", "atq", "vel"]; const def0 = h.defensa; M.RTO.elige(e, "esq");
  prueba("Velo del Olvido: +2 de Defensa", cerca(h.defensa - def0, 2, 1e-9), def0 + " → " + h.defensa);
  D.cola = 1; M.paso(e, {});
  const o2 = M.RTO.oferta(e);
  /* 2026-12-07: los dones se repiten (hasta RTR.DONES.maxVeces) */
  let vuelve = false; for (let s = 0; s < 200 && !vuelve; s++) { const x = arena(300 + s); x.dones.tiene.push("vida", "ac", "esq"); x.dones.cola = 1; M.paso(x, {}); vuelve = M.RTO.oferta(x).L.some(d => ["vida", "ac", "esq"].includes(d.id)); }
  prueba("Un don que ya tienes puede volver a ofrecerse", vuelve);
  let cinco = false; for (let s = 0; s < 200; s++) { const x = arena(500 + s); x.dones.tiene.push("vida", "vida", "vida", "vida", "vida"); x.dones.cola = 1; M.paso(x, {}); if (M.RTO.oferta(x).L.some(d => d.id === "vida")) cinco = true; }
  prueba("Un don con 5 veces ya no se ofrece", R.DONES.maxVeces === 5 && !cinco);
  { const x = arena(700); for (const d of R.DONES.L) for (let i = 0; i < 5; i++) x.dones.tiene.push(d.id); x.dones.cola = 3; M.paso(x, {});
    prueba("Con todos al máximo no hay oferta y la cola se vacía", M.RTO.oferta(x) === null && x.dones.cola === 0 && !x.dones.oferta); }
  const fuera = R.DONES.L.map(d => d.id).find(id => !(o2 && o2.L.some(d => d.id === id))) || "no-existe";
  prueba("No se puede elegir un don que no está en la oferta", M.RTO.elige(e, fuera) === false);
  { /* dones raros: 15 % (Nacho, 2026-12-05). Los de prueba son normales: se marca uno como raro solo para esta prueba */
    const x = arena(21), dv = M.RTR.DONES.L.find(d => d.id === "vel"), b = x.dones.base.vel, k0 = x.heroe.kEq || 1;
    dv.raro = 1; x.dones.oferta = ["vel"]; M.RTO.elige(x, "vel"); delete dv.raro;
    prueba("Un don raro suma el 15 % de la base (los normales, el 10 %)", cerca(x.heroe.kEq - k0, b * .15, 1e-9), pct((x.heroe.kEq - k0) / b));
  }
}

console.log("\n7b · Dones repetibles y ocho dones nuevos (2026-12-07)");
{
  const da = (e, id, n = 1) => { for (let i = 0; i < n; i++) { e.dones.oferta = [id]; M.RTO.elige(e, id); } };
  const ofrecidos = (mk, id) => { let n = 0; for (let s = 0; s < 150; s++) { const x = mk(900 + s); x.dones.cola = 1; M.paso(x, {}); if (M.RTO.oferta(x).L.some(d => d.id === id)) n++; } return n; };
  const guerrero = s => arena(s), bardo = s => arena(s, M.heroe({prof: "Bardo"})),
    brujo = s => arena(s, M.heroe({prof: "Brujo", spk: "Acechadores de las sombras", sk: [{g: "equipo", n: "Espada", k: "A3"}, {n: "Lanzador(2)"}]}));
  { const e = arena(40), h = e.heroe, B = e.dones.base; da(e, "vel", 2);
    prueba("Dos veces Paso ligero suman 20 % de la base", cerca(h.kEq, 1 + B.vel * .2, 1e-9), h.kEq.toFixed(3)); }
  const sinHab = s => { const x = arena(s); x.heroe.todas = []; return x; };   /* el Guerrero ya trae una habilidad de clase: se la quitamos */
  { let n = 0; for (let s = 0; s < 150; s++) { const x = arena(950 + s); da(x, "eco", 4); x.dones.cola = 1; M.paso(x, {}); if (M.RTO.oferta(x).L.some(d => d.id === "eco")) n++; }
    prueba("Eco del golpe no se ofrece cuando ya está en su tope (4 veces = 60 %)", n === 0, n + " ofertas con Eco"); }
  { const x = arena(951), h = x.heroe; h.hp = h.hpMax = 1000; da(x, "piel"); const hp0 = h.hp; M.RTS.pone(x, h, "enfermo", 99); for (let i = 0; i < 30 * 15 && h.hp === hp0; i++) M.paso(x, {});
    prueba("Piel de corteza rebaja también el daño de Enfermo (5 → 4,5)", cerca(hp0 - h.hp, R.ESTADOS.enfermoDano * .9, 1e-9), String(hp0 - h.hp)); }
  { const x = arena(952, M.heroe({prof: "Bardo", arbol: {p: {ca4: 1}}})); da(x, "rec"); const m = M.RTH.modelo(x), hb = m && m.L.find(q => q.n === "Canción de salud");   /* 2026-12-09: el bardo (cuervo) ya usa su árbol */
    prueba("La ficha de la habilidad enseña la recarga con Memoria viva (12 → 10,8)", hb && cerca(hb.rec, 10.8, 1e-9), hb && String(hb.rec)); }
  prueba("Pozo hondo no se ofrece a un héroe sin Poder", ofrecidos(guerrero, "pozo") === 0 && ofrecidos(brujo, "pozo") > 0);
  prueba("Memoria viva no se ofrece sin habilidades", ofrecidos(sinHab, "rec") === 0 && ofrecidos(bardo, "rec") > 0);
  { const e = arena(41), b = pon(e, "acechador"); b.hp = b.hpMax = 100; da(e, "dan"); const hp0 = b.hp; M.RTC.hiere(e, b, 1, 1, 0);
    prueba("Filo del recuerdo: +10 % de daño por golpe (10 → 11)", cerca(hp0 - b.hp, 11, 1e-9), String(hp0 - b.hp)); }
  { const e = arena(42, M.heroe()); e.opc.auto = false; const h = e.heroe; h.hp = h.hpMax = 1e9; h.defensa = 0; da(e, "piel");
    const b = pon(e, "errante"); let hp = h.hp; const d = new Set();
    for (let i = 0; i < 30 * 200; i++) { b.x = h.x + 30; b.y = h.y; b.fuera = 0; M.paso(e, {}); if (h.hp < hp) { d.add(Math.round((hp - h.hp) * 10) / 10); hp = h.hp; } }
    prueba("Piel de corteza: un golpe de Errante quita 1,8 en vez de 2", d.size === 1 && d.has(1.8), [...d].join(", ")); }
  { const e = arena(43), h = e.heroe; da(e, "regen"); h.hp = h.hpMax - 50; const hp0 = h.hp;
    for (let i = 0; i < 30 * 60; i++) M.paso(e, {});
    prueba("Sangre lenta: vida base 90 → +9 en 60 s", Math.abs(h.hp - hp0 - 9) < .1, (h.hp - hp0).toFixed(2));
    h.hp = h.hpMax; for (let i = 0; i < 90; i++) M.paso(e, {});
    prueba("Sangre lenta nunca pasa de la vida máxima", h.hp === h.hpMax); }
  { const e = arena(44, M.heroe({prof: "Bardo", arbol: {p: {ca4: 1}}})), h = e.heroe; da(e, "rec"); pon(e, "errante", 60, 0); const i = h.hab.findIndex(s => s.d.arb === "ca4"); M.paso(e, {hab: i});
    prueba("Memoria viva: recarga 12 → 10,8 (Canción de salud)", i >= 0 && cerca(h.hab[i].cd, 10.8, 1e-9), String(i >= 0 && h.hab[i].cd)); }
  { const e = brujo(45), h = e.heroe, p0 = h.pwMax; da(e, "pozo");
    prueba("Pozo hondo: +10 % del Poder máximo, en enteros (5 → 6, al menos +1)", p0 > 0 && h.pwMax === p0 + 1 && Number.isInteger(h.pw), p0 + " → " + h.pwMax); }
  { const e = arena(49, M.heroe({prof: "Brujo", arbol: {p: {pc7: 1}}})), h = e.heroe; pon(e, "errante", 60, 0); da(e, "rec"); const i = h.hab.findIndex(s => s.d.arb === "pc7"); M.paso(e, {hab: i});   /* 2026-12-09: sin hechizos, con árbol */
    prueba("Memoria viva acorta también las del brujo (Pacto de sabiduría 12 → 10,8)", i >= 0 && cerca(h.hab[i].cd, 10.8, 1e-9), String(i >= 0 && h.hab[i].cd)); }
  prueba("Números del jugador con coma y un decimal", R.fmt(4.5) === "4,5" && R.fmt(5) === "5" && R.fmt(4.4999) === "4,5");
  { const t = k => { const e = arena(46), h = e.heroe; if (k) da(e, "saqueo"); e.cofres = [{x: h.x, y: h.y, abierto: 0, prog: 0, vuelve: 0}]; e.dones.cola = 0; let n = 0; while (!e.cofres[0].abierto && n < 200) { M.paso(e, {}); n++; } return n / 30; };
    const t0 = t(0), t1 = t(1);
    prueba("Manos de saqueador: el cofre se abre en 1,8 s en vez de 2", Math.abs(t0 - 2) < .1 && Math.abs(t1 - 1.82) < .1, t0.toFixed(2) + " → " + t1.toFixed(2)); }
  { const e = arena(47), h = e.heroe; da(e, "hambre"); h.hp = h.hpMax - 80; const hp0 = h.hp, b = pon(e, "errante"); M.RTC.hiere(e, b, 2, 1, 0);
    prueba("Hambre de ceniza: una baja cura 2", b.muerto && cerca(h.hp - hp0, 2, 1e-9), String(h.hp - hp0));
    for (let i = 0; i < 20; i++) M.RTC.hiere(e, pon(e, "errante"), 2, 1, 0);
    prueba("Hambre de ceniza: tope de 20 por ronda", cerca(h.hp - hp0, 20, 1e-9), String(h.hp - hp0));
    for (let i = 0; i < 30 * 9; i++) M.paso(e, {}); const hp1 = h.hp; M.RTC.hiere(e, pon(e, "errante"), 2, 1, 0);
    prueba("Hambre de ceniza: el tope se renueva cada ronda", cerca(h.hp - hp1, 2, 1e-9), String(h.hp - hp1)); }
  { const e = arena(48), h = e.heroe; h.hp = h.hpMax = 1e9; da(e, "eco"); const b = pon(e, "capataz"); b.hp = b.hpMax = 1e12;
    let at = 0, dos = 0;   /* un paso con 2 sonidos de tajo = un ataque repetido */
    for (let i = 0; i < 30 * 3000 && at < 1000; i++) {
      b.x = h.x + 30; b.y = h.y; e.t += M.DT; e.n++; M.RTM.paso(e, M.DT, {x: 0, y: 0, atq: false, hab: -1});
      const k = (e.son || []).filter(s => s[0] === "tajo").length; if (k) { at++; if (k > 1) dos++; } e.son = [];
    }
    prueba("Eco del golpe: de 1000 ataques, entre 12 % y 18 % se repiten", at >= 1000 && dos >= 120 && dos <= 180, dos + " de " + at); }
}

console.log("\n8 · Reglas quitadas");
{
  const fs = await import("node:fs"), url = new URL("../src/template/equipo-data.json", import.meta.url);
  const txt = fs.readFileSync(url, "utf8");
  prueba("Ninguna arma del catálogo lleva la regla Peligroso (apartada el 5-12-2026 y borrada del motor el 12-12-2026)", !/Peligroso/.test(txt));
}

console.log("\n9 · El Heraldo (2026-12-05)");
{
  const J = R.JEFES.heraldo;
  prueba("Áreas de sus ataques al doble (hoz 240, Borrado 5,2″, Olvido 88, Silencio 18″)", J.hoz.r === 240 && J.borrado.r === 5.2 && J.olvido.ancho === 88 && J.silencio.r === 18);
  /* partida real: se dejan llegar Borrados, se da la principal por cumplida y el héroe entra en el círculo que llama al Heraldo */
  const e = M.partida({semilla: 31}), h = e.heroe; h.hp = h.hpMax = 1e9;
  for (let i = 0; i < 30 * 40; i++) M.paso(e, {});
  const antes = e.borrados.filter(b => !b.muerto).length; let bajas0 = e.bajas;
  e.obj.principal = true; M.paso(e, {});
  const d = e.jefe.d; bajas0 = e.bajas;   /* tras ese paso: una baja natural del héroe antes no es del jefe */ h.x = h.px = d.x; h.y = h.py = d.y; M.paso(e, {});
  const vivos = e.borrados.filter(b => !b.muerto && !b.jefe).length;
  prueba("Al aparecer el Heraldo, los demás Borrados desaparecen (sin contar como bajas)", e.jefe.estado === "lucha" && antes > 0 && vivos === 0 && e.bajas === bajas0, `${antes} antes → ${vivos} después`);
  /* 40 s peleando sin tocarle: solo puede haber Borrados llamados por él (6 cada 14 s), no oleadas del mapa (8 cada 20 s, y creciendo) */
  for (let i = 0; i < 30 * 40; i++) { h.x = h.px = d.x; h.y = h.py = d.y; M.paso(e, {}); }
  const llegados = e.borrados.filter(b => !b.jefe).length;
  prueba("Mientras pelea, las oleadas del mapa se paran (solo llegan los que llama él)", llegados <= 6 * 3, `${llegados} Borrados en 40 s`);
  if (e.jefe.e) e.jefe.e.hp = 0; for (let i = 0; i < 30 * 30; i++) M.paso(e, {});   /* 2026-12-09: con un tercio de vida (300) puede haber caído ya en esos 40 s */
  const tras = e.borrados.filter(b => !b.jefe && !b.muerto).length;
  prueba("Cuando el Heraldo desaparece, vuelven las oleadas normales", e.jefe.estado === "ido" && tras > 0, `estado «${e.jefe.estado}», ${tras} Borrados vivos 30 s después`);
}

{
  /* encargo de señalados (los tres portadores de brasas): al llegar el Heraldo se van sin contar, y los siguientes que aparecen heredan la marca */
  const e = M.partida({semilla: 41, encargos: ["brasas"]}), h = e.heroe; h.hp = h.hpMax = 1e9;
  const o = e.obj.L.find(q => q.id === "enc:brasas");
  M.paso(e, {});
  const marcados = () => e.borrados.filter(b => !b.muerto && b.enc === o.id).length;
  const al0 = marcados();
  e.obj.principal = true; M.paso(e, {});
  const d = e.jefe.d; h.x = h.px = d.x; h.y = h.py = d.y; M.paso(e, {});
  M.paso(e, {});
  prueba("Encargo de señalados: al llegar el jefe se van, pero no cuentan como deshechos", al0 === 3 && o.prog === 0 && (o.pend || 0) + marcados() === 3, `señalados ${al0}, progreso ${o.prog}, pendientes ${o.pend || 0}`);
  for (let i = 0; i < 30 * 30 && (o.pend || 0) > 0; i++) { h.x = h.px = d.x; h.y = h.py = d.y; M.paso(e, {}); }
  prueba("Los siguientes Borrados que aparecen heredan la marca", marcados() === 3 && !(o.pend > 0), `${marcados()} señalados otra vez`);
  for (const b of e.borrados) if (b.enc === o.id && !b.muerto) M.RTC.hiere(e, b, 99, 1, 0);
  M.paso(e, {}); M.paso(e, {});
  prueba("Al deshacer a los nuevos señalados, el encargo se cumple", o.estado === "hecho", "estado: " + o.estado);
}

console.log("\n10 · Disparo automático solo a la vista (2026-12-05)");
{
  /* arena con un muro entre el héroe y un Borrado cercano; otro más lejos, a la vista. Los Borrados no se mueven */
  M.RTM.MAPAS.push({id: "arena-muro", nombre: "Arena con muro", tam: [3000, 3000], inicio: [1500, 1500], muros: [[1570, 1380, 40, 240]], obstaculos: [], objetivos: []});
  const BAL = [{g: "equipo", n: "Ballesta", k: '18", A3'}];
  const arenaMuro = s => { const e = M.partida({semilla: s, mapa: "arena-muro", ficha: M.heroe({sk: BAL})}); e.borrados.length = 0; return e; };
  const quieto = (e, tipo, x, y) => { const b = M.RTI.crea(e, tipo, x, y); b.nace = 0; b.brote = 0; b.vel = 0; return b; };
  let tapadoIntacto = 0, visibleTocado = 0;
  for (let s = 0; s < 10; s++) {
    const e = arenaMuro(60 + s), h = e.heroe; h.ang = 0;
    const tras = quieto(e, "capataz", 1680, 1500), vis = quieto(e, "capataz", 1500, 1740);
    for (let i = 0; i < 30 * 3; i++) { tras.x = 1680; tras.y = 1500; vis.x = 1500; vis.y = 1740; M.paso(e, {}); }
    if (tras.hp === tras.hpMax) tapadoIntacto++; if (vis.hp < vis.hpMax) visibleTocado++;
  }
  prueba("Con un Borrado tapado más cerca y otro a la vista, dispara al que se ve", tapadoIntacto === 10 && visibleTocado === 10, `tapado intacto ${tapadoIntacto}/10 · visible herido ${visibleTocado}/10`);
  const e = arenaMuro(70); const solo = quieto(e, "capataz", 1680, 1500); let disparos = 0;
  for (let i = 0; i < 30 * 3; i++) { solo.x = 1680; solo.y = 1500; M.paso(e, {}); disparos += e.proy.length ? 1 : 0; }
  prueba("Si el único Borrado a tiro está detrás de un muro, no dispara", disparos === 0, disparos + " pasos con virotes en el aire");
}

console.log("\n12 · Aparición alrededor del héroe (2026-12-07)");
{
  const A = R.APARICION, an = M.RTI.anillo({}), d0 = Math.hypot(1280, 720 / .62) / 2;
  prueba("Tope de 150 vivos (Nacho, 2026-12-09; antes 400)", A.tope === 150, "tope " + A.tope);
  /* 2026-12-07 (revisión): la vista inclinada enseña 720 / 0,62 = 1161 de alto; «una pantalla» = media diagonal de 1280 × 1161 */
  prueba("Con pantalla 1280 × 720 (vista inclinada 1280 × 1161), el anillo va de 924 a 1788", cerca(an.cerca, d0 + A.margen, 1e-6) && cerca(an.lejos, an.cerca + d0, 1e-6) && Math.abs(an.cerca - 924) < 1 && Math.abs(an.lejos - 1788) < 1, `de ${an.cerca.toFixed(1)} a ${an.lejos.toFixed(1)}`);
  const z = M.RTG.genera(7); M.RTM.MAPAS.push(z);
  prueba("Las zonas generadas no tienen puntos fijos", z.apariciones.length === 0, z.apariciones.length + " puntos");
  const e = M.partida({semilla: 71, mapa: z.id}); e.heroe.hp = e.heroe.hpMax = 1e9; e.borrados.length = 0;
  const h = e.heroe, vistos = new Set(); let nuevos = 0, mal2 = 0, minD = 1e9, maxD = 0, enVista = 0;
  for (let i = 0; i < 30 * 40; i++) {
    M.paso(e, {});
    for (const b of e.borrados) if (!vistos.has(b)) {
      vistos.add(b);
      if (M.RTI.aLaVista(e, b.x, b.y)) enVista++;
      if (b.x < 45 || b.y < 45 || b.x > z.tam[0] - 45 || b.y > z.tam[1] - 45) continue;   /* los de «bordes» van aparte */
      const d = Math.hypot(b.x - h.x, b.y - h.y); nuevos++; minD = Math.min(minD, d); maxD = Math.max(maxD, d);
      if (d < an.cerca - 1 || d > an.lejos + 1) mal2++;
    }
  }
  prueba("Las oleadas salen fuera de pantalla y a menos de 2 pantallas", nuevos > 0 && mal2 === 0 && enVista === 0, `${nuevos} nuevos, entre ${minD.toFixed(0)} y ${maxD.toFixed(0)}, ${mal2} fuera del anillo, ${enVista} a la vista`);
  /* REVISIÓN (2026-12-07): con el héroe en el borde izquierdo la cámara se queda recortada (la vista no está centrada en él). Se simula est.vista como la pondría expedicion.js */
  M.RTM.MAPAS.push({id: "arena-ancha", nombre: "Arena ancha", tam: [6000, 3000], inicio: [264, 1500], muros: [], obstaculos: [], objetivos: []});
  { const e2 = M.partida({semilla: 72, mapa: "arena-ancha"}); e2.heroe.hp = e2.heroe.hpMax = 1e9; e2.borrados.length = 0; e2.ia.ol.length = 0;
    const V = {x0: 0, y0: 1500 - 1161 / 2, vw: 1280, vh: 1161}; e2.vista = V;
    const dentroV = b => b.x > V.x0 && b.x < V.x0 + V.vw && b.y > V.y0 && b.y < V.y0 + V.vh;
    let n = 0, dentro = 0; for (let k = 0; k < 20; k++) { const n0 = e2.borrados.length; M.RTI.horda(e2, 10); for (let i = n0; i < e2.borrados.length; i++) { n++; if (dentroV(e2.borrados[i])) dentro++; } }
    prueba("Héroe en el borde izquierdo (cámara recortada): los que caben hasta el tope, ninguno dentro de la vista", n === Math.min(200, R.APARICION.tope) && dentro === 0, `${n} nuevos, ${dentro} a la vista`); }
  const c = arena(81); c.heroe.x = c.heroe.px = 60; c.heroe.y = c.heroe.py = 60; M.RTI.horda(c, 20);
  prueba("En una esquina siguen saliendo", c.borrados.length >= 15, c.borrados.length + " de 20");
}

console.log("\n10c · Rezagados (2026-12-07)");
{
  M.RTM.MAPAS.push({id: "arena-grande", nombre: "Arena grande", tam: [12000, 12000], inicio: [6000, 6000], muros: [], obstaculos: [], objetivos: []});
  const gr = s => { const e = M.partida({semilla: s, mapa: "arena-grande"}); e.heroe.hp = e.heroe.hpMax = 1e9; e.borrados.length = 0; return e; };
  const quieto = (e, tipo, dx, dy) => { const b = pon(e, tipo, dx, dy); b.vel = 0; return b; };
  const corre = (e, s) => { for (let i = 0; i < 30 * s; i++) M.paso(e, {}); };
  const an = M.RTI.anillo({});
  let e = gr(201), b = quieto(e, "acechador", 5000, 0); corre(e, 2);
  const nuevo = e.borrados.find(x => !x.muerto && x.tipo === "acechador" && x !== b), dn = nuevo ? Math.hypot(nuevo.x - e.heroe.x, nuevo.y - e.heroe.y) : 1e9;
  prueba("Un Borrado a más de 3 pantallas se retira y sale otro cerca", b.ido === 1 && e.bajas === 0 && nuevo && dn <= an.lejos + 1, `ido ${b.ido}, bajas ${e.bajas}, el nuevo a ${dn.toFixed(0)}`);
  M.RTM.MAPAS.push({id: "arena-celda", nombre: "Arena con celda", tam: [3000, 3000], inicio: [1500, 1500], muros: [[2640, 1440, 120, 20], [2640, 1540, 120, 20], [2640, 1440, 20, 120], [2740, 1440, 20, 120]], obstaculos: [], objetivos: []});
  e = M.partida({semilla: 202, mapa: "arena-celda"}); e.heroe.hp = e.heroe.hpMax = 1e9; e.borrados.length = 0;
  b = pon(e, "errante", 1200, 0); corre(e, 9);
  prueba("Un Borrado atascado fuera de pantalla 8 s se retira", b.ido === 1 && e.bajas === 0, `ido ${b.ido}, bajas ${e.bajas}`);
  e = M.partida({semilla: 203, mapa: "arena-celda"}); e.heroe.hp = e.heroe.hpMax = 1e9; e.borrados.length = 0;
  b = pon(e, "errante", 1200, 0); b.x = b.px = 2700; b.y = b.py = 1500; e.heroe.x = e.heroe.px = 2400; e.heroe.y = e.heroe.py = 1500; corre(e, 10);
  prueba("A la vista no se retira aunque no avance", !b.ido && !b.muerto, `ido ${b.ido}`);
  /* REVISIÓN (2026-12-07): uno quieto dentro de la vista recortada, pero más lejos que la vieja media diagonal (734): no se retira */
  e = M.partida({semilla: 207, mapa: "arena-ancha"}); e.heroe.hp = e.heroe.hpMax = 1e9; e.borrados.length = 0; e.ia.ol.length = 0;
  e.vista = {x0: 0, y0: 1500 - 1161 / 2, vw: 1280, vh: 1161}; b = quieto(e, "errante", 886, 450); corre(e, 10);
  prueba("Quieto dentro de la vista recortada (a 994 u, fuera del viejo círculo) no se retira", !b.ido && !b.muerto && Math.hypot(b.x - e.heroe.x, b.y - e.heroe.y) > 734, `ido ${b.ido || 0}, a ${Math.hypot(b.x - e.heroe.x, b.y - e.heroe.y).toFixed(0)} u`);
  /* sin el jefe, los que llamó ya pueden retirarse */
  e = gr(208); b = quieto(e, "errante", 5000, 0); b.llamado = 1; e.jefe = {estado: "lucha", e: {muerto: 1, hp: 0, x: 0, y: 0}, J: {}, d: {}}; e.avisos = [];
  M.RTJ.paso(e, 1 / 30);
  prueba("Cuando el Heraldo desaparece, sus llamados dejan de estar protegidos", e.jefe.estado === "ido" && !b.llamado, `estado ${e.jefe.estado}, llamado ${b.llamado}`);
  e = gr(204); const ex = [quieto(e, "errante", 5000, 0), quieto(e, "errante", 0, 5000), quieto(e, "errante", -5000, 0)];
  ex[0].jefe = 1; ex[1].llamado = 1; ex[2].enc = 99; ex[2].dormido = 0; corre(e, 3);
  prueba("No se retira al jefe, a sus llamados ni a los señalados de un encargo", ex.every(x => !x.ido && !x.muerto), ex.map(x => x.ido || 0).join(","));
  e = gr(205); b = quieto(e, "errante", 5000, 0); e.jefe = {estado: "lucha"}; for (let i = 0; i < 90; i++) { e.t += 1 / 30; M.RTI.paso(e, 1 / 30); }   /* solo la IA: el jefe es de mentira */
  prueba("Con el jefe en lucha no se retira a nadie", !b.ido && !b.muerto);
  e = gr(206); b = quieto(e, "errante", 5000, 0); b.dormido = 1; corre(e, 3);
  prueba("Un Borrado dormido no se retira", !b.ido && !b.muerto);
}

console.log("\n10d · Guardias y patrullas (2026-12-07)");
{
  let bienG = 0, malG = [];
  for (let s = 1; s <= 20; s++) {
    const z = M.RTG.genera(s), G = z.guardias || [], c = M.RTG.comprueba(z);
    const q = G.filter(g => !g.ruta).length, p = G.filter(g => g.ruta && g.ruta.length >= 2).length;
    if (q === 4 && p === 3 && c.ok) bienG++; else malG.push(`${s}: ${q} quietos, ${p} patrullas${c.ok ? "" : ", " + c.fallos.join("; ")}`);
  }
  prueba("Cada zona trae 4 grupos quietos y 3 patrullas, en sitios a los que se llega", bienG === 20, malG.slice(0, 3).join(" · ") || "20 de 20");
  const G = R.APARICION.guardias || {};
  prueba("Cifras de los guardias: 4 quietos, 3 patrullas, de 3 a 5, patrulla a media velocidad", G.quietos === 4 && G.patrullas === 3 && G.n && G.n[0] === 3 && G.n[1] === 5 && G.velPatrulla === .5);
  /* arena de 6000 con un grupo quieto a 1500 u del héroe y una patrulla lejos */
  M.RTM.MAPAS.push({id: "arena-guardias", nombre: "Arena con guardias", tam: [6000, 6000], inicio: [1500, 3000], muros: [], obstaculos: [], objetivos: [],
    guardias: [{x: 3000, y: 3000, r: 90, n: 4, mezcla: {errante: 1}}, {x: 1500, y: 5200, r: 90, n: 3, mezcla: {errante: 1}, ruta: [[1500, 5200], [4500, 5200]]}]});
  const ga = s => { const e = M.partida({semilla: s, mapa: "arena-guardias"}); e.heroe.hp = e.heroe.hpMax = 1e9; e.ia.ol.length = 0; return e; };
  const corre = (e, s) => { for (let i = 0; i < 30 * s; i++) M.paso(e, {}); };
  let e = ga(301);
  const quietos = e.borrados.filter(b => b.grupo === 0), patrulla = e.borrados.filter(b => b.grupo === 1);
  prueba("Los guardias salen al empezar, dormidos y por grupos", quietos.length === 4 && patrulla.length === 3 && e.borrados.every(b => b.dormido === 1), `${quietos.length} + ${patrulla.length}`);
  corre(e, 1.5); const p0 = quietos.map(b => [b.x, b.y]); corre(e, 5);
  const mov = Math.max(...quietos.map((b, i) => Math.hypot(b.x - p0[i][0], b.y - p0[i][1])));
  prueba("Un guardia no persigue si no ve al héroe", quietos.length === 4 && mov <= 5 && quietos.every(b => b.dormido === 1), `se mueve ${mov.toFixed(1)} u`);
  const d0 = Math.min(...patrulla.map(b => Math.hypot(b.x - 1500, b.y - 5200)));
  corre(e, 3.5);
  const d1 = Math.min(...patrulla.map(b => Math.hypot(b.x - 1500, b.y - 5200)));
  prueba("Una patrulla avanza por su ruta sin despertar", d1 > 100 && d1 > d0 && patrulla.every(b => b.dormido === 1), `a ${d1.toFixed(0)} u del primer punto, dormidos ${patrulla.filter(b => b.dormido === 1).length}`);
  e = ga(302); e.heroe.x = e.heroe.px = 2400; corre(e, 1);
  const g0 = e.borrados.filter(b => b.grupo === 0), dm = () => g0.reduce((t, b) => t + Math.hypot(b.x - e.heroe.x, b.y - e.heroe.y), 0) / (g0.length || 1), da = dm(); corre(e, 1); const db = dm();
  prueba("Al verle, el grupo entero despierta y persigue", g0.length === 4 && g0.every(b => b.dormido === 0) && db < da - 50, `${g0.map(b => b.dormido).join(",")}; de ${da.toFixed(0)} a ${db.toFixed(0)} u`);
  const g1 = e.borrados.filter(b => b.grupo === 1);
  prueba("…y los otros grupos siguen dormidos", g1.length === 3 && g1.every(b => b.dormido === 1));
  e = ga(303); corre(e, 1); const gq = e.borrados.filter(b => b.grupo === 0);
  if (gq.length) M.RTC.hiere(e, gq[0], 1, 1, 0);
  prueba("Al recibir un golpe despierta su grupo", gq.length === 4 && gq.every(b => b.dormido === 0) && e.borrados.filter(b => b.grupo === 1).every(b => b.dormido === 1), gq.map(b => b.dormido).join(","));
  /* un guardia dormido que toca al héroe no le pega: despierta con su grupo */
  e = ga(305); e.ia.gu[0].t = 99; const gt = e.borrados.filter(b => b.grupo === 0), hp0 = e.heroe.hp; e.heroe.inv = 0;
  gt[0].x = gt[0].px = e.heroe.x + gt[0].r + e.heroe.r; gt[0].y = gt[0].py = e.heroe.y; gt[0].cd = 0; M.paso(e, {});
  prueba("Un guardia dormido que toca al héroe no le pega y despierta a su grupo", gt.length === 4 && e.heroe.hp === hp0 && !(gt[0].emb > 0) && gt.every(b => b.dormido === 0), `vida ${hp0} → ${e.heroe.hp}, zarpazo ${gt[0].emb > 0 ? "sí" : "no"}, dormidos ${gt.map(b => b.dormido).join(",")}`);
  /* uno que despierta no arrastra la cuenta vieja de «sin avanzar»: no se retira en los primeros segundos */
  e = ga(304); corre(e, 1); const gs = e.borrados.filter(b => b.grupo === 0);
  gs.forEach(b => { b.vel = 0; b.ref = {x: b.x, y: b.y, t: -100}; });
  if (M.RTI.despierta) M.RTI.despierta(e, 0); corre(e, 5);
  prueba("Al despertar no se retira enseguida por la cuenta vieja", gs.length === 4 && gs.every(b => b.dormido === 0) && gs.every(b => !b.ido), gs.map(b => b.ido || 0).join(","));
}

console.log("\n11 · Determinismo");
{
  const corre = () => { const e = M.partida({semilla: 99}); for (let i = 0; i < 30 * 40 && !e.fin; i++) M.paso(e, {}); return [e.bajas, e.heroe.hp, e.borrados.length, e.t.toFixed(2)].join("|"); };
  const a = corre(), b = corre();
  prueba("La misma semilla repite exactamente la misma partida", a === b, a);
}

console.log("\nCofres que vuelven (2026-12-07)");
{
  const K = R.COFRES;
  M.RTM.MAPAS.push({id: "arena-cofres", nombre: "Arena con cofres", tam: [3000, 3000], inicio: [1500, 1500], muros: [[1000, 2000, 400, 40]], obstaculos: [], objetivos: [], cofres: [[200, 200], [2800, 200], [200, 2800]]});
  M.RTM.MAPAS.push({id: "arena-chica", nombre: "Arena chica", tam: [1200, 1200], inicio: [600, 600], muros: [], obstaculos: [], objetivos: [], cofres: [[100, 100]]});
  const cof = (s, id = "arena-cofres") => { const e = M.partida({semilla: s, mapa: id}); e.heroe.hp = e.heroe.hpMax = 1e9; e.borrados.length = 0; return e; };
  const corre = (e, s) => { for (let i = 0; i < Math.round(30 * s); i++) M.paso(e, {}); };
  let e = cof(1); const c0 = e.cofres[0]; c0.abierto = 1; c0.vuelve = K.vuelve;
  corre(e, 59); const a59 = c0.abierto; corre(e, 2);
  prueba("Un cofre abierto se cierra otra vez a los 60 s", a59 === 1 && c0.abierto === 0 && c0.prog === 0, `a 59 s: ${a59}, a 61 s: ${c0.abierto}`);
  let mov = 0, mal = 0, n = 0, cnt = 0;
  for (let s = 1; s <= 200; s++) {
    e = cof(s); const h = e.heroe, an = M.RTI.anillo(e);
    for (const c of e.cofres) { c.abierto = 1; c.vuelve = .5; }
    const ant = e.cofres.map(c => [c.x, c.y]); corre(e, 1);
    if (e.cofres.length === 3) cnt++;
    e.cofres.forEach((c, i) => {
      if (c.x === ant[i][0] && c.y === ant[i][1]) return;
      mov++;
      const ok = M.RTI.libre(e, c.x, c.y) && Math.hypot(c.x - h.x, c.y - h.y) > an.cerca && !M.RTI.aLaVista(e, c.x, c.y) && e.cofres.every(o => o === c || Math.hypot(c.x - o.x, c.y - o.y) > K.separa);
      if (!ok) mal++;
    });
    n += 3;
  }
  prueba("Unos vuelven en su sitio y otros cambian (35-65 %)", mov / n > .35 && mov / n < .65, `${(100 * mov / n).toFixed(1)} % de ${n}`);
  prueba("Nunca vuelve a la vista, en un muro ni a menos de 900 u de otro cofre", mov > 0 && mal === 0, `${mal} malos de ${mov}`);
  prueba("El número de cofres nunca cambia", cnt === 200, cnt + " de 200 con 3 cofres");
  M.RTM.MAPAS.push({id: "arena-mil", nombre: "Arena mil", tam: [1000, 1000], inicio: [500, 500], muros: [], obstaculos: [], objetivos: [], cofres: [[100, 100]]});
  const m0 = K.mueve; K.mueve = 1;
  e = cof(3, "arena-mil"); const cc = e.cofres[0]; const px = cc.x, py = cc.y; let sitio = true;
  for (let r = 0; r < 20; r++) { cc.abierto = 1; cc.vuelve = .1; corre(e, .2); if (cc.abierto || cc.x !== px || cc.y !== py) sitio = false; }
  K.mueve = m0;
  prueba("Si no hay sitio lejos, vuelve en el suyo (arena 1000 × 1000, mueve=1)", sitio, `en ${cc.x.toFixed(0)},${cc.y.toFixed(0)}`);
  e = cof(7); const c2 = e.cofres[0]; e.heroe.x = e.heroe.px = c2.x; e.heroe.y = e.heroe.py = c2.y; c2.abierto = 1; c2.vuelve = K.vuelve;
  K.mueve = 0; corre(e, 61); const encima = c2.abierto; e.heroe.x = e.heroe.px = c2.x + 600; corre(e, 1.2); K.mueve = m0;
  prueba("Un cofre no reaparece encima del héroe; se cierra al apartarse", encima === 1 && c2.abierto === 0, `encima ${encima}, después ${c2.abierto}`);
  /* REVISIÓN (2026-12-07): si su sitio se ve, se llena ahí aunque toque moverse */
  K.mueve = 1; e = cof(8); const cv = e.cofres[0]; cv.x = e.heroe.x + 400; cv.y = e.heroe.y; cv.abierto = 1; cv.vuelve = .1; corre(e, .5); K.mueve = m0;
  prueba("Un cofre que se ve no desaparece: vuelve en su sitio", cv.abierto === 0 && cv.x === e.heroe.x + 400 && cv.y === e.heroe.y, `en ${cv.x.toFixed(0)},${cv.y.toFixed(0)}`);
  /* …y al moverse nunca cae en la salida, el círculo del jefe ni la zona de un objetivo */
  M.RTM.MAPAS.push({id: "arena-zonas", nombre: "Arena con zonas", tam: [3000, 3000], inicio: [1500, 1500], muros: [], obstaculos: [], cofres: [[150, 1500]],
    salida: {x: 500, y: 500, r: 450}, jefe: {tipo: "heraldo", x: 2500, y: 500, r: 450},
    objetivos: [{id: "t", mision: "principal", tipo: "tomar", texto: "Toma", x: 2500, y: 2500, r: 450, seg: 999}, {id: "r", mision: "secundaria", tipo: "recoger", texto: "Recoge", puntos: [[500, 2500]], r: 450}]});
  { K.mueve = 1; let movZ = 0, malZ = 0;
    for (let s = 1; s <= 200; s++) { const ez = cof(s, "arena-zonas"), c = ez.cofres[0], x0 = c.x, y0 = c.y; c.abierto = 1; c.vuelve = .1; corre(ez, .3);
      if (c.x === x0 && c.y === y0) continue; movZ++;
      const enZ = (x, y, r) => Math.hypot(c.x - x, c.y - y) <= r + K.radio;
      if (enZ(500, 500, 450) || enZ(2500, 500, 450) || enZ(2500, 2500, 450) || enZ(500, 2500, 450)) malZ++; }
    K.mueve = m0;
    prueba("Un cofre que se mueve no cae en la salida, el círculo del jefe ni un objetivo", movZ > 50 && malZ === 0, `${malZ} malos de ${movZ}`); }
  e = cof(5); const c1 = e.cofres[0]; e.heroe.x = e.heroe.px = c1.x; e.heroe.y = e.heroe.py = c1.y;
  corre(e, K.seg + .5); const d1 = e.dones.cola + (e.dones.oferta ? 1 : 0) + e.dones.tiene.length;
  const ab1 = c1.abierto, oro1 = e.botin.oro, mat1 = JSON.stringify(e.botin.m); c1.vuelve = .1; e.dones.oferta = null; e.dones.cola = 0; e.heroe.x = e.heroe.px = c1.x + 600; corre(e, 1.2);   /* se aparta: encima no se vuelve a llenar */
  e.heroe.x = e.heroe.px = c1.x; e.heroe.y = e.heroe.py = c1.y;
  corre(e, K.seg + .5); const d2 = e.dones.cola + (e.dones.oferta ? 1 : 0);
  prueba("Al reabrirse da otro don", ab1 === 1 && d1 >= 1 && d2 >= 1 && e.botin.cofres === 2, `aperturas ${e.botin.cofres}, pendiente ${d2}`);
  prueba("La primera apertura da botín y la de un cofre rellenado, solo el don (Nacho, 7-12-2026)", oro1 + Object.values(JSON.parse(mat1)).reduce((a, b) => a + b, 0) > 0 && e.botin.oro === oro1 && JSON.stringify(e.botin.m) === mat1,
    `oro ${oro1} → ${e.botin.oro}, materiales ${mat1} → ${JSON.stringify(e.botin.m)}`);
}

console.log("\n13 · Ataque del arma, barrido y tambaleo (Nacho, 12-12-2026)");
{
  const A = k => M.RTC.arma("x", k).atq;
  prueba("«A16» es el Ataque del arma y un solo golpe; las fichas antiguas (A1, A3) se leen por la escalera", A("A10") === 10 && A("A16") === 16 && A("A1") === 10 && A("A3") === 16);
  const D = M.EQ.data, at = it => +it.p.match(/\bA(\d+)/)[1];
  prueba("Todas las armas iniciales y de apoyo tienen Ataque 10", Object.values(D.iniciales).concat(Object.values(D.apoyos)).every(it => at(it) === 10));
  const t5 = Object.values(D.armas).filter(it => it.t === 5).map(at);
  prueba("Ninguna arma del catálogo baja de Ataque 10 ni pasa de 40", Object.values(D.armas).every(it => at(it) >= 10 && at(it) <= 40), `tier V: de ${Math.min(...t5)} a ${Math.max(...t5)}`);
  /* un tajo con varios Errantes delante */
  const tajo = (sk, n) => { const e = arena(700, M.heroe({sk})), h = e.heroe; h.ang = 0; h.hp = h.hpMax = 1e9;
    const B = [[30, 0], [34, 14], [34, -14], [40, 6], [40, -6], [42, 20]].slice(0, n).map(p => { const b = pon(e, "errante", p[0], p[1]); b.vel = 0; return b; });
    let hubo = 0; for (let i = 0; i < 60 && !hubo; i++) { B.forEach(b => b.cd = 9); e.t += M.DT; e.n++; M.RTM.paso(e, M.DT, {x: 0, y: 0, atq: false, hab: -1}); hubo = (e.son || []).filter(q => q[0] === "tajo").length; e.son = []; }
    return B.filter(b => b.hp < 15).length; };
  prueba("Barrido: un tajo a una mano alcanza a 3 enemigos del arco", tajo([{g: "equipo", n: "Espada", k: "A10"}], 6) === 3);
  prueba("Barrido: un tajo a dos manos alcanza a 5", tajo([{g: "equipo", n: "Mandoble de la orden", k: "A10"}], 6) === 5);
  /* tambaleo: el Errante golpeado retrasa su golpe; el Capataz, no */
  const retraso = (tipo, cd0 = .5) => { const e = arena(701, M.heroe({sk: [{g: "equipo", n: "Espada", k: "A10"}]})), h = e.heroe; h.ang = 0; h.hp = h.hpMax = 1e9;
    const b = pon(e, tipo); b.vel = 0; b.hp = b.hpMax = 1e9; b.cd = cd0; let antes = null, tras = null;
    for (let i = 0; i < 60 && tras === null; i++) { b.x = h.x + 30; b.y = h.y; antes = b.cd; e.t += M.DT; e.n++; M.RTM.paso(e, M.DT, {x: 0, y: 0, atq: false, hab: -1});
      if ((e.son || []).some(q => q[0] === "tajo")) tras = b.cd; e.son = []; h.inv = 9; }
    return tras - antes; };
  prueba("Tambaleo: un Errante golpeado cuerpo a cuerpo retrasa 0,3 s su golpe", retraso("errante") > .2, retraso("errante").toFixed(2));
  prueba("Tambaleo: al Capataz no le afecta", retraso("capataz") <= 0, retraso("capataz").toFixed(2));
  /* 2026-12-12: una espera que ya pasaba del tope (9 s) no se acorta: solo corre el paso (−0,03) */
  prueba("Tambaleo: no acorta una espera larga", retraso("errante", 9) > -.05, retraso("errante", 9).toFixed(2));
  /* 2026-12-12 · POR ATAQUE, NO POR ENEMIGO: un tajo que barre a tres gasta UN uso de «tus N siguientes ataques» y cura UNA vez lo de «cada golpe» */
  const barre = (ficha, antes) => { const e = arena(703, M.heroe(ficha)), h = e.heroe; h.ang = 0; h.hpMax = 1000; h.hp = 500; e.arb.hp0 = 1000;
    const B = [[30, 0], [34, 14], [34, -14]].map(p => { const b = pon(e, "errante", p[0], p[1]); b.vel = 0; b.hp = b.hpMax = 1e6; return b; }); if (antes) antes(e);
    let hubo = 0; for (let i = 0; i < 60 && !hubo; i++) { B.forEach(b => b.cd = 9); e.t += M.DT; e.n++; M.RTM.paso(e, M.DT, {x: 0, y: 0, atq: false, hab: -1}); hubo = (e.son || []).filter(q => q[0] === "tajo").length; e.son = []; }
    return {e, hubo, d: B.map(b => Math.round((1e6 - b.hp) * 10) / 10)}; };
  const mago = {prof: "Mago", arbol: {p: {ar4: 1}}}, sin = barre(mago), evo = barre(mago, e => { e.arb.evo = 3; });
  prueba("Evocación: un tajo a tres enemigos gasta uno solo de los 3 ataques mejorados", evo.hubo === 1 && evo.e.arb.evo === 2, `quedan ${evo.e.arb.evo}`);
  prueba("Evocación: el +50 % de ese tajo vale para los tres enemigos", sin.d.every(v => v > 0) && evo.d.every((v, i) => cerca(v, sin.d[i] * 1.5, .11)), `${sin.d.join(" / ")} → ${evo.d.join(" / ")}`);
  const orco = barre({prof: "Bárbaro", arbol: {p: {s5: 3}}});
  prueba("Sed de pelea: un tajo a tres enemigos cura una sola vez (1,5 % de 1 000 = 15)", orco.hubo === 1 && orco.d.every(v => v > 0) && cerca(orco.e.heroe.hp, 515, .01), `${orco.e.heroe.hp}`);
  /* Letal solo contra acorazados */
  const dano = (k, tipo) => { const e = arena(702, M.heroe({sk: [{g: "equipo", n: "Espada", k}]})), h = e.heroe; h.ang = 0; h.hp = h.hpMax = 1e9;
    const b = pon(e, tipo); b.vel = 0; b.hp = b.hpMax = 1e6; for (let i = 0; i < 60 && b.hp === 1e6; i++) { b.x = h.x + 30; b.y = h.y; b.cd = 9; e.t += M.DT; e.n++; M.RTM.paso(e, M.DT, {x: 0, y: 0, atq: false, hab: -1}); } return Math.round((1e6 - b.hp) * 10) / 10; };
  prueba("Letal(3): +30 % contra el Capataz y nada contra el Errante", cerca(dano("A10, Letal(3)", "capataz"), Math.round(dano("A10", "capataz") * 1.3 * 10) / 10, .11) && dano("A10, Letal(3)", "errante") === dano("A10", "errante"),
    `Capataz ${dano("A10", "capataz")} → ${dano("A10, Letal(3)", "capataz")}; Errante ${dano("A10", "errante")} → ${dano("A10, Letal(3)", "errante")}`);
  prueba("Un arma de Ataque 30 hace el triple que la inicial", cerca(dano("A30", "errante"), dano("A10", "errante") * 3, .11), `${dano("A10", "errante")} → ${dano("A30", "errante")}`);
}

console.log("\n14 · Consumibles retirados (Nacho, 12-12-2026)");
{
  /* un héroe guardado que aún lleve uno de los tres consumibles borrados: se ignora sin error y no se gasta; los demás siguen valiendo */
  const f = M.heroe({inv: [{id: "viejo", n: "Café de centinela"}, {id: "pocion", n: "Poción de salud"}]}), e = arena(710, f), h = e.heroe; h.hp = 20;
  const da = hab => { e.t += M.DT; e.n++; M.RTM.paso(e, M.DT, {x: 0, y: 0, atq: false, hab}); };
  let roto = ""; try { da(10); } catch (x) { roto = String(x); }
  const m = M.RTS.modelo(e);
  prueba("Ya no hay consumibles sin efecto en RTR.CONSUMIBLES", !["Café de centinela", "Elixir del temple", "Aliento de vuelta"].some(n => R.CONSUMIBLES[n]) && Object.values(R.CONSUMIBLES).every(d => d.k && d.k !== "nada"));
  prueba("Un consumible retirado en el cinturón se ignora sin error y no se gasta", !roto && f.inv.length === 2 && !!e.cons.L[0] && m.L[0].nada === true && h.hp === 20, roto);
  da(11);
  prueba("El resto del cinturón sigue funcionando (la Poción de salud cura y se gasta)", h.hp > 20 && f.inv.length === 1 && f.inv[0].id === "viejo", `vida ${h.hp}`);
}

console.log(`\n${bien} correctas, ${mal} fallos.\n`);
process.exit(mal ? 1 : 0);
