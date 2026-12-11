/* PRUEBA DE LA BRECHA (2026-12-11). node tools/prueba-brecha.mjs
   Las oleadas sin fin al pie del Muro: fórmulas, patio, entradas, director de oleadas, furia, oleada mayor, Heraldo, boquete, campana,
   suministros, hoguera, cobro y libro de la vigilia. Diseño: docs/superpowers/specs/2026-12-11-la-brecha-design.md. */
import {motor} from "./motor-node.mjs";
const M = motor(), B = M.RTBR, K = M.RTR.BRECHA, R = M.RTR;
let mal = 0, bien = 0; const ok = (c, t) => { if (!c) { mal++; console.log("FALLO  " + t); } else { bien++; console.log("correcto  " + t); } };
const casi = (a, b, m = .02) => Math.abs(a - b) <= m;

/* ---------- ayudas ---------- */
const nueva = (semilla = 7) => { const e = M.partida({semilla, mapa: "brecha", auto: false}); e.heroe.hp = e.heroe.hpMax = 1e6; return e; };
const vivos = e => e.borrados.filter(b => !b.muerto);
const mata = e => { for (const b of e.borrados) if (!b.muerto) { b.muerto = 1; if (b.jefe) b.hp = 0; } };
const corre = (e, seg, hasta) => { const n = Math.round(seg * M.PASOS); for (let i = 0; i < n && !e.fin; i++) { if (hasta && hasta(e)) return true; M.paso(e); } return !!(hasta && hasta(e)); };
/* contesta a lo que pausaría la partida en la página: la hoja de dones y la campana */
const contesta = e => { if (e.dones && e.dones.oferta) M.RTO.elige(e, e.dones.oferta[0]); if (e.brecha.campana && !e.dones.oferta && !e.dones.cola) B.campana(e, true); };
/* juega limpiando todo hasta que EMPIEZA la oleada L; «alCrear» ve cada Borrado nuevo */
function avanza(e, L, alCrear) { const visto = new Set(e.borrados); let n = 0;
  while (!(e.brecha.L >= L && e.brecha.fase === "oleada") && !e.fin && n++ < 400000) { contesta(e); M.paso(e);
    for (const b of e.borrados) if (!visto.has(b)) { visto.add(b); if (alCrear) alCrear(b); } if (!(e.brecha.L >= L && e.brecha.fase === "oleada")) mata(e); }   /* al llegar no se toca nada: la oleada L empieza intacta */
  return e; }

/* ---------- 1 · fórmulas ---------- */
ok(B.N(1) === 20 && B.N(5) === 30 && B.N(10) === 42 && B.N(20) === 66 && B.N(30) === 90, "Borrados por oleada: 20 en la I, 30 en la V, 42 en la X, 66 en la XX, 90 en la XXX");
ok(casi(B.kVida(5), 1.48) && casi(B.kVida(10), 2.08) && casi(B.kVida(15), 3.83) && casi(B.kVida(20), 7.06), "vida: × 1,48 en la V, × 2,08 en la X y desde ahí × 1,13 por oleada (× 3,83 en la XV, × 7,06 en la XX)");   /* 2026-12-12 */
ok(casi(B.kDano(10), 1.72) && casi(B.kDano(20), 3.71) && casi(B.kDano(1), 1), "daño: × 1,72 en la X y × 3,71 en la XX");
ok(B.segundos(10) === 39 && B.segundos(1) === 28, "una oleada tarda 18 + 0,5 × N segundos en entrar");
ok(B.mezcla(2).acechador === 0 && B.mezcla(2).capataz === 0 && casi(B.mezcla(3).acechador, .04, 1e-9) && B.mezcla(4).capataz === 0 && casi(B.mezcla(5).capataz, .02, 1e-9), "mezcla: Acechadores desde la III y Capataces desde la V");
ok(casi(B.mezcla(40).acechador, .3, 1e-9) && casi(B.mezcla(40).capataz, .12, 1e-9), "mezcla: topes del 30 % y del 12 %");
ok(B.esMayor(5) && B.esMayor(15) && !B.esMayor(10) && !B.esMayor(7) && B.esHeraldo(10) && B.esHeraldo(20) && !B.esHeraldo(5), "oleada mayor en la V y la XV; el Heraldo en la X y la XX");
ok(B.romano(4) === "IV" && B.romano(19) === "XIX" && B.romano(40) === "XL", "las oleadas se escriben en números romanos");

