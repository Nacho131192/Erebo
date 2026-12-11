/* PRUEBA DE LA VIGILIA DEL MURO (2026-12-11). node tools/prueba-vigilia.mjs
   Rangos y pruebas de ascenso (nunca más de un rango por vigilia), órdenes, parte del día, ceniza, Intendencia, libro, Muro y trofeos;
   y que la Brecha con modificadores juega sin romperse. Diseño: docs/superpowers/specs/2026-12-11-muro-vigilia-design.md. */
import {motor} from "./motor-node.mjs";
const M = motor(), V = M.VIG, B = M.RTBR, D = V.D;
let mal = 0, bien = 0; const ok = (c, t) => { if (!c) { mal++; console.log("FALLO  " + t); } else { bien++; console.log("correcto  " + t); } };
const azar = M.azarDe(5);
/* un resumen de vigilia inventado: lo pedido y nada más */
const res = (o = {}) => Object.assign({marca: 0, oleada: 0, limpias: 0, mayores: 0, heraldos: 0, bajas: 0, t: 300, motivo: "caido", hogL: [], hogAlc: 0, furiaL: [], bombaL: [],
  vidaMin3: 1, acechMax: 0, sinFuria: 0, rapidas: 0, sinHoguera: 0, mayorSinCap: 0, mayorSinDano: 0, heraldoSeg: [], sumAbiertos: 0, sumATiempo: 0, consInicio: 4, prov: 0, provUsadas: 0, vm: {}}, o);
const lejos = res({marca: 100, oleada: 101, limpias: 100, mayores: 10, heraldos: 10, bajas: 5000, sinFuria: 100, rapidas: 10, sinHoguera: 100, mayorSinCap: 5, mayorSinDano: 5, heraldoSeg: [30], sumATiempo: 3, consInicio: 0});

/* ---------- 1 · rangos y pruebas ---------- */
ok(D.RANGOS.length === 8 && D.RANGOS[7].n === "Hermano de la Cerradura" && D.RANGOS[7].ord === 50, "siete rangos; el último pide 50 órdenes");
ok(D.RANGOS[7].prueba.ok(res({marca: 40})) && !D.RANGOS[7].prueba.ok(res({marca: 39})) && !D.RANGOS[7].prueba.ok(res({marca: 40, prov: 1})), "Hermano de la Cerradura: oleada XL sin provisiones");
{ const h = {}, hv = V.heroe(h);
  ok(V.ofrecePrueba(hv) === null, "un Forastero que no se ha presentado no tiene prueba");
  V.presenta(hv, azar);
  ok(hv.presentado && hv.abiertas.length === 3 && hv.prueba && hv.prueba.id === "p1" && !hv.prueba.aceptada, "al presentarse: tres órdenes y la prueba de Recluta, sin aceptar");
  const C = V.nuevo(); let inf = V.cierra(C, hv, res({marca: 3, oleada: 4, limpias: 3}), {clave: "a", heroe: "Kael", az: azar});
  ok(!inf.prueba && !hv.ascenso && hv.rango === 0, "una prueba SIN ACEPTAR no cuenta, aunque se haga");
  V.acepta(hv); inf = V.cierra(C, hv, lejos, {clave: "a", heroe: "Kael", az: azar});
  ok(inf.prueba && hv.ascenso === 1 && hv.rango === 0, "aceptada y cumplida: ascenso PENDIENTE hasta la sala");
  ok(!V.acepta(hv) && V.ofrecePrueba(hv) === null, "con un ascenso pendiente no hay prueba siguiente");
  inf = V.cierra(C, hv, lejos, {clave: "a", heroe: "Kael", az: azar});
  ok(hv.ascenso === 1 && !inf.prueba, "otra vigilia, aunque llegue a la oleada C, no sube más: sigue pendiente el rango I");
  ok(V.asciende(hv, azar) === 1 && hv.rango === 1 && !hv.ascenso, "en la sala, la ceremonia: Recluta");
  /* subir hasta el VII, de uno en uno; cada vigilia llega a la oleada C con todo hecho */
  let maxSalto = 0;
  for (let i = 0; i < 400 && hv.rango < 7; i++) { const antes = hv.rango; V.presenta(hv, azar); V.acepta(hv); V.cierra(C, hv, lejos, {clave: "a", heroe: "Kael", az: azar}); V.asciende(hv, azar); maxSalto = Math.max(maxSalto, hv.rango - antes); }
  ok(hv.rango === 7 && maxSalto === 1, "llegando siempre a la oleada C, nunca se sube más de un rango por vigilia (llega al VII)");
  ok(hv.ordenes >= 50, "para el VII hacen falta 50 órdenes (tiene " + hv.ordenes + ")");
}
{ const hv = V.heroe({}); hv.presentado = true; hv.rango = 2; hv.ordenes = 3; ok(V.ofrecePrueba(hv) === null, "Centinela con 3 órdenes: Orsen aún no da la prueba de Guardia (pide 4)");
  hv.ordenes = 4; ok(V.ofrecePrueba(hv).id === "p3", "con 4 órdenes, sí"); }

