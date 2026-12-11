/* PRUEBA DEL ÁRBOL DE HABILIDADES (2026-12-07). node tools/prueba-arbol.mjs
   Un paladín con TODO el árbol al máximo juega varias salidas; en cada una lleva cuatro habilidades distintas en la barra y las pulsa sin parar.
   Comprueba que nada revienta, que cada habilidad llega a usarse y que las cuentas de puntos de la Taberna cuadran. */
import {motor} from "./motor-node.mjs";
const M = motor(), B = M.RTB;
let mal = 0; const ok = (c, t) => { if (!c) { mal++; console.log("FALLO  " + t); } else console.log("correcto  " + t); };
/* 2026-12-09: cada árbol de clase (paladín, orco, elfa) tiene 3 ramas de 21 y su dote; las comunes (Temple, Maña, Memoria y Oficio), 48 */
const deArbol = a => { const o = {}; for (const R of B.RAMAS) if (R.arbol === a || R.arbol === "com") for (const n of R.N) o[n.id] = n.r; return o; };
const todo = deArbol("pal");
for (const a of ["pal", "orco", "elfa", "enana", "demonio", "saurio", "rata", "druida", "mago", "brujo", "cuervo", "forjado"]) { const n = B.RAMAS.filter(R => R.arbol === a).reduce((s, R) => s + R.N.length, 0); ok(n === 63 && B.DOTES[a], "el árbol " + a + " tiene 63 habilidades y su dote (" + n + ")"); }
ok(B.RAMAS.filter(R => R.arbol === "com").reduce((s, R) => s + R.N.length, 0) === 48, "las cuatro ramas comunes suman 48 habilidades");
const rangos = B.gastados(todo);
ok(B.valido(todo), "el árbol entero es una compra válida (" + rangos + " rangos)");
ok(!B.valido({b21: 1}), "un remate suelto no es válido");
ok(!B.valido({b4: 1}), "una habilidad sin su requisito no es válida");
const actDe = a => Object.keys(B.ACT).filter(k => B.esDote(k) ? B.DOTES[a].id === k : B.ID[k].rama.arbol === a || B.ID[k].rama.arbol === "com"), act = actDe("pal"), pal = o => M.heroe(Object.assign({prof: "Paladín", nivel: 50, hp: 12, hpMax: 12, pwMax: 3}, o));
ok(M.RTH.lista(M.RTC.ficha(pal({arbol: {p: {}}}))).length === 1, "un paladín sin puntos solo lleva su dote (ni la habilidad de clase de antes ni hechizos)");
const usadas = new Set();
for (let v = 0; v * 4 < act.length; v++) {
  const barra = act.slice(v * 4, v * 4 + 4), est = M.partida({semilla: 7 + v, ficha: pal({arbol: {p: todo, barra}})}), h = est.heroe;
  if (v === 0) { ok(h.hpMax > 120, "Curtido en el Muro y Curtido suben la Vida (" + h.hpMax + ")"); ok(est.arb.escMax > 0, "Hierro viejo da escudo (" + est.arb.escMax + ")"); ok(h.dist && h.dist.n === "Luz sagrada", "el paladín sin arma a distancia dispara Luz sagrada"); ok(h.pwMax > 0, "tiene Poder para las habilidades de luz (" + h.pwMax + ")"); }
  try {
    for (let i = 0; i < 30 * 90 && !est.fin; i++) {
      const k = i % 4, s = h.hab[k], antes = s ? s.cd : 0;
      M.paso(est, {x: Math.cos(i / 50), y: Math.sin(i / 70), atq: true, hab: i % 3 === 0 ? k : -1});
      if (s && i % 3 === 0 && antes <= 0 && s.cd > 0) usadas.add(s.d.arb);
      if (!(h.hp === h.hp) || !(h.x === h.x)) throw new Error("vida o posición sin valor en el paso " + i);
    }
  } catch (e) { mal++; console.log("FALLO  salida " + v + " (" + barra.join(",") + "): " + e.stack.split("\n").slice(0, 3).join(" | ")); }
}
ok(usadas.size >= act.length - 2, "se han usado " + usadas.size + " de " + act.length + " habilidades de combate" + (usadas.size < act.length ? " (faltan: " + act.filter(a => !usadas.has(a)).join(", ") + ")" : ""));
/* desde 2026-12-09 los doce héroes tienen árbol propio: un guerrero (forjado) lleva su dote y el oficio común, no la del paladín ni las ramas de otro */
const g = M.RTH.lista(M.RTC.ficha(M.heroe({arbol: {p: {t1: 3, t2: 1, t3: 1, b1: 3}}})));
ok(g.some(d => d.arb === "t3") && g.some(d => d.arb === "fg0") && !g.some(d => d.arb === "p0" || d.arb === "b4"), "un guerrero lleva su dote (Poderío combativo) y Segundo aliento, sin nada del paladín");
/* las doce que faltaban (2026-12-07) */
ok([...B.RAMAS].every(R => R.N.every(n => !n.pend)), "ya no queda ninguna habilidad sin efecto");
{ const est = M.partida({semilla: 3, ficha: pal({arbol: {p: todo}})}), A = est.arb;
  A.luzB = 10; ok(B.oleada(est, 6) === 3 && A.luzB === 1, "Nombre recordado: con 10 deshechos con luz, una oleada de 6 trae 3 (la mitad como mucho)");
  ok(Math.abs(B.olvido(est) - .045) < 1e-9, "Contener el Olvido: las oleadas crecen 4,5 puntos menos por don con 3 rangos");
  est.dones.tiene.push("vida"); ok(Math.abs(M.RTO.masDones(est) - 1.035) < 1e-9, "con un don, las oleadas crecen un 3,5 % en vez de un 8 %");   /* 2026-12-12: DONES.oleadas de 0,15 a 0,08 */
  ok(B.noGasta(est) === true && A.bot === 0, "Reserva de boticario: el primer consumible no se gasta");
  ok(B.pocion(est) === 2 && Math.abs(B.duraCons(est) - 1.4) < 1e-9, "Estómago de hierro: +2 heridas por poción y un 40 % más de duración con 2 rangos");
  ok(B.farol(est) === 1.4 && B.farolVe(est, est.heroe.x + 500, est.heroe.y) && !B.farolVe(est, est.heroe.x + 3000, est.heroe.y), "Farol del vigía: niebla un 40 % más lejos y cofres cercanos a la vista");
  { const hp0 = est.heroe.hp = Math.round(est.heroe.hpMax / 2); B.dejarlo(est); ok(est.heroe.hp > hp0, "Dejarlo pasar: cura al no coger ningún don"); }
  ok(B.nitido(est) === 1.2, "Recuerdo nítido: los dones suman un 20 % más (10 % → 12 %)");
  est.heroe.hp = 10; B.principal(est); ok(est.heroe.hp > 10, "Descanso del guerrero: cura al cumplir la misión principal");
  ok(B.premio(est).leccion && B.premio(est).guarda, "Lección aprendida y Lo que no se olvida, reconocidas"); }
{ const f = pal({arbol: {p: todo, don: "dan"}}), est = M.partida({semilla: 4, ficha: f});
  ok(est.dones.tiene.length === 1 && est.dones.tiene[0] === "dan" && est.heroe.kDan > 1 && !f.arbol.don, "Lo que no se olvida: la salida empieza con el don guardado y se gasta"); }
