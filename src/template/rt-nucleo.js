/* MOTOR EN TIEMPO REAL · NÚCLEO (fases 0-3, 2026-12-03). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA.
   Bucle de paso fijo, reloj, pausa y azar con semilla. NO conoce el canvas ni la página:
   quien arranca el motor le da dos funciones, paso(est,dt,entrada) para la lógica y dibuja(est,alfa) para pintar.
   - Entrada (fase 1): teclado, WASD y flechas, como un eje {x,y} de -1 a 1. La lógica la recibe en cada paso; no lee teclas por su cuenta.
     Se usa la posición física de la tecla (e.code), así que vale igual en cualquier distribución de teclado. Mando: más adelante.
     TÁCTIL (2026-12-05): RT.palanca(x,y) pone el eje desde la palanca en pantalla (analógico, de -1 a 1; 0,0 la suelta) y RT.ataca(v)
     hace de barra espaciadora mientras el dedo está en el botón de ataque. Los dibuja y los lee rt-ui.js.
     Fase 3: la barra espaciadora es «atacar» (entrada.atq, verdadero mientras está pulsada).
   - RT.termina() deja la partida parada para siempre (el héroe ha caído): ya no se puede reanudar, solo salir.
   - La lógica avanza PASOS veces por segundo, siempre con el mismo dt (decisión de Nacho: 30).
   - El dibujo va al ritmo de la pantalla y recibe «alfa» (0-1): cuánto falta para el paso siguiente, para suavizar el movimiento.
   - En pausa NO queda ningún requestAnimationFrame corriendo.
   API: RT.arranca(o) · RT.para() · RT.pausa(motivo) · RT.sigue() · RT.pinta() · RT.enPausa() · RT.activo() · RT.est() · RT.ritmo(). */
