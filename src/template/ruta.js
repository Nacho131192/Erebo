/* MAPA DE RUTA Y PANTALLAS DE LA EXPEDICIÓN (fase 4, 2026-12-08). Solo PANTALLAS: la lógica es de rt-ruta.js (RTRU) y quien manda es expedicion.js.
   Maqueta elegida por Nacho (8-12-2026): forma A, «la carta del explorador»: todo el camino a la vista, sellos de tinta (provisionales: se verán más
   propuestas). Láminas en src/img/ruta/ (Pollinations, flux.2-klein-4b; no van incrustadas).
   Pantallas: preparar (antes de cruzar la Puerta) · carta (el mapa de ruta con la ficha de cada nodo) · decide (avanzar o volver) ·
   parada (refugio, buhonero, encuentro) · resumen (fin de la expedición) · tira (por dónde vas, durante la zona).
   API: RUTA.monta(el) · elegir(d) · preparar(d) · carta(d) · decide(d) · parada(d) · resumen(d) · tira(d|null) · cierra() · abierta() */
const RUTA=(()=>{
const DIR="img/ruta/";let E=null,T=null;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sello=t=>`<img src="${DIR}s-${RTRU.TIPOS[t].sello}.jpg" alt="">`;
const MAT={ling:["lingote","lingotes"],ascua:["ascua viva","ascuas vivas"],esq:["esquirla del Muro","esquirlas del Muro"]};
const mats=m=>["ling","ascua","esq"].filter(k=>m&&m[k]).map(k=>m[k]+" "+MAT[k][m[k]===1?0:1]).join(", ");
const don=id=>((RTR.DONES.L.find(x=>x.id===id)||{}).n||id);
const dones=L=>{const c=new Map;for(const id of L)c.set(id,(c.get(id)||0)+1);return[...c].map(([id,n])=>don(id)+(n>1?" ×"+n:"")).join(", ")};
const tiempo=t=>{const s=Math.floor(t);return Math.floor(s/60)+" min "+("0"+s%60).slice(-2)+" s"};
function monta(el){if(E&&E.isConnected)return;el.insertAdjacentHTML("beforeend",'<div class="ru" hidden><div class="ruP"></div></div><div class="ruTira" hidden aria-hidden="true"></div>');E=el.querySelector(".ru");T=el.querySelector(".ruTira")}
function pon(html,foco,hub){if(!E)return null;const P=E.firstElementChild;P.innerHTML=html;E.classList.toggle("ruHub",!!hub);P.onkeydown=null;E.hidden=false;const f=foco&&P.querySelector(foco);if(f)try{f.focus({preventScroll:true})}catch(e){}return P}
function cierra(){if(E){E.hidden=true;E.firstElementChild.innerHTML=""}}
const hud=(X,h)=>`<div class="ruHud"><span>${esc(h.nombre)} · <i>nivel ${esc(h.nivel)}</i></span>${X.hp!=null?`<span>Vida <i>${Math.ceil(X.hp)} / ${Math.round(X.hpMax)}</i></span>`:""}<span>Oro <i>${X.total.oro}</i></span><span>Dones <i>${X.dones.length}</i></span><span>Amenaza <i>${X.amenaza}</i></span></div>`;

/* LA PUERTA (2026-12-11, Nacho): «¿Quién parte?» y «Expedición» son el MISMO pergamino (src/img/tienda/hoja.png, el de las hojas del motor) a la
   derecha, sobre la lámina del hub, que no se pierde nunca (detrás, la misma lámina difuminada llena la pantalla: .ru.ruHub). Sobre el papel no hay
   botones de interfaz: texto a tinta subrayado, casillas a pluma y el trazo de «Cruzar la Puerta». */
const CAJA='<svg viewBox="0 0 26 26" aria-hidden="true"><path class="ruCaj" d="M4 5c6-1.4 12-1.2 18-.4 1 6 .9 11.5 0 17.4-6 .9-12 1-17.6 0C3.3 16 3.2 10.5 4 5z"/><path class="ruAsp" d="M6.5 7c4 3.5 8 7.5 12.5 12.5M19.5 6.5c-4.5 4-8.5 8.5-13 13"/></svg>';
function puerta(dentro,foco,quieto){const P=pon(`<div class="ruPerg${quieto?" quieto":""}"><img src="img/tienda/hoja.png" alt=""><div class="ruPergIn">${dentro}</div></div>`,foco,true);return P}
/* ¿QUIÉN PARTE? d = {heroes:[{nombre,linea,datos,habil}], alElegir(i), alHub()} */
function elegir(d){typeof SON!=="undefined"&&SON.ui("pergamino");const P=puerta(`<h4>¿Quién parte?</h4><div class="ruFell">Elige al héroe de esta salida</div>
 ${d.heroes.length?"":`<p class="ruFell">Toda la compañía está en el mar. Espera a que vuelva algún barco del Puerto.</p>`}<div class="ruHeroes">${d.heroes.map((h,i)=>`<button class="ruHer" type="button" data-i="${i}"><b>${esc(h.nombre)}</b><i>${esc(h.linea)}</i><small>${esc(h.datos)}</small>${h.habil?`<small>${esc(h.habil)}</small>`:""}</button>`).join("")}</div>
 <div class="ruPie"><button class="ruTinta" type="button" data-ru="hub">Volver a Varek's Hold</button></div>`,".ruHer");
 P.onclick=e=>{const h=e.target.closest(".ruHer");if(h){d.alElegir(+h.dataset.i);return}if(e.target.closest('[data-ru="hub"]'))d.alHub()}}
/* EXPEDICIÓN (antes de cruzar). d = {heroe:{nombre,nivel,clase}, encargos:[{id,t,gr,oro}], lleva:[id], cinto:[texto], don, semilla, alCruzar(semilla,lleva), alAtras()}
   Los encargos se marcan y desmarcan a pluma; los que se pisan con otro ya marcado (RTG.choque) no se dejan marcar y dicen por qué. */
/* ARRANQUE (2026-12-27, docs/arranque.md): la hoja dice a qué se va (d.encargo(n) = el encargo de la misión n) y ya no enseña la semilla (se ve en
   Opciones, durante la zona; para fijarla, ?semilla=N en la dirección). d.atras = el texto del enlace de abajo. */
/* LA CAMPAÑA (2026-12-12): d.misiones = [{n,nombre}] (la actual primero) y d.mision = la elegida. Con más de una, una fila «Misión» para elegir;
   con una sola, sin fila. alCruzar(semilla, lleva, misión) */
function preparar(d){typeof SON!=="undefined"&&SON.ui("pergamino");let sem=d.semilla>>>0,msg="",ya=false,mis=d.mision||0;const MS=d.misiones||[],lleva=new Set(d.lleva||[]),ch=id=>typeof RTG!=="undefined"&&RTG.choque?RTG.choque([...lleva].filter(x=>x!==id),id):"";
 const nomMis=n=>{const m=MS.find(x=>x.n===n);return m?"Misión "+m.n+" · "+m.nombre:"Más allá del Muro"};
 const pinta=()=>{const enc=d.encargos.length?d.encargos.map(e=>{const on=lleva.has(e.id),no=!on&&ch(e.id);
   return`<button class="ruCas" type="button" role="checkbox" aria-checked="${on}" data-enc="${esc(e.id)}"${no?` aria-disabled="true" title="${esc(no)}"`:""}>${CAJA}<span>${esc(e.t)}${e.oro?`<small>${e.oro} de oro</small>`:""}</span></button>`}).join("")
  :`<div class="ruFell ruNada">No lleváis ningún encargo. Se arrancan en el tablón del Filo.</div>`;
  const enca=d.encargo?d.encargo(mis):"";
  const P=puerta(`<h4>Expedición</h4><div class="ruFell">${esc(nomMis(mis))}</div>${enca?`<p class="ruEncargo">${esc(enca)}</p>`:""}
 <div class="ruFilas">
  ${MS.length>1?`<div class="ruFila"><b>Misión</b><span>${MS.map(m=>m.n===mis?`<strong>${m.n}</strong>`:`<u data-mis="${m.n}" role="button" tabindex="0" title="${esc(m.nombre)}">${m.n}</u>`).join(" · ")} · <i>${esc((MS.find(m=>m.n===mis)||{}).nombre||"")}</i></span></div>`:""}
  <div class="ruFila"><b>Héroe</b><span>${esc(d.heroe.nombre)} · ${esc([d.heroe.clase,"nivel "+d.heroe.nivel].filter(Boolean).join(" · "))}</span></div>
  <div class="ruFila"><b>Cinturón</b><span>${d.cinto.length?esc(d.cinto.join(" · ")):"Vacío"}</span></div>
  ${d.don?`<div class="ruFila"><b>Lo que no se olvida</b><span>${esc(don(d.don))}</span></div>`:""}
  <div class="ruFila ruEncT"><b>Encargos del Filo</b><span>${d.encargos.length?lleva.size+" de "+d.encargos.length:""}</span></div>
  <div class="ruEncs">${enc}</div>${msg?`<div class="ruAvisoP" role="status">${esc(msg)}</div>`:""}
 </div>
 <div class="ruFell ruLetra">Cinco zonas de camino y un final. Al acabar cada zona puedes volver con todo lo reunido; si te das la vuelta a mitad de una, lo pierdes.</div>
 <div class="ruPie"><button class="ruBtn" type="button" data-ru="cruza">Cruzar la Puerta</button><button class="ruTinta" type="button" data-ru="atras">${esc(d.atras||"Elegir otro héroe")}</button></div>`,msg?null:'[data-ru="cruza"]',ya);msg="";ya=true;
  P.onclick=e=>{const mu=e.target.closest("[data-mis]");if(mu){mis=+mu.dataset.mis;pinta();return}
   const c=e.target.closest("[data-enc]");if(c){const id=c.dataset.enc;if(lleva.has(id))lleva.delete(id);else{const no=ch(id);if(no)msg=no;else lleva.add(id)}pinta();
    const v=P.querySelector(`[data-enc="${id}"]`);if(v)try{v.focus({preventScroll:true})}catch(x){}return}
   const b=e.target.closest("[data-ru]");if(!b)return;const k=b.dataset.ru;
   if(k==="cruza")d.alCruzar(sem,[...lleva],mis);else if(k==="atras")d.alAtras()};
  P.onkeydown=e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("u[data-ru],u[data-mis]")){e.preventDefault();e.target.click()}}};pinta()}

