/* PRUEBAS DEL ARRANQUE Y DE LA MISIÓN 1 (2026-12-27). Diseño: docs/arranque.md. Desde la carpeta Erebo: node tools/prueba-arranque.mjs
   Solo la lógica: lo que se ve (portada, contrato, «¿Quién firma?») lo prueba tools/humo.mjs, en el navegador. */
import {motor} from "./motor-node.mjs";
const M = motor(), {RTRU, RTM, RTC, RTI, RTO, CAMP} = M;
let mal = 0; const ok = (c, t, x) => { if (!c) mal++; console.log((c ? "correcto  " : "FALLO  ") + t + (x != null ? "  (" + x + ")" : "")); };
const M1 = CAMP.mision(1), M2 = CAMP.mision(2), sec = z => z.objetivos.filter(o => o.mision === "secundaria");
let num = 0;
/* una zona de la carta, en marcha, con su héroe */
function zona(mis, tipo, semilla = 97) { const X = RTRU.nueva(semilla, mis), n = X.ruta.nodos.find(n => n.tipo === tipo), z = RTRU.zona(X, n, false); z.id += "-" + ++num; RTM.MAPAS.push(z);
  const est = {t: 0, n: 0, semilla, azar: M.azarDe(semilla), mods: [], opc: {auto: true, combate: "asistido"}, enc0: [], bonos: {}}; RTRU.antes(est, X, n, false); RTM.inicia(est, z.id, RTC.ficha(M.heroe({prof: "Paladín", hp: 18, hpMax: 18}))); return {est, z, X, n}; }
const cumple = est => { for (const o of est.obj.L) if (o.mis === "principal") o.estado = "activo"; const L = est.obj.L.filter(o => o.mis === "principal"); for (const o of L) RTO.cumple(est, o); };

/* 1 · la primera zona de la misión 1 no lleva «Deshaz 80 Borrados» */
{ let con = 0, sin = 0, otras = 0, m2 = 0; for (let s = 1; s <= 30; s++) { const X = RTRU.nueva(s * 31, M1), N = X.ruta.nodos; const e = RTRU.zona(X, N.find(n => n.tipo === "puerta"), false); sec(e).length ? con++ : sin++;
    const c = N.find(n => n.tipo === "combate"); if (c && sec(RTRU.zona(X, c, false)).length) otras++; const X2 = RTRU.nueva(s * 31, M2); if (sec(RTRU.zona(X2, X2.ruta.nodos.find(n => n.tipo === "puerta"), false)).length) m2++; }
  ok(sin === 30 && con === 0, "la entrada de la misión 1 no tiene secundaria", sin + " de 30"); ok(otras === 30, "las demás zonas de la misión 1 la conservan", otras); ok(m2 === 30, "la entrada de la misión 2, también", m2);
  const X = RTRU.nueva(5, M1), n = X.ruta.nodos.find(n => n.tipo === "puerta"); X.veces[n.id] = 1; ok(sec(RTRU.zona(X, n, true)).length === 1, "repetida, la entrada vuelve a tenerla"); }

/* 2 · al cumplir la principal, la salida se abre cerca del héroe (en las zonas de camino; en el final, no) */
{ let lejos = 0, mala = 0, igual = 0; const D = [];
  for (let s = 1; s <= 12; s++) for (const tipo of ["puerta", "combate"]) { const {est} = zona(M1, tipo, s * 53), h = est.heroe, S0 = [est.obj.salida.x, est.obj.salida.y];
    /* el héroe, donde estaría al acabar: en el último objetivo o, si no tiene sitio, lejos del principio */
    const o = est.obj.L.filter(o => o.mis === "principal").pop().d, p = o.x != null ? [o.x, o.y] : o.puntos ? o.puntos[o.puntos.length - 1] : [est.mapa.tam[0] - 600, est.mapa.tam[1] / 2]; h.x = h.px = p[0]; h.y = h.py = p[1];
    cumple(est); const S = est.obj.salida, d = Math.hypot(S.x - h.x, S.y - h.y); D.push(d); if (d > 760) lejos++; if (d < 200 || !RTI.libre(est, S.x, S.y)) mala++; if (S.x === S0[0] && S.y === S0[1]) igual++; if (!S.activa) mala++; }
  ok(lejos === 0, "la salida queda a menos de 760 del héroe", "media " + Math.round(D.reduce((a, b) => a + b, 0) / D.length)); ok(mala === 0, "en un sitio libre, activa y sin caerle encima"); ok(igual < 4, "y no donde estaba", igual + " de 24 sin mover");
  const {est} = zona(M1, "final"), S0 = [est.obj.salida.x, est.obj.salida.y]; est.heroe.x = est.heroe.px = est.mapa.tam[0] - 400; est.obj.principal = false; for (const o of est.obj.L) if (o.mis === "principal") o.estado = "hecho"; RTO.cumple(est, est.obj.L.find(o => o.mis === "principal"));
  ok(est.obj.salida.x === S0[0] && est.obj.salida.y === S0[1] && est.obj.salida.activa, "en el final de la misión, la salida no se mueve"); }
{ const est = M.partida({combate: "asistido"}), S0 = [est.obj.salida.x, est.obj.salida.y]; est.heroe.x = est.heroe.px = est.mapa.tam[0] - 300; cumple(est); ok(est.obj.salida.x === S0[0] && est.obj.salida.y === S0[1], "fuera de la carta (las Ruinas de prueba), tampoco"); }

/* 3 · la misión 1 se abre con el contrato, una sola vez */
ok(M1.cine.inicio === "contrato" && M1.cine.unaVez === true, "la entrada de la misión 1 es el contrato y solo se ve una vez"); ok(M2.cine.inicio === "m2-inicio" && !M2.cine.unaVez, "la de la misión 2 no cambia");
{ const C = CAMP.nuevo(); ok(CAMP.estreno(C, []) === true, "sin héroes y sin nada visto: es un estreno"); ok(CAMP.estreno(C, [{}]) === false, "con un héroe, ya no"); CAMP.vista(C, "contrato"); ok(CAMP.estreno(C, []) === false, "con el contrato visto, tampoco");
  const V = CAMP.nuevo(); CAMP.vista(V, "m1-inicio"); ok(CAMP.estreno(V, []) === false && CAMP.yaVista(V, "contrato"), "quien vio la crónica de antes ya ha visto el contrato"); const S = CAMP.nuevo(); CAMP.supera(S, 1); ok(CAMP.estreno(S, []) === false, "con una misión superada, no es un estreno"); }

console.log(mal ? "\n" + mal + " FALLOS" : "\nTodo correcto"); process.exit(mal ? 1 : 0);
