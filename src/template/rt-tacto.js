/* MOTOR EN TIEMPO REAL · TACTO (2026-12-26): lo que hace que un golpe se note. Solo presentación: no toca la partida.
   Recoge los sucesos que apunta rt-nuevo.js (est.nuevo.ev) y los sonidos del paso (est.son) y responde con cuatro cosas, siempre en proporción:
     · micropausa   RT.micro(ms): se congela la imagen unas centésimas; las pulsaciones se siguen guardando.
     · sacudida     «golpe» acumulado de 0 a 1 que se apaga solo; lo que se mueve es el lienzo, al cuadrado, así que lo pequeño casi no se nota.
     · cámara lenta RT.lento(k,ms): solo en la esquiva justa.
     · vibración    del mando, si lo hay.
   Opciones: «Impacto» (opc.impacto: 0 nada, 1 suave —lo que eligió Nacho—, 2 fuerte) y «Reducir movimiento» (sin sacudida, sin cámara lenta, sin destellos).
   Con el combate clásico no interviene.   API: RTT.monta(lienzo) · RTT.opciones(o) · RTT.oye(est) · RTT.cuadro() · RTT.reinicia() */
const RTT=(()=>{
const FUERZA=[0,.6,1];let cv=null,borde=null,OP={impacto:1,quieto:false},g=0,prev=0,puesto=false;
/* cada suceso: golpe acumulado (0-1), micropausa (ms), vibración [fuerte, floja, ms] */
const T={toque:[.12,0,null],fuerte:[.5,46,[.35,.5,90]],quiebre:[.75,86,[.8,.8,180]],quiebreJefe:[1,130,[1,1,260]],herido:[.55,34,[.7,.3,140]],heridoGordo:[.85,70,[1,.6,220]],justa:[.2,0,[0,.6,120]]};
const golpea=(q,k)=>{const f=FUERZA[OP.impacto]||0,e=T[q];if(!f||!e)return;if(!OP.quieto)g=Math.min(1,g+e[0]*(k||1));if(e[1])RT.micro(e[1]*f);if(e[2])vibra(e[2][0]*f,e[2][1]*f,e[2][2])};
function vibra(a,b,ms){try{for(const p of navigator.getGamepads?navigator.getGamepads():[])if(p&&p.vibrationActuator)p.vibrationActuator.playEffect("dual-rumble",{duration:ms,strongMagnitude:a,weakMagnitude:b}).catch(()=>{})}catch(e){}}
function destello(k){if(!borde||OP.quieto||!OP.impacto)return;borde.style.setProperty("--f",Math.min(1,k).toFixed(2));borde.classList.remove("on");void borde.offsetWidth;borde.classList.add("on")}
/* una vez por paso, antes de que RTA.oye vacíe los sonidos */
function oye(est){const N=est.nuevo;if(!N)return;let fuerte=0,da=0;for(const s of est.son||[])if(s[0]==="golpe"||s[0]==="golpeJefe")da++;
 for(const e of N.ev){if(e.k==="fuerte")fuerte=1;else if(e.k==="quiebre")golpea(e.jefe?"quiebreJefe":"quiebre");else if(e.k==="justa"){golpea("justa");if(!OP.quieto&&OP.impacto)RT.lento(.42,360)}
  else if(e.k==="herido"){golpea(e.parte>.12?"heridoGordo":"herido");destello(.45+e.parte*3)}}
 N.ev.length=0;if(fuerte&&da)golpea("fuerte",.8+Math.min(.4,da*.06));else if(da&&est.heroe.anim&&est.heroe.anim.q==="tajo"&&est.heroe.anim.t===est.t)golpea("toque",Math.min(2,.6+da*.3))}
/* una vez por imagen: la sacudida, con senos que no encajan entre sí (nada de zumbido al azar) */
function cuadro(){if(!cv)return;const n=performance.now(),d=Math.min(.1,(n-prev)/1000);prev=n;if(g<=0){if(puesto){cv.style.transform="";puesto=false}return}
 g=Math.max(0,g-d*2.3);const s=g*g*(FUERZA[OP.impacto]||0),t=n/1000,a=15*cv.clientHeight/720;cv.style.transform=`translate(${(Math.sin(t*51)*a*s).toFixed(2)}px,${(Math.sin(t*67+1)*a*.75*s).toFixed(2)}px) rotate(${(Math.sin(t*43)*.5*s).toFixed(3)}deg) scale(${(1+.022*Math.min(1,s*3)).toFixed(4)})`;puesto=true}
return{monta(c,b){cv=c;borde=b||null},opciones:o=>Object.assign(OP,o),oye,cuadro,reinicia(){g=0;prev=performance.now();if(cv){cv.style.transform="";puesto=false}}};
})();
