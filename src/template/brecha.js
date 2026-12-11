/* LA BRECHA · pantallas (2026-12-11). Diseño: docs/superpowers/specs/2026-12-11-la-brecha-design.md. Todo DE LA CASA.
   Solo PANTALLAS: la lógica es de rt-brecha.js (RTBR), la pintura de rt-pintura-brecha.js (RTPB) y el lienzo y la interfaz son los de la vista #exped
   (expedicion.js), a la que esto se presenta como «otro director» (EXPED.dirige).
   Recorrido: pin «La Brecha» del hub -> pergamino sobre la lámina del hub («¿Quién baja?», con la mejor oleada de cada héroe, y «El libro de la
   vigilia») -> partida en el patio -> tras cada oleada limpia, la hoja de dones de siempre -> tras cada oleada mayor y cada Heraldo, la CAMPANA
   («Retirarse» con todo o «Seguir») -> al caer, retirarse o dejar la vigilia desde la pausa, la hoja final -> «Volver a bajar» o «Volver a Varek's Hold».
   Cobro (RTBR.cobro): retirarse = todo; caer o abandonar = la mitad. NO renueva la Tienda ni el tablón del Filo, NO deja guardar un don y NO lleva encargos.
   EL LIBRO DE LA VIGILIA: localStorage «psn-brecha-v1» = {v, heroes:{clave:{heroe,ola,t,bajas,fecha}}, mejores:[cinco]} (RTBR.apunta). Solo local.
   La clave de un héroe es su id de la Taberna (h.id); si no tiene, su nombre.
   API: BRECHA.abre(). */
const BRECHA=(()=>{
const KEY="psn-brecha-v1";
let api=null,cur=null,mejor=0,espera=0,oido=false;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rom=n=>RTBR.romano(n);
const tiempo=t=>{const s=Math.floor(t||0);return Math.floor(s/60)+":"+("0"+s%60).slice(-2)};
const real=h=>typeof HS!=="undefined"&&Array.isArray(HS)&&HS.includes(h);
const clave=f=>{const h=f&&f.src;return String((h&&(h.id||h.name))||(f&&f.nombre)||"prueba")};
const lee=()=>{let L=null;try{L=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}return RTBR.apunta(L,null).libro};
const guarda=L=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}};
const hoy=()=>{const d=new Date();return("0"+d.getDate()).slice(-2)+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+d.getFullYear()};
const dones=L=>{const c=new Map;for(const id of L)c.set(id,(c.get(id)||0)+1);return[...c].map(([id,n])=>((RTR.DONES.L.find(x=>x.id===id)||{}).n||id)+(n>1?" ×"+n:"")).join(", ")};

/* ---------- el pergamino de entrada, sobre la lámina del hub ---------- */
function portada(quieto){const L=lee(),F=api.fichas();clearInterval(espera);
 const P=RUTA.pergamino(`<h4>La Brecha</h4><div class="ruFell">Oleadas sin fin al pie del Muro</div>
 <p class="brNota">Aquí no hay misión ni salida: se aguanta lo que se pueda. Cada oleada limpia da un don. Cuando suene la campana, retírate con todo o sigue: si caes, te llevas la mitad.</p>
 <div class="ruFell brQuien">¿Quién baja?</div>
 <div class="ruHeroes">${F.map((f,i)=>{const m=L.heroes[clave(f)];return`<button class="ruHer" type="button" data-i="${i}"><b>${esc(f.nombre)}</b><i>${esc([f.clase,f.raza,"nivel "+f.nivel].filter(Boolean).join(" · "))}</i><small>${m?"Mejor oleada: "+rom(m.ola)+" · "+tiempo(m.t)+" · "+m.bajas+" abatidos":"Aún no ha bajado"}</small></button>`}).join("")}</div>
 <div class="ruPie"><button class="ruTinta" type="button" data-br="libro">El libro de la vigilia</button><button class="ruTinta" type="button" data-br="hub">Volver a Varek's Hold</button></div>`,".ruHer",quieto);
 P.onclick=e=>{const h=e.target.closest(".ruHer");if(h){baja(F[+h.dataset.i],h);return}const b=e.target.closest("[data-br]");if(!b)return;if(b.dataset.br==="libro")libro();else if(b.dataset.br==="hub")NAV("hub")}}
function libro(){const L=lee(),M=L.mejores;
 const P=RUTA.pergamino(`<h4>El libro de la vigilia</h4><div class="ruFell">Las cinco mejores vigilias de la compañía</div>
 <div class="brLibro">${M.length?M.map((m,i)=>`<div class="brLin"><span class="brPos">${i+1}</span><span class="brQue"><b>${esc(m.heroe)}</b><i>${tiempo(m.t)} · ${m.bajas} abatidos${m.fecha?" · "+esc(m.fecha):""}</i></span><span class="brOla">${rom(m.ola)}</span></div>`).join(""):`<p class="brNota">Nadie ha bajado todavía.</p>`}</div>
 <div class="ruFell brPieL">Manda la última oleada limpia; a igualdad, el menor tiempo.</div>
 <div class="ruPie"><button class="ruTinta" type="button" data-br="vuelve">Volver</button></div>`,'[data-br="vuelve"]',true);
 P.onclick=e=>{if(e.target.closest('[data-br="vuelve"]'))portada(true)}}
