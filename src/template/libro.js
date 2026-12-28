/* EL LIBRO DE LA VIGILIA (2026-12-11). Diseño: docs/superpowers/specs/2026-12-11-muro-vigilia-design.md §4.
   Un libro abierto a tinta y acuarela (img/vigilia/paginas.png), solo, sobre la sala oscurecida (Nacho, 2026-12-11: sin marco alrededor).
   El adorno «tapas» cambia el color de la cinta del capítulo abierto (negro: rojo; rojo: oro; hierro: azul acero),
   con siete capítulos que se eligen con cintas: Las marcas, La compañía, Los partes, Órdenes cumplidas, Trofeos, Memorial y Crónica del Muro.
   Se abre desde el libro de la mesa del Muro (muro.js) y desde el pergamino de la Brecha (brecha.js). Capa propia sobre todo (#libroV).
   Lee VIGN.get() (vigilia-nube.js) y los héroes de la Taberna (HS). API: LIBRO.abre([capítulo]) · LIBRO.cierra(). */
const LIBRO=(()=>{
const IV="img/vigilia/";
/* EL LIBRO, EN TRES PESTAÑAS (2026-12-28, paso 5 del pueblo; uno de los seis recortes que eligió Nacho: «Marcas, trofeos y crónica. Hoy son siete»).
   No se pierde ninguna página: las siete de antes se leen seguidas dentro de las tres. JUNTA dice qué lleva cada una; DE, dónde quedó cada capítulo de antes. */
const CAP=[["marcas","Marcas","Las marcas"],["trofeos","Trofeos","Trofeos y órdenes"],["cronica","Crónica","Crónica del Muro"]];
const JUNTA={marcas:["marcas","compania"],trofeos:["trofeos","ordenes"],cronica:["cronica","partes","memorial"]},DE={compania:"marcas",ordenes:"trofeos",partes:"cronica",memorial:"cronica"};
let cap="marcas",ant=null;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const R=n=>VIG.ROM(n),F=f=>VIG.fecha(f);
const tiempo=t=>{const s=Math.floor(t||0);return Math.floor(s/60)+":"+("0"+s%60).slice(-2)};
const horas=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+" h "+m+" min":m+" min"};
const H=()=>typeof HS!=="undefined"&&Array.isArray(HS)?HS:[];
const clave=h=>String((h&&(h.id||h.name))||"prueba");
const rangoDe=nombre=>{const h=H().find(x=>x.name===nombre);return h?VIG.heroe(h).rango:0};
const ins=r=>r?`<img class="lbIns" src="${IV}r${r}.png" alt="" title="${esc(VIG.D.RANGOS[r].n)}">`:"";
const nada=t=>`<p class="lbNada">${t}</p>`;
function marcas(L){const M=L.mejores,sello=VIGN.get().usa.sello;
 return`<h4>Las cinco mejores vigilias${sello?`<i class="lbSello" aria-hidden="true"></i>`:""}</h4>${M.length?`<ol class="lbTop">${M.map(m=>`<li><span>${ins(rangoDe(m.heroe))}<b>${esc(m.heroe)}</b><i>${tiempo(m.t)} · ${m.bajas} abatidos · ${esc(F(m.fecha))}</i></span><em>${R(m.ola)}</em></li>`).join("")}</ol>`:nada("Nadie ha bajado todavía.")}
 <h4>La mejor de cada héroe</h4>${H().length?`<ul class="lbLis">${H().map(h=>{const m=L.heroes[clave(h)];return`<li>${ins(VIG.heroe(h).rango)}<b>${esc(h.name)}</b><span>${m?"Oleada "+R(m.ola)+" · "+tiempo(m.t)+" · "+m.bajas+" abatidos":"Aún no ha bajado"}</span></li>`}).join("")}</ul>`:nada("No hay héroes en la compañía.")}
 <p class="lbPie">Manda la última oleada limpia; a igualdad, el menor tiempo.</p>`}
function compania(){const RG=VIG.D.RANGOS;
 return`<h4>El escalafón de la guardia</h4>${H().length?`<ul class="lbEsc">${H().map(h=>{const v=VIG.heroe(h),s=RG[v.rango+1];
  const falta=v.ascenso?"Ascenso pendiente: la ceremonia le espera en la sala.":!s?"No hay rango más alto.":v.ordenes<s.ord?`Para ${s.n}: ${s.ord-v.ordenes} ${s.ord-v.ordenes===1?"orden más":"órdenes más"} y la prueba «${s.prueba.n}».`:v.prueba&&v.prueba.aceptada?`Prueba «${s.prueba.n}» aceptada: ${s.prueba.txt}`:`Ya puede pedir a Orsen la prueba «${s.prueba.n}».`;
  return`<li>${ins(v.rango)||`<span class="lbIns lbSinIns"></span>`}<span><b>${esc(h.name)}</b><i>${esc(RG[v.rango].n)} · ${v.ordenes} ${v.ordenes===1?"orden":"órdenes"}${v.presentado?"":" · aún no se ha presentado"}</i><small>${esc(falta)}</small></span></li>`}).join("")}</ul>`:nada("No hay héroes en la compañía.")}
 <h4>Los rangos</h4><ul class="lbRan">${RG.slice(1).map((r,i)=>`<li>${ins(i+1)}<b>${esc(r.n)}</b><span>${r.ord} órdenes · «${esc(r.prueba.n)}»: ${esc(r.prueba.txt)}</span></li>`).join("")}</ul>`}
function partes(L){const hoy=VIG.hoy(),P=VIG.parteDe(hoy),K=Object.keys(L.partes).filter(k=>k!==hoy).sort().reverse().slice(0,13),dd=L.partes[hoy];
 const lin=(f,p,d)=>`<li><b>${esc(F(f))}</b><span><i>${esc(p.n)}</i>${d&&d.ola?` · marca del día: oleada ${R(d.ola)}${d.heroe?" ("+esc(d.heroe)+")":""}`:" · nadie bajó"}</span></li>`;
 return`<h4>Hoy</h4><div class="lbHoy"><b>${esc(P.n)}</b><p><i>En contra.</i> ${esc(P.contra)}.</p><p><i>A favor.</i> ${esc(P.favor)}.</p>${dd&&dd.ola?`<p>Marca de hoy: oleada ${R(dd.ola)}${dd.heroe?" ("+esc(dd.heroe)+")":""}.</p>`:""}</div>
 <h4>Los últimos días</h4>${K.length?`<ul class="lbPar">${K.map(f=>lin(f,VIG.D.PARTES.find(p=>p.id===L.partes[f].parte)||VIG.parteDe(f),L.partes[f])).join("")}</ul>`:nada("Todavía no hay partes anteriores.")}`}
function ordenes(L){return`<h4>Órdenes cumplidas</h4>${L.ordenes.length?`<ul class="lbOrd">${L.ordenes.map(o=>`<li><b>${esc(o.heroe)}</b><span>${esc(o.n)}</span><i>${esc(F(o.fecha))} · ${o.ceniza} ceniza</i></li>`).join("")}</ul>`:nada("Ninguna orden cumplida todavía.")}`}
function trofeos(L){const T=L.trofeos;
 return`<h4>Trofeos de la compañía · ${Object.keys(T).length} de ${VIG.D.TROFEOS.length}</h4><ul class="lbTro">${VIG.D.TROFEOS.map(t=>{const g=T[t.id];return`<li class="${g?"si":"no"}"><img src="${IV}${t.pared?"t":"d"}-${t.id}.png" alt=""><span><b>${esc(t.n)}</b><i>${esc(t.como)}</i>${g?`<small>${esc(g.heroe||"La compañía")} · ${esc(F(g.fecha))}${t.pared?" · cuelga en la sala":""}</small>`:""}</span></li>`}).join("")}</ul>`}
function memorial(L){return`<h4>Memorial de la Brecha</h4>${L.memorial.length?`<ul class="lbMem">${L.memorial.map(m=>`<li class="${m.ola>=10?"cruz":""}"><p><b>${esc(m.heroe)}</b> ${m.dejo?"dejó la vigilia":"cayó"} en la oleada ${R(m.ola)}, el ${esc(F(m.fecha))}. Abatió ${m.bajas}.</p></li>`).join("")}</ul>`:nada("Nadie ha caído en la Brecha. Todavía.")}`}
function cronica(L){const c=L.cronica,E=VIG.D.ETAPAS,i=VIG.etapa(c.acum),s=E[i+1];
 return`<h4>El estado del Muro</h4><div class="lbMuro"><b>${esc(E[i].n)}</b><p>${c.acum} oleadas limpias entre toda la compañía.${s?` Faltan ${s.desde-c.acum} para «${esc(s.n.toLowerCase())}».`:" El Muro está entero."}</p>
 <div class="lbBar" aria-hidden="true"><u style="width:${s?Math.round(100*(c.acum-E[i].desde)/(s.desde-E[i].desde)):100}%"></u></div></div>
 <ul class="lbEta">${E.map((e,k)=>`<li class="${k<=i?"si":"no"}"><b>${esc(e.n)}</b><span>${e.desde} oleadas${k&&c.etapas[k]?" · "+esc(F(c.etapas[k])):""}</span></li>`).join("")}</ul>
 <h4>Las cuentas de la compañía</h4><ul class="lbCue"><li><b>${c.vigilias}</b><span>vigilias</span></li><li><b>${c.bajas}</b><span>Borrados abatidos</span></li><li><b>${c.heraldos}</b><span>Heraldos desvanecidos</span></li>
 <li><b>${horas(c.seg)}</b><span>de guardia</span></li><li><b>${c.ceniza}</b><span>ceniza ganada</span></li><li><b>${c.ordenes}</b><span>órdenes cumplidas</span></li></ul>`}
const PINTA={marcas,compania,partes,ordenes,trofeos,memorial,cronica};
function capa(){let V=document.getElementById("libroV");if(V)return V;V=document.createElement("div");V.id="libroV";V.hidden=true;V.setAttribute("role","dialog");V.setAttribute("aria-modal","true");V.setAttribute("aria-label","El libro de la vigilia");
 V.addEventListener("click",e=>{const c=e.target.closest("[data-lb]");if(c){const k=c.dataset.lb;if(k==="cierra")cierra();else{if(k!==cap)typeof SON!=="undefined"&&SON.ui("pagina");cap=k;pinta()}return}if(e.target===V)cierra()});
 V.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();cierra()}});document.body.appendChild(V);return V}
