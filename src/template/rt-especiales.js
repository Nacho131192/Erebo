/* MOTOR EN TIEMPO REAL · LOS TRES BORRADOS QUE OBLIGAN A PENSAR (2026-12-26). Todo DE LA CASA; los nombres son del ejército de Nacho (docs/ejercito-borrados-es.md)
   y el aspecto lo eligió él ese día. Solo salen con el COMBATE ASISTIDO. Cada uno pide una cosa distinta:
     LAMENTO DE VAREK (la Viuda) · guarda la distancia y CANTA. Mientras canta, los Borrados de su círculo reciben mucho menos daño. No ataca.
        Se calla si la deshacen, si le dan un golpe fuerte o si la aturden. → ve primero a por ella.
     JINETE DEL VACÍO (el Lancero) · busca sitio, AVISA con una raya y carga en línea recta. La raya se corta donde hay un muro o una roca: si se estrella,
        queda vendido. → colócate para que la carga acabe en un muro.
     ESPECTRO DEL POZO (el Brocal) · no anda: se hunde, viaja bajo tierra como una mancha y sale a la espalda. Avisa con un círculo antes de caer.
        Bajo tierra no se le puede tocar; después de golpear se queda un rato fuera. → sigue la mancha y guarda la esquiva.
   CUÁNDO SALEN: poco a poco, según la amenaza de la ruta o la oleada de la Brecha (RTR.NUEVO.trio), pocos a la vez y ninguno mientras pelea el Heraldo.
     Ocupan el sitio de un Borrado corriente, así que no cambia cuántos llegan.
   Los estados van en e.fase (y e.tf, lo que le queda). Bajo tierra, el Espectro lleva e.nace>0: para todo el motor es como si aún no hubiera salido.
   Solo lógica. Lo usan rt-nuevo.js, rt-ia.js y rt-combate.js; las figuras, rt-pintura-especiales.js. Pruebas: tools/prueba-especiales.mjs.
   API: RTES.es(tipo) · posibles(est) · tipo(est,t) · paso(est,dt) · mueve(est,e,dh,ux,uy) · turno(est,e,dt) · protege(est,e) · alFuerte(est,e) · roza(est) · limpia(e) */
