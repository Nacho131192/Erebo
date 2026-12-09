/* Reajuste de armaduras y escudos (2026-12-09, Nacho). PROPUESTA: con --prueba solo enseña la tabla, sin escribir.
   Uso: node tools/armaduras-escalera.js src/template/equipo-data.json [--prueba]
   Se conservan los nombres, el tipo (Ligera, Media, Pesada, Mística) y las reglas especiales de cada pieza; se rehacen la Defensa,
   la Vida extra, el Poder extra, el peso y las clases que pueden llevarla, según el tipo y el tier. */
const fs=require("fs"),f=process.argv[2],prueba=process.argv.includes("--prueba");
const D=JSON.parse(fs.readFileSync(f,"utf8"));
/* ---- armaduras ---- */
const CL={
 Ligera:["Pícaro","Explorador","Bardo","Monje","Druida","Brujo","Bárbaro","Guerrero","Paladín","Clérigo"],
 Media:["Bárbaro","Guerrero","Paladín","Clérigo","Explorador","Druida"],
 Pesada:["Guerrero","Paladín","Bárbaro","Clérigo"],
 Mística:["Mago","Hechicero","Brujo","Monje","Druida","Bardo"]};
/* [Defensa, Vida extra, Poder extra] por tier 1-5 */
const AR={Ligera:[[1,0,0],[1,0,0],[2,0,0],[2,0,0],[3,0,0]],
 Media:[[1,1,0],[2,1,0],[2,2,0],[3,2,0],[3,3,0]],
 Pesada:[[2,2,0],[2,3,0],[3,4,0],[3,5,0],[4,6,0]],
 Mística:[[0,0,1],[0,0,1],[0,0,2],[1,0,2],[1,0,3]]};
/* lo que se quita y se vuelve a poner: Defensa (en cualquier forma), peso, Vida y Poder extra */
const FUERA=/^(Defensa\(\d+\).*|Pesado|Muy pesado|Vida extra\(\d+\)|Poder extra\(\d+\))$/;
const toks=p=>p.split(/,\s*/).filter(Boolean);
function armadura(n,it){const t=it.t,tipo=it.tipo;let[d,v,pw]=AR[tipo][t-1];const muy=tipo==="Pesada"&&/Muy pesado/.test(it.p);
 if(muy){d+=1;v+=2}   /* la placa más fuerte de cada tier: más Defensa y Vida, a cambio de Muy pesado */
 const R=toks(it.p).filter(x=>!FUERA.test(x)),L=[];
 if(d)L.push(`Defensa(${d})`);if(v)L.push(`Vida extra(${v})`);if(pw)L.push(`Poder extra(${pw})`);
 if(tipo==="Pesada")L.push(muy?"Muy pesado":"Pesado");
 return{p:L.concat(R).join(", "),c:CL[tipo]}}
/* ---- escudos ---- */
const tipoEsc=n=>/Broquel|Rodela/i.test(n)?"pequeño":/Pavés|torre|grande|largo|almena|Bastión/i.test(n)?"grande":"mediano";
const CE={pequeño:["Pícaro","Bardo","Brujo","Explorador","Bárbaro","Guerrero","Paladín","Clérigo","Druida"],
 mediano:["Guerrero","Paladín","Clérigo","Bárbaro","Explorador","Druida"],
 grande:["Guerrero","Paladín","Clérigo"]};
/* pequeño: [Parada, Defensa] · mediano y grande: [Defensa, Vida extra] */
const ES={pequeño:[[1,0],[1,0],[2,1],[2,1],[3,1]],mediano:[[1,0],[1,0],[2,1],[2,1],[2,2]],grande:[[1,1],[2,1],[2,2],[3,2],[3,3]]};
const FUERAE=/^(Defensa\(\d+\).*|Pesado|Muy pesado|Vida extra\(\d+\)|Parada\(\d+\))$/;
function escudo(n,it){const t=it.t,k=tipoEsc(n),[a,b]=ES[k][t-1],R=toks(it.p).filter(x=>!FUERAE.test(x)),L=[];
 if(k==="pequeño"){L.push(`Parada(${a})`);if(b)L.push(`Defensa(${b})`)}else{L.push(`Defensa(${a})`);if(b)L.push(`Vida extra(${b})`)}
 if(k==="grande")L.push("Pesado");
 const c=t===5&&it.c&&it.c.length<CE[k].length?it.c:CE[k];   /* las legendarias de tier V hechas para unas clases conservan su lista */
 return{p:L.concat(R).join(", "),c,k}}
/* ---- aplicar / enseñar ---- */
const out=[];
for(const[n,it]of Object.entries(D.armaduras)){const r=armadura(n,it);out.push(["armadura",it.tipo,it.t,n,it.p,r.p,(it.c||[]).join("/"),r.c.join("/")]);if(!prueba){it.p=r.p;it.c=r.c}}
for(const[n,it]of Object.entries(D.escudos)){const r=escudo(n,it);out.push(["escudo",r.k,it.t,n,it.p,r.p,(it.c||[]).join("/"),r.c.join("/")]);if(!prueba){it.p=r.p;it.c=r.c}}
out.sort((a,b)=>a[0].localeCompare(b[0])||a[1].localeCompare(b[1])||a[2]-b[2]);
for(const o of out)console.log(`${o[0]}\t${o[1]}\tT${o[2]}\t${o[3]}\t${o[4]}\t${o[5]}`);
if(!prueba)fs.writeFileSync(f,JSON.stringify(D));
