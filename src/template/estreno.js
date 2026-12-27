/* EL ESTRENO (2026-12-27). Diseño y decisiones de Nacho: docs/arranque.md (maqueta del 27-12-2026: 1B, 2A, 3B).
   Lo primero que ve quien abre el juego sin partida: la PORTADA (el cartel en blanco, img/intro/e3.jpg, con el título), EL CONTRATO (tres láminas,
   intro.js, se puede saltar) y «¿QUIÉN FIRMA?»: tres héroes para empezar (los otros nueve siguen en la Posada, y en «Ver los doce»). Al firmar
   se sale ya hacia la misión 1 (EXPED.estrena), sin más pergaminos.
   También es adonde lleva la Puerta cuando la compañía está vacía (antes salía un «Héroe de prueba»).
   Estilos: estreno.css. Se enseña si CAMP.estreno() (sin héroes, sin misiones superadas, sin haber visto el contrato) y no se ha entrado por una
   puerta de pruebas (?sinintro, #exped, #aldea).
   PENDIENTE (paso 1, falta el dibujo): antes del contrato irá la patrulla de Ilmar Roca, jugable; «Empezar» llevará a ella.
   API: ESTRENO.alAbrir() · ESTRENO.puerta() · ESTRENO.abierto() · ESTRENO.TRES */
