/* Precios de las armas (2026-12-09, Nacho: «10 de oro, 5 de oro… con una partida ya pueden comprar 3 o 4 armas»).
   Uso: node tools/armas-precios.js src/template/equipo-data.json [--prueba]
   Multiplica el precio de cada arma de tienda (sección «armas», con «g$») por el factor de su tier y redondea a 5. Así se mantiene el
   orden dentro de cada tier (las mejores siguen siendo las más caras) y casi no se pisan los tiers.
   Una salida da unos 100-200 de oro (expedición + encargos del Filo): ahora llega para un arma de tier 1 o 2, no para diez.
   Antes → ahora (medianas): T1 10 → 50 · T2 35 → 105 · T3 70 → 155 · T4 105 → 200 · T5 200 → 320. */
const fs=require("fs"),f=process.argv[2],prueba=process.argv.includes("--prueba");
const D=JSON.parse(fs.readFileSync(f,"utf8"));
const K={1:5,2:3,3:2.2,4:1.9,5:1.6};
const por={};
for(const[n,it]of Object.entries(D.armas)){if(!it["g$"]||!K[it.t])continue;const g0=parseInt(it["g$"],10),g=Math.max(5,Math.round(g0*K[it.t]/5)*5);
 it["g$"]=g+" g";(por[it.t]=por[it.t]||[]).push([g0,g])}
for(const t in por){const a=por[t].map(x=>x[1]).sort((x,y)=>x-y),b=por[t].map(x=>x[0]).sort((x,y)=>x-y);
 console.log(`T${t}: ${b[0]}-${b[b.length-1]} (mediana ${b[b.length>>1]}) → ${a[0]}-${a[a.length-1]} (mediana ${a[a.length>>1]})`)}
if(!prueba)fs.writeFileSync(f,JSON.stringify(D));
