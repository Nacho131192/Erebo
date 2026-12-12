/* PRUEBA DEL SONIDO DE FONDO (2026-12-12). node tools/prueba-sonido.mjs
   Plan: docs/superpowers/plans/2026-12-12-musica-ambiente-sonidos.md. Comprueba la lógica sin audio (SONE, src/template/son-elige.js):
   qué música y qué ambiente tocan en cada lugar, misión y oleada; la entrada y salida del combate con margen; el zumbido del Olvido;
   y las opciones de volumen. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url)), TPL = path.join(AQUI, "..", "src", "template");
let mal = 0; const ok = (c, t) => { if (!c) { mal++; console.log("FALLO  " + t); } else console.log("correcto  " + t); };
const ctx = {console, Math, JSON, Object, Array, Set, Map, Number, String, isNaN}; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(TPL, "son-elige.js"), "utf8"), ctx, {filename: "son-elige.js"});
const S = vm.runInContext("SONE", ctx);
const par = (r, m, a) => r && r.mus === m && r.amb === a;

/* 1 · qué suena */
ok(par(S.elige({vista: "tab"}), "pueblo", "posada"), "la Posada: música del pueblo y su ambiente");
ok(S.elige({vista: "hub"}).mus === "pueblo" && S.elige({vista: "hub"}).amb === "hub", "el hub: música del pueblo");
for (const [v, a] of [["bar", "taberna"], ["tienda", "mercado"], ["herreria", "herreria"], ["puerto", "puerto"], ["muro", "muro"], ["filo", "filo"]])
  ok(par(S.elige({vista: v}), "pueblo", a), "vista " + v + " → ambiente " + a);
ok(par(S.elige({vista: "exped", partida: {mision: 1}}), "calma", "pueblo"), "misión 1 en calma");
ok(par(S.elige({vista: "exped", partida: {mision: 1}, combate: true}), "combate", "pueblo"), "misión 1 en combate");
ok(par(S.elige({vista: "exped", partida: {mision: 2}}), "bosque", "bosque"), "misión 2: el bosque");
ok(par(S.elige({vista: "exped", partida: {brecha: true}, oleada: 5}), "brecha", "muro"), "la Brecha, oleada 5");
ok(S.elige({vista: "exped", partida: {brecha: true}, oleada: 6, hay: new Set(["musica/brecha2"])}).mus === "brecha2", "la Brecha desde la oleada 6, si hay brecha2");
ok(S.elige({vista: "exped", partida: {brecha: true}, oleada: 6, hay: new Set(["musica/brecha"])}).mus === "brecha", "sin brecha2, sigue la de la Brecha");
ok(S.elige({vista: "exped", partida: {brecha: true}, oleada: 2, combate: true}).mus === "brecha", "en la Brecha el combate no cambia la música");
ok(par(S.elige({vista: "exped", partida: {mision: 9}}), "calma", null), "una misión sin ambiente propio");
ok(par(S.elige({vista: "exped", partida: null}), null, null), "la Puerta sin partida: no cambia nada");
ok(par(S.elige({vista: "exped"}), null, null), "la Puerta sin partida (sin campo): no cambia nada");

/* 2 · el combate, con margen */
const est = (d, o = {}) => ({heroe: {x: 0, y: 0}, borrados: [Object.assign({x: d, y: 0, r: 0}, o)]});
const DT = 1 / 30, pasos = (m, e, s) => { let r; for (let i = 0; i < Math.round(s / DT); i++) r = S.combate(m, e, DT); return r; };
{ const m = {on: false, t: 0}; ok(S.combate(m, est(500), DT) === true, "un Borrado a 500: combate");
  ok(pasos(m, est(700), 10) === true, "a 700 durante 10 s: sigue el combate");
  ok(pasos(m, est(900), 5.9) === true, "lejos 5,9 s: aún combate");
  ok(pasos(m, est(900), 0.2) === false, "lejos 6,1 s: vuelve la calma"); }
ok(S.combate({on: false, t: 0}, est(100, {muerto: 1}), DT) === false, "un Borrado muerto no cuenta");
ok(S.combate({on: false, t: 0}, est(100, {nace: 1}), DT) === false, "uno que aún está naciendo no cuenta");
{ const m = {on: false, t: 0}; S.combate(m, est(510), DT); let siempre = true;
  for (let i = 0; i < 90; i++) if (!S.combate(m, est(i % 2 ? 510 : 530), DT)) siempre = false;
  ok(siempre, "oscilar en el borde no hace saltar la música"); }
ok(S.combate({on: false, t: 0}, {heroe: {x: 0, y: 0}}, DT) === false, "sin lista de Borrados: calma");
ok(S.combate({on: false, t: 0}, {borrados: [{x: 0, y: 0}]}, DT) === false, "sin héroe: calma");

/* 3 · el Olvido */
ok(S.olvido({heroe: {x: 0, y: 0}}) === 0, "sin Olvido: nada");
ok(S.olvido({heroe: {x: 0, y: 0}, olvido: {}}, () => 100) === 1, "al lado del Olvido: a tope");
ok(S.olvido({heroe: {x: 0, y: 0}, olvido: {}}, () => 5000) === 0.15, "lejos: un hilo");
ok(Math.abs(S.olvido({heroe: {x: 0, y: 0}, olvido: {}}, () => 950) - 0.575) < 0.001, "a medio camino: 0,575");

/* 4 · las opciones */
ok(JSON.stringify(S.opciones(undefined)) === JSON.stringify({son: true, mus: 45, amb: 60, vol: 70}), "sin datos: los volúmenes por defecto");
{ const o = S.opciones({son: false, vol: 30}); ok(o.son === false && o.vol === 30 && o.mus === 45 && o.amb === 60, "opciones antiguas: se respetan y se completan"); }
{ const o = S.opciones({mus: 250, amb: -5}); ok(o.mus === 100 && o.amb === 0, "fuera de rango: se recortan"); }
ok(S.opciones({mus: "x"}).mus === 45, "un valor roto vuelve al de por defecto");

