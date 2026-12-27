/* MOTOR EN TIEMPO REAL · CÓMO SE VE CENIZA MANSA (campaña, misión 3; 2026-12-26). Solo dibujo; las reglas son de rt-aldea.js. Diseño: docs/mision-3.md.
   LAS HOJAS (paso 3; Nacho las aprobó en GIF el 27-12-2026) las monta tools/aldea/anima/ y miran todas a la IZQUIERDA. Celdas:
     acolito-hoja    0-3 quieto · 4-11 anda · 12 alza el primero · 13 golpea · 14 alza el segundo · 15 golpea · 16-17 aturdido · 18 de rodillas · 19 caído
     costurera-hoja  0-3 quieta · 4-11 anda · 12 apunta · 13 lanza · 14 tira del hilo · 15-16 aturdida · 17 de rodillas · 18 caída
     oficiante-hoja  0-3 quieto · 4-11 anda · 12-15 borra · 16-17 cortado · 18 de rodillas · 19 caído
     vec-*-hoja      0-3 callado · 4-5 intenta hablar y no le sale · 6-7 llora de alivio · 8-15 anda (Anselmo, que nunca perdió la voz: 0-3 quieto · 4-11 anda)
   Los del Culto son personas: no se deshacen en tinta como los Borrados, caen al suelo (cae).
   EL COLOR (gris): el mundo se pinta entero en color y encima se le quita con el modo de fusión «saturation» y una máscara pequeña con agujeros: uno por cada
     tótem roto (est.aldea.color, crecen), otro, pequeño, alrededor del héroe, y la silueta de los del Culto, que conservan su rojo. Lo que hay que leer deprisa (el ojo, los cercos, los bocadillos) va después.
   EL OJO del estandarte: la lámina pintada, aplastada según lo que lleve borrado el vecino. Sale en la tela y, grande, sobre el vecino.
   API: RTPA.HOJAS · PIEZAS · ALTO · CULTO · figura(est,b,x,y,t,P) · cae(f,x,y,P) · alzado(est,L,X) · gris(est,PX) · encima(est,PX) */
