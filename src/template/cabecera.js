/* LA BARRA DEL PUEBLO, LA CINTA Y EL MENÚ DEL JUEGO (2026-12-27). Diseño y decisiones de Nacho: docs/pueblo.md (maqueta del pueblo).
   ARRIBA, en todos los sitios del pueblo: a la izquierda, dónde estás (y, encima, por dónde se vuelve al mapa) y las salas del sitio
   (la Posada tiene la mesa larga y la taberna; el Mercado, los puestos y la fragua; desde el Muro se baja a la Brecha); a la derecha,
   la BOLSA de la compañía (compania.js), el HÉROE ACTIVO y el botón del MENÚ.
   ABAJO, LA CINTA (decisión 2A): los sitios abiertos (pueblo.js), con un lacre rojo donde hay algo nuevo, y «Cruzar la Puerta» siempre a mano.
   Un toque y se cambia de sitio sin pasar por el mapa, que queda como portada (allí no hay cinta: los sitios son los sellos de la lámina).
   Las dos van montadas dentro de la vista que toque, por debajo de sus ventanas (el catálogo de un puesto, la ficha, el tablón…).
   CAB.marco() dice cuánto ocupan, para que cada lámina se ajuste al hueco que queda entre las dos (el fit() de cada vista).
   EL MENÚ es el mismo en todas las pantallas del pueblo: Opciones, Cómo se juega, Cuenta, Partida y Créditos. La pausa del combate sigue siendo la suya (rt-ui.js).
   LA HOJA DEL HÉROE (2026-12-28, taberna.js): mientras está abierta, la barra es la suya: a la izquierda se vuelve a la Posada y va el nombre;
   en el sitio de las salas, sus tres pestañas; a la derecha, las flechas para pasar de un héroe a otro. En un teléfono, además, la cinta se
   esconde (decisión de Nacho): son 50 px de 390 que la hoja aprovecha para leer. CAB.hoja({nombre,pes,on,ant,sig,alVolver,alPes,alNav}) · CAB.hoja(null).
   EL MOSTRADOR DEL MERCADO (2026-12-28, tienda.js y herreria.js) usa la misma barra: {vista:"tienda"|"herreria", sub (por dónde se vuelve), nombre,
   pes (Armas · Armaduras · Amuletos · La forja), on, heroe:true (a la derecha sigue el héroe activo: para quién se compra y se forja)}. Ahí la cinta no se esconde.
   Estilos: cabecera.css.   API: CAB.pon() · CAB.pinta() · CAB.marco() · CAB.aviso(texto) · CAB.menu(pagina) · CAB.cierra() · CAB.abierto() · CAB.hoja(o) */