ok(M.EQ.precio({arbol: {p: {m10: 2}}}, "100").final === 90, "Regateo: 10 % menos en la Tienda con 2 rangos");
/* alternativas para las que apenas se notaban (2026-12-07) */
{ const est = M.partida({semilla: 5, ficha: pal({arbol: {p: {}}})});
  ok(est.heroe.pwMax > 0 && est.heroe.lanz > 0, "el paladín siempre tiene Poder, aunque no lleve nada que lo gaste (" + est.heroe.pwMax + ")"); }
{ const est = M.partida({semilla: 6, ficha: M.heroe({arbol: {p: {o1: 3, o2: 3}}})});
  ok(est.heroe.pwMax === 0 && Math.abs(est.heroe.kRec - .06) < 1e-9, "Reserva sin Poder: un 6 % menos de recarga con 3 rangos"); }
{ const est = M.partida({semilla: 8, ficha: pal({arbol: {p: todo}})}), A = est.arb, h = est.heroe;
  ok(Math.abs(B.kCura(est) - 1.2) < 1e-9, "Mano tendida: toda cura un 20 % mayor con 2 rangos");
  A.escudo = 0; A.costra = 0; h.quieto = 0; const d1 = B.recibe(est, null, 20); A.costra = 0; A.costraT = 0; const d2 = B.recibe(est, null, 20);
  ok(d1 < d2 && A.sfCd > 0, "Sangre fría: el primer golpe hace la mitad (" + d1 + " frente a " + d2 + ") y entra en espera");
  ok(A.invT >= M.RTR.COMBATE.respiro * 1.5 - 1e-9, "Pie firme: el respiro tras un golpe dura un 50 % más con 2 rangos");
  A.escudo = 10; M.paso(est); ok(Math.abs(h.kArb - 1.1) < 1e-9 && h.aEsc > 0, "Bastión andante: un 10 % más deprisa mientras queda escudo, y el escudo llega a la interfaz");
  A.usUlt = 1; const s = h.todas.find(x => x.d.arb === "p0"); s.cd = 9999; B.don(est); B.don(est); ok(s.cd > 0 && A.usUlt === 1, "con dos dones, el Grito sigue gastado"); B.don(est); ok(s.cd === 0 && A.usUlt === 0, "al tercer don se recargan el Grito y Último en pie");
  ok(B.ACT.v5.coste === 2 && B.ACT.v8.coste === 1, "Imposición de manos y Destello gastan Poder"); }
