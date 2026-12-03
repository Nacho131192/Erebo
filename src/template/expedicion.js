/* EXPEDICIONES · vista #exped (fases 0-4, 2026-12-03). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA.
   La vista del motor en tiempo real: un canvas a pantalla completa con la interfaz encima. Arranca el motor al empezar y lo PARA al salir.
   Recorrido: se entra -> hoja «¿Quién parte?» con los héroes de la compañía (los de la Taberna, HS) -> partida en el mapa de prueba
   «ruinas-prueba», con su misión (principal y secundaria) -> hoja final: «Expedición cumplida» al llegar a la salida o «Tu héroe ha caído»
   -> vuelta a Varek's Hold. Para irse antes: pausa y «Abandonar la expedición», sin recompensa. El héroe no pierde nada permanente.
   Todavía no hay recompensas ni se elige mapa (fase 8).
   Opciones del jugador: localStorage «psn-rt-v1» = {auto:true|false} (ataque automático; sin marcar se pega con la barra espaciadora).
   Solo en modo de pruebas (#exped en la dirección): contador de ritmo, tecla H, que suelta Borrados hasta el tope, y tecla T, que enseña
   la tanda siguiente de habilidades (fase 5: se elegirán en la ficha de la Taberna; pendiente).
   Entrada, solo de pruebas: NAV("exped") o abrir la página con #exped en la dirección. El Puerto no se ha tocado: los barcos llevarán aquí en la fase 8.
   API: EXPED.build/fit/show/leave/focus. */
const EXPED=(()=>{
const MAPA="ruinas-prueba",OKEY="psn-rt-v1";
let built=false,cv=null,movido=false,pruebas=false,acabada=false,fichas=[],objN=-1,avN=-1;
const opc={auto:false};
try{const o=JSON.parse(localStorage.getItem(OKEY)||"{}");opc.auto=!!(o&&o.auto)}catch(e){}
const guarda=()=>{try{localStorage.setItem(OKEY,JSON.stringify(opc))}catch(e){}};
const el=()=>document.getElementById("exped");
function alternar(){if(RT.enPausa())RT.sigue();else RT.pausa("jugador")}
/* la lógica es de rt-mundo.js; aquí solo se pone al día la interfaz */
function paso(est,dt,ent){RTM.paso(est,dt,ent);RTU.vida(est.heroe);RTU.habil(RTH.modelo(est));RTU.cinto(RTS.modelo(est));RTU.jefe(RTJ.modelo(est));
 if(est.obj.ver!==objN){objN=est.obj.ver;RTU.objetivos(RTO.modelo(est))}
 if(est.aviso&&est.aviso.n!==avN){avN=est.aviso.n;RTU.aviso(est.aviso.txt)}
 if(!movido&&est.heroe.mov>.5&&est.t>1.2){movido=true;RTU.ayuda(false)}
 if(est.fin&&!acabada){acabada=true;RT.termina();RTU.ayuda(false);RTU.fin(Object.assign({lugar:"las "+est.mapa.nombre,resumen:RTO.resumen(est)},est.fin))}}
function empieza(i){const f=fichas[i];if(!f)return;movido=false;acabada=false;objN=avN=-1;RTU.cierra();RTU.reinicia();RTU.ayuda(true);
 RT.arranca({inicia:e=>{e.opc=opc;RTM.inicia(e,MAPA,f)},paso,dibuja:RTD.pinta,alCambiar:(p,m)=>RTU.pausa(p,m)});
 RTU.vida(RT.est().heroe);RTU.habil(RTH.modelo(RT.est()));RTU.cinto(RTS.modelo(RT.est()));RTU.objetivos(RTO.modelo(RT.est()));objN=RT.est().obj.ver;RTU.foco();fit()}
function build(){const E=el();if(!E||built)return;built=true;
 E.innerHTML='<canvas class="exCv" aria-label="Campo de la expedición"></canvas><div class="exUi"></div>';cv=E.querySelector(".exCv");
 RTU.monta(E.querySelector(".exUi"),{alPausar:()=>RT.pausa("jugador"),alSeguir:()=>RT.sigue(),alSalir:()=>NAV("hub"),alElegir:empieza,alHabil:i=>RT.habil(i),alAuto:v=>{opc.auto=v;guarda()}});
 /* el canvas se reajusta cuando cambia su tamaño real (ventana, barra de desplazamiento, marco girado del móvil) */
 let rz=0;const re=()=>{clearTimeout(rz);rz=setTimeout(fit,120)};addEventListener("resize",re);if(window.ResizeObserver)new ResizeObserver(re).observe(cv);
 document.addEventListener("keydown",e=>{if(typeof VIEW==="undefined"||VIEW!=="exped"||!RT.activo()||document.body.classList.contains("tvopen"))return;
  if(e.key==="Escape"||e.key==="p"||e.key==="P"){e.preventDefault();alternar()}
  else if(pruebas&&e.code==="KeyH"&&!RT.enPausa())RT.est().orden={horda:RTR.APARICION.tope}
  else if(pruebas&&e.code==="KeyT"&&!RT.enPausa()){RTH.rota(RT.est());RTU.habil(RTH.modelo(RT.est()))}})}
function fit(){const E=el();if(!E||E.hidden||!built)return;if(RTD.ajusta(cv))RT.pinta()}
return{build,fit,
 show(){build();RT.para();pruebas=/^#exped/.test(location.hash);
  RTU.rotulo(RTM.mapa(MAPA).nombre,"Mapa de prueba · fase 7");RTU.ayuda(false);RTU.auto(opc.auto);
  RTU.dev(pruebas,r=>{const e=RT.est();return(e?e.borrados.length:0)+" Borrados · "+r.ms.toFixed(2)+" ms/paso · H: horda · T: otras habilidades"});
  /* quién puede ir: los héroes de la compañía; si no hay ninguno, uno de prueba */
  const L=typeof HS!=="undefined"&&Array.isArray(HS)?HS:[];fichas=(L.length?L:[RTR.HEROE_PRUEBA]).map(RTC.ficha);fichas.forEach(f=>{const T=RTH.lista(f),hz=T.filter(d=>d.tipo==="hechizo").length;f.habil=T.filter(d=>d.tipo!=="hechizo").map(d=>d.n).concat(hz?[hz+" hechizos"]:[])});
  RTU.elige(fichas);requestAnimationFrame(fit)},
 leave(){RT.para();if(built){RTU.dev(false);RTU.cierra();RTU.objetivos(null)}},
 focus(){const b=built&&el().querySelector(".rtVelo:not([hidden]) .rtHer");if(b)b.focus({preventScroll:true})}};
})();
