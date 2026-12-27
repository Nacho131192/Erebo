/* PRUEBAS DEL ARRANQUE Y DE LA MISIÓN 1 (2026-12-27). Diseño: docs/arranque.md. Desde la carpeta Erebo: node tools/prueba-arranque.mjs
   Solo la lógica: lo que se ve (portada, contrato, «¿Quién firma?») lo prueba tools/humo.mjs, en el navegador. */
import {motor} from "./motor-node.mjs";
const M = motor(), {RTRU, RTM, RTC, RTI, RTO, CAMP, RTPT} = M;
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

/* 4 · LA PATRULLA: el minuto jugable del arranque (rt-patrulla.js) */
{ const mp = RTPT.mapa(); RTM.MAPAS.push(mp); const K = RTPT.CIFRAS, DT = 1 / 30;
  const nueva = () => M.partida({mapa: "patrulla", ficha: RTPT.HEROE, combate: "asistido"}), corre = (e, s) => { for (let i = 0; i < Math.round(s * 30); i++) M.paso(e); };
  /* andar hacia un sitio, como lo haría el jugador: en línea recta, y si se atasca, rodeando */
  const anda = (e, x, y, tope = 40) => { const h = e.heroe; let n = 0; while (Math.hypot(h.x - x, h.y - y) > 60 && n++ < tope * 30) { const l = Math.hypot(x - h.x, y - h.y), x0 = h.x, y0 = h.y; let dx = (x - h.x) / l, dy = (y - h.y) / l; if (e.__g > 0) { e.__g--; [dx, dy] = [dx * .3 - dy * e.__s, dy * .3 + dx * e.__s]; } M.paso(e, {x: dx, y: dy}); if (Math.hypot(h.x - x0, h.y - y0) < h.vel * DT * .3 && !(e.__g > 0)) { e.__g = 24; e.__s = e.__s === 1 ? -1 : 1; } } return n < tope * 30; };
  const e = nueva(), h = e.heroe, P = e.patrulla;
  ok(!!P && h.nombre === "Ilmar Roca" && Math.abs(h.kEq - K.vel) < .01 && P.C.length === 2 && P.C[0].id === "cabo" && P.C[1].id === "recluta", "empieza Ilmar Roca, más despacio que un héroe, con el cabo y el recluta");
  ok(!e.borrados.length && !e.obj.L.length && !e.obj.salida && !(mp.oleadas || []).length && !(mp.cofres || []).length, "sin Borrados, sin cofres y sin misión de las de siempre");
  corre(e, 2); ok(e.nuevo === null && P.dice && /Tercer día de patrulla/.test(P.dice.txt) && !e.borrados.length, "a los dos segundos, el rótulo; y sigue sin haber nadie contra quien pelear");
  ok(RTPT.modelo(e).objetivo === "Ve hasta el pozo" && RTPT.flechas(e).length === 1 && RTPT.modelo(e).nombre === "Ilmar Roca" && RTPT.modelo(e).gris === 0, "primer paso: ir al pozo, con su flecha; el nombre, entero, y el pueblo, en color");
  /* el mapa: se puede llegar andando a los dos sitios, y nada estorba en ellos */
  const libre = (x, y) => RTI.libre(e, x, y); ok(RTPT.PASOS.every(o => libre(o.x, o.y)) && libre(...mp.inicio), "el pozo, la puerta y la entrada están despejados");
  const d0 = Math.hypot(h.x - P.C[0].x, h.y - P.C[0].y); const x0 = h.x, ta = e.t; ok(anda(e, RTPT.PASOS[0].x, RTPT.PASOS[0].y), "se llega andando al pozo", e.t.toFixed(1) + " s"); { const v = Math.abs(h.x - x0) / (e.t - ta); ok(v > 110 && v < 190, "y despacio: es una patrulla", Math.round(v) + " por segundo (un héroe, 213)"); }
  ok(P.fase === 1 && P.C[1].ido != null && P.C[0].ido == null, "al llegar, el recluta empieza a borrarse; el cabo, no");
  { const c = P.C[0], dc = Math.hypot(h.x - c.x, h.y - c.y); ok(dc > 60 && dc < 180 && Math.abs(dc - K.fila[0]) < 40, "el cabo ha venido detrás, en fila", Math.round(dc) + " (salió a " + Math.round(d0) + ")"); }
  corre(e, K.borra + .3); ok(P.C[1].a === 0 && RTPT.modelo(e).quedan === 1 && /cubo/.test(RTPT.modelo(e).dice.txt), "en " + K.borra + " s el recluta ya no está, y nadie lo dice");
  ok(RTPT.modelo(e).objetivo === "Llama a la puerta de la casa grande", "segundo paso: la puerta"); const t1 = e.t;
  ok(anda(e, RTPT.PASOS[1].x, RTPT.PASOS[1].y), "se llega andando a la puerta", (e.t - t1).toFixed(1) + " s"); ok(P.fase === 2 && P.C[0].ido != null && P.gris > 0 && P.gris <= K.gris1 + .05, "allí se borra el cabo, y el pueblo ya ha perdido algo de color", P.gris.toFixed(2));
  ok(RTPT.modelo(e).objetivo === "Vuelve con los tuyos" && RTPT.modelo(e).nombre === "Ilmar Roca", "tercer paso: volver; el nombre aún está entero"); ok(!e.aviso || !/patrulla|cubo|Llamas/.test(e.aviso.txt), "lo que se lee no va por los avisos del combate: tiene su placa");
  corre(e, K.olvida * .5); { const m = RTPT.modelo(e), n = [...m.nombre].filter(l => l !== "\u00a0" && l !== " ").length; ok(n > 0 && n < 9 && m.nombre.length === 10 && m.gris > .55 && m.fase === 2, "a mitad del olvido faltan letras (dejan su hueco) y se ha ido más color", JSON.stringify(m.nombre) + " · gris " + m.gris.toFixed(2)); }
  ok(RTPT.modelo(e).quedan === 0, "ya no queda nadie de la patrulla"); corre(e, K.olvida * .5 + .2);
  ok(P.fase === 3 && [...RTPT.nombre(P.olv)].every(l => l === "\u00a0" || l === " ") && P.gris === 1, "al acabar no queda ni una letra ni un color, y empieza el blanco"); ok(!P.fin, "todavía no ha terminado");
  corre(e, K.blanco + .1); ok(P.fin && RTPT.modelo(e).blanco === 1 && !e.fin, "el blanco se cierra y la escena avisa de que ha terminado (el motor no da ni victoria ni derrota)"); ok(e.t > 25 && e.t < 75, "andando sin parar dura medio minuto largo (con lo que se tarda en leer, cerca de uno)", e.t.toFixed(0) + " s");
  /* quien no vuelve al pozo acaba igual; quien no se mueve, no acaba; y «Saltar» */
  const q = nueva(); corre(q, 30); ok(q.patrulla.fase === 0 && !q.patrulla.fin && q.heroe.hp === q.heroe.hpMax, "sin moverse no pasa nada: ni avanza ni le ocurre nada a Ilmar");
  RTPT.salta(q); ok(q.patrulla.fin && RTPT.modelo(q).blanco === 1, "«Saltar» lleva al blanco"); corre(q, 1); ok(q.patrulla.fin, "y ahí se queda");
  /* los avisos salen una vez y en orden */
  const z = nueva(), V = []; let u = null; const oye = () => { const d = z.patrulla.dice; if (d && d !== u) { u = d; V.push(u.txt); } };
  for (const o of RTPT.PASOS.slice(0, 2)) { let n = 0; while (z.patrulla.fase < RTPT.PASOS.indexOf(o) + 1 && n++ < 1500) { const hh = z.heroe, l = Math.hypot(o.x - hh.x, o.y - hh.y); if (n % 60 === 59) { hh.x = hh.px = o.x; hh.y = hh.py = o.y; } M.paso(z, {x: (o.x - hh.x) / l, y: (o.y - hh.y) / l}); oye(); } }
  for (let i = 0; i < 30 * (K.olvida + K.blanco + 1); i++) { M.paso(z); oye(); } ok(V.length === RTPT.DICE.length && V.every((t, i) => t === RTPT.DICE[i][2]), "los cinco textos, una vez cada uno y en su orden", V.length);
  ok(!/Neth|Umbral/i.test(JSON.stringify([RTPT.DICE, RTPT.PASOS, mp.nombre])), "sin nombres vetados en lo que se lee"); }

console.log(mal ? "\n" + mal + " FALLOS" : "\nTodo correcto"); process.exit(mal ? 1 : 0);
