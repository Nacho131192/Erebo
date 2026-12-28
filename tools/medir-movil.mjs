/* MEDIR EN UN TELÉFONO (2026-12-27). Abre el juego de verdad con pantalla de móvil y el procesador frenado, y dice cuánto tarda en cargar, a cuántos
   fotogramas por segundo van el pueblo y el combate (con un piloto que juega solo) y cuánta memoria ocupan las imágenes y la música.
   Uso: node tools/medir-movil.mjs [freno] [ANCHOxALTO] [densidad]     por defecto: 4 844x390 3   (freno 4 ≈ un teléfono medio; 6 ≈ uno modesto)
   OJO: el Chromium sin pantalla pinta sin tarjeta gráfica, así que las cifras son pesimistas y sirven para COMPARAR un cambio con otro, no como la
   velocidad real de un teléfono. Qué se midió y qué se arregló con esto: docs/notas/rendimiento-moviles.md. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {createRequire} from "node:module";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), req = createRequire(import.meta.url);
let chromium; try { ({chromium} = req("playwright")); } catch (e) { try { ({chromium} = await import("playwright")); } catch (x) { console.log("Falta Playwright: npm i -D playwright (es gratis)."); process.exit(2); } }
const TIPO = {html: "text/html", js: "text/javascript", css: "text/css", png: "image/png", jpg: "image/jpeg", webp: "image/webp", svg: "image/svg+xml", mp3: "audio/mpeg", json: "application/json", woff2: "font/woff2"};
const LANZA = process.env.CHROMIUM ? {executablePath: process.env.CHROMIUM} : {};
const HEROE={name:"Prueba",raza:"Humano",prof:"Paladín",fig:"paladin",nivel:8,cal:4,def:4,hp:12,hpMax:12,pw:2,pwMax:2,gold:100,st:[],art:"diez/paladin",img:"img/heroes/diez/paladin-busto.png",c:0,sk:[{g:"equipo",n:"Espada del coro",k:"A10",d:""}]};
/* op: {vp:[w,h], dsf, freno, guardado, ancla, tactil} */
async function abre(op={}){const red=[];
 const s=http.createServer((q,r)=>{const u=decodeURIComponent(new URL(q.url,"http://x").pathname),f=path.join(RAIZ,u);if(!f.startsWith(RAIZ)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}const n=fs.statSync(f).size;red.push([u.replace("/src/",""),n]);r.writeHead(200,{"content-type":TIPO[f.split(".").pop()]||"application/octet-stream","content-length":n});fs.createReadStream(f).pipe(r)});await new Promise(k=>s.listen(0,k));
 const vp=op.vp||[844,390],tac=op.tactil!==false,b=await chromium.launch(LANZA),c=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:op.dsf||3,hasTouch:tac,isMobile:tac}),p=await c.newPage(),er=[];
 p.on("pageerror",e=>er.push(e.message));
 await c.route(u=>!u.href.startsWith("http://localhost"),r=>r.abort());
 await p.addInitScript(g=>{try{if(!sessionStorage.getItem("ya")){sessionStorage.setItem("ya",1);localStorage.setItem("psn-heroes-seed","5");for(const k in g)localStorage.setItem(k,typeof g[k]==="string"?g[k]:JSON.stringify(g[k]))}}catch(e){}
  /* cuenta fotogramas: cada cuánto llega uno */
  window.__f={d:[],on:false,u:0,go(){this.d=[];this.on=true;this.u=0;const t=x=>{if(!this.on)return;if(this.u)this.d.push(x-this.u);this.u=x;requestAnimationFrame(t)};requestAnimationFrame(t)},
   fin(){this.on=false;const d=this.d.slice().sort((a,b)=>a-b),n=d.length||1,s=d.reduce((a,b)=>a+b,0);return{n:d.length,fps:+(1000*d.length/(s||1)).toFixed(1),media:+(s/n).toFixed(1),p50:+(d[Math.floor(n*.5)]||0).toFixed(1),p95:+(d[Math.floor(n*.95)]||0).toFixed(1),peor:+(d[n-1]||0).toFixed(1),largos:d.filter(x=>x>50).length}}}},
  Object.assign({"psn-rt-v1":{son:false,visto:255}},op.guardado||{}));
 const cdp=await c.newCDPSession(p);await cdp.send("Performance.enable");if(op.freno)await cdp.send("Emulation.setCPUThrottlingRate",{rate:op.freno});
 const t0=Date.now();await p.goto(`http://localhost:${s.address().port}/src/pueblo-sin-nombre.html`+(tac?"?marco=1":"")+(op.ancla||""));await p.waitForFunction(()=>typeof EXPED!=="undefined"&&typeof NAV==="function",null,{timeout:120000});const listo=Date.now()-t0;
 const met=async()=>{const m=(await cdp.send("Performance.getMetrics")).metrics,o={};for(const x of m)o[x.name]=x.value;return o};
 return{p,b,c,cdp,er,red,listo,met,W:ms=>p.waitForTimeout(ms),E:(f,a)=>p.evaluate(f,a),
  mide:async(ms)=>{await p.evaluate(()=>__f.go());await p.waitForTimeout(ms);return p.evaluate(()=>__f.fin())},
  fin:async()=>{await b.close();s.close()}}}