const CAB=(()=>{
const VISTAS=["hub","tab","tienda","bar","herreria","puerto","muro","filo"];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* los dibujos: la moneda del Mercado y los materiales tal como los pinta la Herrería (herreria.js, MI), para que un lingote sea siempre el mismo */
const IC={oro:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#c9a24c" stroke="#6e4a2c" stroke-width="1.4"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#6e4a2c" stroke-width="1"/></svg>',
 ling:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10l4 9H3z" fill="#9aa3ad" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 8l2 9M17 8l-2 9" stroke="#2b1d12" stroke-width="1" fill="none"/></svg>',
 ascua:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" fill="#e0703a" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 esq:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2l6 8-3 12-7-9z" fill="#7d93c8" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/><path d="M11 2l3 20M7 13l10-3" stroke="#2b1d12" stroke-width="1" fill="none"/></svg>',
 menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.8 4.9L10.4 2.4L13.6 2.4L14.2 4.9L15.5 5.5L17.6 4.1L19.9 6.4L18.5 8.5L19.1 9.8L21.6 10.4L21.6 13.6L19.1 14.2L18.5 15.5L19.9 17.6L17.6 19.9L15.5 18.5L14.2 19.1L13.6 21.6L10.4 21.6L9.8 19.1L8.5 18.5L6.4 19.9L4.1 17.6L5.5 15.5L4.9 14.2L2.4 13.6L2.4 10.4L4.9 9.8L5.5 8.5L4.1 6.4L6.4 4.1L8.5 5.5z"/><circle cx="12" cy="12" r="3.3"/></svg>'};   /* un engranaje de ocho dientes (antes, un círculo con rayos que se leía como un sol) */
const NOM={ling:["lingote","lingotes"],ascua:["ascua viva","ascuas vivas"],esq:["esquirla del Muro","esquirlas del Muro"]},MAY={oro:"Oro",ling:"Lingotes",ascua:"Ascuas vivas",esq:"Esquirlas del Muro"};
const heroes=()=>typeof HS!=="undefined"&&Array.isArray(HS)?HS.slice(0,typeof HF_MAX!=="undefined"?HF_MAX:5):[];
let E=null,C=null,lista=false,bolsaA=false,tAv=0,hoja=null;   /* hoja: la hoja del héroe abierta, o null */   /* E: la barra de arriba · C: la cinta de abajo */   /* lista: la de héroes, abierta · bolsaA: el detalle de la bolsa, abierto */
/* ---------- el pueblo: qué hay abierto ---------- */
const vista=()=>typeof VIEW!=="undefined"?VIEW:"hub";
const barcos=f=>{try{return typeof TRAV!=="undefined"&&heroes().some(f||TRAV.fuera)}catch(e){return false}};
function pueblo(){const P=PUEBLO.get();try{const V=typeof VIGN!=="undefined"?VIGN.get():null,K=typeof CAMP!=="undefined";
  PUEBLO.pon(P,{superadas:K?CAMP.get().superadas:[],nMis:K?CAMP.MISIONES.length:2,heroes:typeof HS!=="undefined"?HS:[],cronica:V&&V.libro&&V.libro.cronica?V.libro.cronica.acum:0})}catch(e){}return P}
/* los sellos de la cinta: los mismos dibujos que los del mapa (hub.js) */
const SELLO={posada:"heroes",mercado:"mercado",filo:"filo",muro:"muro",puerto:"puerto"},MAPA="M9 4l6 2 5-2v14l-5 2-6-2-5 2V6zM9 4v14M15 6v14";
const icono=k=>{try{return HUB.IC[k]||""}catch(e){return""}},sello=id=>icono(SELLO[id]);
/* ¿hay algo nuevo en un sitio? Recién abierto y sin estrenar (él o una de sus salas), puntos de habilidad sin gastar en la Posada, un barco de vuelta */
function lacre(P,s){if(PUEBLO.nuevoEn(P,s.llave)||(s.salas||[]).some(x=>PUEBLO.nuevoEn(P,x.llave)))return true;
 try{if(s.id==="posada"&&typeof TAB!=="undefined"&&TAB.conPuntos()>0)return true;
  /* 2026-12-28 (paso 5): una pieza lista en el yunque o género nuevo en el Mercado, y avisos sin ver en el tablón del Filo */
  if(s.id==="mercado"&&((typeof HERR!=="undefined"&&HERR.listos())||(typeof TIENDA!=="undefined"&&TIENDA.nuevo())))return true;
  if(s.id==="filo"&&typeof FILO!=="undefined"&&FILO.nuevos()>0)return true;if(s.id==="puerto"&&barcos(TRAV.deVuelta))return true}catch(e){}return false}
/* ---------- la barra de arriba ---------- */
function crea(){if(E)return E;E=document.createElement("div");E.className="cia";E.id="cia";
 E.addEventListener("click",e=>{const b=e.target.closest("[data-cia]");if(!b)return;const k=b.dataset.cia;
  if(k==="menu")menu();else if(k==="sube")NAV("hub");else if(k==="sala")NAV(b.dataset.v);
  else if(k==="hvuelve"){if(hoja&&hoja.alVolver)hoja.alVolver()}else if(k==="hpes"){if(hoja&&hoja.alPes)hoja.alPes(b.dataset.k)}else if(k==="hnav"){if(hoja&&hoja.alNav)hoja.alNav(+b.dataset.d)}
  else if(k==="brecha"){if(!heroes().length)aviso("La Brecha no es para quien no tiene nombre. Antes, firma en la Puerta.");else BRECHA.abre()}
  else if(k==="bolsa"){bolsaA=!bolsaA;lista=false;pinta()}else if(k==="heroe"){lista=!lista;bolsaA=false;pinta()}else if(k==="elige"){const h=heroes()[+b.dataset.i];lista=false;if(h){CIA.activa(h);typeof SON!=="undefined"&&SON.ui("pin")}pinta();try{dispatchEvent(new CustomEvent("psn-activo",{detail:h}))}catch(x){}}});
 document.addEventListener("click",e=>{if((lista||bolsaA)&&E&&!e.composedPath().includes(E)){lista=bolsaA=false;pinta()}});   /* composedPath: al repintar, lo pulsado ya no cuelga de la cabecera */
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(lista||bolsaA)){lista=bolsaA=false;pinta()}});
 CIA.on(pinta);
 C=document.createElement("nav");C.className="cinta";C.id="cinta";C.setAttribute("aria-label","Sitios de Varek’s Hold");
 C.addEventListener("click",e=>{const b=e.target.closest("[data-ci]");if(!b)return;const k=b.dataset.ci;
  if(k==="hub")NAV("hub");else if(k==="puerta")NAV("exped");else{const s=PUEBLO.sitioDe(vista()),d=PUEBLO.SITIOS.concat([PUEBLO.PUERTO]).find(x=>x.id===k);if(d&&!(s&&s.id===k&&vista()===d.vistas[0]))NAV(d.vistas[0])}});
 return E}
