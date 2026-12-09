/* Reajuste de ataques de las armas (2026-12-09, Nacho). Uso: node tools/armas-escalera.js src/template/equipo-data.json [--prueba]
   Norma: tier 0 = 1 ataque (iniciales y armas de tier 0 del catálogo); tier 1 = 2, tier 2 = 3… Las de los tiers 1-5 tenían la escalera
   del 2026-12-02 (una mano: T1 A3 … T5 A7; a distancia −1; dos manos +2), así que la nueva es UN ATAQUE MENOS (mínimo 1), salvo el tier 1.
   Con Explosión(X) no se toca: ya tenían pocos ataques a propósito (cada impacto alcanza a varios).
   Las de tier 1 o más que se quedan con 1 ataque y sin penetración ganan PA(1), para que siempre superen al arma inicial.
   Penetración y reglas, sin tocar. Escribe en la consola el antes y el después de cada arma. */
const fs=require("fs"),f=process.argv[2],prueba=process.argv.includes("--prueba");
const txt=fs.readFileSync(f,"utf8"),D=JSON.parse(txt);
if(JSON.stringify(D)!==txt.trim())console.warn("Aviso: el archivo no estaba en una sola línea; se reescribe compacto.");
const A=p=>+((p.match(/\bA(\d+)/)||[0,0])[1]);
const ponA=(p,n)=>p.replace(/\bA\d+/,"A"+n);
const cambios=[];
function ajusta(sec,n,w){const p0=w.p||"";if(!/\bA\d+/.test(p0))return;let p=p0;const t=w.t|0;
 if(sec==="iniciales"||t===0)p=ponA(p,1);
 /* El tier 1 ya venía por debajo de la escalera (media 2,2, no 3): solo baja la de 4 ataques, y su media queda en 2 */
 else if(!/Explosi/.test(p)){p=ponA(p,t===1?(A(p)>=4?A(p)-1:A(p)):Math.max(1,A(p)-1));
  if(A(p)===1&&!/\bPA\(\d+\)/.test(p))p=p.replace(/\bA1\b/,"A1, PA(1)")}
 if(p!==p0){cambios.push([sec,t,n,p0,p]);w.p=p}}
for(const sec of ["armas","iniciales"])for(const n in D[sec])ajusta(sec,n,D[sec][n]);
for(const c of cambios)console.log(`${c[0].padEnd(9)} T${c[1]}  ${c[2].padEnd(32)} ${c[3].padEnd(46)} → ${c[4]}`);
console.log(`\n${cambios.length} armas cambiadas.`);
if(!prueba)fs.writeFileSync(f,JSON.stringify(D));
