/* ÁRBOL DE HABILIDADES · pestaña «Habilidades» de la hoja del héroe (taberna.js). Datos y reglas: rt-arbol.js (RTB).
   Guarda en el héroe: h.arbol = {p:{id:rango}, barra:[ids de las de combate que se llevan, en orden], man}. Un punto por nivel por encima del 1.
   2026-12-28 (paso 3 del pueblo, elegido por Nacho en la maqueta del teléfono): UNA RAMA CADA VEZ. A la izquierda, un riel con las ramas
   (y, quien tiene árbol de clase, el cambio entre el suyo y el oficio común); en el centro, la rama elegida TUMBADA: sus escalones de izquierda
   a derecha y tres carriles, con estrellas de 44 px y el nombre debajo (se desliza de lado); a la derecha, la ficha de la estrella tocada.
   TOCAR UNA ESTRELLA LA ELIGE (ya no gasta el punto: con el dedo era fácil equivocarse); el punto se gasta con el botón de su ficha.
   Con ratón y teclado: clic derecho o Supr sobre una estrella recupera un punto; Intro la elige.
   Sin estrella elegida, la ficha enseña lo que va «en combate» (los cuatro huecos de habilidades) y «Recuperar todos los puntos».
   Antes (2026-12-07 a 27) era una pantalla aparte, #arbol, con las tres ramas de pie en una hoja que se desplazaba; sus estilos se quitaron.
   API: ARB.pon(contenedor, héroe) · ARB.libres(héroe) · ARB.gastados(héroe). Estilos: hoja.css (.hjHab, .ab*). */
