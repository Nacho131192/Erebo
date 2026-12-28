/* EL MURO · CUARTEL DE LOS CUSTODIOS (2026-12-03; la vigilia, 2026-12-11). Vista #muro, desde «El Muro» del hub.
   Elección de Nacho sobre la maqueta (docs/notas/web-diseno.md §17): oficial «barbudo» (Orsen Valdrake, Voz del Muro), armadura negra,
   emblema «La Cerradura», tono frío.
   LA VIGILIA DEL MURO (2026-12-11, docs/superpowers/specs/2026-12-11-muro-vigilia-design.md): la sala es el cuartel de la Brecha.
   Cambios de Nacho tras jugarla (2026-12-11): lámina nueva SIN el guardia de la izquierda y con el de la derecha (el Intendente) junto al
   escritorio (tools/vigilia-laminas: assets/pruebas/muro-sala-sin-guardia_…_s47; la antigua, assets/pruebas/muro-sala-original-2026-12-03.jpg);
   al entrar NO sale ningún texto: todo va en la VENTANA DE ORSEN, que se abre al pulsarle: su retrato pequeño arriba a la izquierda
   (img/muro/orsen.jpg), su frase escribiéndose a la derecha, y dentro el héroe que se presenta (se cambia pulsando), la ceniza de vigilia,
   Órdenes (prueba de ascenso para aceptar y tres órdenes) y El parte.
     · El Intendente (el guardia, con su arcón): la Intendencia (intendencia.js).
     · El libro de la vigilia sobre la mesa, con vela y brillo (libro.js). Los trofeos que gana la compañía se cuelgan en la pared.
     · Ceremonia de ascenso al entrar con un ascenso pendiente: frase, insignia y fanfarria (RTA.fanfarria); después, el trofeo nuevo y la
       etapa nueva del Muro, si las hay.
   Lógica en vigilia.js (VIG), guardado en vigilia-nube.js (VIGN), frases en muro-frases.js (MUROF).
   Imágenes NO incrustadas: img/muro/sala.jpg (1792×768), orsen.jpg, emblema.png, libro.png, arcon.png, img/vigilia/*.png.
   API: MURO.build/fit/show/leave/focus/apunta. */
