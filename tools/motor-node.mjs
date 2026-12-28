/* Carga la LÓGICA del motor en tiempo real en Node, sin navegador ni dibujo, para las pruebas automáticas
   (tools/pruebas-motor.mjs) y el simulador de equilibrio (tools/simulador.mjs). Creado el 2026-12-05.
   Lee los mismos archivos de src/template que usa la página (los mismos que junta build.py), así que prueba el código de verdad.
   Uso: import {motor} from "./motor-node.mjs"; const M=motor(); const est=M.partida({semilla,heroe,mapa}); M.paso(est,entrada). */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "template");
const lee = n => fs.readFileSync(path.join(RAIZ, n), "utf8");

/* el orden importa: cada módulo usa los de antes cuando se le llama, no al cargarse */
const ARCHIVOS = ["equipo.js", "rt-reglas.js", "rt-generador.js", "rt-ia.js", "rt-combate.js", "rt-especiales.js", "rt-nuevo.js", "rt-arbol.js", "rt-habilidades.js", "rt-estados.js", "rt-jefe.js", "rt-objetivos.js", "rt-olvido.js", "rt-aliado.js", "rt-portador.js", "rt-pregonero.js", "rt-aldea.js", "rt-patrulla.js", "rt-mundo.js", "rt-brecha.js", "rt-ruta.js", "vigilia.js", "campana.js", "compania.js", "pueblo.js"];

export function motor() {
  const ctx = {console, Math, Date, JSON, Object, Array, Map, Set, Int32Array, Float32Array, Number, String, isNaN, parseInt, parseFloat};
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const n of ARCHIVOS) {
    let s = lee(n);
    if (n === "equipo.js") s = s.replace("%%EQ_DATA%%", lee("equipo-data.json").trim());
    /* las Ruinas de prueba ya no están en el juego (2026-12-11): solo aquí, para las pruebas (tools/ruinas-prueba.json) */
    if (n === "rt-mundo.js") s = s.replace("%%RT_MAPAS%%", JSON.stringify(JSON.parse(lee("rt-mapas.json")).concat(JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "ruinas-prueba.json"), "utf8")))));
    if (n === "rt-brecha.js") s = s.replace("%%RT_BRECHA%%", lee("rt-brecha.json").trim());
    vm.runInContext(s, ctx, {filename: n});
  }
  /* los módulos son «const» de nivel superior: se sacan con una expresión dentro del contexto */
  const G = vm.runInContext("({RTR,RTC,RTM,RTI,RTH,RTS,RTJ,RTO,RTG,RTB,RTRU,RTBR,EQ,VIG,CAMP,RTOL,RTAL,RTPO,RTN,RTES,RTCM,RTPR,RTPT,CIA,PUEBLO})", ctx);
  const PASOS = 30, DT = 1 / PASOS;
  /* mismo azar con semilla que rt-nucleo.js (mulberry32) */
  const azarDe = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  /* una ficha de héroe con la forma de los de la Taberna (sin equipo de la Tienda: las armas van en sk) */
  const heroe = (o = {}) => Object.assign({name: "Héroe", prof: "Guerrero", raza: "", nivel: 1, cal: 4, def: 4, hp: 9, hpMax: 9, sk: [{g: "equipo", n: "Espada", k: "A3"}]}, o);
  function partida({semilla = 1, ficha = heroe(), mapa = "ruinas-prueba", auto = true, encargos = [], combate = ""} = {}) {
    const est = {t: 0, n: 0, semilla, azar: azarDe(semilla), mods: []};
    est.opc = {auto, combate};   /* combate: "asistido" pone el combate nuevo (rt-nuevo.js); sin decir nada, el clásico */
    est.enc0 = encargos.map(id => ({id, gr: "", t: id}));   /* encargos del tablón del Filo que lleva el héroe (ids de rt-mapas.json → encargos) */
    est.bonos = {};
    G.RTM.inicia(est, mapa, G.RTC.ficha(ficha));
    return est;
  }
  /* un paso de lógica, igual que rt-nucleo.js: primero avanza el reloj y después la lógica */
  function paso(est, ent = {}) {
    est.t += DT; est.n++;
    G.RTM.paso(est, DT, Object.assign({x: 0, y: 0, atq: false, hab: -1}, ent));
    est.son = [];
  }
  return Object.assign({PASOS, DT, heroe, partida, paso, azarDe, ctx}, G);
}
