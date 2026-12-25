/* MOTOR EN TIEMPO REAL · PINTURA DE LA BRECHA (2026-12-11). Diseño: docs/superpowers/specs/2026-12-11-la-brecha-design.md.
   Lo que solo tiene el patio de la Brecha: la MURALLA de arriba (con sus dos hondonadas y, desde la oleada X, el boquete), las TORRES que tapan
   las juntas, la BRUMA de la Ruptura detrás y la MANCHA de tierra de la Ruptura que sale de cada brecha y crece con las oleadas.
   Las láminas son de Pollinations (flux.2-klein-4b, tinta y acuarela), en src/img/rt/brecha/: NO van incrustadas y se piden al entrar en la Brecha
   (RTPB.pide), nunca en las expediciones. El código solo monta, y pinta efectos: brillos de los fuegos y la mancha del suelo.
   LA MURALLA se monta como muro-h: tramos de «tramo» unidades, uno del derecho y el siguiente reflejado, para que las juntas casen (las hondonadas
     se pintaron con el lienzo de referencia: comparten los extremos). Se monta UNA vez en un lienzo y solo se rehace al abrirse el boquete.
   MED = dónde está el dibujo dentro de cada lámina recortada (medido una vez en la maqueta): base = fila del pie; tope = fila más alta; izq y der.
   Lo llama rt-pintura.js en dos puntos, solo si el mapa trae «brecha» y RTPB.listo(): RTPB.suelo (tras el suelo) y RTPB.alzado (lo que se levanta).
   X = lo que le presta rt-pintura.js: {c, py, t, ojo, vw, vh, SUELO, DERECHO, bloque(suelo), quieto}.
   API: RTPB.pide() · RTPB.listo() · RTPB.suelo(est,X) · RTPB.alzado(est,L,X) · RTPB.estado(). */
