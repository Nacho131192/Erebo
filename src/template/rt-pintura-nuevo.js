/* MOTOR EN TIEMPO REAL · MARCAS DEL COMBATE ASISTIDO (2026-12-26). Solo dibujo; las reglas son de rt-nuevo.js.
   Lo que el jugador tiene que leer sin apartar la vista del héroe: el ritmo del golpe fuerte a sus pies, el premio de la esquiva justa, quién está a punto de
   pegar y por dónde, las marcas del quiebre y el disparo de los tiradores. Va por encima de las figuras porque los cuerpos tapaban los avisos del suelo.
   API: RTPN.marcas(est,PX), con PX = lo que le presta rt-pintura.js. */
const RTPN=(()=>{
const TAU=Math.PI*2,PAPEL="#f3ead6",TINTA="#1d150e",VIO="#6d55a3",ORO="#a0782a";
function marcas(est,X){const N=est.nuevo;if(!N)return;const{c,k,KY,ox,oy,t,py,ix,iy,SUELO,OPC}=X,h=est.heroe,ROJO=OPC.dalt?"#1f5fa8":"#c2281a",g=OPC.contraste?1.5:1,O=X.ojo;
 const en=(x,y,al)=>c.setTransform(k,0,0,k,x*k+ox,(py(y)-(al||0))*k+oy),dentro=(x,y)=>x>O.x0-160&&x<O.x0+O.vw+160&&y>O.y0-200&&y<O.y0+O.vh+260;
 const rombo=(x,r,lleno)=>{c.beginPath();c.moveTo(x,-r);c.lineTo(x+r,0);c.lineTo(x,r);c.lineTo(x-r,0);c.closePath();c.fillStyle=lleno||"rgba(243,234,214,.86)";c.fill();c.strokeStyle=TINTA;c.lineWidth=2;c.stroke()};
 c.save();c.lineCap="round";
 /* la ceniza que deja la esquiva (don «Estela ardiente») */
 if(N.zonas.length){SUELO();for(const z of N.zonas){const v=Math.min(1,z.t);c.globalAlpha=.32*v;c.fillStyle="#3a1a10";c.beginPath();c.arc(z.x,z.y,z.r,0,TAU);c.fill();c.globalAlpha=.55*v*(OPC.quieto?.7:.5+.5*Math.sin(t*11+z.x));c.fillStyle="#c0501a";c.beginPath();c.arc(z.x,z.y,z.r*.45,0,TAU);c.fill()}c.globalAlpha=1}
 /* el ritmo, a los pies: tantos rombos como golpes; con el último lleno, el siguiente golpe es el fuerte */
 const n=RTN.cada(est),listo=RTN.listo(est),hx=ix(h),hy=iy(h);
 if(listo){SUELO();c.strokeStyle="#4b3a6e";c.globalAlpha=OPC.quieto?.7:.55+.3*Math.sin(t*9);c.lineWidth=5*g;c.beginPath();c.arc(hx,hy,34,0,TAU);c.stroke();c.globalAlpha=1}
 if(h.justa){SUELO();c.strokeStyle=ORO;c.lineWidth=4*g;c.globalAlpha=.9;c.beginPath();c.arc(hx,hy,45,0,TAU);c.stroke();c.globalAlpha=1}
 en(hx,hy,-24);for(let i=0;i<n;i++)rombo((i-(n-1)/2)*15,i===n-1?7:5,i<h.ritmo||listo?VIO:null);
 /* el disparo de un tirador: un trazo de tinta que se deshace */
 for(const s of N.trazos){en(0,0,0);c.strokeStyle="#0f0c14";c.globalAlpha=s.v;c.lineWidth=13*s.v+2;c.beginPath();c.moveTo(s.x0,py(s.y0)-46);c.lineTo(s.x1,py(s.y1)-30);c.stroke();c.globalAlpha=1}
 /* quién va a pegar: el filo del golpe en rojo, creciendo, y una gota sobre su cabeza */
 for(const a of est.avisos){const e=a.de;if(!e||e.muerto||!dentro(a.x,a.y))continue;const p=1-Math.max(0,a.t)/a.dura;SUELO();c.strokeStyle=ROJO;c.globalAlpha=.45+.5*p;c.lineWidth=(3+4*p)*g;c.beginPath();
  if(a.forma==="raya"){const ux=Math.cos(a.ang),uy=Math.sin(a.ang),L=a.largo*p,w=a.ancho/2;for(const s of[-1,1]){c.moveTo(a.x-uy*w*s,a.y+ux*w*s);c.lineTo(a.x-uy*w*s+ux*L,a.y+ux*w*s+uy*L)}}
  else if(a.forma==="circulo")c.arc(a.x,a.y,a.r,-Math.PI/2,-Math.PI/2+TAU*p);else c.arc(a.x,a.y,a.r,a.ang-a.medio*p,a.ang+a.medio*p);c.stroke();
  const z=(.8+.5*p)*g;en(ix(e),iy(e),86*(e.esc||1));c.scale(z,z);c.globalAlpha=1;c.fillStyle=ROJO;c.strokeStyle=PAPEL;c.lineWidth=2.5;c.beginPath();c.moveTo(0,8);c.quadraticCurveTo(-8,-1,-6,-7);c.arc(0,-8,6.2,Math.PI*.95,Math.PI*2.05);c.quadraticCurveTo(8,-1,0,8);c.closePath();c.stroke();c.fill()}
 /* las marcas del quiebre y lo que le queda de estar vendido */
 for(const e of est.borrados){if(e.muerto||e.nace>0)continue;const Q=RTN.quiebreDe(e);if(!Q||!dentro(e.x,e.y))continue;const x=ix(e),y=iy(e);
  if(e.roto>0){SUELO();c.strokeStyle=ORO;c.lineWidth=6*g;c.globalAlpha=.9;c.beginPath();c.arc(x,y,e.r+20,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,e.roto/(e.rotoDe||Q[1])));c.stroke();c.globalAlpha=1}
  en(x,y,e.jefe?212:104*(e.esc||1));for(let i=0;i<Q[0];i++)rombo((i-(Q[0]-1)/2)*17,6,e.roto>0?"#d9b86c":i<(e.marcas||0)?ROJO:null)}
 c.restore()}
return{marcas};
})();