/* LA LEYENDA DE LA CARTA (2026-12-27, arranque): qué es cada sello. Sale sola la primera vez (d.leyenda) y siempre con «¿Qué es cada sello?» */
const LEY={puerta:"La primera zona de toda salida",combate:"Cumple su objetivo y busca la salida",elite:"Enemigos duros y un don más",tesoro:"Un cofre grande que hay que defender",descanso:"Sin combate: curar o mejorar",tienda:"Sin combate: gastar el oro del camino",evento:"Sin combate: una decisión",final:"El final de la misión"};
const leyenda=R=>`<div class="ruLey" role="dialog" aria-label="Qué es cada sello"><h4>La carta</h4><p class="ruFell">Vas de izquierda a derecha. En cada cruce eliges por dónde seguir; lo que dejas atrás ya no se puede visitar.</p>
<ul>${Object.keys(LEY).filter(t=>t!=="puerta"&&R.nodos.some(n=>n.tipo===t)).map(t=>`<li>${sello(t)}<b>${esc(RTRU.TIPOS[t].n)}</b><span>${LEY[t]}</span></li>`).join("")}</ul><button class="ruBtn" type="button" data-ru="ley-fuera">Entendido</button></div>`;
/* LA CARTA. d = {X, heroe, alPartir(id,rep), alVolver(), leyenda, alLeyenda()} */
function carta(d){const X=d.X,R=X.ruta,O=RTRU.opciones(X),al=RTRU.alcanzables(X),y=v=>v*.5625;
 const est=n=>n.id===X.pos?"aqui":X.camino.includes(n.id)?"hecho":O.avanzar.includes(n.id)?"libre":al.has(n.id)?"lejos":"cerrado";
 const cam=R.aristas.map(([a,b])=>{const A=RTRU.nodo(R,a),B=RTRU.nodo(R,b),i=X.camino.indexOf(a),hecho=i>=0&&X.camino[i+1]===b,vivo=hecho||a===X.pos||al.has(a)||(!X.pos&&a==="c0n0");
  const mx=(A.x+B.x)/2+(B.y-A.y)*.06,my=(y(A.y)+y(B.y))/2-(B.x-A.x)*.06;
  return`<path d="M${A.x} ${y(A.y)} Q${mx} ${my} ${B.x} ${y(B.y)}" fill="none" stroke="${hecho?"#8a2a35":"#3a2718"}" stroke-width="${hecho?.42:.26}" stroke-linecap="round" stroke-dasharray="${hecho?"":".9 .8"}" opacity="${hecho?1:vivo?.75:.2}"/>`}).join("");
 const nod=R.nodos.map(n=>{const g=n.tipo==="final"||n.tipo==="puerta",v=X.veces[n.id]||0;
  return`<button class="ruNodo ${est(n)} ${g?"grande":""}" type="button" data-id="${n.id}" style="left:${n.x}%;top:${n.y}%" aria-label="${esc(RTRU.TIPOS[n.tipo].n+": "+n.nombre)}">${sello(n.tipo)}</button>`+
   (n.tipo==="final"?`<span class="ruRot" style="left:${n.x}%;top:calc(${n.y}% + 3.4em)">${esc(n.nombre)}</span>`:"")+(v>1?`<span class="ruVez" style="left:${n.x}%;top:calc(${n.y}% - ${g?4.4:3.6}em)">×${v}</span>`:"")}).join("");
 const P=pon(`<img class="ruFondo" src="${DIR}mesa.jpg" alt=""><svg class="ruCam" viewBox="0 0 100 56.25" preserveAspectRatio="none">${cam}</svg><div class="ruCapa">${nod}</div>${hud(X,d.heroe)}
<aside class="ruFicha"></aside>${X.pos?`<button class="ruLink" type="button" data-ru="vuelve">Volver al pueblo con todo (100 %)</button>`:""}<button class="ruLink ruLeyB" type="button" data-ru="ley">¿Qué es cada sello?</button>${d.leyenda?leyenda(R):""}`);
 let conf=0;
 const ficha=id=>{const n=RTRU.nodo(R,id),f=RTRU.ficha(X,n),e=est(n),rep=O.repetir.includes(id),ir=O.avanzar.includes(id);
  P.querySelectorAll(".ruCapa .ruNodo").forEach(b=>b.classList.toggle("sel",b.dataset.id===id));
  P.querySelector(".ruFicha").innerHTML=`<img class="vin" src="${DIR}${n.img}.jpg" alt=""><div class="cu"><div class="ruTipo">${esc(f.tipo)}${rep?" · ya jugada":""}</div><h4>${esc(f.nombre)}</h4>
<dl><dt>Objetivo</dt><dd>${esc(f.obj)}</dd><dt>Enemigos</dt><dd>${esc(f.ene)}</dd><dt>Recompensa</dt><dd>${rep?"Solo experiencia: ni oro, ni cofres, ni dones":esc(f.rec)}</dd>${f.juega?`<dt>Amenaza</dt><dd>${X.amenaza} ahora · sube a ${X.amenaza+1} al acabarla</dd>`:""}</dl></div>
${ir?`<button class="ruBtn" type="button" data-ru="parte" data-id="${id}">Partir</button>`:rep?`<button class="ruBtn" type="button" data-ru="repite" data-id="${id}">Repetir</button>`:`<div class="ruNota">${e==="hecho"||e==="aqui"?"Ya has pasado por aquí.":e==="cerrado"?"Quedó atrás: ya no se puede llegar.":"Aún no se puede llegar desde aquí."}</div>`}`};
 P.onclick=ev=>{const b=ev.target.closest(".ruCapa .ruNodo");if(b){ficha(b.dataset.id);return}const k=ev.target.closest("[data-ru]");if(!k)return;
  if(k.dataset.ru==="ley-fuera"){const l=P.querySelector(".ruLey");if(l)l.remove();if(d.alLeyenda)d.alLeyenda();const f=P.querySelector(".ruFicha .ruBtn");if(f)try{f.focus({preventScroll:true})}catch(e){}return}
  if(k.dataset.ru==="ley"){if(!P.querySelector(".ruLey")){P.insertAdjacentHTML("beforeend",leyenda(R));try{P.querySelector(".ruLey .ruBtn").focus({preventScroll:true})}catch(e){}}return}
  if(k.dataset.ru==="parte")d.alPartir(k.dataset.id,false);else if(k.dataset.ru==="repite")d.alPartir(k.dataset.id,true);
  else if(k.dataset.ru==="vuelve"){if(conf)d.alVolver();else{conf=1;k.textContent="¿Seguro? Pulsa otra vez y la expedición termina"}}};
 ficha(O.avanzar[0]||X.pos);const f=P.querySelector(d.leyenda?".ruLey .ruBtn":".ruFicha .ruBtn");if(f)try{f.focus({preventScroll:true})}catch(e){}}

