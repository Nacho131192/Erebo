/* MOTOR EN TIEMPO REAL · CÓMO SE VEN LOS TRES BORRADOS NUEVOS (2026-12-26). Solo dibujo; las reglas son de rt-especiales.js.
   Las hojas las monta tools/enemigos/ y miran todas a la IZQUIERDA. Celdas:
     lamento-hoja   0-7 flota · 8 abre los brazos · 9-16 canta · 17-23 se deshace
     jinete-hoja    0-7 galopa · 8-15 al paso · 16-21 quieto · 22-25 escarba y se prepara · 26 se estrella · 27 se dobla · 28-29 aturdido
     espectro-hoja  0-7 acecha · 8-14 se hunde (al revés, sale) · 15-20 la mancha · 21-23 golpea · 24 se recoge
   API: RTPE.HOJAS · RTPE.figura(est,b,x,y,t,al,P) · RTPE.mancha(b) · RTPE.muerte(f,x,y,P) · RTPE.marcas(est,PX) */
const RTPE=(()=>{
const HOJAS={"lamento-hoja":{cw:313,ch:420,x:141,y:381,alto:320,fila:8},"jinete-hoja":{cw:609,ch:396,x:363,y:387,alto:359,fila:6},"espectro-hoja":{cw:417,ch:334,x:192,y:306,alto:308,fila:5}};
const GALOPE=44,PASO=7,VIO="#6d55a3",TAU=Math.PI*2,ci=(v,n)=>((Math.floor(v)%n)+n)%n;
/* la mancha del Espectro va por debajo de todo lo que se levanta */
const mancha=b=>b.tipo==="espectro"&&b.fase===2;
function lamento(b,t){if(b.canta>0){const D=RTR.NUEVO.trio.lamento.dura;return b.canta>D-.16||b.canta<.16?8:9+ci(t*9,8)}return ci(t*8+b.sem,8)}
function jinete(b,t){if(b.roto>0){const s=(b.rotoDe||3)-b.roto;return s<.15?26:s<.32?27:28+ci(t*2.8,2)}
 if(b.prep>0){const D=RTR.NUEVO.trio.jinete.aviso,u=1-b.prep/D;return u<.12?22:u>.86?25:23+ci(t*7,2)}
 if(b.fase===2||b.fase===3)return ci(b.dPaso/GALOPE,8);return b.dV>14?8+ci(b.dPaso/PASO,8):16+ci(t*6+b.sem,6)}
function espectro(b,t,est){const C=RTR.NUEVO.trio.espectro;
 if(b.fase==null&&b.nace>0)return 8+Math.min(6,Math.round((b.brote||0)*6));if(b.fase===2)return 15+ci(t*8,6);
 if(b.fase===1)return 8+Math.min(6,Math.floor((1-b.tf/C.hunde)*7));
 if(b.fase===3&&b.prep>0){const u=(1-b.prep/C.aviso)/.3;return u<1?14-Math.min(6,Math.floor(u*7)):8}
 if(b.fase===4&&b.tajo!=null){const s=est.t-b.tajo;if(s<.1)return 21;if(s<.22)return 22;if(s<.46)return 23;if(s<.85)return 24}
 return ci(t*8+b.sem,8)}
/* P: {celda, hay} de rt-pintura.js. Devuelve true si lo ha pintado (si su hoja aún no está, que lo pinte como un Borrado) */
function figura(est,b,x,y,t,al,P){const hoja=b.tipo+"-hoja";if(!HOJAS[hoja]||!P.hay(hoja))return false;const h=est.heroe,v=Math.hypot(b.x-b.px,b.y-b.py)*30,dt=b.dT==null?0:Math.max(0,Math.min(.2,t-b.dT));b.dT=t;
 b.dV=(b.dV||0)+(v-(b.dV||0))*(1-Math.exp(-dt*8));b.dPaso=(b.dPaso||b.sem)+v*dt;
 const va=b.tipo==="jinete"&&!(b.fase===0&&b.dV<14)&&!b.dormido,cx=va?Math.cos(b.ang):(h.x-b.x)/(Math.hypot(h.x-b.x,h.y-b.y)||1);if(b.dEsp==null)b.dEsp=cx>0?1:0;if(cx>.22)b.dEsp=1;else if(cx<-.22)b.dEsp=0;
 const col=b.dCol=b.tipo==="lamento"?lamento(b,t):b.tipo==="jinete"?jinete(b,t):espectro(b,t,est),br=b.tipo!=="espectro"&&b.brote>0?Math.max(.05,1-b.brote):null;
 P.celda(hoja,col,x,y,mancha(b)?al*1.7:al,b.dEsp,br,b.gol,mancha(b)||b.tipo==="espectro"&&col===14);return true}
/* al deshacerse: la Viuda se derrite; el pozo del Espectro se cierra mientras él se deshace como los demás. Devuelve true si no hace falta lo de siempre */
function muerte(f,x,y,P,al){const p=1-Math.max(0,f.v);if(f.de==="lamento"&&P.hay("lamento-hoja")){const c=Math.min(6,Math.floor(p*7.6)),esp=Math.cos(f.ang||0)<0?0:1;if(p<.97)P.celda("lamento-hoja",17+c,x,y,al,esp,null,0,c>0);return true}
 if(f.de==="espectro"&&P.hay("espectro-hoja")){if(p<.6)P.celda("espectro-hoja",12+Math.min(2,Math.floor(p*5)),x,y,al,0,p>.4?1-(p-.4)*5:null,0,true)}return false}
/* el círculo del canto y a quién protege; y dónde acabaría la carga del Jinete */
function marcas(est,X){if(!est.nuevo)return;const{c,t,ix,iy,SUELO,OPC}=X,g=OPC.contraste?1.5:1,O=X.ojo,C=RTR.NUEVO.trio,cerca=(x,y,m)=>x>O.x0-m&&x<O.x0+O.vw+m&&y>O.y0-m&&y<O.y0+O.vh+m;c.save();c.lineCap="round";
 for(const b of est.borrados){if(b.muerto)continue;
  if(b.tipo==="lamento"&&b.canta>0&&cerca(b.x,b.y,C.lamento.r)){const x=ix(b),y=iy(b),en=Math.min(1,(C.lamento.dura-b.canta)*3,b.canta*3);SUELO();c.strokeStyle=VIO;c.lineWidth=3.5*g;c.globalAlpha=.55*en;c.setLineDash([18,13]);c.lineDashOffset=OPC.quieto?0:-t*26;c.beginPath();c.arc(x,y,C.lamento.r,0,TAU);c.stroke();c.setLineDash([]);
   if(!OPC.quieto)for(let i=0;i<2;i++){const p=(t*.45+i*.5)%1;c.globalAlpha=.4*en*(1-p);c.lineWidth=5*g*(1-p)+1;c.beginPath();c.arc(x,y,30+(C.lamento.r-30)*p,0,TAU);c.stroke()}}
  if(b.canto>est.t&&!(b.nace>0)&&cerca(b.x,b.y,60)){SUELO();c.strokeStyle=VIO;c.globalAlpha=.85;c.lineWidth=4*g;c.beginPath();c.arc(ix(b),iy(b),b.r+9,0,TAU);c.stroke()}
  if(b.tipo==="espectro"&&b.fase===2&&cerca(b.x,b.y,80)&&!OPC.quieto){SUELO();c.strokeStyle="#1d1a24";for(let i=0;i<2;i++){const p=(t*1.3+i*.5)%1;c.globalAlpha=.5*(1-p);c.lineWidth=3*g;c.beginPath();c.arc(ix(b),iy(b),34+p*40,0,TAU);c.stroke()}}}
 for(const a of est.avisos)if(a.muro&&a.de&&!a.de.muerto){const L=a.largo-9,X1=a.x+Math.cos(a.ang)*L,Y1=a.y+Math.sin(a.ang)*L,q=a.ancho*.62;SUELO();c.beginPath();c.moveTo(X1-Math.sin(a.ang)*q,Y1+Math.cos(a.ang)*q);c.lineTo(X1+Math.sin(a.ang)*q,Y1-Math.cos(a.ang)*q);c.globalAlpha=.9;c.strokeStyle="#1d150e";c.lineWidth=20*g;c.stroke();c.globalAlpha=OPC.quieto?1:.75+.25*Math.sin(t*12);c.strokeStyle="#e8bf52";c.lineWidth=12*g;c.stroke()}   /* la barra dorada: ahí se estrella */
 c.restore()}
return{HOJAS,figura,mancha,muerte,marcas};
})();