const RTPA=(()=>{
const TAU=Math.PI*2,ci=(v,n)=>((Math.floor(v)%n)+n)%n;
const HOJAS={"acolito-hoja":{cw:321,ch:349,x:170,y:327,alto:268,fila:7},"costurera-hoja":{cw:299,ch:292,x:146,y:274,alto:268,fila:7},"oficiante-hoja":{cw:381,ch:319,x:228,y:289,alto:247,fila:7},"vec-maela-hoja":{cw:132,ch:233,x:69,y:229,alto:223,fila:8},"vec-toribio-hoja":{cw:157,ch:270,x:91,y:260,alto:247,fila:8},"vec-iria-hoja":{cw:161,ch:267,x:83,y:263,alto:250,fila:8},"vec-bram-hoja":{cw:159,ch:262,x:89,y:255,alto:247,fila:8},"vec-anselmo-hoja":{cw:166,ch:256,x:94,y:252,alto:246,fila:8},"vec-vecino-1-hoja":{cw:145,ch:264,x:81,y:260,alto:244,fila:8},"vec-vecino-2-hoja":{cw:158,ch:256,x:93,y:252,alto:235,fila:8},"vec-vecino-3-hoja":{cw:153,ch:250,x:88,y:246,alto:239,fila:8},"vec-vecino-4-hoja":{cw:155,ch:260,x:83,y:256,alto:244,fila:8}};
Object.assign(HOJAS,RTPP.HOJAS);   /* y la del Pregonero (rt-pintura-pregonero.js) */
const PIEZAS=Object.keys(HOJAS).concat(RTPP.PIEZAS.slice(1),"ojo-culto","aguja","totem-culto-1","totem-culto-2","totem-culto-3");
/* alto de cada uno en el mundo · PASO: lo que avanza en cada dibujo del andar */
const ALTO={maela:88,toribio:102,iria:76,bram:101,anselmo:104,"vecino-1":96,"vecino-2":76,"vecino-3":100,"vecino-4":106},CULTO={acolito:94,costurera:97,oficiante:90},PASO={acolito:11,costurera:9.5,oficiante:8.4,vecino:8.6,nino:7,anselmo:12};
/* lo que ha andado, por distancia y no por tiempo: así los pies no patinan */
function anda(b,v,t,paso){const dt=b.dT==null?0:Math.max(0,Math.min(.2,t-b.dT));b.dT=t;b.dV=(b.dV||0)+(v-(b.dV||0))*(1-Math.exp(-dt*9));b.dPaso=(b.dPaso||(b.sem||0)*3)+v*dt;return b.dV>16?ci(b.dPaso/paso,8):-1}
function lado(b,cx,m){if(b.dEsp==null)b.dEsp=cx>0?1:0;if(cx>m)b.dEsp=1;else if(cx<-m)b.dEsp=0;return b.dEsp}
const lelo=b=>b.roto>0||RTS.quieto(b);
function acolito(b,t){if(b.prep>0)b.dGol=b.av&&b.av.dos?2:1;if(lelo(b))return 16+ci(t*3.4+b.sem,2);if(b.prep>0)return b.dGol===2?14:12;if(b.emb>0)return b.dGol===2?15:13;return null}
function costurera(b,t,est){if(lelo(b))return 15+ci(t*3.4+b.sem,2);if(b.prep>0)return 12;const s=b.lanza==null?9:est.t-b.lanza;if(s<.36)return 13;if(s<RTR.NUEVO.costurera.recoge)return 14;return b.emb>0?13:null}
function oficiante(b,t,est){const o=b.of||{};if(lelo(b)||o.corte!=null&&est.t-o.corte<1.5)return 16+ci(t*3.6+b.sem,2);return o.fase===2?12+ci(t*6,4):null}
/* devuelve la función que lo pinta, o null si es un Borrado como los demás */
function figura(est,b,x,y,t,P){
 if(b.tipo==="totem")return()=>{const g=b.gol>0?Math.sin(t*70)*3:0;P.pieza("totem-culto-"+(1+(b.barrio||0)%3),x+g,y+8,104,.95)};
 if(b.tipo==="pregonero")return RTPP.figura(est,b,x,y,t,P);
 const al=CULTO[b.tipo],hoja=b.tipo+"-hoja";if(!al||!P.hay(hoja))return null;
 return()=>{const h=est.heroe,v=Math.hypot(b.x-b.px,b.y-b.py)*30,p=anda(b,v,t,PASO[b.tipo]),pose=(b.tipo==="acolito"?acolito:b.tipo==="costurera"?costurera:oficiante)(b,t,est);
  const m=b.of&&b.of.v,cx=b.prep>0?Math.cos(b.ang):b.lanza!=null&&est.t-b.lanza<1?Math.cos(b.lanzaA):m?(m.x-b.x)/60:pose==null&&p>=0?Math.cos(b.ang):(h.x-b.x)/60;
  b.dCol=pose!=null?pose:p>=0?4+p:ci(t*2.6+b.sem,4);P.celda(hoja,b.dCol,x,y,al*(b.esc>1.2?b.esc/1.02:1),lado(b,cx,.25),b.brote>0?Math.max(.05,1-b.brote):null,b.gol);b.dSil=[hoja,b.dCol,x,y,al,b.dEsp]}}
/* al morir: se tambalea, cae de rodillas y queda tendido hasta desvanecerse */
function cae(f,x,y,P){const hoja=f.de+"-hoja",al=CULTO[f.de];if(!al||!P.hay(hoja))return false;const p=1-Math.max(0,f.v),k=f.de==="costurera"?15:16;const col=p<.09?k:p<.32?k+2:k+3,esp=Math.cos(f.ang||0)>0?0:1;f.dSil=[hoja,col,x,y,al,esp];P.celda(hoja,col,x,y,al,esp,p>.78?Math.max(.02,1-(p-.78)/.22):null,0);return true}
/* los vecinos y Anselmo entran en la cola de lo que se levanta, para que tapen y se dejen tapar */
function alzado(est,L,X){const A=est.aldea,h=est.heroe,{P,py,t,seVe}=X;
 const pon=(v,f,al,pose)=>{const k="vec-"+f+"-hoja";if(!P.hay(k)||!seVe(v.x,v.y,170))return;const sp=Math.hypot(v.vx||0,v.vy||0),p=anda(v,sp,t,f==="anselmo"?PASO.anselmo:ALTO[f]<80?PASO.nino:PASO.vecino),col=v.dCol=p>=0&&sp>10?(f==="anselmo"?4:8)+p:pose;
  L.push({y:v.y,f:()=>P.celda(k,col,v.x,py(v.y)+3,ALTO[f],lado(v,sp>10?v.vx:h.x-v.x,sp>10?8:22),al,0)})};
 A.vec.forEach((v,i)=>{if(v.estado==="perdido")return;const b=A.b[v.b],q=v.estado==="libre"?est.t-b.tRoto-Math.hypot(v.x-b.x,v.y-b.y)/RTCM.CIFRAS.color:9,quieto=ci(t*2+i*1.7,4);
  /* callado: si el héroe se acerca, abre la boca y no le sale nada */
  const pose=v.estado==="borrando"||v.estado==="callado"&&(v.prog>0||Math.hypot(v.x-h.x,v.y-h.y)<300&&(t*.3+i*.37)%1<.45)?4+ci(t*3+i,2):v.estado==="libre"&&q>0&&q<RTCM.CIFRAS.llora?6+ci(t*3.2+i,2):quieto;pon(v,v.fig,v.prog>0?1-v.prog*.75:null,pose)});
 pon(A.ans,"anselmo",null,ci(t*2,4));RTPP.alzado(est,L,X)}
/* ---------- el gris ---------- */
let cvG=null;
function gris(est,X){const A=est.aldea,{c,cv,k,ox,oy,ojo,ix,iy,KY,t,OPC}=X;if(A.color.some(q=>q.max>3000&&q.r>=q.max))return;
 const e=3,w=Math.ceil(cv.width/e),h=Math.ceil(cv.height/e);if(!cvG||cvG.width!==w||cvG.height!==h){cvG=document.createElement("canvas");cvG.width=w;cvG.height=h}
 const g=cvG.getContext("2d");g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-over";g.clearRect(0,0,w,h);g.fillStyle="#808080";g.fillRect(0,0,w,h);g.globalCompositeOperation="destination-out";
 const agujero=(x,y,r,b)=>{if(r<4||x+r<ojo.x0||x-r>ojo.x0+ojo.vw||y+r<ojo.y0-200||y-r>ojo.y0+ojo.vh+200)return;g.setTransform(k/e,0,0,k*KY/e,ox/e,oy/e);const q=g.createRadialGradient(x,y,Math.max(0,r-b),x,y,r);q.addColorStop(0,"rgba(0,0,0,1)");q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
 for(const q of A.color)agujero(q.x,q.y,q.r,260);
 const H=est.heroe;agujero(ix(H),iy(H)-46,118,96);
 /* EL ROJO DEL CULTO es el único color que queda en la aldea callada: así no se les confunde con los vecinos. Se recorta su silueta de la máscara */
 const sil=(ho,col,x,y,al,esp,a)=>{const M=HOJAS[ho],I=X.I[ho];if(!I)return;const s=al/M.alto;g.setTransform(k/e,0,0,k/e,ox/e,oy/e);g.globalAlpha=a;g.save();g.translate(x,y);if(esp)g.scale(-1,1);g.drawImage(I,col%M.fila*M.cw,Math.floor(col/M.fila)*M.ch,M.cw,M.ch,-M.x*s,-M.y*s,M.cw*s,M.ch*s);g.restore();g.globalAlpha=1};
 for(const b of est.borrados)if((CULTO[b.tipo]||b.jefe)&&!b.muerto&&b.dSil&&X.seVe(b.x,b.y,170))sil(...b.dSil,b.brote>0?1-b.brote:1);
 for(const f of est.fx)if(f.tipo==="muerte"&&f.dSil&&X.seVe(f.x,f.y,170))sil(...f.dSil,Math.min(1,f.v*4));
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
 /* la Costurera: la aguja sale, se clava y vuelve, con su hilo detrás */
 for(const b of est.borrados){if(b.tipo!=="costurera"||b.muerto||b.lanza==null||!I.aguja)continue;const C=RTR.NUEVO.costurera,s=est.t-b.lanza;if(s>C.recoge||!seVe(b.x,b.y,C.largo))continue;DERECHO();
  const al=CULTO.costurera/895,der=b.dEsp?1:-1,x=ix(b),y=py(iy(b)),u=s<.15?s/.15:s<.4?1:Math.max(0,1-(s-.4)/(C.recoge-.4)),L=Math.max(40,b.lanzaL*u),nx=x+Math.cos(b.lanzaA)*L,ny=py(iy(b)+Math.sin(b.lanzaA)*L)-46,mx=x+der*(s<.36?397:225)*al,my=y-(s<.36?566:510)*al,an=Math.atan2(Math.sin(b.lanzaA)*X.KY,Math.cos(b.lanzaA));
  const ox=nx-Math.cos(an)*38,oy=ny-Math.sin(an)*38;c.globalAlpha=.95;c.strokeStyle="#14100f";c.lineWidth=2.4*g;c.lineCap="round";c.beginPath();c.moveTo(ox,oy);c.quadraticCurveTo((ox+mx)/2,(oy+my)/2+(s<.36?6:34*u+8),mx,my);c.stroke();
  c.save();c.translate(nx,ny);c.rotate(an);c.scale(-1,1);c.globalAlpha=1;const w=46,hh=w*I.aguja.naturalHeight/I.aguja.naturalWidth;c.drawImage(I.aguja,0,-hh/2,w,hh);c.restore()}
 /* con la boca cosida: unas puntadas negras sobre el héroe, que se van soltando */
 {const h=est.heroe;if(h.mudo>0&&h.mudo<RTR.NUEVO.costurera.cose-.7){DERECHO();const x=ix(h),y=py(iy(h))-126,n=5,q=h.mudo/RTR.NUEVO.costurera.cose*n;c.lineCap="round";for(const[w,k]of[[6.5,"#f2e6cf"],[3,"#14100f"]]){c.strokeStyle=k;c.lineWidth=w*g;c.globalAlpha=.95;c.beginPath();c.moveTo(x-28,y);c.quadraticCurveTo(x,y+7,x+28,y);for(let i=0;i<n;i++)if(i<q){const a=x+(i-(n-1)/2)*11,e=y+5-Math.abs(i-2)*1.6;c.moveTo(a-3.6,e-6);c.lineTo(a+3.6,e+6);c.moveTo(a+3.6,e-6);c.lineTo(a-3.6,e+6)}c.stroke()}}}
 /* el Oficiante: el ojo de la tela, el hilo de ceniza y el ojo grande sobre el vecino */
 for(const b of est.borrados){if(b.muerto||!b.of||b.nace>0||!seVe(b.x,b.y,300)||!X.I["oficiante-hoja"])continue;DERECHO();const x=ix(b),y=py(iy(b)),v=b.of.fase===2?b.of.v:null,cor=b.dCol>=16,ab=v?1-v.prog:b.of.corte!=null&&est.t-b.of.corte<2.4?.12:1,k=CULTO.oficiante/822,ex=x+(b.dEsp?1:-1)*(cor?222:284)*k,ey=y-(cor?777:766)*k;
  ojo_(X,ex,ey,16,ab);if(!v)continue;const vx=v.x,vy=py(v.y),al=ALTO[v.fig]||140;SUELO();c.strokeStyle=ROJO();c.lineWidth=3*g;c.globalAlpha=.75;c.setLineDash([9,8]);c.lineDashOffset=OPC.quieto?0:t*30;c.beginPath();c.arc(v.x,v.y,34,0,TAU);c.stroke();c.setLineDash([]);DERECHO();
  /* motas de ceniza que se le van al vecino hacia la tela */
  c.fillStyle="#2a2630";for(let i=0;i<16;i++){const p=OPC.quieto?i/16:(t*.55+i/16)%1,a=Math.sin(i*7.3)*22,px=vx+a*(1-p)+(ex-vx)*p,py2=vy-al*(.25+.55*((i*37%16)/16))*(1-p)+(ey-vy)*p-Math.sin(p*Math.PI)*34,s=2.6-1.4*p;c.globalAlpha=.75*Math.min(1,p*6,(1-p)*4);c.fillRect(px-s,py2-s*.7,s*2,s*1.4)}
  const by=vy-al-30;c.globalAlpha=.9;const q=c.createRadialGradient(vx,by,4,vx,by,56);q.addColorStop(0,"rgba(236,228,206,.95)");q.addColorStop(.6,"rgba(236,228,206,.6)");q.addColorStop(1,"rgba(236,228,206,0)");c.fillStyle=q;c.save();c.translate(vx,by);c.scale(1,.62);c.translate(-vx,-by);c.fillRect(vx-56,by-56,112,112);c.restore();ojo_(X,vx,by,74,ab)}
 /* quién quiere contar algo: su bocadillo con puntos suspensivos */
 for(const v of A.vec){if(v.estado==="perdido"||!seVe(v.x,v.y,220))continue;DERECHO();const y=py(v.y)-(ALTO[v.fig]||140)-10;if(v===A.cerca)continue;   /* a su lado, el botón de hablar (rt-ui.js) */if(v.nombre&&v.estado==="libre"&&!v.hablado)globo("Acércate…",v.x,y+(OPC.quieto?0:Math.sin(t*3)*3),1);else if(v.globo&&t>v.globo.t&&t<v.globo.t+v.globo.dura)globo(v.globo.txt,v.x,y,Math.min(1,(t-v.globo.t)*4,(v.globo.t+v.globo.dura-t)*2))}
 RTPP.encima(est,X);DERECHO();
 const S=A.ans;if(S.globo&&t>S.globo.t&&t<S.globo.t+S.globo.dura&&seVe(S.x,S.y,300)){DERECHO();globo(S.globo.txt,S.x,py(S.y)-ALTO.anselmo-10,Math.min(1,(S.globo.t+S.globo.dura-t)*2))}
 c.restore()}
return{HOJAS,PIEZAS,ALTO,CULTO,figura,cae,alzado,gris,encima};
})();