/* de la Puerta a la zona, y un piloto que juega solo (los mismos que la prueba de humo) */
async function sale(A){const p=A.p;await p.evaluate(()=>NAV("exped"));await p.waitForFunction(()=>!!document.querySelector('[data-ru="cruza"]')||!!document.querySelector("#exped .ruHer"),null,{timeout:60000});await p.evaluate(()=>{const h=document.querySelector("#exped .ruHer");if(h&&!document.querySelector('[data-ru="cruza"]'))h.click()});await p.waitForSelector('[data-ru="cruza"]',{timeout:60000});await p.waitForTimeout(400);await p.click('[data-ru="cruza"]');
 await p.waitForFunction(()=>!!RT.est()||!!document.querySelector("#intro .inSalta"),null,{timeout:120000});await p.evaluate(()=>{const b=document.querySelector("#intro .inSalta");if(b)b.click()});await p.waitForFunction(()=>!!RT.est(),null,{timeout:120000})}
const piloto=p=>p.evaluate(()=>{window.__p=setInterval(()=>{const e=RT.est();if(!e||e.fin)return;const h=e.heroe;if(RT.enPausa()){if(RT.motivo()==="don"){const b=document.querySelector("#exped .rtDon");if(b)b.click()}else if(RT.motivo()==="dialogo"){const b=document.querySelector("#exped .rtDlg button,#exped [data-rt='sigue']");if(b)b.click()}return}
 let n=null,d=1e9;for(const b of e.borrados){if(b.muerto||b.nace>0)continue;const q=Math.hypot(b.x-h.x,b.y-h.y)-b.r;if(q<d){d=q;n=b}}if(!n)return RT.palanca(1,.2);
 const l=Math.hypot(n.x-h.x,n.y-h.y)||1,dx=(n.x-h.x)/l,dy=(n.y-h.y)/l,s=d>26?1:-.3;RT.palanca((dx*s-dy*.4)/1.1,(dy*s+dx*.4)/1.1);for(let i=0;i<4;i++)RT.habil(i)},90)});

const freno=+(process.argv[2]||4),vp=(process.argv[3]||"844x390").split("x").map(Number),dsf=+(process.argv[4]||3);
const A=await abre({freno,vp,dsf,guardado:{"psn-heroes-v1":[HEROE]},ancla:"&sinintro"}),{p,W,E}=A;
const m0=await A.met();console.log(`== freno ×${freno} · ${vp.join("×")} @${dsf}`);
console.log("carga: listo en",A.listo,"ms · script",(m0.ScriptDuration*1000|0),"ms · estilo+maqueta",((m0.RecalcStyleDuration+m0.LayoutDuration)*1000|0),"ms · memoria JS",(m0.JSHeapUsedSize/1e6).toFixed(1),"MB · peticiones",A.red.length,"·",(A.red.reduce((a,x)=>a+x[1],0)/1e6).toFixed(2),"MB");
await W(1500);const pesos=A.red.slice().sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>x[0]+" "+(x[1]/1024|0)+"KB").join(" · ");console.log("lo que más pesa al abrir:",pesos);
const r={};
r.mapa=await A.mide(4000);
for(const v of ["tab","tienda","herreria","filo"]){await E(v=>NAV(v),v);await W(1200);r[v]=await A.mide(3500)}
await E(()=>{NAV("hub")});await W(800);await E(()=>CAB.menu());await W(600);r.menu=await A.mide(3000);await E(()=>CAB.cierra());
for(const k in r)console.log(k.padEnd(9),JSON.stringify(r[k]));
const n1=A.red.length;await sale(A);await E(()=>{});await p.waitForFunction(()=>!RT.enPausa(),null,{timeout:120000}).catch(()=>{});await W(800);await piloto(p);
const c1=await A.mide(12000);console.log("combate 1",JSON.stringify(c1),"· vivos",await E(()=>RT.est().borrados.filter(b=>!b.muerto).length),"· lienzo",await E(()=>{const c=document.querySelector("#exped .exCv");return c.width+"×"+c.height}));
const c2=await A.mide(12000);console.log("combate 2",JSON.stringify(c2),"· vivos",await E(()=>RT.est().borrados.filter(b=>!b.muerto).length),"· bajas",await E(()=>RT.est().bajas));
const m1=await A.met();console.log("memoria JS",(m1.JSHeapUsedSize/1e6).toFixed(1),"MB · nodos",m1.Nodes,"· peticiones de la misión",A.red.length-n1,"·",(A.red.slice(n1).reduce((a,x)=>a+x[1],0)/1e6).toFixed(2),"MB");
console.log("imágenes de la partida abiertas:",JSON.stringify(await E(()=>RTP.memoria())),"· música guardada:",JSON.stringify(await E(()=>{const d=SON.depura();return{pistas:d.guardadas.length,mb:d.mb,justo:d.justo}})));
console.log("errores",A.er);await A.fin();