/* ---------- 2 · el patio y los ganchos del motor ---------- */
{ const e = nueva(), m = e.mapa, b = m.brecha;
  ok(!!e.brecha && e.obj.L.length === 0 && e.obj.salida === null && e.obj.principal === false && e.cofres.length === 0 && e.borrados.length === 0 && !e.jefe, "el patio empieza sin objetivos, sin salida, sin cofres, sin jefe y sin Borrados");
  ok(m.tam[0] === 3072 && m.tam[1] - b.muro === 1900 && e.heroe.y > b.muro && M.RTI.libre(e, e.heroe.x, e.heroe.y), "patio de 3 072 × 1 900 que se pisan; el héroe empieza dentro y en sitio libre");
  ok(b.brechas.concat([b.boquete], b.lados).every(p => M.RTI.libre(e, p[0], p[1])), "las dos brechas, el boquete, los dos callejones y el portón son sitios libres y alcanzables");
  let arriba = 0, centro = 0; const n = 4000; for (let i = 0; i < n; i++) { const s = B.sitio(e); if (s[1] < b.muro + 140) { arriba++; if (Math.abs(s[0] - 1536) < 200) centro++; } }
  ok(arriba / n > .66 && arriba / n < .74 && centro === 0, "el " + Math.round(arriba / n * 100) + " % aparece por la muralla (70 %), y por el centro nadie mientras no hay boquete");
  e.brecha.boquete = 1; centro = 0; for (let i = 0; i < n; i++) { const s = B.sitio(e); if (s[1] < b.muro + 140 && Math.abs(s[0] - 1536) < 200) centro++; }
  ok(centro > n * .15 && centro < n * .32, "con el boquete abierto, un tercio de los de la muralla entra por él");
  let lib = true; for (let i = 0; i < 500; i++) { const s = B.sitio(e); if (!M.RTI.libre(e, s[0], s[1])) lib = false; }
  ok(lib, "nadie aparece dentro de un muro ni de una pieza");
  e.kDano = 2; const b2 = M.RTI.crea(e, "errante", 1536, 1500); ok(b2.ataque === R.BORRADOS.errante.ataque * 2, "est.kDano multiplica el Ataque del Borrado que nace"); }
{ const e = M.partida({semilla: 3, mapa: "ruinas-prueba"}); const b1 = M.RTI.crea(e, "errante", 400, 1040);
  ok(!e.brecha && e.kDano == null && !e.vetaDon && b1.ataque === R.BORRADOS.errante.ataque, "una expedición no tiene nada de la Brecha y sus Borrados pegan lo de siempre");
  e.vetaDon = {saqueo: 1, hambre: 1}; let malos = 0, tot = 0; for (let i = 0; i < 300; i++) { e.dones.oferta = null; e.dones.cola = 1; M.paso(e); const o = e.dones.oferta || []; tot += o.length; if (o.includes("saqueo") || o.includes("hambre")) malos++; }
  ok(tot === 900 && malos === 0, "los dones vetados no salen en ninguna de 300 ofertas"); }

/* ---------- 3 · el director de oleadas ---------- */
{ const e = nueva(11); ok(e.brecha.L === 0 && e.brecha.fase === "respiro", "antes de la oleada I hay un respiro");
  corre(e, 4.2); ok(e.brecha.L === 1 && e.brecha.fase === "oleada" && e.kVida === 1 && e.kDano === 1, "a los 4 s empieza la oleada I");
  corre(e, 29); ok(e.ia.cuenta === 20 && e.brecha.porSalir === 0 && vivos(e).every(b => b.tipo === "errante"), "la oleada I trae 20 Errantes en 28 s (han salido " + e.ia.cuenta + ")");
  const mo = B.modelo(e); ok(mo.L === 1 && mo.num === "I" && mo.quedan === 20 && mo.total === 20 && mo.fase === "oleada", "el marcador dice oleada I, quedan 20");
  mata(e); M.paso(e); ok(e.brecha.marca === 1 && e.brecha.fase === "respiro" && e.brecha.limpias === 1 && e.dones.cola === 1, "patio limpio: marca I, respiro y un don pendiente");
  M.paso(e); ok(!!e.dones.oferta && !e.dones.oferta.includes("saqueo") && !e.dones.oferta.includes("hambre"), "se abre la oferta de dones, sin Manos de saqueador ni Hambre de ceniza");
  contesta(e); corre(e, 5); ok(e.brecha.L === 1, "el respiro dura 6 s"); corre(e, 1.3); ok(e.brecha.L === 2 && e.brecha.fase === "oleada", "y después entra la oleada II"); }

