/* MOTOR EN TIEMPO REAL · INTERFAZ sobre el canvas (fases 0-4, 2026-12-03). Encargo: docs/motor-tiempo-real.md.
   Rótulo, vida del héroe, control de pausa y una HOJA (el pergamino de la Tienda, img/tienda/hoja.png, NO incrustada) que sirve para tres cosas:
     · elegir héroe antes de empezar               RTU.elige(fichas)
     · pausa, con la casilla «Ataque automático»   RTU.pausa(on,motivo)
     · final de la partida: victoria o caída        RTU.fin(datos)
   Fase 4: lista de objetivos (RTU.objetivos) y avisos de objetivo cumplido (RTU.aviso).
   Estilo de papel y tinta: los controles son texto a tinta subrayado, y la casilla, un recuadro dibujado a pluma con su aspa. Nada de botones rectangulares.
   No toca el estado del juego: avisa con las funciones que recibe en monta().
   Fase 5: Poder (gotas de tinta bajo la vida) y barra de habilidades (RTU.habil): un medallón de papel por hueco, con su tecla, su nombre,
   su coste de Poder y la recarga, que lo cubre de tinta y se va retirando. Se usan con las teclas 1 a 4 o pulsándolos.
   Al pasar el ratón por un medallón sale una nota de papel con lo que hace.
   API: RTU.monta(el,{alPausar,alSeguir,alSalir,alElegir,alAuto}) · RTU.elige(fichas) · RTU.pausa(on,motivo) · RTU.fin(datos) · RTU.cierra()
        · RTU.vida(heroe) · RTU.auto(on) · RTU.rotulo(titulo,sub) · RTU.ayuda(on) · RTU.dev(on,extra) · RTU.foco(). */
