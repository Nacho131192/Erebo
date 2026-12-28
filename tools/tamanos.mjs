/* REPASO DE TAMAÑOS (2026-12-27). Recorre las 33 pantallas del juego (el mapa, la bolsa, el menú, los siete interiores y sus hojas, la Puerta, el
   combate, la pausa, la Brecha y el estreno) en cada tamaño que se le pida y dice, de cada una: qué se sale de la pantalla o queda cortado o tapado,
   qué botones son pequeños para el dedo y qué letras bajan de 12,5 px en un teléfono (11 con ratón).
   Uso: node tools/tamanos.mjs [ANCHOxALTO[t] ...] [--fotos carpeta]     la «t» es «con el dedo» (teléfono o tableta). Sin tamaños, repasa los 19 de la casa.
   No es una prueba que falle: es un informe para leer (muchos avisos son a sabiendas; lo que debe cumplirse siempre está en el grupo «movil» de humo.mjs).
   Lo que se encontró y lo que queda por hacer: docs/notas/rendimiento-moviles.md. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {createRequire} from "node:module";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), req = createRequire(import.meta.url);
let chromium; try { ({chromium} = req("playwright")); } catch (e) { try { ({chromium} = await import("playwright")); } catch (x) { console.log("Falta Playwright: npm i -D playwright (es gratis)."); process.exit(2); } }
const TIPO = {html: "text/html", js: "text/javascript", css: "text/css", png: "image/png", jpg: "image/jpeg", webp: "image/webp", svg: "image/svg+xml", mp3: "audio/mpeg", json: "application/json", woff2: "font/woff2"};
const LANZA = process.env.CHROMIUM ? {executablePath: process.env.CHROMIUM} : {};
const args = process.argv.slice(2), iF = args.indexOf("--fotos"), FOTOS = iF >= 0 ? args.splice(iF, 2)[1] : "";
const CASA = ["640x300t", "667x320t", "740x340t", "800x360t", "844x390t", "932x430t", "1024x768t", "768x1024t", "1180x820t", "820x1180t", "1024x600", "1280x720", "1366x768", "1536x864", "1920x1080", "2560x1440", "3440x1440", "800x900", "600x800"];
const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, {"content-type": TIPO[f.split(".").pop()] || "application/octet-stream"}); fs.createReadStream(f).pipe(r); });
await new Promise(k => srv.listen(0, k)); const URL0 = `http://localhost:${srv.address().port}/src/pueblo-sin-nombre.html`;
const nav = await chromium.launch(LANZA);
const H=(name,fig,prof,nivel,extra)=>Object.assign({name,raza:"Humano",prof,fig,nivel,cal:4,def:4,hp:12,hpMax:12,pw:2,pwMax:2,st:[],art:"diez/"+fig,img:"img/heroes/diez/"+fig+"-busto.png",c:0,sk:[{g:"equipo",n:"Espada del coro",k:"A10",d:""}]},extra||{});
/* LA REVISIÓN de una pantalla: lo que se sale, lo que queda cortado o pisado, las letras pequeñas y lo que no se puede tocar. raiz: dónde mirar */
const REVISA=(sel,tactil)=>{const W=innerWidth,Hh=innerHeight,R0=sel?document.querySelector(sel):document.body,F=[];if(!R0)return["no está "+sel];
 const vis=e=>{if(!e.isConnected)return false;const s=getComputedStyle(e);if(s.display==="none"||s.visibility==="hidden"||+s.opacity<.05)return false;for(let p=e.parentElement;p;p=p.parentElement){const q=getComputedStyle(p);if(q.display==="none"||q.visibility==="hidden"||+q.opacity<.05||p.hidden)return false}const r=e.getBoundingClientRect();return r.width>1&&r.height>1};
 const rueda=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(/(auto|scroll)/.test(s.overflowY+s.overflowX)&&(p.scrollHeight>p.clientHeight+2||p.scrollWidth>p.clientWidth+2))return p}return null};
 const nom=e=>(e.id?"#"+e.id:"")+(e.className&&typeof e.className==="string"?"."+e.className.trim().split(/\s+/).slice(0,2).join("."):e.tagName.toLowerCase())+(e.textContent&&e.textContent.trim()?" «"+e.textContent.trim().replace(/\s+/g," ").slice(0,22)+"»":"");
 if(document.documentElement.scrollWidth>W+1)F.push("DESBORDA a lo ancho: "+document.documentElement.scrollWidth+" > "+W);
 const tapado=e=>{const r=e.getBoundingClientRect(),x=Math.min(W-1,Math.max(0,r.left+r.width/2)),y=Math.min(Hh-1,Math.max(0,r.top+r.height/2)),t=document.elementFromPoint(x,y);return t&&t!==e&&!e.contains(t)&&!t.contains(e)?t:null};
 const I=[...R0.querySelectorAll('button,a[href],input,select,textarea,[role="button"],[role="tab"],[role="slider"],[role="checkbox"],[tabindex]:not([tabindex="-1"])')].filter(vis),peq=[],fuera=[],cort=[],tap=[];
 for(const e of I){if(e.disabled)continue;const r=e.getBoundingClientRect(),sc=rueda(e);
  if(r.right<1||r.bottom<1||r.left>W-1||r.top>Hh-1){if(!sc)fuera.push(nom(e));continue}
  if(!sc&&(r.left<-3||r.top<-3||r.right>W+3||r.bottom>Hh+3))cort.push(nom(e)+" ["+[r.left,r.top,r.right,r.bottom].map(Math.round)+"]");
  if(tactil&&r.width<30&&r.height<30)peq.push(nom(e)+" "+Math.round(r.width)+"×"+Math.round(r.height));else if(tactil&&Math.min(r.width,r.height)<24)peq.push(nom(e)+" "+Math.round(r.width)+"×"+Math.round(r.height));
  if(!sc){const t=tapado(e);if(t&&R0.contains(t)&&!/Velo|veil/.test(t.className||""))tap.push(nom(e)+" ← "+nom(t).slice(0,40))}}
 if(fuera.length)F.push("FUERA de pantalla ("+fuera.length+"): "+fuera.slice(0,4).join(" · "));if(cort.length)F.push("CORTADO por el borde ("+cort.length+"): "+cort.slice(0,4).join(" · "));
 if(tap.length)F.push("TAPADO ("+tap.length+"): "+tap.slice(0,4).join(" · "));if(peq.length)F.push("PEQUEÑO para el dedo ("+peq.length+"): "+peq.slice(0,5).join(" · "));
 /* letras: tamaño real en pantalla */
 const min=tactil?12.3:11,L=[];let n=0,tot=0;const tw=document.createTreeWalker(R0,NodeFilter.SHOW_TEXT);for(let t=tw.nextNode();t;t=tw.nextNode()){if(!t.textContent.trim())continue;const e=t.parentElement;if(!e||!vis(e)||e.closest("svg"))continue;const r=e.getBoundingClientRect();if(r.bottom<0||r.top>Hh||r.right<0||r.left>W)continue;const k=e.offsetWidth?r.width/e.offsetWidth:1,f=parseFloat(getComputedStyle(e).fontSize)*k;tot++;if(f<min){n++;L.push([f,nom(e)])}}
 if(n){L.sort((a,b)=>a[0]-b[0]);F.push("LETRA pequeña: "+n+" de "+tot+" textos por debajo de "+min+" px; la menor "+L[0][0].toFixed(1)+" px en "+L[0][1]+(L[1]?" · "+L[1][0].toFixed(1)+" "+L[1][1]:""))}
 /* texto que no cabe en su caja */
 const cortados=[...R0.querySelectorAll("*")].filter(e=>{if(!vis(e)||!e.textContent.trim()||e.children.length>3)return false;const s=getComputedStyle(e);return/(hidden|clip)/.test(s.overflowX)&&s.textOverflow!=="ellipsis"&&e.scrollWidth>e.clientWidth+3&&s.whiteSpace==="nowrap"}).map(nom);
 if(cortados.length)F.push("TEXTO que no cabe ("+cortados.length+"): "+cortados.slice(0,3).join(" · "));
 return F};