/* 2026-12-08 · la barra elegida en la Taberna y la Vida de los niveles */
{ const auto = M.partida({semilla: 3, ficha: pal({arbol: {p: todo}})}).heroe;
  ok(auto.hab.length === 4 && auto.nBar === -1, "sin elegir nada, la barra lleva las cuatro primeras");
  const k2 = [act[5], act[2]], h2 = M.partida({semilla: 3, ficha: pal({arbol: {p: todo, barra: k2, man: 1}})}).heroe;
  ok(h2.hab.length === 2 && h2.hab[0].d.arb === k2[0] && h2.hab[1].d.arb === k2[1] && h2.todas.length === auto.todas.length, "elegidas dos: la barra lleva esas dos y en ese orden");
  const h0 = M.partida({semilla: 3, ficha: pal({arbol: {p: todo, barra: [], man: 1}})}).heroe;
  ok(h0.hab.length === 0, "desequipadas todas: la barra va vacía");
  const hx = M.partida({semilla: 3, ficha: pal({arbol: {p: {}, barra: [act[1], "No existe"], man: 1}})}).heroe;
  ok(hx.hab.length === 0, "una habilidad sin puntos en el árbol no se puede llevar aunque esté en la lista");
  const g0 = M.partida({semilla: 3, ficha: M.heroe({hp: 10, hpMax: 10})}).heroe, g5 = M.partida({semilla: 3, ficha: M.heroe({hp: 10, hpMax: 10, nvA: 5})}).heroe;
  ok(g0.hpMax === 100 && g5.hpMax === Math.round(100 * (1 + 5 * M.RTR.NIVEL.vida)), "cinco niveles subidos dan un " + Math.round(500 * M.RTR.NIVEL.vida) + " % más de Vida (" + g0.hpMax + " → " + g5.hpMax + ")"); }