const MURO=(()=>{
const W0=1792,H0=768,VIS=[130,1662];
const VOZ="Orsen Valdrake",CARGO="Voz del Muro",IV="img/vigilia/";
/* Zonas en px de la lámina: 0 = la Voz, 1 = el Intendente (el guardia y su arcón), 2 = el libro. Si cambia la lámina, hay que medirlas otra vez. */
const Z=[{k:"habla",n:VOZ,t:CARGO,poly:"735,300 780,262 880,262 935,300 985,400 990,470 715,470 718,400",lab:[860,150],aria:VOZ+", "+CARGO},
 {k:"int",n:"El Intendente",t:"Atiende abajo, en la Brecha",poly:"1290,80 1340,80 1345,215 1395,250 1440,300 1505,330 1515,560 1500,600 1650,600 1660,740 1380,740 1210,700 1240,540 1235,390 1260,280",lab:[1400,30],aria:"El Intendente, la Intendencia del Muro"},
 {k:"libro",n:"El libro de la vigilia",t:"Marcas, órdenes, trofeos y memorial",poly:"508,410 720,388 742,440 730,535 520,545 500,480",lab:[620,300],aria:"El libro de la vigilia"}];
/* dónde se cuelga cada trofeo: [x del centro, y de arriba, ancho] en px de la lámina; todo dentro de la franja que siempre se ve (x 130-1662) */
const PARED={mascara:[178,96,62],rasgado:[262,70,50],cadena:[205,300,110],dorado:[483,96,40],campanilla:[430,212,32],yelmo:[1592,160,80],montana:[255,585,130],angular:[400,640,84]};
let built=false,typ=0,fr=0,quien=0,cola=[];
const el=()=>document.getElementById("muro"),q=s=>el().querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const H=()=>typeof HS!=="undefined"&&Array.isArray(HS)?HS:[];
const Hc=()=>H().filter(h=>typeof TRAV==="undefined"||!TRAV.fuera(h));   /* travesías (2026-12-12): quien está en el mar no se presenta */
const clave=h=>String((h&&(h.id||h.name))||"prueba");
const QK="psn-muro-quien";
const yo=()=>{const L=Hc();if(!L.length)return null;if(quien>=L.length)quien=0;return L[quien]};
const hv=()=>{const h=yo();return h?VIG.heroe(h):null};
const C=()=>VIGN.get();
const n=s=>String(s).replace(/\{n\}/g,(yo()||{}).name||"");
const mi=t=>t.charAt(0).toLowerCase()+t.slice(1);
const rangoCia=()=>VIG.rangoCompania(H().map(h=>VIG.heroe(h)));
const guarda=()=>{VIGN.guarda();try{if(typeof hfSave==="function")hfSave()}catch(e){}};
/* el que se presenta: el último que bajó a la Brecha (lo apunta brecha.js) */
function eligeQuien(){const L=Hc();let k="";try{k=localStorage.getItem(QK)||""}catch(e){}const i=L.findIndex(h=>clave(h)===k);quien=i>=0?i:0}
function html(){const src="img/muro/sala.jpg?v=2";   /* ?v=2: lámina sin el guardia de la izquierda (2026-12-11); que no salga la vieja de la caché */
 return`<div class="muBg" aria-hidden="true"></div>
<div class="muStage"><img class="muImg" src="${src}" width="${W0}" height="${H0}" alt="">
<div class="muTrofeos"></div>
<img class="muPieza muLibro" src="img/muro/libro.png?v=2" alt="" style="left:502px;top:336px;width:232px">
<img class="muPieza muArcon" src="img/muro/arcon.png?v=2" alt="" style="left:1500px;top:592px;width:150px">
<svg class="muZ" viewBox="0 0 ${W0} ${H0}"><defs><filter id="muLit"><feComponentTransfer><feFuncR type="linear" slope="1.22"/><feFuncG type="linear" slope="1.18"/><feFuncB type="linear" slope="1.1"/></feComponentTransfer></filter><filter id="muSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter>
${Z.map((z,i)=>`<mask id="muCp${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}"><polygon points="${z.poly}" fill="#fff" filter="url(#muSoft)"/></mask>`).join("")}</defs>
${Z.map((z,i)=>`<g data-z="${i}">${z.k==="libro"?"":`<image href="${src}" width="${W0}" height="${H0}" mask="url(#muCp${i})" filter="url(#muLit)"/>`}<polygon class="muHit" points="${z.poly}" data-mu="${z.k}" data-i="${i}" tabindex="0" role="button" aria-label="${z.aria}"/></g>`).join("")}</svg>
${Z.map((z,i)=>`<div class="muLab" data-l="${i}" style="left:${z.lab[0]}px;top:${z.lab[1]}px" aria-hidden="true"><b>${z.n}</b><i>${z.t}</i></div>`).join("")}</div>
<div class="muVig" aria-hidden="true"></div>
<button class="muBack" type="button" data-mu="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="muDi" hidden role="dialog" aria-label="${VOZ}, ${CARGO}">
 <img class="muDiFoto" src="img/muro/orsen.jpg" alt="">
 <div class="muDiDer">
  <div class="muDiCab"><span class="muDiN"><b>${VOZ}</b><i>${CARGO}</i></span><span class="muDiInfo"><button class="muQuien" type="button" data-mu="quien"></button><span class="muCen"></span></span></div>
  <p class="muDiTxt" aria-live="polite"></p>
  <div class="muDiCuerpo"></div>
  <div class="muDiOpc"></div>
 </div>
</div>
<div class="muCer" hidden role="dialog" aria-modal="true"></div>`}
/* La lámina cubre la pantalla sin recortar la franja VIS. */
function fit(){const E=el();if(!E||E.hidden||!built)return;const M=typeof CAB!=="undefined"?CAB.marco():{top:0,pie:0},W=E.clientWidth||innerWidth,H=(E.clientHeight||innerHeight)-M.top-M.pie;   /* 2026-12-27: la lámina, en el hueco entre la barra y la cinta (cabecera.js) */
 const sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));let ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));
 q(".muStage").style.transform=`translate(${ox.toFixed(1)}px,${((H-H0*sc)/2+M.top).toFixed(1)}px) scale(${sc.toFixed(4)})`}
