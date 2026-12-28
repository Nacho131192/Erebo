/* EL PUERTO · EXPEDICIONES (2026-12-03). Vista #puerto, desde «El Puerto» del hub.
   Elección de Nacho sobre la maqueta (docs/notas/web-diseno.md §16): lámina III con la nave abisal s11, el muelle de madera s11
   y el barco acercado s71; capitán Nerevan Marfondo (elfo abisal, «Señor del coral»); cartela desdeñosa; los barcos responden.
   LAS TRAVESÍAS (2026-12-12): al pulsar los barcos se abren las cartas de travesía (la lógica en travesias.js, TRAV). Confirmar antes de zarpar,
   la flota abajo (cuánto falta, cancelar sin nada, recoger lo traído) y Nerevan comentando arriba. Diseño: docs/superpowers/specs/2026-12-12-travesias-puerto-design.md.
   Imagen NO incrustada: img/puerto/muelle.jpg (1792×768; el capitán y el barco van pintados dentro).
   API: PUERTO.build/fit/show/leave/focus. */
const PUERTO=(()=>{
const W0=1792,H0=768,VIS=[80,1700];
const CAPITAN="Nerevan Marfondo";
/* Zonas en px de la lámina: 0 = el capitán, 1 = la nave. Si cambia la lámina, hay que medirlas otra vez. */
const Z=[{k:"habla",n:CAPITAN,t:"Señor del muelle",poly:"1232,58 1442,58 1458,200 1512,330 1508,620 1462,762 1212,762 1202,560 1192,270 1238,180"},
 {k:"barco",n:"Los barcos",t:"Travesías de la flota",poly:"92,250 262,28 425,175 692,228 692,292 562,560 118,545 92,400",lab:[400,40]}];
const FRASES=["Cartas de la flota sobre la mesa. No todas son para cualquiera. Pulsa los barcos, elige y que no se te mojen las botas.",
 "Ahórrate la reverencia, no te la he pedido. Si quieres mandar a alguien al mar, las cartas están junto a los barcos.",
 "Aparta las botas de mi cabo. Mis barcos zarpan con quien pague el viaje con su sudor. Mira las travesías y decide."];
const BARCO="Esas naves son de la flota, no barcas de pesca.";
const VELA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M12 4l6.5 10H12zM11 6l-5 8h5M3 16h18l-2.5 4h-13zM2 21.5c2-1 4-1 6 0s4 1 6 0 4-1 6 0"/></svg>';
let built=false,typ=0,fr=0;
const el=()=>document.getElementById("puerto"),q=s=>el().querySelector(s);
function html(){const src="img/puerto/muelle.jpg";
 return`<div class="puBg" aria-hidden="true"></div>
<div class="puStage"><img class="puImg" src="${src}" width="${W0}" height="${H0}" alt="">
<svg class="puZ" viewBox="0 0 ${W0} ${H0}"><defs><filter id="puLit"><feComponentTransfer><feFuncR type="linear" slope="1.2"/><feFuncG type="linear" slope="1.17"/><feFuncB type="linear" slope="1.1"/></feComponentTransfer></filter><filter id="puSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="24"/></filter>
${Z.map((z,i)=>`<mask id="puCp${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}"><polygon points="${z.poly}" fill="#fff" filter="url(#puSoft)"/></mask>`).join("")}</defs>
${Z.map((z,i)=>`<g data-z="${i}"><image href="${src}" width="${W0}" height="${H0}" mask="url(#puCp${i})" filter="url(#puLit)"/><polygon class="puHit" points="${z.poly}" data-pu="${z.k}" data-i="${i}" tabindex="0" role="button" aria-label="${i?"Los barcos de la flota":"Hablar con "+CAPITAN}"/></g>`).join("")}</svg>
<div class="puLab" data-l="1" style="left:${Z[1].lab[0]}px;top:${Z[1].lab[1]}px" aria-hidden="true">${VELA}<b>${Z[1].n}</b><i>${Z[1].t}</i></div></div>
<div class="puVig" aria-hidden="true"></div>
<button class="puBack" type="button" data-pu="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="puBoc" aria-live="polite"><span class="puBocN">${CAPITAN}<small>· Señor del muelle</small></span><span class="puBocQ"></span></div>
<section class="puTr" aria-label="Travesías" hidden><header class="puTrCab"><div><h2>Travesías de hoy</h2><p class="puTrSub"></p></div>
 <div class="puTrBs"><button class="puTin puTrPaga" type="button" data-pu="paga"></button><button class="puTin puTrX" type="button" data-pu="trx">Volver al muelle</button></div></header>
 <p class="puDi"><b>${CAPITAN}</b><span class="puTrDi" aria-live="polite"></span></p>
 <div class="puCartas"></div><div class="puFlota"></div></section>
<div class="puConf" hidden></div><div class="puCob" hidden></div>`}
/* La lámina cubre la pantalla sin recortar la franja VIS (de la nave al capitán). */
function fit(){const E=el();if(!E||E.hidden||!built)return;const M=typeof CAB!=="undefined"?CAB.marco():{top:0,pie:0},W=E.clientWidth||innerWidth,H=(E.clientHeight||innerHeight)-M.top-M.pie;   /* 2026-12-27: la lámina, en el hueco entre la barra y la cinta (cabecera.js) */
 const sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));let ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));
 q(".puStage").style.transform=`translate(${ox.toFixed(1)}px,${((H-H0*sc)/2+M.top).toFixed(1)}px) scale(${sc.toFixed(4)})`}