/* ---------- 2 · órdenes ---------- */
ok(D.ORDENES.length === 24 && [0, 1, 2, 3, 4, 5, 6, 7].every(r => D.ORDENES.filter(o => o.rango === r).length === 3), "24 órdenes, tres por rango");
{ const hv = V.heroe({}); hv.rango = 3; hv.presentado = true; V.reparte(hv, azar);
  ok(hv.abiertas.length === 3 && new Set(hv.abiertas).size === 3 && hv.abiertas.every(id => V.orden(id).rango <= 3) && hv.abiertas.some(id => V.orden(id).rango === 3), "tres órdenes distintas, de su rango o de debajo, al menos una de su rango");
  hv.abiertas = ["o1", "o2", "o4"]; const C = V.nuevo();
  const inf = V.cierra(C, hv, res({marca: 6, oleada: 7, limpias: 6, bajas: 120, motivo: "caido"}), {clave: "b", heroe: "Lira", az: azar});
  ok(inf.ordenes.map(o => o.id).join() === "o1,o2" && hv.ordenes === 2 && !hv.abiertas.includes("o1") && hv.abiertas.length === 3, "al caer cuentan las órdenes logradas (V y 100 abatidos), no la VIII; se reponen");
  ok(C.libro.ordenes.length === 2 && C.libro.cronica.ordenes === 2, "se apuntan en el libro"); }

/* ---------- 3 · el parte del día ---------- */
ok(V.parteDe("2026-12-11").id === V.parteDe("2026-12-11").id, "el mismo día, el mismo parte");
{ const S = new Set(); for (let d = 1; d <= 28; d++) S.add(V.parteDe("2027-02-" + ("0" + d).slice(-2)).id); ok(S.size >= 8, "en un mes salen partes distintos (" + S.size + ")"); }
ok(D.PARTES.length === 15, "quince partes");

/* ---------- 4 · ceniza ---------- */
{ const C = V.nuevo(), hv = V.heroe({}); hv.dia = "2026-12-11";
  let inf = V.cierra(C, hv, res({marca: 10, oleada: 10, limpias: 10, mayores: 1, heraldos: 1, motivo: "retirada"}), {clave: "c", fecha: "2026-12-11", az: azar});
  ok(inf.cenizaVig === 10 + 2 + 5, "retirada: 1 por oleada, 2 más por la mayor, 5 por el Heraldo (17)");
  inf = V.cierra(C, hv, res({marca: 10, oleada: 11, limpias: 10, mayores: 1, heraldos: 1, motivo: "caido"}), {clave: "c", fecha: "2026-12-11", az: azar});
  ok(inf.cenizaVig === 8, "al caer, la mitad hacia abajo (8)");
  inf = V.cierra(C, hv, res({marca: 10, oleada: 11, limpias: 10, mayores: 1, heraldos: 1, motivo: "caido", vm: {prov: {cuerda: 1}}}), {clave: "c", fecha: "2026-12-11", az: azar});
  ok(inf.cenizaVig === 12, "con la cuerda de relevo, el 75 % (12)");
  inf = V.cierra(C, hv, res({marca: 9, oleada: 9, limpias: 9, motivo: "retirada"}), {clave: "c", fecha: "2026-12-12", az: azar});
  ok(inf.primera === 3, "la primera vigilia del día da 1 de ceniza por cada tres oleadas (3)"); }

/* ---------- 5 · la Intendencia ---------- */
{ const C = V.nuevo(); C.ceniza = 100;
  ok(!V.compra(C, "hoguera", 0, 0).ok && V.puede(C, "hoguera", 0, 0).por === "rango", "sin rango no se compra");
  ok(V.compra(C, "hoguera", 1, 1).ok && C.fort.hoguera === 1 && C.ceniza === 85, "Hoguera mayor I por 15");
  ok(V.puede(C, "hoguera", 1, 1).por === "rango" && V.puede(C, "hoguera", 3, 3).ok, "el nivel II pide rango III");
  C.ceniza = 3; ok(V.puede(C, "carta", 0, 0).por === "ceniza", "sin ceniza no se compra");
  C.ceniza = 50; ok(V.compra(C, "carta", 0, 0).ok && C.prov.carta === 1, "las provisiones van al arcón");
  ok(V.compra(C, "llama-azul", 1, 1).ok && C.usa.llama === "llama-azul" && !V.compra(C, "llama-azul", 1, 1).ok, "un adorno se compra una vez y se lleva puesto");
  const m = V.mods(C, V.D.PARTES.find(p => p.id === "lena"), ["carta", "vendas"]);
  ok(m.hogR === 200 && m.hogCura === 0 && m.carta && m.activas.join() === "vendas" && m.llama === "llama-azul", "modificadores: hoguera mayor, pero con leña húmeda no cura; carta; vendas para la Z"); }