const ARB=(()=>{
let H=null,C=null,arbol="pal",ram="",sel=null,borra=0;   /* H: el héroe · C: donde se pinta · arbol: el de clase o «com» · ram: la rama a la vista · sel: la estrella elegida */
const G={escudo:"M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z",espada:"M4 20l3-3M6 14l4 4M8 16L19 5l1-2-2 1L7 15",
 sol:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M5 19l2-2",
 corazon:"M12 20C5 15 3 11 5 8c2-3 6-2 7 1 1-3 5-4 7-1 2 3 0 7-7 12z",mano:"M8 20v-9M8 12V6M11 11V4M14 11V5M17 12V8M8 20h6c3 0 3-4 3-8",
 bota:"M8 3v10l-3 4v3h13v-2c0-2-3-3-5-3V3z",torre:"M6 21V8H5V4h3v2h2V4h4v2h2V4h3v4h-1v13zM10 21v-5h4v5",
 cadena:"M11 8H8a3 3 0 0 0 0 6h1M13 16h3a3 3 0 0 0 0-6h-1M9 12h6",estrella:"M12 3l2.5 6 6.5.5-5 4.2 1.6 6.3L12 16.5 6.4 20l1.6-6.3-5-4.2 6.5-.5z",
 gota:"M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z",llama:"M12 21c-4 0-6-3-6-6 0-4 4-5 4-11 4 2 8 6 8 11 0 3-2 6-6 6zM12 20c-1.5 0-2.5-1-2.5-2.5 0-2 2-2.5 2.5-4.5 1 2 2.5 2.5 2.5 4.5 0 1.5-1 2.5-2.5 2.5z",
 ojo:"M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",viento:"M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7",
 pluma:"M20 4c-8 0-13 5-14 13l-2 3M6 17c5 0 9-3 11-7M9 13h5",llave:"M7 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M11 12h10M18 12v4M21 12v3",
 reloj:"M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9",bolsa:"M8 8c-3 3-4 6-4 9 0 3 3 4 8 4s8-1 8-4c0-3-1-6-4-9zM9 8l-1-4h8l-1 4M8 8h8",
 circulo:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8"};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nivelDe=h=>Math.max(1,Math.min(RTR.NIVEL.max,Math.round(+h.nivel||1)));
const pDe=h=>(h&&h.arbol&&h.arbol.p)||{};
const libresDe=h=>Math.max(0,nivelDe(h)-1-RTB.gastados(pDe(h)));
const P=()=>H.arbol.p,mio=()=>RTB.arbolDe(H),pal=()=>!!mio(),lib=()=>libresDe(H);   /* pal(): tiene árbol de clase propio */
const dote=()=>RTB.DOTES[mio()]||null,rec=()=>{const a=H&&RTB.arbolDe(H);return a==="orco"?"Rabia":a==="saurio"?"Ki":"Poder"};   /* 2026-12-12: el saurio gasta Ki */
const TIT={pal:"El juramento del paladín",orco:"La sangre del orco",elfa:"La senda de la exploradora",enana:"La fe de la forja",demonio:"El pacto del Cambio",saurio:"La calma del saurio",rata:"Las tretas de la rata",druida:"El bosque de la bestia",mago:"El taller del gremio",brujo:"La corona olvidada",cuervo:"La canción del cuervo",forjado:"La guardia del Celador"};
const lanza=n=>!!RTB.ACT[n.id];
const tipo=n=>n.t==="D"?"Dote de clase · se usa en combate":lanza(n)?(n.t==="R"?"Remate de rama · se usa en combate":"Se usa en combate"):n.t==="R"?"Remate de rama · siempre cuenta":"Siempre cuenta";
const puede=n=>(P()[n.id]|0)<n.r&&lib()>0&&RTB.abre(P(),n);
/* lo que el motor pondrá en las teclas 1 a 4 (solo se sabe del todo para el paladín: los demás llevan delante su habilidad de clase y sus hechizos) */
const teclas=()=>RTH.barra({prof:H.prof,fig:H.fig,arbol:P(),barra:H.arbol.barra,man:!!H.arbol.man},RTB.activas({prof:H.prof,fig:H.fig,arbol:P(),barra:H.arbol.barra}));   /* solo las del árbol: aquí no se ven las de clase ni los hechizos */
function guarda(){H.arbol.barra=H.arbol.barra.filter(id=>RTB.esDote(id)?!!dote()&&dote().id===id:RTB.ID[id]?P()[id]>0:true);   /* las que no son del árbol (de clase, hechizos) se quedan */for(const k in P())if(!(P()[k]>0))delete P()[k];
 try{if(typeof hfSave==="function")hfSave()}catch(e){}try{if(typeof TAB!=="undefined")TAB.refresca()}catch(e){}}
function gasta(id){const n=RTB.ID[id];if(!n)return;sel=id;borra=0;if(!RTB.esDote(id)&&puede(n)){P()[id]=(P()[id]|0)+1;guarda()}pinta()}
function quita(id){const n=RTB.ID[id];if(!n||RTB.esDote(id)||!(P()[id]>0))return;sel=id;borra=0;P()[id]--;if(!RTB.valido(P()))P()[id]++;else guarda();pinta()}
function barra(id){if(!H.arbol.man){H.arbol.barra=RTH.barra(RTC.ficha(H)).map(RTH.clave);H.arbol.man=1}   /* primera vez: parte de lo que llevaba */const B=H.arbol.barra,i=B.indexOf(id);if(i>=0)B.splice(i,1);else if(B.length<4)B.push(id);else{B.shift();B.push(id)}guarda();pinta()}
/* ---------- dibujo ---------- */
const ROM=["","I","II","III","IV","V","VI","VII","VIII"],PX=104,X0=58,Y0=64,PY=94;   /* PX: de un escalón al siguiente · PY: de un carril al siguiente */
const ramasDe=()=>RTB.RAMAS.filter(r=>r.arbol===arbol),rama=()=>ramasDe().find(r=>r.id===ram)||ramasDe()[0];
const claro=t=>`color-mix(in srgb,${t} 52%,#ffffff)`;   /* los tonos de las ramas se pensaron para el papel: en el cielo oscuro van aclarados */
const X=f=>X0+(f-1)*PX,Y=c=>Y0+c*PY;
function estrella(n){const k=n.t==="D"?1:P()[n.id]|0,T=teclas().findIndex(a=>a.arb===n.id);
 const cl=["abN",n.t,k>0?"on":"",k>=n.r?"max":"",!k&&!RTB.abre(P(),n)?"no":"",puede(n)?"puede":"",sel===n.id?"sel":""].filter(Boolean).join(" ");
 const dentro=k>0&&n.r>1?`<em>${k}/${n.r}</em>`:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${G[n.g]||G.sol}"/></svg>`;
 return`<button type="button" class="${cl}" data-ab="${n.id}" style="left:${X(n.f)}px;top:${Y(n.c)-22}px" aria-pressed="${sel===n.id}" aria-label="${esc(n.n)}. ${tipo(n)}. ${k} de ${n.r}${puede(n)?". Se puede aprender":""}"><u>${dentro}${lanza(n)&&k>0&&T>=0?`<b class="abTe" aria-label="va en combate, hueco ${T+1}">${T+1}</b>`:""}</u><span>${esc(n.n)}${lanza(n)?"<small>en combate</small>":""}</span></button>`}
function cielo(){const R=rama();if(!R)return"";const F=Math.max(...R.N.map(n=>n.f)),W=X(F)+70,pide=RTB.PASO(R),en=RTB.enRama(P(),R);let l="",e="";
 for(const n of R.N)for(const q of n.req){const a=RTB.ID[q];l+=`<line x1="${X(a.f)}" y1="${Y(a.c)}" x2="${X(n.f)}" y2="${Y(n.c)}" stroke="${claro(R.tono)}" stroke-width="${P()[q]>0?2:1.3}" opacity="${P()[q]>0?.85:.35}"/>`}
 for(let f=1;f<=F;f++)e+=`<div class="abEsc" style="left:${X(f)}px">${ROM[f]}${f>1?`<small>${en>=pide*(f-1)?"abierto":"pide "+pide*(f-1)}</small>`:""}</div>`;
 return`<div class="abLien" style="width:${W}px;--t:${claro(R.tono)}"><svg width="${W}" height="${Y(2)+60}" aria-hidden="true">${l}</svg>${e}${R.N.map(estrella).join("")}</div>`}
function riel(){const L=lib(),R0=rama();
 return`<div class="abPts" aria-live="polite">${L===1?"1 punto libre":L+" puntos libres"}</div>
 ${pal()?`<div class="abArb" role="group" aria-label="Qué árbol se ve"><button type="button" data-aba="clase" aria-pressed="${arbol!=="com"}" aria-label="Las ramas de ${esc(RTB.NOM_ARB[mio()]||"su clase")}">Clase</button><button type="button" data-aba="com" aria-pressed="${arbol==="com"}" aria-label="Las ramas del oficio común">Oficio</button></div>`:""}
 ${ramasDe().map(R=>{const n=RTB.enRama(P(),R);return`<button type="button" class="abRm" data-aba="rama" data-k="${R.id}" aria-pressed="${R===R0}" style="--t:${claro(R.tono)}"><b>${esc(R.n)}</b><i>${esc(String(R.lema).split(".")[0])}</i><small>${n?(n===1?"1 punto":n+" puntos"):"sin tocar"}</small></button>`}).join("")}`}
function ficha(){const n=RTB.ID[sel];
 if(!n){const T=teclas();   /* sin estrella elegida: lo que va en combate y el botón de recuperarlo todo */
  const tec=pal()?[0,1,2,3].map(i=>T[i]?`<button type="button" class="abTc" data-aba="tq" data-k="${esc(RTH.clave(T[i]))}" aria-label="Quitar ${esc(T[i].n)} del hueco ${i+1}"><b>${i+1}</b><span>${esc(T[i].n)}</span><i aria-hidden="true">×</i></button>`:`<div class="abTc vacia"><b>${i+1}</b><span>libre</span></div>`).join("")
    +(dote()&&!T.some(a=>RTH.clave(a)===dote().id)?`<button type="button" class="abTc fuera" data-aba="tq" data-k="${esc(dote().id)}"><b>+</b><span>Llevar ${esc(dote().n)}</span></button>`:"")
   :`<p class="abPide">Las habilidades de combate del oficio común se suman a tu habilidad de clase y a tus hechizos.</p>`;
  return`<div class="abFiC"><h3>${pal()&&arbol!=="com"?esc(TIT[mio()]):"El oficio de Varek’s Hold"}</h3><p class="abPide" style="margin-top:3px!important">Toca una estrella para leerla. Un punto por cada nivel.</p>
   <h3 style="margin-top:9px">En combate</h3>${tec}</div>
   <div class="abAcc">${RTB.gastados(P())?`<button type="button" class="hjTin${borra?" arm":""}" data-aba="borra"><span>${borra?"¿Seguro? Toca otra vez":"Recuperar todos los puntos"}</span></button>`:""}</div>`}
 const k=n.t==="D"?1:P()[n.id]|0,R=n.rama,pide=[];
 if(R&&n.f>1){const hay=RTB.enRama(P(),R),q=RTB.PASO(R)*(n.f-1);pide.push(`<b class="${hay>=q?"ok":"falta"}">${q} puntos en ${esc(R.n)}</b> (llevas ${hay})`)}
 for(const q of n.req)pide.push(`<b class="${P()[q]>0?"ok":"falta"}">${esc(RTB.ID[q].n)}</b>`);
 const A=RTB.ACT[n.id],enB=teclas().some(a=>a.arb===n.id),acc=[];   /* lo que de verdad va al combate (el motor rellena los huecos libres por su cuenta) */
 if(n.t!=="D"&&puede(n))acc.push(`<button type="button" class="hjBtn" data-aba="mas">${k?"Otro rango":"Aprender"} · 1 punto</button>`);
 else if(n.t!=="D"&&k<n.r)acc.push(`<p class="abPide" style="text-align:center">${lib()<1?"No te quedan puntos libres.":"Todavía no se puede aprender."}</p>`);
 if(A&&k>0)acc.push(`<button type="button" class="hjTin" data-aba="barra" aria-pressed="${enB}"><span>${enB?"Fuera del combate":"Al combate"}</span></button>`);
 if(n.t!=="D"&&k>0)acc.push(`<button type="button" class="hjTin" data-aba="menos"><span>Recuperar punto</span></button>`);
 return`<div class="abFiC"><h3 style="color:${R?R.tono:"#8f6a1f"}">${R?esc(R.n)+" · escalón "+ROM[n.f]:esc(RTB.NOM_ARB[mio()]||"Dote de clase")}</h3><h4>${esc(n.n)}</h4><div class="hjSub">${tipo(n)}</div>
  ${n.t!=="D"?`<span class="abSello">${k?"Rango "+k+" de "+n.r:n.r>1?n.r+" rangos":"Sin aprender"}</span>`:""}${A&&A.coste?`<span class="abSello">Gasta ${A.coste} de ${rec()}</span>`:""}${A&&A.una?`<span class="abSello">Una vez por salida</span>`:""}
  <p>${esc(n.d)}</p>${pide.length?`<p class="abPide">Pide: ${pide.join(" y ")}.</p>`:""}</div>
  <div class="abAcc">${acc.join("")}</div>`}
function pinta(){if(!C||!H||!C.isConnected)return;const ci=C.querySelector(".abCielo"),x=ci?ci.scrollLeft:0,fc=C.querySelector(".abFiC"),y=fc?fc.scrollTop:0;
 const a=document.activeElement,d=a&&C.contains(a)?a.dataset:null,foco=d?(d.ab?`[data-ab="${d.ab}"]`:d.aba?`[data-aba="${d.aba}"]${d.k?`[data-k="${d.k}"]`:""}`:""):"";
 const R=rama(),F=R?Math.max(...R.N.map(n=>n.f)):0;
 C.innerHTML=`<nav class="abRiel" aria-label="Ramas">${riel()}</nav><div class="abCielo" tabindex="-1" role="group" aria-label="${R?esc(R.n):""}">${cielo()}</div><div class="abMas" aria-hidden="true">›</div><aside class="abFi" aria-live="polite">${ficha()}</aside>`;
 const c2=C.querySelector(".abCielo");c2.scrollLeft=x;const f2=C.querySelector(".abFiC");if(f2)f2.scrollTop=y;
 const mas=C.querySelector(".abMas"),ve=()=>{mas.style.display=c2.scrollLeft+c2.clientWidth>=c2.scrollWidth-8?"none":""};c2.addEventListener("scroll",ve,{passive:true});ve();
 if(foco){const f=C.querySelector(foco)||C.querySelector(".abFi .hjBtn,.abFi .hjTin");if(f)f.focus({preventScroll:true})}}
/* ---------- poner en la hoja y pulsaciones ---------- */
function elige(id){sel=sel===id?null:id;borra=0;pinta()}
function escucha(E){
 E.addEventListener("click",e=>{if(E!==C)return;const b=e.target.closest("[data-aba]");if(b){const a=b.dataset.aba;
   if(a==="clase"||a==="com"){arbol=a==="clase"?mio():"com";ram="";sel=null;borra=0;return pinta()}
   if(a==="rama"){ram=b.dataset.k;sel=null;borra=0;pinta();const c=C.querySelector(".abCielo");if(c)c.scrollLeft=0;return}
   if(a==="borra"){if(!borra){borra=1;return pinta()}H.arbol.p={};H.arbol.barra=H.arbol.barra.filter(id=>!RTB.esDote(id)&&!RTB.ID[id]);borra=0;sel=null;guarda();return pinta()}
   if(a==="mas")return gasta(sel);if(a==="menos")return quita(sel);if(a==="barra")return barra(sel);if(a==="tq")return barra(b.dataset.k);return}
  const n=e.target.closest("[data-ab]");if(n)return elige(n.dataset.ab);
  if(sel&&e.target.closest(".abCielo")){sel=null;borra=0;pinta()}});   /* tocar el cielo vacío suelta la estrella */
 E.addEventListener("contextmenu",e=>{if(E!==C)return;const n=e.target.closest("[data-ab]");if(n){e.preventDefault();quita(n.dataset.ab)}});
 E.addEventListener("keydown",e=>{if(E!==C)return;const n=e.target.closest&&e.target.closest("[data-ab]");if(!n)return;
  if(e.key==="Backspace"||e.key==="Delete"){e.preventDefault();quita(n.dataset.ab)}
  else if(/^Arrow/.test(e.key)){const m=RTB.ID[n.dataset.ab],R=m&&m.rama;if(!R)return;e.preventDefault();   /* flechas: de estrella en estrella */
   const dx=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0,dy=e.key==="ArrowDown"?1:e.key==="ArrowUp"?-1:0;let mejor=null,dm=1e9;
   for(const o of R.N){if(o===m)continue;const ax=(o.f-m.f)*dx,ay=(o.c-m.c)*dy;if(dx?ax<=0:ay<=0)continue;const d=dx?ax*3+Math.abs(o.c-m.c):ay*3+Math.abs(o.f-m.f);if(d<dm){dm=d;mejor=o}}
   if(mejor){const b=C.querySelector(`[data-ab="${mejor.id}"]`);if(b){b.focus();b.scrollIntoView({block:"nearest",inline:"nearest"})}}}})}
function pon(cont,h){if(!cont||!h)return;if(!h.arbol||typeof h.arbol!=="object")h.arbol={};if(!h.arbol.p||typeof h.arbol.p!=="object")h.arbol.p={};if(!Array.isArray(h.arbol.barra))h.arbol.barra=[];
 if(H!==h){H=h;arbol=mio()||"com";ram="";sel=null;borra=0}else if(arbol!=="com"&&arbol!==mio())arbol=mio()||"com";
 C=cont;if(!cont.__arb){cont.__arb=1;escucha(cont)}pinta()}
return{pon,libres:libresDe,gastados:h=>RTB.gastados(pDe(h))};
})();