function pinta(){const V=capa(),C=VIGN.get(),t=(C.usa.tapas||"tapas-negro").replace("tapas-","");
 V.innerHTML=`<div class="lbLibro" data-tapa="${t}"><div class="lbCintas">${CAP.map(([k,n])=>`<button type="button" class="lbCinta${k===cap?" on":""}" data-lb="${k}">${n}</button>`).join("")}</div>
 <div class="lbPag"><div class="lbTxt"><div class="lbCol"><div class="lbTit"><small>El libro de la vigilia</small><b>${CAP.find(c=>c[0]===cap)[2]}</b></div>${JUNTA[cap].map(k=>`<section class="lbSec" data-cap="${k}">${PINTA[k](C.libro)}</section>`).join("")}</div></div></div>
 <button type="button" class="lbCierra" data-lb="cierra">Cerrar el libro</button></div>`;
 const b=V.querySelector(".lbCinta.on");if(b)b.focus({preventScroll:true})}
function abre(k){typeof SON!=="undefined"&&SON.ui("libro");ant=document.activeElement;if(k&&PINTA[k])cap=DE[k]||k;const V=capa();pinta();V.hidden=false;
 if(k&&DE[k]){const s=V.querySelector(`.lbSec[data-cap="${k}"]`);if(s)try{s.scrollIntoView({block:"start"})}catch(e){}}}   /* un capítulo de los de antes: se abre su pestaña, por donde empieza */
function cierra(){const V=document.getElementById("libroV");if(!V||V.hidden)return;V.hidden=true;V.innerHTML="";try{if(ant&&ant.focus)ant.focus({preventScroll:true})}catch(e){}}
return{abre,cierra};
})();
