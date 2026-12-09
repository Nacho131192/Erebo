/* ÁRBOL DE HABILIDADES · pantalla de la Taberna (2026-12-07). Forma A (tres estandartes), elegida por Nacho. Datos y reglas: rt-arbol.js (RTB).
   Se abre desde la ficha del héroe (taberna.js, botón «Árbol de habilidades»): ARB.abre(heroe). Un punto por nivel por encima del 1.
   Guarda en el héroe: h.arbol = {p:{id:rango}, barra:[ids de las de combate que se llevan a las teclas 1 a 4, en orden]}.
   Clic: gastar un punto · clic derecho (o Supr): recuperarlo · «Recuperar todos»: gratis de momento (por decidir si costará monedas).
   El paladín ve sus tres ramas y las tres del oficio común; los demás héroes, solo el oficio común.
   2026-12-09: cada héroe con árbol propio (paladín, orco, elfa: RTB.arbolDe) ve sus tres ramas y las cuatro comunes (con Oficio); los demás, solo las comunes. */
const ARB=(()=>{
let H=null,arbol="pal",sel=null,borra=0;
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
const el=()=>document.getElementById("arbol");
const nivelDe=h=>Math.max(1,Math.min(RTR.NIVEL.max,Math.round(+h.nivel||1)));
const pDe=h=>(h&&h.arbol&&h.arbol.p)||{};
const libresDe=h=>Math.max(0,nivelDe(h)-1-RTB.gastados(pDe(h)));
const P=()=>H.arbol.p,mio=()=>RTB.arbolDe(H),pal=()=>!!mio(),lib=()=>libresDe(H);   /* pal(): tiene árbol de clase propio */
const dote=()=>RTB.DOTES[mio()]||null,rec=()=>H&&RTB.arbolDe(H)==="orco"?"Rabia":"Poder";
const TIT={pal:"El juramento del paladín",orco:"La sangre del orco",elfa:"La senda de la exploradora",enana:"La fe de la forja",demonio:"El pacto del Cambio",saurio:"La calma del saurio",rata:"Las tretas de la rata",druida:"El bosque de la bestia",mago:"El taller del gremio",brujo:"La corona olvidada",cuervo:"La canción del cuervo",forjado:"La guardia del Celador"};
const lanza=n=>!!RTB.ACT[n.id];
const tipo=n=>n.t==="D"?"Dote de clase · se lanza con las teclas 1 a 4":lanza(n)?(n.t==="R"?"Remate de rama · se lanza con las teclas 1 a 4":"De combate · se lanza con las teclas 1 a 4"):n.t==="R"?"Remate de rama · pasiva":"Pasiva";
const puede=n=>(P()[n.id]|0)<n.r&&lib()>0&&RTB.abre(P(),n);
/* lo que el motor pondrá en las teclas 1 a 4 (solo se sabe del todo para el paladín: los demás llevan delante su habilidad de clase y sus hechizos) */
const teclas=()=>RTH.barra({prof:H.prof,fig:H.fig,arbol:P(),barra:H.arbol.barra,man:!!H.arbol.man},RTB.activas({prof:H.prof,fig:H.fig,arbol:P(),barra:H.arbol.barra}));   /* solo las del árbol: aquí no se ven las de clase ni los hechizos */
function guarda(){H.arbol.barra=H.arbol.barra.filter(id=>RTB.esDote(id)?!!dote()&&dote().id===id:RTB.ID[id]?P()[id]>0:true);   /* las que no son del árbol (de clase, hechizos) se quedan */for(const k in P())if(!(P()[k]>0))delete P()[k];
 try{if(typeof hfSave==="function")hfSave()}catch(e){}try{if(typeof TAB!=="undefined")TAB.paint()}catch(e){}}
function gasta(id){const n=RTB.ID[id];if(!n)return;sel=id;borra=0;if(!RTB.esDote(id)&&puede(n)){P()[id]=(P()[id]|0)+1;guarda()}pinta()}
function quita(id){const n=RTB.ID[id];if(!n||RTB.esDote(id)||!(P()[id]>0))return;sel=id;borra=0;P()[id]--;if(!RTB.valido(P()))P()[id]++;else guarda();pinta()}
function barra(id){if(!H.arbol.man){H.arbol.barra=RTH.barra(RTC.ficha(H)).map(RTH.clave);H.arbol.man=1}   /* primera vez: parte de lo que llevaba */const B=H.arbol.barra,i=B.indexOf(id);if(i>=0)B.splice(i,1);else if(B.length<4)B.push(id);else{B.shift();B.push(id)}guarda();pinta()}
/* ---------- dibujo ---------- */
function forma(t,R){if(t==="A"){const s=R*1.02;return`M0 ${-s}L${s} 0L0 ${s}L${-s} 0Z`}
 if(t==="R"){let d="";for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2?R*.9:R*1.22;d+=(i?"L":"M")+(Math.cos(a)*r).toFixed(1)+" "+(Math.sin(a)*r).toFixed(1)}return d+"Z"}
 return`M${-R} 0A${R} ${R} 0 1 0 ${R} 0A${R} ${R} 0 1 0 ${-R} 0Z`}
function nudo(n,x,y,R){const k=n.t==="D"?1:P()[n.id]|0,d=forma(n.t,R),tono=n.rama?n.rama.tono:"#b0832a",dote=n.t==="D",T=teclas().findIndex(a=>a.arb===n.id);
 const cl=["abNodo",k>0?"on":"",k>=n.r?"max":"",!k&&!RTB.abre(P(),n)?"no":"",!dote&&puede(n)?"puede":"",sel===n.id?"sel":""].join(" "),s=R/13;
 const et=dote||n.r<2?"":`<text y="${R+12}">${k}/${n.r}</text>`,nm=`<text class="nom" y="${R+(n.r>1&&!dote?24:13)}">${esc(n.n)}</text>`;
 /* 2026-12-09 (Nacho): se equipa aquí. Cada habilidad de combate aprendida lleva un círculo pequeño: con número, va en esa tecla; vacío, no va.
    Pulsarlo la pone o la quita de las teclas 1 a 4 (con las cuatro llenas, sale la más antigua). */
 const tc=lanza(n)&&k>0?`<g class="teclaB${T>=0?" on":""}" data-abt="${n.id}" role="button" tabindex="0" aria-label="${T>=0?"Quitar "+esc(n.n)+" de la tecla "+(T+1):"Llevar "+esc(n.n)+" en las teclas"}"><circle class="tecla" cx="${R*.95}" cy="${-R*.95}" r="9"/><text class="teclaT" x="${R*.95}" y="${-R*.95+3.5}">${T>=0?T+1:"+"}</text></g>`:"";
 return`<g class="${cl}" data-ab="${n.id}" transform="translate(${x},${y})" tabindex="0" role="button" aria-label="${esc(n.n)}, ${tipo(n)}, ${k} de ${n.r}">
  <path class="agua" d="${d}" fill="${tono}" filter="url(#abAgua)"/><path class="cerco" d="${d}" filter="url(#abTinta)"/>
  <path class="gl" d="${G[n.g]||G.sol}" transform="translate(${-12*s},${-12*s}) scale(${s})"/>${et}${nm}${tc}</g>`}
function ramas(){const X=c=>62+c*98,Y=f=>56+(f-1)*94;
 return RTB.RAMAS.filter(r=>r.arbol===arbol).map(R=>{let h="",l="";const pide=RTB.PASO(R);   /* comunes: Temple, Maña, Memoria y Oficio */
  for(let f=1;f<=8;f++)l+=`<text class="abFila" x="2" y="${Y(f)-30}">${f>1?"PIDE "+pide*(f-1):"INICIO"}</text><path d="M2 ${Y(f)-26}H318" stroke="rgba(90,60,30,.18)" stroke-width="1"/>`;
  for(const n of R.N)for(const q of n.req){const a=RTB.ID[q];l+=`<path class="abHilo ${P()[q]>0?"on":""}" d="M${X(a.c)} ${Y(a.f)}L${X(n.c)} ${Y(n.f)}" filter="url(#abTinta)"/>`}
  for(const n of R.N)h+=nudo(n,X(n.c),Y(n.f),n.t==="R"?22:19);
  return`<div class="abRama"><h3 style="color:${R.tono}">${R.n}</h3><p class="abLema">${R.lema}</p><div class="abGast">${RTB.enRama(P(),R)} puntos en esta rama</div>
   <svg viewBox="0 0 320 790" role="group" aria-label="${R.n}">${l}${h}</svg></div>`}).join("")}
function ficha(){const n=RTB.ID[sel];
 if(!n)return`<h2>Elige una habilidad</h2><p class="abPide">Pasa el ratón o pulsa sobre una habilidad para leerla.</p><div class="abAyuda"><strong>Clic:</strong> gastar un punto.<br><strong>Clic derecho:</strong> recuperarlo.<br><strong>Círculo pequeño</strong> de una habilidad de combate: llevarla en las teclas 1 a 4 o quitarla.<br>Cada fila pide puntos gastados antes en su misma rama, y algunas habilidades piden la de encima.<br>Las de combate se lanzan con las teclas 1 a 4: si tienes más de cuatro, elige cuáles llevas.</div>`;
 const k=n.t==="D"?1:P()[n.id]|0,R=n.rama,pide=[];if(R&&n.f>1)pide.push(`${RTB.PASO(R)*(n.f-1)} puntos en ${R.n} (llevas ${RTB.enRama(P(),R)})`);for(const q of n.req)pide.push(RTB.ID[q].n);
 const A=RTB.ACT[n.id],enB=H.arbol.barra.includes(n.id),acc=[];
 if(n.t!=="D"&&puede(n))acc.push(`<button class="abBtn lleno" type="button" data-aba="mas">Gastar un punto</button>`);
 if(n.t!=="D"&&k>0)acc.push(`<button class="abBtn" type="button" data-aba="menos">Recuperar un punto</button>`);
 if(A&&k>0)acc.push(`<button class="abBtn" type="button" data-aba="barra" aria-pressed="${enB}">${enB?"En la barra · quitar":"Llevar en la barra"}</button>`);
 return`<div class="abTipo" style="color:${R?R.tono:"#8f6a1f"}">${R?R.n+" · fila "+n.f:RTB.NOM_ARB[mio()]||"Dote de clase"}</div><h2>${esc(n.n)}</h2><div class="abTipo">${tipo(n)}</div>
  ${n.t!=="D"?`<span class="abSello">Rango ${k} de ${n.r}</span>`:""}${A&&A.coste?`<span class="abSello">Gasta ${A.coste} de ${rec()}</span>`:""}${A&&A.una?`<span class="abSello">Una vez por salida</span>`:""}${n.pend?`<span class="abSello pend">Aún sin efecto en el juego</span>`:""}
  <p>${esc(n.d)}</p>${pide.length?`<p class="abPide">Pide: ${pide.join(" y ")}.</p>`:""}
  ${acc.length?`<div class="abAcc">${acc.join("")}</div>`:""}
  <div class="abAyuda">${n.pend?"Se puede comprar, pero el juego todavía no la aplica: está apuntada para más adelante. ":""}Regla de la casa. Cifras provisionales.</div>`}
function pinta(){const E=el();if(!E||!H)return;const T=teclas(),L=lib(),y=E.scrollTop;
 const tec=pal()?`<div class="abTeclas"><span class="abLab">En las teclas</span>${[0,1,2,3].map(i=>T[i]?`<button type="button" class="abTecla" data-aba="tq" data-k="${esc(RTH.clave(T[i]))}" title="Quitar de la tecla ${i+1}"><b>${i+1}</b>${esc(T[i].n)}<i aria-hidden="true">×</i></button>`:`<span class="abTecla vacia"><b>${i+1}</b>libre</span>`).join("")}${dote()&&!T.some(a=>RTH.clave(a)===dote().id)?`<button type="button" class="abTecla fuera" data-aba="tq" data-k="${esc(dote().id)}" title="Llevar la dote en las teclas"><b>+</b>${esc(dote().n)}</button>`:""}</div>`   /* la dote no está dibujada en las ramas: si no va en las teclas, se pone desde aquí */
  :`<div class="abTeclas"><span class="abLab">En las teclas</span><span class="abTecla vacia">Las de combate del oficio común se suman a tu habilidad de clase y tus hechizos.</span></div>`;
 E.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="abTinta" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter>
  <filter id="abAgua" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9"/><feGaussianBlur stdDeviation=".7"/></filter></defs></svg>
 <button class="abX" type="button" data-aba="cierra">Volver a la ficha</button>
 <h1 class="abTit">${pal()&&arbol!=="com"?TIT[mio()]:"El oficio de Varek's Hold"}</h1>
 <p class="abSub">${esc(H.name||"Héroe")} · nivel ${nivelDe(H)}. Un punto por cada nivel; se gastan aquí cuando quieras.</p>
 <div class="abMesa"><div class="abHoja">
  <div class="abBarra"><span class="abLab">Puntos libres</span><span class="abCifra">${L}</span><span class="abLab">Gastados</span><span class="abCifra" style="color:#2b1d12">${RTB.gastados(P())}</span><span class="abF1"></span>
   ${pal()?`<button class="abBtn" type="button" data-aba="clase" aria-pressed="${arbol===mio()}">${esc(RTB.NOM_ARB[mio()])}</button><button class="abBtn" type="button" data-aba="com" aria-pressed="${arbol==="com"}">Oficio común</button>`:""}
   <button class="abBtn rojo" type="button" data-aba="borra">${borra?"¿Seguro? Pulsa otra vez":"Recuperar todos los puntos"}</button></div>
  ${tec}<div class="abRamas" style="grid-template-columns:repeat(${RTB.RAMAS.filter(r=>r.arbol===arbol).length},minmax(0,1fr))">${ramas()}</div>
  <div class="abLey">${[["P","Pasiva"],["A","De combate"],["R","Remate de rama"]].map(([t,x])=>`<span><svg viewBox="-16 -16 32 32"><path d="${forma(t,10)}" fill="#efe2c2" stroke="#2b1d12" stroke-width="2"/></svg>${x}</span>`).join("")}<span>Todas son reglas de la casa.</span></div>
 </div><aside class="abFicha" aria-live="polite">${ficha()}</aside></div>`;E.scrollTop=y}
/* ---------- abrir, cerrar y pulsaciones ---------- */
function monta(){let E=el();if(E)return E;E=document.createElement("div");E.id="arbol";E.setAttribute("role","dialog");E.setAttribute("aria-modal","true");E.setAttribute("aria-label","Árbol de habilidades");document.body.appendChild(E);
 E.addEventListener("click",e=>{const b=e.target.closest("[data-aba]");if(b){const a=b.dataset.aba;
   if(a==="cierra")return cierra();if(a==="clase"||a==="com"){arbol=a==="clase"?mio():"com";borra=0;return pinta()}
   if(a==="borra"){if(!borra){borra=1;return pinta()}H.arbol.p={};H.arbol.barra=H.arbol.barra.filter(id=>!RTB.esDote(id)&&!RTB.ID[id]);borra=0;sel=null;guarda();return pinta()}
   if(a==="mas")return gasta(sel);if(a==="menos")return quita(sel);if(a==="barra")return barra(sel);if(a==="tq")return barra(b.dataset.k);return}   /* tq: quitar de las teclas desde la fila de arriba */
  const t=e.target.closest("[data-abt]");if(t){sel=t.dataset.abt;borra=0;return barra(t.dataset.abt)}   /* el círculo de la tecla: equipar o quitar */
  const n=e.target.closest("[data-ab]");if(n)gasta(n.dataset.ab)});
 E.addEventListener("contextmenu",e=>{const n=e.target.closest("[data-ab]");if(n){e.preventDefault();quita(n.dataset.ab)}});
 E.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();return cierra()}
  const t=e.target.closest&&e.target.closest("[data-abt]");if(t&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.stopPropagation();sel=t.dataset.abt;return barra(t.dataset.abt)}
  const n=e.target.closest&&e.target.closest("[data-ab]");if(!n)return;
  if(e.key==="Enter"||e.key===" "){e.preventDefault();gasta(n.dataset.ab)}else if(e.key==="Backspace"||e.key==="Delete")quita(n.dataset.ab)});
 E.addEventListener("mouseover",e=>{const n=e.target.closest("[data-ab]");if(n&&sel!==n.dataset.ab){sel=n.dataset.ab;borra=0;E.querySelectorAll(".abNodo.sel").forEach(x=>x.classList.remove("sel"));n.classList.add("sel");E.querySelector(".abFicha").innerHTML=ficha()}});
 return E}
function abre(h){if(!h)return;if(!h.arbol||typeof h.arbol!=="object")h.arbol={};if(!h.arbol.p||typeof h.arbol.p!=="object")h.arbol.p={};if(!Array.isArray(h.arbol.barra))h.arbol.barra=[];
 H=h;arbol=mio()||"com";sel=null;borra=0;const E=monta();pinta();E.classList.add("on");E.scrollTop=0;const x=E.querySelector(".abX");if(x)x.focus()}
function cierra(){const E=el();if(E)E.classList.remove("on");H=null}
return{abre,cierra,libres:libresDe,gastados:h=>RTB.gastados(pDe(h))};
})();
