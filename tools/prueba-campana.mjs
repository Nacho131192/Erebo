/* PRUEBA DE LA CAMPAÑA POR LA PUERTA (2026-12-12). node tools/prueba-campana.mjs
   Plan: docs/superpowers/plans/2026-12-12-campana-puerta-m1.md. Comprueba el avance de la compañía, la ambientación y los temas forzados del
   generador, la carta de una misión, los ocho objetivos de combate sin repetir y el pueblo sin nombre. */
import os from "node:os";
import {execFile} from "node:child_process";
import {fileURLToPath} from "node:url";
import {motor} from "./motor-node.mjs";
const M = motor(), CAMP = M.CAMP;
/* LO QUE TARDA, REPARTIDO (2026-12-26): las 120 cartas de la misión 1 y las 300 de la misión 2 se comprueban enteras, pero en varios procesos a la vez.
   Cada proceso hijo es este mismo archivo con «--tarea nombre desde hasta» y devuelve su cuenta en una línea. */
const principalDe = z => z.objetivos.filter(o => o.mision === "principal");
const TAREAS = {
  cartas(a, b) { let rep = 0, malZ = 0; const vistos = new Set(), nota = []; for (let s = a; s <= b; s++) { const Xs = M.RTRU.nueva(s * 31, CAMP.MISIONES[0]), ids = [];
    for (const n of Xs.ruta.nodos.filter(n => n.tipo === "combate" || n.tipo === "puerta")) { const z = M.RTRU.zona(Xs, n, false); ids.push(z.objCamp); vistos.add(z.objCamp); const c = M.RTG.comprueba(z);
      if (!c.ok || !principalDe(z).length) { malZ++; if (nota.length < 3) nota.push(z.objCamp + ": " + c.fallos.join(", ")); } }
    if (new Set(ids).size !== ids.length) rep++; } return {n: b - a + 1, rep, malZ, vistos: [...vistos], nota}; },
  bosque(a, b) { let malT = 0; const vistos = new Set(), M2 = CAMP.mision(2); for (let s = a; s <= b; s++) { const Xs = M.RTRU.nueva(s, M2); for (const n of Xs.ruta.nodos.filter(n => n.obj)) { const z = M.RTRU.zona(Xs, n, false); vistos.add(z.objCamp);
    const t = z.objetivos.find(o => o.id === "templo"); if (t && !/tótem/.test(t.texto)) malT++; if (!M.RTG.comprueba(z).ok) malT++; } } return {n: b - a + 1, malT, vistos: [...vistos]}; }};
if (process.argv[2] === "--tarea") { console.log(JSON.stringify(TAREAS[process.argv[3]](+process.argv[4], +process.argv[5]))); process.exit(0); }
const HIJOS = Math.max(2, Math.min(8, os.availableParallelism ? os.availableParallelism() : 4));
const reparte = (tarea, total) => Promise.all(Array.from({length: HIJOS}, (_, i) => new Promise((si, no) => { const a = Math.floor(total * i / HIJOS) + 1, b = Math.floor(total * (i + 1) / HIJOS);
  execFile(process.execPath, [fileURLToPath(import.meta.url), "--tarea", tarea, a, b].map(String), {maxBuffer: 1e7}, (e, out) => e ? no(e) : si(JSON.parse(out))); })))
  .then(L => ({n: L.reduce((x, r) => x + r.n, 0), rep: L.reduce((x, r) => x + (r.rep || 0), 0), mal: L.reduce((x, r) => x + (r.malZ || 0) + (r.malT || 0), 0), vistos: new Set(L.flatMap(r => r.vistos)), nota: L.flatMap(r => r.nota || [])}));
let mal = 0; const ok = (c, t) => { if (!c) { mal++; console.log("FALLO  " + t); } else console.log("correcto  " + t); };

