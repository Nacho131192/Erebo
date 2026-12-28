/* ---------- La Taberna de Varek's Hold: «El Barril Mordido» (2026-12-12) ----------
   Desde el 2026-12-12 los héroes viven en LA POSADA (la antigua Taberna: taberna.js, #tab, TAB). Esta es LA TABERNA nueva del hub
   (pin id "heroes" en hub.js): un bar medieval. Maqueta elegida por Nacho (assets/borradores/maqueta-taberna-bar/): lámina «La sala llena»,
   bajo la capucha la elfa de pelo blanco, «El Encapuchado», tono misterioso, ventana con retrato, Odo Barrilete habla, las mesas sueltan
   una frase, el local se llama «El Barril Mordido» y velas y fuego laten.
   Lámina img/bar/sala.jpg (1792×768) y retrato img/bar/encapuchada.jpg (768×768), Pollinations flux.2-klein-4b (tools/taberna-laminas.py
   final, semilla 61; retrato «elfo», semilla 11). No incrustadas: hay que subirlas con la página. Si cambia la lámina, medir otra vez Z y FX.
   EL ENCAPUCHADO: más adelante abrirá un menú de héroes de alquiler para las misiones de la Puerta. Hoy solo dice que aún no tiene nada.
   Odo Barrilete es el mismo tabernero que firma un encargo del tablón del Filo (filo.js, «Algo araña bajo la bodega»). */
