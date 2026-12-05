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

console.log("\n2 · Los tres Borrados básicos (decisiones del 5-12-2026)");
{
  const B = R.BORRADOS;
  const fila = (k, vida, dano, ac) => prueba(`${B[k].nombre}: ${vida} herida${vida>1?"s":""}, 1 golpe de ${dano}, acierta ${ac * 100} %`,
    B[k].vida === vida && B[k].a === 1 && B[k].dano === dano && cerca(B[k].acierta, ac), `vida ${B[k].vida}, golpes ${B[k].a}, daño ${B[k].dano}, acierto ${B[k].acierta}`);
  fila("errante", 2, 5, .4); fila("acechador", 1, 3, .4); fila("capataz", 7, 15, .45);
  prueba("Atacan cada 1,5 s de media", R.COMBATE.cadEnemigo === 1.5, R.COMBATE.cadEnemigo + " s");
  const e = arena(2), b = pon(e, "capataz");
  prueba("Un Capataz recién creado lleva su vida, golpe, daño y acierto", b.hp === 70 && b.a === 1 && b.dano === 15 && b.acierta === .45);
}

console.log("\n3 · Penetración en escalera");
{
  const B = R.BORRADOS.errante, J = R.JEFES.heraldo;
  const esp = [.30, .246, .192, .138, .084, .03, 0, 0];
  const got = esp.map((_, p) => M.RTC.eviB(B, p, 0));
  prueba("Borrados: 30 · 24,6 · 19,2 · 13,8 · 8,4 · 3 % y 0 con 6 o más", got.every((v, i) => cerca(v, esp[i], 1e-9)), got.map(pct).join(" · "));
  const espJ = [.40, .33, .26, .19, .12, .05, 0];
  const gotJ = espJ.map((_, p) => M.RTC.eviB(J, p, 0));
  prueba("Heraldo: 40 · 33 · 26 · 19 · 12 · 5 % y 0 con 6", gotJ.every((v, i) => cerca(v, espJ[i], 1e-9)), gotJ.map(pct).join(" · "));
  prueba("Un «+1 de Penetración» cuenta como un punto más (4 + 1 = 5)", cerca(M.RTC.eviB(B, 4, 1), M.RTC.eviB(B, 5, 0)));
  prueba("Penetración 5 templada a 6: el Borrado ya no evita nada", M.RTC.eviB(B, 5, 1) === 0);
  prueba("La marca del Bardo (−2 a la Defensa) baja dos peldaños", cerca(M.RTC.eviB(Object.assign({}, B, {marca: 1, mDef: 2}), 0, 0), .192));
}

console.log("\n4 · La Penetración del Heraldo contra la Esquiva del héroe");
{
  const e = arena(3), h = e.heroe; h.esquiva = .5; h.eq = {};
  const N = 40000; let her = 0;
  for (let i = 0; i < N; i++) her += M.RTC.heridasHeroe(e, 1, 1, 2);
  const esperado = 1 - .5 * (1 - 2 * R.COMBATE.penHeroe);
  prueba("Con Esquiva 50 % y Penetración 2, entra el 68 % de los impactos", Math.abs(her / N - esperado) < .01, pct(her / N) + " (esperado " + pct(esperado) + ")");
}

console.log("\n5 · Daño y vida");
{
  const e = arena(4), b = pon(e, "errante");
  M.RTC.hiere(e, b, 1, 1, 0); const vivo = !b.muerto && b.hp === 10;
  M.RTC.hiere(e, b, 1, 1, 0);
  prueba("Un Errante sigue en pie tras 1 herida y cae con la 2.ª", vivo && b.hp <= 0, "vida tras 2 heridas: " + b.hp);
  const a = pon(e, "acechador"); M.RTC.hiere(e, a, 1, 1, 0);
  prueba("Un Acechador cae con 1 herida", a.hp <= 0);
}

