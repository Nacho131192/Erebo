/* MOTOR EN TIEMPO REAL · INTERFAZ sobre el canvas (fases 0-4, 2026-12-03). Encargo: docs/motor-tiempo-real.md.
   Rótulo, vida del héroe, control de pausa y una HOJA (el pergamino de la Tienda, img/tienda/hoja.png, NO incrustada) que sirve para tres cosas:
     · elegir héroe antes de empezar               RTU.elige(fichas)
     · pausa, con la casilla «Ataque automático»   RTU.pausa(on,motivo)
     · final de la partida: victoria o caída        RTU.fin(datos)
   Fase 4: lista de objetivos (RTU.objetivos) y avisos de objetivo cumplido (RTU.aviso).
   Estilo de papel y tinta: los controles son texto a tinta subrayado, y la casilla, un recuadro dibujado a pluma con su aspa. Nada de botones rectangulares.
   No toca el estado del juego: avisa con las funciones que recibe en monta().
   Más adelante: Poder, recargas y objetivos.
   API: RTU.monta(el,{alPausar,alSeguir,alSalir,alElegir,alAuto}) · RTU.elige(fichas) · RTU.pausa(on,motivo) · RTU.fin(datos) · RTU.cierra()
        · RTU.vida(heroe) · RTU.auto(on) · RTU.rotulo(titulo,sub) · RTU.ayuda(on) · RTU.dev(on,extra) · RTU.foco(). */
