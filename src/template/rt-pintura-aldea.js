/* MOTOR EN TIEMPO REAL · CÓMO SE VE CENIZA MANSA (campaña, misión 3; 2026-12-26). Solo dibujo; las reglas son de rt-aldea.js. Diseño: docs/mision-3.md.
   PASO 2: FIGURAS PRESTADAS. Los vecinos son los diseños que eligió Nacho, recortados y quietos (están callados: miran y no hablan); los sin nombre, los
   diseños que no eligió. El Acólito y el Oficiante andando son el portador del corazón; plantado, el Oficiante es su diseño. Lo monta tools/aldea/recorta.py.
   EL COLOR (gris): el mundo se pinta entero en color y encima se le quita con el modo de fusión «saturation» y una máscara pequeña con agujeros: uno por cada
     tótem roto (est.aldea.color, crecen) y otro, pequeño, alrededor del héroe. Lo que hay que leer deprisa (el ojo, los cercos, los bocadillos) va después.
   EL OJO del estandarte: la lámina pintada, aplastada según lo que lleve borrado el vecino. Sale en la tela y, grande, sobre el vecino.
   API: RTPA.PIEZAS · RTPA.figura(est,b,x,y,t,P) · RTPA.alzado(est,L,X) · RTPA.gris(est,PX) · RTPA.encima(est,PX) */