async function repasa(talla){const tac=/t$/.test(talla),[w,h]=talla.replace("t","").split("x").map(Number),marco=tac&&Math.min(w,h)<=1100,nombre=talla;if(FOTOS)fs.mkdirSync(path.join(FOTOS,nombre),{recursive:true});
const G={"psn-heroes-v1":[H("Aldric","paladin","Paladín",7,{gold:640,mat:{ling:7,ascua:4,esq:2},bag:[{n:"Espada corta"},{n:"Gambesón"},{n:"Poción de vida"}]}),H("Ilvane","elfa","Explorador",4,{gold:180}),H("Serah","mago","Mago",1,{gold:60})],"psn-rt-v1":{son:false,visto:255}};
const R=[];let p,c;
async function abre(guardado,ancla){c=await nav.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:tac,isMobile:tac});p=await c.newPage();p.er=[];p.on("pageerror",e=>p.er.push(e.message));
 await c.route(u=>!u.href.startsWith("http://localhost"),r=>r.abort());
 await p.addInitScript(g=>{try{if(!sessionStorage.getItem("ya")){sessionStorage.setItem("ya",1);localStorage.setItem("psn-heroes-seed","5");for(const k in g)localStorage.setItem(k,typeof g[k]==="string"?g[k]:JSON.stringify(g[k]))}}catch(e){}},guardado);
 await p.goto(URL0+(marco?"?marco=1":"")+(ancla?(marco?"&":"?")+ancla:""));await p.waitForFunction(()=>typeof EXPED!=="undefined"&&typeof NAV==="function");await p.waitForTimeout(700)}
