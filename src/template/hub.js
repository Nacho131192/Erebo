/* ---------- Hub de Varek's Hold: «El Pie del Muro» (2026-11-30) ----------
   Primera pantalla al abrir la página y punto de partida de todo. Lámina img/hub/pie-del-muro.jpg (1792×768, no incrustada:
   hay que subirla junto a la página). Maqueta elegida por Nacho: C2, lámina I (docs/maquetas/hub/, docs/notas/web-diseno.md §9).
   Posiciones en px de la lámina: [iconoX, iconoY, brilloX, brilloY, radioX, radioY]. Si cambia la lámina, hay que medirlas otra vez.
   La Puerta abre el selector rápido de mapas del motor (#exped; las campañas se quitaron el 2026-12-09); la Taberna, su propia vista (#tab, taberna.js); el resto todavía no tiene pantalla («próximamente»). */
const HUB=(()=>{
const W0=1792,H0=768,VIS=[40,1720];    /* franja horizontal de la lámina que siempre se ve (de la Puerta, con su rótulo, al puerto) */
const IC={
 campanas:'M4 21V10a8 8 0 0 1 16 0v11M8 21v-9a4 4 0 0 1 8 0v9M2 21h20',
 horda:'M3 12c2-4 5-4 9 0s7 4 9 0c-2-4-5-4-9 0s-7 4-9 0zM6 4l2 3M12 2v3M18 4l-2 3',
 taberna:'M5 8h9v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM14 10h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2M5 8c0-2 2-3 4-2 1-2 4-2 5 0',
 herreria:'M3 8h13c0 3 2 4 5 4v1h-6l-1 3h3v3H6v-3h3l-1-3C5 13 3 11 3 8z',
 mercado:'M12 4v16M8 20h8M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z',
 muro:'M7 21V9h10v12M6 9V5h2v2h2V5h4v2h2V5h2v4M10 21v-4a2 2 0 0 1 4 0v4',
 filo:'M4 4l11 11M15 15l3 1-1 3-3-1zM20 4L9 15M9 15l-3 1 1 3 3-1M4 4h3M4 4v3M20 4h-3M20 4v3',
 heroes:'M5 15a7 7 0 0 1 14 0v5h-5v-4h-4v4H5zM12 8V3M9 5h6',
 puerto:'M12 6.5a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM12 6.5V21M8 10h8M4.5 13.5a7.5 7.5 0 0 0 15 0M2.8 15.2l1.7-1.7 1.9 1.4M21.2 15.2l-1.7-1.7-1.9 1.4'};
/* Los héroes viven en LA POSADA (Nacho, 2026-12-12): es la antigua Taberna; por dentro sigue siendo id "taberna" / #tab / TAB / taberna.js. El pin id "heroes" es la TABERNA nueva, «El Barril Mordido» (bar.js, #bar). */
/* CINCO SITIOS (2026-12-27, paso 2 del pueblo; decisión 1A de Nacho, docs/pueblo.md): la Puerta, la Posada, el Mercado, el Filo y el Muro.
   La Brecha se abre desde el Muro, la Herrería es un puesto del Mercado y la Taberna la planta baja de la Posada (ya no tienen sello en la lámina).
   El Puerto espera: su sello solo sale mientras algún héroe siga en el mar o tenga su barco en el muelle. llave: lo que hay que tener abierto (pueblo.js). */
const L=[
 {id:"campanas",n:"La Puerta",t:"Partir de misión",p:[155,380,160,445,60,50],go:"exped"},   /* 2026-12-04 (Nacho): la Puerta abre el selector rápido de mapas del motor en tiempo real */
 {id:"muro",n:"El Muro",t:"Los Custodios y la Brecha",p:[820,150,820,215,45,95],go:"muro",llave:"muro"},   /* El Muro (2026-12-03): muro.js */
 {id:"filo",n:"El Filo",t:"Cuartel y contratos",p:[385,190,385,350,60,130],go:"filo",llave:"filo"},   /* El Filo (2026-12-03): filo.js */
 {id:"taberna",n:"La Posada",t:"Vuestros héroes",p:[890,300,890,390,70,70],go:"tab",ic:"heroes",sala:"taberna"},   /* por dentro sigue siendo #tab / TAB / taberna.js; sala: su taberna (bar.js), que se abre aparte */
 {id:"mercado",n:"El Mercado",t:"Puestos y fragua",p:[700,385,700,470,190,100],go:"tienda",llave:"mercado"},   /* El Mercado Mayor (2026-12-12): tienda.js; dentro, la Herrería */
 {id:"puerto",n:"El Puerto",t:"Expediciones",p:[1460,300,1440,370,230,110],go:"puerto",soloBarcos:1}];   /* Puerto · Expediciones (2026-12-03): puerto.js; icono de ancla */
const SOON={
 };
/* Fuegos de la lámina que laten (forjas y la torre de la hoguera del puerto). */
const FX=[[577,382,40],[703,378,48],[1675,470,70]];
let built=false,sc=1,ox=0,oy=0,tT=0;
const el=()=>document.getElementById("hub");
function html(){
 return`<div class="hbBg" aria-hidden="true"></div>
<div class="hbStage" aria-hidden="true"><img class="hbImg" src="img/hub/pie-del-muro.jpg" width="${W0}" height="${H0}" alt=""><div class="hbMuro"></div>
${FX.map(([x,y,r],i)=>`<i class="hbFx" style="left:${x-r}px;top:${y-r}px;width:${r*2}px;height:${r*2}px;animation-delay:-${(i*.7).toFixed(1)}s"></i>`).join("")}
${L.map(z=>{const[,,gx,gy,rx,ry]=z.p;return`<i class="hbGl" data-g="${z.id}" style="left:${gx-rx}px;top:${gy-ry}px;width:${rx*2}px;height:${ry*2}px"></i>`}).join("")}</div>
<div class="hbVig" aria-hidden="true"></div>
<header class="hbBrand"><p>Varek’s Hold</p><h1>El Pie del Muro<button type="button" class="hbCamp" aria-label="Sonido" aria-expanded="false" title="Sonido"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 6c-6 0-9 5-9 11v6l-3 5h24l-3-5v-6c0-6-3-11-9-11z"/><path d="M16 31c1 3 7 3 8 0"/><path d="M20 3v3"/></svg></button></h1>
<div class="hbSonP" role="dialog" aria-label="Sonido" hidden><h3>Sonido</h3>${SON_F.map(([k,t])=>`<div class="hbSonF"><span>${t}</span><div class="hbMu" role="slider" tabindex="0" data-k="${k}" aria-label="${t}" aria-valuemin="0" aria-valuemax="100">${"<b></b>".repeat(10)}</div><i></i></div>`).join("")}<button type="button" class="hbMudo" role="checkbox" aria-checked="false"><i></i>Silencio</button></div></header>
<nav class="hbPins" aria-label="Lugares de Varek's Hold">${L.map(z=>`<button type="button" class="hbPin" data-hub="${z.id}" aria-label="${z.n}${z.t?": "+z.t:""}"><span class="hbMd"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[z.ic||z.id]}"/></svg></span><span class="hbN">${z.n}</span><span class="hbT">${z.t}</span>${z.id==="puerto"?`<em class="hbAv" hidden></em>`:""}<em class="hbLacre" aria-hidden="true"></em></button>`).join("")}</nav>
<aside class="hbHoy" aria-label="Hoy en Varek’s Hold" hidden></aside><button type="button" class="hbHoyChip" data-hoy="abre" hidden></button>
<button type="button" class="hbFl hbFlI" data-pan="-1" aria-label="Ver más a la izquierda"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button>
<button type="button" class="hbFl hbFlD" data-pan="1" aria-label="Ver más a la derecha"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button>
<p class="hbToast" role="status" aria-live="polite"></p>`}
/* EL PUEBLO LLENA LA PANTALLA (2026-12-27, arranque; docs/arranque.md): la lámina cubre siempre la pantalla entera, sin franjas. Como es más
   ancha que casi cualquier pantalla, lo que no cabe se recorre: la lámina se desliza con el ratón, arrastrando con el dedo, con las flechas de los
   lados o al llevar el foco a un lugar que no se ve. pan: 0 = pegada a la izquierda (la Puerta, que es por donde se empieza) · 1 = a la derecha (el Puerto).
   Antes (hasta el 27-12-2026) se encogía para que cupiera la franja VIS y el fondo difuminado llenaba lo que sobraba arriba y abajo. */
let pan=0,panT=0,rafP=0,sobra=0,arrastre=null,arrastrado=false;
const QUIETO=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function panA(v,ya){panT=Math.max(0,Math.min(1,v));if(ya||QUIETO()){pan=panT;fit();return}
 if(!rafP)rafP=requestAnimationFrame(function paso(){pan+=(panT-pan)*.14;if(Math.abs(panT-pan)<.003)pan=panT;fit();rafP=pan===panT?0:requestAnimationFrame(paso)})}
function fit(){const E=el();if(!E||E.hidden)return;const W=E.clientWidth||innerWidth,H=E.clientHeight||innerHeight;
 sc=Math.max(W/W0,H/H0);sobra=Math.max(0,W0*sc-W);oy=(H-H0*sc)/2;
 /* si todos los lugares caben a la vez (un móvil tumbado), no hay nada que recorrer: la lámina se queda quieta, centrada en ellos */
 {const X=L.filter(z=>!z.fuera).map(z=>z.p[0]),a=Math.min(...X)-105,b=Math.max(...X)+115;if(sobra>1&&(b-a)*sc<=W){ox=Math.min(0,Math.max(-sobra,W/2-(a+b)/2*sc));sobra=0}else ox=sobra>1?-sobra*pan:(W-W0*sc)/2}
 E.classList.toggle("hbMasI",sobra>24&&pan>.03);E.classList.toggle("hbMasD",sobra>24&&pan<.97);
 const st=E.querySelector(".hbStage");st.style.transform=`translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) scale(${sc.toFixed(4)})`;
 E.querySelectorAll(".hbPin").forEach((b,i)=>{const[x,y]=L[i].p;b.style.left=(ox+x*sc).toFixed(1)+"px";b.style.top=(oy+y*sc).toFixed(1)+"px"});
 E.style.setProperty("--hbs",Math.max(.85,Math.min(1.15,sc)).toFixed(3))}   /* mínimo .85 (antes .62): en un teléfono los sellos se quedaban en 31 px y sus letras en 8 */
/* LA CAMPANA (2026-12-12, elección de Nacho «C»): junto al título, abre un pergamino con muescas de diez pasos para Música, Ambiente y Efectos,
   y «Silencio». Guarda en psn-rt-v1 (lo mismo que las Opciones del motor), lo aplica a SON y RTA y avisa a expedicion.js (evento psn-sonido). */
const SON_F=[["mus","Música"],["amb","Ambiente"],["vol","Efectos"]];
function sonLee(){try{return JSON.parse(localStorage.getItem("psn-rt-v1")||"{}")||{}}catch(e){return{}}}
function sonPinta(){const E=el(),P=E&&E.querySelector(".hbSonP");if(!P||typeof SONE==="undefined")return;const S=SONE.opciones(sonLee());
 P.querySelectorAll(".hbMu").forEach(m=>{const v=S[m.dataset.k];[...m.children].forEach((b,j)=>b.classList.toggle("on",(j+1)*10<=v+4));m.setAttribute("aria-valuenow",v);m.nextElementSibling.textContent=v});
 const M=P.querySelector(".hbMudo");M.setAttribute("aria-checked",!S.son);P.classList.toggle("mudo",!S.son)}
function sonPon(k,v){const o=sonLee();o[k]=v;try{localStorage.setItem("psn-rt-v1",JSON.stringify(o))}catch(e){}
 const S=typeof SONE!=="undefined"?SONE.opciones(o):null;if(!S)return;
 try{SON.despierta();SON.opciones(S)}catch(e){}try{RTA.mudo(!S.son);RTA.vol(S.vol/100)}catch(e){}
 try{dispatchEvent(new CustomEvent("psn-sonido",{detail:S}))}catch(e){}
 if(k==="vol"&&S.son)try{RTA.prueba("recoger")}catch(e){}
 sonPinta()}
function sonAbre(on){const E=el(),P=E.querySelector(".hbSonP"),B=E.querySelector(".hbCamp");if(!P)return;on=on==null?P.hidden:on;P.hidden=!on;B.setAttribute("aria-expanded",on);if(on)sonPinta()}
function hot(id){el().querySelectorAll(".hbGl").forEach(g=>g.classList.toggle("on",g.dataset.g===id))}
function toast(t){const p=el().querySelector(".hbToast");p.textContent=t;p.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>p.classList.remove("on"),4200)}
function act(id){const z=L.find(x=>x.id===id);if(!z)return;
 /* lo que aún no se ha abierto dice cuándo (pueblo.js) */
 if(z.llave&&typeof PUEBLO!=="undefined"&&!PUEBLO.abierto(PUEBLO.get(),z.llave)){const t=`${z.n} se abre ${PUEBLO.cuando(z.llave,typeof CAMP!=="undefined"?CAMP.MISIONES.length:2).toLowerCase()}.`;typeof CAB!=="undefined"?CAB.aviso(t):toast(t);typeof SON!=="undefined"&&SON.ui("nopuede");return}
 /* sin héroes no se entra en la Brecha (antes se entraba con un «Héroe de prueba»; arranque, 2026-12-27) */
 if(z.go==="brecha"&&!(typeof HS!=="undefined"&&HS.length)){toast("La Brecha no es para quien no tiene nombre. Antes, firma en la Puerta.");return}
 if(z.go==="exped"){NAV("exped");return}
 if(z.go==="brecha"){BRECHA.abre();return}
 if(z.go==="tab"){NAV("tab");return}
 if(z.go==="tienda"){NAV("tienda");return}
 if(z.go==="bar"){NAV("bar");return}     /* La Taberna «El Barril Mordido» (2026-12-12): bar.js */
 if(z.go==="muro"){NAV("muro");return}
 if(z.go==="filo"){NAV("filo");return}
 if(z.go==="puerto"){NAV("puerto");return}     /* Puerto · Expediciones (2026-12-03): puerto.js */
 if(z.go==="herreria"){NAV("herreria");return}   /* Herrería (2026-12-02): herreria.js */   /* Tienda (2026-12-01): tienda.js */   /* Taberna rediseñada (2026-11-30): taberna.js */
 toast(SOON[id]||"Próximamente.")}
/* TRAVESÍAS (2026-12-12, Nacho): el pin del Puerto avisa de los barcos que esperan en el muelle */
function marca(){const E=el(),m=E&&E.querySelector(".hbAv");if(!m||typeof TRAV==="undefined")return;let n=0;
 try{TRAV.tick();n=(typeof HS!=="undefined"?HS:[]).filter(TRAV.deVuelta).length}catch(e){}
 m.hidden=!n;m.textContent=n>1?n+" barcos de vuelta":"1 barco de vuelta";const b=m.closest(".hbPin");if(b)b.setAttribute("aria-label","El Puerto: Expediciones"+(n?". "+m.textContent:""))}
/* EL ESTADO DE CADA SITIO (2026-12-27, pueblo.js): cerrado (apagado, con cuándo se abre), recién abierto (late, con su lacre) o abierto; y el Puerto, solo con barcos */
function estado(){const E=el();if(!E||typeof PUEBLO==="undefined")return;const P=typeof CAB!=="undefined"?CAB.pueblo():PUEBLO.get(),nM=typeof CAMP!=="undefined"?CAMP.MISIONES.length:2;let cambia=false;
 L.forEach(z=>{const b=E.querySelector(`[data-hub="${z.id}"]`);if(!b)return;const c=!PUEBLO.abierto(P,z.llave),n=!c&&(PUEBLO.nuevoEn(P,z.llave)||PUEBLO.nuevoEn(P,z.sala)||(typeof CAB!=="undefined"&&!!CAB.lacre&&CAB.lacre(SITIO[z.id]||"")));   /* 2026-12-28: en el mapa, los mismos lacres que en la cinta */
  b.classList.toggle("cerrado",c);b.classList.toggle("nuevo",n);b.querySelector(".hbT").textContent=c?PUEBLO.cuando(z.llave,nM):z.t;
  b.setAttribute("aria-label",z.n+": "+(c?"cerrado. "+PUEBLO.cuando(z.llave,nM):z.t+(n?". Hay algo nuevo":"")));
  if(z.soloBarcos){const f=!(typeof CAB!=="undefined"&&CAB.barcos());if(!!z.fuera!==f){z.fuera=f;cambia=true}b.hidden=f;const g=E.querySelector(`[data-g="${z.id}"]`);if(g)g.hidden=f}});
 if(cambia)fit()}
/* HOY EN VAREK'S HOLD (decisión 7A). Una nota clavada en la lámina, arriba a la derecha; cada línea lleva a su sitio.
   2026-12-28 (paso 5): ya no solo anuncia lo que se abre. Al abrir el juego y al volver de cada misión dice dos o tres cosas que se pueden hacer
   con lo que hay: recoger lo forjado, gastar puntos de habilidad, una compra que mejora al héroe activo y le llega, avisos nuevos en el tablón,
   género nuevo, un barco de vuelta. Qué líneas y en qué orden lo decide PUEBLO.hoy (pueblo.js); aquí se juntan los datos y se pinta. */
const SITIO={muro:"muro",filo:"filo",taberna:"posada",mercado:"mercado",puerto:"puerto"};
const IR={mercado:"tienda",filo:"filo",taberna:"bar",muro:"muro"},DONDE={mercado:"Mercado",filo:"Filo",taberna:"Posada",muro:"Muro"},ICN={mercado:"mercado",filo:"filo",taberna:"taberna",muro:"muro"};
Object.assign(DONDE,{forja:"La forja",puntos:"Posada",compra:"Mercado",avisos:"Filo",genero:"Mercado",barcos:"Puerto"});Object.assign(ICN,{forja:"herreria",puntos:"heroes",compra:"mercado",avisos:"filo",genero:"mercado",barcos:"puerto"});
const escH=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let LIN=[],APER=[];   /* APER: lo recién abierto sigue en la nota hasta que se entra (o se cierra el juego) */
/* lo que hay ahora mismo en cada sitio abierto (cada dato, de su dueño; si uno falla, la nota sale sin él) */
function datosHoy(A){const P=PUEBLO.get(),ab=k=>PUEBLO.abierto(P,k),d={aperturas:A},de=f=>{try{return f()}catch(e){return null}};
 if(ab("mercado")){const f=de(()=>HERR.esperan());if(f&&f.n)d.forja=f;d.compra=de(()=>TIENDA.mejorCompra());d.genero=!A.includes("mercado")&&!!de(()=>TIENDA.nuevo())}
 d.puntos=de(()=>TAB.puntos())||[];
 if(ab("filo")&&!A.includes("filo"))d.avisos=de(()=>FILO.nuevos())||0;
 d.barcos=de(()=>HS.filter(TRAV.deVuelta).length)||0;return d}
/* la nota sale sola al abrir el juego y al volver de una misión; el resto del tiempo queda recogida en una etiqueta («Hoy · 3») que la vuelve a abrir */
function notaHoy(ver){const E=el(),N=E.querySelector(".hbHoy"),C=E.querySelector(".hbHoyChip"),n=LIN.length;N.hidden=!ver||!n;C.hidden=ver||!n;
 if(n){C.innerHTML=`<em class="ciLacre" aria-hidden="true"></em>Hoy · ${n}`;C.setAttribute("aria-label",`Hoy en Varek’s Hold: ${n} ${n===1?"cosa":"cosas"} que hacer. Abrir la nota`)}}
function hoy(){const E=el(),N=E&&E.querySelector(".hbHoy");if(!N||typeof PUEBLO==="undefined"||E.classList.contains("hbPuerta"))return;
 const A=PUEBLO.anuncia(PUEBLO.get()),toca=PUEBLO.toca();if(A.length)PUEBLO.guarda();
 if(A.length)APER=[...new Set(APER.concat(A))];APER=APER.filter(k=>PUEBLO.nuevoEn(PUEBLO.get(),k));LIN=PUEBLO.hoy(datosHoy(APER));const sola=(A.length>0||toca)&&LIN.length>0;
 N.innerHTML=`<h2>Hoy en Varek’s Hold</h2><button type="button" class="hbHoyX" data-hoy="x" aria-label="Cerrar la nota">✕</button>${LIN.map((x,i)=>`<button type="button" class="hbHoyF" data-hoy="${i}"><span class="hbHoyM"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[ICN[x.k]]||IC.campanas}"/></svg></span><span class="hbHoyT"><b>${escH(x.t)}</b><i>${escH(x.d)}</i></span><span class="hbHoyI">${DONDE[x.k]||""} ›</span></button>`).join("")}`;
 notaHoy(sola);if(sola)typeof SON!=="undefined"&&SON.ui("pergamino")}
/* adónde lleva cada línea */
function irHoy(x){if(!x)return;const k=x.ir;
 if(IR[k])NAV(IR[k]);
 else if(k==="forja")NAV("herreria");
 else if(k==="puntos"){NAV("tab");setTimeout(()=>{try{TAB.abre(x.i,"hab")}catch(e){}},80)}
 else if(k==="compra"){try{TIENDA.pide(x.sec,x.n)}catch(e){}NAV("tienda")}
 else if(k==="genero")NAV("tienda");
 else if(k==="avisos"){NAV("filo");setTimeout(()=>{try{FILO.abre()}catch(e){}},80)}
 else if(k==="barcos")NAV("puerto")}
function build(){const E=el();if(!E)return;if(built){marca();estado();hoy();return}built=true;E.innerHTML=html();if(typeof VIGN!=="undefined")VIGN.on(()=>muro());   /* la vigilia cambia (al volver de la Brecha, o la nube): el Muro se repinta */
 E.addEventListener("click",e=>{if(arrastrado){arrastrado=false;e.preventDefault();e.stopPropagation();return}
  const fl=e.target.closest("[data-pan]");if(fl){const W=E.clientWidth||innerWidth;panA(panT+(+fl.dataset.pan)*(sobra?Math.min(1,W*.6/sobra):1));return}
  const hy=e.target.closest("[data-hoy]");if(hy){const k=hy.dataset.hoy;if(k==="abre"){notaHoy(true);const x=E.querySelector(".hbHoyF");if(x)x.focus({preventScroll:true});return}
   notaHoy(false);if(k!=="x"){const x=LIN[+k];if(x&&PUEBLO.LINEA[x.k])APER=APER.filter(a=>a!==x.k);irHoy(x)}else{const c=E.querySelector(".hbHoyChip");if(c&&!c.hidden)c.focus({preventScroll:true})}return}
  const b=e.target.closest("[data-hub]");if(b)act(b.dataset.hub);
  if(e.target.closest(".hbCamp")){sonAbre();return}
  const mu=e.target.closest(".hbMu b");if(mu){const m=mu.parentElement,j=[...m.children].indexOf(mu)+1,k=m.dataset.k,v=SONE.opciones(sonLee())[k];sonPon(k,v===10&&j===1?0:j*10);return}
  if(e.target.closest(".hbMudo")){sonPon("son",!SONE.opciones(sonLee()).son);return}
  if(!e.target.closest(".hbSonP"))sonAbre(false)});
 E.addEventListener("keydown",e=>{const m=e.target.closest(".hbMu");if(e.key==="Escape"&&!E.querySelector(".hbSonP").hidden){sonAbre(false);E.querySelector(".hbCamp").focus();return}
  if(!m)return;const d={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10}[e.key];if(!d)return;e.preventDefault();const k=m.dataset.k;sonPon(k,Math.max(0,Math.min(100,Math.round(SONE.opciones(sonLee())[k]/10)*10+d)))});
 let pinU="";E.addEventListener("pointerover",e=>{const b=e.target.closest("[data-hub]"),id=b?b.dataset.hub:"";if(id&&id!==pinU)typeof SON!=="undefined"&&SON.ui("pin",.3);pinU=id;hot(id)});   /* un roce flojo al pasar por un lugar (sonido.js) */
 E.addEventListener("pointerout",e=>{if(!e.relatedTarget||!E.contains(e.relatedTarget)||!e.relatedTarget.closest("[data-hub]"))hot("")});
 E.addEventListener("focusin",e=>{const b=e.target.closest("[data-hub]");if(b){hot(b.dataset.hub);
   /* el lugar con el foco, a la vista */
   const z=L.find(x=>x.id===b.dataset.hub),W=E.clientWidth||innerWidth,x=z?z.p[0]*sc-sobra*panT:W/2;if(z&&sobra>1&&(x<110||x>W-110))panA((z.p[0]*sc-W/2)/sobra)}});
 /* deslizar la lámina: con el ratón, según por dónde ande; con el dedo, arrastrando */
 E.addEventListener("pointermove",e=>{if(sobra<=1||E.classList.contains("hbPuerta"))return;const W=E.clientWidth||innerWidth;
  if(e.pointerType==="mouse"){if(!e.target.closest(".hbSonP"))panA((e.clientX/W-.14)/.72);return}
  if(arrastre&&arrastre.id===e.pointerId){const dx=e.clientX-arrastre.x;if(Math.abs(dx)>9)arrastrado=true;if(arrastrado)panA(arrastre.pan-dx/sobra,true)}});
 E.addEventListener("pointerdown",e=>{arrastrado=false;arrastre=e.pointerType==="mouse"||sobra<=1?null:{id:e.pointerId,x:e.clientX,pan}});
 const suelta=()=>{arrastre=null;if(arrastrado)setTimeout(()=>{arrastrado=false},60)};E.addEventListener("pointerup",suelta);E.addEventListener("pointercancel",suelta);
 E.addEventListener("focusout",()=>hot(""));
 const im=E.querySelector(".hbImg");im.addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 estado();fit();marca()}
/* EL ESTADO DEL MURO (la vigilia, 2026-12-11): las oleadas limpias de toda la compañía reparan la muralla por etapas. Cada etapa añade su pieza
   pintada sobre la lámina (y se quedan las de antes): andamios, sillares nuevos, braseros y estandartes, y la Cerradura en la muralla. */
const ETAPA=[null,["m-andamios",470,44,290],["m-sillares",585,112,140],["m-braseros",120,22,190],["m-emblema",215,170,96]];   /* [pieza, x, y, ancho] en px de la lámina */
function muro(){const E=el(),m=E&&E.querySelector(".hbMuro");if(!m||typeof VIGN==="undefined")return;const n=VIG.etapa(VIGN.get().libro.cronica.acum);
 m.innerHTML=ETAPA.slice(1,n+1).map(([k,x,y,w])=>`<img src="img/hub/${k}.png" alt="" style="left:${x}px;top:${y}px;width:${w}px">`).join("")}
return{build,fit,marca,estado,hoy,IC,son:{lee:sonLee,pon:sonPon},   /* son: el sonido, que ahora se cambia en el menú del juego (cabecera.js) */
 show(){build();muro();estado();hoy();requestAnimationFrame(fit)},focus(){const b=el().querySelector('[data-hub="campanas"]');if(b)b.focus({preventScroll:true})}};
})();