function hot(i){const E=el();E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".muLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i));q(".muLibro").classList.toggle("on",i===2);q(".muArcon").classList.toggle("on",i===1)}
function insignia(r,cl){return r?`<img class="${cl||"muIns"}" src="${IV}r${r}.png" alt="">`:""}
/* ---------- la ventana de Orsen: el héroe que se presenta y la ceniza, arriba a la derecha ---------- */
function cabecera(){if(!built)return;const h=yo(),v=hv(),c=C(),b=q(".muQuien");
 b.innerHTML=h?`${insignia(v.rango)}<span><small>Se presenta</small><b>${esc(h.name)}</b><i>${esc(VIG.rango(v).n)}${v.ascenso?" · ascenso pendiente":""}</i></span>${Hc().length>1?`<em aria-hidden="true">⇄</em>`:""}`:`<span><small>Se presenta</small><b>Nadie</b><i>${H().length?"Toda la compañía está en el mar":"Crea un héroe en la Posada"}</i></span>`;
 b.setAttribute("aria-label",h?"Se presenta "+h.name+", "+VIG.rango(v).n+(Hc().length>1?". Pulsa para cambiar de héroe":""):"No hay héroes en la compañía");
 const E=VIG.D.ETAPAS[VIG.etapa(c.libro.cronica.acum)];
 q(".muCen").innerHTML=`<b>${c.ceniza}</b><span>ceniza de vigilia</span><i>El Muro: ${esc(E.n.toLowerCase())}</i>`}
function trofeos(){const T=C().libro.trofeos,c=q(".muTrofeos");
 c.innerHTML=VIG.D.TROFEOS.filter(t=>t.pared&&T[t.id]&&PARED[t.id]).map(t=>{const[x,y,w]=PARED[t.id];return`<img class="muTrofeo" src="${IV}t-${t.id}.png" alt="" title="${esc(t.n)} · ${esc(T[t.id].heroe||"la compañía")}, ${esc(VIG.fecha(T[t.id].fecha))}" style="left:${x-w/2}px;top:${y}px;width:${w}px">`}).join("")}
const tinta=(k,t)=>`<button class="muTin" type="button" data-mu="${k}">${t}</button>`;
const OPC=()=>hv()?tinta("hablar","Hablar")+tinta("ordenes","Órdenes")+tinta("parte","El parte")+tinta("cierra","Despedirse"):tinta("cierra","Despedirse");
/* Orsen dice algo: la frase se escribe; debajo, lo que toque (órdenes, parte) y las opciones */
function dice(txt,cuerpo){const D=q(".muDi"),t=q(".muDiTxt");clearInterval(typ);cabecera();D.hidden=false;
 q(".muDiCuerpo").innerHTML=cuerpo||"";q(".muDiCuerpo").hidden=!cuerpo;q(".muDiOpc").innerHTML=OPC();
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)t.textContent=txt;
 else{let k=0;t.textContent="";typ=setInterval(()=>{k+=2;t.textContent=txt.slice(0,k);if(k>=txt.length)clearInterval(typ)},22)}
 const f=D.querySelector('[data-mu="acepta"]')||D.querySelector('[data-mu="hablar"]')||D.querySelector('[data-mu="cierra"]');if(f)f.focus({preventScroll:true})}
function cierra(){const D=q(".muDi");if(!D)return;clearInterval(typ);D.hidden=true;q(".muDiCuerpo").innerHTML=""}
const saludo=()=>{const v=hv(),L=MUROF.orsen[v?v.rango:0];dice(n(L[fr++%L.length]))};
function orsen(){const v=hv();if(!v){dice(H().length?"Tu gente está en el mar. Aquí no se presenta nadie que no pise tierra.":"Sin nombre no hay guardia. Busca a alguien en la Posada y vuelve.");return}
 if(!v.presentado){VIG.presenta(v);guarda();dice(n(MUROF.presenta),cuerpoOrdenes());return}
 saludo()}
