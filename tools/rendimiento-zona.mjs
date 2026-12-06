/* Mide cuánto tarda un paso de lógica del motor en una zona generada de 18 × 10 con el tope de Borrados vivos (200).
   Creado el 2026-12-06. Uso: node tools/rendimiento-zona.mjs [semilla=7] [segundos=40]. El motor da 30 pasos por segundo: cada paso tiene 33 ms. */
import {motor} from "./motor-node.mjs";
const M = motor(), s = +(process.argv[2] || 7), seg = +(process.argv[3] || 40);
for (const id of ["ruinas-prueba", "zona"]) {
  let mapa = id;
  if (id === "zona") { const z = M.RTG.genera(s); M.RTM.MAPAS.push(z); mapa = z.id; }
  const est = M.partida({semilla: s, mapa, auto: true, encargos: ["capataces", "vigia", "hongos"]});
  est.heroe.hp = est.heroe.hpMax = 1e9;   /* que no caiga: lo que se mide es el coste con la pantalla llena */
  const t0 = performance.now(); let peor = 0, vivos = 0, n = 0;
  for (let p = 0; p < seg * M.PASOS && !est.fin; p++) {
    if (p % 30 === 0) M.RTI.horda(est, 40);
    const a = performance.now(); M.paso(est, {x: Math.sin(p / 90), y: Math.cos(p / 130)}); const d = performance.now() - a;
    if (p > 60) peor = Math.max(peor, d); vivos = Math.max(vivos, est.borrados.filter(b => !b.muerto).length); n++;
  }
  console.log(id.padEnd(14), "tamaño", est.mapa.tam.join("×"), "· muros", est.mapa.muros.length, "· rocas", est.deco.length,
    "· vivos máx", vivos, "· media", ((performance.now() - t0) / n).toFixed(2), "ms/paso · peor", peor.toFixed(1), "ms");
}
