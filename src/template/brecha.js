/* LA BRECHA · pantallas (2026-12-11). Diseño: docs/superpowers/specs/2026-12-11-la-brecha-design.md. Todo DE LA CASA.
   Solo PANTALLAS: la lógica es de rt-brecha.js (RTBR), la pintura de rt-pintura-brecha.js (RTPB) y el lienzo y la interfaz son los de la vista #exped
   (expedicion.js), a la que esto se presenta como «otro director» (EXPED.dirige).
   Recorrido: pin «La Brecha» del hub -> pergamino sobre la lámina del hub («¿Quién baja?», con la mejor oleada de cada héroe, y «El libro de la
   vigilia») -> partida en el patio -> tras cada oleada limpia, la hoja de dones de siempre -> tras cada oleada mayor y cada Heraldo, la CAMPANA
   («Retirarse» con todo o «Seguir») -> al caer, retirarse o dejar la vigilia desde la pausa, la hoja final -> «Volver a bajar» o «Volver a Varek's Hold».
   Cobro (RTBR.cobro): retirarse = todo; caer o abandonar = la mitad. NO renueva la Tienda ni el tablón del Filo, NO deja guardar un don y NO lleva encargos.
   EL LIBRO DE LA VIGILIA: desde el 2026-12-11 vive en la vigilia del Muro (vigilia.js, VIGN: «psn-vigilia-v1» y Supabase), con el parte del día,
   las órdenes, los trofeos, el memorial y la crónica. El viejo «psn-brecha-v1» se traslada solo. Se abre con LIBRO.abre() (libro.js).
   LA VIGILIA DEL MURO (2026-12-11): en «¿Quién baja?» se ven el parte del día, la insignia, la prueba y las órdenes de cada héroe; si hay
   provisiones en el arcón, se eligen hasta dos antes de bajar. RTBR.prepara(VIG.mods(...)) lleva todo eso a la partida. Al acabar,
   VIG.cierra reparte la ceniza, cumple órdenes y la prueba aceptada (el ascenso se da en la sala), apunta el libro y cuelga trofeos.
   La clave de un héroe es su id de la Taberna (h.id); si no tiene, su nombre.
   API: BRECHA.abre(). */