/* 4b · una partida de verdad del motor: con Borrados alrededor llega el combate; sin ellos, a los 6 s vuelve la calma (nada se queda pegado) */
{ const {motor} = await import("./motor-node.mjs"); const M = motor(), e = M.partida({semilla: 7}); e.heroe.hp = e.heroe.hpMax = 1e9;
  const m = {on: false, t: 0}; let hubo = false;
  for (let i = 0; i < 20 * 30 && !e.fin; i++) { M.paso(e, {}); if (S.combate(m, e, M.DT)) hubo = true; }
  ok(hubo, "en una partida de 20 s con Borrados se entra en combate");
  e.borrados = []; for (let i = 0; i < Math.round(6.1 / M.DT); i++) S.combate(m, e, M.DT);
  ok(m.on === false, "sin Borrados, a los 6,1 s vuelve la calma"); }

/* 5 · el montaje: build.py junta son-elige.js y sonido.js en la plantilla */
{ const B = fs.readFileSync(path.join(TPL, "build.py"), "utf8"), T = fs.readFileSync(path.join(TPL, "final-tpl.html"), "utf8");
  ok(B.includes("%%SON_JS%%") && B.includes('rd("son-elige.js")') && B.includes('rd("sonido.js")'), "build.py monta el sonido de fondo");
  ok(B.includes("SON.LISTA="), "build.py le dice al juego qué archivos de sonido hay");
  ok(T.includes("%%SON_JS%%") && T.indexOf("%%SON_JS%%") < T.indexOf("%%RT_SONIDO_JS%%"), "la plantilla lo carga antes que los efectos del motor"); }

/* 6 · cada sonido de interfaz suena en algún sitio del juego */
{ const todo = fs.readdirSync(TPL).filter(n => /\.(js|html)$/.test(n)).map(n => fs.readFileSync(path.join(TPL, n), "utf8")).join("\n");
  for (const k of ["pagina", "pergamino", "monedas", "puerta", "sello", "nopuede", "pin", "libro", "ceniza", "sube"])
    ok(todo.includes('SON.ui("' + k + '"'), "el sonido de interfaz «" + k + "» está enganchado"); }

/* 7 · los archivos que eligió Nacho están todos en src/son, y no pesan de más */
{ const SON = path.join(AQUI, "..", "src", "son"), hay = (t, k) => fs.existsSync(path.join(SON, t, k + ".mp3"));
  const PIDE = {musica: ["pueblo", "calma", "bosque", "combate", "brecha", "brecha2"],
    ambiente: ["hub", "posada", "taberna", "mercado", "herreria", "puerto", "muro", "filo", "pueblo", "bosque", "olvido"],
    ui: ["pagina", "pergamino", "monedas", "puerta", "sello", "nopuede", "pin", "libro", "ceniza", "sube"]};
  for (const [t, L] of Object.entries(PIDE)) { const f = L.filter(k => !hay(t, k)); ok(!f.length, t + ": están los " + L.length + " archivos" + (f.length ? " (faltan " + f.join(", ") + ")" : "")); }
  const peso = ["musica", "ambiente"].flatMap(t => fs.readdirSync(path.join(SON, t)).map(n => fs.statSync(path.join(SON, t, n)).size)).reduce((a, b) => a + b, 0) / 1048576;
  /* el objetivo del diseño era unos 15 MB (orientativo); con lo que eligió Nacho son ~22: el tope de la prueba es 25 */
  ok(peso < 25, "música y ambiente pesan " + peso.toFixed(1) + " MB (tope 25)"); }

/* 8 · los efectos de combate (rt-sonido.js): cada uno con su archivo, o con sus N versiones si está en VAR (2026-12-12, CC0 elegidos por Nacho) */
{ const R = fs.readFileSync(path.join(TPL, "rt-sonido.js"), "utf8"), RT = path.join(AQUI, "..", "src", "son", "rt");
  const obj = n => { const m = R.match(new RegExp("const " + n + "=\\{([^}]*)\\}")); return m ? Object.fromEntries(m[1].split(",").map(p => p.split(":")).filter(p => p.length === 2).map(([k, v]) => [k.trim(), +v])) : null; };
  const VOL = obj("VOL"), VAR = obj("VAR");
  ok(VOL && Object.keys(VOL).length === 19, "rt-sonido.js tiene los 19 efectos");
  ok(VAR && VAR.tajo === 10 && VAR.consumible === 5 && VAR.deshace === 8 && VAR.recoger === 2, "las series: tajo 10, consumible 5, deshace 8, recoger 2");
  const faltan = []; for (const k of Object.keys(VOL || {})) { const L = VAR && VAR[k] ? Array.from({length: VAR[k]}, (_, i) => k + "-" + (i + 1)) : [k]; for (const n of L) if (!fs.existsSync(path.join(RT, n + ".mp3"))) faltan.push(n); }
  ok(!faltan.length, "todos los archivos de combate están" + (faltan.length ? " (faltan " + faltan.join(", ") + ")" : ""));
  const sobran = fs.readdirSync(RT).filter(f => VAR && VAR[f.replace(/\.mp3$/, "")]);
  ok(!sobran.length, "no queda el archivo suelto viejo de una serie" + (sobran.length ? " (" + sobran.join(", ") + ")" : "")); }

console.log(mal ? "\n" + mal + " FALLOS" : "\nTodo correcto");
process.exit(mal ? 1 : 0);
