/* LA INTENDENCIA DEL MURO (2026-12-11). Diseño: docs/superpowers/specs/2026-12-11-muro-vigilia-design.md §6.
   El Intendente (guardia de la derecha de la sala del Muro) vende con CENIZA DE VIGILIA, que solo se gana en la Brecha y nunca se cambia por oro:
   Fortificaciones del patio (permanentes, por niveles), Provisiones (un solo uso; van al arcón y se llevan al bajar, como mucho dos) y Adornos
   (sin efecto). Las fortificaciones y los adornos piden el rango de la compañía (el mejor de sus héroes); las provisiones, el del héroe que se presenta.
   Comprar se confirma con una línea. Capa propia (#intendV). Lógica: VIG.puede / VIG.compra / VIG.usaAdorno. API: INTEND.abre(o) · INTEND.cierra().
   2026-12-28 (paso 5 del pueblo; recorte que eligió Nacho: «la Intendencia se queda en la Brecha»): ya no se abre desde la sala del Muro, sino
   al bajar a la Brecha (brecha.js): en «¿Quién baja?» para lo de la compañía, y en la hoja de cada héroe antes de bajar, con su rango. */
const INTEND=(()=>{
let o=null,tab="fort",pide="",ant=null;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const R=n=>VIG.ROM(n);
const tin=(k,t,x)=>`<button type="button" class="inTin" data-in="${k}"${x||""}>${t}</button>`;
function linea(id,nom,txt,extra){const C=VIGN.get(),rH=o.hv?o.hv.rango:0,q=VIG.puede(C,id,rH,o.rangoCia);
 let acc;if(pide===id)acc=`<span class="inConf">¿Comprar por ${q.precio} de ceniza? ${tin("si:"+id,"Sí")}${tin("no","No")}</span>`;
 else if(q.ok)acc=tin("compra:"+id,`Comprar · ${q.precio}`);
 else if(q.por==="rango")acc=`<em>Pide rango ${R(q.rango)}${tab==="prov"?" (del héroe)":""} · ${q.precio}</em>`;
 else if(q.por==="ceniza")acc=`<em>Faltan ${q.precio-C.ceniza} de ceniza · ${q.precio}</em>`;
 else if(q.por==="tope")acc=`<em>Al máximo</em>`;else acc="";
 return`<li><span><b>${esc(nom)}</b><i>${esc(txt)}</i>${extra||""}</span><span class="inAcc">${acc}</span></li>`}
function fort(){const C=VIGN.get();return`<ul class="inLis">${VIG.D.FORT.map(f=>{const n=C.fort[f.id]||0,N=f.L[n];
 const ya=n?`<small>Tienes el nivel ${R(n)}: ${esc(f.L[n-1].txt)}.</small>`:"";return linea(f.id,f.n+(N?" · nivel "+R(n+1):""),N?N.txt:"Todos los niveles comprados.",ya)}).join("")}</ul>`}
function prov(){const C=VIGN.get();return`<p class="inNota">Van al arcón de la compañía. Al bajar a la Brecha se eligen como mucho dos; las de «una vez» se usan con Z y X.</p><ul class="inLis">${VIG.D.PROV.map(p=>linea(p.id,p.n,p.txt,C.prov[p.id]?`<small>En el arcón: ${C.prov[p.id]}</small>`:"")).join("")}</ul>`}
function ador(){const C=VIGN.get();return`<p class="inNota">Sin efecto en el juego: solo se ven. De cada grupo se lleva uno.</p><ul class="inLis">${VIG.D.ADORNOS.map(a=>C.ador[a.id]?`<li><span><b>${esc(a.n)}</b><i>Comprado${C.usa[a.g]===a.id?" · lo llevas":""}</i></span><span class="inAcc">${tin("usa:"+a.id,C.usa[a.g]===a.id?"Quitar":"Llevar")}</span></li>`:linea(a.id,a.n,"Adorno","")).join("")}</ul>`}
const TABS=[["fort","Fortificaciones",fort],["prov","Provisiones",prov],["ador","Adornos",ador]];
function capa(){let V=document.getElementById("intendV");if(V)return V;V=document.createElement("div");V.id="intendV";V.hidden=true;V.setAttribute("role","dialog");V.setAttribute("aria-label","La Intendencia del Muro");
 V.addEventListener("click",e=>{const b=e.target.closest("[data-in]");if(!b){if(e.target===V)cierra();return}const[k,id]=b.dataset.in.split(":");
  if(k==="tab"){tab=id;pide=""}else if(k==="compra")pide=id;else if(k==="no")pide="";
  else if(k==="si"){const q=VIG.compra(VIGN.get(),id,o.hv?o.hv.rango:0,o.rangoCia);pide="";if(typeof SON!=="undefined"){if(q.ok)SON.ui("ceniza");else SON.ui("nopuede")}if(q.ok&&o.alCambiar)o.alCambiar()}
  else if(k==="usa"){VIG.usaAdorno(VIGN.get(),id);if(o.alCambiar)o.alCambiar()}
  else if(k==="cierra"){cierra();return}
  pinta()});
 V.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();cierra()}});document.body.appendChild(V);return V}
function pinta(){const V=capa(),C=VIGN.get(),T=TABS.find(t=>t[0]===tab);
 V.innerHTML=`<div class="inPan"><div class="inCab"><small>El Intendente</small><b>La Intendencia del Muro</b><span class="inCen"><b>${C.ceniza}</b> ceniza de vigilia</span>${o.frase?`<p class="inFrase">«${esc(o.frase)}»</p>`:""}</div>
 <div class="inTabs">${TABS.map(t=>`<button type="button" class="inTab${t[0]===tab?" on":""}" data-in="tab:${t[0]}">${t[1]}</button>`).join("")}</div>
 <div class="inCuerpo">${T[2]()}</div><div class="inPie">${o.heroe?`<span>Rango del héroe: ${esc(VIG.rango(o.hv).n)} · de la compañía: ${esc(VIG.D.RANGOS[o.rangoCia].n)}</span>`:""}${tin("cierra",o.volver||"Volver a la sala")}</div></div>`}
function abre(x){o=x||{};ant=document.activeElement;pide="";capa().hidden=false;pinta();const b=document.querySelector("#intendV .inTab.on");if(b)b.focus({preventScroll:true})}
function cierra(){const V=document.getElementById("intendV");if(!V||V.hidden)return;V.hidden=true;V.innerHTML="";const f=o&&o.alCerrar;try{if(ant&&ant.focus)ant.focus({preventScroll:true})}catch(e){}
 if(f)try{f()}catch(e){console.error(e)}}   /* alCerrar (2026-12-28): quien la abrió se repinta con lo comprado (brecha.js) */
return{abre,cierra};
})();