const RTPB=(()=>{
const DIR="img/rt/brecha/",TAU=Math.PI*2,SW=340,SN=4;   /* SW y SN: lado de una baldosa y baldosas por bloque, como en rt-pintura.js */
const LAM={lienzo:"muralla-lienzo.png","brecha-a":"muralla-brecha-a.png","brecha-b":"muralla-brecha-b.png",boquete:"muralla-boquete.png",torre:"muralla-torre.png",bruma:"bruma.jpg"};
const MED={lienzo:{base:624,izq:80,der:1263},torre:{base:948,tope:83,esc:.55}};
const FUEGO={hoguera:[10,78,.62],brasero:[34,52,.45],campamento:[10,52,.45]};   /* pieza -> [altura de la llama sobre su pie, radio del brillo, fuerza] */
const I={};let estado=0,error="",mur=null,man=null;   /* estado: 0 sin pedir, 1 cargando, 2 listo, 3 falló */
const lienzo=(w,h)=>{const o=document.createElement("canvas");o.width=Math.max(1,Math.round(w));o.height=Math.max(1,Math.round(h));return o};
const hz=n=>{n=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);n^=n>>>13;n=Math.imul(n,0xc2b2ae35);n^=n>>>16;return(n>>>0)/4294967296};
/* de tres en tres y con reintentos, como rt-pintura.js: un servidor sencillo corta la conexión si se le pide todo a la vez */
function pide(){if(estado===1||estado===2)return;estado=1;error="";const K=Object.keys(LAM).filter(k=>!I[k]);let i=0,faltan=K.length;if(!faltan){estado=2;return}
 const sig=()=>{if(i>=K.length)return;const k=K[i++];let n=0,hecho=false;
  const va=()=>{const im=new Image();let reloj=0;const otra=()=>{clearTimeout(reloj);if(hecho)return;im.onload=im.onerror=null;if(++n<5)setTimeout(va,250*n);else{estado=3;error="no carga "+LAM[k]}};
   im.onload=()=>{clearTimeout(reloj);if(hecho)return;hecho=true;I[k]=im;if(--faltan===0&&estado===1)estado=2;sig()};im.onerror=otra;reloj=setTimeout(otra,9000);
   im.src=DIR+(n?LAM[k]+"?r="+n:LAM[k].replace(/\.\w+$/,".webp"))};va()};   /* primero la copia ligera */
 for(let q=0;q<3;q++)sig()}
const listo=()=>estado===2;
/* la muralla entera en un lienzo. s = unidades de mundo por píxel de la lámina */
function muralla(b,boq){const m=MED.lienzo,x0=m.izq+45,sw=2*Math.floor((m.der-45-x0)/2),s=b.tramo/sw,ih=I.lienzo.naturalHeight,W=b.tramos.length*b.tramo+b.origen*2,o=lienzo(Math.ceil(W/s),ih),g=o.getContext("2d");
 b.tramos.forEach((k,i)=>{const im=I[boq&&i===b.tramoBoquete?"boquete":k]||I.lienzo,dx=Math.round(b.origen/s)+i*sw;
  g.save();if(i%2){g.translate(dx+sw,0);g.scale(-1,1);g.drawImage(im,x0,0,sw,ih,0,0,sw,ih)}else g.drawImage(im,x0,0,sw,ih,dx,0,sw,ih);g.restore()});
 return{cv:o,s,base:m.base,boq,W}}
/* la mancha de la Ruptura, a media resolución: una franja al pie de la muralla y, ante cada brecha abierta, un borrón que crece con la oleada */
function mancha(est,X,L,boq){const m=est.mapa,b=m.brecha,C=RTR.BRECHA.mancha,e=.5,y0=b.muro-150,W=m.tam[0],H=m.tam[1],w=Math.ceil(W*e),h=Math.ceil((H-y0)*e),o=lienzo(w,h),q=o.getContext("2d"),B=X.bloque("ruptura");
 if(!B)return null;const PW=SW*SN*e;for(let x=0;x<w;x+=PW)for(let y=-((y0*e)%PW);y<h;y+=PW)q.drawImage(B,x,y,PW+.6,PW+.6);
 const R=C.r0+Math.min(C.tope-1,Math.max(0,L-1))*C.crece,mk=lienzo(w,h),g=mk.getContext("2d");g.filter="blur(22px)";g.fillStyle="#fff";g.scale(e,e);g.translate(0,-y0);
 g.fillRect(-50,y0-50,W+100,b.muro-y0+40);
 const E=b.brechas.map(p=>[p[0],R]);if(boq)E.push([b.boquete[0],Math.max(120,R-(RTR.BRECHA.boquete-1)*C.crece)]);
 E.forEach(([x,r],i)=>{for(let k=0;k<11;k++){const a=hz(i*97+k*13)*Math.PI,d=k?r*(.35+hz(i*31+k*7)*.6):0,rr=k?r*(.3+hz(i*11+k*5)*.38):r*.72;g.beginPath();g.arc(x+Math.cos(a)*d,b.muro+Math.sin(a)*d*.9,rr,0,TAU);g.fill()}});
 q.globalCompositeOperation="destination-in";q.drawImage(mk,0,0);return{cv:o,y0,L,boq}}
/* brillo de un fuego (se suma a lo pintado) */
/* la vigilia del Muro (2026-12-11): el color de la llama de la hoguera (adorno), y piezas sueltas que se piden al usarlas */
const LLAMA={"llama-azul":["120,170,255","70,110,240"],"llama-verde":["150,240,140","70,190,90"],"llama-blanca":["255,255,245","215,225,240"]};
const EXTRA={};const extra=k=>{let im=EXTRA[k];if(!im){im=EXTRA[k]=new Image();im.src=DIR+k+".png"}return im.complete&&im.naturalWidth?im:null};
function luz(c,x,y,r,alfa,col){const a=col?col[0]:"255,176,84",b=col?col[1]:"240,130,50",g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba("+a+","+alfa+")");g.addColorStop(.45,"rgba("+b+","+alfa*.35+")");g.addColorStop(1,"rgba("+b+",0)");
 c.save();c.globalCompositeOperation="lighter";c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
/* 1 · tras el suelo: la bruma detrás de la muralla, la mancha y la luz de la hoguera sobre el empedrado */
function suelo(est,X){const c=X.c,m=est.mapa,b=m.brecha,B=est.brecha||{},W=m.tam[0],H=m.tam[1],t=X.quieto?0:X.t,L=Math.min(RTR.BRECHA.mancha.tope,Math.round((B.L||1)*((B.vm&&B.vm.manchaK)||1))),boq=!!B.boquete;
 X.DERECHO();const im=I.bruma,bw=im.naturalWidth,bh=im.naturalHeight,fy=X.py(b.muro)+30,des=Math.sin(t*.25)*26;
 c.save();c.beginPath();c.rect(-60,-20,W+120,X.py(b.muro-150)+24);c.clip();
 c.drawImage(im,40,26,bw-80,bh-70,-40,0,W+80,fy);c.globalAlpha=.4;c.drawImage(im,40,26,bw-80,bh-70,-40+des,6,W+80,fy);c.globalAlpha=1;
 c.fillStyle="rgba(26,18,48,.5)";c.fillRect(-60,-20,W+120,fy+20);c.restore();
 X.SUELO();if(!man||man.L!==L||man.boq!==boq)man=mancha(est,X,L,boq)||man;
 if(man){c.save();c.globalAlpha=.94;c.drawImage(man.cv,0,man.y0,W,H-man.y0);c.restore()}
 const hg=b.hoguera,r=300+Math.sin(t*7)*8,g=c.createRadialGradient(hg[0],hg[1],r*.2,hg[0],hg[1],r);g.addColorStop(0,"rgba(255,214,160,1)");g.addColorStop(1,"rgba(255,255,255,1)");
 c.save();c.globalCompositeOperation="multiply";c.fillStyle=g;c.fillRect(hg[0]-r,hg[1]-r,r*2,r*2);c.restore()}
/* 2 · lo que se levanta: la muralla, las torres con su brasero y el brillo de los fuegos del patio. Se añaden a la lista que rt-pintura.js ordena por su base */
function alzado(est,L,X){const c=X.c,b=est.mapa.brecha,boq=!!(est.brecha&&est.brecha.boquete),t=X.quieto?0:X.t,py=X.py,B=est.brecha||{},V=B.vm||{};
 if(!mur||mur.boq!==boq)mur=muralla(b,boq);
 L.push({y:b.muro,f:()=>c.drawImage(mur.cv,0,py(b.muro)-mur.base*mur.s,mur.W,mur.cv.height*mur.s)});
 const T=MED.torre,st=T.esc,tw=I.torre.naturalWidth*st,th=I.torre.naturalHeight*st;
 for(const x of b.torres)L.push({y:b.muro+14,f:()=>{const yb=py(b.muro+14);c.drawImage(I.torre,x-tw/2,yb-T.base*st,tw,th);luz(c,x,yb-(T.base-T.tope)*st+16,90+Math.sin(t*9+x)*7,.5)}});
 for(const o of est.deco){const F=FUEGO[o.pieza];if(!F||o.x<X.ojo.x0-200||o.x>X.ojo.x0+X.vw+200||o.y<X.ojo.y0-200||o.y>X.ojo.y0+X.vh+200)continue;
  const col=o.pieza==="hoguera"?LLAMA[V.llama]:null;L.push({y:o.y+o.r*.6+.5,f:()=>luz(c,o.x,py(o.y)-F[0],(F[1]+Math.sin(t*8+o.x)*6)*(col?1.5:1),F[2]*(col?1.3:1),col)})}
 /* el estandarte del patio (adorno): la tela pintada sobre el mástil de la pieza */
 if(V.estandarte){const im=extra("e-"+V.estandarte.replace("est-",""));const o=est.deco.find(d=>d.pieza==="estandarte");
  if(im&&o){const hh=300,ww=hh*im.naturalWidth/im.naturalHeight;L.push({y:o.y+o.r*.6+1,f:()=>c.drawImage(im,o.x-ww/2,py(o.y)-hh+10,ww,hh)})}}
 /* la capa de la guardia (adorno): detrás del héroe */
 const h=est.heroe;if(V.capa&&h){const im=extra("capa");if(im){const hh=h.r*4.2,ww=hh*im.naturalWidth/im.naturalHeight;L.push({y:h.y-2,f:()=>{c.save();c.globalAlpha=.92;c.drawImage(im,h.x-ww/2,py(h.y)-hh*.92,ww,hh);c.restore()}})}}
 /* el vigía de la atalaya: un cerco que late donde va a entrar el próximo grupo */
 const vg=B.vigia;if(vg){L.push({y:vg.y,f:()=>{const k=.5+.5*Math.sin(t*6);c.save();c.strokeStyle=vg.elite?"#8a1c12":"#3a2a1a";c.globalAlpha=.35+.35*k;c.lineWidth=5;c.beginPath();c.arc(vg.x,py(vg.y),70+k*16,0,TAU);c.stroke();c.restore()}})}
 /* niebla y noche sin luna: lo lejos se oscurece (los faroles de aceite lo anulan) */
 if(V.vista&&h)L.push({y:1e9,f:()=>{const r0=X.vh*V.vista*.42,r1=X.vh*V.vista*.95,g=c.createRadialGradient(h.x,py(h.y),r0,h.x,py(h.y),r1);g.addColorStop(0,"rgba(14,16,26,0)");g.addColorStop(1,"rgba(14,16,26,.88)");
  c.save();c.fillStyle=g;c.fillRect(X.ojo.x0-400,py(X.ojo.y0)-400,X.vw+800,X.vh+800);c.restore()}})}
return{pide,listo,suelo,alzado,estado:()=>({estado,error})};
})();
