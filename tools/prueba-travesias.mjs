/* PRUEBA DE LAS TRAVESÍAS DEL PUERTO (2026-12-12). node tools/prueba-travesias.mjs
   Carga src/template/travesias.js tal cual (el mismo que junta build.py) con una compañía de mentira y un reloj y un azar que se controlan.
   Reglas: docs/superpowers/specs/2026-12-12-travesias-puerto-design.md. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "template");
let mal = 0, bien = 0; const ok = (c, t) => { if (!c) { mal++; console.log("FALLO  " + t); } else { bien++; console.log("correcto  " + t); } };
const H = 3600000;
function carga(heroes) {
  const mem = {};
  const ctx = {console, Math, Date, JSON, Object, Array, Number, String, HF_MAX: 5, HS: heroes, guardados: 0,
    localStorage: {getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }}};
  ctx.hfSave = () => { ctx.guardados++; };
  ctx.globalThis = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(RAIZ, "travesias.js"), "utf8"), ctx, {filename: "travesias.js"});
  const T = vm.runInContext("TRAV", ctx);
  let t = 1e12, az = [];
  T.ahora = () => t; T.azar = () => az.length ? az.shift() : 0.5;
  /* pone estas cartas en la mesa */
  const mesa = ids => { mem["psn-puerto-v1"] = JSON.stringify({gen: 1, sel: ids, nuevas: []}); T._olvida(); return T.seleccion(); };
  return {T, ctx, mem, mesa, pasa: h => { t += h * H; }, azar: (...v) => { az = v; }};
}
const heroe = (o = {}) => Object.assign({name: "Kael", fig: "forjado", nivel: 1, gold: 0, mat: {ling: 0, ascua: 0, esq: 0}, xpx: 0}, o);