function hot(i){const E=el();E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".puLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i))}
/* Cartela fija (como la de la Herrería): aparece al entrar y no se va; pulsar al capitán cambia la frase, pulsar los barcos también contesta. */
function di(h){const b=q(".puBoc"),t=q(".puBocQ");clearInterval(typ);b.classList.add("on");
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){t.textContent=h;return}let k=0;t.textContent="";
 typ=setInterval(()=>{k+=2;t.textContent=h.slice(0,k);if(k>=h.length)clearInterval(typ)},22)}
const habla=()=>di(FRASES[fr++%FRASES.length]);
function act(k){if(k==="habla")habla();else if(k==="barco")abre();else if(k==="back")NAV("hub")}
/* ---------- LAS TRAVESÍAS (2026-12-12): cartas sobre la mesa, confirmación, flota y cobro ---------- */
const IC={oro:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#c9a24c" stroke="#6e4a2c" stroke-width="1.4"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#6e4a2c" stroke-width="1"/></svg>',
 ling:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10l4 9H3z" fill="#9aa3ad" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 8l2 9M17 8l-2 9" stroke="#2b1d12" stroke-width="1" fill="none"/></svg>',
 ascua:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" fill="#e0703a" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 esq:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2l6 8-3 12-7-9z" fill="#7d93c8" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/><path d="M11 2l3 20M7 13l10-3" stroke="#2b1d12" stroke-width="1" fill="none"/></svg>',
 xp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 6.4L21 9l-5 4.4L17.5 20 12 16.6 6.5 20 8 13.4 3 9l6.4-.6z" fill="#e9d38a" stroke="#2b1d12" stroke-width="1.3" stroke-linejoin="round"/></svg>',
 reloj:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
 ancla:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 11h8M4.5 14a7.5 7.5 0 0015 0"/></svg>'};
const MN={oro:["de oro","de oro"],ling:["lingote","lingotes"],ascua:["ascua","ascuas"],esq:["esquirla","esquirlas"],xp:["de exp.","de exp."]};
const esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hs=()=>typeof HS!=="undefined"&&Array.isArray(HS)?HS.slice(0,typeof HF_MAX!=="undefined"?HF_MAX:HS.length):[];
const busto=h=>h&&h.fig?`img/heroes/diez/${h.fig}-busto.png`:"";
const foto=h=>{const b=busto(h);return b?`<img src="${esc(b)}" alt="">`:`<span class="puSinF" aria-hidden="true">${esc((h.name||"?").charAt(0))}</span>`};
const botinH=o=>["oro","ling","ascua","esq","xp"].filter(k=>o[k]).map(k=>`<span class="puBt">${IC[k]}<b>${o[k]}</b><small>${MN[k][o[k]===1?0:1]}</small></span>`).join("");
const horas=t=>t<1/60?"un momento":t<59.5/60?`${Math.ceil(t*60)} min`:t<1?"1 h":t<24?`${Math.floor(t)} h${t%1>=1/60?` ${Math.round(t%1*60)} min`:""}`:`${Math.floor(t/24)} d ${Math.round(t%24)} h`;
let abierto=false,conf=null,canc="",reloj=0,aviso="";
function di2(t){aviso=t;const p=q(".puTrDi");if(p)p.textContent=t}
function abre(){if(typeof TRAV==="undefined")return;abierto=true;canc="";TRAV.tick();el().classList.add("tr");q(".puTr").hidden=false;q(".puBoc").classList.remove("on");hot(-1);
 const L=hs(),v=L.filter(TRAV.deVuelta).length;di2(!L.length?"¿Sin héroes? Mis barcos no llevan aire. Alista a alguien en la Posada y vuelve.":v?"Ha vuelto un barco tuyo. Lo traído espera en el muelle: recógelo antes de que lo cuente dos veces.":TRAV.flota().length?"Tus barcos siguen en el mar. Mira lo que queda en la mesa.":"Cartas de la flota. Elige travesía y quién sube a bordo.");
 pinta();clearInterval(reloj);reloj=setInterval(()=>{if(!abierto)return;if(TRAV.tick())di2("Acaba de entrar un barco tuyo en el puerto. Lo traído espera en el muelle.");pinta()},20000);
 requestAnimationFrame(()=>{const b=q(".puTr .puHb:not([disabled])")||q(".puTrX");if(b)b.focus({preventScroll:true})})}
function cierra(){abierto=false;conf=null;clearInterval(reloj);if(!built)return;el().classList.remove("tr");q(".puTr").hidden=true;q(".puConf").hidden=true;q(".puCob").hidden=true;
 const b=q('.puHit[data-pu="barco"]');if(b)b.focus({preventScroll:true})}
function pinta(){if(!abierto)return;const sel=TRAV.seleccion(),L=hs(),llenos=TRAV.flota().length>=TRAV.C.MAXMAR,libres=L.filter(h=>!TRAV.fuera(h));
 const paga=libres.filter(h=>(+h.gold||0)>=TRAV.C.PAGAR).sort((a,b)=>(+b.gold||0)-(+a.gold||0))[0];
 q(".puTrPaga").innerHTML=`Otras cartas · ${TRAV.C.PAGAR} de oro`;q(".puTrPaga").disabled=!paga;
 q(".puTrPaga").title=paga?"":"Nadie en casa tiene "+TRAV.C.PAGAR+" de oro";
 q(".puTrSub").textContent=llenos?`Ya hay ${TRAV.C.MAXMAR} héroes en el mar: no zarpa ningún barco más hasta que vuelva alguno.`:"Elige una travesía y quién sube a bordo. Las cartas cambian cada vez que vuelve un barco.";
 q(".puCartas").innerHTML=sel.sel.map(x=>{const r=x.r,o=TRAV.botin(x),chip=(t,ok)=>`<span class="puReq ${ok?"ok":"no"}">${t}</span>`;
  const reqs=TRAV.libre(x)?`<span class="puReq libre">Sin requisitos</span>`:[r.niv?chip("Nivel "+r.niv,libres.some(h=>(+h.nivel||1)>=r.niv)):"",r.est?chip(TRAV.EST[r.est],libres.some(h=>TRAV.estilos(h).includes(r.est))):"",r.fianza?chip(`Fianza ${r.fianza} de oro`,libres.some(h=>(+h.gold||0)>=r.fianza)):""].join("");
  const quien=L.map(h=>{const p=TRAV.puede(h,x);return`<button class="puHb" type="button" data-pu="zarpa" data-x="${x.id}" data-h="${HS.indexOf(h)}" ${p.ok?"":"disabled"} title="${esc(p.ok?"Mandar a "+h.name:p.por)}" aria-label="${esc(h.name+(p.ok?": mandarlo a "+x.n:". "+p.por))}">${foto(h)}${esc(h.name)}</button>`}).join("");
  const nadie=!L.some(h=>TRAV.puede(h,x).ok);
  return`<article class="puCarta${sel.nuevas.includes(x.id)?" nueva":""}"><span class="puDur${x.d?"":" vuelta"}">${x.d?IC.reloj:IC.ancla}${TRAV.dura(x)}</span>
<h3>${esc(x.n)}</h3><p class="puLug">${esc(x.l)}</p><p class="puTx">${esc(x.t)}</p><div class="puReqs">${reqs}</div>
<div class="puBotin">${botinH(o)}${r.fianza?`<span class="puBt fz">y la fianza vuelve si se completa</span>`:""}</div>
<div class="puManda"><span>${nadie?(llenos?"No zarpa ningún barco más ahora.":L.length?"Nadie de la compañía la puede hacer ahora.":"No hay héroes."):"¿Quién sube a bordo?"}</span>${quien}</div></article>`}).join("")||`<p class="puVacio">No hay cartas en la mesa.</p>`;
 const F=L.filter(TRAV.fuera);q(".puFlota").innerHTML=F.length?`<h4>La flota</h4>`+F.map(h=>{const x=TRAV.carta(h.mar.x),i=HS.indexOf(h);
  if(TRAV.deVuelta(h))return`<div class="puBar vuelta">${foto(h)}<div><b>${esc(h.name)}</b><i>«${esc(x.n)}» · de vuelta en el muelle</i><button class="puTin" type="button" data-pu="cobra" data-h="${i}">Recoger lo traído</button></div></div>`;
  const t=TRAV.resta(h),pct=t==null?0:Math.min(100,(1-t/h.mar.dura)*100);
  return`<div class="puBar">${foto(h)}<div><b>${esc(h.name)}</b><i>«${esc(x.n)}» · ${t==null?"vuelve cuando volváis de la Puerta":"vuelve en "+horas(t)}</i>${t==null?"":`<span class="puProg"><u style="width:${pct.toFixed(0)}%"></u></span>`}
<button class="puTin malo" type="button" data-pu="cancela" data-h="${i}">${canc===String(i)?"¿Seguro? Vuelve ya, sin nada"+(h.mar.fianza?", y pierde la fianza":""):"Cancelar la travesía"}</button></div></div>`}).join(""):"";
 q(".puDi").hidden=false}
/* confirmar antes de zarpar: si no zarpa, no pasa nada */
function pide(x,h){conf={x:x.id,h};const c=q(".puConf");c.hidden=false;
 c.innerHTML=`<div class="puConfIn" role="dialog" aria-modal="true" aria-labelledby="puConfT">${foto(h)}<h3 id="puConfT">¿Zarpa ${esc(h.name)}?</h3>
<p class="puConfX">«${esc(x.n)}» · ${TRAV.dura(x)}</p>
<p>${x.d?`Volverá dentro de ${esc(TRAV.dura(x).toLowerCase())}, aunque cierres el juego.`:"Volverá cuando tu compañía vuelva de la Puerta habiendo superado al menos una zona."} Mientras esté fuera no podrá cruzar la Puerta, bajar a la Brecha ni presentarse en el Muro, y en la Posada se podrá ver, pero no tocar.</p>
${x.r.fianza?`<p class="puConfF">Adelanta <b>${x.r.fianza} de oro</b> de fianza: vuelve con él si completa la travesía. Si la cancelas, se pierde.</p>`:""}
<p class="puConfB">Si la cancelas antes de que vuelva, vuelve sin nada.</p>
<div class="puConfBs"><button type="button" class="puOk" data-pu="si">Zarpar</button><button type="button" class="puTin" data-pu="no">Mejor no</button></div></div>`;
 requestAnimationFrame(()=>{const b=c.querySelector(".puOk");if(b)b.focus({preventScroll:true})})}
function noConf(){conf=null;q(".puConf").hidden=true}
function zarpa(){if(!conf)return;const h=conf.h,x=TRAV.carta(conf.x);noConf();const r=TRAV.zarpa(h,x.id);
 if(!r.ok){di2(r.por);pinta();return}
 di2(`${h.name} sube a bordo. «${x.n}»… ${x.d?"Lo quiero de vuelta "+(x.d<24?"en "+TRAV.dura(x).toLowerCase():"cuando toque")+", ni un minuto más.":"Volverá cuando volváis vosotros. Si volvéis."}`);pinta();marcaHub()}
function cobra(i){const h=HS[i],r=h&&TRAV.cobra(h);if(!r)return;const c=q(".puCob");c.hidden=false;
 c.innerHTML=`<div class="puConfIn" role="dialog" aria-modal="true" aria-labelledby="puCobT">${foto(h)}<h3 id="puCobT">De vuelta en el muelle: ${esc(h.name)}</h3>
<p>${r.mal?"«Mar bravo. Tu héroe vuelve entero, que ya es mucho; la mitad de la carga se la quedó el agua.»":`«${esc(r.x.n)}»: cumplido. Nerevan cuenta la parte de la flota y te pasa el resto.`}</p>
<div class="puBotin c">${botinH(r.o)||"Nada"}</div>${r.sube?`<p class="puConfF">¡${esc(h.name)} sube de nivel! Pasa por la Posada.</p>`:""}
<div class="puConfBs"><button type="button" class="puOk" data-pu="cobOk">Recoger</button></div></div>`;
 requestAnimationFrame(()=>{const b=c.querySelector(".puOk");if(b)b.focus({preventScroll:true})});di2("Lo tuyo, contado. Y no vuelvas a pisar mi cabo.");pinta();marcaHub()}
function marcaHub(){try{if(typeof HUB!=="undefined"&&HUB.marca)HUB.marca()}catch(e){}}
function trAct(b){const a=b.dataset.pu;
 if(a==="zarpa"){const h=HS[+b.dataset.h],x=TRAV.carta(b.dataset.x);if(h&&x&&TRAV.puede(h,x).ok)pide(x,h);return true}
 if(a==="si"){zarpa();return true}if(a==="no"){noConf();return true}
 if(a==="cancela"){const i=b.dataset.h,h=HS[+i];if(canc!==i){canc=i;pinta();const nb=q(`[data-pu="cancela"][data-h="${i}"]`);if(nb)nb.focus({preventScroll:true});return true}
  canc="";if(h&&TRAV.cancela(h))di2(`${h.name} ha vuelto a tierra con las manos vacías. El mar no paga a quien se da la vuelta.`);pinta();marcaHub();return true}
 if(a==="cobra"){cobra(+b.dataset.h);return true}
 if(a==="cobOk"){q(".puCob").hidden=true;return true}
 if(a==="paga"){const L=hs().filter(h=>!TRAV.fuera(h)&&(+h.gold||0)>=TRAV.C.PAGAR).sort((x,y)=>(+y.gold||0)-(+x.gold||0));if(L[0]&&TRAV.paga(L[0]))di2(`${L[0].name} paga. Nerevan baraja otras cartas sin mirarte.`);pinta();return true}
 if(a==="trx"){cierra();return true}
 return false}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 E.addEventListener("click",e=>{const b=e.target.closest("[data-pu]");if(!b)return;if(b.disabled)return;if(!trAct(b))act(b.dataset.pu)});
 document.addEventListener("keydown",e=>{if(e.key!=="Escape"||typeof VIEW==="undefined"||VIEW!=="puerto"||!abierto)return;e.preventDefault();if(!q(".puCob").hidden)q(".puCob").hidden=true;else if(conf)noConf();else cierra()});
 E.addEventListener("pointerover",e=>{if(abierto)return;const h=e.target.closest(".puHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".puHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".puHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();act(h.dataset.pu)}});
 q(".puImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
return{build,fit,leave(){if(built){cierra();hot(-1);clearInterval(typ);q(".puBoc").classList.remove("on")}},
 show(){build();fr=0;requestAnimationFrame(fit);let v=0;try{TRAV.tick();v=hs().filter(TRAV.deVuelta).length}catch(e){}
  setTimeout(()=>{if(typeof VIEW!=="undefined"&&VIEW==="puerto"&&!abierto){if(v)di("Ha vuelto un barco tuyo. Lo traído espera en el muelle: pulsa los barcos y recógelo.");else habla()}},450)},
 focus(){const b=q(".puBack");if(b)b.focus({preventScroll:true})}};
})();
