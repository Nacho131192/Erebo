/* MANDO EN LOS MENÚS (2026-12-26): el juego entero se puede llevar con un mando (y con él, Steam Deck). En la partida lo lee rt-nucleo.js; esto lleva lo demás:
     cruceta o palanca = pasar de un control a otro, al más cercano en esa dirección · A = pulsar · B = atrás (Escape) · Start = pausa o seguir · Select = mapa ·
     pulsar la palanca derecha = hablar (misión 3).
   Solo gira mientras hay un mando conectado. Marca el control elegido con la clase «mando-foco».   API: MANDO.hay() */
const MANDO=(()=>{
let id=0,lec=0,antes=[],dir="",tDir=0,foco=null;
const SEL='button:not([disabled]),a[href],input:not([disabled]),textarea,select,[role="button"][tabindex],[tabindex="0"]';
const tecla=(code,key)=>{for(const t of["keydown","keyup"])(document.activeElement||document.body).dispatchEvent(new KeyboardEvent(t,{code,key,bubbles:true,cancelable:true}))};
/* se ve de verdad: tiene tamaño, está en pantalla y no hay una hoja encima */
function visible(e){if(!e.isConnected||!e.offsetParent&&getComputedStyle(e).position!=="fixed")return null;const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.bottom<4||r.top>innerHeight-4||r.right<4||r.left>innerWidth-4)return null;
 const x=Math.max(1,Math.min(innerWidth-2,r.left+r.width/2)),y=Math.max(1,Math.min(innerHeight-2,r.top+r.height/2)),q=document.elementFromPoint(x,y);return q&&(q===e||e.contains(q)||q.contains(e))?{x,y,r}:null}
function marca(e){if(foco&&foco!==e)foco.classList.remove("mando-foco");foco=e;if(e){e.classList.add("mando-foco");e.focus({preventScroll:true})}}
function mueve(d){const L=[...document.querySelectorAll(SEL)].map(e=>[e,visible(e)]).filter(q=>q[1]);if(!L.length)return;
 const a=foco&&visible(foco);if(!a){marca(L[0][0]);return}
 if(foco.type==="range"&&(d==="izq"||d==="der")){foco.value=+foco.value+(d==="der"?1:-1)*(+foco.step||5);foco.dispatchEvent(new Event("input",{bubbles:true}));return}
 const V={izq:[-1,0],der:[1,0],arr:[0,-1],aba:[0,1]}[d];let m=null,mv=1e9;
 for(const[e,b]of L){if(e===foco)continue;const dx=b.x-a.x,dy=b.y-a.y,al=dx*V[0]+dy*V[1];if(al<6)continue;const ot=Math.abs(dx*V[1])+Math.abs(dy*V[0]),v=al+ot*2.4;if(v<mv){mv=v;m=e}}
 if(m)marca(m)}
function tic(){const p=RT.pad();if(!p){para();return}lec++;const ahora=performance.now(),B=p.buttons.map(b=>!!b.pressed),pulsa=i=>B[i]&&!antes[i],juego=RT.activo()&&!RT.enPausa()&&typeof VIEW!=="undefined"&&VIEW==="exped";
 if(pulsa(9))tecla("Escape","Escape");else if(juego){if(pulsa(8))tecla("KeyM","m");if(pulsa(11))tecla("KeyT","t");dir="";if(foco)marca(null)}
 else{const x=p.axes[0]||0,y=p.axes[1]||0,d=B[14]||x<-.55?"izq":B[15]||x>.55?"der":B[12]||y<-.55?"arr":B[13]||y>.55?"aba":"";
  if(d!==dir){dir=d;tDir=ahora+380;if(d)mueve(d)}else if(d&&ahora>tDir){tDir=ahora+130;mueve(d)}
  if(pulsa(0)){if(foco&&visible(foco))foco.click();else mueve("aba")}else if(pulsa(1))tecla("Escape","Escape")}
 antes=B}
function arranca(){if(!id){antes=[];id=setInterval(tic,40);document.documentElement.classList.add("con-mando")}}
function para(){clearInterval(id);id=0;marca(null);document.documentElement.classList.remove("con-mando")}
addEventListener("gamepadconnected",arranca);addEventListener("pointerdown",()=>marca(null),true);
return{hay:()=>!!id,_tic:tic,_n:()=>lec,_arranca:arranca};
})();