/* AVANZAR O VOLVER. d = {X, nombre, gana:{xp,oro}, rep, alVolver(), alSeguir()} */
function decide(d){const X=d.X,T=X.total,m=mats(T.m);
 const P=pon(`<img class="ruFondo" src="${DIR}cruce.jpg" alt="" style="filter:brightness(.35) blur(.2em)">
<div class="ruTit">${d.rep?"Zona repetida":"Principal cumplida"}<small>${esc(d.nombre)} · ${d.rep?"+"+d.gana.xp+" de experiencia":"+"+d.gana.xp+" de experiencia, +"+d.gana.oro+" de oro"}</small></div>
<div class="ruDos">
 <button class="ruRumbo" type="button" data-ru="vuelve"><img src="${DIR}volver.jpg" alt=""><div><h4>Volver al pueblo</h4><span class="ruPc" style="color:var(--amb)">100 %</span><p>Te llevas todo lo reunido. La expedición termina aquí.</p></div></button>
 <div class="ruHoja" style="position:relative;padding:1em 1.2em;align-self:center"><h4 style="font-size:1.1em">Llevas encima</h4>
  <div class="ruFila"><b>Oro</b><span>${T.oro}</span></div><div class="ruFila"><b>Experiencia</b><span>${T.xp}</span></div>${m?`<div class="ruFila"><b>Materiales</b><span>${esc(m)}</span></div>`:""}
  <div class="ruFila"><b>Dones</b><span>${X.dones.length} (se pierden)</span></div><div class="ruFila"><b>Amenaza</b><span>${X.amenaza}</span></div>
  <div class="ruFell" style="margin-top:.6em;font-size:.9em">Si caes más adelante: la mitad con la principal de esa zona cumplida, nada sin cumplirla.</div></div>
 <button class="ruRumbo" type="button" data-ru="sigue"><img src="${DIR}avanzar.jpg" alt=""><div><h4>Seguir adelante</h4><span class="ruPc" style="color:var(--vio)">La carta</span><p>Abre el mapa de ruta. Borrados más duros, más botín.</p></div></button>
</div>`,'[data-ru="sigue"]');
 P.onclick=e=>{const b=e.target.closest("[data-ru]");if(!b)return;if(b.dataset.ru==="vuelve")d.alVolver();else d.alSeguir()}}