const ESTRENO=(()=>{
/* [héroe de los doce, lo que hace, cómo se juega]. Textos de Claude, elegidos por Nacho en la maqueta */
const TRES=[["paladin","Aguanta","Escudo y espada. Perdona los errores."],["elfa","Dispara","Flechas desde lejos. Que no te rodeen."],["mago","Hechiza","Poco aguante y mucho Poder."]];
const LAM="img/heroes/diez/";
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const el=()=>document.getElementById("estreno");
const q=s=>el().querySelector(s);
const QUIETO=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
let modo="",sel="",nombre="",SUG={},firmando=false;
const son=k=>{try{SON.despierta();SON.ui(k)}catch(e){}};
const dz=id=>HC.DIEZ.find(h=>h.id===id);
function abre(html,foco){const E=el();E.innerHTML=html;E.hidden=false;document.documentElement.classList.add("lock");const f=foco&&E.querySelector(foco);if(f)try{f.focus({preventScroll:true})}catch(e){}}
function cierra(){const E=el();if(!E)return;E.hidden=true;E.innerHTML="";modo="";firmando=false;document.documentElement.classList.remove("lock")}
const visto=()=>{try{const C=CAMP.get();if(!CAMP.yaVista(C,"contrato")){CAMP.vista(C,"contrato");CAMP.guarda(C)}}catch(e){}};

/* ---------- la portada ---------- */
function portada(){modo="portada";
 abre(`<div class="esPort"><div class="esPortIm"></div><div class="esPortT"><i>Érebo</i><b>El Pueblo<br>Sin Nombre</b>
<button class="esBtn" type="button" data-es="empieza">Empezar</button><button class="esTinta" type="button" data-es="pueblo">Ya tengo partida: ir a Varek’s Hold</button></div></div>`,'[data-es="empieza"]');
 for(const k of[5,6,9])new Image().src="img/intro/e"+k+".jpg"}
/* el contrato y, al acabar (o al saltarlo), «¿Quién firma?» */
function contrato(m){INTRO.show("contrato",{saltar:true,directo:true,sinTitulo:true,alFin:()=>{visto();firma(m)}})}

/* ---------- «¿Quién firma?» ---------- */
const carta=([id,hace,como],i)=>{const h=dz(id);return`<button class="esCarta${sel===id?" sel":""}" type="button" data-es="elige" data-id="${id}" aria-pressed="${sel===id}">
<span class="esFig"><img src="${LAM+id}.png" alt=""></span>${i?"":'<em class="esRec">Para empezar</em>'}<b>${esc(hace)}</b><small>${esc(h.n)}</small><i>${esc(como)}</i><span class="esLacre" aria-hidden="true"></span></button>`};
function firma(m){modo=m||"estreno";sel=sel||TRES[0][0];nombre="";firmando=false;for(const[id]of TRES)SUG[id]=SUG[id]||HC.sugiere(id);
 abre(`<div class="esMesa"></div><div class="esP"><header class="esCab"><small>El contrato del Filo</small><h2>¿Quién firma?</h2><p>Elige a quien cruzará la Puerta. Los demás esperan en la Posada.</p></header>
<div class="esTres">${TRES.map(carta).join("")}</div>
<footer class="esPie"><button class="esTinta" type="button" data-es="doce">Ver los doce ›</button>
<label class="esNom"><span>Firma como</span><input id="esNombre" type="text" maxlength="18" autocomplete="off" spellcheck="false" placeholder="${esc(SUG[sel])}" aria-label="Nombre del héroe"><button class="esDado" type="button" data-es="dado" aria-label="Otro nombre" title="Otro nombre"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r="1.3"/><circle cx="15.5" cy="15.5" r="1.3"/><circle cx="12" cy="12" r="1.3"/></svg></button></label>
<button class="esBtn" type="button" data-es="firma">Firmar</button></footer>${modo==="puerta"?'<button class="esTinta esVolver" type="button" data-es="pueblo">‹ Volver a Varek’s Hold</button>':""}</div>`,'.esCarta.sel');
 son("pergamino")}
function elige(id){if(firmando||!dz(id)||sel===id)return;sel=id;nombre="";el().querySelectorAll(".esCarta").forEach(c=>{const on=c.dataset.id===id;c.classList.toggle("sel",on);c.setAttribute("aria-pressed",on)});
 const i=q("#esNombre");if(i){i.value="";i.placeholder=SUG[id]}son("pin")}
function dado(){if(firmando)return;SUG[sel]=HC.sugiere(sel);nombre="";const i=q("#esNombre");if(i){i.value="";i.placeholder=SUG[sel]}}
/* ya hay héroe: fuera la pantalla y a la misión 1 */
function parte(h){visto();cierra();try{EXPED.estrena(h)}catch(e){console.error(e);try{NAV("hub")}catch(x){}}}
function firmar(){if(firmando)return;const h=HC.crea(sel,(nombre||"").trim()||SUG[sel]);if(!h)return;firmando=true;son("sello");
 const P=q(".esP");if(P)P.classList.add("firmado");const c=q(".esCarta.sel small");if(c)c.textContent=h.name;
 setTimeout(()=>parte(h),QUIETO()?350:1250)}
function doce(){if(firmando)return;HC.open({boton:"Cruzar la Puerta",nota:"Ya puede cruzar la Puerta.",alAlistar:h=>parte(h)})}
function pueblo(){const m=modo;cierra();if(m==="puerta")try{NAV("hub")}catch(e){}else try{HUB.focus()}catch(e){}}
function clic(e){const b=e.target.closest("[data-es]");if(!b||b.disabled)return;const k=b.dataset.es;
 if(k==="empieza"){son("pergamino");contrato("estreno")}else if(k==="pueblo")pueblo();else if(k==="elige")elige(b.dataset.id);else if(k==="dado")dado();else if(k==="firma")firmar();else if(k==="doce")doce()}
function tecla(e){if(!modo||e.defaultPrevented)return;if(typeof HC!=="undefined"&&HC.isOpen())return;const I=document.getElementById("intro");if(I&&!I.hidden)return;
 if(modo==="portada"){if(e.key==="Enter"||e.key===" "){e.preventDefault();son("pergamino");contrato("estreno")}return}
 if(e.key==="Enter"&&e.target&&e.target.id==="esNombre"){e.preventDefault();firmar();return}
 if(e.key==="Escape"&&modo==="puerta"){e.preventDefault();pueblo();return}
 if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&!(e.target&&e.target.id==="esNombre")){const i=TRES.findIndex(t=>t[0]===sel),n=TRES[(i+(e.key==="ArrowRight"?1:TRES.length-1))%TRES.length][0];e.preventDefault();elige(n);const c=q('.esCarta[data-id="'+n+'"]');if(c)c.focus({preventScroll:true})}}
let listo=false;
function monta(){if(listo||!el())return;listo=true;el().addEventListener("click",clic);el().addEventListener("input",e=>{if(e.target.id==="esNombre")nombre=e.target.value});addEventListener("keydown",tecla)}
return{TRES,abierto:()=>!!modo,
 /* al abrir la página: la portada, si es un estreno */
 alAbrir(){monta();if(!el()||/[?&]sinintro(=|&|$)/.test(location.search)||/^#(exped|aldea)/.test(location.hash))return false;
  let C=null;try{C=CAMP.get()}catch(e){return false}if(!CAMP.estreno(C,typeof HS!=="undefined"?HS:[]))return false;portada();return true},
 /* la Puerta con la compañía vacía: el contrato, si no se ha visto, y a firmar */
 puerta(){monta();let ya=true;try{ya=CAMP.yaVista(CAMP.get(),"contrato")}catch(e){}if(ya)firma("puerta");else contrato("puerta")}};
})();