/* retraso y furia */
{ const e = nueva(13); corre(e, 40, x => x.brecha.L === 1 && x.brecha.porSalir === 0); const uno = vivos(e)[0], v0 = uno.vel, n1 = e.ia.cuenta;
  corre(e, 44); ok(e.brecha.L === 1 && e.brecha.furia === 0, "con Borrados en el patio, la oleada siguiente espera 45 s");
  corre(e, 2); ok(e.brecha.L === 2 && e.brecha.furia === 1 && e.brecha.marca === 0 && casi(uno.vel, v0 * 1.15, 1e-6), "sin limpiar a tiempo entra la II, la furia sube a 1 y los del patio corren un 15 % más; la marca no sube");
  const nuevos = []; { const visto = new Set(e.borrados); corre(e, 30, x => { for (const b of x.borrados) if (!visto.has(b)) { visto.add(b); nuevos.push(b); } return false; }); }
  const med = nuevos.reduce((s, b) => s + b.vel, 0) / nuevos.length;
  ok(nuevos.length > 15 && med > 132 && med < 144 && e.ia.cuenta > n1, "los que entran con furia también corren más (media " + med.toFixed(0) + ", sin furia 120)");
  corre(e, 30, x => x.brecha.porSalir === 0); mata(e); M.paso(e);
  ok(e.brecha.marca === e.brecha.L && e.brecha.furia === 0 && e.dones.cola === e.brecha.L && e.brecha.limpias === e.brecha.L, "al limpiar, la marca salta a la oleada " + e.brecha.L + ", la furia se apaga y se entrega todo lo debido"); }

/* tope de vivos */
{ const e = nueva(17); corre(e, 6, x => x.brecha.L === 1); while (M.RTI.crea(e, "errante", 300 + Math.random() * 300, 2400)) ; const c0 = e.ia.cuenta, p0 = e.brecha.porSalir;
  corre(e, 70); ok(e.brecha.L === 1 && e.brecha.porSalir === p0 && e.brecha.furia === 0 && e.ia.cuenta === c0, "con 150 vivos no sale nadie más y no hay retraso mientras queden por salir");
  vivos(e)[0].muerto = 1; corre(e, 1.5); ok(e.ia.cuenta === c0 + 1, "en cuanto hay hueco, sale el siguiente"); }

/* oleada mayor, hambre, suministros */
{ const e = nueva(19), tipos = {}; avanza(e, 3, b => { tipos[b.tipo] = (tipos[b.tipo] || 0) + 1; });
  ok(tipos.errante === 42 && !tipos.acechador && !tipos.capataz, "la I y la II solo traen Errantes: " + JSON.stringify(tipos));
  avanza(e, 5, b => { tipos[b.tipo] = (tipos[b.tipo] || 0) + 1; }); ok(!tipos.capataz, "en la III y la IV aún no hay Capataces: " + JSON.stringify(tipos));
  const V = []; const c5 = e.ia.cuenta; avanza(e, 6, b => V.push(b));
  const cap = Math.round(R.BORRADOS.capataz.vida * B.kVida(5) * 10) / 10, el = V.filter(b => b.elite);
  ok(e.ia.cuenta - c5 === 45 && el.length === 2 && el.every(b => b.tipo === "capataz" && casi(b.hpMax, cap * 2.5, 1e-6)), "la V es mayor: 45 Borrados y 2 élites con " + cap * 2.5 + " de vida");
  ok(e.brecha.mayores === 1 && e.brecha.limpias === 5 && e.brecha.campana === 0, "tras la mayor sonó la campana y se contestó «seguir»");
  ok(e.vetaDon.hambre === 1 && e.vetaDon.saqueo === 1, "Hambre de ceniza sigue vetada en la VI");
  const t2 = {}; avanza(e, 10, b => { t2[b.tipo] = (t2[b.tipo] || 0) + 1; }); const n2 = t2.errante + t2.acechador + t2.capataz;
  ok(t2.acechador / n2 > .1 && t2.acechador / n2 < .32 && t2.capataz / n2 > .02 && t2.capataz / n2 < .13, "de la VI a la IX se mezclan los tres: " + JSON.stringify(t2)); }
{ const e = nueva(23), cuando = []; let ult = null, dos = false;
  const mira = () => { const S = e.cofres.filter(c => c.sum); if (S.length > 1) dos = true; if (S[0] && S[0] !== ult) { ult = S[0]; cuando.push(e.brecha.marca); } };
  { let n = 0; while (!(e.brecha.L >= 31 && e.brecha.fase === "oleada") && !e.fin && n++ < 400000) { contesta(e); M.paso(e); mata(e); mira(); } }
  const huecos = cuando.map((v, i) => v - (i ? cuando[i - 1] : 0));
  ok(cuando.length >= 6 && huecos.every(h => h >= 3 && h <= 5) && !dos, "suministros cada 3 a 5 oleadas limpias y nunca dos a la vez: tras las oleadas " + cuando.join(", "));
  ok(!e.vetaDon.hambre && e.vetaDon.saqueo === 1, "desde la XX entra Hambre de ceniza; Manos de saqueador, nunca");
  ok(e.brecha.heraldos === 3 && e.brecha.mayores === 3 && e.brecha.marca === 30 && e.brecha.boquete === 1, "en 30 oleadas: tres mayores, tres veces el Heraldo y el boquete abierto");
  const c = e.cofres.find(x => x.sum && !x.abierto);
  if (c) { const oro0 = e.botin.oro, cola0 = e.dones.cola + (e.dones.oferta ? 1 : 0); e.heroe.x = c.x; e.heroe.y = c.y + 12; let n = 0; while (!c.abierto && n++ < 200) { M.paso(e); mata(e); e.heroe.x = c.x; e.heroe.y = c.y + 12; }
    ok(c.abierto === 1 && e.botin.oro === oro0 + 20 && e.dones.cola + (e.dones.oferta ? 1 : 0) === cola0, "abrir los suministros da 20 de oro y ningún don");
    corre(e, 70, x => { mata(x); return false; }); ok(c.abierto === 1, "los suministros no vuelven a cerrarse"); }
  else ok(false, "no hay suministros que abrir"); }