console.log("\n6 · Golpes de los Borrados contra el héroe (partida simulada en la arena)");
for (const [tipo, dano, ac] of [["errante", 5, .4], ["acechador", 3, .4], ["capataz", 15, .45]]) {
  /* héroe sin Esquiva, con vida enorme y sin atacar; un Borrado pegado. Se cuentan ataques y lo que quitan */
  const e = arena(10 + dano, M.heroe({def: 7})); e.opc.auto = false;
  const h = e.heroe; h.hp = h.hpMax = 1e9; h.esquiva = 0;
  const b = pon(e, tipo); let ataques = 0, golpes = 0, dist = new Set(), prev = 0, hp = h.hp, ini = null, ult = 0;
  for (let i = 0; i < 30 * 900; i++) {
    b.x = h.x + 30; b.y = h.y; b.fuera = 0;  /* siempre pegado y sin cargar: así se mide el ataque normal */
    M.paso(e, {});
    if (b.emb > 0 && prev <= 0) { ataques++; if (ini === null) ini = e.t; ult = e.t; }
    prev = b.emb;
    if (h.hp < hp) { golpes++; dist.add(hp - h.hp); hp = h.hp; }
  }
  const ritmo = (ult - ini) / (ataques - 1);
  prueba(`${R.BORRADOS[tipo].nombre}: cada golpe quita ${dano}`, dist.size === 1 && dist.has(dano), [...dist].join(", "));
  prueba(`${R.BORRADOS[tipo].nombre}: acierta cerca del ${ac * 100} % (sin Esquiva)`, Math.abs(golpes / ataques - ac) < .04, pct(golpes / ataques) + " de " + ataques + " ataques");
  prueba(`${R.BORRADOS[tipo].nombre}: ataca cada 1,5 s de media`, Math.abs(ritmo - 1.5) < .08, ritmo.toFixed(2).replace(".", ",") + " s");
}

console.log("\n7 · Dones de prueba (provisionales, 2026-12-05)");
{
  const e = arena(20), h = e.heroe, D = e.dones, B = Object.assign({}, D.base);
  D.cola = 1; M.paso(e, {});
  const o = M.RTO.oferta(e);
  prueba("Al cumplir un objetivo o abrir un cofre se ofrecen entre 2 y 5 dones", o && o.L.length >= 2 && o.L.length <= 5, o ? o.L.length + " ofrecidos" : "sin oferta");
  let tam = new Set(); for (let s = 0; s < 200; s++) { const x = arena(100 + s); x.dones.cola = 1; M.paso(x, {}); tam.add(M.RTO.oferta(x).L.length); }
  prueba("El número de dones ofrecidos varía entre 2 y 5", [2, 3, 4, 5].every(n => tam.has(n)) && tam.size === 4, [...tam].sort().join(", "));
  const hp = h.hp; D.oferta = ["vida", "esq", "ac", "atq", "vel"];
  M.RTO.elige(e, "vida");
  prueba("Piel de ceniza: +10 % de la vida máxima base y cura eso", h.hpMax === B.hp + 9 && h.hp === Math.min(h.hpMax, hp + 9), `vida máxima ${h.hpMax}`);
  D.oferta = ["esq", "ac", "atq", "vel"]; M.RTO.elige(e, "ac");
  prueba("Pulso firme: +10 % del Acierto base (75 % → 82,5 %)", cerca(h.acierto, B.ac * 1.1, 1e-9), pct(h.acierto));
  D.oferta = ["esq", "atq", "vel"]; M.RTO.elige(e, "esq");
  prueba("Velo del Olvido: +10 % de la Esquiva base (50 % → 55 %)", cerca(h.esquiva, B.esq * 1.1, 1e-9), pct(h.esquiva));
  D.cola = 1; M.paso(e, {});
  const o2 = M.RTO.oferta(e);
  prueba("No vuelven a ofrecerse los dones que ya tiene", o2 && o2.L.every(d => !["vida", "ac", "esq"].includes(d.id)), o2 ? o2.L.map(d => d.id).join(", ") : "sin oferta");
  prueba("No se puede elegir un don que no está en la oferta", M.RTO.elige(e, "vida") === false);
  { /* dones raros: 15 % (Nacho, 2026-12-05). Los de prueba son normales: se marca uno como raro solo para esta prueba */
    const x = arena(21), dv = M.RTR.DONES.L.find(d => d.id === "vel"), b = x.dones.base.vel, k0 = x.heroe.kEq || 1;
    dv.raro = 1; x.dones.oferta = ["vel"]; M.RTO.elige(x, "vel"); delete dv.raro;
    prueba("Un don raro suma el 15 % de la base (los normales, el 10 %)", cerca(x.heroe.kEq - k0, b * .15, 1e-9), pct((x.heroe.kEq - k0) / b));
  }
}