/* 2026-12-09 · ORCO Y ELFA: cada uno con todo su árbol (y el común) juega varias salidas pulsando todas sus habilidades de combate */
const ARMAS = {orco: [["Hacha del clan", "A3, Embestida"], ["Hacha arrojadiza", '18", A3, Tajo certero']], elfa: [["Cuchillo de caza", "A3, Guardia(3)"], ["Arco largo", '18", A3, Desgarro']],
 enana: [["Martillo de forja", "A3, Guardia(3)"], ["Onda de choque", '18", A3, Ruina']], demonio: [["Garra infernal", "A3, Guardia(3)"], ["Bola de fuego", '18", A3, Desgarro']],
 saurio: [["Bastón de monje", "A3, Guardia(3)"], ["Onda de ki", '18", A3, Certero']], rata: [["Dagas gemelas", "A3, Guardia(3)"], ["Daga arrojadiza", '18", A3, Certero']],
 druida: [["Bastón de asta", "A3, Guardia(3)"], ["Bola de espinas", '18", A3, Desgarro']], mago: [["Guantelete mecánico", "A3, Guardia(3)"], ["Frasco alquímico", '18", A3, Penetración(1)']],
 brujo: [["Bastón de calavera", "A3, Guardia(3)"], ["Fuego fatuo", '18", A3, Ineludible']], cuervo: [["Laúd de guerra", "A3, Guardia(3)"], ["Acorde sonoro", '18", A3, Desgarro']],
 forjado: [["Espadón forjado", "A3, Guardia(3)"], ["Onda arcana", '18", A3, Penetración(1)']]};