const RTU=(()=>{
let E=null,cb={},tDev=0,tAv=0,modo="",hpV=-1,autoOn=false,objV="";
const q=s=>E.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOTIVO={jugador:"El mundo aguarda, quieto como la tinta seca.",oculta:"La partida se detuvo sola al cambiar de ventana.",foco:"La partida se detuvo sola al cambiar de ventana."};
/* mancha de tinta con dos trazos claros: el control de pausa */
const ICO='<svg viewBox="0 0 64 64" aria-hidden="true"><path class="rtMan" d="M33 4c9-1 17 3 22 10 5 6 6 15 3 23-2 8-8 15-16 18-8 4-18 3-25-2C9 49 4 41 4 32c0-8 4-16 11-21 5-4 11-6 18-7z"/><path class="rtMan" d="M57 49c2 0 3 2 2 4s-4 2-4 0 0-4 2-4zM7 12c2-1 3 1 2 3s-3 1-3-1 0-2 1-2z"/><path class="rtRaya" d="M25 19c-1 8-1 17 0 26M39 19c1 9 1 18 0 26"/></svg>';
/* casilla dibujada a pluma, con su aspa */
const CAJA='<svg viewBox="0 0 26 26" aria-hidden="true"><path class="rtCaj" d="M4 5c6-1.4 12-1.2 18-.4 1 6 .9 11.5 0 17.4-6 .9-12 1-17.6 0C3.3 16 3.2 10.5 4 5z"/><path class="rtAsp" d="M6.5 7c4 3.5 8 7.5 12.5 12.5M19.5 6.5c-4.5 4-8.5 8.5-13 13"/></svg>';
const BARRA="M3 5c42-2.2 88-2 127-1.4S218 3.200 257 5c1.2 3.4 1.2 7 0 10.5-40 1.8-88 1.2-127 1S43 17 3 15.500C1.9 12 1.9 8.5 3 5z";
function monta(el,o){E=el;cb=o||{};modo="";hpV=-1;
 E.innerHTML=`<div class="rtCab" aria-hidden="true"><b>Expedición</b><i></i></div>
<div class="rtVida" hidden><span class="rtVN"></span><svg viewBox="0 0 260 21" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="rtVc"><path d="${BARRA}"/></clipPath></defs><path class="rtVF" d="${BARRA}"/><rect class="rtVR" x="0" y="0" width="260" height="21" clip-path="url(#rtVc)"/><path class="rtVM" d="${BARRA}"/></svg><span class="rtVT" role="status"></span></div>
<p class="rtAyuda fuera">Muévete con <b>W A S D</b> o las <b>flechas</b> · <b>Espacio</b> para atacar · <b>Esc</b> para pausar</p>
<button class="rtPausa" type="button" data-rt="pausa" aria-label="Pausar la partida" hidden>${ICO}</button>
<div class="rtObj" hidden></div>
<p class="rtAviso" role="status"></p>
<div class="rtDev" hidden aria-hidden="true"></div>
<div class="rtVelo" hidden role="dialog" aria-modal="true" aria-labelledby="rtPT"><div class="rtHoja"><img src="img/tienda/hoja.png" alt=""><div class="rtHojaIn"></div></div></div>`;
 E.addEventListener("click",e=>{const b=e.target.closest("[data-rt]");if(!b)return;const k=b.dataset.rt;
  if(k==="pausa")cb.alPausar&&cb.alPausar();else if(k==="sigue")cb.alSeguir&&cb.alSeguir();else if(k==="sal")cb.alSalir&&cb.alSalir();
  else if(k==="heroe")cb.alElegir&&cb.alElegir(+b.dataset.i);
  else if(k==="auto"){auto(!autoOn);cb.alAuto&&cb.alAuto(autoOn)}})}
/* enseña la hoja con un contenido; «tipo» cambia el velo (la elección no deja ver el campo) */
function hoja(tipo,html,foco){modo=tipo;const v=q(".rtVelo");q(".rtHojaIn").innerHTML=html;v.dataset.modo=tipo;v.hidden=false;q(".rtPausa").hidden=true;
 const f=foco&&q(foco);if(f)f.focus({preventScroll:true})}
function cierra(){if(!E)return;modo="";q(".rtVelo").hidden=true}
function casilla(){return`<button class="rtCas" type="button" role="checkbox" aria-checked="${autoOn}" data-rt="auto">${CAJA}<span>Ataque automático</span></button>`}
function auto(on){autoOn=!!on;const c=E&&q(".rtCas");if(c)c.setAttribute("aria-checked",autoOn)}
function pausa(on,motivo){if(!E)return;
 if(!on){if(modo==="pausa"){cierra();q(".rtPausa").hidden=false;foco()}return}
 if(modo)return;   /* no se pisa la elección de héroe ni la hoja final */
 hoja("pausa",`<h2 id="rtPT">En pausa</h2><p class="rtPM">${esc(MOTIVO[motivo]||MOTIVO.jugador)}</p>
<button class="rtLink" type="button" data-rt="sigue">Seguir</button>
<button class="rtLink" type="button" data-rt="sal">Abandonar la expedición</button>
${casilla()}<small>Sin marcar, se ataca con la barra espaciadora.<br>Si abandonas, vuelves a Varek's Hold sin recompensa.</small>`,'[data-rt="sigue"]')}
/* antes de empezar: quién va. fichas = lo que devuelve RTC.ficha() */
function elige(F){if(!E)return;q(".rtVida").hidden=true;objetivos(null);
 hoja("elige",`<h2 id="rtPT">¿Quién parte?</h2><p class="rtPM">Elige al héroe de esta expedición.</p>
<div class="rtLista">${F.map((f,i)=>`<button class="rtHer" type="button" data-rt="heroe" data-i="${i}"><b>${esc(f.nombre)}</b><i>${esc([f.clase,f.raza,"nivel "+f.nivel].filter(Boolean).join(" · "))}</i><small>${esc(f.armas.map(w=>w.n).join(" y "))} · Vida ${f.vida} · Acierto ${Math.round(f.acierto*100)} % · Esquiva ${Math.round(f.esquiva*100)} %</small></button>`).join("")}</div>
<button class="rtLink rtMen" type="button" data-rt="sal">Volver a Varek's Hold</button>`,".rtHer")}
/* lista de la hoja final: qué se cumplió de cada misión */
const marcas=L=>L.map(o=>`<li class="${o.hecho?"hecho":"no"}">${esc(o.texto)}</li>`).join("");
/* final de la partida. d = {motivo:"victoria"|"caido", heroe, lugar, t, bajas, resumen:{principal,secundaria}} */
function fin(d){if(!E)return;const s=Math.floor(d.t),mm=Math.floor(s/60),ss=("0"+s%60).slice(-2),gana=d.motivo==="victoria",r=d.resumen;
 hoja("fin",`<h2 id="rtPT">${gana?"Expedición cumplida":"Tu héroe ha caído"}</h2>
<p class="rtPM">${esc(d.heroe)} ${gana?"vuelve de":"ha caído en"} ${esc(d.lugar||"la expedición")}.${gana?"":" La partida ha terminado."}</p>
${r?`<div class="rtFin"><h3>Misión principal</h3><ul>${marcas(r.principal)}</ul>${r.secundaria.length?`<h3>Secundaria</h3><ul>${marcas(r.secundaria)}</ul>`:""}</div>`:""}
<p class="rtRes"><b>${mm}:${ss}</b> · <b>${d.bajas}</b> ${d.bajas===1?"Borrado deshecho":"Borrados deshechos"}</p>
<button class="rtLink" type="button" data-rt="sal">Volver a Varek's Hold</button>
<small>Las recompensas se repartirán según lo cumplido (aún por hacer).</small>`,'[data-rt="sal"]')}
/* lista de objetivos, a tinta, bajo el control de pausa. m = lo que devuelve RTO.modelo() */
function objetivos(m){if(!E)return;const o=q(".rtObj");if(!m){o.hidden=true;o.innerHTML="";objV="";return}
 const f=L=>L.map(x=>`<li class="${x.estado}">${esc(x.texto)}${x.cuenta?` <b>${esc(x.cuenta)}</b>`:""}</li>`).join(""),
  h=`<h3>Misión principal</h3><ul>${f(m.principal)}</ul>${m.secundaria.length?`<h3>Secundaria</h3><ul>${f(m.secundaria)}</ul>`:""}`;
 if(h!==objV){objV=h;o.innerHTML=h}o.hidden=false}
/* aviso que cruza la pantalla unos segundos («Cumplido: …») */
function aviso(txt){if(!E)return;const a=q(".rtAviso");clearTimeout(tAv);a.textContent=txt;a.classList.remove("on");void a.offsetWidth;a.classList.add("on");tAv=setTimeout(()=>a.classList.remove("on"),3600)}
/* barra de vida a tinta */
function vida(h){if(!E||!h||h.hp===hpV)return;hpV=h.hp;const v=q(".rtVida");v.hidden=false;
 q(".rtVN").textContent=h.nombre;q(".rtVR").setAttribute("width",(260*Math.max(0,h.hp)/h.hpMax).toFixed(1));
 q(".rtVT").textContent="Vida "+Math.max(0,h.hp)+" / "+h.hpMax;v.classList.toggle("poca",h.hp<=h.hpMax*.34)}
function rotulo(b,i){if(!E)return;q(".rtCab b").textContent=b||"Expedición";q(".rtCab i").textContent=i||""}
/* nota de cómo moverse: se va sola en cuanto el jugador echa a andar */
function ayuda(on){if(E)q(".rtAyuda").classList.toggle("fuera",!on)}
/* al empezar o seguir: se enseña el control de pausa, pero el foco se queda en el campo (la barra espaciadora es de atacar) */
function foco(){if(!E)return;if(!modo)q(".rtPausa").hidden=false;if(document.activeElement&&E.contains(document.activeElement))document.activeElement.blur()}
/* contador de ritmo, solo para pruebas */
function dev(on,extra){if(!E)return;clearInterval(tDev);const d=q(".rtDev");d.hidden=!on;if(!on)return;
 const p=()=>{const r=RT.ritmo();d.textContent=RT.enPausa()?"en pausa · 0 pasos/s":r.pasos+" pasos/s · "+r.img+" img/s"+(extra?" · "+extra(r):"")};p();tDev=setInterval(p,500)}
return{monta,elige,pausa,fin,cierra,vida,objetivos,aviso,auto,rotulo,ayuda,dev,foco,reinicia(){hpV=-1;objV=""}};
})();
