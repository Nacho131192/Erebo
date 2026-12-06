/* Barrido de semillas del generador de zonas (src/template/rt-generador.js). Creado el 2026-12-06 (skill procedural-gen, patrón 4).
   Para cada semilla: la genera dos veces (tiene que salir idéntica), la comprueba (se llega a todo, zonas sin tapar, sin bolsas cerradas)
   y, con --motor, la carga en el motor de verdad (tools/motor-node.mjs) y juega 20 s con el ataque automático para ver que no revienta.
   Uso: node tools/barrido-zonas.mjs [n=200] [--motor] [--json]
   Sale con código 1 si alguna semilla falla. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import {fileURLToPath} from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const N = parseInt(args.find(a => /^\d+$/.test(a)) || "200", 10);
const conMotor = args.includes("--motor"), comoJson = args.includes("--json");

const ctx = {Math, JSON, Object, Array, Uint8Array, Number, String};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(RAIZ, "src/template/rt-generador.js"), "utf8"), ctx, {filename: "rt-generador.js"});
const RTG = vm.runInContext("RTG", ctx);

let M = null;
if (conMotor) M = (await import("./motor-node.mjs")).motor();

const fallos = [], huellas = new Set(), intentos = [], suelo = [], bloques = {};
const t0 = Date.now();
for (let s = 1; s <= N; s++) {
  const a = RTG.genera(s), b = RTG.genera(s), ja = JSON.stringify(a);
  if (ja !== JSON.stringify(b)) { fallos.push([s, "no sale igual dos veces"]); continue; }
  if (a.gen.fallos) { fallos.push([s, "30 intentos sin mapa válido: " + a.gen.fallos.join("; ")]); continue; }
  const c = RTG.comprueba(a);
  if (!c.ok) { fallos.push([s, c.fallos.join("; ")]); continue; }
  huellas.add(crypto.createHash("sha1").update(ja).digest("hex"));
  intentos.push(a.gen.intentos); suelo.push(c.suelo);
  if (M) {
    try {
      M.RTM.MAPAS.push(a);
      /* tres encargos que se puedan llevar juntos, distintos en cada semilla, y que todos entren en la partida */
      const ids = Object.keys(RTG.ENCARGOS), lleva = RTG.compatibles([0, 1, 2, 3, 4].map(k => ids[(s * 7 + k * 5) % ids.length])).slice(0, 3);
      const est = M.partida({semilla: s, mapa: a.id, auto: true, encargos: lleva});
      const dentro = est.obj.L.filter(o => o.mis === "encargo").length;
      if (dentro !== lleva.length) fallos.push([s, "motor: entran " + dentro + " de " + lleva.length + " encargos (" + lleva.join(", ") + ")"]);
      for (let p = 0; p < 20 * M.PASOS && !est.fin; p++) M.paso(est, {x: 0.3, y: 0.1});
      const h = est.heroe;
      if (!Number.isFinite(h.x) || !Number.isFinite(h.y)) fallos.push([s, "motor: el héroe acaba en NaN"]);
    } catch (e) { fallos.push([s, "motor: " + e.message]); }
    finally { M.RTM.MAPAS.pop(); }
  }
}
const med = l => { const o = [...l].sort((x, y) => x - y); return o[o.length >> 1]; };
const informe = {
  semillas: N, fallos: fallos.length, primeros: fallos.slice(0, 10), mapas_distintos: huellas.size,
  intentos: intentos.length ? {media: +(intentos.reduce((x, y) => x + y, 0) / intentos.length).toFixed(2), max: Math.max(...intentos), con_repeticion: intentos.filter(x => x > 1).length} : null,
  suelo_libre: suelo.length ? [Math.min(...suelo), med(suelo), Math.max(...suelo)].map(x => Math.round(x * 100) + " %") : null,
  motor: conMotor ? "20 s de partida por semilla" : "sin probar (añade --motor)",
  segundos: ((Date.now() - t0) / 1000).toFixed(1),
  version: RTG.VERSION
};
if (comoJson) console.log(JSON.stringify(informe)); else console.log(informe);
process.exit(fallos.length ? 1 : 0);
