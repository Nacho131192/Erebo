/* EL PUERTO · EXPEDICIONES (2026-12-03). Vista #puerto, desde «El Puerto» del hub.
   Elección de Nacho sobre la maqueta (docs/notas/web-diseno.md §16): lámina III con la nave abisal s11, el muelle de madera s11
   y el barco acercado s71; capitán Nerevan Marfondo (elfo abisal, «Señor del coral»); cartela desdeñosa; los barcos responden.
   Las expediciones todavía NO existen: el capitán solo dice que llegarán más adelante (runas ⚓ de equipo.js, sin efecto aún).
   Imagen NO incrustada: img/puerto/muelle.jpg (1792×768; el capitán y el barco van pintados dentro).
   API: PUERTO.build/fit/show/leave/focus. */
const PUERTO=(()=>{
const W0=1792,H0=768,VIS=[80,1700];
const CAPITAN="Nerevan Marfondo";
/* Zonas en px de la lámina: 0 = el capitán, 1 = la nave. Si cambia la lámina, hay que medirlas otra vez. */
const Z=[{k:"habla",n:CAPITAN,t:"Señor del muelle",poly:"1232,58 1442,58 1458,200 1512,330 1508,620 1462,762 1212,762 1202,560 1192,270 1238,180"},
 {k:"barco",n:"Los barcos",t:"Zarpar en expedición",poly:"92,250 262,28 425,175 692,228 692,292 562,560 118,545 92,400",lab:[400,40]}];
const FRASES=["¿Expediciones? ¿Con vosotros? Mis barcos no zarpan con cualquiera. De momento no hay travesías: volved más adelante, si el mar os tolera.",
 "Ahórrate la reverencia, no te la he pedido. Las expediciones no están disponibles… todavía. Ya os avisaré cuando seáis dignos de mi cubierta.",
 "Aparta las botas de mi cabo. Las rutas siguen cerradas y llegarán más adelante. Hasta entonces, el muelle es mío y vosotros, visitas."];
const BARCO="Esas naves son de la flota, no barcas de pesca. Ninguna sale con vosotros hasta que se abran las expediciones, más adelante.";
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
<div class="puBoc" aria-live="polite"><span class="puBocN">${CAPITAN}<small>· Señor del muelle</small></span><span class="puBocQ"></span></div>`}
/* La lámina cubre la pantalla sin recortar la franja VIS (de la nave al capitán). */
function fit(){const E=el();if(!E||E.hidden||!built)return;const W=E.clientWidth||innerWidth,H=E.clientHeight||innerHeight;
 const sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));let ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));
 q(".puStage").style.transform=`translate(${ox.toFixed(1)}px,${((H-H0*sc)/2).toFixed(1)}px) scale(${sc.toFixed(4)})`}
function hot(i){const E=el();E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".puLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i))}
/* Cartela fija (como la de la Herrería): aparece al entrar y no se va; pulsar al capitán cambia la frase, pulsar los barcos también contesta. */
function di(h){const b=q(".puBoc"),t=q(".puBocQ");clearInterval(typ);b.classList.add("on");
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){t.textContent=h;return}let k=0;t.textContent="";
 typ=setInterval(()=>{k+=2;t.textContent=h.slice(0,k);if(k>=h.length)clearInterval(typ)},22)}
const habla=()=>di(FRASES[fr++%FRASES.length]);
function act(k){if(k==="habla")habla();else if(k==="barco")di(BARCO);else if(k==="back")NAV("hub")}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 E.addEventListener("click",e=>{const b=e.target.closest("[data-pu]");if(b)act(b.dataset.pu)});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".puHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".puHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".puHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();act(h.dataset.pu)}});
 q(".puImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
return{build,fit,leave(){if(built){hot(-1);clearInterval(typ);q(".puBoc").classList.remove("on")}},
 show(){build();fr=0;requestAnimationFrame(fit);setTimeout(()=>{if(typeof VIEW!=="undefined"&&VIEW==="puerto")habla()},450)},
 focus(){const b=q(".puBack");if(b)b.focus({preventScroll:true})}};
})();