/* un aviso corto bajo la barra (lo cerrado que se toca, lo que no se puede) */
function aviso(t){if(!E)return;let p=E.querySelector(".ciaAviso");if(!p){p=document.createElement("p");p.className="ciaAviso";p.setAttribute("role","status");E.appendChild(p)}
 p.textContent=t;requestAnimationFrame(()=>p.classList.add("on"));clearTimeout(tAv);tAv=setTimeout(()=>p.classList.remove("on"),3800)}
function pinta(){if(!E)return;const B=CIA.bolsa(),L=heroes(),h=CIA.activo(L),mats=CIA.MAT.filter(k=>B.mat[k]>0);
 const v=vista(),S=PUEBLO.sitioDe(v),P=pueblo(),salas=(S&&S.salas||[]).filter(x=>PUEBLO.abierto(P,x.llave));
 const HJ=hoja&&(hoja.vista||"tab")===v?hoja:null,FL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
 const sitio=HJ?`<button type="button" class="ciaSitio ciaSube" data-cia="hvuelve" aria-label="${esc(HJ.voz||"Cerrar la hoja de "+HJ.nombre+" y volver a la Posada")}"><p>${FL}${esc(HJ.sub||"La Posada")}</p><h1>${esc(HJ.nombre)}</h1></button>`
  :v==="hub"||!S?`<div class="ciaSitio"><p>Varek’s Hold</p><h1>El Pie del Muro</h1></div>`
  :`<button type="button" class="ciaSitio ciaSube" data-cia="sube" aria-label="${esc(S.titulo||S.n)}. Volver al mapa de Varek’s Hold"><p><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Varek’s Hold</p><h1>${esc(S.titulo||S.n)}</h1></button>`;   /* el rótulo entero vuelve al mapa: un blanco grande para el dedo */
 const tabs=HJ&&!(HJ.pes&&HJ.pes.length)?(HJ.nota?`<div class="ciaNota">${HJ.nota}</div>`:"")   /* sin pestañas: una nota (el tablón del Filo: cuántos encargos lleváis) */
  :HJ?`<div class="ciaSalas" role="tablist" aria-label="${esc(HJ.heroe?"Secciones de "+HJ.nombre:"Hoja de "+HJ.nombre)}">${HJ.pes.map(x=>`<button type="button" role="tab" aria-selected="${x.k===HJ.on}" data-cia="hpes" data-k="${x.k}">${esc(x.n)}${x.punto?'<em class="ciLacre" aria-label="puntos sin gastar"></em>':""}</button>`).join("")}</div>`
  :salas.length>1?`<div class="ciaSalas" role="tablist" aria-label="Salas de ${esc(S.n)}">${salas.map(x=>`<button type="button" role="tab" aria-selected="${x.v===v}" data-cia="sala" data-v="${x.v}">${esc(x.n)}${PUEBLO.nuevoEn(P,x.llave)?'<em class="ciLacre" aria-label="nuevo"></em>':""}</button>`).join("")}</div>`
  :S&&S.id==="muro"?`<div class="ciaSalas"><button type="button" class="ciaBrecha" data-cia="brecha"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icono("horda")}"/></svg>Bajar a la Brecha</button></div>`:"";
 const voz="La bolsa de la compañía: "+B.oro+" de oro"+mats.map(k=>", "+B.mat[k]+" "+NOM[k][B.mat[k]===1?0:1]).join("");
 const quedaAviso=E.querySelector(".ciaAviso");
 E.innerHTML=`${sitio}${tabs}<span class="ciaHueco"></span><button class="ciaBolsa" type="button" data-cia="bolsa" aria-expanded="${bolsaA}" aria-label="${esc(voz)}. Pulsa para ver qué es cada cosa"><span class="ciaOro">${IC.oro}<b>${B.oro}</b></span>${mats.map(k=>`<span>${IC[k]}<b>${B.mat[k]}</b></span>`).join("")}</button>
${bolsaA?`<div class="ciaBolsaP" role="status"><p>La bolsa de la compañía</p>${["oro"].concat(CIA.MAT).map(k=>`<div>${IC[k]}<span>${MAY[k]}</span><b>${k==="oro"?B.oro:B.mat[k]}</b></div>`).join("")}<small>El oro paga en el Mercado, la Herrería y el Puerto. Los lingotes, las ascuas y las esquirlas son materiales de la forja.</small></div>`:""}
${HJ&&!HJ.heroe&&HJ.ant!=null?`<div class="ciaPasa"><button type="button" data-cia="hnav" data-d="-1" aria-label="${esc(HJ.vozAnt||"Héroe anterior")}"${HJ.ant?"":" disabled"}>${FL}</button><button type="button" data-cia="hnav" data-d="1" aria-label="${esc(HJ.vozSig||"Héroe siguiente")}"${HJ.sig?"":" disabled"}>${FL}</button></div>`:h?`<button class="ciaHeroe" type="button" data-cia="heroe" aria-haspopup="listbox" aria-expanded="${lista}" aria-label="Héroe activo: ${esc(h.name)}. ${L.length>1?"Pulsa para cambiar":""}"${L.length>1?"":" disabled"}><img src="${esc(h.img||"")}" alt=""><span><b>${esc(h.name)}</b><i>${esc(h.prof||"")} · nivel ${esc(h.nivel||1)}</i></span>${L.length>1?'<u aria-hidden="true">▾</u>':""}</button>`:""}
<button class="ciaMenu" type="button" data-cia="menu" aria-label="Menú del juego" title="Menú">${IC.menu}</button>
${(!HJ||HJ.heroe||HJ.ant==null)&&lista&&L.length>1?`<div class="ciaLista" role="listbox" aria-label="Héroe activo"><p>Para quién compras y forjas, y con quién sales</p>${L.map((x,i)=>`<button type="button" role="option" aria-selected="${x===h}" data-cia="elige" data-i="${i}"><img src="${esc(x.img||"")}" alt=""><span><b>${esc(x.name)}</b><i>${esc(x.prof||"")} · nivel ${esc(x.nivel||1)}</i></span></button>`).join("")}</div>`:""}`;
 E.classList.toggle("mostr",!!(HJ&&HJ.heroe));if(quedaAviso)E.appendChild(quedaAviso)}