/* PARADA. d = {nodo, oferta:{n,txt,op:[{id,t,d,ok}]}, texto (lo que acaba de pasar), alElegir(id)}  ·  o, ya resuelta: {nodo, hecho:texto, alSeguir()} */
function parada(d){const n=d.nodo,o=d.oferta;
 const P=pon(`<img class="ruFondo" src="${DIR}${n.img}.jpg" alt=""><div class="ruVelo" style="background:linear-gradient(90deg,transparent 35%,rgba(8,7,14,.8) 75%)"></div>
<div class="ruHoja" style="right:4%;top:12%;bottom:8%;width:32em"><div class="ruFell" style="color:var(--red)">${esc(RTRU.TIPOS[n.tipo].n)}</div>
${d.hecho!=null?`<h4>${esc(d.titulo||n.nombre)}</h4><p style="text-align:center;font-weight:600;margin:1.2em 0">${esc(d.hecho)}</p><div class="ruBots"><button class="ruBtn" type="button" data-ru="sigue">Seguir camino</button></div>`
 :`<h4>${esc(o.n)}</h4><div class="ruFell">${esc(o.txt)}</div>${d.texto?`<p style="text-align:center;font-weight:600;color:var(--red);margin:.6em 0 0">${esc(d.texto)}</p>`:""}
<div style="margin-top:.8em">${o.op.map(x=>`<button class="ruOpc" type="button" data-id="${x.id}"${x.ok?"":" disabled"}>${esc(x.t)}${x.d?`<small>${esc(x.d)}</small>`:""}</button>`).join("")}</div>`}</div>`,d.hecho!=null?'[data-ru="sigue"]':".ruOpc:not([disabled])");
 P.onclick=e=>{if(e.target.closest('[data-ru="sigue"]')){d.alSeguir();return}const b=e.target.closest(".ruOpc");if(b&&!b.disabled)d.alElegir(b.dataset.id)}}