function hablar(){const v=hv();if(!v)return;const e=VIG.etapa(C().libro.cronica.acum);
 if(fr%3===2){const L=MUROF.muro[e];fr++;dice(L[fr%L.length]);return}saludo()}   /* una de cada tres, del Muro; si no, según el rango */
function cuerpoOrdenes(){const v=hv();VIG.presenta(v);const p=VIG.ofrecePrueba(v),R=VIG.D.RANGOS,sig=R[v.rango+1];let pr="";
 if(v.ascenso)pr=`<div class="muPr hecha"><b>Prueba cumplida</b><span>${esc(R[v.ascenso].n)}: la ceremonia te espera.</span></div>`;
 else if(p)pr=`<div class="muPr${v.prueba&&v.prueba.aceptada?" ok":""}"><b>Prueba de ascenso · ${esc(sig.n)}</b><span><i>«${esc(p.n)}»</i> ${esc(p.txt)}</span>${v.prueba&&v.prueba.aceptada?`<em>Aceptada. Cuenta en tu próxima vigilia.</em>`:tinta("acepta","Aceptar la prueba")}</div>`;
 else if(sig)pr=`<div class="muPr no"><b>Prueba de ascenso · ${esc(sig.n)}</b><span>Te la daré con ${sig.ord} órdenes cumplidas (llevas ${v.ordenes}).</span></div>`;
 else pr=`<div class="muPr hecha"><b>Hermano de la Cerradura</b><span>No hay rango más alto.</span></div>`;
 return`<p class="muSub">Órdenes de guardia · ${v.ordenes} ${v.ordenes===1?"cumplida":"cumplidas"}</p>${pr}
 <ul class="muOrd">${v.abiertas.map(id=>{const o=VIG.orden(id);return`<li><span>${esc(o.n)}</span><i>${o.rango?"rango "+VIG.ROM(o.rango):"sin rango"}</i><b>${o.ceniza} ceniza</b></li>`}).join("")}</ul>
 <p class="muNota">Se cumplen en la Brecha y cuentan aunque caigas, si lo pedido se logró. Al cumplir una, te doy otra.</p>`}
function ordenes(){const v=hv();if(!v)return;const b=cuerpoOrdenes();guarda();
 const T=["Esto es lo que el Muro espera de ti.","Tus órdenes. No las pierdas.","Cúmplelas y hablaremos de tu rango."];dice(T[fr++%T.length],b)}
function parte(){const P=VIG.parteDe(VIG.hoy()),dd=C().libro.partes[VIG.hoy()];
 dice(MUROF.parte.replace("{p}",P.n).replace("{c}",mi(P.contra)).replace("{f}",mi(P.favor)),
  `<p class="muSub">El parte de hoy · ${esc(VIG.fecha(VIG.hoy()))} · vale para todas las vigilias del día</p>
 <div class="muParte"><b>${esc(P.n)}</b><p><i>En contra.</i> ${esc(P.contra)}.</p><p><i>A favor.</i> ${esc(P.favor)}.</p></div>
 <p class="muNota">La primera vigilia del día de cada héroe da ceniza de más: una por cada tres oleadas limpias.${dd&&dd.ola?` Marca de hoy: oleada ${VIG.ROM(dd.ola)}${dd.heroe?" ("+esc(dd.heroe)+")":""}.`:""}</p>`)}
/* ---------- ceremonias al entrar: ascenso, trofeo nuevo, etapa nueva ---------- */
function ceremonias(){cola=[];const c=C();
 for(const h of Hc()){const v=VIG.heroe(h);if(v.ascenso)cola.push({k:"asc",h})}
 for(const id of c.pendiente.trofeos)cola.push({k:"tro",id});
 if(c.pendiente.etapa)cola.push({k:"eta",e:c.pendiente.etapa});
 siguiente(true)}