/* 1 · el avance de la compañía */
const C0 = CAMP.lee(undefined);
ok(C0.mision === 1 && !C0.superadas.length && !CAMP.yaVista(C0, "m1-inicio"), "sin datos: misión 1 y la intro sin ver");
ok(JSON.stringify(CAMP.lee({mision: "x", superadas: 5})) === JSON.stringify(CAMP.nuevo()), "datos rotos: vuelve al principio");
const C1 = CAMP.nuevo(); ok(CAMP.supera(C1, 1) === true && C1.mision === 2 && C1.superadas.includes(1), "superar la 1 abre la 2");
ok(CAMP.supera(C1, 1) === false && C1.mision === 2, "repetir la 1 no cambia la misión actual");
ok(JSON.stringify(CAMP.disponibles(C1)) === "[1,2]", "superada la 1, la Puerta ofrece la 1 y la 2");
const C9 = {mision: 9, superadas: [1, 2], vistas: {}}; ok(JSON.stringify(CAMP.disponibles(CAMP.lee(C9))) === "[1,2]", "una misión que aún no existe no se ofrece (sin avisos)");
const L = {mision: 1, superadas: [], vistas: {"m1-inicio": 1}}, N = {mision: 2, superadas: [1], vistas: {"m1-fin": 1}};
const Mz = CAMP.mezcla(L, N);
ok(Mz.mision === 2 && Mz.superadas.includes(1) && CAMP.yaVista(Mz, "m1-inicio") && CAMP.yaVista(Mz, "m1-fin"), "navegador y nube: manda el avance mayor y se unen las vistas");
ok(CAMP.mezcla(N, L).mision === 2 && CAMP.mezcla(undefined, N).mision === 2, "da igual cuál venga primero, y una vacía no borra la otra");
const V = M.VIG.lee({ceniza: 3, campana: {mision: 2, superadas: [1], vistas: {}}});
ok(V.campana && V.campana.mision === 2, "la vigilia conserva la campaña al leerse");
ok(M.VIG.lee({ceniza: 3}).campana == null && CAMP.lee(M.VIG.lee({ceniza: 3}).campana).mision === 1, "vigilia vieja sin campaña: empieza en la misión 1");
const G = CAMP.get(); CAMP.vista(G, "m1-inicio"); CAMP.guarda(G);
ok(CAMP.yaVista(CAMP.get(), "m1-inicio"), "lo guardado se vuelve a leer");
/* LAS CINEMÁTICAS DE LA MISIÓN 3 y si Orwen salió del bosque (2026-12-28, docs/mision-3.md) */
{ const M1 = CAMP.mision(1), M2 = CAMP.mision(2), M3 = CAMP.borrador(3);
  ok(CAMP.cineInicio(M1, true) === "contrato" && CAMP.cineInicio(M1, false) === "contrato" && CAMP.cineFin(M1, true) === "m1-fin" && CAMP.cineFin(M1, false) === "m1-fin", "misión 1: una entrada y una salida, sin variantes");
  ok(CAMP.cineInicio(M2, false) === "m2-inicio" && CAMP.cineFin(M2, true) === "m2-fin" && CAMP.cineFin(M2, false) === "m2-fin-sin", "misión 2: la salida cambia si se perdió el corazón");
  ok(CAMP.cineInicio(M3, true) === "m3-inicio" && CAMP.cineInicio(M3, false) === "m3-inicio-sin" && CAMP.cineFin(M3, true) === "m3-fin" && CAMP.cineFin(M3, false) === "m3-fin-sin", "misión 3: la entrada cambia si Orwen no va, y la salida si se perdió algún vecino");
  ok(CAMP.cineInicio(null, true) === "" && CAMP.cineFin({cine: {}}, true) === "", "sin cinemática, nada");
  const C = CAMP.nuevo(); ok(CAMP.conOrwen(C) && C.orwen === undefined, "sin saberlo, Orwen se da por salvada (quien superó la misión 2 antes de que se apuntara)");
  CAMP.apuntaOrwen(C, false); ok(C.orwen === 0 && !CAMP.conOrwen(C), "si no salió contigo del bosque, a la aldea llegas sin ella");
  CAMP.apuntaOrwen(C, true); CAMP.apuntaOrwen(C, false); ok(C.orwen === 1 && CAMP.conOrwen(C), "sacarla una vez vale para siempre: repetir la misión y perderla no lo deshace");
  ok(CAMP.lee({mision: 3, superadas: [1, 2], vistas: {}, orwen: 0}).orwen === 0 && CAMP.lee({mision: 3, superadas: [1, 2], orwen: "x"}).orwen === undefined, "se guarda con la campaña, y lo que no vale no se lee");
  ok(CAMP.mezcla({mision: 3, superadas: [1, 2], orwen: 0}, {mision: 3, superadas: [1, 2], orwen: 1}).orwen === 1 && CAMP.mezcla({mision: 2, superadas: [1]}, {mision: 3, superadas: [1, 2], orwen: 0}).orwen === 0 && CAMP.mezcla({mision: 1, superadas: []}, {mision: 1, superadas: []}).orwen === undefined, "navegador y cuenta: basta con haberla sacado en uno");
  /* los guiones y sus láminas existen (intro.js no se carga aquí: se lee como texto) */
  const fs = await import("node:fs"), raiz = fileURLToPath(new URL("../src/", import.meta.url)), txt = fs.readFileSync(raiz + "template/intro.js", "utf8");
  const ids = [...new Set([M1, M2, M3].flatMap(m => Object.entries(m.cine).filter(([k]) => k !== "unaVez").map(([, v]) => v)))];
  ok(ids.length === 9 && ids.every(id => txt.includes(`"${id}":{escenas:`)), "cada cinemática que pide una misión tiene su guion");
  const lam = [...txt.matchAll(/\[\["([a-z0-9-]+)",(?:"[a-z0-9-]+"|\d)\],"/g)].map(m => m[1]), faltan = [...new Set(lam)].filter(n => !fs.existsSync(raiz + "img/intro/" + n + ".jpg"));
  ok(lam.filter(n => n.startsWith("m3-")).length === 14 && new Set(lam.filter(n => n.startsWith("m3-"))).size === 9 && !faltan.length, "las nueve láminas de la misión 3 están pintadas, y no falta ninguna de las demás" + (faltan.length ? " (faltan: " + faltan.join(", ") + ")" : ""));
  const g3 = id => { const i = txt.indexOf(`"${id}":{escenas:[`); return txt.slice(i, txt.indexOf("boton:", i)); };
  ok(/Orwen se para/.test(g3("m3-inicio")) && !/Orwen/.test(g3("m3-inicio-sin")) && /carreta/.test(g3("m3-inicio-sin")) && /un nombre en voz alta/.test(g3("m3-fin")) && /cuentan las sillas/.test(g3("m3-fin-sin")), "cada variante cuenta lo suyo: con Orwen o con la carreta; los nombres o las sillas");
  ok(!/Neth/.test(txt), "el nombre vetado no aparece en ninguna cinemática"); }

/* 2 · ambientación y temas forzados en el generador */
const ZT = M.RTR.RUTA.zona;
const a = M.RTG.genera(48213), b = M.RTG.genera(48213, {});
ok(JSON.stringify(a) === JSON.stringify(b), "sin opciones, el mismo mapa que antes");
const v = M.RTG.genera(77, Object.assign({ambiente: "verde"}, ZT));
ok(v.suelo.ambiente === "Campo verde" && M.RTG.comprueba(v).ok, "ambientación verde forzada y zona válida");
const p = M.RTG.genera(77, Object.assign({ambiente: "sombria", temas: ["pueblo"]}, ZT));
ok(M.RTG.comprueba(p).ok && p.barrios.every(q => q.tema === "pueblo") && p.bloques.some(q => q[0] === "era") && p.bloques.some(q => q[0] === "plazuela") && !p.bloques.some(q => q[0] === "templo" || q[0] === "camposanto"), "zona solo de pueblo, válida, con la era y la plazuela y sin templo ni camposanto");
let malos = 0; for (let s = 1; s <= 60; s++) if (!M.RTG.comprueba(M.RTG.genera(s * 131, Object.assign({ambiente: "sombria", temas: ["pueblo"]}, ZT))).ok) malos++;
ok(malos === 0, "60 pueblos sin fallos");
for (const am of ["verde", "verde-otono", "otono-apagado"]) { let f = 0; for (let s = 1; s <= 30; s++) if (!M.RTG.comprueba(M.RTG.genera(s * 17, Object.assign({ambiente: am}, ZT))).ok) f++; ok(f === 0, "30 zonas «" + am + "» sin fallos"); }

/* 2b · las piezas que eligió Nacho: el pueblo con sus casas, lo verde en las zonas verdes y cada pieza con su archivo */
{ const fs = await import("node:fs"), PZ = n => fs.existsSync(new URL("../src/img/rt/piezas/" + n + ".png", import.meta.url));
  const nombres = new Set(), casas = new Set(); let verdes = 0, otono = 0;
  for (let s = 1; s <= 20; s++) { const m = M.RTG.genera(s * 41, Object.assign({ambiente: "sombria", temas: ["pueblo"]}, ZT));
    for (const w of m.muros) if (w[4]) { nombres.add(w[4]); casas.add(w[4]); } for (const o of m.obstaculos) if (o.pieza) nombres.add(o.pieza); }
  for (let s = 1; s <= 20; s++) { const m = M.RTG.genera(s * 43, Object.assign({ambiente: "verde"}, ZT));
    for (const o of m.obstaculos) if (o.pieza) { nombres.add(o.pieza); if (/frondoso|roble-verde|seto|flores|musgo-verde/.test(o.pieza)) verdes++; if (o.pieza === "arbol-otono") otono++; } }
  ok([...casas].every(c => /^casa-(adobe|paja|dos-plantas)-\d|^casa-abierta$/.test(c)) && casas.size >= 8, "el pueblo levanta sus casas nuevas (" + casas.size + " distintas)");
  ok(verdes > 50 && otono === 0, "en «Campo verde» los árboles, matorrales y rocas son los verdes (" + verdes + ")");
  const faltan = [...nombres].filter(n => !PZ(n));
  ok(!faltan.length, "todas las piezas que pide el generador tienen su archivo" + (faltan.length ? ": faltan " + faltan.join(", ") : ""));
  const pr = M.RTG.genera(5, Object.assign({ambiente: "verde"}, ZT)); ok(pr.suelo.tipos.includes("prado") && pr.suelo.c.some(v => pr.suelo.tipos[v] === "prado" || pr.suelo.tipos[v] === "prado-flores" || pr.suelo.tipos[v] === "trebol"), "«Campo verde» pisa los prados nuevos");
  for (const n of ["muneca", "zapato", "carta-perdida", "farol", "hoguera-aviso", "hoguera-viva", "carro-supervivientes", "diario", "atalaya"]) if (!PZ(n)) ok(false, "falta la pieza del objetivo " + n);
  ok(fs.existsSync(new URL("../src/img/intro/m1-fin-1.jpg", import.meta.url)) && fs.existsSync(new URL("../src/img/intro/m1-fin-2.jpg", import.meta.url)), "las dos láminas del final están en src/img/intro"); }

/* 3 · la carta de una misión */
const U = M.RTRU, mis = CAMP.MISIONES[0];
let malas = 0; for (let s = 1; s <= 200; s++) { const R = U.genera(s * 7919, mis), f = R.nodos.filter(n => n.tipo === "final");
  if (!U.comprueba(R).ok || f.length !== 1 || f[0].final !== "pueblo") malas++; }
ok(malas === 0, "200 cartas de la misión 1: válidas y con un solo final, el pueblo");
ok(JSON.stringify(U.genera(5, mis)) === JSON.stringify(U.genera(5, mis)), "misma semilla, misma carta");
ok(U.genera(5).nodos.filter(n => n.tipo === "final").length === 3, "sin misión, siguen los tres finales");
const X = U.nueva(5, mis); ok(X.mis === 1 && X.amenaza === 0, "la expedición sabe su misión y su amenaza inicial");
const z0 = U.zona(X, U.nodo(X.ruta, "c0n0"), false);
ok(z0.suelo.ambiente === "Campo verde", "la entrada es verde");
const col = c => U.zona(X, X.ruta.nodos.find(n => n.col === c && M.RTRU.TIPOS[n.tipo].juega) || X.ruta.nodos.find(n => n.col === c), false).suelo.ambiente;
ok(col(3) === "Otoño" && ["Verde y ocre", "Campo verde"].includes(col(2)), "las columnas se apagan: col. 2 «" + col(2) + "», col. 3 «" + col(3) + "»");
const fin = X.ruta.nodos.find(n => n.tipo === "final"), zf = U.zona(X, fin, false);
ok(zf.suelo.ambiente === "Ciénaga sombría" && zf.barrios.every(b => b.tema === "pueblo"), "el final es gris y es un pueblo");
ok(U.ficha(X, fin).obj === mis.final.obj, "la ficha del final dice el objetivo de la misión");

/* 4 · ocho objetivos de combate sin repetir */
const prin = z => z.objetivos.filter(o => o.mision === "principal");
const RC1 = await reparte("cartas", 120), {rep, vistos} = RC1, malZ = RC1.mal; RC1.nota.slice(0, 3).forEach(t => console.log("   " + t));
ok(RC1.n === 120 && rep === 0, "120 cartas: ningún objetivo de combate se repite");
ok(vistos.size === 8, "salen los ocho objetivos: " + [...vistos].join(", "));
ok(malZ === 0, "todas esas zonas son válidas y tienen principal");

/* el motor: arrancar una zona con un objetivo concreto */
function arranca(Xa, n, rep) {
  const m = U.zona(Xa, n, rep); for (let i = M.RTM.MAPAS.length - 1; i >= 0; i--) if (/^ruta-/.test(M.RTM.MAPAS[i].id)) M.RTM.MAPAS.splice(i, 1); M.RTM.MAPAS.push(m);
  const est = {t: 0, n: 0, semilla: n.sem, azar: M.azarDe(n.sem), mods: [], opc: {auto: true}, bonos: {}, enc0: []};
  U.antes(est, Xa, n, rep); M.RTM.inicia(est, m.id, M.RTC.ficha(M.heroe({hp: 900, hpMax: 900}))); U.despues(est, Xa); return est; }
function zonaCon(id) { for (let s = 1; s < 400; s++) { const Xs = U.nueva(s, mis), n = Xs.ruta.nodos.find(q => q.obj === id); if (n) return {Xs, n}; } }
const avanza = (est, seg, ent) => { for (let i = 0; i < seg * M.PASOS && !est.fin; i++) M.paso(est, ent || {}); };
const ob = (est, id) => est.obj.L.find(o => o.id === id);
const quitaBorrados = est => { for (const b of est.borrados) if (!b.jefe) b.muerto = 1; est.ia.ol.forEach(x => x.prox = 1e9); };

{ /* carro: con un Borrado encima no avanza ni baja; despejado, sigue */
  const {Xs, n} = zonaCon("carro"), est = arranca(Xs, n, false), o = ob(est, "carro"), d = o.d;
  quitaBorrados(est); est.heroe.x = d.x; est.heroe.y = d.y; avanza(est, 5); const p5 = o.prog;
  const b = est.borrados.find(q => !q.jefe) || M.RTI.crea(est, "errante", d.x + 40, d.y); b.muerto = 0; b.nace = 0; b.huye = 0; b.x = d.x + 40; b.y = d.y; b.vel = 0;
  for (let i = 0; i < 4 * M.PASOS; i++) { b.x = d.x + 40; b.y = d.y; b.hp = b.hpMax; est.heroe.hp = est.heroe.hpMax; est.heroe.x = d.x; est.heroe.y = d.y; M.paso(est, {}); }
  ok(p5 > 4 && Math.abs(o.prog - p5) < 1e-6 && o.parado, "carro con un Borrado encima: el tiempo se para y no baja (" + p5.toFixed(1) + " s)");
  /* despejado (las oleadas del carro se quitan en cuanto salen, para medir solo el reloj) */
  for (let i = 0; i < 3 * M.PASOS; i++) { quitaBorrados(est); est.heroe.x = d.x; est.heroe.y = d.y; est.heroe.hp = est.heroe.hpMax; M.paso(est, {}); } ok(o.prog > p5 + 2.5 && !o.parado, "carro despejado: el tiempo sigue desde donde estaba (" + o.prog.toFixed(1) + " s)"); }
{ /* hogueras: cada una encendida llama a una oleada allí */
  const {Xs, n} = zonaCon("hogueras"), est = arranca(Xs, n, false), o = ob(est, "hogueras"), p = o.d.puntos[0];
  quitaBorrados(est); const n0 = est.borrados.filter(b => !b.muerto).length; est.heroe.x = p[0]; est.heroe.y = p[1]; M.paso(est, {});
  const cerca = est.borrados.filter(b => !b.muerto && Math.hypot(b.x - p[0], b.y - p[1]) < 400).length;
  ok(o.cog[0] === 1 && cerca >= 3 && est.borrados.filter(b => !b.muerto).length > n0, "hoguera encendida: llama a " + cerca + " Borrados a su lado"); }
{ /* vigías: se alejan si el héroe se acerca */
  const {Xs, n} = zonaCon("vigias"), est = arranca(Xs, n, false), o = ob(est, "vigias"), V = est.borrados.filter(b => b.enc === "vigias");
  ok(V.length === 3 && V.every(b => b.huye === 520 && b.tipo === "acechador"), "tres vigías Acechadores que huyen");
  const v = V[0]; v.nace = 0; est.heroe.x = v.x - 300; est.heroe.y = v.y; const d0 = Math.hypot(v.x - est.heroe.x, v.y - est.heroe.y);
  for (let i = 0; i < 20; i++) { est.heroe.x = v.x - 300; est.heroe.y = v.y; M.paso(est, {}); }
  ok(v.x - est.heroe.x > 300 - 1 || Math.hypot(v.x - est.heroe.x, v.y - est.heroe.y) > d0, "un vigía con el héroe cerca se aleja"); }
{ /* rastro: cuatro objetos, cada uno con su pieza */
  const {Xs, n} = zonaCon("rastro"), z = U.zona(Xs, n, false), o = z.objetivos.find(q => q.id === "rastro");
  ok(o.puntos.length === 4 && o.piezas.join() === "muneca,zapato,carta-perdida,farol", "el rastro: muñeca, zapato, carta y farol"); }

/* 5 · el pueblo sin nombre */
{ const Xp = U.nueva(9, mis), finp = Xp.ruta.nodos.find(n => n.tipo === "final"), z = U.zona(Xp, finp, false);
  ok(prin(z).map(o => o.id).join() === "diario,jefe" && !!z.jefe, "el pueblo: el diario y luego el Heraldo");
  const est = arranca(Xp, finp, false), d = ob(est, "diario");
  ok(est.jefe && est.jefe.estado === "oculto", "antes del diario, el Heraldo no está");
  quitaBorrados(est); est.heroe.x = d.d.puntos[0][0]; est.heroe.y = d.d.puntos[0][1]; avanza(est, 2);
  ok(d.estado === "hecho" && ["llamada", "lucha"].includes(est.jefe.estado), "al coger el diario, el Heraldo aparece solo (" + est.jefe.estado + ")");
  ok(!est.obj.principal && !est.obj.salida.activa, "con el Heraldo todavía ahí no hay salida (caer aquí no hace avanzar)");
  est.jefe.e.hp = 0; avanza(est, .5);
  ok(est.jefe.estado === "ido" && est.obj.principal && est.obj.salida.activa, "cuando se desvanece, se cumple la principal y se abre la salida"); }

/* ===================== MISIÓN 2 (plan docs/superpowers/plans/2026-12-12-campana-puerta-m2.md) ===================== */
const M2 = CAMP.mision(2);
/* 6 · la misión 2 y el bosque */
ok(M2 && M2.amenaza0 === 1 && M2.aliado === "orwen", "la misión 2 existe, empieza un grado más dura y lleva a Orwen");
let malB = 0, casasB = 0; for (let s = 1; s <= 60; s++) { const m = M.RTG.genera(s * 37, Object.assign({ambiente: "verde", temas: ["bosque"]}, ZT));
  if (!M.RTG.comprueba(m).ok || !m.barrios.every(b => b.tema === "bosque")) malB++; casasB += m.muros.filter(w => w[4]).length; }
ok(malB === 0 && casasB === 0, "60 bosques válidos y sin casas");
const X2 = U.nueva(11, M2), nO = U.nodo(X2.ruta, "c0n0");
ok(X2.amenaza === 1 && X2.ruta.nodos.filter(n => n.tipo === "final").map(n => n.final).join() === "bosque", "la carta de la misión 2: amenaza 1 y un solo final, el bosque");
const z2 = U.zona(X2, nO, false);
ok(z2.barrios.every(b => b.tema === "bosque") && z2.suelo.ambiente === "Campo verde", "la entrada de la misión 2 es bosque y verde");
{ const RC2 = await reparte("bosque", 300), v2 = RC2.vistos, malT = RC2.mal; ok(RC2.n === 300, "300 cartas de la misión 2 comprobadas");
  ok(v2.size === 8 && malT === 0, "en el bosque salen los ocho objetivos, válidos, y el templo es el tótem del Culto"); }

/* ayudas de la misión 2: arrancar un mapa dado y avanzar con el héroe quieto (llena: con la vida llena en cada paso) */
function arrancaMapa(m, Xa, n) { Xa = Xa || X2; n = n || nO; for (let i = M.RTM.MAPAS.length - 1; i >= 0; i--) if (/^ruta-/.test(M.RTM.MAPAS[i].id)) M.RTM.MAPAS.splice(i, 1); M.RTM.MAPAS.push(m);
  const est = {t: 0, n: 0, semilla: 5, azar: M.azarDe(5), mods: [], opc: {auto: false}, bonos: {}, enc0: []};
  U.antes(est, Xa, n, false); M.RTM.inicia(est, m.id, M.RTC.ficha(M.heroe({hp: 900, hpMax: 900}))); U.despues(est, Xa); return est; }
function avanzaQuieto(est, seg, llena = true) { const h = est.heroe, x = h.x, y = h.y; for (let i = 0; i < Math.round(seg * M.PASOS) && !est.fin; i++) { h.x = x; h.y = y; if (llena) h.hp = h.hpMax; M.paso(est, {}); } }

/* 7 · el Olvido negro */
{ const zo = U.zona(X2, nO, false); zo.olvido = {}; const eo = arrancaMapa(zo); quitaBorrados(eo);
  const K = M.RTR.OLVIDO, s = zo.salida;
  ok(Math.abs(eo.olvido.x - zo.tam[0]) < 1 && eo.olvido.xFin === s.x + s.r + K.margen, "el Olvido entra por el borde contrario a la salida y se para delante de ella");
  avanzaQuieto(eo, K.seg / 2); ok(Math.abs(eo.olvido.x - (eo.olvido.x0 + eo.olvido.xFin) / 2) < 30, "a mitad de tiempo, a mitad de camino");
  avanzaQuieto(eo, K.seg); ok(eo.olvido.x === eo.olvido.xFin && !M.RTOL.traga(eo, s.x, s.y) && !M.RTOL.traga(eo, s.x + s.r, s.y), "nunca se come la salida");
  const eh = arrancaMapa(zo); quitaBorrados(eh); eh.t = 60; eh.heroe.x = zo.tam[0] - 60; eh.heroe.y = zo.tam[1] / 2; const hp0 = eh.heroe.hp; avanzaQuieto(eh, 2, false);
  ok(Math.abs((hp0 - eh.heroe.hp) - eh.heroe.hpMax * K.dano * 2) < eh.heroe.hpMax * .01, "dentro del negro se pierde un 4 % de la vida por segundo (" + Math.round(hp0 - eh.heroe.hp) + " de " + eh.heroe.hpMax + " en 2 s)");
  const eb = arrancaMapa(zo); quitaBorrados(eb); eb.t = 60; const b0 = M.RTI.crea(eb, "errante", zo.tam[0] - 40, 900); b0.nace = 0; avanzaQuieto(eb, .2);
  ok(b0.muerto && b0.ido && eb.bajas === 0, "un Borrado tragado desaparece sin contar como baja");
  ok(!arranca(X, U.nodo(X.ruta, "c0n0"), false).olvido, "sin olvido en el mapa, no hay frente");
  const ea = arrancaMapa(zo); quitaBorrados(ea); ea.t = 300; M.paso(ea, {}); ea.heroe.x = ea.olvido.x - 200; ea.heroe.y = zo.tam[1] / 2;
  M.RTI.suelta(ea, {mezcla: {errante: 1}}, 40, "alrededor"); ok(ea.borrados.filter(b => !b.muerto).every(b => !M.RTOL.dentro(ea, b.x, b.y)), "las oleadas no aparecen dentro del negro"); }

/* 8 · Orwen Savia, la guía */
{ const eO = arranca(X2, nO, false), O = eO.aliado, hh = eO.heroe; quitaBorrados(eO); eO.opc.auto = false;
  ok(O && O.id === "orwen" && Math.abs(O.hpMax - hh.hpMax * .7) < 1, "en la misión 2 sale Orwen, con el 70 % de la vida del héroe");
  ok(!arranca(X, U.nodo(X.ruta, "c0n0"), false).aliado, "en la misión 1 no hay aliado");
  for (let i = 0; i < 3 * M.PASOS; i++) { hh.hp = hh.hpMax; M.paso(eO, {x: 1, y: 0}); }
  ok(Math.hypot(O.x - hh.x, O.y - hh.y) < 260 && O.mov > .5, "corre detrás del héroe a su misma velocidad (a " + Math.round(Math.hypot(O.x - hh.x, O.y - hh.y)) + ")");
  quitaBorrados(eO); const bz = M.RTI.crea(eO, "errante", O.x + 150, O.y); bz.nace = 0; bz.vel = 0; const hp1 = bz.hp; eO.ultBlanco = bz;
  for (let i = 0; i < 2 * M.PASOS; i++) { eO.tAtq = eO.t; hh.hp = hh.hpMax; M.paso(eO, {}); }
  ok(bz.hp < hp1 || bz.muerto, "ataca al mismo Borrado que el héroe (" + Math.round(hp1) + " → " + Math.round(Math.max(0, bz.hp)) + ")");
  quitaBorrados(eO); O.hp = 0; M.paso(eO, {}); ok(O.rodillas && O.bocadillo && /alcanzo/.test(O.bocadillo.txt), "a cero de vida queda de rodillas, y lo dice");
  const cerca = () => { hh.x = O.x + 40; hh.y = O.y; hh.vx = hh.vy = 0; hh.hp = hh.hpMax; };
  for (let i = 0; i < 2.8 * M.PASOS; i++) { cerca(); M.paso(eO, {}); } ok(O.rodillas, "con 2,8 s al lado todavía no se levanta");
  for (let i = 0; i < .4 * M.PASOS; i++) { cerca(); M.paso(eO, {}); } ok(!O.rodillas && Math.abs(O.hp - O.hpMax / 2) < 1, "con 3 s al lado se levanta, con la mitad de la vida");
  O.hp = 0; M.paso(eO, {}); U.guarda(eO, X2); const e2 = arranca(X2, nO, true);
  ok(Math.abs(e2.aliado.hp - Math.round(e2.aliado.hpMax / 2)) < 1 && !e2.aliado.rodillas, "si acaba la zona de rodillas, empieza la siguiente con la mitad de la vida");
  const eR = arranca(X2, nO, false); quitaBorrados(eR); const a = eR.aliado, bR = M.RTI.crea(eR, "errante", a.x + a.r + 18, a.y); bR.nace = 0; bR.vel = 0; bR.cd = 0;
  eR.heroe.x = a.x - 600; const hA = a.hp; for (let i = 0; i < 2 * M.PASOS; i++) { eR.heroe.x = a.x - 600; eR.heroe.hp = eR.heroe.hpMax; bR.x = a.x + a.r + 18; bR.y = a.y; M.paso(eR, {}); }
  ok(a.hp < hA, "un Borrado que la toca a ella le pega a ella"); X2.aliado = null; }

/* 9 · Orwen habla */
{ const eD = arranca(X2, nO, false); quitaBorrados(eD); M.RTAL.dice(eD, "portador"); const b1 = eD.aliado.bocadillo;
  ok(b1 && b1.txt === "¡Eso no es suyo, es del bosque!", "Orwen avisa del portador con su frase");
  M.RTAL.dice(eD, "portador"); ok(eD.aliado.bocadillo === b1, "cada aviso, una vez por zona");
  eD.aliado.bocadillo = null; eD.olvido = {x: 1e9, xFin: 0, x0: 1e9, visto: true, sem: 1}; eD.aliado.dichas = {}; M.paso(eD, {}); eD.olvido = null;
  ok(eD.aliado.bocadillo && /atrás/.test(eD.aliado.bocadillo.txt), "al ver el negro lo dice");
  ok(M.RTAL.FRASES.presenta.length === 3 && /Muro|broche/.test(M.RTAL.FRASES.presenta.join(" ")), "la presentación habla del broche sin decir qué es"); }

/* 10 · el portador del corazón */
{ const zona = () => { const z = U.zona(X2, nO, false); z.olvido = {}; z.portador = {x: z.tam[0] * .55, y: z.tam[1] / 2}; return z; };
  const quitaEscolta = e => { for (const b of e.borrados) if (!b.portador) { b.muerto = 1; b.ido = 1; } e.ia.ol.forEach(x => x.prox = 1e9); };
  const eP = arrancaMapa(zona()), P = eP.borrados.find(b => b.portador); M.paso(eP, {});
  ok(P && eP.borrados.filter(b => !b.portador && !b.muerto && Math.hypot(b.x - P.x, b.y - P.y) < 400).length >= 4 && eP.corazon.estado === "portador" && /corazón/.test(eP.aviso.txt), "el portador sale con su escolta de cuatro, el corazón y el aviso");
  quitaEscolta(eP); eP.heroe.x = 600; eP.heroe.y = eP.mapa.tam[1] / 2; const x0 = P.x; avanzaQuieto(eP, 3); ok(P.x > x0 + 50, "camina hacia el negro, en sentido contrario al héroe (" + Math.round(P.x - x0) + ")");
  quitaEscolta(eP); eP.heroe.x = P.x - 30; eP.heroe.y = P.y; P.tRaiz = 99; const hpH = eP.heroe.hp; for (let i = 0; i < 2 * M.PASOS; i++) { eP.heroe.x = P.x - 30; eP.heroe.y = P.y; M.paso(eP, {}); }
  ok(eP.heroe.hp === hpH, "el portador no ataca");
  quitaEscolta(eP); M.paso(eP, {}); const n0 = eP.borrados.filter(b => !b.muerto).length; P.hp = P.hpMax * .6; M.paso(eP, {});
  ok(eP.borrados.filter(b => !b.muerto).length === n0 + 3, "al perder un tercio llama a tres Errantes");
  quitaEscolta(eP); eP.heroe.x = P.x - 100; eP.heroe.y = P.y; eP.heroe.enraizado = 0; P.tRaiz = .01; M.paso(eP, {}); ok(eP.heroe.enraizado > 1.3, "las raíces enraízan al héroe que está cerca");
  P.hp = 0; P.muerto = 1; M.paso(eP, {}); ok(eP.corazon.estado === "suelo", "si cae, suelta el corazón");
  eP.heroe.x = eP.corazon.x; eP.heroe.y = eP.corazon.y; M.paso(eP, {}); ok(eP.corazon.estado === "heroe", "el corazón se coge pasando por encima");
  const eQ = arrancaMapa(zona()), Q = eQ.borrados.find(b => b.portador); quitaEscolta(eQ); eQ.olvido.x0 = eQ.olvido.x = Q.x - 300; M.paso(eQ, {});
  ok(eQ.corazon.estado === "perdido", "si el portador entra en el negro, el corazón se pierde");
  ok(!arranca(X2, nO, false).corazon, "sin portador en el mapa, no hay corazón"); }

/* 11 · los enemigos del bosque */
{ ok(!M.RTR.BORRADOS.deformado, "el animal deformado ya no existe (quitado el 2026-12-12)");
  for (const t of ["cartografo", "bestia-raiz"]) ok(!!M.RTR.BORRADOS[t], "existe el enemigo «" + t + "»");
  const mezclas = z => z.oleadas.concat(z.guardias).map(o => o.mezcla).concat(z.objetivos.map(o => (o.oleada || o.oleadaAlCoger || {}).mezcla)).filter(Boolean);
  const tipos2 = new Set(); for (let s = 1; s <= 30; s++) { const Xs = U.nueva(s, M2); for (const n of Xs.ruta.nodos.filter(n => n.obj)) for (const mz of mezclas(U.zona(Xs, n, false))) for (const k in mz) tipos2.add(k); }
  ok(["cartografo", "bestia-raiz"].every(t => tipos2.has(t)) && !tipos2.has("deformado"), "en las zonas de la misión 2 salen los dos enemigos nuevos (y no el animal)");
  const tipos1 = new Set(); for (const n of X.ruta.nodos.filter(n => n.obj)) for (const mz of mezclas(U.zona(X, n, false))) for (const k in mz) tipos1.add(k);
  ok(!tipos1.has("cartografo") && !tipos1.has("bestia-raiz"), "en la misión 1, no");
  const eJ = arranca(X2, nO, false);
  quitaBorrados(eJ); eJ.opc.auto = false; const bR = M.RTI.crea(eJ, "bestia-raiz", eJ.heroe.x + 40, eJ.heroe.y); bR.nace = 0; bR.cd = 0; eJ.heroe.inv = 0; eJ.heroe.enraizado = 0;
  for (let i = 0; i < 30 && !(eJ.heroe.enraizado > 0); i++) M.paso(eJ, {});
  ok(eJ.heroe.enraizado > 0, "la bestia de raíz pega y enraíza");
  quitaBorrados(eJ); let oro = 0; for (let i = 0; i < 40; i++) { const c = M.RTI.crea(eJ, "cartografo", eJ.heroe.x + 500, eJ.heroe.y); c.nace = 0; const o0 = eJ.botin.oro; M.RTC.hiere(eJ, c, 99, 1, 0, 1, 1, Infinity); oro += eJ.botin.oro - o0; }
  ok(oro > 0 && oro < 40 * 3, "el cartógrafo borrado suelta a veces un mapa (" + oro + " de oro en 40)"); }

/* 12 · el final de la misión 2: el bosque del Olvido */
{ const finB = X2.ruta.nodos.find(n => n.tipo === "final"), zB = U.zona(X2, finB, false);
  ok(zB.olvido && zB.portador && !zB.jefe && zB.barrios.every(b => b.tema === "bosque") && zB.suelo.ambiente === "Ciénaga sombría", "el final: bosque gris con Olvido y portador, sin Heraldo");
  ok(prin(zB).map(o => o.id).join() === "diario" && zB.objetivos.filter(o => o.mision === "secundaria").map(o => o.id).join() === "orwen,corazon", "principal el diario; secundaria doble, Orwen y el corazón");
  const cmp = zB.objetivos[0].puntos[0]; ok(cmp[0] > zB.salida.x + 1500 && zB.portador.x > cmp[0], "el campamento lejos de la salida y el portador entre el campamento y el negro");
  let malF = 0; for (let s = 1; s <= 40; s++) { const Xs = U.nueva(s, M2), z = U.zona(Xs, Xs.ruta.nodos.find(n => n.tipo === "final"), false); if (!M.RTG.comprueba(z).ok) malF++; } ok(malF === 0, "40 finales de bosque válidos");
  const gana = (corazon, rodillas) => { const e = arranca(X2, finB, false); quitaBorrados(e); const p = ob(e, "diario").d.puntos[0]; e.heroe.x = p[0]; e.heroe.y = p[1]; M.paso(e, {});
    const r0 = e.obj.principal && e.obj.salida.activa; if (corazon) e.corazon.estado = "heroe"; if (rodillas) { e.aliado.hp = 0; M.paso(e, {}); }
    const sF = e.obj.salida; e.heroe.x = sF.x; e.heroe.y = sF.y; if (!rodillas) { e.aliado.x = sF.x + 50; e.aliado.y = sF.y; } M.paso(e, {}); return {e, r0}; };
  let g = gana(false, false); ok(g.r0, "con el diario se abre la salida");
  ok(g.e.fin && g.e.fin.motivo === "victoria" && M.RTO.resumen(g.e).parte === .5 && ob(g.e, "orwen").estado === "hecho", "sale con Orwen y sin el corazón: media secundaria");
  g = gana(true, true); ok(g.e.fin && M.RTO.resumen(g.e).parte === .5 && ob(g.e, "orwen").estado !== "hecho" && ob(g.e, "corazon").estado === "hecho", "Orwen de rodillas al salir no cuenta; el corazón sí");
  g = gana(true, false); ok(M.RTO.resumen(g.e).parte === 1, "con las dos partes, la secundaria entera");
  const eH = arranca(X2, finB, false); const ph = ob(eH, "diario").d.puntos[0]; eH.olvido.x0 = eH.olvido.x = ph[0] - 300; M.paso(eH, {});
  ok(eH.fin && eH.fin.motivo === "caido" && eH.fin.olvido && !eH.obj.principal, "si el Olvido se traga el diario, la zona se pierde"); }

/* 13 · la misión 2 en la Puerta */
{ const C3 = CAMP.nuevo(); CAMP.supera(C3, 1); ok(CAMP.supera(C3, 2) && C3.mision === 3 && JSON.stringify(CAMP.disponibles(C3)) === "[1,2]", "superada la 2: se ofrecen la 1 y la 2, sin una 3 que no existe");
  ok(CAMP.mision(1).aliado == null && M2.cine.inicio === "m2-inicio" && M2.cine.finSin === "m2-fin-sin", "la misión 1 no lleva aliado; la 2, sus cinemáticas");
  ok(/Orwen/.test(U.ficha(X2, nO).ene) && !/Orwen/.test(U.ficha(X, U.nodo(X.ruta, "c0n0")).ene), "la carta de la misión 2 dice que Orwen va contigo"); }

console.log(mal ? "\n" + mal + " FALLOS" : "\nTodo correcto");
process.exit(mal ? 1 : 0);