/* ---------- la cinta ---------- */
function pintaCinta(){if(!C)return;const v=vista(),S=PUEBLO.sitioDe(v),P=pueblo();
 const L=PUEBLO.SITIOS.filter(s=>s.id!=="puerta"&&PUEBLO.abierto(P,s.llave)).concat(barcos()||v==="puerto"?[PUEBLO.PUERTO]:[]);
 C.innerHTML=`<button type="button" class="ciMapa" data-ci="hub" aria-label="El mapa de Varek’s Hold" title="El mapa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MAPA}"/></svg></button>
${L.map(s=>{const a=S&&S.id===s.id,l=!a&&lacre(P,s);return`<button type="button" class="ciSitio" data-ci="${s.id}"${a?' aria-current="page"':""} aria-label="${esc(s.n)}${l?": hay algo nuevo":""}"><span class="ciMd"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${sello(s.id)}"/></svg>${l?'<em class="ciLacre"></em>':""}</span><b>${esc(s.n)}</b></button>`}).join("")}
<span class="ciHueco"></span><button type="button" class="ciPuerta" data-ci="puerta">Cruzar la Puerta</button>`}
/* se montan en la vista del pueblo que esté abierta (en el mapa, solo la barra); en la expedición, ninguna */
function pon(){const v=vista(),R=VISTAS.includes(v)?document.getElementById(v):null;crea();
 if(!R){if(E.parentNode)E.remove();if(C.parentNode)C.remove();return}
 /* entrar en un sitio lo estrena: se apaga su lacre */
 try{const P=pueblo();PUEBLO.entra(P,PUEBLO.llaveDe(v));PUEBLO.guarda()}catch(e){}
 if(E.parentNode!==R){R.appendChild(E);const q=E.querySelector(".ciaAviso");if(q)q.classList.remove("on")}   /* al cambiar de sitio, el aviso del anterior no viene detrás */
 lista=bolsaA=false;pinta();
 if(v==="hub"){if(C.parentNode)C.remove()}else{if(C.parentNode!==R)R.appendChild(C);pintaCinta();
  /* para el teclado y el mando: si al llegar no hay nada con el foco (los «‹ El Pie del Muro» de antes ya no están), lo toma el sello del sitio */
  setTimeout(()=>{const a=document.activeElement;if(vista()===v&&(!a||a===document.body||!a.offsetParent)){const b=C.querySelector("[aria-current]")||C.querySelector(".ciMapa");if(b)try{b.focus({preventScroll:true})}catch(e){}}},320)}}
/* lo que ocupan la barra y la cinta en la vista abierta: cada lámina se ajusta al hueco que queda (el fit() de cada vista) */
const BAJA=()=>{try{return matchMedia("(max-height:520px)").matches}catch(e){return false}};
function marco(){const v=vista();if(!VISTAS.includes(v))return{top:0,pie:0};const b=BAJA(),R=document.getElementById(v),en=x=>x&&x.parentNode===R&&x.offsetHeight;
 return{top:en(E)||(b?44:56),pie:v==="hub"||(hoja&&v==="tab"&&b)?0:en(C)||(b?50:64)}}   /* con la hoja del héroe abierta en un teléfono no hay cinta */
/* la hoja del héroe toma la barra (o la devuelve con null). Conserva el foco de la pestaña o la flecha pulsada */
function ponHoja(o){hoja=o||null;document.body.classList.toggle("enHoja",!!hoja&&(hoja.vista||"tab")==="tab");lista=bolsaA=false;if(!E)return;
 const a=document.activeElement,d=a&&E.contains(a)?a.dataset:null,sel=d&&d.cia?`[data-cia="${d.cia}"]${d.k?`[data-k="${d.k}"]`:""}${d.d?`[data-d="${d.d}"]`:""}`:"";pinta();
 if(sel){const f=E.querySelector(sel);if(f&&!f.disabled)f.focus({preventScroll:true});else{const g=E.querySelector('[data-cia="hvuelve"]');if(g)g.focus({preventScroll:true})}}}

/* ---------- el menú ---------- */
/* ASPECTO (elegido por Nacho el 27-12-2026 entre tres, en una maqueta): «tinta sobre la noche». Sin papel: letras claras sobre la pintura
   oscurecida, con el oro de los rótulos del mapa. La lista va a la izquierda y la página elegida a la derecha; se abre ya en Opciones. */
let M=null,pag="",conf=0,ctaNota="",ctaOcupado=false,ctaU="",antes=null;
const TRI=(c,L,v)=>`<div class="mnTri" role="group">${L.map(([x,t])=>`<button type="button" data-mn="opc" data-c="${c}" data-v="${x}" aria-pressed="${v===x}">${t}</button>`).join("")}</div>`;
const CAS=(c,t,v)=>`<button type="button" class="mnCas" role="checkbox" aria-checked="${!!v}" data-mn="cas" data-c="${c}"><i aria-hidden="true"></i>${t}</button>`;
/* el volumen, en diez muescas de tinta como las de la campana que había en el mapa (antes, el deslizador del navegador, distinto en cada equipo) */
const MU=(k,t,v)=>`<div class="mnDes"><span>${t}</span><div class="mnMu" role="slider" tabindex="0" data-mn="mu" data-c="${k}" aria-label="${t}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}">${[1,2,3,4,5,6,7,8,9,10].map(j=>`<b${j*10<=v+4?' class="on"':""}></b>`).join("")}</div><i>${v}</i></div>`;
function muPon(m,v){v=Math.max(0,Math.min(100,Math.round(v/10)*10));if(+m.getAttribute("aria-valuenow")===v)return;HUB.son.pon(m.dataset.c,v);m.setAttribute("aria-valuenow",v);[...m.children].forEach((b,j)=>b.classList.toggle("on",(j+1)*10<=v+4));m.nextElementSibling.textContent=v}
const muEn=(m,x)=>{const r=m.getBoundingClientRect();muPon(m,(x-r.left)/r.width*100)};
const sonido=()=>{try{return SONE.opciones(JSON.parse(localStorage.getItem("psn-rt-v1")||"{}")||{})}catch(e){return{son:true,vol:70,mus:45,amb:60}}};
const opciones=()=>{try{return EXPED.opciones()}catch(e){return{}}};
const DISP=()=>typeof MANDO!=="undefined"&&MANDO.hay()?"mando":matchMedia("(pointer:coarse)").matches?"tactil":"teclado";
const TIT={opciones:"Opciones",como:"Cómo se juega",cuenta:"Cuenta",partida:"Partida",creditos:"Créditos"};
const lista0=()=>`<button type="button" class="mnSeguir" data-mn="cierra">Seguir</button>${Object.keys(TIT).map(k=>`<button type="button" data-mn="ir" data-p="${k}"${pag===k?' aria-current="page"':""}><b>${TIT[k]}</b></button>`).join("")}`;
const PAGS={
 opciones:()=>{const S=sonido(),O=opciones();return`<div class="mnOpc${S.son?"":" mudo"}"><h3>Sonido</h3>
${MU("mus","Música",S.mus)}${MU("amb","Ambiente",S.amb)}${MU("vol","Efectos",S.vol)}
${CAS("son","Silencio",!S.son)}
<h3>Tamaño del texto en la partida</h3>${TRI("texto",[[1,"Normal"],[1.15,"Grande"],[1.3,"Muy grande"]],+O.texto||1)}
<h3>Velocidad del juego</h3>${TRI("vel",[[1,"100 %"],[.85,"85 %"],[.7,"70 %"]],+O.vel||1)}
<h3>Impacto de los golpes</h3>${TRI("impacto",[[0,"Nada"],[1,"Suave"],[2,"Fuerte"]],O.impacto==null?1:+O.impacto)}
<h3>Para ver mejor</h3><div class="mnCasillas">${CAS("contraste","Contraste alto",O.contraste)}${CAS("dalt","Ayuda para el daltonismo",O.dalt)}${CAS("quieto","Reducir movimiento",O.quieto)}${CAS("luces","Luces y ambiente",O.luces!==false)}</div></div>`},
 como:()=>{const d=DISP(),F=(a,b)=>`<div><kbd>${a}</kbd><span>${b}</span></div>`;
  const T={teclado:F("W A S D","Moverse (o las flechas)")+F("Espacio","Esquivar. Si es en el último instante, el siguiente golpe hace el doble")+F("1 2 3 4","Habilidades")+F("G","Lanzar una bomba")+F("T","Hablar con quien tengas al lado")+F("M","El mapa de la zona")+F("Esc","Pausa"),
   tactil:F("Lado izquierdo","Arrastra el dedo para moverte")+F("Mancha grande","Esquivar")+F("Manchas pequeñas","Habilidades")+F("Minimapa","Tócalo para ver el mapa de la zona")+F("Pausa","Arriba a la derecha"),
   mando:F("Palanca","Moverse")+F("A","Esquivar")+F("X","Habilidad")+F("R3","Hablar con quien tengas al lado")};
  return`<p class="mnTxt">Tu héroe ataca solo a quien tenga más cerca. Tú decides dónde ponerte, cuándo apartarte y cuándo gastar una habilidad.</p><div class="mnTeclas">${T[d]}</div>
<div class="mnPie2"><button type="button" class="mnBtn2" data-mn="consejos">Volver a ver los consejos</button></div>`},
 cuenta:()=>NUBE.dentro?`<p class="mnTxt">Has entrado como <b>${esc(NUBE.usuario)}</b>. Los héroes, la bolsa y el avance se guardan en tu cuenta y los tendrás en cualquier equipo.</p>${ctaNota||NUBE.estado?`<p class="mnNota" role="status">${esc(ctaNota||NUBE.estado)}</p>`:""}<div class="mnPie2"><button type="button" class="mnBtn2" data-mn="salir">Salir de la cuenta</button></div>`
  :`<form class="mnForm" data-mn-form="cuenta"><p class="mnTxt">Entra con tu usuario y contraseña. Así la partida se guarda en tu cuenta y la tendrás en cualquier equipo. Sin cuenta, todo se queda en este navegador.</p>
<label for="mnUsu">Usuario</label><input id="mnUsu" name="usu" type="text" required minlength="3" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(ctaU)}">
<label for="mnPass">Contraseña</label><input id="mnPass" name="pass" type="password" required minlength="6" autocomplete="current-password" placeholder="Mínimo 6 caracteres">
${ctaNota||NUBE.estado?`<p class="mnNota" role="status">${esc(ctaNota||NUBE.estado)}</p>`:""}
<div class="mnPie2"><button type="submit" value="entrar" class="mnBtn"${ctaOcupado?" disabled":""}>${ctaOcupado?"Un momento…":"Entrar"}</button><button type="submit" value="crear" class="mnBtn2"${ctaOcupado?" disabled":""}>Crear cuenta</button></div></form>`,
 partida:()=>`<p class="mnTxt">La partida se guarda sola en este navegador${NUBE.dentro?" y en tu cuenta":""}. Una copia en un archivo te cubre si borras los datos del navegador o cambias de equipo sin cuenta.</p>