const BRECHA=(()=>{
let api=null,cur=null,mejor=0,espera=0,oido=false;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rom=n=>RTBR.romano(n);
const tiempo=t=>{const s=Math.floor(t||0);return Math.floor(s/60)+":"+("0"+s%60).slice(-2)};
const real=h=>typeof HS!=="undefined"&&Array.isArray(HS)&&HS.includes(h);
const clave=f=>{const h=f&&f.src;return String((h&&(h.id||h.name))||(f&&f.nombre)||"prueba")};
const lee=()=>VIGN.get().libro;
let elige=[],sel=null;   /* provisiones elegidas para bajar y el héroe elegido */
const dones=L=>{const c=new Map;for(const id of L)c.set(id,(c.get(id)||0)+1);return[...c].map(([id,n])=>((RTR.DONES.L.find(x=>x.id===id)||{}).n||id)+(n>1?" ×"+n:"")).join(", ")};

/* ---------- el pergamino de entrada, sobre la lámina del hub ---------- */
const min=t=>t.charAt(0).toLowerCase()+t.slice(1);   /* «Capataces…» -> «capataces…», sin tocar los nombres propios de dentro */
const hvDe=f=>f&&real(f.src)?VIG.heroe(f.src):null;
function portada(quieto){const L=lee(),F=api.fichas(),P0=VIG.parteDe(VIG.hoy());clearInterval(espera);
 const P=RUTA.pergamino(`<h4>La Brecha</h4><div class="ruFell">Oleadas sin fin al pie del Muro</div>
 <p class="brNota">Aquí no hay misión ni salida: se aguanta lo que se pueda. Cada oleada limpia da un don y ceniza de vigilia. Cuando suene la campana, retírate con todo o sigue: si caes, te llevas la mitad.</p>
 <p class="brParte"><b>El parte de hoy: ${esc(P0.n)}.</b> <i>En contra:</i> ${esc(min(P0.contra))}. <i>A favor:</i> ${esc(min(P0.favor))}.</p>
 <div class="ruFell brQuien">¿Quién baja?</div>${F.length?"":`<p class="brNota">Toda la compañía está en el mar. Espera a que vuelva algún barco del Puerto.</p>`}
 <div class="ruHeroes">${F.map((f,i)=>{const m=L.heroes[clave(f)],v=hvDe(f),R=v?VIG.rango(v):null,pr=v&&v.prueba&&v.prueba.aceptada?VIG.D.RANGOS[v.rango+1].prueba:null;
  return`<button class="ruHer" type="button" data-i="${i}"><b>${v&&v.rango?`<img class="brIns" src="img/vigilia/r${v.rango}.png" alt="">`:""}${esc(f.nombre)}</b><i>${esc([f.clase,f.raza,"nivel "+f.nivel].filter(Boolean).join(" · "))}${R?" · "+esc(R.n):""}</i><small>${m?"Mejor oleada: "+rom(m.ola)+" · "+tiempo(m.t)+" · "+m.bajas+" abatidos":"Aún no ha bajado"}</small>${v&&v.presentado?`<small class="brOrd">${pr?"Prueba: «"+esc(pr.n)+"» · ":""}${v.abiertas.length} órdenes abiertas</small>`:v?`<small class="brOrd">Aún no se ha presentado a Orsen, en el Muro</small>`:""}</button>`}).join("")}</div>
 <div class="ruPie"><button class="ruTinta" type="button" data-br="int">${cenizaB()}</button><button class="ruTinta" type="button" data-br="libro">El libro de la vigilia</button><button class="ruTinta" type="button" data-br="hub">Volver a Varek's Hold</button></div>`,".ruHer",quieto);
 P.onclick=e=>{const h=e.target.closest(".ruHer");if(h){previo(F[+h.dataset.i],h);return}const b=e.target.closest("[data-br]");if(!b)return;if(b.dataset.br==="libro")LIBRO.abre("marcas");else if(b.dataset.br==="int")intend(null,()=>portada(true));else if(b.dataset.br==="hub")NAV("hub")}}
/* LA INTENDENCIA SE QUEDA EN LA BRECHA (2026-12-28, paso 5 del pueblo; recorte que eligió Nacho): con la ceniza se compra aquí, antes de bajar.
   Sin héroe (en «¿Quién baja?») vale para lo de la compañía; con él (su hoja de antes de bajar), también para sus provisiones, que piden su rango. */
function intend(f,alCerrar){const L=typeof MUROF!=="undefined"&&MUROF.intendente||[""],h=f&&real(f.src)?f.src:null;
 INTEND.abre({frase:L[Math.floor(Math.random()*L.length)],heroe:h,hv:h?VIG.heroe(h):null,rangoCia:VIG.rangoCompania((typeof HS!=="undefined"&&Array.isArray(HS)?HS:[]).map(x=>VIG.heroe(x))),volver:"Volver a la Brecha",
  alCambiar:()=>{VIGN.guarda();try{if(typeof hfSave==="function")hfSave()}catch(e){}},alCerrar})}
const cenizaB=()=>{try{return`La Intendencia <i>(${VIGN.get().ceniza} de ceniza)</i>`}catch(e){return"La Intendencia"}};
/* antes de bajar: sus órdenes y la prueba aceptada, y las provisiones del arcón (como mucho dos). Sin provisiones ni vigilia, baja directamente */
function previo(f,boton){const v=hvDe(f),C=VIGN.get(),ids=Object.keys(C.prov).filter(k=>C.prov[k]>0);sel=f;elige=[];
 if(!v||(!ids.length&&!v.presentado)){baja(f,boton);return}pinta(boton)}
function pinta(){const f=sel,v=hvDe(f),C=VIGN.get(),ids=Object.keys(C.prov).filter(k=>C.prov[k]>0),R=VIG.D.RANGOS,pr=v.prueba&&v.prueba.aceptada?R[v.rango+1].prueba:null;
 const P=RUTA.pergamino(`<h4>${esc(f.nombre)}</h4><div class="ruFell">${esc(VIG.rango(v).n)} · ${v.ordenes} ${v.ordenes===1?"orden cumplida":"órdenes cumplidas"}</div>
 ${pr?`<p class="brNota"><b>Prueba aceptada · «${esc(pr.n)}»:</b> ${esc(pr.txt)}</p>`:v.presentado&&VIG.ofrecePrueba(v)?`<p class="brNota"><i>Orsen tiene una prueba para ti en el Muro: acéptala allí antes de bajar o no contará.</i></p>`:""}
 ${v.abiertas.length?`<div class="ruFell brQuien">Órdenes de guardia</div><ul class="brOrdL">${v.abiertas.map(id=>{const o=VIG.orden(id);return`<li>${esc(o.n)} <i>· ${o.ceniza} ceniza</i></li>`}).join("")}</ul>`:""}
 ${ids.length?`<div class="ruFell brQuien">Provisiones del arcón · elige hasta ${VIG.D.MAXPROV}</div><div class="brProv">${ids.map(id=>{const p=VIG.D.PROV.find(x=>x.id===id),on=elige.includes(id);return`<button type="button" class="ruTinta brPv${on?" on":""}" data-pv="${id}" aria-pressed="${on}">${on?"✓ ":""}${esc(p.n)} <i>(${C.prov[id]})</i></button>`}).join("")}</div>`:""}
 <div class="ruPie"><button class="ruTinta" type="button" data-br="baja">Bajar al patio</button><button class="ruTinta" type="button" data-br="int">${cenizaB()}</button><button class="ruTinta" type="button" data-br="vuelve">Volver</button></div>`,'[data-br="baja"]',true);
 P.onclick=e=>{const pv=e.target.closest("[data-pv]");if(pv){const id=pv.dataset.pv;if(elige.includes(id))elige=elige.filter(x=>x!==id);else if(elige.length<VIG.D.MAXPROV)elige.push(id);pinta();return}
  const b=e.target.closest("[data-br]");if(!b)return;if(b.dataset.br==="baja")baja(sel,b);else if(b.dataset.br==="int")intend(sel,()=>pinta());else portada(true)}}
/* baja al patio con el héroe f. Si las láminas de la muralla aún no han llegado, espera un momento (como mucho, 12 s) */
function baja(f,boton){if(!f)return;const t0=Date.now();clearInterval(espera);
 const va=()=>{clearInterval(espera);cur=f;mejor=(lee().heroes[clave(f)]||{}).ola||0;
  /* la vigilia: el parte, las fortificaciones, los adornos y las provisiones (que salen del arcón al bajar) */
  const C=VIGN.get(),ok=real(f.src),pv=ok?elige.filter(id=>C.prov[id]>0):[];for(const id of pv){C.prov[id]--;if(C.prov[id]<=0)delete C.prov[id]}
  RTBR.prepara(VIG.mods(C,VIG.parteDe(VIG.hoy()),pv));elige=[];if(ok){VIGN.guarda();try{MURO.apunta(f.src)}catch(e){}}
  RTU.textos({sal:"Dejar la vigilia",nota:"Si dejas la vigilia, cuenta como caer: te llevas la mitad de lo ganado."});
  api.partida(f,{mapa:"brecha",rotulo:["La Brecha","Vigilia sin fin"],ayuda:true});const e=api.est();if(e)RTU.brecha(Object.assign(RTBR.modelo(e),{mejor}))};
 if(RTPB.listo()){va();return}RTPB.pide();if(boton){const s=boton.querySelector("small");if(s)s.textContent="Bajando al patio…"}
 espera=setInterval(()=>{if(RTPB.listo()||Date.now()-t0>12000)va()},150)}

/* ---------- durante la partida ---------- */
function alPaso(est){RTU.brecha(Object.assign(RTBR.modelo(est),{mejor}));
 /* la campana: después de los dones, y solo si nada más tiene la partida parada */
 if(est.brecha.campana&&!est.fin&&est.dones&&!est.dones.oferta&&est.dones.cola<=0&&!RT.enPausa()){RT.pausa("campana");if(RT.motivo()==="campana")campana(est)}}
function campana(est){const c=RTBR.cobro(est,"retirada");
 RTU.hoja("campana",`<h2 id="rtPT">Suena la campana</h2><p class="rtPM">Oleada ${rom(c.marca)} limpia. Llevas <b>${c.oro}</b> de oro y <b>${c.xp}</b> de experiencia.</p>
<button class="rtLink" type="button" data-br="retira">Retirarse</button><small>Te lo llevas todo y la vigilia termina.</small>
<button class="rtLink" type="button" data-br="seguir">Seguir</button><small>Vienen más, y más duros. Si caes, te llevas la mitad.</small>`,'[data-br="seguir"]')}
/* ---------- el final: caída, retirada o abandono ---------- */
function final(est){try{REG.deEst(est,{modo:"brecha",oleada:est.brecha?est.brecha.L:0,fin:est.fin&&est.fin.motivo||""})}catch(e){}const c=RTBR.cobro(est),f=cur,h=f&&f.src,ok=real(h),ret=c.motivo==="retirada";let sube=false,inf=null;RTU.brecha(Object.assign(RTBR.modelo(est),{mejor}));
 /* la vigilia del Muro: ceniza, órdenes, prueba, libro, Muro y trofeos. El héroe de prueba no apunta nada */
 if(ok){try{const res=RTBR.resumen(est),C=VIGN.get();inf=VIG.cierra(C,VIG.heroe(h),res,{clave:clave(f),heroe:f.nombre,parte:VIG.parteDe(VIG.hoy()),hvs:HS.filter(x=>x!==h).map(x=>VIG.heroe(x))});VIGN.guarda()}catch(e){inf=null}}
 const r={nueva:!!(inf&&inf.marcaNueva)};
 /* al héroe de la Taberna: experiencia, oro, y vuelve curado, como tras una expedición. El héroe de prueba no guarda nada */
 if(ok){try{if(typeof TAB!=="undefined")TAB.xp(h)}catch(e){}h.xpx=(+h.xpx||0)+c.xp;h.gold=(+h.gold||0)+c.oro;h.hp=h.hpMax;if(h.pwMax!=null)h.pw=h.pwMax;
  try{if(typeof TAB!=="undefined"&&TAB.sube)sube=TAB.sube(h)>0;if(typeof hfSave==="function")hfSave();if(typeof TAB!=="undefined")TAB.paint()}catch(e){}}
 const D=c.dones.length?dones(c.dones):"";
 RTU.hoja("fin",`<h2 id="rtPT">${ret?"Retirada":"Vigilia terminada"}</h2>
<p class="rtPM">${esc(f?f.nombre:"")} ${ret?"se retira del patio por su propio pie.":c.motivo==="abandono"?"deja la vigilia en la oleada "+rom(c.oleada)+".":"ha caído en la oleada "+rom(c.oleada)+"."}</p>
<div class="brFin"><span>Última oleada limpia</span><b>${c.marca?rom(c.marca):"Ninguna"}</b>${r.nueva?`<em>Marca nueva</em>`:mejor?`<i>Su mejor oleada: ${rom(mejor)}</i>`:""}</div>
<p class="rtRes"><b>${tiempo(c.t)}</b> · <b>${c.bajas}</b> ${c.bajas===1?"abatido":"abatidos"} · <b>${c.dones.length}</b> ${c.dones.length===1?"don":"dones"}</p>
${D?`<small class="brDones">${esc(D)}</small>`:""}
<div class="rtPremio"><h3>${ret?"Te lo llevas todo":"Te llevas la mitad"}</h3><p><b>+${c.xp}</b> de experiencia · <b>+${c.oro}</b> de oro${inf?` · <b>+${inf.ceniza}</b> de ceniza de vigilia`:""}</p>${ok?"":`<p><i>Héroe de prueba: no se guarda nada.</i></p>`}</div>
${inf&&(inf.ordenes.length||inf.prueba||inf.primera||inf.trofeos.length||inf.etapa)?`<small class="brVig">${[inf.ordenes.length?(inf.ordenes.length===1?"Orden cumplida: ":"Órdenes cumplidas: ")+inf.ordenes.map(o=>o.n).join("; "):"",inf.primera?"Primera vigilia del día: +"+inf.primera+" de ceniza":"",inf.prueba?"Prueba «"+inf.prueba.n+"» cumplida: Orsen quiere verte en el Muro":"",inf.trofeos.length?"Trofeo: "+inf.trofeos.map(t=>t.n).join(", "):"",inf.etapa?"El Muro: "+VIG.D.ETAPAS[inf.etapa].n.toLowerCase():""].filter(Boolean).map(esc).join(" · ")}</small>`:""}
${inf&&inf.prueba?`<button class="rtLink" type="button" data-br="muro">Al Muro: ¡ascenso!</button>`:""}
${sube?`<button class="rtLink" type="button" data-br="tab">A la Posada: ¡sube de nivel!</button>`:""}
<button class="rtLink" type="button" data-br="otra">Volver a bajar</button>
<button class="rtLink rtMen" type="button" data-br="hub">Volver a Varek's Hold</button>`,'[data-br="otra"]')}
/* los enlaces de la campana y de la hoja final (los del pergamino los lleva él) */
function clic(e){const b=e.target.closest(".rtVelo [data-br]");if(!b||!api)return;const k=b.dataset.br,est=api.est();
 if(k==="seguir"){if(est&&RTBR.campana(est,true)){RTU.cierra();RT.sigue();RTU.foco()}}
 else if(k==="retira"){if(est&&RTBR.campana(est,false)){api.termina();final(est)}}
 else if(k==="otra")entra(api);
 else if(k==="hub")NAV("hub");
 else if(k==="muro")NAV("muro");
 else if(k==="tab"){NAV("tab");setTimeout(()=>{try{TAB.levelUps()}catch(x){}},750)}}
/* ---------- el director, para expedicion.js ---------- */
function entra(a){api=a;clearInterval(espera);RTPB.pide();RT.para();RTU.cierra();RTU.brecha(null);RTU.textos(null);RTU.objetivos(null);RTU.rotulo("La Brecha","Vigilia sin fin");
 if(!oido){oido=true;const E=document.getElementById("exped");if(E)E.addEventListener("click",clic)}
 PUERTA(true);portada()}
const DIRECTOR={sinMapa:true,entra,alPaso,alFin:final,
 /* «Dejar la vigilia», desde la pausa: cuenta como caer */
 alSalir(){const est=api&&api.est();if(!est||est.fin){NAV("hub");return}RTBR.abandona(est);api.termina();RTU.cierra();final(est)},
 sale(){clearInterval(espera);RTU.brecha(null);RTU.textos(null)}};
return{abre(){EXPED.dirige(DIRECTOR);NAV("exped")}};
})();