const PROF = {orco: "Bárbaro", elfa: "Explorador", enana: "Clérigo", demonio: "Hechicero", saurio: "Monje", rata: "Pícaro", druida: "Druida", mago: "Mago", brujo: "Brujo", cuervo: "Bardo", forjado: "Guerrero"};
const deClase = (a, o) => M.heroe(Object.assign({prof: PROF[a], fig: a, nivel: 50, hp: 12, hpMax: 12, sk: ARMAS[a].map(([n, k]) => ({g: "equipo", n, k, d: ""}))}, o));
for (const a of ["orco", "elfa", "enana", "demonio", "saurio", "rata", "druida", "mago", "brujo", "cuervo", "forjado"]) {
  const T = deArbol(a), acts = actDe(a), us = new Set();
  ok(B.valido(T), "el árbol entero de " + a + " es una compra válida (" + B.gastados(T) + " rangos)");
  ok(M.RTH.lista(M.RTC.ficha(deClase(a, {arbol: {p: {}}}))).length === 1, a + " sin puntos solo lleva su dote (ni la habilidad de clase de antes ni hechizos)");
  for (let v = 0; v * 4 < acts.length; v++) {
    const barra = acts.slice(v * 4, v * 4 + 4), est = M.partida({semilla: 11 + v, ficha: deClase(a, {arbol: {p: T, barra, man: 1}})}), h = est.heroe;
    if (a === "orco" && v === 0) { ok(h.rabia && h.pwMax === M.RTR.PODER.base + 2 + 3 && h.pw === 0 && !h.lanz, "el orco tiene Rabia (" + h.pwMax + "), empieza vacía y no se recarga sola"); }
    if (a === "elfa" && v === 0) { ok(!(h.pwMax > 0) && !h.rabia, "la elfa no usa Poder ni Rabia"); ok(h.dist && h.dist.alc > 18 && h.dist.ap >= 2, "Ojo de halcón y Punta de obsidiana mejoran el arco (alcance " + h.dist.alc + ", Penetración " + h.dist.ap + ")"); }
    try {
      for (let i = 0; i < 30 * 90 && !est.fin; i++) {
        const k = i % 4, s = h.hab[k], antes = s ? s.cd : 0;
        if (h.pwMax > 0 && i % 3 === 0) h.pw = h.pwMax;   /* que la Rabia o el Poder no impidan probarlas todas */
        M.paso(est, {x: Math.cos(i / 50), y: Math.sin(i / 70), atq: true, hab: i % 3 === 0 ? k : -1});
        if (s && i % 3 === 0 && antes <= 0 && s.cd > 0) us.add(s.d.arb);
        if (!(h.hp === h.hp) || !(h.x === h.x)) throw new Error("vida o posición sin valor en el paso " + i);
      }
    } catch (e) { mal++; console.log("FALLO  " + a + ", salida " + v + " (" + barra.join(",") + "): " + e.stack.split("\n").slice(0, 3).join(" | ")); }
  }
  ok(us.size >= acts.length - 2, a + ": se han usado " + us.size + " de " + acts.length + " habilidades de combate" + (us.size < acts.length ? " (faltan: " + acts.filter(x => !us.has(x)).join(", ") + ")" : ""));
}
{ const est = M.partida({semilla: 4, ficha: deClase("orco", {arbol: {p: {s3: 2}}})}), h = est.heroe, e = est.borrados[0] || {x: h.x + 30, y: h.y, r: 20, hp: 50, hpMax: 50, st: {}};
  B.recibe(est, null, 5); ok(h.pw >= 1, "recibir un golpe llena la Rabia (" + h.pw + ")");
  const p0 = h.pw; for (let i = 0; i < 30 * 5; i++) M.paso(est, {x: 0, y: 0}); ok(h.pw < p0, "sin pelear, la Rabia se vacía (" + p0 + " → " + Math.round(h.pw * 100) / 100 + ")"); }
{ const est = M.partida({semilla: 4, ficha: deClase("elfa", {arbol: {p: {c6: 1}}})}), h = est.heroe;
  B.usa(est, {arb: "c6"}); const o = B.oculto(est), bl = M.RTS.blancoIA(est); ok(!!o && bl !== h && bl.x === o.x && bl.y === o.y, "Manto umbrío: la IA va a donde la vieron por última vez");
  B.alAtacar(est, {alc: 0}); ok(!B.oculto(est) && est.arb.salMan === 1, "atacar la descubre y su primer golpe será crítico"); }
{ const hr = deClase("elfa", {arbol: {p: {f10: 2, q13: 2, f9: 2, q18: 1, f1: 3, f12: 1, f11: 1}}}), R = B.ruta(hr.src || hr);
  const H = hr.src || hr; ok(Math.abs(R.buh - .5) < 1e-9 && Math.abs(R.ref - .2) < 1e-9 && Math.abs(R.elite - .3) < 1e-9 && Math.abs(R.tierra - .15) < 1e-9, "Oficio y Bosque en la carta: buhonero −50 %, refugio +20 %, élite +30 %, repetir +15 % de experiencia");
  ok(B.oficio(H, "f1") === 3 && B.oficio(H, "f5") === 0, "el rango del Oficio de un héroe se lee bien"); }
{ const e = M.partida({semilla: 4, ficha: deClase("enana", {arbol: {p: {}}})}).heroe, d = M.partida({semilla: 4, ficha: deClase("demonio", {arbol: {p: {}}})}).heroe;
  ok(e.pwMax > 0 && d.pwMax === e.pwMax + 2 && e.lanz > 0, "la enana y el demonio usan Poder (" + e.pwMax + " y " + d.pwMax + ", el demonio con 2 más)"); }
{ const est = M.partida({semilla: 4, ficha: deClase("demonio", {arbol: {p: {i21: 1}}})});
  est.arb.infierno = 5; ok(B.pago(est, {coste: 3}) === 0 && B.gratisYa(est), "Infierno del Cambio: las habilidades no gastan Poder"); }
{ const H = deClase("enana", {arbol: {p: {y3: 2, y17: 2, y6: 2}}}), F = B.fijos(H);
  ok(Math.abs(F.hp - .1) < 1e-9 && Math.abs(F.def - 3) < 1e-9 && F.apCu === 2, "la ficha suma el árbol: +10 % de Vida, +3 de Defensa y Penetración 2"); }
{ const h = M.partida({semilla: 4, ficha: deClase("saurio", {arbol: {p: {}}})}).heroe;
  ok(h.ki && h.pw === 2 && h.pwMax === M.RTR.PODER.base, "el saurio usa Ki: empieza con 2 de " + h.pwMax); }
{ const est = M.partida({semilla: 4, ficha: deClase("saurio", {arbol: {p: {}}})}), h = est.heroe, w0 = h.pw;
  B.evitado(est, null); ok(Math.abs(h.pw - w0 - .1) < 1e-9, "el saurio gana 0,1 de Ki al recibir un golpe"); }
{ const est = M.partida({semilla: 4, ficha: deClase("rata", {arbol: {p: {}}})}), h = est.heroe;
  ok(!(h.pwMax > 0) && !h.ki && !h.rabia, "la rata no tiene recurso"); }
console.log("\n" + (mal ? mal + " fallos." : "todo correcto."));
process.exit(mal ? 1 : 0);