/* ---------- 6 · el libro, el Muro y los trofeos ---------- */
{ const C = V.lee(null, {heroes: {k: {heroe: "Viejo", ola: 7, t: 100, bajas: 50, fecha: "01-12-2026"}}, mejores: [{heroe: "Viejo", ola: 7, t: 100, bajas: 50, fecha: "01-12-2026"}]});
  ok(C.libro.heroes.k.ola === 7 && C.libro.mejores.length === 1, "el libro viejo de la Brecha se traslada");
  const hv = V.heroe({}); V.cierra(C, hv, res({marca: 12, oleada: 13, limpias: 12, heraldos: 1, bajas: 300, motivo: "caido"}), {clave: "k", heroe: "Viejo", fecha: "2026-12-11", az: azar});
  ok(C.libro.heroes.k.ola === 12 && C.libro.mejores[0].ola === 12, "marca nueva");
  ok(C.libro.memorial.length === 1 && C.libro.memorial[0].ola === 13, "la caída queda en el memorial");
  ok(C.libro.trofeos.sangre && C.libro.trofeos.mascara && C.pendiente.trofeos.includes("mascara"), "trofeos: primera sangre y la máscara (que cuelga en la pared)");
  C.libro.cronica.acum = 45; const inf = V.cierra(C, hv, res({marca: 6, oleada: 6, limpias: 6, motivo: "retirada"}), {clave: "k", fecha: "2026-12-11", az: azar});
  ok(inf.etapa === 1 && C.pendiente.etapa === 1 && V.etapa(C.libro.cronica.acum) === 1, "con 50 oleadas acumuladas el Muro queda «Apuntalado»");
  ok(V.racha(["2026-12-05", "2026-12-06", "2026-12-07", "2026-12-09"]) === 1 && V.racha(["2026-12-05", "2026-12-06", "2026-12-07"]) === 3, "días seguidos de vigilia"); }

/* ---------- 7 · la Brecha con modificadores ---------- */
{ const C = V.nuevo(); for (const f of D.FORT) C.fort[f.id] = f.L.length;
  const vm = V.mods(C, D.PARTES.find(p => p.id === "porton"), ["carta", "brea", "cuerno"]);
  B.prepara(vm); const e = M.partida({semilla: 9, mapa: "brecha", auto: true}); e.heroe.hp = e.heroe.hpMax = 1e6;
  ok(e.brecha.vm.porton === 10 && e.donesN === 4 && e.brecha.act.length === 2, "la partida recibe el parte, las fortificaciones y las provisiones de Z y X");
  let sur = 0; const visto = new Set();
  for (let i = 0; i < 30 * 400 && !e.fin && e.brecha.L < 6; i++) {
    if (e.dones && e.dones.oferta) M.RTO.elige(e, e.dones.oferta[0]); if (e.brecha.campana) B.campana(e, true);
    M.paso(e, i === 30 * 40 ? {hab: 30} : i === 30 * 41 ? {hab: 31} : {});
    for (const b of e.borrados) if (!visto.has(b)) { visto.add(b); if (b.y > 2500) sur++; } }
  ok(e.brecha.L >= 6 && !e.fin, "con todo comprado se juega hasta la oleada VI sin romperse (oleada " + e.brecha.L + ")");
  ok(sur === 0, "con el portón atrancado nadie entra por el sur antes de la X");
  ok(e.brecha.act[0].usada && e.brecha.act[1].usada, "la Z y la X gastan sus provisiones");
  const r = B.resumen(e); ok(r && r.prov === 3 && r.oleada >= 6 && r.motivo === "", "el resumen sale de la partida (tres provisiones, oleada " + r.oleada + ")"); }
{ B.prepara(null); const e = M.partida({semilla: 9, mapa: "brecha", auto: false});
  ok(e.brecha.vm && !Object.keys(e.brecha.vm).length && e.donesN == null, "sin vigilia, la Brecha de siempre (sin modificadores)"); }

console.log(mal ? `\n${mal} FALLOS de ${mal + bien}` : `\nTodo correcto (${bien} comprobaciones)`);
process.exit(mal ? 1 : 0);