const BAR=(()=>{
const W0=1792,H0=768,VIS=[40,1752],LAM="img/bar/sala.jpg";
const ENC={n:"El Encapuchado",c:"en la barra, siempre en la misma banqueta",img:"img/bar/encapuchada.jpg"};
const ENF=["Conozco a gente que sabe cruzar la Puerta y volver. Aún no es momento de presentártela.",
 "Hay nombres que todavía no puedo decir en voz alta. Vuelve más adelante.",
 "Te he visto partir más de una vez. Cuando te haga falta una espada de más, lo sabrás."];
const ENA="Espadas de alquiler… Sí, existen. Pero todavía no tengo ninguna que ofrecerte. Habla conmigo más adelante.";
/* zonas: [x, y, rx, ry] de una elipse, o poly; lab = dónde sale el rótulo (px de la lámina, arriba-centro); g = punta del bocadillo */
const Z=[
 {a:"enc",poly:"640,300 690,276 745,300 770,380 800,450 820,560 810,690 610,690 600,560 615,430 625,350",lab:[715,150],n:ENC.n,t:"Siempre en la misma banqueta",aria:"Hablar con "+ENC.n},
 {a:"odo",e:[205,300,105,135],lab:[205,445],g:[215,215],n:"Odo Barrilete",t:"Tabernero",amb:1,aria:"Odo Barrilete, tabernero",
  q:["Aquí se paga antes de beber, que luego la gente se olvida. Y en este pueblo, olvidarse es mala señal.",
     "Al de negro no le preguntes. Paga, calla y no se quita la capucha ni para dormir.",
     "Naipes, dados y tablas. Lo que pierdas en mi casa, al menos lo pierdes bajo techo.",
     "¿La bodega? No bajo. Desde lo de los barriles mordidos, el vino bueno lo sube otro."]},
 {a:"mesa",e:[930,420,165,125],lab:[930,560],g:[930,300],n:"Naipes",t:"",amb:1,aria:"Mesa de naipes",
  q:["—¡Envido! —Tú no has visto un as en tu vida.","Reparte otra vez. Y esta vez, con las mangas subidas.","Ese rey estaba marcado. Lo juro por la Puerta."]},
 {a:"mesa",e:[1310,465,300,195],lab:[1310,665],g:[1310,320],n:"Dados y tablas",t:"",amb:1,aria:"Mesa de dados y tablas",
  q:["Tres seises. Otra vez. Enséñame ese cubilete.","Mueve de una vez, que se enfría la sopa.","¡Doble o nada! …Bueno, nada. Otra ronda, Odo."]}];
/* velas, farolillos y la chimenea que laten: [x, y, radio] */
const FX=[[1700,420,140],[945,385,60],[1322,460,60],[935,115,70],[1375,150,70],[548,160,60],[297,135,60]];
let built=false,sc=1,ox=0,oy=0,typ=0,tz=0,ne=0;const tq=Z.map(()=>0);
const el=()=>document.getElementById("bar");
const q=s=>el().querySelector(s);
const forma=(z,at)=>z.poly?`<polygon points="${z.poly}" ${at}/>`:`<ellipse cx="${z.e[0]}" cy="${z.e[1]}" rx="${z.e[2]}" ry="${z.e[3]}" ${at}/>`;
function html(){
 return`<div class="bmBg" aria-hidden="true"></div>
<div class="bmStage"><img class="bmImg" src="${LAM}" width="${W0}" height="${H0}" alt="">
${FX.map(([x,y,r],i)=>`<i class="bmFx" aria-hidden="true" style="left:${x-r}px;top:${y-r}px;width:${r*2}px;height:${r*2}px;animation-delay:-${(i*.9).toFixed(1)}s"></i>`).join("")}
<svg class="bmZ" viewBox="0 0 ${W0} ${H0}"><defs><filter id="bmLit"><feComponentTransfer><feFuncR type="linear" slope="1.2"/><feFuncG type="linear" slope="1.15"/><feFuncB type="linear" slope="1.04"/></feComponentTransfer></filter><filter id="bmSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter></defs>
${Z.map((z,i)=>`<mask id="bmCp${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}">${forma(z,'fill="#fff" filter="url(#bmSoft)"')}</mask>`).join("")}
${Z.map((z,i)=>`<g data-z="${i}"><image href="${LAM}" width="${W0}" height="${H0}" mask="url(#bmCp${i})" filter="url(#bmLit)"/>${forma(z,`class="bmHit" data-zi="${i}" tabindex="0" role="button" aria-label="${z.aria}"`)}</g>`).join("")}</svg>
${Z.map((z,i)=>`<div class="bmLab${z.amb?" amb":""}" data-l="${i}" style="left:${z.lab[0]}px;top:${z.lab[1]}px" aria-hidden="true"><b>${z.n}</b>${z.t?`<i>${z.t}</i>`:""}</div>`).join("")}
<div class="bmGlobo" aria-live="polite"><span class="bmGloboN"></span><span class="bmGloboQ"></span></div></div>
<div class="bmVig" aria-hidden="true"></div>
<header class="bmBrand" aria-hidden="true"><p>Varek’s Hold</p><h1>El Barril Mordido</h1></header>
<button class="bmBack" type="button" data-bm="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<button class="bmBack bmCron" type="button" data-bm="cronica"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v13"/></svg>La crónica</button>
<div class="bmEn" role="dialog" aria-label="${ENC.n}" hidden><i class="bmEnFoto" style="background-image:url(${ENC.img})" aria-hidden="true"></i><div class="bmEnDer">
 <span class="bmEnN"><b>${ENC.n}</b><i>${ENC.c}</i></span>
 <p class="bmEnTxt" aria-live="polite"></p>
 <div class="bmEnOpc"><button class="bmTin" type="button" data-bm="habla">Hablar</button><button class="bmTin" type="button" data-bm="alq">Espadas de alquiler</button><button class="bmTin" type="button" data-bm="adios">Despedirse</button></div></div></div>`}
/* La lámina cubre la pantalla sin recortar la franja VIS (igual que la Posada y el Mercado). */
function fit(){const E=el();if(!E||E.hidden||!built)return;const M=typeof CAB!=="undefined"?CAB.marco():{top:0,pie:0},W=E.clientWidth||innerWidth,H=(E.clientHeight||innerHeight)-M.top-M.pie;   /* 2026-12-27: la lámina, en el hueco entre la barra y la cinta (cabecera.js) */
 sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));
 ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));oy=(H-H0*sc)/2+M.top;
 q(".bmStage").style.transform=`translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) scale(${sc.toFixed(4)})`;
 E.style.setProperty("--bms",Math.max(.62,Math.min(1.15,sc)).toFixed(3))}