/* baja al patio con el héroe f. Si las láminas de la muralla aún no han llegado, espera un momento (como mucho, 12 s) */
function baja(f,boton){if(!f)return;const t0=Date.now();clearInterval(espera);
 const va=()=>{clearInterval(espera);cur=f;mejor=(lee().heroes[clave(f)]||{}).ola||0;
  RTU.textos({sal:"Dejar la vigilia",nota:"Si dejas la vigilia, cuenta como caer: te llevas la mitad de lo ganado.",don:"Lo pierdes al terminar la vigilia."});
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
function final(est){const c=RTBR.cobro(est),f=cur,h=f&&f.src,ok=real(h),ret=c.motivo==="retirada";let sube=false;RTU.brecha(Object.assign(RTBR.modelo(est),{mejor}));
 const r=RTBR.apunta(lee(),{clave:clave(f),heroe:f?f.nombre:"",ola:c.marca,t:c.t,bajas:c.bajas,fecha:hoy()});if(c.marca>=1)guarda(r.libro);
 /* al héroe de la Taberna: experiencia, oro, y vuelve curado, como tras una expedición. El héroe de prueba no guarda nada */
 if(ok){try{if(typeof TAB!=="undefined")TAB.xp(h)}catch(e){}h.xpx=(+h.xpx||0)+c.xp;h.gold=(+h.gold||0)+c.oro;h.hp=h.hpMax;if(h.pwMax!=null)h.pw=h.pwMax;
  try{if(typeof TAB!=="undefined"&&TAB.sube)sube=TAB.sube(h)>0;if(typeof hfSave==="function")hfSave();if(typeof TAB!=="undefined")TAB.paint()}catch(e){}}
 const D=c.dones.length?dones(c.dones):"";
 RTU.hoja("fin",`<h2 id="rtPT">${ret?"Retirada":"Vigilia terminada"}</h2>
<p class="rtPM">${esc(f?f.nombre:"")} ${ret?"se retira del patio por su propio pie.":c.motivo==="abandono"?"deja la vigilia en la oleada "+rom(c.oleada)+".":"ha caído en la oleada "+rom(c.oleada)+"."}</p>
<div class="brFin"><span>Última oleada limpia</span><b>${c.marca?rom(c.marca):"Ninguna"}</b>${r.nueva?`<em>Marca nueva</em>`:mejor?`<i>Su mejor oleada: ${rom(mejor)}</i>`:""}</div>
<p class="rtRes"><b>${tiempo(c.t)}</b> · <b>${c.bajas}</b> ${c.bajas===1?"abatido":"abatidos"} · <b>${c.dones.length}</b> ${c.dones.length===1?"don":"dones"}</p>
${D?`<small class="brDones">${esc(D)}</small>`:""}
<div class="rtPremio"><h3>${ret?"Te lo llevas todo":"Te llevas la mitad"}</h3><p><b>+${c.xp}</b> de experiencia · <b>+${c.oro}</b> de oro</p>${ok?"":`<p><i>Héroe de prueba: no se guarda nada.</i></p>`}</div>
${sube?`<button class="rtLink" type="button" data-br="tab">A la Taberna: ¡sube de nivel!</button>`:""}
<button class="rtLink" type="button" data-br="otra">Volver a bajar</button>
<button class="rtLink rtMen" type="button" data-br="hub">Volver a Varek's Hold</button>`,'[data-br="otra"]')}
/* los enlaces de la campana y de la hoja final (los del pergamino los lleva él) */
function clic(e){const b=e.target.closest(".rtVelo [data-br]");if(!b||!api)return;const k=b.dataset.br,est=api.est();
 if(k==="seguir"){if(est&&RTBR.campana(est,true)){RTU.cierra();RT.sigue();RTU.foco()}}
 else if(k==="retira"){if(est&&RTBR.campana(est,false)){api.termina();final(est)}}
 else if(k==="otra")entra(api);
 else if(k==="hub")NAV("hub");
 else if(k==="tab"){NAV("tab");setTimeout(()=>{try{TAB.levelUps()}catch(x){}},750)}}
/* ---------- el director, para expedicion.js ---------- */
function entra(a){api=a;clearInterval(espera);RTPB.pide();RT.para();RTU.cierra();RTU.brecha(null);RTU.textos(null);RTU.objetivos(null);RTU.rotulo("La Brecha","Vigilia sin fin");
 if(!oido){oido=true;const E=document.getElementById("exped");if(E)E.addEventListener("click",clic)}
 PUERTA(true);portada()}
const DIRECTOR={sinMapa:true,entra,alPaso,alFin:final,
 /* «Dejar la vigilia», desde la pausa: cuenta como caer */
 alSalir(){const est=api&&api.est();if(!est||est.fin){NAV("hub");return}RTBR.abandona(est);api.termina();RTU.cierra();final(est)},
 sale(){clearInterval(espera);RTU.brecha(null);RTU.textos(null)}};
return{abre(){EXPED.dirige(DIRECTOR);NAV("exped")},libro:lee};
})();