/* ---------- 1 · el repertorio y el botín ---------- */
{ const {T} = carga([heroe()]);
  ok(T.REP.length === 19 && new Set(T.REP.map(x => x.id)).size === 19, "19 travesías, sin ids repetidos");
  ok(T.REP.filter(T.libre).length >= 3, "al menos tres sin requisitos (siempre queda una aunque dos estén en el mar)");
  const o = T.botin(T.carta("contra"));
  ok(o.oro === Math.round(48 * 1.45 * 2), "con fianza, el doble de oro: Cargamento sin papeles da " + o.oro + " (48 × 2 × 1,45)");
  ok(T.botin(T.carta("redes")).oro === Math.round(6 * 1.45), "botín generoso: × 1,45");
  ok(T.botin(T.carta("recado")).xp === 3 && T.botin(T.carta("convoy")).xp === Math.round(3 * Math.sqrt(24)) && T.botin(T.carta("guardia")).xp === Math.round(3 * Math.sqrt(2)), "experiencia «algo más»: 3 × √horas («hasta tu vuelta» = 2 h)");
}
/* ---------- 2 · la selección ---------- */
{ const {T} = carga([heroe()]); let bueno = true;
  for (let i = 0; i < 60; i++) { T._olvida(); const s = T.seleccion();
    if (!(s.sel.length === 4 && s.sel.some(T.libre) && s.sel.some(x => !x.d) && s.sel.some(x => x.d >= 8) && s.sel.every(x => (x.r.niv || 1) <= 7))) { bueno = false; console.log("   selección mala: " + s.sel.map(x => x.id)); break; } }
  ok(bueno, "60 selecciones: cuatro cartas, con una sin requisitos, una «hasta tu vuelta», una larga y todas al alcance de un nivel 1 (nivel ≤ 7)");
}
/* ---------- 3 · zarpar, requisitos y límite ---------- */
{ const kael = heroe({name: "Kael", fig: "forjado", nivel: 1, gold: 5}), ilyth = heroe({name: "Ilyth", fig: "elfa", nivel: 5, gold: 30}), brak = heroe({name: "Brakka", fig: "orco", nivel: 8, gold: 50});
  const {T, mesa} = carga([kael, ilyth, brak]);
  mesa(["contra", "recado", "guardia", "flota"]);
  ok(T.falta(kael, T.carta("faro")).join() === "nivel 4,A distancia", "requisitos: al forjado de nivel 1 le faltan nivel 4 y A distancia para el faro");
  ok(T.falta(kael, T.carta("contra")).join() === "20 de oro de fianza", "fianza: con 5 de oro no puede");
  ok(!T.zarpa(kael, "contra").ok && !kael.mar && kael.gold === 5, "sin cumplir no zarpa y no cambia nada");
  ok(!T.zarpa(ilyth, "faro").ok && !ilyth.mar, "una carta que no está en la mesa no se puede coger");
  const g0 = ilyth.gold;
  ok(T.zarpa(ilyth, "contra").ok && ilyth.gold === g0 - 20 && ilyth.mar.fianza === 20, "al zarpar con fianza se pagan los 20 de oro");
  ok(!T.seleccion().sel.some(x => x.id === "contra"), "la carta usada sale de la mesa");
  ok(!T.zarpa(ilyth, "recado").ok, "un héroe en el mar no puede zarpar otra vez");
  ok(T.zarpa(brak, "flota").ok && T.flota().length === 2, "dos héroes en el mar");
  const p = T.puede(kael, T.carta("recado"));
  ok(!p.ok && /2 héroes/.test(p.por), "con dos en el mar no zarpa un tercero");
}
{ const a = heroe({name: "A"}), b = heroe({name: "B"}); const {T, mesa} = carga([a, b]);
  mesa(["redes", "flota", "ceniza", "patrulla"]); T.zarpa(a, "redes");
  const s = T.seleccion();
  ok(s.sel.length === 4 && s.sel.some(T.libre) && ["flota", "ceniza", "patrulla"].every(id => s.sel.some(x => x.id === id)), "si zarpa la única sin requisitos, entra otra sin requisitos y las demás se quedan");
}
/* ---------- 4 · el reloj, el mar bravo y el cobro ---------- */
{ const h = heroe({nivel: 3}); const {T, pasa, azar, mesa} = carga([h]);
  mesa(["recado", "guardia", "flota", "redes"]); T.zarpa(h, "recado");
  ok(T.enMar(h) && Math.abs(T.resta(h) - 1) < 1e-9, "zarpa «Recado a la ensenada»: falta 1 h");
  pasa(0.5); ok(T.tick() === 0 && T.enMar(h), "a la media hora sigue en el mar");
  azar(0.9); pasa(0.6); const gen = T.seleccion().gen;
  ok(T.tick() === 1 && T.deVuelta(h) && !h.mar.mal, "cumplido el tiempo vuelve y espera en el muelle (sin mar bravo)");
  ok(T.seleccion().gen > gen, "al volver un barco cambian todas las cartas");
  ok(T.fuera(h) && !T.puede(h, T.carta("redes")).ok, "con el barco en el muelle aún no se puede usar");
  const b = T.botin(T.carta("recado")), r = T.cobra(h);
  ok(r && h.gold === b.oro && h.xpx === b.xp && !T.fuera(h), "al recoger, el oro y la experiencia van al héroe y queda libre");
  ok(T.cobra(h) === null && h.gold === b.oro, "no se puede cobrar dos veces");
}
{ const h = heroe({nivel: 10, gold: 100}); const {T, pasa, azar, mesa} = carga([h]);
  mesa(["contra", "recado", "guardia", "flota"]); T.zarpa(h, "contra"); pasa(3); azar(0.01);
  T.tick(); const o = h.mar.o, b = T.botin(T.carta("contra"));
  ok(h.mar.mal && o.oro === Math.floor(b.oro / 2) + 20, "mar bravo: la mitad del oro, y la fianza vuelve porque se completó (" + o.oro + ")");
  T.cobra(h); ok(h.gold === 100 - 20 + o.oro, "cuenta final del oro con fianza y mar bravo");
}
{ const h = heroe({nivel: 10}); const {T, pasa, azar, mesa} = carga([h]);
  mesa(["cantera", "recado", "guardia", "flota"]); T.zarpa(h, "cantera"); pasa(12); azar(0.9); T.tick(); T.cobra(h);
  const b = T.botin(T.carta("cantera"));
  ok(h.mat.ling === b.ling && h.mat.esq === b.esq, "los materiales van al héroe (" + b.ling + " lingotes, " + b.esq + " esquirla)");
}
/* ---------- 5 · cancelar ---------- */
{ const h = heroe({nivel: 10, gold: 100}); const {T, pasa, mesa} = carga([h]);
  mesa(["contra", "recado", "guardia", "flota"]); T.zarpa(h, "contra"); pasa(2.9); const gen = T.seleccion().gen;
  ok(T.cancela(h) && !T.fuera(h) && h.gold === 80 && h.xpx === 0, "cancelar: vuelve ya, sin nada, y pierde la fianza");
  ok(T.seleccion().gen === gen, "cancelar no cambia las cartas");
  pasa(1); ok(T.tick() === 0 && h.gold === 80, "y el barco cancelado ya no llega más tarde");
}
/* ---------- 6 · «hasta tu vuelta» ---------- */
{ const h = heroe({nivel: 5}); const {T, azar, mesa} = carga([h]);
  mesa(["guardia", "recado", "flota", "redes"]); T.zarpa(h, "guardia");
  ok(T.resta(h) === null && T.tick() === 0, "«hasta tu vuelta» no vuelve con el reloj");
  let r = T.puerta(false);
  ok(r.pendientes === 1 && r.vueltos === 0 && T.enMar(h), "volver de la Puerta SIN superar una zona no cuenta: sigue en el mar");
  azar(0.9); r = T.puerta(true);
  ok(r.vueltos === 1 && T.deVuelta(h), "superada al menos una zona: vuelve y espera en el muelle");
}
/* ---------- 7 · pagar por otras cartas ---------- */
{ const h = heroe({gold: 12}); const {T} = carga([h]); T._olvida(); const g = T.seleccion().gen;
  ok(T.paga(h) && h.gold === 2 && T.seleccion().gen === g + 1, "pagando 10 de oro cambian las cartas");
  ok(!T.paga(h) && h.gold === 2, "sin 10 de oro no se puede");
}
console.log(`\n${bien} correctas, ${mal} fallos.`);
process.exit(mal ? 1 : 0);
