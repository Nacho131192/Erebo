/* PRUEBAS DEL PUEBLO: CINCO SITIOS QUE SE ABREN POCO A POCO (2026-12-27). Diseño: docs/pueblo.md. Desde la carpeta Erebo: node tools/prueba-pueblo.mjs
   Solo las reglas (pueblo.js): qué se abre y cuándo, que lo abierto no se cierra y que quien ya tenía partida no pierde nada. */
import {motor} from "./motor-node.mjs";
const {PUEBLO: P, VIG} = motor();
let mal = 0; const ok = (c, t, x) => { if (!c) mal++; console.log((c ? "correcto  " : "FALLO  ") + t + (x != null ? "  (" + x + ")" : "")); };
const ab = E => P.LLAVES.filter(k => P.abierto(E, k)).join(",");

/* 1 · los cinco sitios y lo que llevan dentro */
ok(P.SITIOS.map(s => s.id).join() === "puerta,posada,mercado,filo,muro", "son cinco, en el orden de la cinta", P.SITIOS.map(s => s.id).join());
ok(P.sitioDe("bar").id === "posada" && P.sitioDe("herreria").id === "mercado" && P.sitioDe("tab").id === "posada" && P.sitioDe("puerto").id === "puerto" && P.sitioDe("hub") === null, "la taberna es de la Posada y la fragua del Mercado; el Puerto va aparte");
ok(P.llaveDe("tab") === "" && P.llaveDe("bar") === "taberna" && P.llaveDe("tienda") === "mercado" && P.llaveDe("herreria") === "mercado" && P.llaveDe("muro") === "muro" && P.llaveDe("filo") === "filo", "cada pantalla sabe qué hay que tener abierto para entrar");
ok(P.LLAVES.every(k => P.LINEA[k] && P.LINEA[k][0] && P.LINEA[k][1].length > 30), "cada apertura tiene su línea: qué es y para qué sirve");

/* 2 · una compañía nueva: se abre poco a poco */
const N = P.nuevo(), nuevo = sup => ({superadas: sup, nMis: 2, heroes: [{nivel: 2}], cronica: 0});
ok(P.pon(N, nuevo([])).length === 0 && ab(N) === "" && P.abierto(N, "") && P.abierto(N, undefined), "al empezar, solo la Puerta y la Posada (que no piden nada)");
ok(P.pon(N, nuevo([1])).join() === "mercado" && ab(N) === "mercado", "al volver de la misión 1, el Mercado", ab(N));
ok(P.nuevoEn(N, "mercado") && !P.nuevoEn(N, "filo"), "con su lacre: es nuevo y aún no se ha entrado");
ok(P.anuncia(N).join() === "mercado" && P.anuncia(N).length === 0, "se anuncia una sola vez");
ok(P.entra(N, "mercado") === true && !P.nuevoEn(N, "mercado") && P.entra(N, "mercado") === false && P.entra(N, "filo") === false, "al entrar se apaga el lacre; en lo cerrado no se entra");
ok(P.pon(N, nuevo([1, 2])).join() === "filo,taberna,muro" && ab(N) === "mercado,filo,taberna,muro", "tras la 2, el Filo y la taberna; y el Muro, mientras la misión 3 no esté escrita", ab(N));
ok(P.pon(N, nuevo([1, 2])).length === 0, "abrir otra vez no abre nada");
{ const M = P.nuevo(); P.pon(M, {superadas: [1, 2], nMis: 3, heroes: [], cronica: 0}); ok(ab(M) === "mercado,filo,taberna" && P.cuando("muro", 3) === "Tras la tercera misión", "cuando la misión 3 exista, el Muro esperará a ella", ab(M));
  P.pon(M, {superadas: [1, 2, 3], nMis: 3, heroes: [], cronica: 0}); ok(P.abierto(M, "muro"), "y se abrirá al superarla"); }
ok(P.cuando("mercado", 2) === "Tras la primera misión" && P.cuando("filo", 2) === "Tras la segunda misión" && P.cuando("taberna", 2) === "Tras la segunda misión" && P.cuando("muro", 2) === "Tras la segunda misión", "lo cerrado dice cuándo se abre");

/* 3 · lo abierto no se cierra */
P.pon(N, nuevo([])); ok(ab(N) === "mercado,filo,taberna,muro", "si la campaña se leyera vacía, lo abierto sigue abierto");
{ const a = P.lee({ab: {mercado: 1}, vis: {mercado: 1}}), b = P.lee({ab: {filo: 1}, dicho: {filo: 1}}), m = P.mezcla(a, b);
  ok(m.ab.mercado && m.ab.filo && m.vis.mercado && m.dicho.filo && !m.ab.muro, "navegador y cuenta: se junta lo de los dos"); ok(P.mezcla(null, null) === null && P.mezcla(a, null).ab.mercado === 1 && P.mezcla(null, b).ab.filo === 1, "si solo hay uno, ese"); }
ok(JSON.stringify(P.lee({ab: {mercado: "x", otra: 1}, vis: 7})) === '{"ab":{"mercado":1},"vis":{},"dicho":{}}' && JSON.stringify(P.lee("roto")) === JSON.stringify(P.nuevo()), "un apunte estropeado se arregla al leerlo");

/* 4 · quien ya tenía partida lo conserva todo */
{ const V = P.nuevo(); ok(P.pon(V, {superadas: [], nMis: 2, heroes: [{nivel: 1}, {nivel: 7}], cronica: 0}).length === 4 && ab(V) === "mercado,filo,taberna,muro", "una compañía con un héroe de nivel 5 o más lo tiene todo", ab(V));
  ok(!P.nuevoEn(V, "mercado") && P.anuncia(V).length === 0, "sin lacres ni anuncios: ya lo conocía"); }
{ const V = P.nuevo(); P.pon(V, {superadas: [], nMis: 2, heroes: [{nivel: 1}], cronica: 12}); ok(ab(V) === "mercado,filo,taberna,muro", "y una que ya ha escrito crónica en el Muro, también"); }
{ const V = P.alDia(P.nuevo()); ok(ab(V) === "mercado,filo,taberna,muro" && !P.nuevoEn(V, "muro") && P.anuncia(V).length === 0, "una partida que ya existía antes del cambio: todo abierto, sin lacres"); }
ok(!P.veterana([{nivel: 4}, {nivel: 1}], 0) && P.veterana([{nivel: 5}], 0) && !P.veterana([], 0) && !P.veterana(null, undefined), "una compañía que empieza no cuenta como veterana");

/* 5 · viaja con la campaña */
{ const C = VIG.nuevo(); ok("pueblo" in C && C.pueblo === null, "la vigilia nueva tiene sitio para el pueblo"); C.pueblo = {ab: {mercado: 1}, vis: {}, dicho: {}}; const D = VIG.lee(JSON.parse(JSON.stringify(C))); ok(D.pueblo && D.pueblo.ab.mercado === 1, "y al guardarla y leerla, lo conserva"); }
{ const E = P.get(); ok(P.guarda() === true && P.guarda() === false, "solo se guarda cuando cambia algo"); E.ab.mercado = 1; ok(P.guarda() === true && P.hay(), "y al abrirse algo, sí"); }

console.log(mal ? "\n" + mal + " FALLOS" : "\nTodo correcto"); process.exit(mal ? 1 : 0);
