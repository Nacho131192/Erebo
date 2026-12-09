/* Precios de armaduras, escudos y accesorios (2026-12-09, Nacho: «un poquito todo más alto, está todo bastante barato»).
   Uso: node tools/equipo-precios.js src/template/equipo-data.json [--prueba]
   Como tools/armas-precios.js: el precio de cada pieza × el factor de su tier, redondeado a 5 (se mantiene el orden dentro de cada tier).
   Los tiers bajos suben más: eran los que se compraban con una sola salida. Las armaduras ya eran caras y suben menos. */
const fs=require("fs"),f=process.argv[2],prueba=process.argv.includes("--prueba");
const D=JSON.parse(fs.readFileSync(f,"utf8"));
const K={armaduras:{1:1.5,2:1.4,3:1.3,4:1.25,5:1.2},escudos:{1:2,2:1.6,3:1.4,4:1.25,5:1.2},accesorios:{1:2,2:1.6,3:1.4,4:1.25,5:1.2}};
for(const c in K){const por={};
 for(const it of Object.values(D[c])){if(!it["g$"]||!K[c][it.t])continue;const g0=parseInt(it["g$"],10),g=Math.round(g0*K[c][it.t]/5)*5;it["g$"]=g+" g";(por[it.t]=por[it.t]||[]).push([g0,g])}
 console.log(c);for(const t in por){const a=por[t].map(x=>x[1]).sort((x,y)=>x-y),b=por[t].map(x=>x[0]).sort((x,y)=>x-y);
  console.log(`  T${t}: ${b[0]}-${b[b.length-1]} (mediana ${b[b.length>>1]}) → ${a[0]}-${a[a.length-1]} (mediana ${a[a.length>>1]})`)}}
if(!prueba)fs.writeFileSync(f,JSON.stringify(D));