console.log("\n8 · Reglas apartadas");
{
  const fs = await import("node:fs"), url = new URL("../src/template/equipo-data.json", import.meta.url);
  const txt = fs.readFileSync(url, "utf8");
  prueba("Ninguna arma del catálogo lleva la regla Peligroso (apartada por Nacho el 5-12-2026)", !/Peligroso/.test(txt));
  prueba("Peligroso queda guardada en RTR.REGLAS_APARTADAS", !!(R.REGLAS_APARTADAS && R.REGLAS_APARTADAS.Peligroso));
}

console.log("\n9 · El Heraldo (2026-12-05)");
{
  const J = R.JEFES.heraldo;
  prueba("Áreas de sus ataques al doble (hoz 240, Borrado 5,2″, Olvido 88, Silencio 18″)", J.hoz.r === 240 && J.borrado.r === 5.2 && J.olvido.ancho === 88 && J.silencio.r === 18);
  /* partida real: se dejan llegar Borrados, se da la principal por cumplida y el héroe entra en el círculo que llama al Heraldo */
  const e = M.partida({semilla: 31}), h = e.heroe; h.hp = h.hpMax = 1e9;
  for (let i = 0; i < 30 * 40; i++) M.paso(e, {});
  const antes = e.borrados.filter(b => !b.muerto).length, bajas0 = e.bajas;
  e.obj.principal = true; M.paso(e, {});
  const d = e.jefe.d; h.x = h.px = d.x; h.y = h.py = d.y; M.paso(e, {});
  const vivos = e.borrados.filter(b => !b.muerto && !b.jefe).length;
  prueba("Al aparecer el Heraldo, los demás Borrados desaparecen (sin contar como bajas)", e.jefe.estado === "lucha" && antes > 0 && vivos === 0 && e.bajas === bajas0, `${antes} antes → ${vivos} después`);
  /* 40 s peleando sin tocarle: solo puede haber Borrados llamados por él (6 cada 14 s), no oleadas del mapa (8 cada 20 s, y creciendo) */
  for (let i = 0; i < 30 * 40; i++) { h.x = h.px = d.x; h.y = h.py = d.y; M.paso(e, {}); }
  const llegados = e.borrados.filter(b => !b.jefe).length;
  prueba("Mientras pelea, las oleadas del mapa se paran (solo llegan los que llama él)", llegados <= 6 * 3, `${llegados} Borrados en 40 s`);
  e.jefe.e.hp = 0; for (let i = 0; i < 30 * 30; i++) M.paso(e, {});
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

console.log("\n11 · Determinismo");
{
  const corre = () => { const e = M.partida({semilla: 99}); for (let i = 0; i < 30 * 40 && !e.fin; i++) M.paso(e, {}); return [e.bajas, e.heroe.hp, e.borrados.length, e.t.toFixed(2)].join("|"); };
  const a = corre(), b = corre();
  prueba("La misma semilla repite exactamente la misma partida", a === b, a);
}

console.log(`\n${bien} correctas, ${mal} fallos.\n`);
process.exit(mal ? 1 : 0);