const RTU=(()=>{
/* TÁCTIL (2026-12-05, Nacho: «un menú táctil como cualquier juego, con botones semitransparentes»). Con pantalla táctil (o al primer toque)
   .exUi lleva data-tactil y aparecen: la PALANCA (zona .rtTac, abajo a la izquierda: nace donde se apoya el dedo; analógica) y el BOTÓN DE ATAQUE
   (.rtAtq, abajo a la derecha: mientras se pulsa, ataca). Las habilidades (.rtHab) pasan a un arco alrededor del ataque, solo con su medallón,
   y el cinturón (.rtCin) a una fila corta abajo en el centro. Todo son manchas de tinta translúcidas (rt-ui.css), no botones.
   Avisa a expedicion.js con cb.alEje(x,y) y cb.alAtq(v), que lo pasan a RT.palanca y RT.ataca. */
const TAC0=matchMedia("(pointer:coarse)").matches||(navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches);
let TAC=false,sueltaTac=()=>{};
let E=null,cb={},tDev=0,tAv=0,modo="",hpV=-1,autoOn=false,objV="",habV="",podV="",habM=null;
const q=s=>E.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOTIVO={jugador:"El mundo aguarda, quieto como la tinta seca.",oculta:"La partida se detuvo sola al cambiar de ventana.",foco:"La partida se detuvo sola al cambiar de ventana."};
/* mancha de tinta con dos trazos claros: el control de pausa */
const ICO='<svg viewBox="0 0 64 64" aria-hidden="true"><path class="rtMan" d="M33 4c9-1 17 3 22 10 5 6 6 15 3 23-2 8-8 15-16 18-8 4-18 3-25-2C9 49 4 41 4 32c0-8 4-16 11-21 5-4 11-6 18-7z"/><path class="rtMan" d="M57 49c2 0 3 2 2 4s-4 2-4 0 0-4 2-4zM7 12c2-1 3 1 2 3s-3 1-3-1 0-2 1-2z"/><path class="rtRaya" d="M25 19c-1 8-1 17 0 26M39 19c1 9 1 18 0 26"/></svg>';
/* casilla dibujada a pluma, con su aspa */
const CAJA='<svg viewBox="0 0 26 26" aria-hidden="true"><path class="rtCaj" d="M4 5c6-1.4 12-1.2 18-.4 1 6 .9 11.5 0 17.4-6 .9-12 1-17.6 0C3.3 16 3.2 10.5 4 5z"/><path class="rtAsp" d="M6.5 7c4 3.5 8 7.5 12.5 12.5M19.5 6.5c-4.5 4-8.5 8.5-13 13"/></svg>';
/* fase 5: medallón de una habilidad, gota de Poder e iconos a pluma */
const BLOT="M33 4c9-1 17 3 22 10 5 6 6 15 3 23-2 8-8 15-16 18-8 4-18 3-25-2C9 49 4 41 4 32c0-8 4-16 11-21 5-4 11-6 18-7z";
const GOTA='<svg viewBox="0 0 12 16" aria-hidden="true"><path d="M6 1.2c3 4 4.6 6.6 4.6 9a4.6 4.6 0 0 1-9.2 0c0-2.4 1.600-5 4.600-9z"/></svg>';
const HICO={rayo:"M37 13 23 34h10l-6 17 16-23H33z",
 zarza:"M19 48c2-15 11-24 25-27M29 42c-7-2-9-9-4-14M38 31c7 0 9 7 4 11M26 28l-5-5M41 23l5-5M22 38l-6 1",
 aro:"M32 21a11 11 0 1 0 .1 0zM32 9v6M32 49v6M9 32h6M49 32h6M16 16l4 4M44 44l4 4M48 16l-4 4M20 44l-4 4",
 gota:"M32 13c9 11 13 17 13 23a13 13 0 0 1-26 0c0-6 4-12 13-23z",
 ojo:"M11 32c6-9 13-13 21-13s15 4 21 13c-6 9-13 13-21 13s-15-4-21-13zM32 25a7 7 0 1 0 .1 0z",
 filo:"M21 47 44 16l5 4-23 31zM17 41l10 9M15 52l6-6",
 garra:"M21 15c3 12 1 23-5 33M32 13c3 13 2 25-2 37M44 15c1 12 0 23-5 33"};
const BARRA="M3 5c42-2.2 88-2 127-1.4S218 3.200 257 5c1.2 3.4 1.2 7 0 10.5-40 1.8-88 1.2-127 1S43 17 3 15.500C1.9 12 1.9 8.5 3 5z";
function monta(el,o){E=el;cb=o||{};modo="";hpV=-1;
 E.innerHTML=`<div class="rtCab" aria-hidden="true"><b>Expedición</b><i></i></div>
<div class="rtVida" hidden><span class="rtVN"></span><svg viewBox="0 0 260 21" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="rtVc"><path d="${BARRA}"/></clipPath></defs><path class="rtVF" d="${BARRA}"/><rect class="rtVR" x="0" y="0" width="260" height="21" clip-path="url(#rtVc)"/><rect class="rtVE" x="0" y="3.5" width="0" height="6" clip-path="url(#rtVc)"/><path class="rtVM" d="${BARRA}"/></svg><span class="rtVT" role="status"></span><span class="rtPod" hidden></span></div>
<p class="rtAyuda fuera"><span class="rtAyK">Muévete con <b>W A S D</b> o las <b>flechas</b> · <b>Espacio</b> para atacar · <b>1</b> a <b>4</b>, habilidades · <b>Q E R F</b>, cinturón · <b>G</b>, bomba · <b>Esc</b> para pausar</span><span class="rtAyD">Arrastra el dedo por la <b>izquierda</b> para moverte · mantén la <b>mancha grande</b> para atacar · toca las pequeñas para tus habilidades · abajo, tu <b>bomba</b> y tu <b>cinturón</b></span></p>
<div class="rtTac" hidden aria-hidden="true"><div class="rtPal"><svg viewBox="0 0 64 64"><path d="${BLOT}"/></svg><i><svg viewBox="0 0 64 64"><path d="${BLOT}"/></svg></i></div></div>
<button class="rtAtq" type="button" aria-label="Atacar" hidden><svg viewBox="0 0 64 64" aria-hidden="true"><path class="rtAtM" d="${BLOT}"/><path class="rtAtI" d="${HICO.filo}"/></svg></button>
<div class="rtHab" hidden></div>
<div class="rtCin" hidden></div>
<div class="rtJefe" hidden><b></b><svg viewBox="0 0 260 21" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="rtJc"><path d="${BARRA}"/></clipPath></defs><path class="rtVF" d="${BARRA}"/><rect class="rtJR" x="0" y="0" width="260" height="21" clip-path="url(#rtJc)"/><path class="rtVM" d="${BARRA}"/></svg><i role="status"></i></div>
<div class="rtEst" role="status"></div>
<button class="rtPausa" type="button" data-rt="pausa" aria-label="Pausar la partida" hidden>${ICO}</button>
<div class="rtObj" hidden></div>
<div class="rtOla" hidden aria-live="off"><span class="rtOlaT">Oleada</span><b class="rtOlaN">I</b><em class="rtOlaF" hidden></em><i class="rtOlaB" aria-hidden="true"><u></u></i><small class="rtOlaQ"></small></div>
<div class="rtVig" hidden><b class="rtVigN">0</b><span class="rtVigA">abatidos</span><i class="rtVigT">0:00</i><small class="rtVigM"></small><small class="rtVigP"></small></div>
<p class="rtAviso" role="status"></p>
<div class="rtDev" hidden aria-hidden="true"></div>
<div class="rtVelo" hidden role="dialog" aria-modal="true" aria-labelledby="rtPT"><div class="rtHoja"><img src="img/tienda/hoja.png" alt=""><div class="rtHojaIn"></div></div></div>`;
 E.addEventListener("click",e=>{const b=e.target.closest("[data-rt]");if(!b)return;const k=b.dataset.rt;
  if(k==="pausa")cb.alPausar&&cb.alPausar();else if(k==="sigue")cb.alSeguir&&cb.alSeguir();else if(k==="sal")cb.alSalir&&cb.alSalir();
  else if(k==="heroe")cb.alElegir&&cb.alElegir(+b.dataset.i);
  else if(k==="guardadon"){if(cb.alGuardaDon&&cb.alGuardaDon(b.dataset.id))E.querySelectorAll('[data-rt="guardadon"]').forEach(x=>{const on=x===b;x.setAttribute("aria-pressed",on);x.style.outline=on?"2px solid #8a1c12":""})}   /* árbol: Lo que no se olvida */
  else if(k==="don")cb.alDon&&cb.alDon(b.dataset.id);
  else if(k==="tab")cb.alTaberna&&cb.alTaberna();
  else if(k==="hab"){cb.alHabil&&cb.alHabil(+b.dataset.i);b.blur()}
  else if(k==="auto"){auto(!autoOn);cb.alAuto&&cb.alAuto(autoOn)}
  else if(k==="opciones")opciones();else if(k==="volver"){modo="";pausa(true,ultMot)}
  else if(k==="opc"){const c=b.dataset.c,v=b.dataset.v;cb.alOpcion&&cb.alOpcion(c,v==null?!AJ[c]:+v);opciones()}
  else if(k==="son"){sonOn=!sonOn;b.setAttribute("aria-checked",sonOn);cb.alSonido&&cb.alSonido(sonOn,volV)}})
 montaTac();
 /* fase 9b: el volumen se oye mientras se arrastra */
 E.addEventListener("input",e=>{if(!e.target.matches(".rtVol"))return;volV=+e.target.value;cb.alSonido&&cb.alSonido(sonOn,volV)})}
/* TÁCTIL: palanca que nace donde se apoya el dedo y botón de ataque. Con punteros (valen dedo, lápiz y ratón), cada uno con su dedo */
function montaTac(){const Z=q(".rtTac"),P=q(".rtPal"),N=P.querySelector("i"),A=q(".rtAtq");let pid=null,ox=0,oy=0,aid=null;
 const radio=()=>P.offsetWidth*.42||40;
 const mueve=e=>{if(e.pointerId!==pid)return;let dx=e.clientX-ox,dy=e.clientY-oy;const r=radio(),l=Math.hypot(dx,dy)||1;if(l>r){dx*=r/l;dy*=r/l}
  N.style.transform="translate("+dx.toFixed(1)+"px,"+dy.toFixed(1)+"px)";const m=Math.min(1,l/r);
  /* zona muerta del 18 %; a partir del 75 % del recorrido ya va a toda velocidad */
  if(m<.18)cb.alEje&&cb.alEje(0,0);else{const k=Math.min(1,m/.75)/l;cb.alEje&&cb.alEje((e.clientX-ox)*k,(e.clientY-oy)*k)}};
 const fuera=e=>{if(e&&e.pointerId!==pid)return;pid=null;P.classList.remove("on");P.style.left=P.style.top="";N.style.transform="";cb.alEje&&cb.alEje(0,0)};
 Z.addEventListener("pointerdown",e=>{if(pid!=null)return;pid=e.pointerId;try{Z.setPointerCapture(pid)}catch(x){}const r=Z.getBoundingClientRect();ox=e.clientX;oy=e.clientY;
  P.style.left=(ox-r.left)+"px";P.style.top=(oy-r.top)+"px";P.classList.add("on");e.preventDefault()});
 Z.addEventListener("pointermove",mueve);Z.addEventListener("pointerup",fuera);Z.addEventListener("pointercancel",fuera);Z.addEventListener("lostpointercapture",fuera);
 const pega=v=>{A.classList.toggle("on",v);cb.alAtq&&cb.alAtq(v)};
 A.addEventListener("pointerdown",e=>{if(aid!=null)return;aid=e.pointerId;try{A.setPointerCapture(aid)}catch(x){}pega(true);e.preventDefault()});
 const alza=e=>{if(e&&e.pointerId!==aid)return;aid=null;pega(false)};
 A.addEventListener("pointerup",alza);A.addEventListener("pointercancel",alza);A.addEventListener("lostpointercapture",alza);
 A.addEventListener("contextmenu",e=>e.preventDefault());Z.addEventListener("contextmenu",e=>e.preventDefault());
 sueltaTac=()=>{fuera();alza()};
 /* la lista de objetivos se pliega y se despliega al tocarla (en una pantalla pequeña tapa mucho) */
 q(".rtObj").addEventListener("click",e=>e.currentTarget.classList.toggle("pleg"));
 tactil(TAC0);if(!TAC0)addEventListener("touchstart",()=>tactil(true),{once:true,passive:true})}
/* pone o quita el modo táctil; los controles solo se ven con la partida en marcha (con la vida a la vista) */
function tactil(on){TAC=!!on;if(!E)return;if(TAC)E.dataset.tactil="1";else delete E.dataset.tactil;verTac()}
function verTac(){if(!E)return;const v=!TAC||!!modo||q(".rtVida").hidden;q(".rtTac").hidden=v;q(".rtAtq").hidden=v;if(v)sueltaTac()}
/* enseña la hoja con un contenido; «tipo» cambia el velo (la elección no deja ver el campo) */
function hoja(tipo,html,foco){modo=tipo;const v=q(".rtVelo");q(".rtHojaIn").innerHTML=html;v.dataset.modo=tipo;v.hidden=false;q(".rtPausa").hidden=true;verTac();
 const f=foco&&q(foco);if(f)f.focus({preventScroll:true})}
function cierra(){if(!E)return;modo="";q(".rtVelo").hidden=true;verTac()}
function casilla(){return`<button class="rtCas" type="button" role="checkbox" aria-checked="${autoOn}" data-rt="auto">${CAJA}<span>Ataque automático</span></button>`}
function auto(on){autoOn=!!on;const c=E&&q('[data-rt="auto"]');if(c)c.setAttribute("aria-checked",autoOn)}
/* fase 9b: sonido sí o no, y su volumen (0 a 100) */
let sonOn=true,volV=70;
function sonido(on,v){sonOn=!!on;volV=v==null?volV:v}
function casillaSon(){return`<div class="rtSon"><button class="rtCas" type="button" role="checkbox" aria-checked="${sonOn}" data-rt="son">${CAJA}<span>Sonido</span></button><input class="rtVol" type="range" min="0" max="100" step="5" value="${volV}" aria-label="Volumen"></div>`}
function pausa(on,motivo){if(!E)return;if(on)sueltaTac();if(on&&motivo)ultMot=motivo;
 if(!on){if(modo==="pausa"||modo==="opciones"){cierra();q(".rtPausa").hidden=false;foco()}return}
 if(modo)return;   /* no se pisa la elección de héroe ni la hoja final */
 hoja("pausa",`<h2 id="rtPT">En pausa</h2><p class="rtPM">${esc(MOTIVO[motivo]||MOTIVO.jugador)}</p>
<button class="rtLink" type="button" data-rt="sigue">Seguir</button>
<button class="rtLink" type="button" data-rt="sal">${esc(TX.sal)}</button>
<button class="rtLink" type="button" data-rt="opciones">Opciones</button>
${casilla()}${casillaSon()}<small>Sin marcar, se ataca con ${TAC?"la mancha grande de la derecha":"la barra espaciadora"}.<br>${esc(TX.nota)}</small>`,'[data-rt="sigue"]')}
/* 9d · ACCESIBILIDAD (2026-12-05): hoja «Opciones», que se abre desde la pausa. AJ = opciones actuales (las guarda expedicion.js en psn-rt-v1).
   ajustes(o) las aplica a la interfaz: --k (tamaño del texto del HUD) y atributos data-contraste, data-dalt y data-quieto en .exUi. */
let AJ={texto:1,contraste:false,dalt:false,quieto:false,vel:1},ultMot="jugador";
function ajustes(o){AJ=Object.assign({},AJ,o||{});if(!E)return;E.style.setProperty("--k",AJ.texto||1);
 for(const k of["contraste","dalt","quieto"])if(AJ[k])E.dataset[k]="1";else delete E.dataset[k]}
function opciones(){if(!E)return;
 const tri=(c,L)=>`<div class="rtTri">${L.map(([v,t])=>`<button class="rtEl" type="button" data-rt="opc" data-c="${c}" data-v="${v}" aria-pressed="${+AJ[c]===v}">${t}</button>`).join("")}</div>`,
  cas=(c,t)=>`<button class="rtCas" type="button" role="checkbox" aria-checked="${!!AJ[c]}" data-rt="opc" data-c="${c}">${CAJA}<span>${t}</span></button>`;
 hoja("opciones",`<h2 id="rtPT">Opciones</h2><div class="rtOpc">
<h3>Tamaño del texto</h3>${tri("texto",[[1,"Normal"],[1.15,"Grande"],[1.3,"Muy grande"]])}
<h3>Velocidad del juego</h3>${tri("vel",[[1,"100 %"],[.85,"85 %"],[.7,"70 %"]])}
${cas("contraste","Contraste alto")}${cas("dalt","Ayuda para el daltonismo")}${cas("quieto","Reducir movimiento")}</div>
<button class="rtLink" type="button" data-rt="volver">Volver</button>`,'[data-rt="volver"]')}
/* antes de empezar: quién va. fichas = lo que devuelve RTC.ficha() */
function elige(F){if(!E)return;q(".rtVida").hidden=true;verTac();objetivos(null);habil(null);
 hoja("elige",`<h2 id="rtPT">¿Quién parte?</h2><p class="rtPM">Elige al héroe de esta salida.</p>
<div class="rtLista">${F.map((f,i)=>`<button class="rtHer" type="button" data-rt="heroe" data-i="${i}"><b>${esc(f.nombre)}</b><i>${esc([f.clase,f.raza,"nivel "+f.nivel].filter(Boolean).join(" · "))}</i><small>${esc(f.armas.map(w=>w.n).join(" y "))} · Vida ${Math.round(f.vida*RTR.COMBATE.herida*(f.kNv||1))} · Ataque ${RTR.fmt(f.ataque)} · Defensa ${RTR.fmt(f.defensa)}</small>${f.habil&&f.habil.length?`<small>${esc(f.habil.join(" · "))}</small>`:""}</button>`).join("")}</div>`,".rtHer")}
/* DONES (2026-12-10, maqueta C de Nacho, «láminas a la acuarela»; docs/maquetas/dones-hoja.html): tres cartas en fila sobre el velo, sin
   pergamino. Cada carta: lavado de acuarela del color de su tipo con el icono en un disco de papel, nombre, tipo, descripción, efecto y
   «Elegir». Debajo, solo «No coger ninguno» (Nacho: sin «Otras opciones» ni «Descartar»). o = RTO.oferta(est) = {prueba, L:[{id,n,desc,txt,raro,mecha,tienes}]}.
   No se cierra con Escape: hay que elegir (expedicion.js no deja reanudar mientras esté abierta). */
const DICO={vida:"M32 51S14 41 14 27a9 9 0 0 1 18-5 9 9 0 0 1 18 5c0 14-18 24-18 24z",
 esq:"M12 22c8-6 14 6 20 0s12-6 20 0M12 32c8-6 14 6 20 0s12-6 20 0M12 42c8-6 14 6 20 0s12-6 20 0",
 atq:"M37 13 23 34h10l-6 17 16-23H33z",ac:"M32 14a18 18 0 1 0 .1 0zM32 24a8 8 0 1 0 .1 0zM32 31v2",
 vel:"M46 12C28 14 18 28 18 50M22 36c7 0 13-2 17-7M27 25c5 0 9-1 12-5",dan:"M21 47 44 16l5 4-23 31zM17 41l10 9M15 52l6-6",
 piel:"M32 12l16 6v12c0 11-7 18-16 22-9-4-16-11-16-22V18zM32 20v24",regen:"M32 13c9 11 13 17 13 23a13 13 0 0 1-26 0c0-6 4-12 13-23z",
 rec:"M22 12h20M22 52h20M24 12c0 12 16 14 16 20s-16 8-16 20M40 12c0 12-16 14-16 20s16 8 16 20",pozo:"M40 14a18 18 0 1 0 10 26 14 14 0 0 1-10-26z",
 saqueo:"M22 26a8 8 0 1 0 .1 0zM29 33h20M43 33v7M49 33v5",hambre:"M21 15c3 12 1 23-5 33M32 13c3 13 2 25-2 37M44 15c1 12 0 23-5 33",
 eco:"M24 32a8 8 0 1 0 16 0 8 8 0 1 0-16 0M16 20c-8 7-8 17 0 24M48 20c8 7 8 17 0 24",
 mBrea:"M32 52c-9 0-14-6-14-13 0-8 7-12 8-21 6 4 9 9 8 15 3-2 4-5 4-8 5 5 8 9 8 14 0 7-5 13-14 13zM32 52c-4 0-6-3-6-6 0-4 4-6 5-10 3 3 5 6 5 9 0 4-2 7-4 7z",
 mZumbido:"M18 42h28M22 42c0-13 3-22 10-22s10 9 10 22M29 48h6M32 14v6",mBilis:"M27 12h10M29 12v10c-7 3-11 9-11 16a14 14 0 0 0 28 0c0-7-4-13-11-16V12M21 38h22",
 mTrueno:"M37 13 23 34h10l-6 17 16-23H33zM12 24l6 4M52 24l-6 4"};
const DTIPO=d=>d.mecha?["Mecha · bomba","#8a1c12"]:d.raro?["Don raro","#4b3a6e"]:["Don","#a0782a"];
function dones(o){if(!E||!o)return;
 hoja("don",`<h2 id="rtPT">Elige un don</h2><p class="rtPM">${esc(TX.don)}${o.prueba?" (Dones de prueba.)":""}</p>
<div class="rtDones">${o.L.map(d=>{const[t,c]=DTIPO(d);return`<button class="rtDon" type="button" data-rt="don" data-id="${esc(d.id)}" style="--c:${c}"><span class="rtDonL" aria-hidden="true"><span class="rtDonD"><svg viewBox="0 0 64 64"><path d="${DICO[d.id]||HICO.aro}"/></svg></span></span><b>${esc(d.n)}</b><span class="rtDonT">${t}${d.tienes?" · tienes ×"+d.tienes:""}</span><i>${esc(d.desc)}</i><small>${esc(d.txt)}</small><span class="rtDonE">Elegir</span></button>`}).join("")}</div>
<button class="rtLink rtMen rtDonNo" type="button" data-rt="don" data-id="ninguno">No coger ninguno</button>`,".rtDon")}
function finDon(){if(!E||modo!=="don")return;cierra();q(".rtPausa").hidden=false;foco()}
/* lista de la hoja final: qué se cumplió de cada misión */
const marcas=L=>L.map(o=>`<li class="${o.hecho?"hecho":"no"}">${esc(o.texto)}</li>`).join("");
/* final de la partida. d = {motivo:"victoria"|"caido", heroe, lugar, t, bajas, resumen:{principal,secundaria,encargos,cofres}, premio}
   FASE 8 · premio = lo que se ha cobrado (lo calcula expedicion.js): {xp,oro,mat,enc:[{titulo,gr,paga}],sube} o null si no hay recompensa. */
function fin(d){if(!E)return;const s=Math.floor(d.t),mm=Math.floor(s/60),ss=("0"+s%60).slice(-2),gana=d.motivo==="victoria",r=d.resumen,p=d.premio;
 const enc=r&&r.encargos&&r.encargos.length?`<h3>Encargos</h3><ul>${r.encargos.map(o=>{const c=p&&p.enc.find(x=>x.id===o.id);return`<li class="${o.hecho?"hecho":"no"}">${esc(o.texto)}${c?` <b>${esc(c.paga)}</b>`:""}</li>`}).join("")}</ul>`:"";
 hoja("fin",`<h2 id="rtPT">${gana?"Misión cumplida":"Tu héroe ha caído"}</h2>
<p class="rtPM">${esc(d.heroe)} ${gana?"vuelve de":"ha caído en"} ${esc(d.lugar||"la expedición")}.${gana?"":" La partida ha terminado."}</p>
${r?`<div class="rtFin"><h3>Misión principal</h3><ul>${marcas(r.principal)}</ul>${r.secundaria.length?`<h3>Secundaria</h3><ul>${marcas(r.secundaria)}</ul>`:""}${enc}</div>`:""}
<p class="rtRes"><b>${mm}:${ss}</b> · <b>${d.bajas}</b> ${d.bajas===1?"Borrado deshecho":"Borrados deshechos"}${r&&r.cofres&&r.cofres.total?` · <b>${r.cofres.n}</b> ${r.cofres.n===1?"cofre abierto":"cofres abiertos"}`:""}</p>
${p?`<div class="rtPremio"><h3>Recompensa</h3><p><b>+${p.xp}</b> de experiencia · <b>+${p.oro}</b> de oro</p>${p.mat?`<p>${esc(p.mat)}</p>`:""}${p.nota?`<p><i>${esc(p.nota)}</i></p>`:""}</div>`:`<small>${gana?"":"Sin recompensa: lo recogido en los cofres se pierde y los encargos siguen pendientes."}</small>`}
${d.dones&&d.dones.length?`<div class="rtFin rtGuarda"><h3>Lo que no se olvida</h3><p class="rtPM">Elige un don para empezar con él tu próxima salida.</p><div class="rtLista">${d.dones.map(x=>`<button class="rtHer" type="button" data-rt="guardadon" data-id="${esc(x.id)}" aria-pressed="false"><b>${esc(x.n)}</b><small>${esc(x.txt)}</small></button>`).join("")}</div></div>`:""}
${!gana&&d.golpes&&d.golpes.length?`<div class="rtFin"><h3>Últimos golpes recibidos</h3><ul>${d.golpes.slice().reverse().map(g=>`<li class="no">−${RTR.fmt(g.dn)} · ${esc(g.quien)} · ${g.dist<=8?"pegado":"a "+(g.dist/16).toFixed(1).replace(".",",")+"″"} · ${(d.t-g.t).toFixed(1).replace(".",",")} s antes</li>`).join("")}</ul></div>`:""}
${p&&p.sube?`<button class="rtLink" type="button" data-rt="tab">A la Taberna: ¡sube de nivel!</button>`:`<button class="rtLink" type="button" data-rt="sal">Volver a Varek's Hold</button>`}`,'.rtLink')}
/* lista de objetivos, a tinta, bajo el control de pausa. m = lo que devuelve RTO.modelo() */
function objetivos(m){if(!E)return;const o=q(".rtObj");if(!m){o.hidden=true;o.innerHTML="";objV="";return}
 const f=L=>L.map(x=>`<li class="${x.estado}">${esc(x.texto)}${x.cuenta?` <b>${esc(x.cuenta)}</b>`:""}</li>`).join(""),
  h=`<h3>Misión principal</h3><ul>${f(m.principal)}</ul>${m.secundaria.length?`<h3>Secundaria</h3><ul>${f(m.secundaria)}</ul>`:""}`
   +(m.encargos&&m.encargos.length?`<h3>Encargos</h3><ul>${m.encargos.map(x=>`<li class="${x.estado}${x.gr?" g-"+esc(x.gr):""}">${esc(x.texto)}${x.cuenta?` <b>${esc(x.cuenta)}</b>`:""}</li>`).join("")}</ul>`:"")
   +(m.dones&&m.dones.length?`<h3>Dones</h3><ul>${m.dones.map(n=>`<li class="activo">${esc(n)}</li>`).join("")}</ul>`:"")
   +(m.cofres?`<h3>Cofres</h3><ul><li class="activo">Abiertos <b>${m.cofres.n}</b></li></ul>`:"");
 if(h!==objV){objV=h;o.innerHTML=h}o.hidden=false}
/* aviso que cruza la pantalla unos segundos («Cumplido: …») */
function aviso(txt){if(!E)return;const a=q(".rtAviso");clearTimeout(tAv);a.textContent=txt;a.classList.remove("on");void a.offsetWidth;a.classList.add("on");tAv=setTimeout(()=>a.classList.remove("on"),3600)}
/* barra de vida a tinta */
function vida(h){if(!E||!h)return;const k=RTR.fmt(Math.max(0,h.hp))+"/"+RTR.fmt(h.hpMax)+"/"+Math.round(260*Math.max(0,h.hp)/h.hpMax)+"/"+Math.round(h.aEsc||0);if(k===hpV)return;hpV=k;   /* solo si cambia lo que se ve (Sangre lenta cura en fracciones) */
 const v=q(".rtVida");v.hidden=false;verTac();
 q(".rtVN").textContent=h.nombre;q(".rtVR").setAttribute("width",(260*Math.max(0,h.hp)/h.hpMax).toFixed(1));
 q(".rtVE").setAttribute("width",(260*Math.min(1,(h.aEsc||0)/h.hpMax)).toFixed(1));   /* árbol: el escudo (Hierro viejo, Luz sobrante), una franja azul sobre la vida */
 q(".rtVT").textContent="Vida "+RTR.fmt(Math.max(0,h.hp))+" / "+RTR.fmt(h.hpMax)+(h.aEsc>=1?" · escudo "+Math.round(h.aEsc):"");v.classList.toggle("poca",h.hp<=h.hpMax*.34)}
/* fase 5: barra de habilidades y Poder. m = lo que devuelve RTH.modelo(); null la esconde */
function habil(m){if(!E)return;const B=q(".rtHab"),P=q(".rtPod");habM=m;
 if(!m||!m.L.length){B.hidden=P.hidden=true;habV=podV="";return}
 const cl=m.L.map(x=>x.n+"@"+x.rec).join("|")+"#"+m.pwMax+(m.rabia?"r":"")+(m.ki?"k":""),PN=m.rabia?"Rabia":m.ki?"Ki":"Poder";   /* y el saurio, Ki */   /* la recarga cambia con Memoria viva · el orco llama Rabia a su Poder (2026-12-09) */
 if(cl!==habV){habV=cl;podV="";
  B.innerHTML=m.L.map((x,i)=>`<button class="rtHb" type="button" data-rt="hab" data-i="${i}" style="--tono:${esc(x.tono||"#1d150e")}" aria-label="${esc(x.n+", tecla "+(i+1)+". "+x.txt)}">
<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="rtHc${i}"><path d="${BLOT}"/></clipPath></defs><path class="rtHbF" d="${BLOT}"/><path class="rtHbI" d="${HICO[x.ico]||HICO.aro}"/><rect class="rtHbR" x="0" y="0" width="64" height="0" clip-path="url(#rtHc${i})"/><path class="rtHbM" d="${BLOT}"/></svg>
<kbd>${i+1}</kbd><em></em><b>${esc(x.n)}</b>${x.coste?`<i>${GOTA.repeat(x.coste)}</i>`:""}<span class="rtHbT"><b>${esc(x.n)}</b><u>${"Habilidad · "+(x.coste?x.coste+" de "+PN+" · ":"")+"recarga de "+RTR.fmt(x.rec)+" s"}</u>${esc(x.txt)}</span></button>`).join("");
  P.innerHTML=m.pwMax?"<span>"+PN+"</span>"+GOTA.repeat(m.pwMax):"";P.classList.toggle("rabia",!!m.rabia);P.classList.toggle("ki",!!m.ki)}
 B.hidden=false;P.hidden=!m.pwMax;
 m.L.forEach((x,i)=>{const b=B.children[i],al=(x.rec>0?Math.min(1,x.cd/x.rec)*64:0).toFixed(1),sg=x.cd>=900?"—":x.cd>=1?String(Math.ceil(x.cd)):"",   /* «una vez por salida» ya gastada: una raya, no 9999 */st=x.estado+(x.activa>0?" act":"");
  if(b.dataset.e!==st){b.dataset.e=st;b.classList.toggle("act",x.activa>0)}
  if(b.dataset.a!==al){b.dataset.a=al;b.querySelector(".rtHbR").setAttribute("height",al)}
  if(b.dataset.s!==sg){b.dataset.s=sg;b.querySelector("em").textContent=sg}});
 if(m.pwMax){const n=Math.floor(m.pw+1e-6),fr=Math.round((m.pw-n)*8)/8,pv=n+"/"+fr;
  if(pv!==podV){podV=pv;const G=P.querySelectorAll("svg");for(let i=0;i<G.length;i++)G[i].style.setProperty("--l",i<n?1:i===n?fr*.6:0);
   P.title=(m.rabia?"Rabia ":m.ki?"Ki ":"Poder ")+n+" de "+m.pwMax}}}
/* fase 6c: cinturón de consumibles (Q, E, R, F) y estados del héroe. m = RTS.modelo() */
let cinV="",estV="";
function cinto(m){if(!E)return;const B=q(".rtCin"),S=q(".rtEst");
 if(!m){B.hidden=true;S.innerHTML="";cinV=estV="";return}
 const cl=String(m.ver);if(cl!==cinV){cinV=cl;B.hidden=!m.L.some(Boolean);
  const x=m.bomba,bom=x?`<button class="rtCb rtBomba${x.cargas?"":" nada"}" type="button" data-rt="hab" data-i="20" style="--tono:${esc(x.tono)}" aria-label="${esc(x.n+", tecla G, "+x.cargas+" de "+x.max+". "+x.txt)}"><kbd>G</kbd><b><span class="rtBn">${esc(x.n)}</span> <i>×${x.cargas}</i></b><span class="rtHbT"><b>${esc(x.n)}</b><u>Bomba · ${x.cargas} de ${x.max} cargas · cofres y élites dan más</u>${esc(x.txt)}</span></button>`:"";   /* la bomba de la expedición (2026-12-10) */
  B.hidden=!m.L.some(Boolean)&&!x;
  B.innerHTML=bom+m.L.map((x,i)=>x?`<button class="rtCb${x.nada?" nada":""}" type="button" data-rt="hab" data-i="${10+i}" style="--tono:${esc(x.tono)}" aria-label="${esc(x.n+", tecla "+x.tecla+". "+x.txt)}"><kbd>${x.tecla}</kbd><b>${esc(x.n)}</b><span class="rtHbT"><b>${esc(x.n)}</b><u>Consumible · un solo uso</u>${esc(x.txt)}</span></button>`:`<span class="rtCb vacio" aria-hidden="true"><kbd>${"QERF"[i]}</kbd></span>`).join("")}
 const ev=m.st.map(s=>s.n+Math.ceil(s.t)).join("|");if(ev!==estV){estV=ev;S.innerHTML=m.st.map(s=>`<span style="--tono:${esc(s.tono)}">${esc(s.n)} <i>${Math.ceil(s.t)} s</i></span>`).join("")}}
/* fase 7: barra de vida del jefe, arriba en el centro. m = RTJ.modelo() */
let jefV="";
function jefe(m){if(!E)return;const J=q(".rtJefe"),on=!!(m&&m.estado==="lucha");if(!on){if(jefV){jefV="";J.hidden=true}return}
 const v=Math.round(260*m.hp/m.hpMax)+"|"+m.fase;if(v===jefV)return;jefV=v;J.hidden=false;J.querySelector("b").textContent=m.nombre;
 J.querySelector(".rtJR").setAttribute("width",(260*m.hp/m.hpMax).toFixed(1));J.querySelector("i").textContent=["","Primera fase","Segunda fase","Tercera fase"][m.fase]}
/* textos que cambian con quien dirige la partida (la Brecha, 2026-12-11): el enlace de abandonar, su nota y la de la hoja de dones. null = los de la expedición */
const TX0={sal:"Abandonar la misión",nota:"Si abandonas, vuelves a Varek's Hold sin recompensa y pierdes lo recogido.",don:"Lo pierdes al terminar la expedición."};let TX=TX0;
function textos(o){TX=Object.assign({},TX0,o||{})}
/* LA BRECHA (2026-12-11): marcador de la oleada (arriba, en el centro) y de la vigilia (arriba a la derecha, donde van los objetivos, que allí no hay).
   m = RTBR.modelo(est) más «mejor» (la mejor oleada del héroe); null lo quita. Solo toca el DOM cuando cambia lo que se ve */
let olaV="";
/* nombres cortos de las provisiones de «una vez» (teclas Z y X; la vigilia del Muro, 2026-12-11) */
const RTBRN={vendas:"Vendas",brea:"Barril de brea",sal:"Sal de la Línea",cuerno:"Cuerno",estandarte:"Estandarte"};
function brecha(m){if(!E)return;const O=q(".rtOla"),V=q(".rtVig");if(!m){if(!O.hidden||E.dataset.brecha){O.hidden=V.hidden=true;delete E.dataset.brecha}olaV="";return}
 const resp=m.fase==="respiro",pct=resp||!m.total?0:Math.max(0,Math.min(1,m.quedan/m.total)),s=Math.floor(m.t),
  pie=m.campana?"suena la campana":resp?(m.L?"respiro · ":"empieza en ")+m.cuenta+" s":m.heraldo?"el Heraldo del Umbral":"quedan "+m.quedan,
  P=(m.act||[]).map(a=>a.tecla+" · "+(a.usada?"usada":RTBRN[a.id]||a.id)).concat(m.cuerno?["Custodios · "+m.cuerno+" s"]:[]).concat(m.vigia?["Vigía: "+m.vigia]:[]).join("\n"),
  k=[m.L,resp?1:0,pie,Math.round(pct*50),m.furia,m.bajas,s,m.marca,m.mejor,m.mayor?1:0,P].join("|");
 if(k===olaV)return;olaV=k;E.dataset.brecha="1";
 q(".rtOlaT").textContent=m.mayor?"Oleada mayor":"Oleada";q(".rtOlaN").textContent=RTBR.romano(Math.max(1,m.L));
 const f=q(".rtOlaF");f.hidden=!m.furia;if(m.furia)f.textContent="furia "+RTBR.romano(m.furia);
 q(".rtOlaB").style.visibility=resp||m.heraldo?"hidden":"";q(".rtOlaB u").style.width=(pct*100).toFixed(0)+"%";q(".rtOlaQ").textContent=pie;O.classList.toggle("furia",!!m.furia);
 q(".rtVigN").textContent=m.bajas;q(".rtVigA").textContent=m.bajas===1?"abatido":"abatidos";q(".rtVigT").textContent=Math.floor(s/60)+":"+("0"+s%60).slice(-2);
 q(".rtVigM").textContent="oleada limpia · "+RTBR.romano(m.marca)+(m.mejor?" · vuestra mejor · "+RTBR.romano(m.mejor):"");q(".rtVigP").textContent=P;q(".rtVigP").hidden=!P;
 O.hidden=V.hidden=false}
function rotulo(b,i){if(!E)return;q(".rtCab b").textContent=b||"Expedición";q(".rtCab i").textContent=i||""}
/* nota de cómo moverse: se va sola en cuanto el jugador echa a andar */
function ayuda(on){if(E)q(".rtAyuda").classList.toggle("fuera",!on)}
/* al empezar o seguir: se enseña el control de pausa, pero el foco se queda en el campo (la barra espaciadora es de atacar) */
function foco(){if(!E)return;if(!modo)q(".rtPausa").hidden=false;if(document.activeElement&&E.contains(document.activeElement))document.activeElement.blur()}
/* contador de ritmo, solo para pruebas */
function dev(on,extra){if(!E)return;clearInterval(tDev);const d=q(".rtDev");d.hidden=!on;if(!on)return;
 const p=()=>{const r=RT.ritmo();d.textContent=RT.enPausa()?"en pausa · 0 pasos/s":r.pasos+" pasos/s · "+r.img+" img/s"+(extra?" · "+extra(r):"")};p();tDev=setInterval(p,500)}
return{hoja,textos,brecha,BLOT,HICO,tactil,esTactil:()=>TAC,ajustes,monta,elige,pausa,fin,cierra,dones,finDon,vida,objetivos,aviso,auto,sonido,habil,cinto,jefe,rotulo,ayuda,dev,foco,reinicia(){hpV=-1;objV="";habV=podV="";cinV=estV="";jefV="x";jefe(null)}};
})();