const RTES=(()=>{
const K=()=>RTR.NUEVO.trio,TAU=Math.PI*2,ORDEN=["jinete","espectro","lamento"];
const es=t=>t==="lamento"||t==="jinete"||t==="espectro";
const vivo=b=>!b.muerto&&!(b.nace>0);
const quita=(est,e)=>{e.prep=0;e.av=null;e.pega=0;est.avisos=est.avisos.filter(a=>a.de!==e)};
/* ---------- cuándo salen ---------- */
/* pasa por aquí cada Borrado corriente que va a nacer (RTN.tipo): de vez en cuando, en su sitio sale uno de los tres */
function tipo(est,t){const N=est.nuevo;if(!N||est.sinEspeciales||!(t==="errante"||t==="cartografo"||t==="acechador"))return t;
 if(est.jefe&&est.jefe.estado==="lucha"||!est.brecha&&!est.ruta)return t;
 if(est.obj&&est.obj.L.some(o=>o.d.tipo==="marcados"&&o.estado==="activo"&&o.pend>0))return t;   /* a los señalados de un encargo no se les cambia */
 const g=est.brecha?est.brecha.L||0:est.ruta.amenaza||0;
 for(const k of ORDEN){const C=K()[k],d=est.brecha?C.oleada:C.amenaza;if(g<d||est.t<(N.sale[k]==null?C.primero:N.sale[k]))continue;
  let n=0;for(const b of est.borrados)if(b.tipo===k&&!b.muerto)n++;if(n>=(g>=d+(est.brecha?6:3)?2:1)||est.azar()>.3)continue;
  N.sale[k]=est.t+C.cada;return k}
 return t}
/* los que pueden salir ya en esta zona: rt-pintura.js pide sus hojas antes de empezar */
const posibles=est=>!est||!est.nuevo||est.brecha||!est.ruta?[]:ORDEN.filter(k=>(est.ruta.amenaza||0)>=K()[k].amenaza);
/* ---------- Lamento de Varek ---------- */
function calla(est,e,seg,dice){if(!(e.canta>0))return;e.canta=0;e.cdCanto=seg;if(dice)RTC.texto(est,e.x,e.y-e.r-30,"Se calla","hab",1)}
function lamento(est,e,dt){const C=K().lamento,h=est.heroe;if(e.cdCanto==null)e.cdCanto=C.entra;
 if(e.canta>0){if(e.roto>0||RTS.quieto(e)){calla(est,e,C.mudo,1);return}
  e.canta-=dt;for(const b of est.borrados)if(b!==e&&!b.jefe&&vivo(b)&&Math.hypot(b.x-e.x,b.y-e.y)<=C.r+b.r)b.canto=est.t+.12;
  if(e.canta<=0){e.canta=0;e.cdCanto=C.descansa}return}
 if((e.cdCanto-=dt)>0||e.dormido||RTS.quieto(e))return;const d=Math.hypot(h.x-e.x,h.y-e.y);if(d>C.alcance)return;
 if(!est.borrados.some(b=>b!==e&&!b.jefe&&!es(b.tipo)&&vivo(b)&&Math.hypot(b.x-e.x,b.y-e.y)<=C.r+b.r)){e.cdCanto=.4;return}   /* sin nadie a quien cantar, espera */
 e.canta=C.dura;RTC.son(est,"canto",e.x,e.y)}
/* cuánto daño le entra a un Borrado protegido por el canto (rt-combate.js, hiere) */
const protege=(est,e)=>est.nuevo&&e.canto>est.t?K().lamento.protege:1;
/* un golpe fuerte la hace callar */
function alFuerte(est,e){if(e.tipo==="lamento")calla(est,e,K().lamento.mudo,1)}
/* ---------- Jinete del Vacío ---------- */
const solido=(est,x,y)=>RTC.tapado(est,x,y);
/* hasta dónde llega la punta de la carga: el largo entero o el primer muro o roca. «morro»: del centro del Jinete a la frente del caballo */
function hasta(est,e,ux,uy){const C=K().jinete,m=e.r*.7;for(let d=20;d<C.largo;d+=10)if([-m,0,m].some(q=>solido(est,e.x+ux*(d+C.morro)-uy*q,e.y+uy*(d+C.morro)+ux*q)))return{largo:d+C.morro,muro:1};return{largo:C.largo,muro:0}}
function jinete(est,e,dt){const C=K().jinete;if(e.fase==null)e.fase=0;
 if(e.roto>0||RTS.quieto(e)){if(e.fase){e.fase=0;e.carga=null}return}
 if(e.fase===1&&!(e.prep>0)&&!e.carga)e.fase=0;   /* le han cortado el aviso */
 if(e.fase===3&&(e.tf-=dt)<=0)e.fase=0;
 if(e.fase!==2)return;const g=e.carga,av=Math.hypot(e.x-e.px,e.y-e.py);g.d+=av;g.t+=dt;
 if(est.n%3===0)RTC.fx(est,{tipo:"polvo",x:e.x-g.ux*20,y:e.y-g.uy*20,ux:-g.ux,v:1,dura:.45});
 const m=e.r*.6;if([-m,0,m].some(q=>solido(est,e.x+g.ux*C.morro-g.uy*q,e.y+g.uy*C.morro+g.ux*q))||g.t>.3&&av<C.vel*dt*.2&&g.muro){choca(est,e);return}
 if(g.d>=g.largo||g.t>2){e.fase=3;e.tf=C.frena;e.carga=null;e.cd=C.espera*(.85+est.azar()*.3)}}
/* se estrella: vendido, con las marcas a cero */
function choca(est,e){const C=K().jinete,g=e.carga;e.fase=0;e.carga=null;e.vx=e.vy=0;e.marcas=0;e.roto=e.rotoDe=C.vendido;e.cd=1.2;e.choque=est.t;
 RTC.texto(est,e.x,e.y-e.r-40,"¡Se estrella!","sangre",1);RTC.son(est,"estalla",e.x,e.y);RTC.fx(est,{tipo:"estallido",x:e.x+g.ux*C.morro,y:e.y+g.uy*C.morro,r:120,sem:e.sem,v:1,dura:.55});
 for(let i=0;i<4;i++)RTC.fx(est,{tipo:"polvo",x:e.x+g.ux*30+(i-1.5)*22*-g.uy,y:e.y+g.uy*30+(i-1.5)*22*g.ux,ux:-g.ux,v:1,dura:.6+i*.08});
 est.nuevo.cuenta.choques=(est.nuevo.cuenta.choques||0)+1;est.nuevo.ev.push({k:"quiebre",x:e.x,y:e.y,jefe:0})}
/* ¿pasa la carga rozando al héroe? Sirve para la esquiva justa: el aviso ya se ha ido, pero el golpe está llegando */
function roza(est){const h=est.heroe,L=[];for(const e of est.borrados){if(e.tipo!=="jinete"||e.fase!==2||!e.carga||e.carga.dio||e.muerto)continue;const g=e.carga,dx=h.x-e.x,dy=h.y-e.y,u=dx*g.ux+dy*g.uy;
  if(u>-10&&u<K().jinete.vel*RTR.NUEVO.justa.t+e.r+h.r+14&&Math.abs(dx*g.uy-dy*g.ux)<e.r+h.r+8)L.push(e)}return L}
/* ---------- Espectro del Pozo ---------- */
/* fases: 0 acecha · 1 se hunde · 2 bajo tierra · 3 sale y avisa · 4 fuera, recuperándose */
function espectro(est,e,dt){const C=K().espectro,h=est.heroe;
 if(e.fase==null){if(e.nace>0)return;e.fase=0;e.tf=C.entra}
 if(e.fase!==2&&(e.roto>0||RTS.quieto(e)))return;
 if(e.fase===3){if(!(e.prep>0)){e.fase=4;e.tf=C.fuera;if(e.av)quita(est,e)}return}
 if(e.fase===2){e.nace=9;e.brote=0;const T=e.meta;T.t+=dt;
  /* sigue al héroe hasta tenerlo cerca; entonces fija el sitio, a su espalda */
  const lejos=Math.hypot(h.x-e.x,h.y-e.y);if(T.a==null||lejos>150&&T.t<C.tope)T.a=h.ang+Math.PI+T.lado;   /* ya encima, no cambia de lado: si no, a quien corre en círculos no le salía nunca */
  const a=T.a,x=h.x+Math.cos(a)*C.cerca,y=h.y+Math.sin(a)*C.cerca,dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy)||1,s=Math.min(d,C.vel*dt);e.x+=dx/d*s;e.y+=dy/d*s;
  if(T.t<C.minimo||d>16+C.vel*dt&&!(T.t>C.tope&&lejos<150))return;
  let p=null;for(let i=0;i<9&&!p;i++){const b=a+(i%2?1:-1)*Math.ceil(i/2)*.7,X=h.x+Math.cos(b)*C.cerca,Y=h.y+Math.sin(b)*C.cerca;if(RTI.libre(est,X,Y)&&!est.borrados.some(o=>o!==e&&o.tipo==="espectro"&&vivo(o)&&Math.hypot(o.x-X,o.y-Y)<90))p=[X,Y]}
  if(!p){T.a=est.azar()*TAU;return}
  e.x=e.px=p[0];e.y=e.py=p[1];e.vx=e.vy=0;e.nace=0;e.fase=3;e.ang=Math.atan2(h.y-e.y,h.x-e.x);e.prep=C.aviso;e.av={forma:"circulo",x:e.x,y:e.y,r:C.r,ang:e.ang,dura:C.aviso,t:C.aviso,de:e};est.avisos.push(e.av);RTC.son(est,"aviso",e.x,e.y);return}
 if((e.tf-=dt)>0)return;
 if(e.fase===1){e.fase=2;e.nace=9;e.brote=0;e.gol=0;e.meta={t:0,lado:(est.azar()-.5)*1.4};return}
 if(e.dormido)return;e.fase=1;e.tf=C.hunde;e.cd=9;RTC.son(est,"hunde",e.x,e.y)}
/* ---------- enganches ---------- */
function paso(est,dt){for(const e of est.borrados){if(e.muerto)continue;if(e.tipo==="espectro")espectro(est,e,dt);else if(e.nace>0)continue;else if(e.tipo==="lamento")lamento(est,e,dt);else if(e.tipo==="jinete")jinete(est,e,dt)}}
/* cómo se mueven (rt-ia.js): devuelve [x, y, parte de su velocidad]; null = que persiga como los demás */
function mueve(est,e,dh,ux,uy){const T=K()[e.tipo],s=(Math.floor(est.t/2.6)+e.sem)%2?1:-1;
 if(e.tipo==="espectro")return[ux,uy,0];
 if(e.roto>0||e.prep>0)return[ux,uy,0];
 if(e.tipo==="jinete"){if(e.fase===2&&e.carga){e.tap=0;return[e.carga.ux,e.carga.uy,T.vel/e.vel]}if(e.fase===3)return[Math.cos(e.ang),Math.sin(e.ang),.5];
  if(dh>T.lejos||!RTC.aLaVista(est,e.x,e.y))return null;return dh<T.corta?[-ux*.8-uy*s*.6,-uy*.8+ux*s*.6,1.25]:[-uy*s,ux*s,.8]}
 if(e.canta>0)return[-uy*s,ux*s,.18];if(dh>T.lejos||!RTC.aLaVista(est,e.x,e.y))return null;return dh<T.corta?[-ux,-uy,1.1]:[-uy*s,ux*s,.4]}
/* su turno de ataque (RTN.turno). true = pega ahora */
function turno(est,e,dt){const h=est.heroe,dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy)||1;e.pega=0;
 if(e.dormido)return true;if(e.tipo==="lamento")return false;
 if(e.tipo==="jinete"){const C=K().jinete;
  if(e.fase===2&&e.carga){const g=e.carga;if(g.dio||d>e.r+h.r+C.roce)return false;g.dio=1;if(h.inv>0||h.esqT>0)return false;
   h.x+=g.ux*C.empuja;h.y+=g.uy*C.empuja;RTM.choca(est,h);e.cd=0;e.pega=1;return true}
  if(e.prep>0){if((e.prep-=dt)>0)return false;const A=e.av;e.prep=0;e.av=null;if(!A){e.fase=0;return false}e.fase=2;e.carga={ux:Math.cos(A.ang),uy:Math.sin(A.ang),d:0,t:0,largo:A.largo,muro:A.muro,dio:0};e.ang=A.ang;RTC.son(est,"carga",e.x,e.y);return false}
  if(e.fase||e.cd>0||d<C.minimo||d>C.alcance||!RTC.aLaVista(est,e.x,e.y)||est.borrados.some(b=>b!==e&&b.tipo==="jinete"&&!b.muerto&&(b.prep>0||b.fase===2)))return false;
  const ang=Math.atan2(dy,dx),H=hasta(est,e,Math.cos(ang),Math.sin(ang));e.fase=1;e.ang=ang;e.prep=C.aviso;e.av={forma:"raya",x:e.x,y:e.y,ang,largo:H.largo,muro:H.muro,ancho:C.ancho,dura:C.aviso,t:C.aviso,de:e};est.avisos.push(e.av);RTC.son(est,"aviso",e.x,e.y);return false}
 /* el Espectro, cuando se llena su círculo */
 if(e.prep>0){if((e.prep-=dt)>0)return false;const A=e.av;e.prep=0;e.av=null;e.fase=4;e.tf=K().espectro.fuera;e.emb=RTR.COMBATE.embDura;e.tajo=est.t;
  if(!A||!RTN.dentro(h,A)||h.inv>0||h.esqT>0){RTC.son(est,"zarpazo",e.x,e.y);return false}e.cd=0;e.pega=1;return true}
 return false}
/* al pasar al combate clásico: lo que quede de ellos se porta como un Borrado más */
function limpia(e){if(e.fase===2&&e.tipo==="espectro")e.nace=0;e.fase=null;e.carga=null;e.canta=0;e.canto=0;e.meta=null;if(es(e.tipo)&&e.cd>3)e.cd=1}
return{es,posibles,tipo,paso,mueve,turno,protege,alFuerte,roza,limpia,hasta};
})();