/* FIN DE LA EXPEDICIÓN. d = {motivo:"vuelve"|"final"|"cae", pct, X, lugar, premio:{xp,oro,m,enc,sube,nota}, guardaDon, alGuardaDon(id), alHub(), alOtra(), alTaberna()} */
function resumen(d){const X=d.X,T=X.total,p=d.premio,jug=X.zonas.filter(z=>RTRU.TIPOS[z.tipo].juega),m0=mats(T.m),m1=mats(p.m);
 const sub=d.motivo==="final"?"Has llegado al final: "+d.lugar:d.motivo==="vuelve"?"Vuelves al pueblo por tu propio pie":d.pct>0?"Caíste en "+d.lugar+(d.rep?" repitiendo la zona":" con la principal cumplida"):"Caíste en "+d.lugar+" sin cumplir la principal";
 const nota=d.pct===1?"Cobras todo. Los dones se quedan fuera del Muro.":d.pct>0?"Cobras la mitad. Los dones se quedan fuera del Muro.":"No cobras nada. Los dones se quedan fuera del Muro.";
 const P=pon(`<img class="ruFondo" src="${DIR}mesa.jpg" alt="" style="filter:brightness(.5)">
<div class="ruHoja" style="left:50%;top:5%;bottom:5%;transform:translateX(-50%);width:46em;overflow:auto"><h4>Fin de la expedición</h4><div class="ruFell">${esc(sub)}</div>
 <div class="ruSellos">${X.zonas.map(z=>`<span class="ruNodo ${z.rep?"rep":""} ${z.cae?"aqui":""}" title="${esc(z.nombre)}">${sello(z.tipo)}</span>`).join("")}</div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 2em">
  <div><div class="ruFila"><b>Zonas jugadas</b><span>${jug.length}${jug.some(z=>z.rep)?" ("+jug.filter(z=>z.rep).length+" repetidas)":""}</span></div><div class="ruFila"><b>Tiempo</b><span>${tiempo(X.t)}</span></div><div class="ruFila"><b>Borrados deshechos</b><span>${X.bajas}</span></div><div class="ruFila"><b>Amenaza</b><span>${X.amenaza}</span></div></div>
  <div><div class="ruFila"><b>Oro</b><span>${T.oro} → <strong>${p.oro}</strong></span></div><div class="ruFila"><b>Experiencia</b><span>${T.xp} → <strong>${p.xp}</strong></span></div><div class="ruFila"><b>Materiales</b><span>${m0?esc(m0)+" → ":""}<strong>${esc(m1)||"nada"}</strong></span></div><div class="ruFila"><b>Semilla</b><span>${X.ruta.semilla}</span></div></div>
 </div>
 ${X.dones.length?`<div class="ruFila"><b>Dones</b><span>${esc(dones(X.dones))}</span></div>`:""}${p.enc?`<div class="ruFila"><b>Encargos del Filo</b><span>${p.enc===1?"Uno cobrado":p.enc+" cobrados"}</span></div>`:""}
 <div style="text-align:center;margin-top:.6em"><span class="ruPc" style="color:var(--red)">${Math.round(d.pct*100)} %</span><div class="ruFell">${nota}${p.nota?" "+esc(p.nota):""}</div></div>
 ${d.guardaDon&&X.dones.length?`<div class="ruFell" style="margin-top:.6em">Lo que no se olvida: guarda un don para la próxima salida.</div><div class="ruBots" style="margin-top:.4em">${[...new Set(X.dones)].map(id=>`<button class="ruBtn claro" type="button" data-don="${esc(id)}" style="font-size:.8em">${esc(don(id))}</button>`).join("")}</div>`:""}
 <div class="ruBots">${p.sube?`<button class="ruBtn claro" type="button" data-ru="tab">¡Sube de nivel! A la Posada</button>`:""}<button class="ruBtn claro" type="button" data-ru="hub">Volver al pueblo</button><button class="ruBtn" type="button" data-ru="otra">Otra expedición</button></div></div>`,'[data-ru="otra"]');
 P.onclick=e=>{const g=e.target.closest("[data-don]");if(g){if(d.alGuardaDon(g.dataset.don)){P.querySelectorAll("[data-don]").forEach(b=>{b.disabled=true;b.style.opacity=b===g?1:.35});g.textContent="Guardado: "+g.textContent}return}
  const b=e.target.closest("[data-ru]");if(!b)return;if(b.dataset.ru==="hub")d.alHub();else if(b.dataset.ru==="tab")d.alTaberna();else d.alOtra()}}

