/* LA CABECERA DE LA COMPAÑÍA Y EL MENÚ DEL JUEGO (2026-12-27). Diseño y decisiones de Nacho: docs/pueblo.md (maqueta del pueblo).
   Arriba a la derecha, en todos los sitios del pueblo: la BOLSA de la compañía (compania.js), el HÉROE ACTIVO (para quién se compra y se forja,
   y con quién se sale si no se dice otra cosa) y el botón del MENÚ. Va montada dentro de la vista que toque, por debajo de sus ventanas
   (el catálogo de un puesto, el tablón…), que ya enseñan su propia cuenta.
   EL MENÚ es el mismo en todas las pantallas del pueblo: Opciones (antes: una campana en el mapa para el sonido y, lo demás, solo en la pausa
   del combate), Cómo se juega, Cuenta (antes, un botón en la Posada), Partida y Créditos. La pausa del combate sigue siendo la suya (rt-ui.js).
   Estilos: cabecera.css.   API: CAB.pon() · CAB.pinta() · CAB.menu(pagina) · CAB.cierra() · CAB.abierto() */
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
let E=null,lista=false,bolsaA=false;   /* lista: la de héroes, abierta · bolsaA: el detalle de la bolsa, abierto */
/* ---------- la cabecera ---------- */
function crea(){if(E)return E;E=document.createElement("div");E.className="cia";E.id="cia";
 E.addEventListener("click",e=>{const b=e.target.closest("[data-cia]");if(!b)return;const k=b.dataset.cia;
  if(k==="menu")menu();else if(k==="bolsa"){bolsaA=!bolsaA;lista=false;pinta()}else if(k==="heroe"){lista=!lista;bolsaA=false;pinta()}else if(k==="elige"){const h=heroes()[+b.dataset.i];lista=false;if(h){CIA.activa(h);typeof SON!=="undefined"&&SON.ui("pin")}pinta();try{dispatchEvent(new CustomEvent("psn-activo",{detail:h}))}catch(x){}}});
 document.addEventListener("click",e=>{if((lista||bolsaA)&&E&&!e.composedPath().includes(E)){lista=bolsaA=false;pinta()}});   /* composedPath: al repintar, lo pulsado ya no cuelga de la cabecera */
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(lista||bolsaA)){lista=bolsaA=false;pinta()}});
 CIA.on(pinta);return E}
function pinta(){if(!E)return;const B=CIA.bolsa(),L=heroes(),h=CIA.activo(L),mats=CIA.MAT.filter(k=>B.mat[k]>0);
 const voz="La bolsa de la compañía: "+B.oro+" de oro"+mats.map(k=>", "+B.mat[k]+" "+NOM[k][B.mat[k]===1?0:1]).join("");
 E.innerHTML=`<button class="ciaBolsa" type="button" data-cia="bolsa" aria-expanded="${bolsaA}" aria-label="${esc(voz)}. Pulsa para ver qué es cada cosa"><span class="ciaOro">${IC.oro}<b>${B.oro}</b></span>${mats.map(k=>`<span>${IC[k]}<b>${B.mat[k]}</b></span>`).join("")}</button>
${bolsaA?`<div class="ciaBolsaP" role="status"><p>La bolsa de la compañía</p>${["oro"].concat(CIA.MAT).map(k=>`<div>${IC[k]}<span>${MAY[k]}</span><b>${k==="oro"?B.oro:B.mat[k]}</b></div>`).join("")}<small>El oro paga en el Mercado, la Herrería y el Puerto. Los lingotes, las ascuas y las esquirlas son materiales de la forja.</small></div>`:""}
${h?`<button class="ciaHeroe" type="button" data-cia="heroe" aria-haspopup="listbox" aria-expanded="${lista}" aria-label="Héroe activo: ${esc(h.name)}. ${L.length>1?"Pulsa para cambiar":""}"${L.length>1?"":" disabled"}><img src="${esc(h.img||"")}" alt=""><span><b>${esc(h.name)}</b><i>${esc(h.prof||"")} · nivel ${esc(h.nivel||1)}</i></span>${L.length>1?'<u aria-hidden="true">▾</u>':""}</button>`:""}
<button class="ciaMenu" type="button" data-cia="menu" aria-label="Menú del juego" title="Menú">${IC.menu}</button>
${lista&&L.length>1?`<div class="ciaLista" role="listbox" aria-label="Héroe activo"><p>Para quién compras y forjas, y con quién sales</p>${L.map((x,i)=>`<button type="button" role="option" aria-selected="${x===h}" data-cia="elige" data-i="${i}"><img src="${esc(x.img||"")}" alt=""><span><b>${esc(x.name)}</b><i>${esc(x.prof||"")} · nivel ${esc(x.nivel||1)}</i></span></button>`).join("")}</div>`:""}`}
/* se monta en la vista del pueblo que esté abierta; en la expedición, no */
function pon(){const v=typeof VIEW!=="undefined"?VIEW:"hub",R=VISTAS.includes(v)?document.getElementById(v):null;crea();
 if(!R){if(E.parentNode)E.remove();return}if(E.parentNode!==R)R.appendChild(E);lista=bolsaA=false;pinta()}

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
return{pon,pinta,menu,cierra,abierto:()=>!!pag,copiaDatos:()=>{const d={};for(const k of claves())d[k]=localStorage.getItem(k);return d}};
})();
/* cada cambio de vista lleva la cabecera a su sitio */
{const n0=NAV;NAV=function(t){n0(t);try{CAB.pon()}catch(e){}}}
