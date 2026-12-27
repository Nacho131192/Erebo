/* MOTOR EN TIEMPO REAL · CÓMO SE VE EL PREGONERO (misión 3, 2026-12-27). Solo dibujo; las reglas son de rt-pregonero.js. Nacho aprobó sus figuras en GIF.
   LA HOJA (tools/aldea/anima/pregonero.py) mira a la IZQUIERDA y es solo el cuerpo. Celdas: 0-3 quieto · 4-11 tira de la cadena · 12-13 coge aire ·
     14-15 grita · 16-17 alza la campana · 18-19 la estrella · 20-23 la hace girar · 24-25 llama a los suyos · 26-27 se tapa los oídos · 28-29 sin voz ·
     30-31 de rodillas · 32-33 sentado en el pozo.
   LA CAMPANA y LA CADENA van aparte: una sola pintura cada una, así que nunca cambian de tamaño, y están donde dice la regla (est.jefe.cam). La cadena
     sale del puño (MANO: dónde lo tiene en cada celda, desde los pies y en unidades de lámina), cuelga lo que le sobra y se apoya en el suelo.
   API: RTPP.HOJAS · PIEZAS · figura(est,b,x,y,t,P) · alzado(est,L,X) · suelo(est,X) · encima(est,X) */
const RTPP=(()=>{
const TAU=Math.PI*2,ci=(v,n)=>((Math.floor(v)%n)+n)%n,AL=178,CA=61,PASO=15,K=AL/880,HO="pregonero-hoja";
const HOJAS={"pregonero-hoja":{cw:317,ch:436,x:161,y:418,alto:392,fila:7}},PIEZAS=[HO,"campana-pregonero","eslabon-1","eslabon-2"];
const MANO=[[121,-352],[123,-353],[123,-352],[121,-350],[-160,-558,8,-777],[-160,-553,8,-772],[-160,-575,8,-794],[-160,-576,8,-795],[-160,-558,8,-777],[-160,-553,8,-772],[-160,-575,8,-794],[-160,-576,8,-795],[106,-380],[113,-388],[288,-470],[294,-473],[-41,-867,64,-865],[-51,-884,54,-882],[-282,-108],[-282,-110],[-104,-890],[-123,-896],[-142,-890],[-123,-884],[170,-350],[172,-352],[],[],[],[],[],[],[],[]];
const mano=(col,x,y,esp,q)=>{const m=MANO[col],i=(q||0)*2;return m&&m.length>i?[x+m[i]*K*(esp?-1:1),y+m[i+1]*K]:null};
function lado(b,cx,m){if(b.dEsp==null)b.dEsp=cx>0?1:0;if(cx>m)b.dEsp=1;else if(cx<-m)b.dEsp=0;return b.dEsp}
function anda(b,v,t){const dt=b.dT==null?0:Math.max(0,Math.min(.2,t-b.dT));b.dT=t;b.dV=(b.dV||0)+(v-(b.dV||0))*(1-Math.exp(-dt*8));b.dPaso=(b.dPaso||0)+v*dt;return b.dV>14?4+ci(b.dPaso/PASO,8):-1}
function pose(B,b,t){if(B.sinVoz>0)return 28+ci(t*3,2);if(b.roto>0)return 30+ci(t*1.6,2);const a=B.ac;if(!a)return-1;const u=1-Math.max(0,a.t)/a.dura;
 switch(a.que){case"sale":case"venid":return 24+ci(t*4,2);case"pregon":return u<.4?12:13;case"grita":case"calla":return 14+ci(t*12,2);case"rodillas":return u<.12?0:16+ci(t*5,2);case"golpe":return u<.12?18:19;
  case"campanazo":return 20+ci(t*2,2);case"giro":return 20+ci(a.ang/TAU*4,4);case"silencio":return u<.5?26+ci(t*5,2):u<.78?12:13;case"cortado":return 26}return-1}
function figura(est,b,x,y,t,P){const B=est.jefe;if(!B||!B.propio||!P.hay(HO))return null;return()=>{const h=est.heroe,v=Math.hypot(b.x-b.px,b.y-b.py)*30,p=anda(b,v,t),q=pose(B,b,t),a=B.ac,cx=a&&a.ang!=null&&a.que!=="giro"?Math.cos(a.ang):a?0:p>=0?Math.cos(b.ang):(h.x-b.x)/70;
  b.dCol=q>=0?q:p>=0?p:ci(t*2.2,4);const esp=lado(b,cx,.2);P.celda(HO,b.dCol,x,y,AL,esp,null,b.gol);b.dSil=[HO,b.dCol,x,y,AL,esp]}}
/* ---------- la campana y su cadena ---------- */
const punta=(x,y,z,g)=>[x+Math.sin(g)*CA*.95,y-z-Math.cos(g)*CA*.95];
function campana(X,x,y,z,g){const c=X.c,I=X.I["campana-pregonero"];if(!I)return;const w=CA*I.naturalWidth/I.naturalHeight;if(z<1&&Math.abs(g)<.05){X.P.pieza("campana-pregonero",x,y,w,.97);return}
 c.save();c.globalAlpha=Math.max(.12,.34-z/700);c.fillStyle="#161c27";c.beginPath();c.ellipse(x+3,y,w*.52*(1-z/700),w*.2*(1-z/700),0,0,TAU);c.fill();c.restore();c.save();c.translate(x,y-z);c.rotate(g);c.drawImage(I,-w/2,-CA,w,CA);c.restore()}
/* P: puntos por los que pasa; el último tramo cuelga lo que le sobre hasta «largo» y no baja de «suelo» */
function cadena(X,P,largo,suelo){const c=X.c,A=X.I["eslabon-1"],E=X.I["eslabon-2"];if(!A||!E)return;const L=[P[0]],k=.225;for(let n=1;n<P.length;n++){const a=P[n-1],b=P[n],d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=n===P.length-1,sg=u&&largo>d?Math.sqrt((largo-d)*d*.375):0;for(let i=1;i<=24;i++){const q=i/24,y=a[1]+(b[1]-a[1])*q+4*sg*q*(1-q);L.push([a[0]+(b[0]-a[0])*q,u&&suelo!=null?Math.min(y,suelo):y])}}
 const Q=[],paso=345/2*.24*k;let s=0,pr=paso/2;for(let n=1;n<L.length;n++){const a=L[n-1],b=L[n],d=Math.hypot(b[0]-a[0],b[1]-a[1]);while(d&&s+d>=pr){const q=(pr-s)/d;Q.push([a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,Math.atan2(b[1]-a[1],b[0]-a[0])]);pr+=paso;if(Q.length>90)break}s+=d}
 for(const v of[0,1])for(let i=v;i<Q.length;i+=2){const I=v?E:A,w=I.naturalWidth*k,h=I.naturalHeight*k;c.save();c.translate(Q[i][0],Q[i][1]);c.rotate(Q[i][2]);c.drawImage(I,-w/2,-h/2,w,h);c.restore()}}
function alzado(est,L,X){const B=est.jefe;if(!B||!B.propio||!X.P.hay(HO))return;const{py,t,seVe,P}=X,m=B.cam,al=X.alfa==null?1:X.alfa,e=B.estado==="ido"?B.fin:B.e;if(!e||!seVe(e.x,e.y,480))return;
 const pr=(k,d)=>d==null?m[k]:d+(m[k]-d)*al,ex=e.px!=null&&B.estado!=="ido"?X.ix(e):e.x,ey=B.estado!=="ido"?X.iy(e):e.y,x=ex,y=py(ey),cx=pr("x",m.px),cyM=pr("y",m.py),z=pr("z",m.pz),cy=py(cyM),a=B.ac;
 if(B.estado==="ido"){const p=anda(e,Math.hypot(e.vx,e.vy),t),col=e.fase===0?28+ci(t*3,2):e.fase<2?30+ci(t*1.2,2):e.fase===2?Math.max(4,p):32+ci(t*.7,2);e.dCol=col;lado(e,e.fase===3?-1:Math.cos(e.ang),.2);L.push({y:e.y+(e.fase===3?60:0),f:()=>P.celda(HO,col,x,y,AL,e.dEsp,null,0)})}
 const en=()=>{const col=e.dCol||0,esp=e.dEsp||0,giro=a&&a.que==="giro",alta=col===16||col===17;let g=-m.lado*.72*(m.g||0),M=null;
  if(giro||z>4&&!alta){M=mano(col,x,y,esp)||[x,y-120];g=Math.atan2(M[0]-cx,-(M[1]-(cy-z-CA/2)))*Math.min(1,z/20)}
  return{col,esp,alta,g,M,R:null}};
 const atras=a&&(a.que==="giro"&&m.y<e.y||a.que==="rodillas");
 /* la estela del giro */
 if(a&&a.que==="giro")L.push({y:atras?e.y-2:e.y+1,f:()=>{const c=X.c,r=Math.hypot(m.x-e.x,m.y-e.y);if(r<90)return;c.save();c.lineCap="round";c.strokeStyle="#3c3028";for(let i=0;i<8;i++){const q=a.ang-.13*(i+1);if((Math.sin(q)<0)!==(Math.sin(a.ang)<0))break;c.globalAlpha=.34*(1-i/8);c.lineWidth=30-3*i;c.beginPath();c.ellipse(x,y-z-24,r,r*(py(1)-py(0)),0,q-.14,q+.02);c.stroke()}c.restore()}});
 L.push({y:atras?e.y-1:Math.max(cyM,z>4?e.y+1:0),f:()=>{const q=en();campana(X,cx,cy,z,q.g)}});
 L.push({y:atras?e.y-.5:Math.max(e.y+.5,e.y+(e.fase===3?61:0)),f:()=>{const q=en(),{col,esp}=q,R=punta(cx,cy,z,q.g),s=esp?-1:1;
  if(q.alta){cadena(X,[R,[R[0]+20*s,R[1]+24],[x+42*s,y-60]],150);return}
  if(col>=4&&col<=11){const A=mano(col,x,y,esp),H=mano(col,x,y,esp,1);cadena(X,[A,H,R],Math.hypot(R[0]-H[0],R[1]-H[1])+3,cy);return}
  if(col>=26){const d=cx>x?1:-1,l=Math.min(74,Math.abs(cx-x)*.7+18);cadena(X,[[cx-d*l,cy+2],[cx-d*l*.55,cy+6],R],70,cy+7);return}
  let M=mano(col,x,y,esp);if(col<4&&(cx>x)===!!esp)M=[x-140*K*s,y-360*K];if(M)cadena(X,[M,R],a&&a.que==="giro"?0:128,Math.max(cy,y)+5)}})}
/* ---------- en el suelo: el anillo de «¡De rodillas!» y el cerco de «¡Silencio!» ---------- */
function aro(c,x,y,r,g,color,al){c.fillStyle=color;c.globalAlpha=al;c.beginPath();const n=150;for(let i=0;i<=n;i++){const a=i/n*TAU,w=g*(1+.2*Math.sin(a*11+r*.03)+.1*Math.sin(a*29));c.lineTo(x+Math.cos(a)*(r+w/2),y+Math.sin(a)*(r+w/2))}for(let i=n;i>=0;i--){const a=i/n*TAU,w=g*(1+.2*Math.sin(a*7-r*.02)+.1*Math.sin(a*23));c.lineTo(x+Math.cos(a)*(r-w/2),y+Math.sin(a)*(r-w/2))}c.fill()}
function suelo(est,X){const B=est.jefe;if(!B||!B.propio||B.estado!=="lucha")return;const c=X.c,J=B.J.rodillas;c.save();for(const a of B.an){if(a.t>0)continue;const u=(a.r-J.r*.6)/(J.hasta-J.r*.6),v=Math.min(1,(1-u)*3);aro(c,a.x,a.y,a.r,20-7*u,"#17131b",.85*v);aro(c,a.x,a.y,a.r+3,5,"#b8382a",.9*v)}
 if(B.ac&&B.ac.que==="silencio"){const u=1-B.ac.t/B.ac.dura,x=X.ix(B.e),y=X.iy(B.e);c.strokeStyle="#c9973a";c.lineWidth=5;c.globalAlpha=.9;c.setLineDash([16,11]);c.beginPath();c.arc(x,y,240-170*u,0,TAU);c.stroke();c.setLineDash([]);c.globalAlpha=.16+.2*u;c.fillStyle="#17131b";c.beginPath();c.arc(x,y,240-170*u,0,TAU);c.fill()}
 c.restore()}
/* ---------- por encima: el grito, las notas de la nana y lo que dice ---------- */
function nota(c,x,y,al,k){c.globalAlpha=al;for(const[f,e]of[["#3c280e",1.7],["#c98f2c",0]]){c.fillStyle=c.strokeStyle=f;c.beginPath();c.ellipse(x,y,(5+e)*k,(3.7+e)*k,-.3,0,TAU);c.fill();c.lineWidth=(2+e)*k;c.beginPath();c.moveTo(x+4*k,y);c.lineTo(x+4*k,y-17*k);c.lineTo(x+11*k,y-11*k);c.stroke()}}
function encima(est,X){const B=est.jefe;if(!B||!B.propio||!B.e)return;const{c,t,py,ix,iy,OPC,DERECHO,seVe,globo}=X,e=B.e,x=ix(e),y=py(iy(e)),a=B.ac;c.save();DERECHO();c.lineCap="round";c.lineJoin="round";
 if(B.estado==="lucha"){
  /* el grito: pinceladas que salen de la boca hacia donde grita (o en redondo, si es para callar la nana) */
  if(a&&(a.que==="grita"||a.que==="calla")){const s=e.dEsp?1:-1,bx=x+s*44,by=y-132,g=a.que==="grita"?a.ang:0,md=a.que==="grita"?.52:Math.PI,R=a.que==="grita"?B.J.pregon.r:300;c.fillStyle="#17131b";
   for(let i=0;i<5;i++){const u=((1-a.t/a.dura)*1.5-i*.16);if(u<=0||u>=1)continue;const r=26+R*u,w=5+13*u;c.globalAlpha=.85*Math.pow(1-u,.6);c.beginPath();const n=md>3?96:26,q=(j,d)=>{const f=j/n,an=g-md+2*md*f,l=md>3?w*.7:w*Math.pow(Math.sin(Math.PI*f),.6)*(1+.25*Math.sin(j*2.9+i)),rr=r+d*l/2;c.lineTo((md>3?x:bx)+Math.cos(an)*rr,by+(py(1)-py(0))*Math.sin(an)*rr+84*u*(md>3?.7:1))};for(let j=0;j<=n;j++)q(j,1);for(let j=n;j>=0;j--)q(j,-1);c.fill()}}
  /* la nana: suben notas de cada vecino que canta */
  const C=RTPR.canto(est);if(C&&est.aldea){const fu=B.sinVoz>0?1:.45+.55*B.nana;est.aldea.vec.forEach((v,i)=>{if(v.nombre||v.estado==="perdido"||!seVe(v.x,v.y,160))return;const n=B.sinVoz>0?3:2;for(let j=0;j<n;j++){const u=OPC.quieto?.4+.2*j:(t*.34+i*.37+j/n)%1;nota(c,v.x+(x-v.x)*u*.3+Math.sin(u*8+i)*8,py(v.y)-92-u*74,fu*Math.min(1,u*5,(1-u)*3),.95+.2*((i+j)%3))}})}
  if(B.sinVoz>0&&!OPC.quieto)for(let j=0;j<7;j++){const an=t*1.1+j*TAU/7,u=(t*.5+j*.31)%1;nota(c,x+Math.cos(an)*(74-18*u),y-60-u*110+Math.sin(an)*12,Math.min(1,u*5,(1-u)*3),1.15)}}
 const G=B.globo;if(G&&t<G.t+G.dura&&B.estado==="lucha")globo(G.txt,x,Math.max(y-AL-22,py(X.ojo.y0)+176/(X.esc||1)*Math.max(1,Math.min(2.6,X.cv.clientHeight/720||1))),Math.min(1,(t-G.t)*6+.2,(G.t+G.dura-t)*3));
 c.restore()}
return{HOJAS,PIEZAS,figura,alzado,suelo,encima};
})();