/* TIRA durante la zona. d = {tipos:[…recorridos], actual:tipo, texto} o null */
function tira(d){if(!T)return;if(!d){T.hidden=true;T.innerHTML="";return}
 T.innerHTML=d.tipos.map(t=>`<span class="ruNodo hecho">${sello(t)}</span>`).join("")+`<span class="ruNodo aqui">${sello(d.actual)}</span><span>${esc(d.texto)}</span>`;T.hidden=false}
/* pergamino(html,foco,quieto): el mismo pergamino sobre la lámina del hub, con otro contenido (la Brecha, 2026-12-11). Devuelve su elemento */
/* LA VENTANA DE UN PERSONAJE (la campaña, 2026-12-12: Orwen al empezar la misión 2). Como la de Lysa en el Mercado y la de Orsen en el Muro: el retrato
   a la izquierda y lo que dice al lado. d = {retrato, reserva (si el retrato aún no está pintado), fondo, nombre, quien, lineas:[…], alSeguir} */
function dialogo(d){const P=pon(`<img class="ruFondo" src="${DIR}${d.fondo||"z-bosque"}.jpg" alt=""><div class="ruVelo" style="background:rgba(8,7,14,.55)"></div>
<div class="ruHoja ruDial"><img class="ruRetrato" src="${esc(d.retrato)}" alt="" onerror="if(!this.dataset.r){this.dataset.r=1;this.src='${esc(d.reserva||"")}'}">
<div class="ruDialT"><h4>${esc(d.nombre)}</h4>${d.quien?`<div class="ruFell">${esc(d.quien)}</div>`:""}${d.lineas.map(l=>`<p>${esc(l)}</p>`).join("")}
<div class="ruBots"><button class="ruBtn" type="button" data-ru="sigue">Seguir</button></div></div></div>`,'[data-ru="sigue"]');
 P.onclick=e=>{if(e.target.closest('[data-ru="sigue"]'))d.alSeguir()};P.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault();d.alSeguir()}}}
return{pergamino:(html,foco,quieto)=>puerta(html,foco,quieto),monta,elegir,preparar,carta,decide,parada,resumen,tira,cierra,dialogo,abierta:()=>!!E&&!E.hidden};
})();