const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
const pulsa=sel=>E(sel=>{const e=document.querySelector(sel);if(!e)return false;e.dispatchEvent(new MouseEvent("click",{bubbles:true}));return true},sel);
async function mira(pantalla,sel){await E(()=>{document.activeElement&&document.activeElement.blur&&document.activeElement.blur()});const F=await p.evaluate(`(${REVISA.toString()})(${JSON.stringify(sel||"")},${tac})`);R.push({pantalla,F});if(FOTOS)await p.screenshot({path:path.join(FOTOS,nombre,String(R.length).padStart(2,"0")+"-"+pantalla.replace(/[^a-z0-9]+/gi,"-")+".jpg"),type:"jpeg",quality:70})}
const paso=async(n,f)=>{try{await f()}catch(e){R.push({pantalla:n,F:["NO SE PUDO REVISAR: "+String(e.message).split("\n")[0].slice(0,140)]})}};
/* ---- con partida ---- */
await abre(G,"sinintro");
await paso("mapa",async()=>{await mira("mapa","#hub")});
await paso("bolsa abierta",async()=>{await pulsa('#cia [data-cia="bolsa"]');await W(250);await mira("bolsa abierta","#cia");await pulsa('#cia [data-cia="bolsa"]')});
await paso("lista de héroes",async()=>{await pulsa('#cia [data-cia="heroe"]');await W(250);await mira("lista de héroes","#cia");await pulsa('#cia [data-cia="heroe"]')});
for(const k of ["opciones","como","cuenta","partida","creditos"])await paso("menú · "+k,async()=>{await E(k=>CAB.menu(k),k);await W(450);await mira("menú · "+k,"#menu")});
await E(()=>CAB.cierra());
for(const [v,n] of [["tab","Posada"],["bar","taberna"],["tienda","Mercado"],["herreria","fragua"],["filo","Filo"],["muro","Muro"],["puerto","Puerto"]])await paso(n,async()=>{await E(v=>NAV(v),v);await W(900);await mira(n,"#"+v)});
await paso("ficha",async()=>{await E(()=>NAV("tab"));await W(700);await pulsa('#tab [data-tb="open"]');await W(800);await mira("hoja del héroe · equipo","#tab .tbModal");await pulsa('#tab [data-tb="fsel"][data-src="bag"]');await W(350);await mira("hoja · un objeto elegido","#tab .tbModal");await mira("hoja · la barra","#cia")});
await paso("árbol",async()=>{await pulsa('#cia [data-cia="hpes"][data-k="hab"]');await W(600);await mira("hoja · habilidades","#tab .tbModal");await E(()=>{const x=document.querySelector("#tab .abN.puede")||document.querySelector("#tab .abN");x&&x.click()});await W(350);await mira("hoja · una estrella elegida","#tab .tbModal")});
await paso("historial",async()=>{await pulsa('#cia [data-cia="hpes"][data-k="his"]');await W(500);await mira("hoja · historial","#tab .tbModal")});
await paso("cerrar ficha",async()=>{await pulsa('#cia [data-cia="hvuelve"]');await W(500)});
await paso("alistar · los doce",async()=>{await E(()=>HC.open());await W(900);await mira("alistar · los doce","#hc")});
await paso("alistar · la firma",async()=>{await E(()=>document.querySelector("#hc .alC:not([disabled])").click());await W(700);await mira("alistar · la firma","#hc");await E(()=>{document.querySelector('#hc .alVuelve').click();document.querySelector('#hc .alVuelve').click()});await W(500);if(await E(()=>HC.isOpen()))throw new Error("el creador no se cierra")});   /* la barra se repinta: se busca otra vez */
await paso("Mercado · mostrador",async()=>{await E(()=>NAV("tienda"));await W(800);await pulsa('#cia [data-cia="hpes"][data-k="arma"]');await W(700);await pulsa("#tienda .msF");await W(350);await mira("Mercado · mostrador y pieza","#tienda .tdCat");await mira("Mercado · la barra del mostrador","#cia")});
await paso("fragua · mostrador",async()=>{await pulsa('#cia [data-cia="hpes"][data-k="forja"]');await W(1000);await mira("forja · mostrador","#herreria .hrCat");await pulsa('#cia [data-cia="hvuelve"]');await W(700)});
await paso("Filo · tablón",async()=>{await E(()=>NAV("filo"));await W(800);await pulsa('#filo [data-fi="tablon"]');await W(1000);await mira("Filo · tablón","#filo .fiTab");await mira("Filo · la barra del tablón","#cia")});
await paso("Filo · un aviso cerca",async()=>{await E(()=>document.querySelector("#filo .fbP").click());await W(600);await mira("Filo · un aviso cerca","#filo .fbCerca");await E(()=>{const x=document.querySelector('#cia [data-cia="hvuelve"]');x.click();document.querySelector('#cia [data-cia="hvuelve"]').click()});await W(500);if(await E(()=>FILO.abierto()))throw new Error("el tablón no se cierra")});
await paso("Muro · libro",async()=>{await E(()=>NAV("muro"));await W(800);await pulsa('#muro [data-mu="libro"]');await W(1000);await mira("Muro · libro","#libroV");await E(()=>LIBRO.cierra());await W(400)});
await paso("Muro · intendencia",async()=>{await pulsa('#muro [data-mu="int"]');await W(1000);await mira("Muro · intendencia","#muro");await E(()=>{const x=document.querySelector('#muro [data-mu="cierra"]');x&&x.click()});await W(400)});
await paso("Puerto · travesías",async()=>{await E(()=>NAV("puerto"));await W(800);await pulsa('#puerto [data-pu="barco"]');await W(1000);await mira("Puerto · travesías","#puerto");await E(()=>{const x=document.querySelector('#puerto [data-pu="cierra"],#puerto .puX');x&&x.click()});await W(400)});
await paso("taberna · crónica",async()=>{await E(()=>NAV("bar"));await W(800);await pulsa('#bar [data-bm="cronica"]');await W(900);await mira("taberna · crónica","#intro");await E(()=>{const x=document.querySelector("#intro .inSalta,#intro [data-in='cierra'],#intro button");x&&x.click()});await W(600)});
await paso("Puerta · hoja",async()=>{await E(()=>NAV("hub"));await W(500);await E(()=>NAV("exped"));await W(1200);await mira("Puerta · quién sale","#exped");await pulsa("#exped .ruHer");await W(700);await mira("Puerta · hoja de expedición","#exped")});
await paso("combate",async()=>{await pulsa('[data-ru="cruza"]');await p.waitForFunction(()=>!!RT.est()||!!document.querySelector("#intro .inSalta"),null,{timeout:60000});await E(()=>{const x=document.querySelector("#intro .inSalta");x&&x.click()});await p.waitForFunction(()=>!!RT.est()&&!RT.enPausa(),null,{timeout:60000});await W(1500);await mira("combate","#exped");
 await E(()=>RT.pausa("jugador"));await W(500);await mira("pausa","#exped");await E(()=>RT.sigue());await W(300)});