const RT=(()=>{
const PASOS=30,DT=1/PASOS;
const MAX_SEGUIDOS=5;   /* si la página se atasca, no intenta recuperar más de 5 pasos de golpe */
let hielo=0,lentoK=1,lentoH=0;   /* rt-tacto.js: micropausa (ms que faltan) y cámara lenta (factor y hasta cuándo) */
let vel=1;   /* 9d: velocidad del juego (1, .85 o .7): el reloj real avanza más despacio, la lógica sigue con el mismo paso */
let est=null,H=null,on=false,parado=false,motivo="",raf=0,prev=0,acum=0;
let cP=0,cI=0,cT=0,cMs=0,ritmo={pasos:0,img:0,ms:0};
/* Azar con semilla (mulberry32): la misma semilla repite la misma partida, para buscar errores. */
function azarDe(s){let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ---------- entrada ---------- */
const TECLA={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};
const teclas=new Set();
/* fase 5: teclas 1 a 4 (fila de números o teclado numérico) = habilidades. Cada pulsación cuenta una vez: se apuntan en una cola */
const HAB={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Numpad1:0,Numpad2:1,Numpad3:2,Numpad4:3,
 /* fase 6c: Q, E, R y F = consumibles del cinturón (10 a 13) · 2026-12-10: G = la bomba (20) */
 KeyQ:10,KeyE:11,KeyR:12,KeyF:13,KeyG:20,KeyZ:30,KeyX:31};   /* 2026-12-11: Z y X = provisiones de la vigilia (la Brecha) */let cola=[];
let eje=null,dedo=false;   /* táctil: palanca y botón de ataque */
/* 2026-12-26 · combate asistido: Espacio o Mayúsculas = esquivar. Cada pulsación cuenta una vez (la lee la lógica en el paso siguiente; rt-nuevo.js la
   guarda un poco si llega antes de tiempo). Con el clásico, Espacio sigue siendo atacar */
const ESQ={Space:1,ShiftLeft:1,ShiftRight:1};let esq=false;
/* MANDO (disposición estándar): palanca izquierda = moverse · A = esquivar (atacar, en el clásico) · X, Y, B y RB = habilidades 1 a 4 · LB = bomba ·
   cruceta = cinturón · gatillos = provisiones de la Brecha. Pausa, mapa y menús los lleva mando.js */
const PAD={2:0,3:1,1:2,5:3,4:20,12:10,15:11,13:12,14:13,6:30,7:31};let padAntes=[];
function pad(){try{for(const p of navigator.getGamepads?navigator.getGamepads():[])if(p&&p.connected&&p.buttons.length>=10)return p}catch(e){}return null}
const ZONA=.22;   /* zona muerta, sobre el largo de la palanca y no sobre cada eje */
function lee(){const p=pad();if(!p){padAntes=[];return null}const o={x:0,y:0,atq:false};let x=p.axes[0]||0,y=p.axes[1]||0;const l=Math.hypot(x,y);
 if(l>ZONA){const k=Math.min(1,(l-ZONA)/(.92-ZONA))/l;o.x=x*k;o.y=y*k}
 p.buttons.forEach((b,i)=>{const v=!!b.pressed;if(v&&!padAntes[i]){if(i===0)esq=true;else if(PAD[i]!=null&&cola.length<4)cola.push(PAD[i])}padAntes[i]=v});o.atq=!!padAntes[0];return o}
function entrada(){let x=0,y=0;for(const k of teclas){const d=TECLA[k];if(d){x+=d[0];y+=d[1]}}if(eje&&!x&&!y){x=eje.x;y=eje.y}const m=lee();if(m&&!x&&!y){x=m.x;y=m.y}const q=esq;esq=false;return{x:Math.max(-1,Math.min(1,x)),y:Math.max(-1,Math.min(1,y)),atq:dedo||teclas.has("Space")||!!(m&&m.atq),esq:q,hab:cola.length?cola.shift():-1}}
function palanca(x,y){eje=on&&!parado&&(x||y)?{x:+x||0,y:+y||0}:null}
function ataca(v){dedo=!!v&&on&&!parado}
addEventListener("keydown",e=>{if(!on||parado||!(TECLA[e.code]||ESQ[e.code]||HAB[e.code]!=null)||e.ctrlKey||e.metaKey||e.altKey)return;
 const t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable))return;
 if(HAB[e.code]!=null){if(!e.repeat)cola.push(HAB[e.code]);e.preventDefault();return}
 if(ESQ[e.code]&&!e.repeat)esq=true;if(e.code!=="Space"&&ESQ[e.code])return;
 teclas.add(e.code);e.preventDefault()});
/* al soltar la barra se anula también su efecto de «pulsar el botón que tenga el foco» */
addEventListener("keyup",e=>{if(e.code==="Space"&&on&&!parado)e.preventDefault();teclas.delete(e.code)});
function tic(ahora){
 if(!on||parado)return;raf=requestAnimationFrame(tic);
 let d=(ahora-prev)/1000;prev=ahora;if(d>.25)d=.25;if(d<0)d=0;
 if(hielo>0){hielo-=d*1000;d=hielo>0?0:-hielo/1000}   /* micropausa: el mundo espera unas centésimas; se sigue pintando y las pulsaciones se guardan */
 acum+=d*vel*(ahora<lentoH?lentoK:1);let k=0;const m0=performance.now();
 while(acum>=DT&&k<MAX_SEGUIDOS&&on&&!parado){est.t+=DT;est.n++;H.paso(est,DT,entrada());acum-=DT;k++;cP++}   /* 2026-12-12: si un paso pausa o para la partida (la hoja de dones), no se da el siguiente */
 cMs+=performance.now()-m0;
 if(k===MAX_SEGUIDOS)acum=0;
 if(!on||parado)return;   /* la lógica puede haber pausado o terminado la partida */
 cI++;H.dibuja(est,acum/DT);
 if(ahora-cT>=1000){ritmo={pasos:Math.round(cP*1000/(ahora-cT)),img:Math.round(cI*1000/(ahora-cT)),ms:cP?cMs/cP:0};cP=cI=0;cMs=0;cT=ahora}
}
function anda(){hielo=0;lentoH=0;esq=false;{const p=pad();padAntes=p?p.buttons.map(b=>!!b.pressed):[]}cancelAnimationFrame(raf);prev=cT=performance.now();cP=cI=0;cMs=0;raf=requestAnimationFrame(tic)}
function pinta(){if(on&&H)H.dibuja(est,parado?1:acum/DT)}
function arranca(o){
 para();H={paso:o.paso,dibuja:o.dibuja,alCambiar:o.alCambiar||(()=>{})};
 const semilla=o.semilla==null?(Date.now()&0xffffffff)>>>0:o.semilla>>>0;
 /* mods: HUECO para el futuro sistema de mejoras dentro de la partida (apartado 4.6). Hoy siempre vacío: no se programa nada. */
 est={t:0,n:0,semilla,azar:azarDe(semilla),mods:[]};
 if(o.inicia)o.inicia(est);
 on=true;parado=false;motivo="";acum=0;ritmo={pasos:0,img:0,ms:0};
 if(document.hidden){parado=true;motivo="oculta";H.alCambiar(true,motivo)}else anda();
 pinta();return est}
function para(){cancelAnimationFrame(raf);cola=[];teclas.clear();eje=null;dedo=false;on=false;parado=false;est=null;H=null}
function pausa(m){if(!on||parado)return;cola=[];teclas.clear();eje=null;dedo=false;parado=true;motivo=m||"jugador";cancelAnimationFrame(raf);pinta();H.alCambiar(true,motivo)}
function termina(){if(!on)return;teclas.clear();eje=null;dedo=false;parado=true;motivo="fin";cancelAnimationFrame(raf);pinta()}
function sigue(){if(!on||!parado||motivo==="fin"||document.hidden)return;parado=false;motivo="";acum=0;anda();H.alCambiar(false,"")}
/* Se pausa sola al ocultar la pestaña o al irse a otra ventana. No se reanuda sola: lo decide el jugador. */
document.addEventListener("visibilitychange",()=>{if(document.hidden)pausa("oculta")});
addEventListener("blur",()=>pausa("foco"));
addEventListener("pagehide",()=>pausa("oculta"));
/* usar una habilidad desde la interfaz (pulsando su hueco) */
function habil(i){if(on&&!parado&&cola.length<4)cola.push(i)}
return{micro(ms){hielo=Math.min(160,Math.max(hielo,ms||0))},lento(k,ms){lentoK=k;lentoH=performance.now()+ms},esquiva(){if(on&&!parado)esq=true},pad,velocidad:v=>{vel=Math.max(.5,Math.min(1,+v||1))},habil,palanca,ataca,arranca,para,pausa,sigue,termina,pinta,enPausa:()=>on&&parado,activo:()=>on,motivo:()=>motivo,est:()=>est,ritmo:()=>ritmo};
})();