/* hoguera */
{ const prueba = (cerca) => { const e = nueva(29); corre(e, 40, x => x.brecha.L === 1 && x.brecha.porSalir === 0); mata(e); const h = e.heroe, hg = e.mapa.brecha.hoguera;
    h.hpMax = 1000; h.hp = 500; h.x = cerca ? hg[0] : 400; h.y = cerca ? hg[1] + 70 : 2500; M.paso(e); contesta(e);
    corre(e, 30, x => { x.heroe.x = cerca ? hg[0] : 400; x.heroe.y = cerca ? hg[1] + 70 : 2500; return x.brecha.L === 2; }); return h.hp - 500; };
  const a = prueba(true), b = prueba(false);
  ok(casi(a, 80, 4) && b === 0, "la hoguera de la vigilia cura un 8 % en el respiro (" + a.toFixed(0) + " de 1 000) y lejos de ella nada (" + b + ")"); }

/* misma semilla, misma partida */
{ const lista = s => { const e = nueva(s), L = [], visto = new Set(); corre(e, 45, x => { for (const b of x.borrados) if (!visto.has(b)) { visto.add(b); L.push(b.tipo + ":" + b.x.toFixed(2) + ":" + b.y.toFixed(2)); } return L.length >= 50; }); return L.join("|"); };
  ok(lista(31) === lista(31) && lista(31) !== lista(32), "la misma semilla repite los mismos Borrados en los mismos sitios"); }

