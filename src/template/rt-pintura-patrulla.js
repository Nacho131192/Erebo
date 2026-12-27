/* LA PATRULLA · pintura (2026-12-27). La lógica es de rt-patrulla.js (RTPT); aquí, cómo se ve: Ilmar Roca en el sitio del héroe, el cabo y el
   recluta en fila detrás, y el aro del sitio al que hay que ir. El color que se va y el blanco los pone estreno.js sobre el lienzo.
   LAS HOJAS (Nacho las aprobó en GIF el 27-12-2026) las monta tools/aldea/anima/patrulla.py y miran a la IZQUIERDA. Doce celdas cada una:
   0-3 quieto · 4-11 andando. Se pintan con la celda y la sombra de rt-pintura.js (X.P), como las de la aldea.
   API: RTPPT.HOJAS · PIEZAS · alzado(est,L,X) · encima(est,X) */
const RTPPT=(()=>{
const TAU=Math.PI*2,ci=(v,n)=>((Math.floor(v)%n)+n)%n;
const HOJAS={"ilmar-hoja":{cw:144,ch:267,x:81,y:260,alto:254,fila:6},"cabo-hoja":{cw:140,ch:268,x:79,y:263,alto:257,fila:6},"recluta-hoja":{cw:137,ch:266,x:76,y:262,alto:256,fila:6}},PIEZAS=Object.keys(HOJAS);
/* alto en pantalla (un vecino adulto mide de 96 a 106) y lo que avanza con cada dibujo del andar: así el pie no patina */
const ALTO={ilmar:106,cabo:108,recluta:100},PASO={ilmar:7.9,cabo:8.1,recluta:7.5};
/* qué celda toca: b lleva su reloj de pasos y hacia dónde mira (dEsp: 1 = a la derecha, espejada) */
function celda(b,f,v,t,dx){const dt=b.dT==null?0:Math.max(0,Math.min(.2,t-b.dT));b.dT=t;b.dV=(b.dV||0)+(v-(b.dV||0))*(1-Math.exp(-dt*9));b.dPaso=(b.dPaso||0)+v*dt;
 if(b.dEsp==null)b.dEsp=0;if(dx>.35)b.dEsp=1;else if(dx<-.35)b.dEsp=0;return b.dV>16?4+ci(b.dPaso/PASO[f],8):ci(t*2+(b.sem||0),4)}
/* Ilmar y los suyos entran en la cola de lo que se levanta, para que tapen y se dejen tapar */
function alzado(est,L,X){const A=est.patrulla,h=est.heroe,{P,py,t,seVe,hx,hy,alfa}=X,a=alfa==null?1:alfa;
 if(P.hay("ilmar-hoja")){const col=celda(h,"ilmar",Math.hypot(h.x-h.px,h.y-h.py)*30,t,h.x-h.px);L.push({y:hy,f:()=>P.celda("ilmar-hoja",col,hx,py(hy)+3,ALTO.ilmar,h.dEsp,null,0)})}
 for(const c of A.C){const k=c.id+"-hoja";if(c.a<=0||!P.hay(k)||!seVe(c.x,c.y,170))continue;const sp=Math.hypot(c.vx,c.vy),col=celda(c,c.id,sp,t,sp>10?c.vx/30:(h.x-c.x)/200),x=c.px+(c.x-c.px)*a,y=c.py+(c.y-c.py)*a;
  L.push({y,f:()=>P.celda(k,col,x,py(y)+3,ALTO[c.id],c.dEsp,c.a<1?Math.max(.03,c.a):null,0)})}}
/* el sitio al que hay que ir: un aro de tinta en el suelo, que gira despacio */
function encima(est,X){const m=RTPT.modelo(est);if(!m.marca)return;const{c,t,SUELO,DERECHO,OPC}=X;SUELO();c.save();c.strokeStyle="#7a1f14";c.lineWidth=OPC&&OPC.contraste?5:3.2;c.globalAlpha=(OPC&&OPC.contraste?.9:.6)+.18*Math.sin(t*3);c.setLineDash([16,12]);c.lineDashOffset=-t*22;
 c.beginPath();c.arc(m.x,m.y,m.r,0,TAU);c.stroke();c.restore();DERECHO()}
return{HOJAS,PIEZAS,ALTO,alzado,encima};
})();