await paso("Brecha",async()=>{await E(()=>NAV("hub"));await W(600);await E(()=>BRECHA.abre());await W(1200);await mira("Brecha · quién baja","#exped");await E(()=>NAV("hub"));await W(400)});
const er1=p.er.slice();await c.close();
/* ---- quien empieza ---- */
await abre({"psn-rt-v1":{son:false,visto:0}},"");
await paso("portada",async()=>{await W(600);await mira("estreno · portada","#estreno")});
await paso("firma",async()=>{await E(()=>ESTRENO.firma&&ESTRENO.firma());await W(900);if(await E(()=>!!document.querySelector("#estreno .esCarta")))await mira("estreno · ¿quién firma?","#estreno")});
await c.close();
await abre({"psn-rt-v1":{son:false,visto:0}},"sinintro");
await paso("mapa nuevo",async()=>{await E(h=>{HS.push(h);hfSave();const C=CAMP.get();CAMP.supera(C,1);CAMP.supera(C,2);CAMP.guarda(C);NAV("tab")},H("Aldric","paladin","Paladín",1));await W(500);await E(()=>NAV("hub"));await W(900);await mira("mapa con la nota «Hoy en Varek's Hold»","#hub")});
const er2=p.er.slice();await c.close();
const mal=R.filter(x=>x.F.length);console.log(`\n== ${nombre} · ${R.length} pantallas · ${mal.length} con algo · errores de consola ${er1.length+er2.length}`);for(const x of mal){console.log(" · "+x.pantalla);for(const f of x.F)console.log("     "+f.slice(0,330))}
if(er1.length+er2.length)console.log("   ERRORES: "+er1.concat(er2).slice(0,4).join(" | "))}
const cola=(args.length?args:CASA).slice();await Promise.all([0,1,2].map(async()=>{while(cola.length)await repasa(cola.shift())}));
await nav.close();srv.close();