/* ---------- 4 · el Heraldo, el boquete y la campana ---------- */
{ const e = nueva(37); avanza(e, 9); corre(e, 60, x => x.brecha.porSalir === 0); const habia = vivos(e).length;
  corre(e, 47, x => x.brecha.L === 10);
  const j = e.borrados.find(b => b.jefe && !b.muerto);
  ok(habia > 0 && e.brecha.L === 10 && !!j && Math.abs(j.x - 1536) < 120 && e.brecha.boquete === 1 && e.jefe.estado === "lucha", "en la X se abre el boquete y por él entra el Heraldo");
  ok(vivos(e).filter(b => !b.jefe).length === 0 && e.bajas === 0, "los Borrados que quedaban se apartan sin contar como abatidos");
  const hp10 = j.hpMax; corre(e, 80); ok(e.brecha.L === 10 && e.brecha.furia === 1, "mientras está el Heraldo no entra la oleada siguiente");
  mata(e); M.paso(e); M.paso(e);
  ok(e.jefe.estado === "ido" && e.brecha.marca === 10 && e.brecha.heraldos === 1 && e.brecha.furia === 0 && e.brecha.campana === 1 && e.dones.cola + (e.dones.oferta ? 1 : 0) === 2, "cuando desaparece: marca X, dos dones debidos (la IX y la X) y suena la campana");
  while (e.dones.oferta || e.dones.cola) { if (e.dones.oferta) M.RTO.elige(e, e.dones.oferta[0]); M.paso(e); }
  corre(e, 30); ok(e.brecha.L === 10 && e.brecha.fase === "respiro", "la oleada siguiente no entra hasta contestar a la campana");
  ok(B.campana(e, true) && e.brecha.campana === 0 && !e.fin, "«Seguir» apaga la campana"); corre(e, 13); ok(e.brecha.L === 11, "y tras 12 s de respiro entra la XI");
  avanza(e, 20); const j2 = e.borrados.find(b => b.jefe && !b.muerto);
  ok(!!j2 && casi(j2.hpMax, hp10 * 1.5, 1e-6), "en la XX el Heraldo vuelve con la mitad más de vida (" + hp10 + " → " + (j2 && j2.hpMax) + ")");
  mata(e); M.paso(e); M.paso(e); ok(e.brecha.campana === 1 && B.campana(e, false) && e.fin && e.fin.motivo === "retirada", "«Retirarse» acaba la vigilia como retirada"); }
{ const e = nueva(41); avanza(e, 2); B.abandona(e); ok(e.fin && e.fin.motivo === "abandono", "dejar la vigilia desde la pausa la acaba como abandono"); }

/* ---------- 5 · cobro y libro ---------- */
{ const e = nueva(43); Object.assign(e.brecha, {limpias: 7, mayores: 1, heraldos: 0, marca: 7, L: 8}); e.botin.oro = 20; e.fin = {motivo: "retirada", t: 300, bajas: 180};
  let c = B.cobro(e); ok(c.oro0 === 70 && c.xp0 === 3 && c.pct === 1 && c.oro === 70 && c.xp === 3 && c.marca === 7 && c.bajas === 180, "retirada tras 7 limpias, una mayor y unos suministros: 70 de oro y 3 de experiencia");
  e.fin.motivo = "caido"; c = B.cobro(e); ok(c.pct === .5 && c.oro === 35 && c.xp === 1, "caer: la mitad, hacia abajo (35 y 1)");
  e.fin.motivo = "abandono"; ok(B.cobro(e).pct === .5, "abandonar cuenta como caer");
  e.fin.motivo = "retirada"; e.bonos = {gold: 50}; ok(B.cobro(e).oro === 105, "los bonos de oro del equipo se aplican (70 → 105)");
  e.bonos = {}; e.brecha.heraldos = 1; c = B.cobro(e); ok(c.oro0 === 70 + R.RECOMPENSA.oroJefe && c.xp0 === 3 + R.RECOMPENSA.xpJefe * R.RECOMPENSA.dif + 1, "el Heraldo da lo mismo que en una expedición"); }
{ const a = {clave: "h1", heroe: "Vara", ola: 7, t: 300, bajas: 200, fecha: "2026-12-11"};
  let r = B.apunta(null, a); ok(r.nueva && r.libro.heroes.h1.ola === 7 && r.libro.mejores.length === 1, "la primera marca de un héroe es marca nueva");
  const L1 = r.libro; r = B.apunta(L1, Object.assign({}, a, {ola: 5})); ok(!r.nueva && r.libro.heroes.h1.ola === 7 && r.libro.mejores.length === 2, "una marca peor no cambia la del héroe");
  r = B.apunta(L1, Object.assign({}, a, {t: 250})); ok(r.nueva && r.libro.heroes.h1.t === 250 && L1.heroes.h1.t === 300, "la misma oleada en menos tiempo sí es marca, y el libro que se pasa no se toca");
  let L = null; for (let i = 1; i <= 8; i++) L = B.apunta(L, {clave: "h" + i, heroe: "H" + i, ola: i, t: 100, bajas: i, fecha: "x"}).libro;
  ok(L.mejores.length === 5 && L.mejores.map(m => m.ola).join() === "8,7,6,5,4", "el libro guarda las cinco mejores, de mayor a menor");
  ok(!B.apunta(L, Object.assign({}, a, {ola: 0})).nueva && B.apunta({heroes: 7, mejores: "x"}, a).nueva && B.apunta("roto", a).libro.mejores.length === 1, "una vigilia sin ninguna oleada limpia no se apunta, y un libro roto no rompe nada"); }

console.log("\n" + (mal ? mal + " FALLOS" : "Todo correcto") + " (" + bien + " comprobaciones)");
process.exit(mal ? 1 : 0);