/* i = índice en Z (−1 = ninguna). Odo y las mesas se iluminan sin apagar el resto; el Encapuchado, sí. */
function hot(i){const E=el();E.classList.toggle("foco",i>=0&&!Z[i].amb);E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".bmLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i))}
function escribe(t,h){clearInterval(typ);if(!t)return;if(matchMedia("(prefers-reduced-motion:reduce)").matches){t.textContent=h;return}
 let k=0;t.textContent="";typ=setInterval(()=>{k+=2;if(k>=h.length){t.textContent=h;clearInterval(typ)}else t.textContent=h.slice(0,k)},22)}
/* bocadillo sobre Odo o una mesa: se va solo */
function globo(i){const z=Z[i],b=q(".bmGlobo"),[cx,top]=z.g,x=Math.max(VIS[0]+250,Math.min(VIS[1]-250,cx));   /* sin salirse de la franja VIS ni tapar «El Pie del Muro» */
 b.style.left=x+"px";b.style.top=top+"px";b.style.setProperty("--px",Math.max(30,Math.min(390,210+cx-x))+"px");
 q(".bmGloboN").innerHTML=`${z.n}<small>${z.a==="odo"?"tabernero":"en la mesa"}</small>`;
 b.classList.remove("on");void b.offsetWidth;b.classList.add("on");escribe(q(".bmGloboQ"),z.q[tq[i]++%z.q.length]);
 clearTimeout(tz);tz=setTimeout(()=>b.classList.remove("on"),6500)}
function calla(){clearTimeout(tz);const b=q(".bmGlobo");if(b)b.classList.remove("on")}
/* el Encapuchado: ventana con retrato. Hoy no tiene nada que ofrecer (héroes de alquiler, más adelante). */
function enc(txt){const D=q(".bmEn");calla();hot(-1);D.hidden=false;el().classList.add("en");escribe(q(".bmEnTxt"),txt||ENF[ne++%ENF.length])}
function encCierra(){const D=q(".bmEn");if(!D||D.hidden)return;D.hidden=true;el().classList.remove("en");clearInterval(typ);
 const h=q('.bmHit[data-zi="0"]');if(h)h.focus({preventScroll:true})}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 E.addEventListener("click",e=>{const h=e.target.closest(".bmHit");
  if(h){const i=+h.dataset.zi;if(Z[i].a==="enc")enc();else{encCierra();globo(i)}return}
  const b=e.target.closest("[data-bm]");if(!b){if(e.target.closest(".bmGlobo"))calla();else if(!e.target.closest(".bmEn"))encCierra();return}
  const a=b.dataset.bm;if(a==="back")NAV("hub");
  /* la crónica, hasta donde se conoce (2026-12-27; intro.js) */
  else if(a==="cronica"){let V={};try{V=CAMP.get().vistas||{}}catch(e){}INTRO.show("cronica",{saltar:true,directo:true,vistas:V})}else if(a==="habla")enc();else if(a==="alq")enc(ENA);else if(a==="adios")encCierra()});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".bmHit");hot(h&&q(".bmEn").hidden?+h.dataset.zi:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".bmHit");hot(h?+h.dataset.zi:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".bmHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();h.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
 document.addEventListener("keydown",e=>{if(e.key!=="Escape"||VIEW!=="bar")return;if(!q(".bmEn").hidden){e.preventDefault();encCierra()}else calla()});
 q(".bmImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
return{build,fit,leave(){if(built){encCierra();calla();hot(-1);clearInterval(typ)}},
 show(){build();requestAnimationFrame(fit)},
 focus(){const b=q(".bmBack");if(b)b.focus({preventScroll:true})}};
})();
