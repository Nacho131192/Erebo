/* EL MURO · CUARTEL DE LOS CUSTODIOS (2026-12-03). Vista #muro, desde «El Muro» del hub.
   Elección de Nacho sobre la maqueta (docs/notas/web-diseno.md §17): lámina I, oficial «barbudo» (Orsen Valdrake, Voz del Muro),
   guardias de armadura negra, emblema «La Cerradura» en escudos y estandartes, tono frío, cartela abajo, los guardias responden.
   El DIÁLOGO con la Voz todavía NO existe: al pasar por él se ilumina con su nombre y cargo; al pulsarlo, de momento, cambia la frase.
   Cambio 2026-12-03 (Nacho): los guardias no llevan rótulo al pasar (solo brillo; al pulsarlos siguen contestando) y las frases
   de la Voz no mencionan hablar ni dialogar (aún no hay diálogo).
   Cuando se implemente, el punto de entrada es act("habla").
   Imágenes NO incrustadas: img/muro/sala.jpg (1792×768; oficial, guardias y emblema van pintados dentro; tools/muro-montaje.ps1)
   y img/muro/emblema.png (silueta para la cartela).
   API: MURO.build/fit/show/leave/focus. */
const MURO=(()=>{
const W0=1792,H0=768,VIS=[130,1662];
const VOZ="Orsen Valdrake",CARGO="Voz del Muro";
/* Zonas en px de la lámina: 0 = la Voz, 1 y 2 = los guardias. Si cambia la lámina, hay que medirlas otra vez. */
const Z=[{k:"habla",n:VOZ,t:CARGO,poly:"752,262 800,236 912,236 962,262 1000,336 990,468 728,468 722,336",lab:[860,128],aria:VOZ+", "+CARGO},
 {k:"g0",poly:"168,90 205,90 230,190 330,180 372,300 425,335 422,545 380,700 185,722 160,560 162,300",aria:"Custodio de guardia, a la izquierda"},
 {k:"g1",poly:"1352,70 1392,70 1400,190 1490,172 1560,290 1640,330 1650,560 1575,740 1350,705 1338,420",aria:"Custodio de guardia, a la derecha"}];
const FRASES=["Habéis cruzado medio barrio y dos puestos de guardia para llegar a esta mesa. Espero que el motivo lo merezca.",
 "El Muro vigila. Vosotros, de momento, solo estorbáis.",
 "Todo lo que ocurre a este lado de la Línea Blanca acaba sobre esta mesa. Vosotros también."];
const GUARDIA=["Alto. Las manos donde pueda verlas.","Con la Voz. Con nosotros no se habla.","…"];
let built=false,typ=0,fr=0,gf=0;
const el=()=>document.getElementById("muro"),q=s=>el().querySelector(s);
function html(){const src="img/muro/sala.jpg";
 return`<div class="muBg" aria-hidden="true"></div>
<div class="muStage"><img class="muImg" src="${src}" width="${W0}" height="${H0}" alt="">
<svg class="muZ" viewBox="0 0 ${W0} ${H0}"><defs><filter id="muLit"><feComponentTransfer><feFuncR type="linear" slope="1.22"/><feFuncG type="linear" slope="1.18"/><feFuncB type="linear" slope="1.1"/></feComponentTransfer></filter><filter id="muSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter>
${Z.map((z,i)=>`<mask id="muCp${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}"><polygon points="${z.poly}" fill="#fff" filter="url(#muSoft)"/></mask>`).join("")}</defs>
${Z.map((z,i)=>`<g data-z="${i}"><image href="${src}" width="${W0}" height="${H0}" mask="url(#muCp${i})" filter="url(#muLit)"/><polygon class="muHit" points="${z.poly}" data-mu="${z.k}" data-i="${i}" tabindex="0" role="button" aria-label="${z.aria}"/></g>`).join("")}</svg>
${Z.map((z,i)=>z.lab&&`<div class="muLab" data-l="${i}" style="left:${z.lab[0]}px;top:${z.lab[1]}px" aria-hidden="true"><b>${z.n}</b><i>${z.t}</i></div>`).filter(Boolean).join("")}</div>
<div class="muVig" aria-hidden="true"></div>
<button class="muBack" type="button" data-mu="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="muBoc" aria-live="polite"><span class="muBocN"><i class="muSig" aria-hidden="true"></i><span class="muBocQuien"></span></span><span class="muBocQ"></span></div>`}
/* La lámina cubre la pantalla sin recortar la franja VIS (de un guardia al otro). */
function fit(){const E=el();if(!E||E.hidden||!built)return;const W=E.clientWidth||innerWidth,H=E.clientHeight||innerHeight;
 const sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));let ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));
 q(".muStage").style.transform=`translate(${ox.toFixed(1)}px,${((H-H0*sc)/2).toFixed(1)}px) scale(${sc.toFixed(4)})`}
function hot(i){const E=el();E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".muLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i))}
/* Cartela fija (como la de la Herrería y el Puerto): aparece al entrar y no se va. */
function di(h,n,c){const b=q(".muBoc"),t=q(".muBocQ");clearInterval(typ);b.classList.add("on");
 q(".muBocQuien").innerHTML=`${n}<small>· ${c}</small>`;
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){t.textContent=h;return}let k=0;t.textContent="";
 typ=setInterval(()=>{k+=2;t.textContent=h.slice(0,k);if(k>=h.length)clearInterval(typ)},22)}
const habla=()=>di(FRASES[fr++%FRASES.length],VOZ,CARGO);
function act(k){if(k==="habla")habla();else if(k==="g0"||k==="g1")di(GUARDIA[gf++%GUARDIA.length],"Custodio","de guardia");else if(k==="back")NAV("hub")}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 E.addEventListener("click",e=>{const b=e.target.closest("[data-mu]");if(b)act(b.dataset.mu)});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".muHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".muHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".muHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();act(h.dataset.mu)}});
 q(".muImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
return{build,fit,leave(){if(built){hot(-1);clearInterval(typ);q(".muBoc").classList.remove("on")}},
 show(){build();fr=0;gf=0;requestAnimationFrame(fit);setTimeout(()=>{if(typeof VIEW!=="undefined"&&VIEW==="muro")habla()},450)},
 focus(){const b=q(".muBack");if(b)b.focus({preventScroll:true})}};
})();