const RTPA=(()=>{
const TAU=Math.PI*2,FIGS=["maela","toribio","iria","bram","anselmo","vecino-1","vecino-2","vecino-3","vecino-4"],PIEZAS=FIGS.map(f=>"vec-"+f).concat("oficiante","ojo-culto","portador-hoja","totem-culto-1","totem-culto-2","totem-culto-3");
/* alto en el mundo; los diseños miran a la izquierda menos los de DER */
const ALTO={maela:88,toribio:102,iria:76,bram:101,anselmo:104,"vecino-1":96,"vecino-2":76,"vecino-3":100,"vecino-4":106},DER={maela:1,toribio:1,bram:1,"vecino-1":1,"vecino-2":1,"vecino-3":1,"vecino-4":1,anselmo:1};
const OFI=152;   /* alto del Oficiante con su estandarte */
const ojoEn={x:.79,y:.225};   /* dónde cae el ojo en su lámina, en partes de ancho y alto */
/* devuelve la función que lo pinta, o null si es un Borrado como los demás */
function figura(est,b,x,y,t,P){
 if(b.tipo==="totem")return()=>{const g=b.gol>0?Math.sin(t*70)*3:0;P.pieza("totem-culto-"+(1+(b.barrio||0)%3),x+g,y+8,104,.95)};
 if(b.tipo==="oficiante"&&b.of&&b.of.fase!==1&&P.hay("oficiante"))return()=>{const v=b.of.v,h=est.heroe,iz=(v?v.x:h.x)<b.x,I=P.im("oficiante"),w=OFI*I.naturalWidth/I.naturalHeight,av=b.roto>0||b.of.fase===3?Math.sin(t*22)*1.6:0;b.dIz=iz;P.pieza("oficiante",x+av,y+6,w,.985,!iz,b.gol>0?.72:null)};
 return null}
/* los vecinos y Anselmo entran en la cola de lo que se levanta, para que tapen y se dejen tapar */
function alzado(est,L,X){const A=est.aldea,h=est.heroe,{P,py,t,seVe}=X,pon=(f,x,y,al)=>{const k="vec-"+f;if(!P.hay(k)||!seVe(x,y,170))return;const I=P.im(k),w=ALTO[f]*I.naturalWidth/I.naturalHeight,der=h.x>x;L.push({y,f:()=>P.pieza(k,x,py(y)+5,w,.985,der===!DER[f],al)})};
 for(const v of A.vec)if(v.estado!=="perdido")pon(v.fig,v.x,v.y,v.prog>0?1-v.prog*.75:null);pon("anselmo",A.ans.x,A.ans.y,null)}
/* ---------- el gris ---------- */
let cvG=null;
function gris(est,X){const A=est.aldea,{c,cv,k,ox,oy,ojo,ix,iy,KY,t,OPC}=X;if(A.color.some(q=>q.max>3000&&q.r>=q.max))return;
 const e=8,w=Math.ceil(cv.width/e),h=Math.ceil(cv.height/e);if(!cvG||cvG.width!==w||cvG.height!==h){cvG=document.createElement("canvas");cvG.width=w;cvG.height=h}
 const g=cvG.getContext("2d");g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-over";g.clearRect(0,0,w,h);g.fillStyle="#808080";g.fillRect(0,0,w,h);g.globalCompositeOperation="destination-out";
 const agujero=(x,y,r,b)=>{if(r<4||x+r<ojo.x0||x-r>ojo.x0+ojo.vw||y+r<ojo.y0-200||y-r>ojo.y0+ojo.vh+200)return;g.setTransform(k/e,0,0,k*KY/e,ox/e,oy/e);const q=g.createRadialGradient(x,y,Math.max(0,r-b),x,y,r);q.addColorStop(0,"rgba(0,0,0,1)");q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
 for(const q of A.color)agujero(q.x,q.y,q.r,260);
 const H=est.heroe;agujero(ix(H),iy(H)-46,118,96);
 c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=true;c.globalCompositeOperation="saturation";c.drawImage(cvG,0,0,cv.width,cv.height);
 /* y un velo frío, para que el gris no sea solo «sin color» */
 c.globalCompositeOperation="multiply";c.globalAlpha=OPC.contraste?.2:.5;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-in";g.fillStyle="#b4bccb";g.fillRect(0,0,w,h);c.drawImage(cvG,0,0,cv.width,cv.height);c.restore();
 /* el borde del color mientras avanza: una orla de oro viejo a ras de suelo */
 for(const q of A.color)if(q.r<q.max&&!OPC.quieto){X.SUELO();c.save();c.strokeStyle="#d9ab4a";for(const[an,al]of[[26,.16],[10,.3],[3,.6]]){c.lineWidth=an;c.globalAlpha=al*Math.min(1,(q.max-q.r)/300+.2);c.beginPath();c.arc(q.x,q.y,Math.max(1,q.r-120),0,TAU);c.stroke()}c.restore()}}
/* ---------- lo que se lee por encima del gris ---------- */
function ojo_(X,x,y,w,abierto,al){const I=X.I["ojo-culto"];if(!I)return;const h=w*I.naturalHeight/I.naturalWidth,c=X.c;c.save();c.globalAlpha=al==null?1:al;c.translate(x,y);const k=Math.max(.09,abierto);c.drawImage(I,-w/2,-h*k/2,w,h*k);c.restore()}
function encima(est,X){const A=est.aldea,{c,t,py,ix,iy,OPC,ROJO,SUELO,DERECHO,I,seVe,globo}=X,g=OPC.contraste?1.5:1;c.save();
 /* la vida del tótem, en un aro a su pie */
 for(const b of A.b){const T=b.totem;if(b.roto||!T||!seVe(b.x,b.y,160))continue;SUELO();c.lineCap="round";c.strokeStyle="#1d150e";c.globalAlpha=.35;c.lineWidth=9*g;c.beginPath();c.arc(b.x,b.y,T.r+20,0,TAU);c.stroke();c.strokeStyle=ROJO();c.globalAlpha=.9;c.lineWidth=5.5*g;c.beginPath();c.arc(b.x,b.y,T.r+20,-Math.PI/2,-Math.PI/2+TAU*Math.max(0,T.hp/T.hpMax));c.stroke();
  /* y su mirada: un ascua que late en el ojo tallado */
  if(!OPC.quieto){DERECHO();const y=py(b.y)-86,r=15+Math.sin(t*2.2)*4,q=c.createRadialGradient(b.x-10,y,0,b.x-10,y,r);q.addColorStop(0,"rgba(190,40,24,.55)");q.addColorStop(1,"rgba(190,40,24,0)");c.globalAlpha=1;c.fillStyle=q;c.fillRect(b.x-10-r,y-r,r*2,r*2)}}
 /* el Oficiante: el ojo de la tela, el hilo de ceniza y el ojo grande sobre el vecino */
 for(const b of est.borrados){if(b.muerto||!b.of||b.nace>0||b.of.fase===1||!seVe(b.x,b.y,300))continue;DERECHO();const im=I.oficiante;if(!im)continue;const x=ix(b),y=py(iy(b))+6,w=OFI*im.naturalWidth/im.naturalHeight,iz=b.dIz!==false,v=b.of.fase===2?b.of.v:null,ab=v?1-v.prog:b.of.fase===3?.12:1,ex=x+(iz?1:-1)*(ojoEn.x-.5)*w,ey=y-OFI*(.985-ojoEn.y);
  ojo_(X,ex,ey,25,ab);if(!v)continue;const vx=v.x,vy=py(v.y),al=ALTO[v.fig]||140;SUELO();c.strokeStyle=ROJO();c.lineWidth=3*g;c.globalAlpha=.75;c.setLineDash([9,8]);c.lineDashOffset=OPC.quieto?0:t*30;c.beginPath();c.arc(v.x,v.y,34,0,TAU);c.stroke();c.setLineDash([]);DERECHO();
  /* motas de ceniza que se le van al vecino hacia la tela */
  c.fillStyle="#2a2630";for(let i=0;i<16;i++){const p=OPC.quieto?i/16:(t*.55+i/16)%1,a=Math.sin(i*7.3)*22,px=vx+a*(1-p)+(ex-vx)*p,py2=vy-al*(.25+.55*((i*37%16)/16))*(1-p)+(ey-vy)*p-Math.sin(p*Math.PI)*34,s=2.6-1.4*p;c.globalAlpha=.75*Math.min(1,p*6,(1-p)*4);c.fillRect(px-s,py2-s*.7,s*2,s*1.4)}
  const by=vy-al-30;c.globalAlpha=.9;const q=c.createRadialGradient(vx,by,4,vx,by,56);q.addColorStop(0,"rgba(236,228,206,.95)");q.addColorStop(.6,"rgba(236,228,206,.6)");q.addColorStop(1,"rgba(236,228,206,0)");c.fillStyle=q;c.save();c.translate(vx,by);c.scale(1,.62);c.translate(-vx,-by);c.fillRect(vx-56,by-56,112,112);c.restore();ojo_(X,vx,by,74,ab)}
 /* quién quiere contar algo: su bocadillo con puntos suspensivos */
 for(const v of A.vec){if(v.estado==="perdido"||!seVe(v.x,v.y,220))continue;DERECHO();const y=py(v.y)-(ALTO[v.fig]||140)-10;if(v===A.cerca)continue;   /* a su lado, el botón de hablar (rt-ui.js) */if(v.nombre&&v.estado==="libre"&&!v.hablado)globo("Acércate…",v.x,y+(OPC.quieto?0:Math.sin(t*3)*3),1);else if(v.globo&&t>v.globo.t&&t<v.globo.t+v.globo.dura)globo(v.globo.txt,v.x,y,Math.min(1,(t-v.globo.t)*4,(v.globo.t+v.globo.dura-t)*2))}
 const S=A.ans;if(S.globo&&t>S.globo.t&&t<S.globo.t+S.globo.dura&&seVe(S.x,S.y,300)){DERECHO();globo(S.globo.txt,S.x,py(S.y)-ALTO.anselmo-10,Math.min(1,(S.globo.t+S.globo.dura-t)*2))}
 c.restore()}
return{ALTO,PIEZAS,FIGS,figura,alzado,gris,encima};
})();