<div class="mnPie2"><button type="button" class="mnBtn2" data-mn="copia">Descargar una copia</button><label class="mnBtn2 mnArch">Recuperar una copia<input type="file" accept="application/json,.json" data-mn="recupera"></label></div>
<h3>Empezar de cero</h3><p class="mnTxt">Borra los héroes, la bolsa y el avance de este navegador. No se puede deshacer.</p>
${NUBE.dentro?`<p class="mnNota">Has entrado con tu cuenta: sal primero de ella, o al volver a entrar la partida bajará otra vez.</p>`:`<div class="mnPie2"><button type="button" class="mnBtn2 mnRojo" data-mn="cero">${conf?"¿Seguro? Pulsa otra vez y se borra todo":"Empezar de cero"}</button></div>`}`,
 creditos:()=>`<p class="mnTxt mnCentro"><b>El Pueblo Sin Nombre</b><br>Una historia de Érebo</p>
<p class="mnTxt">Láminas y figuras, en tinta y acuarela, pintadas con modelos de imagen abiertos y retocadas a mano. Motor propio, sobre el lienzo del navegador.</p>
<p class="mnTxt">Letras: Cinzel, Cormorant Garamond, IM Fell English, Caveat, Pinyon Script, Inter y Space Grotesk, todas con licencia libre (SIL Open Font License).</p>`};
function menu(p){if(!M){M=document.createElement("div");M.id="menu";document.body.appendChild(M);
  M.addEventListener("click",clic);
  /* las muescas: se pulsan, se arrastran y se mueven con las flechas */
  M.addEventListener("pointerdown",e=>{const m=e.target.closest(".mnMu");if(!m)return;try{m.setPointerCapture(e.pointerId)}catch(x){}m.dataset.ar="1";muEn(m,e.clientX)});
  M.addEventListener("pointermove",e=>{const m=e.target.closest(".mnMu");if(m&&m.dataset.ar)muEn(m,e.clientX)});
  const suelta=e=>{const m=e.target.closest&&e.target.closest(".mnMu");if(m)delete m.dataset.ar};M.addEventListener("pointerup",suelta);M.addEventListener("pointercancel",suelta);
  M.addEventListener("keydown",e=>{const m=e.target.closest(".mnMu");if(!m)return;const v=+m.getAttribute("aria-valuenow"),d={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10}[e.key];if(d)muPon(m,v+d);else if(e.key==="Home")muPon(m,0);else if(e.key==="End")muPon(m,100);else return;e.preventDefault()});
  M.addEventListener("change",e=>{if(e.target.dataset.mn==="recupera")recupera(e.target.files&&e.target.files[0])});
  M.addEventListener("submit",e=>{const f=e.target;if(f.dataset.mnForm!=="cuenta")return;e.preventDefault();entra(f,!!(e.submitter&&e.submitter.value==="crear"))});
  document.addEventListener("keydown",e=>{if(!pag||e.key!=="Escape")return;e.preventDefault();e.stopPropagation();cierra()},true);
  NUBE.on(()=>{if(!pag)return;ctaNota="";ir(pag)})}   /* al entrar o salir de la cuenta: la página y el pie («Guardado en…») */
 antes=document.activeElement;lista=bolsaA=false;pinta();typeof SON!=="undefined"&&SON.ui("pergamino");ir(p||"opciones");document.documentElement.classList.add("lock");
 const f=M.querySelector(".mnSeguir");if(f&&!p)try{f.focus({preventScroll:true})}catch(e){}}
/* La hoja se monta una vez al abrir (así su entrada no se repite); ir() solo cambia la página de la derecha.
   Si se repinta la misma página (al marcar una opción), el foco y la altura a la que se leía se quedan donde estaban. */
function ir(p){const previa=pag;pag=PAGS[p]?p:"opciones";if(pag!=="partida")conf=0;
 if(!M.querySelector(".mnHoja"))M.innerHTML=`<div class="mnVelo" data-mn="cierra"></div><div class="mnHoja" role="dialog" aria-modal="true"><header class="mnCab"><small>El Pueblo Sin Nombre</small><h2>Menú</h2></header><nav class="mnLista" aria-label="Menú"></nav><section class="mnCuerpo"></section><footer class="mnPie"></footer><button type="button" class="mnX" data-mn="cierra" aria-label="Cerrar el menú">✕</button></div>`;
 const C=M.querySelector(".mnCuerpo"),L=M.querySelector(".mnLista"),a=document.activeElement,igual=previa===pag,y=C.scrollTop,
  llave=igual&&a&&C.contains(a)&&a.dataset.mn?`[data-mn="${a.dataset.mn}"]`+(a.dataset.c?`[data-c="${a.dataset.c}"]`:"")+(a.dataset.v?`[data-v="${a.dataset.v}"]`:""):"";
 M.querySelector(".mnHoja").setAttribute("aria-label","Menú: "+TIT[pag]);
 if(!L.firstChild)L.innerHTML=lista0();else L.querySelectorAll("[data-p]").forEach(b=>b.dataset.p===pag?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
 C.innerHTML=`<h3 class="mnTit">${TIT[pag]}</h3>`+PAGS[pag]();
 M.querySelector(".mnPie").textContent=NUBE.dentro?"Guardado en este navegador y en tu cuenta":"Guardado en este navegador";
 M.hidden=false;C.scrollTop=igual?y:0;const f=llave&&C.querySelector(llave);if(f)try{f.focus({preventScroll:true})}catch(e){}}
function cierra(){if(!M||!pag)return;pag="";M.hidden=true;M.innerHTML="";   /* vacía: la próxima vez la hoja entra de nuevo */
 document.documentElement.classList.remove("lock");if(antes&&antes.isConnected)try{antes.focus({preventScroll:true})}catch(e){}}
function clic(e){const b=e.target.closest("[data-mn]");if(!b||b.disabled)return;const k=b.dataset.mn;
 if(k==="cierra")cierra();else if(k==="ir")ir(b.dataset.p);
 else if(k==="opc"){EXPED.opcion(b.dataset.c,+b.dataset.v);ir("opciones")}
 else if(k==="cas"){const c=b.dataset.c,on=b.getAttribute("aria-checked")!=="true";if(c==="son")HUB.son.pon("son",!on);else EXPED.opcion(c,on);ir("opciones")}
 else if(k==="consejos"){EXPED.opcion("consejos");b.textContent="Volverán a salir";b.disabled=true}
 else if(k==="salir"){ctaNota="";NUBE.salir()}
 else if(k==="copia")copia();
 else if(k==="cero"){if(!conf){conf=1;ir("partida")}else cero()}}
async function entra(f,nuevo){const u=f.querySelector("[name=usu]").value.trim(),p=f.querySelector("[name=pass]").value;if(!u||!p)return;ctaU=u;ctaOcupado=true;ctaNota="";ir("cuenta");
 const r=await NUBE.entrar(u,p,nuevo);ctaOcupado=false;ctaNota=r.error||"";if(r.ok)ctaU="";if(pag==="cuenta")ir("cuenta")}
/* la partida, en un archivo: todo lo que el juego guarda en este navegador (las claves «psn-») */
const claves=()=>{const L=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("psn-"))L.push(k)}}catch(e){}return L};
function copia(){try{hfSave()}catch(e){}const D={juego:"El Pueblo Sin Nombre",fecha:new Date().toISOString(),datos:{}};for(const k of claves())D.datos[k]=localStorage.getItem(k);
 const a=document.createElement("a"),u=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:"application/json"}));a.href=u;a.download="pueblo-sin-nombre-"+D.fecha.slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
function recupera(f){if(!f)return;const r=new FileReader();r.onload=()=>{let D=null;try{D=JSON.parse(r.result)}catch(e){}const d=D&&D.datos;
  if(!d||typeof d!=="object"||!Object.keys(d).some(k=>k.startsWith("psn-"))){const n=M.querySelector(".mnArch");if(n)n.insertAdjacentHTML("afterend",'<p class="mnNota" role="alert">Ese archivo no es una copia de la partida.</p>');return}
  if(!confirm("Se va a sustituir la partida de este navegador por la de la copia. ¿Seguir?"))return;
  for(const k of claves())localStorage.removeItem(k);for(const k in d)if(k.startsWith("psn-")&&typeof d[k]==="string")localStorage.setItem(k,d[k]);sinGuardar();location.reload()};r.readAsText(f)}
/* al recargar, la página guarda lo que tiene en memoria: aquí no debe, o desharía lo que se acaba de escribir */
function sinGuardar(){try{window.hfSave=()=>{};if(typeof VIGN!=="undefined")VIGN.guarda=()=>{}}catch(e){}}
function cero(){for(const k of claves())if(k!=="psn-rt-v1")localStorage.removeItem(k);sinGuardar();location.reload()}
return{lacre:id=>{try{const s=PUEBLO.SITIOS.concat([PUEBLO.PUERTO]).find(x=>x.id===id),P=pueblo();return!!s&&PUEBLO.abierto(P,s.llave)&&lacre(P,s)}catch(e){return false}},pon,hoja:ponHoja,enHoja:()=>!!hoja,pinta:()=>{pinta();if(C&&C.parentNode)pintaCinta()},pueblo,barcos,marco,aviso,menu,cierra,abierto:()=>!!pag,copiaDatos:()=>{const d={};for(const k of claves())d[k]=localStorage.getItem(k);return d}};
})();
/* cada cambio de vista lleva la cabecera a su sitio */
{const n0=NAV;NAV=function(t){n0(t);try{CAB.pon()}catch(e){}}}
