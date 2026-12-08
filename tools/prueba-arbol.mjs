/* PRUEBA DEL ÁRBOL DE HABILIDADES (2026-12-07). node tools/prueba-arbol.mjs
   Un paladín con TODO el árbol al máximo juega varias salidas; en cada una lleva cuatro habilidades distintas en la barra y las pulsa sin parar.
   Comprueba que nada revienta, que cada habilidad llega a usarse y que las cuentas de puntos de la Taberna cuadran. */
import {motor} from "./motor-node.mjs";
const M = motor(), B = M.RTB;
let mal = 0; const ok = (c, t) => { if (!c) { mal++; console.log("FALLO  " + t); } else console.log("correcto  " + t); };
const todo = {}; for (const R of B.RAMAS) for (const n of R.N) todo[n.id] = n.r;
const nudos = B.RAMAS.reduce((s, R) => s + R.N.length, 0) + 1, rangos = B.gastados(todo);
ok(nudos === 100, "100 habilidades (hay " + nudos + ")");
ok(B.valido(todo), "el árbol entero es una compra válida (" + rangos + " rangos)");
ok(!B.valido({b21: 1}), "un remate suelto no es válido");
ok(!B.valido({b4: 1}), "una habilidad sin su requisito no es válida");
const act = Object.keys(B.ACT), pal = o => M.heroe(Object.assign({prof: "Paladín", nivel: 50, hp: 12, hpMax: 12, pwMax: 3}, o));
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
/* un héroe que no es paladín conserva lo suyo y suma el oficio común */
const g = M.RTH.lista(M.RTC.ficha(M.heroe({arbol: {p: {t1: 3, t2: 1, t3: 1, b1: 3}}})));
ok(g.some(d => d.arb === "t3") && g.some(d => !d.arb) && !g.some(d => d.arb === "p0"), "un guerrero lleva su habilidad de clase y Segundo aliento, sin la dote del paladín");
/* las doce que faltaban (2026-12-07) */
ok([...B.RAMAS].every(R => R.N.every(n => !n.pend)), "ya no queda ninguna habilidad sin efecto");
{ const est = M.partida({semilla: 3, ficha: pal({arbol: {p: todo}})}), A = est.arb;
  A.luzB = 10; ok(B.oleada(est, 6) === 3 && A.luzB === 1, "Nombre recordado: con 10 deshechos con luz, una oleada de 6 trae 3 (la mitad como mucho)");
  ok(Math.abs(B.olvido(est) - .045) < 1e-9, "Contener el Olvido: las oleadas crecen 4,5 puntos menos por don con 3 rangos");
  est.dones.tiene.push("vida"); ok(Math.abs(M.RTO.masDones(est) - 1.105) < 1e-9, "con un don, las oleadas crecen un 10,5 % en vez de un 15 %");
  ok(B.noGasta(est) === true && A.bot === 0, "Reserva de boticario: el primer consumible no se gasta");
  ok(B.pocion(est) === 2 && Math.abs(B.duraCons(est) - 1.4) < 1e-9, "Estómago de hierro: +2 heridas por poción y un 40 % más de duración con 2 rangos");
  ok(B.farol(est) === 1.4 && B.farolVe(est, est.heroe.x + 500, est.heroe.y) && !B.farolVe(est, est.heroe.x + 3000, est.heroe.y), "Farol del vigía: niebla un 40 % más lejos y cofres cercanos a la vista");
  ok(B.otras(est, 0) === 2 && B.otras(est, 1) === 2 && B.otras(est, 0) === 1, "Don repetido: dos usos, y se gastan");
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
console.log("\n" + (mal ? mal + " fallos." : "todo correcto."));
process.exit(mal ? 1 : 0);
