/* EL PATIO DE LA BRECHA (2026-12-11). node tools/brecha-mapa.mjs  ->  escribe src/template/rt-brecha.json
   El mapa de la Brecha es siempre el mismo: se escribe una vez con esta herramienta y se guarda. Diseño: docs/superpowers/specs/2026-12-11-la-brecha-design.md.
   Disposición «Patio de armas» (la A de la maqueta que eligió Nacho): simétrica, hoguera en el centro, dos barricadas ante cada brecha.
   u, v: de 0 a 1 dentro de lo que se pisa. La franja de arriba (MURO) es la muralla: no se pisa. */
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const W = 3072, MURO = 884, PATIO = 1900, H = MURO + PATIO, TRAMO = 768, CELDA = 96;
const B0 = .25, B1 = .75;   /* dónde caen las dos hondonadas (centros en x = 768 y 2304) */
const X = u => Math.round(u * W), Y = v => Math.round(MURO + v * PATIO);
const CASA = /^casa-|^cobertizo/;
const muros = [[0, 0, W, MURO, "-"]], obstaculos = [];   /* "-" = no se pinta: la muralla la pinta rt-pintura-brecha.js */
const p = (pieza, u, v, r) => { const x = X(u), y = Y(v);
  if (CASA.test(pieza)) muros.push([x - 80, y - 55, 160, 110, pieza]); else obstaculos.push({x, y, r, pieza}); };

/* el patio */
p("hoguera", .5, .55, 36); p("estandarte", .535, .47, 20);
p("barricada", B0 - .07, .27, 34); p("barricada", B0 + .07, .3, 34); p("barricada", B1 - .07, .3, 34); p("barricada", B1 + .07, .27, 34);
p("brasero", B0, .37, 26); p("brasero", B1, .37, 26);
p("escombros", B0 - .085, .07, 30); p("rocas", B0 + .09, .1, 22); p("escombros", B1 + .085, .07, 30); p("rocas", B1 - .09, .1, 22);
p("columna-rota", .4, .4, 22); p("columna-rota", .6, .4, 22); p("columna-tumbada", .31, .7, 30);
p("catapulta", .71, .73, 34); p("armero", .43, .8, 28); p("barriles", .585, .8, 26); p("lena", .6, .63, 24);
p("tienda", .2, .82, 34); p("campamento", .3, .9, 34); p("carro-volcado", .84, .58, 34); p("campana", .5, .9, 28);
p("farol-piedra", .15, .34, 20); p("farol-piedra", .85, .34, 20); p("farol-piedra", .14, .7, 20); p("farol-piedra", .87, .8, 20); p("atalaya", .93, .2, 34);
/* los bordes: empalizadas con un hueco a cada lado (los callejones) y el portón del sur entre dos verjas */
for (const v of [.13, .3]) p("empalizada", .016, v, 44); p("cobertizo", .03, .8, 70); p("empalizada", .016, .95, 44);
for (const v of [.13, .3]) p("empalizada", .984, v, 44); p("casa-entramado", .972, .78, 84); p("empalizada", .984, .95, 44);
for (const u of [.09, .2, .31]) p("empalizada", u, .985, 44); p("verja", .42, .985, 30); p("verja", .58, .985, 30); for (const u of [.69, .8, .91]) p("empalizada", u, .985, 44);
/* las torres tapan las juntas de la muralla; chocan, pero las pinta rt-pintura-brecha.js */
const torres = []; for (let x = -TRAMO / 2 + TRAMO; x < W; x += TRAMO) torres.push(x);
for (const x of torres) obstaculos.push({x, y: MURO + 8, r: 56, pieza: "-"});

/* el suelo, por celdas: sillares con runas al pie de la muralla, ceniza alrededor de la hoguera y empedrado en lo demás */
const hog = obstaculos[0], cols = W / CELDA, filas = H / CELDA, c = [];
for (let f = 0; f < filas; f++) for (let q = 0; q < cols; q++) { const cx = (q + .5) * CELDA, cy = (f + .5) * CELDA;
  c.push(Math.hypot(cx - hog.x, cy - hog.y) < 190 ? 2 : f <= 10 ? 1 : 0); }

const mapa = {
  id: "brecha", nombre: "La Brecha",
  nota: "El patio de la Brecha (oleadas sin fin). Siempre el mismo. Lo escribe tools/brecha-mapa.mjs: no editar a mano.",
  tam: [W, H], inicio: [hog.x, hog.y + 140],
  brecha: {muro: MURO, tramo: TRAMO, origen: -TRAMO / 2, tramos: ["lienzo", "brecha-a", "lienzo", "brecha-b", "lienzo"], tramoBoquete: 2, torres,
    brechas: [[X(B0), MURO + 60], [X(B1), MURO + 60]], boquete: [W / 2, MURO + 60],
    lados: [[60, Y(.55)], [W - 60, Y(.55)], [W / 2, H - 60]], hoguera: [hog.x, hog.y]},
  muros, obstaculos,
  suelo: {celda: CELDA, cols, filas, tipos: ["adoquin", "sillar-runas", "ceniza"], c}
};
const fila = a => JSON.stringify(a);
const txt = "{\n" + Object.entries(mapa).map(([k, v]) => ' "' + k + '": ' + (k === "muros" || k === "obstaculos" ? "[\n  " + v.map(fila).join(",\n  ") + "\n ]" : fila(v))).join(",\n") + "\n}\n";
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "template", "rt-brecha.json");
fs.writeFileSync(out, txt);
console.log("escrito " + out + " · " + muros.length + " muros, " + obstaculos.length + " obstáculos, " + torres.length + " torres, suelo " + cols + " × " + filas);