function siguiente(inicio){const M=q(".muCer");const x=cola.shift();if(!x){M.hidden=true;M.innerHTML="";cabecera();trofeos();if(!inicio)orsen();return}const c=C();
 if(x.k==="asc"){const L=Hc();quien=Math.max(0,L.indexOf(x.h));const v=VIG.heroe(x.h),r=VIG.asciende(v);if(r)typeof SON!=="undefined"&&SON.ui("sube");VIG.revisa(c,L.map(h=>VIG.heroe(h)),x.h.name,VIG.hoy());guarda();cabecera();
  M.innerHTML=`<div class="muCerIn"><small>Ceremonia de ascenso</small>${insignia(r,"muCerIns")}<b>${esc(VIG.D.RANGOS[r].n)}</b><i>${esc(x.h.name)}</i><p>${esc(MUROF.asciende[r].replace(/\{n\}/g,x.h.name))}</p>${tinta("sigue","A la orden")}</div>`;
  M.hidden=false;try{if(typeof RTA!=="undefined"&&RTA.fanfarria)RTA.fanfarria()}catch(e){}}
 else if(x.k==="tro"){const T=VIG.D.TROFEOS.find(t=>t.id===x.id);c.pendiente.trofeos=c.pendiente.trofeos.filter(i=>i!==x.id);guarda();trofeos();
  if(!T){siguiente();return}M.innerHTML=`<div class="muCerIn tro"><small>Un trofeo para la pared</small><img class="muCerTro" src="${IV}t-${T.id}.png" alt=""><b>${esc(T.n)}</b><p>${esc(MUROF.trofeo[T.id]||T.como)}</p>${tinta("sigue","Seguir")}</div>`;M.hidden=false}
 else{c.pendiente.etapa=0;guarda();M.innerHTML=`<div class="muCerIn"><small>El estado del Muro</small><b>${esc(VIG.D.ETAPAS[x.e].n)}</b><p>${esc(MUROF.etapa[x.e])}</p>${tinta("sigue","Seguir")}</div>`;M.hidden=false}
 const b=M.querySelector('[data-mu="sigue"]');if(b)setTimeout(()=>b.focus({preventScroll:true}),60)}
/* ---------- acciones ---------- */
function act(k){
 if(k==="habla")orsen();
 else if(k==="int"){cierra();typeof CAB!=="undefined"&&CAB.aviso("El Intendente: «Atiendo abajo, al pie de la Brecha. La ceniza se gana y se gasta allí.»")}   /* 2026-12-28: la Intendencia se queda en la Brecha (brecha.js) */
 else if(k==="libro"){cierra();LIBRO.abre()}
 else if(k==="hablar")hablar();
 else if(k==="ordenes")ordenes();
 else if(k==="parte")parte();
 else if(k==="acepta"){const v=hv();if(v&&VIG.acepta(v)){guarda();dice("Aceptada. Que no tenga que repetírtela.",cuerpoOrdenes())}}
 else if(k==="cierra")cierra();
 else if(k==="quien"){const L=Hc();if(L.length>1){quien=(quien+1)%L.length;try{localStorage.setItem(QK,clave(yo()))}catch(e){}fr=0;orsen()}}
 else if(k==="sigue")siguiente();
 else if(k==="back")NAV("hub");
 if(built&&el())el().scrollTop=0}   /* nada debe desplazar la sala (un foco podía moverla unos píxeles) */
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 E.addEventListener("click",e=>{const b=e.target.closest("[data-mu]");if(b)act(b.dataset.mu)});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".muHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".muHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".muHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();act(h.dataset.mu)}
  else if(e.key==="Escape"&&!q(".muDi").hidden){e.preventDefault();cierra()}});
 q(".muImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 VIGN.on(()=>{if(typeof VIEW!=="undefined"&&VIEW==="muro"){cabecera();trofeos()}});
 fit()}
return{build,fit,leave(){if(built){hot(-1);cierra();try{INTEND.cierra();LIBRO.cierra()}catch(e){}}},
 show(){build();fr=0;eligeQuien();cierra();trofeos();requestAnimationFrame(fit);setTimeout(()=>{if(typeof VIEW!=="undefined"&&VIEW==="muro")ceremonias()},450)},
 focus(){const b=el().querySelector(".muHit");if(b)b.focus({preventScroll:true})},
 apunta(h){try{localStorage.setItem(QK,clave(h))}catch(e){}}};
})();
