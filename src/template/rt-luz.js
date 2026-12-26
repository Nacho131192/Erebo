/* MOTOR EN TIEMPO REAL · LUZ Y AMBIENTE (2026-12-26). Todo DE LA CASA. Solo dibujo.
   Lo que separa un tablero de un sitio: una luz de color por ambientación, penumbra en las zonas sombrías con la luz abriéndose alrededor del héroe y de
   los fuegos, bruma que se arrastra y algo flotando en el aire (ceniza, hojas, nieve, polen). La bruma es una lámina pintada (ef-bruma); lo que flota
   son motas. Lo llama rt-pintura.js al final, por encima de las figuras y por debajo del borde oscuro.
   COSTE: la penumbra se pinta a un sexto del tamaño y se estira; las motas no guardan estado (su sitio sale del reloj). Si el equipo no llega a unas 42
   imágenes por segundo durante dos segundos, baja un escalón sola (calidad 2 -> 1 -> 0) y no vuelve a subir en esa partida.
   Opciones: «Luces y ambiente» (opc.luces) y «Reducir movimiento» (opc.quieto: ni latidos ni nada flotando).
   API: RTL.pinta(est,PX) · RTL.opciones({luces}) · RTL.calidad() · RTL.reinicia() */
const RTL=(()=>{
const TAU=Math.PI*2,hz=n=>{n=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);n^=n>>>13;n=Math.imul(n,0xc2b2ae35);n^=n>>>16;return(n>>>0)/4294967296};
/* tinte: se multiplica sobre todo · noche: cuánto oscurece lejos de las luces · bruma: cuánta · aire: qué flota y cuánto */
const AMB={"Tierra seca":{tinte:"#fff1d6",noche:0,bruma:0,aire:["polvo",22]},"Otoño":{tinte:"#ffe9c8",noche:.06,bruma:0,aire:["hoja",20]},
 "Helada":{tinte:"#dde8f8",noche:.08,bruma:.18,aire:["nieve",46]},"Ciénaga sombría":{tinte:"#c4c9de",noche:.46,bruma:.42,aire:["ceniza",34]},
 "Campo verde":{tinte:"#fbfbe6",noche:0,bruma:0,aire:["polen",22]},"Verde y ocre":{tinte:"#fff3d2",noche:.05,bruma:0,aire:["hoja",16]},
 "Ceniza Mansa":{tinte:"#fff0d8",noche:.1,bruma:.1,aire:["ceniza",26]},
 "Otoño apagado":{tinte:"#e6dfd2",noche:.2,bruma:.16,aire:["ceniza",16]}},
 NADA={tinte:"",noche:0,bruma:0,aire:["polvo",14]},BRECHA={tinte:"#d3cfe2",noche:.36,bruma:.22,aire:["ceniza",30]};
const FUEGO={hoguera:260,"hoguera-viva":270,brasero:210,campamento:200,"farol-piedra":170,herreria:200,"campamento-cartografos":200};
let OP={luces:true},Q=2,ms=16,malas=0,prev=0,cv2=null,estF=null,F=[];
const deQue=m=>m.brecha?BRECHA:AMB[m.suelo&&m.suelo.ambiente]||NADA;
/* los fuegos del mapa, una vez por partida (y las hogueras de aviso que se van encendiendo) */
function fuegos(est){if(estF!==est){estF=est;F=[];for(const o of est.deco||[])if(FUEGO[o.pieza])F.push({x:o.x,y:o.y,r:FUEGO[o.pieza]})}
 const L=F.slice();for(const o of est.obj?est.obj.L:[]){const d=o.d;if(d.piezaHecha&&FUEGO[d.piezaHecha]&&o.cog)d.puntos.forEach((p,i)=>{if(o.cog[i])L.push({x:p[0],y:p[1],r:FUEGO[d.piezaHecha]})})}return L}
function mide(){const n=performance.now(),d=n-prev;prev=n;if(d<=0||d>250)return;ms+=(d-ms)*.05;malas=ms>24?malas+1:0;if(malas>84&&Q>0){Q--;malas=0;ms=16}}
const cerca=(o,p,m)=>p.x>o.x0-m&&p.x<o.x0+o.vw+m&&p.y>o.y0-m/.62&&p.y<o.y0+o.vh+m/.62;
/* la penumbra: un lienzo pequeño, oscuro, con agujeros de luz */
function penumbra(X,fz,luces,color){const{c,cv,k,ox,oy,py,t,OPC}=X,e=6,w=Math.ceil(cv.width/e),h=Math.ceil(cv.height/e);if(!cv2||cv2.width!==w||cv2.height!==h){cv2=document.createElement("canvas");cv2.width=w;cv2.height=h}
 const g=cv2.getContext("2d");g.globalCompositeOperation="source-over";g.clearRect(0,0,w,h);g.fillStyle="rgba("+color+","+fz+")";g.fillRect(0,0,w,h);g.globalCompositeOperation="destination-out";
 for(const l of luces){const x=(l.x*k+ox)/e,y=((py(l.y)-(l.alto||0))*k+oy)/e,r=l.r*(OPC.quieto?1:1+Math.sin(t*(l.fuego?8:1.3)+l.x)*(l.fuego?.045:.02))*k/e,q=g.createRadialGradient(x,y,r*.12,x,y,r);q.addColorStop(0,"rgba(0,0,0,"+(l.a||1)+")");q.addColorStop(.55,"rgba(0,0,0,"+(l.a||1)*.55+")");q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
 c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=true;c.drawImage(cv2,0,0,cv.width,cv.height)}
/* el calor de un fuego, sumado a lo pintado */
function calor(X,l,a){const{c,py,t,OPC,DERECHO}=X;DERECHO();const y=py(l.y)-26,r=l.r*(OPC.quieto?.72:.72+Math.sin(t*9+l.x)*.03),g=c.createRadialGradient(l.x,y,0,l.x,y,r);g.addColorStop(0,"rgba(255,170,80,"+a+")");g.addColorStop(.4,"rgba(236,120,46,"+a*.34+")");g.addColorStop(1,"rgba(220,96,40,0)");
 c.save();c.globalCompositeOperation="lighter";c.fillStyle=g;c.fillRect(l.x-r,y-r,r*2,r*2);c.restore()}
/* bruma pintada que se arrastra a ras de suelo */
function bruma(X,f){const{c,cv,ojo,t,I,k,ox,oy,py}=X;if(!I.bruma)return;const im=I.bruma,W=2400;c.setTransform(1,0,0,1,0,0);c.save();
 for(let i=0;i<6;i++){const v=7+hz(i*7)*9,w=(620+hz(i*13)*520)*k,h=w*.3;let x=((hz(i*31)*W+t*v-ojo.x0)%W+W)%W-W*.25,y=ojo.y0+((hz(i*17)*1600-ojo.y0*.98)%1600+1600)%1600*(ojo.vh+300)/1600-150;
  c.globalAlpha=f*(.5+.5*hz(i*5));c.drawImage(im,x*k,py(y)*k+oy-h/2,w,h)}c.restore()}
/* lo que flota: cada mota sale del reloj y de su número, así que no hay nada que guardar ni que mover */
function aire(X,que,n){const{c,cv,ojo,t,k,dpr}=X,W=cv.width,H=cv.height,T={ceniza:[14,24,9],hoja:[34,40,16],nieve:[16,52,14],polen:[9,-7,12],polvo:[20,5,8]}[que];if(!T)return;c.setTransform(1,0,0,1,0,0);c.save();
 for(let i=0;i<n;i++){const a=hz(i*3+1),b=hz(i*5+2),z=.55+hz(i*7+3)*.8,s=Math.sin(t*(.5+a)+i),x=(((a*W*1.7+(t*T[0]*z+s*T[2]-ojo.x0*z*.8)*k)%(W+80))+W+80)%(W+80)-40,y=(((b*H*1.9+(t*T[1]*z-ojo.y0*.62*z*.8)*k)%(H+80))+H+80)%(H+80)-40;
  c.save();c.translate(x,y);c.scale(dpr*z,dpr*z);
  if(que==="ceniza"){c.rotate(t*(a-.5)*2+i);c.globalAlpha=.34;c.fillStyle="#17131b";c.beginPath();c.moveTo(-3,-1);c.lineTo(1,-3);c.lineTo(3.4,.6);c.lineTo(-.6,2.6);c.closePath();c.fill()}
  else if(que==="hoja"){c.rotate(t*(1+a)+i);c.scale(1,.35+.65*Math.abs(Math.sin(t*1.6+i)));c.globalAlpha=.62;c.fillStyle=["#a4552a","#b98236","#7d5a2c"][i%3];c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(0,-4.6,6.4,0);c.quadraticCurveTo(0,4.6,-6,0);c.fill();c.globalAlpha=.5;c.strokeStyle="#2b1d12";c.lineWidth=.8;c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.stroke()}
  else if(que==="nieve"){c.globalAlpha=.75;c.fillStyle="#f7f9ff";c.beginPath();c.arc(0,0,1.5+a*1.3,0,TAU);c.fill()}
  else if(que==="polen"){c.globalAlpha=.35+.3*s;c.fillStyle="#fff3b8";c.beginPath();c.arc(0,0,1.5+a,0,TAU);c.fill()}
  else{c.globalAlpha=.24;c.fillStyle="#6b5636";c.beginPath();c.arc(0,0,1+a*1.2,0,TAU);c.fill()}
  c.restore()}c.restore()}
function pinta(est,X){mide();if(!OP.luces||Q<=0)return;const{c,cv,ojo,OPC}=X,A=deQue(est.mapa),L=fuegos(est).filter(p=>cerca(ojo,p,p.r)),h=est.heroe;
 if(A.tinte){c.setTransform(1,0,0,1,0,0);c.save();c.globalCompositeOperation="multiply";c.globalAlpha=OPC.contraste?.4:1;c.fillStyle=A.tinte;c.fillRect(0,0,cv.width,cv.height);c.restore()}
 if(Q>1&&A.bruma&&!OPC.quieto)bruma(X,A.bruma*.5);
 const noche=OPC.contraste?A.noche*.4:A.noche;if(noche>.03){const luces=[{x:X.ix(h),y:X.iy(h),r:470,alto:40,a:.96}].concat(L.map(l=>({x:l.x,y:l.y,r:l.r*1.35,alto:24,a:.95,fuego:1})));
  if(est.jefe&&est.jefe.e&&cerca(ojo,est.jefe.e,200))luces.push({x:X.ix(est.jefe.e),y:X.iy(est.jefe.e),r:260,alto:80,a:.7});penumbra(X,noche,luces,"17,14,32")}
 if(!est.mapa.brecha)for(const l of L)calor(X,l,.2+noche*.55);   /* la Brecha ya pinta los suyos (rt-pintura-brecha.js) */
 if(Q>1&&!OPC.quieto)aire(X,A.aire[0],A.aire[1])}
return{pinta,opciones:o=>Object.assign(OP,o),calidad:()=>Q,reinicia(){Q=2;ms=16;malas=0;prev=performance.now();estF=null}};
})();
