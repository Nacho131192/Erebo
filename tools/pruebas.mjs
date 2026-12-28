/* TODAS LAS PRUEBAS DE UNA VEZ (2026-12-26). Desde la carpeta Erebo:
     node tools/pruebas.mjs            las de lógica y recursos, en paralelo (menos de dos minutos)
     node tools/pruebas.mjs --humo     y además la de humo en el navegador (necesita Playwright)
   Enseña una línea por archivo y, de las que fallen, sus fallos. Sale con 1 si algo falla: es lo que mira GitHub (.github/workflows/pruebas.yml). */
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {fileURLToPath} from "node:url";
const AQUI = path.dirname(fileURLToPath(import.meta.url)), L = ["prueba-campana", "prueba-arranque", "prueba-compania", "prueba-pueblo", "pruebas-motor", "prueba-asistido", "prueba-especiales", "prueba-aldea", "prueba-dones", "prueba-brecha", "prueba-arbol", "prueba-ruta", "prueba-vigilia", "prueba-travesias", "prueba-sonido", "prueba-recursos"];
let mal = 0; const t0 = Date.now(), n = Math.max(2, Math.min(4, (os.availableParallelism ? os.availableParallelism() : 4) - 1));
const una = f => new Promise(si => { const t = Date.now(), h = spawn(process.execPath, [path.join(AQUI, f + ".mjs")]); let out = ""; h.stdout.on("data", d => out += d); h.stderr.on("data", d => out += d);
  h.on("close", c => { const bien = (out.match(/^\s*correcto/gm) || []).length, F = out.split("\n").filter(l => /FALLO/.test(l)); if (c) mal++; console.log(`${c ? "FALLA " : "bien  "} ${f.padEnd(18)} ${String(bien).padStart(4)} comprobaciones  ${((Date.now() - t) / 1000).toFixed(1)} s`); if (c) console.log((F.length ? F : out.trim().split("\n").slice(-8)).map(l => "        " + l.trim()).join("\n")); si(); }); });
const cola = L.slice(), hilo = async () => { while (cola.length) await una(cola.shift()); }; await Promise.all(Array.from({length: n}, hilo));
if (process.argv.includes("--humo")) await una("humo");
console.log(`\n${mal ? mal + " archivos con fallos" : "Todo correcto"} · ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(mal ? 1 : 0);
