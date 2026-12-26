/* SIMULACIÓN LARGA DE LA BRECHA (2026-12-12). El motor de verdad y el director de verdad (rt-brecha.js) con un piloto automático.
   Para qué: medir hasta qué oleada llega cada héroe y cuánto dura, y ajustar la curva (RTR.BRECHA.vidaK y danoK).
   Objetivo de Nacho (2026-12-11): el héroe medio (nivel 25-30) dura unos 35 minutos y nadie se acerca a la hora.
   Como la primera simulación (docs/superpowers/specs/2026-12-11-la-brecha-design.md): el piloto huye en círculos y dispara; no usa
   habilidades, bombas ni cinturón; EL HERALDO NO SALE (la X, la XX… son oleadas mayores); un don por oleada limpia; siempre sigue tras la campana.
   Vale para comparar héroes y curvas, no como dificultad real.
   --asistido: con el combate asistido (2026-12-26); el piloto esquiva tres de cada cuatro golpes que le van a dar.
   --heroe N (0 a 4): solo ese, para repartir la simulación entre varios procesos. --fuerza X: RTR.NUEVO.fuerzaBrecha.
   Uso:  node tools/sim-brecha.mjs [partidas por héroe = 4] [--vidaK 1.15] [--danoK 1.08] [--min 75] */
import {motor} from "./motor-node.mjs";
const M = motor(), R = M.RTR;
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? +process.argv[i + 1] : null; };
const VECES = +process.argv[2] > 0 ? +process.argv[2] : 4, TOPE = (arg("--min") || 75) * 60;
if (arg("--vidaK")) R.BRECHA.vidaK = arg("--vidaK");
if (arg("--danoK")) R.BRECHA.danoK = arg("--danoK");
if (arg("--vida")) R.BRECHA.vida = arg("--vida");   /* lo que crece la vida por oleada hasta la X */
if (arg("--dano")) R.BRECHA.dano = arg("--dano");

/* el arma que toca por nivel: a distancia y a dos manos (escalera r2 de equipo.js) */
const HEROES = [
  {n: "Nivel 1 · inicial (Ataque 10)", nivel: 1, k: '18", A10'},
  {n: "Nivel 8 · tier II (Ataque 16, Pen. 1)", nivel: 8, k: '18", A16, Penetración(1)'},
  {n: "Nivel 15 · tier III (Ataque 20, Pen. 2)", nivel: 15, k: '18", A20, Penetración(2)'},
  {n: "Nivel 27 · tier V (Ataque 30, Pen. 4)", nivel: 27, k: '18", A30, Penetración(4)'},
  {n: "Nivel 50 · tier V templada (Ataque 34, Pen. 5)", nivel: 50, k: '18", A34, Penetración(5)'},
];
/* --viejas: las armas de la primera simulación (golpes, no Ataque), para pasar este mismo piloto contra el motor del 2026-12-11 y comparar */
if (process.argv.includes("--viejas")) ['18", A1', '18", A4, Penetración(2)', '18", A5, Penetración(2)', '18", A7, Penetración(4)', '18", A7, Penetración(5)'].forEach((k, i) => { HEROES[i].k = k; HEROES[i].n = HEROES[i].n.replace(/\(.*\)/, "(" + k.slice(5) + ")"); });
const ASIS = process.argv.includes("--asistido"), SOLO = arg("--heroe"); if (arg("--fuerza")) R.NUEVO.fuerzaBrecha = arg("--fuerza");
if (SOLO != null) HEROES.splice(0, HEROES.length, HEROES[SOLO]);
const GUSTO =["dan", "atq", "eco", "vel", "ac", "vida", "piel", "esq", "regen", "hambre"];

function una(H, semilla) {
  M.RTBR.prepara({heraldoOff: 99999});
  const e = M.partida({semilla, mapa: "brecha", combate: ASIS ? "asistido" : "", ficha: M.heroe({nivel: H.nivel, nvA: H.nivel - 1, sk: [{g: "equipo", n: "Arco", k: H.k}]})});
  if (process.argv.includes("--sin-especiales")) e.sinEspeciales = 1;   /* sin Lamento, Jinete ni Espectro, para comparar */
  const h = e.heroe, b = e.mapa.brecha, cx = b.hoguera[0], cy = b.hoguera[1]; let giro = 1, tGiro = 0;
  while (!e.fin && e.t < TOPE) {
    if (e.dones && e.dones.oferta) { const o = e.dones.oferta; M.RTO.elige(e, GUSTO.find(g => o.includes(g)) || o[0]); }
    if (e.brecha.campana) M.RTBR.campana(e, true);
    /* huir: lejos de los que tiene cerca, dando vueltas alrededor de la hoguera y sin arrinconarse */
    let ax = 0, ay = 0, cerca = 0;
    for (const o of e.borrados) { if (o.muerto) continue; const dx = h.x - o.x, dy = h.y - o.y, d = Math.hypot(dx, dy) || 1; if (d < 420) { const w = 1 / (d * d); ax += dx / d * w; ay += dy / d * w; cerca++; } }
    let x = 0, y = 0;
    if (cerca) {
      const m = Math.hypot(ax, ay) || 1, rx = h.x - cx, ry = h.y - cy, rr = Math.hypot(rx, ry) || 1;
      if ((tGiro -= M.DT) <= 0 && e.azar() < .01) { giro = -giro; tGiro = 4; }
      x = ax / m + giro * -ry / rr * .9; y = ay / m + giro * rx / rr * .9;
      if (rr > 520) { x -= rx / rr * 1.4; y -= ry / rr * 1.4; }
      const k = Math.hypot(x, y) || 1; x /= k; y /= k;
    }
    let esq = false; if (ASIS) for (const a of e.avisos) if (a.t < .2 && !a.visto && M.RTN.dentro(h, a)) { a.visto = 1; if (e.azar() < .75) esq = true; }
    M.paso(e, {x, y, esq});
  }
  const B = e.brecha;
  return {marca: B.marca, cae: e.fin ? B.L : 0, min: e.t / 60, bajas: e.bajas, dones: e.dones ? e.dones.tiene.length : 0};
}
const med = L => { const s = [...L].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const t0 = Date.now();
console.log(`\nLa Brecha · ${VECES} partidas por héroe · vida × ${R.BRECHA.vidaK} y daño × ${R.BRECHA.danoK} por oleada desde la ${M.RTBR.romano(R.BRECHA.lx)} · tope ${TOPE / 60} min\n`);
console.log("| Héroe | Marca (mediana) | Cae en la oleada | Minuto | Bajas |\n|---|---|---|---|---|");
for (const H of HEROES) {
  const L = []; for (let s = 0; s < VECES; s++) L.push(una(H, 3100 + s * 17));
  const cae = L.filter(r => r.cae), vivos = L.length - cae.length;
  console.log(`| ${H.n} | ${M.RTBR.romano(med(L.map(r => r.marca)))} | ${cae.length ? M.RTBR.romano(med(cae.map(r => r.cae))) : "—"}${vivos ? ` (${vivos} de ${L.length} siguen en pie)` : ""} | ${Math.round(med(L.map(r => r.min)))} | ${Math.round(med(L.map(r => r.bajas)))} |`);
}
console.log(`\nTiempo de cálculo: ${Math.round((Date.now() - t0) / 1000)} s.\n`);
