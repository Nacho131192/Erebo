/* MOTOR EN TIEMPO REAL · DIBUJO (fases 0-4, 2026-12-03). Encargo: docs/motor-tiempo-real.md.
   Todo lo que pinta en el canvas. SOLO LEE el estado del juego: nunca lo modifica.
   - Coordenadas de mundo fijas: la pantalla enseña siempre ALTO unidades de alto; la cámara (est.cam) decide qué trozo del mapa se ve
     y aquí se recorta contra los bordes del mapa (est.mapa.tam), para no enseñar lo que hay fuera.
   - Cada entidad se pinta por su CLAVE DE ASPECTO (e.asp, p. ej. "heroe:prueba"). Hoy la clave da una figura a tinta hecha con código;
     cuando llegue el arte, la misma clave dará una imagen y no habrá que tocar nada más (apartado 7 del encargo).
   - Figuras «a mano»: contorno de tinta que tiembla (se redibuja unas 7 veces por segundo, como una animación de cuaderno) y relleno de aguada.
     Lo que no se mueve (muros, rocas, columnas) NO tiembla.
   - El suelo es una baldosa de papel que se repite y va anclada al mundo; el borde oscuro de tinta va anclado a la pantalla.
   - Solo se pinta lo que cae dentro de la pantalla.
   - Los Borrados van en horda, así que no se dibujan trazo a trazo cada vez: cada tipo se pinta UNA vez en unas pocas estampas
     (SPR_V variantes × SPR_F fotogramas del temblor) y luego solo se estampan giradas. Con 200 en pantalla es unas diez veces más rápido.
   - Fase 3: tajo de pincel, proyectiles con estela, números de daño, destello y embestida de los Borrados, y su muerte en manchas de tinta.
   - Fase 4: objetivos (estandarte, zonas con su cuenta, fragmentos), zona de salida y flechas en el borde hacia lo que queda fuera de la vista.
   - Con «movimiento reducido» el trazo no tiembla.
   - FASE 9a (2026-12-04): lo que se ve en el juego lo pinta rt-pintura.js (RTP) con imágenes y cámara inclinada. Este archivo le presta el lienzo,
     las marcas del suelo (zona), los números y salpicaduras (efecto) y la figura del Heraldo, y queda como reserva si las imágenes no cargan.
   API: RTD.ajusta(canvas) · RTD.pinta(est,alfa) · RTD.ASPECTO · RTD.vista(). */
const RTD=(()=>{
const ALTO0=720,ESC_MIN=.7,ANCHO_MIN=620,TAU=Math.PI*2,TINTA="#1d150e",PAPEL="236,224,196";
const BW=1500,BH=1100;   /* tamaño de la baldosa de suelo, en unidades de mundo */
const QUIETO=matchMedia("(prefers-reduced-motion:reduce)").matches;
const TACTIL=matchMedia("(pointer:coarse)").matches;
let ALTO=ALTO0,cv=null,c=null,W=0,H=0,dpr=1,esc=1,suelo=null,velo=null,K=0,ojo={x:0,y:0,x0:0,y0:0,vw:0,vh:0};
const GEO=new Map(),SPR=new Map(),SPR_R=72,SPR_F=4,SPR_V=3;
const ruido=(s,k)=>{const v=Math.sin(s*127.1+k*311.7)*43758.5453;return(v-Math.floor(v))*2-1};
function azarDe(s){let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function ajusta(canvas){
 cv=canvas;c=cv.getContext("2d");W=cv.clientWidth|0;H=cv.clientHeight|0;if(!W||!H)return false;
 dpr=Math.min(window.devicePixelRatio||1,TACTIL?1.5:2);
 const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;suelo=velo=null;SPR.clear()}
 /* MÓVIL (2026-12-05): en una pantalla baja (un teléfono tumbado) la vista se acerca para que las figuras no queden diminutas (ESC_MIN),
    y en una estrecha (teléfono de pie) se aleja lo justo para que quepan ANCHO_MIN unidades de ancho. ALTO deja de ser fijo: es lo que se ve de alto. */
 esc=Math.min(Math.max(H/ALTO0,ESC_MIN),W/ANCHO_MIN);ALTO=H/esc;return true}

/* ---------- trazo y aguada ---------- */
/* curva cerrada y suave que pasa cerca de los puntos P */
function curva(g,P){const n=P.length;g.beginPath();g.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);
 for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}g.closePath()}
/* mancha irregular alrededor de (0,0) */
function mancha(r,n,sem,amp,sx,sy){const P=[];for(let i=0;i<n;i++){const a=i/n*TAU,rr=r*(1+amp*ruido(sem+i*7.3,K));P.push([Math.cos(a)*rr*(sx||1),Math.sin(a)*rr*(sy||1)])}return P}
/* mueve un poco cada punto, para que el trazo no sea de regla */
const tiembla=(P,sem,d)=>P.map((p,i)=>[p[0]+ruido(sem+i*3.1,K)*d,p[1]+ruido(sem+i*5.7+9,K)*d]);
/* aguada: el color se sale un poco del contorno, como la acuarela */
function aguada(P,color,a){c.save();c.fillStyle=color;c.globalAlpha=(a||.85)*.24;c.scale(1.13,1.13);curva(c,P);c.fill();c.restore();
 c.save();c.fillStyle=color;c.globalAlpha=a||.85;curva(c,P);c.fill();c.restore()}
/* contorno a tinta: un trazo grueso y otro fino algo desplazado, como una segunda pasada de plumilla */
function tinta(P,g,a){c.save();c.lineJoin=c.lineCap="round";c.strokeStyle=TINTA;c.globalAlpha=a||1;c.lineWidth=g||2;curva(c,P);c.stroke();
 c.globalAlpha=(a||1)*.32;c.lineWidth=(g||2)*.45;c.translate(.9,.7);curva(c,P);c.stroke();c.restore()}
function linea(x0,y0,x1,y1,g,a,col){c.save();c.lineCap="round";c.strokeStyle=col||TINTA;c.globalAlpha=a||1;c.lineWidth=g;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.restore()}
function sombra(rx,ry){c.save();c.translate(5,8);c.fillStyle="rgba(58,40,20,.17)";c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.fill();c.restore()}
/* para lo que no se mueve: dibuja con el trazo quieto */
function quieto(f){const k0=K;K=0;f();K=k0}

/* ---------- figuras (en unidades de mundo; +x es «hacia delante») ---------- */
/* Héroe de prueba, visto desde arriba: capa que ondea, hombros, capucha, rodela y espada. e.mov (0-1) apaga el balanceo cuando está parado. */
function heroe(e){
 const an=Math.sin(e.fase||0)*(e.mov==null?1:e.mov),s=e.sem||1;
 sombra(27,21);
 /* acaba de recibir daño: mancha roja un instante y, mientras dura el respiro, un cerco de tinta roja */
 if(e.dol>0){c.save();c.fillStyle="#8a1c12";c.globalAlpha=Math.min(.45,e.dol*1.6);c.beginPath();c.arc(0,0,30,0,TAU);c.fill();c.restore()}
 if(e.inv>0){c.save();c.strokeStyle="#8a1c12";c.globalAlpha=Math.min(.65,e.inv*1.5);c.lineWidth=2.6;c.setLineDash([7,5]);c.beginPath();c.arc(0,0,28,0,TAU);c.stroke();c.restore()}
 /* fase 5: mientras dura una mejora, un cerco de aguada del color de la habilidad, que late */
 if(e.aura){const l=QUIETO?0:Math.sin((e.t||0)*5);c.save();c.strokeStyle=c.fillStyle=e.aura;c.globalAlpha=.1;c.beginPath();c.arc(0,0,33+l*2,0,TAU);c.fill();
  c.globalAlpha=.6;c.lineWidth=2.4;c.beginPath();c.arc(0,0,33+l*2,0,TAU);c.stroke();c.restore()}
 c.rotate(e.ang||0);
 /* capa */
 const cola=an*7,capa=tiembla([[7,-15],[-9,-20],[-27,-14+cola*.5],[-43,cola],[-28,14+cola*.5],[-9,20],[7,15]],s,1.1);
 aguada(capa,"#3d5676",.88);tinta(capa,2.2);
 linea(-6,-9,-34,-3+cola*.8,1.1,.45);linea(-6,8,-33,6+cola*.8,1.1,.45);
 /* rodela (brazo izquierdo) */
 c.save();c.translate(9,-19-an*1.2);const ro=mancha(10,9,s+40,.05);aguada(ro,"#7c2f22",.92);tinta(ro,1.9);
 c.fillStyle="#d9c08a";c.beginPath();c.arc(0,0,2.6,0,TAU);c.fill();linea(-6,-4,6,4,1,.4);c.restore();
 /* espada (brazo derecho): se balancea al andar */
 c.save();c.translate(10,18+an*1.2);c.rotate(-.16+an*.09-(e.golpe>0?Math.sin((1-e.golpe)*Math.PI)*1.5:0));
 const hoja=[[4,-2.1],[40,-1.2],[46,0],[40,1.2],[4,2.1]];c.fillStyle="#e3ddcc";curva(c,hoja);c.fill();tinta(hoja,1.4);
 linea(4,-6.5,4,6.5,3,1,"#5a4326");linea(4,-6.5,4,6.5,1,.6);
 c.fillStyle="#c79d74";c.beginPath();c.arc(0,0,4.2,0,TAU);c.fill();c.strokeStyle=TINTA;c.lineWidth=1.3;c.stroke();c.restore();
 /* hombros: se aplastan un poco con cada paso */
 const hom=mancha(11,10,s+80,.06,1+an*.05,1.75-an*.05);aguada(hom,"#6b4d30",.95);tinta(hom,2.1);
 /* capucha, con el pico hacia atrás */
 const cap=tiembla([[11,0],[7,-8.5],[-2,-10.5],[-10,-6],[-16,0],[-10,6],[-2,10.5],[7,8.5]],s+120,.7);
 aguada(cap,"#2a2018",.97);tinta(cap,2);
 c.save();c.strokeStyle="rgba("+PAPEL+",.3)";c.lineWidth=1.4;c.lineCap="round";c.beginPath();c.arc(1,0,6.2,-1.9,-.5);c.stroke();c.restore();
}
/* Borrado: una mancha de tinta con jirones, a medio borrar. «v» cambia la figura según el tipo (menor, normal, mayor).
   Mientras aparece (e.brote va de 1 a 0) primero se extiende una mancha en el papel y luego la figura crece desde ella. */
function borrado(e,v){
 v=v||{};const s=e.sem||1,lat=e.lat!=null?e.lat:QUIETO?0:Math.sin((e.t||0)*(v.aleteo||3)+s),nj=v.jirones==null?1:v.jirones,sep=v.sep||8,lar=v.largo||30;
 if(e.brote>0){const p=1-e.brote;c.save();c.fillStyle="#17131b";c.globalAlpha=.5-.25*p;curva(c,mancha(25*Math.min(1,p*1.7),11,s+300,.3));c.fill();c.restore();
  if(p<.4)return;const z=.15+.85*(p-.4)/.6;c.scale(z,z)}
 if(!e.sinSombra)sombra(20,15);c.rotate(e.ang||0);
 /* jirones que deja atrás */
 for(let i=-nj;i<=nj;i++){const y=i*sep,l=lar+ruido(s+i,K)*7+(i?0:9),o=lat*5*(i||.6);
  const j=[[-6,y-4.5],[-l*.55,y-2.2+o*.5],[-l,y+o],[-l*.55,y+2.2+o*.5],[-6,y+4.5]];
  c.save();c.fillStyle="#17131b";c.globalAlpha=.8;curva(c,j);c.fill();c.restore()}
 /* gotas sueltas */
 c.save();c.fillStyle="#17131b";for(let i=0;i<4;i++){c.globalAlpha=.3+.1*i;c.beginPath();c.arc(-lar-4-i*5+ruido(s+i*2.2,K)*3,ruido(s+i*4.1,0)*13+lat*3,1.3+((i*7+s)%3)*.6,0,TAU);c.fill()}c.restore();
 /* cuerpo */
 const sy=v.sy||.95,cu=mancha(17,12,s+200,v.amp||.15,v.sx||1.12,sy);aguada(cu,"#17131b",.9);tinta(cu,1.8,.9);
 /* las pasadas de la goma: rayas del color del papel */
 c.save();c.lineCap="round";c.strokeStyle="rgba("+PAPEL+",.72)";c.lineWidth=3.4;
 c.beginPath();c.moveTo(-10+ruido(s,K),-9*sy);c.quadraticCurveTo(-2,-3+ruido(s+1,K)*2,4,9*sy);c.stroke();
 c.lineWidth=2;c.globalAlpha=.7;c.beginPath();c.moveTo(-15,-2);c.quadraticCurveTo(-8,3,-5,(12+ruido(s+2,K))*sy);c.stroke();
 if(v.rayas){c.lineWidth=2.6;c.beginPath();c.moveTo(-3,-13);c.quadraticCurveTo(5,-9,9,-12+ruido(s+3,K));c.stroke()}c.restore();
 /* ojos */
 c.save();c.fillStyle="#efe8d4";c.beginPath();for(const o of v.ojos||[[8,5]]){c.ellipse(o[0],-o[1]*sy/.95,2.5,1.7,.5,0,TAU);c.ellipse(o[0],o[1]*sy/.95,2.5,1.7,-.5,0,TAU)}c.fill();c.restore();
}
/* pequeño y rápido: estrecho, con un solo jirón largo que aletea deprisa */
const borradoMenor=e=>borrado(e,{jirones:0,largo:40,sx:1.3,sy:.7,aleteo:8,ojos:[[9,3.6]]});
/* grande y lento: abultado, con cinco jirones y cuatro ojos */
const borradoMayor=e=>borrado(e,{jirones:2,sep:6.5,largo:26,amp:.2,sx:1.1,sy:1.1,aleteo:1.6,rayas:1,ojos:[[9,4.5],[3,9.5]]});
/* FASE 7 · El Heraldo del Umbral, visto desde arriba: túnica negra con jirones que arrastra, capucha honda con una máscara pálida sin rasgos
   y la hoz del vacío, que barre al golpear (e.golpe 1 → 0). Se dibuja a radio 15 y se escala con e.esc. Al formarse (e.brote), crece de una mancha. */
function heraldo(e){const s=e.sem||7,lat=QUIETO?0:Math.sin((e.t||0)*1.7),lat2=QUIETO?0:Math.sin((e.t||0)*2.3+1);
 if(e.brote>0){const p=1-e.brote;c.save();c.fillStyle="#17131b";c.globalAlpha=.55-.25*p;curva(c,mancha(30*Math.min(1,p*1.6),13,s+300,.3));c.fill();c.restore();
  if(p<.35)return;const z=.15+.85*(p-.35)/.65;c.scale(z,z)}
 sombra(26,20);
 if(e.gol>0){c.save();c.fillStyle="rgba("+PAPEL+",.5)";c.beginPath();c.arc(0,0,24,0,TAU);c.fill();c.restore()}
 if(e.debil){c.save();c.strokeStyle="#8a1c12";c.globalAlpha=.55;c.lineWidth=1.6;c.setLineDash([4,4]);c.beginPath();c.arc(0,0,27,0,TAU);c.stroke();c.restore()}
 c.rotate(e.ang||0);
 /* jirones de la túnica, que se deshacen hacia atrás */
 for(let i=-2;i<=2;i++){const y=i*6.5,l=30+ruido(s+i,K)*6+(i?0:10),o=(i%2?lat:lat2)*4;
  const j=[[-5,y-4],[-l*.55,y-2+o*.5],[-l,y+o],[-l*.55,y+2+o*.5],[-5,y+4]];c.save();c.fillStyle="#17131b";c.globalAlpha=.82;curva(c,j);c.fill();c.restore()}
 c.save();c.fillStyle="#17131b";for(let i=0;i<5;i++){c.globalAlpha=.25+.08*i;c.beginPath();c.arc(-34-i*5+ruido(s+i*2.2,K)*3,ruido(s+i*4.1,0)*15+lat*3,1.2+((i*7+s)%3)*.6,0,TAU);c.fill()}c.restore();
 /* la hoz: asta larga cruzada y hoja curva; barre de un lado a otro al golpear */
 c.save();c.translate(6,13);c.rotate(.55-(e.golpe>0?Math.sin((1-e.golpe)*Math.PI)*2.1:0)+lat*.04);
 linea(-16,0,34,0,2.6,1,"#3a2c1a");linea(-16,0,34,0,.9,.6);
 const hoja=[[32,-1],[38,-9],[36,-20],[27,-28],[15,-30],[24,-24],[29,-16],[29,-7],[30,1]];c.fillStyle="#d9d3c2";curva(c,hoja);c.fill();tinta(hoja,1.3);c.restore();
 /* túnica y hombros */
 const tu=mancha(17,13,s+200,.12,1.15,1.2);aguada(tu,"#17131b",.94);tinta(tu,1.9,.9);
 const ho=mancha(10,10,s+80,.06,1,1.9);aguada(ho,"#231c2e",.95);tinta(ho,1.7);
 /* capucha honda y máscara pálida */
 const cap=tiembla([[12,0],[8,-8],[-1,-10.5],[-10,-6.5],[-17,0],[-10,6.5],[-1,10.5],[8,8]],s+120,.6);aguada(cap,"#0f0c14",.98);tinta(cap,1.9);
 c.save();c.fillStyle="#e9e2cf";c.globalAlpha=.92;c.beginPath();c.ellipse(5.5,0,3.6,5,0,0,TAU);c.fill();c.strokeStyle=TINTA;c.lineWidth=.9;c.stroke();
 c.strokeStyle="#4b3a6e";c.globalAlpha=.5+.2*lat;c.lineWidth=1.3;c.beginPath();c.arc(0,0,21+lat,0,TAU);c.stroke();c.restore()}
/* Piedra suelta de adorno (alargada): aguada gris y rayado de plumilla en la sombra. */
function piedra(e){const s=e.sem||1;sombra(27,15);quieto(()=>{const Q=mancha(20,9,s,.2,1.25,.85);aguada(Q,"#9b9384",.75);tinta(tiembla(Q,s,.5),2)});
 for(let i=0;i<4;i++)linea(-2+i*5,4+i*.6,-8+i*5,12-i*.4,1,.5);linea(-12,-6,-3,-9,1,.35)}
/* Roca que bloquea el paso: casi redonda, de radio 20 (se escala con e.esc al radio real). */
function roca(e){const s=e.sem||1;sombra(23,18);quieto(()=>{const Q=mancha(20,11,s,.11,1.04,.97);aguada(Q,"#989080",.86);tinta(tiembla(Q,s,.4),2.1);
  /* grieta y cara en sombra */
  c.save();c.lineCap="round";c.strokeStyle=TINTA;c.globalAlpha=.5;c.lineWidth=1.1;c.beginPath();c.moveTo(-9+ruido(s,1)*4,-8);c.quadraticCurveTo(-2,-2+ruido(s,2)*4,3+ruido(s,3)*4,7);c.stroke();c.restore()});
 for(let i=0;i<5;i++)linea(1+i*3.4,7-i*1.1,-4+i*3.4,14-i*1.9,1,.42);
 c.save();c.strokeStyle="rgba("+PAPEL+",.45)";c.lineWidth=1.6;c.lineCap="round";c.beginPath();c.arc(0,0,13.5,-2.5,-1.3);c.stroke();c.restore()}
/* Columna rota vista desde arriba: tambor de piedra con su aro y estrías. Radio 20. */
function columna(e){const s=e.sem||1;sombra(24,20);quieto(()=>{const Q=mancha(20,14,s,.035);aguada(Q,"#b3ab98",.94);tinta(Q,2.3);
  const I=mancha(13.5,12,s+5,.05);c.save();c.fillStyle="#8f8876";c.globalAlpha=.55;curva(c,I);c.fill();c.restore();tinta(I,1.3,.75)});
 for(let i=0;i<8;i++){const a=i/8*TAU+.2;linea(Math.cos(a)*14.5,Math.sin(a)*14.5,Math.cos(a)*18.5,Math.sin(a)*18.5,1,.45)}
 linea(-7,-3,2,5,1.1,.5);linea(2,5,6,3,1.1,.5)}
/* Huella de tinta que deja el héroe y que se va secando. */
function huella(e){c.save();c.rotate(e.ang||0);c.fillStyle=TINTA;c.globalAlpha=Math.max(0,e.v)*.2;quieto(()=>curva(c,mancha(5.5,7,e.sem||1,.3,1.5,.8)));c.fill();c.restore()}
const ASPECTO={"heroe:prueba":heroe,"borrado:prueba":e=>borrado(e),"borrado:menor":borradoMenor,"borrado:mayor":borradoMayor,"jefe:heraldo":heraldo,"decorado:piedra":piedra,"decorado:roca":roca,"decorado:columna":columna,"marca:huella":huella};

/* ---------- muros ---------- */
/* La forma de cada muro (contorno algo torcido, juntas de sillar y rayado de sombra) se calcula una sola vez y se guarda. */
function geoMuro(w,i){let g=GEO.get(w);if(g)return g;
 const x=w[0],y=w[1],a=w[2],h=w[3],s=i*9.7+3,R=azarDe(i*7919+13),P=[];
 const lado=(x0,y0,x1,y1,k)=>{const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/52));
  for(let j=0;j<n;j++){const t=j/n;P.push([x0+(x1-x0)*t+ruido(s+k*31+j*1.7,0)*2.4,y0+(y1-y0)*t+ruido(s+k*17+j*2.9,1)*2.4])}};
 lado(x,y,x+a,y,0);lado(x+a,y,x+a,y+h,1);lado(x+a,y+h,x,y+h,2);lado(x,y+h,x,y,3);
 const cont=new Path2D();cont.moveTo(P[0][0],P[0][1]);for(let j=1;j<P.length;j++)cont.lineTo(P[j][0],P[j][1]);cont.closePath();
 /* juntas entre sillares: atraviesan el muro a lo ancho, cada cierto trecho */
 const jun=new Path2D(),hor=a>=h,L=hor?a:h,G=hor?h:a;let p=30+R()*40;
 while(p<L-24){const d=(R()-.5)*8,m=G*(.25+R()*.3),q=R()<.5;
  if(hor){jun.moveTo(x+p,y+(q?4:G-m));jun.lineTo(x+p+d,y+(q?m:G-4))}else{jun.moveTo(x+(q?4:G-m),y+p);jun.lineTo(x+(q?m:G-4),y+p+d)}
  p+=38+R()*60}
 /* rayado de plumilla en la cara de sombra (abajo y a la derecha) */
 const ray=new Path2D();
 for(let q=8;q<a-6;q+=11+R()*5){ray.moveTo(x+q,y+h-3);ray.lineTo(x+q-6,y+h-11-R()*3)}
 for(let q=8;q<h-14;q+=12+R()*5){ray.moveTo(x+a-3,y+q);ray.lineTo(x+a-10-R()*3,y+q+6)}
 /* desconchones */
 const man=[];for(let j=0,n=Math.round(a*h/9000);j<n;j++)man.push([x+8+R()*(a-16),y+8+R()*(h-16),3+R()*6]);
 g={cont,jun,ray,man};GEO.set(w,g);return g}
/* Los muros se pintan por capas y todos a la vez (sombras, contornos, relleno, detalles): así, donde dos se juntan en una esquina,
   el relleno de uno tapa el contorno del otro y se ven como una sola pieza de sillería. */
function muros(L){if(!L.length)return;const G=L.map(q=>geoMuro(q[0],q[1]));
 c.save();c.lineJoin=c.lineCap="round";
 c.save();c.translate(8,11);c.fillStyle="rgba(58,40,20,.2)";for(const g of G)c.fill(g.cont);c.restore();
 c.strokeStyle="rgba(140,132,114,.28)";c.lineWidth=11;for(const g of G)c.stroke(g.cont);          /* la aguada se sale del contorno */
 c.strokeStyle=TINTA;c.lineWidth=5.4;for(const g of G)c.stroke(g.cont);                           /* contorno: la mitad de dentro la tapa el relleno */
 c.save();c.globalAlpha=.3;c.lineWidth=1.1;c.translate(3.4,3);for(const g of G)c.stroke(g.cont);c.restore();
 c.fillStyle="#938b79";for(const g of G)c.fill(g.cont);
 c.fillStyle="rgba(70,58,40,.2)";for(const g of G)for(const m of g.man){c.beginPath();c.ellipse(m[0],m[1],m[2]*1.5,m[2],0,0,TAU);c.fill()}
 c.globalAlpha=.42;c.lineWidth=1.1;for(const g of G)c.stroke(g.ray);c.globalAlpha=.5;c.lineWidth=1.2;for(const g of G)c.stroke(g.jun);
 c.restore()}

/* ---------- suelo de papel (baldosa que se repite, anclada al mundo) y borde de tinta (anclado a la pantalla) ---------- */
function hazSuelo(){
 const k=Math.min(esc*dpr,1.5),f=document.createElement("canvas"),w=f.width=Math.round(BW*k),h=f.height=Math.round(BH*k),g=f.getContext("2d"),R=azarDe(71);
 g.fillStyle="#ecdfc2";g.fillRect(0,0,w,h);
 /* cada mancha se repite en las baldosas vecinas, para que no se note la costura */
 const rep=(x,y,f2)=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)f2(x+i*w,y+j*h)};
 const COL=["150,108,58","96,112,128","128,84,50","170,140,84"];
 for(let i=0;i<34;i++){const x=R()*w,y=R()*h,r=(70+R()*190)*k,col=COL[i%4],a=.035+R()*.045,n=17,D=[];
  for(let j=0;j<n;j++){const an=j/n*TAU,rr=r*(.8+R()*.4);D.push([Math.cos(an)*rr*1.25,Math.sin(an)*rr*.85])}
  rep(x,y,(X,Y)=>{if(X<-r*2||X>w+r*2||Y<-r*2||Y>h+r*2)return;
   /* más cargada hacia el borde, como el agua al secarse, y sin línea dura */
   const ag=g.createRadialGradient(X,Y,r*.2,X,Y,r*1.45);ag.addColorStop(0,"rgba("+col+","+(a*.45).toFixed(3)+")");ag.addColorStop(.8,"rgba("+col+","+a.toFixed(3)+")");ag.addColorStop(1,"rgba("+col+",0)");
   curva(g,D.map(p=>[p[0]+X,p[1]+Y]));g.fillStyle=ag;g.fill();g.strokeStyle="rgba("+col+","+(a*.35).toFixed(3)+")";g.lineWidth=1.2*k;g.stroke()})}
 /* fibras del papel */
 g.lineCap="round";for(let i=0;i<2600;i++){const x=R()*w,y=R()*h,l=(5+R()*22)*k,an=(R()-.5)*.7+(R()<.2?1.5:0),dx=Math.cos(an)*l,dy=Math.sin(an)*l;
  g.strokeStyle="rgba(120,90,50,"+(.03+R()*.06).toFixed(3)+")";g.lineWidth=(.5+R()*.9)*k;
  rep(x,y,(X,Y)=>{if(X<-30*k||X>w+30*k||Y<-30*k||Y>h+30*k)return;g.beginPath();g.moveTo(X,Y);g.lineTo(X+dx,Y+dy);g.stroke()})}
 /* motas y salpicaduras de tinta */
 for(let i=0;i<420;i++){g.fillStyle="rgba(70,48,24,"+(.05+R()*.13).toFixed(3)+")";g.beginPath();g.arc(R()*w,R()*h,(.5+R()*R()*3.2)*k,0,TAU);g.fill()}
 /* matojos y guijarros dibujados a plumilla, para que el suelo dé sensación de avance */
 g.strokeStyle="rgba(29,21,14,.3)";g.lineWidth=1.1*k;
 for(let i=0;i<46;i++){const x=(.03+R()*.94)*w,y=(.03+R()*.94)*h;g.beginPath();
  if(R()<.6)for(let j=-2;j<=2;j++){g.moveTo(x+j*3*k,y);g.quadraticCurveTo(x+j*4.5*k,y-(6+R()*5)*k,x+j*6.5*k,y-(9+R()*8)*k)}
  else g.ellipse(x,y,(3+R()*5)*k,(2+R()*3)*k,R()*3,0,TAU);
  g.stroke()}
 return f}
function hazVelo(){const f=document.createElement("canvas"),w=f.width=cv.width,h=f.height=cv.height,g=f.getContext("2d");
 const gr=g.createRadialGradient(w*.5,h*.5,Math.min(w,h)*.42,w*.5,h*.5,Math.hypot(w,h)*.56);
 gr.addColorStop(0,"rgba(60,40,18,0)");gr.addColorStop(1,"rgba(48,32,14,.42)");g.fillStyle=gr;g.fillRect(0,0,w,h);return f}

/* ---------- estampas ---------- */
const ESTAMPA={"borrado:prueba":1,"borrado:menor":1,"borrado:mayor":1};
/* pinta la figura una vez en un lienzo aparte (sin sombra y mirando a la derecha) y la guarda */
function estampa(asp,vr,fr,ke){const cl=asp+"|"+vr+"|"+fr+"|"+ke.toFixed(2);let s=SPR.get(cl);if(s)return s;
 s=document.createElement("canvas");const n=Math.ceil(SPR_R*2*ke);s.width=s.height=n;const c0=c,k0=K;
 c=s.getContext("2d");K=fr;c.setTransform(ke,0,0,ke,n/2,n/2);ASPECTO[asp]({sem:3+vr*41,ang:0,sinSombra:1,lat:QUIETO?0:Math.sin(fr/SPR_F*TAU)});
 c=c0;K=k0;SPR.set(cl,s);return s}

/* ---------- efectos de combate ---------- */
function efecto(f){const v=Math.max(0,f.v),p=1-v;
 if(f.tipo==="num"){const gris=f.tono==="gris",tam=f.grande?28:gris?16:21,y=f.y-p*32;
  c.save();c.font=(gris?"italic ":"")+tam+'px "IM Fell English",Georgia,serif';c.textAlign="center";c.globalAlpha=Math.min(1,v*2.4);
  c.lineWidth=3.6;c.lineJoin="round";c.strokeStyle="rgba("+PAPEL+",.92)";c.strokeText(f.txt,f.x,y);
  c.fillStyle=f.tono==="sangre"?"#8a1c12":f.tono==="hab"?"#4b3a6e":f.tono==="cura"?"#3f6b4a":gris?"#5b4f3e":TINTA;c.fillText(f.txt,f.x,y);c.restore()}
 else if(f.tipo==="rayo"){/* fase 5: trazo quebrado de tinta de color, del héroe al blanco, con una mancha donde cae */
  const dx=f.x-f.x0,dy=f.y-f.y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,n=Math.max(3,Math.round(L/34));
  c.save();c.strokeStyle=f.tono||TINTA;c.lineCap=c.lineJoin="round";
  for(let j=0;j<2;j++){c.globalAlpha=v*(j?.9:.3);c.lineWidth=j?1.6+v*2.2:6+v*5;c.beginPath();c.moveTo(f.x0,f.y0);
   for(let i=1;i<n;i++){const u=i/n,o=ruido(f.sem+i*3.1,K)*10*Math.sin(u*Math.PI);c.lineTo(f.x0+dx*u+nx*o,f.y0+dy*u+ny*o)}c.lineTo(f.x,f.y);c.stroke()}
  c.fillStyle=f.tono||TINTA;c.globalAlpha=v*.3;c.beginPath();c.arc(f.x,f.y,9+p*20,0,TAU);c.fill();
  c.globalAlpha=v*.8;for(let i=0;i<6;i++){const a=ruido(f.sem+i,3)*Math.PI,d=8+p*26*(.5+Math.abs(ruido(f.sem+i,4)));c.beginPath();c.arc(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,1.4+Math.abs(ruido(f.sem+i,5))*2.2,0,TAU);c.fill()}
  c.restore()}
 else if(f.tipo==="onda"){/* fase 5: cerco de aguada que se abre y se seca */
  const r=f.r*(.2+.8*Math.sqrt(p));c.save();c.fillStyle=c.strokeStyle=f.tono||TINTA;c.globalAlpha=v*.14;c.beginPath();c.arc(f.x,f.y,r,0,TAU);c.fill();
  c.globalAlpha=v*.75;c.lineWidth=1.5+v*3.5;c.beginPath();c.arc(f.x,f.y,r,0,TAU);c.stroke();c.restore()}
 else if(f.tipo==="tajo"){/* pincelada en media luna que cubre el arco del golpe y se desvanece */
  const m=Math.PI/3,r=f.r;c.save();c.translate(f.x,f.y);c.rotate(f.ang);c.fillStyle=TINTA;c.globalAlpha=v*.55;
  c.beginPath();c.arc(0,0,r,-m,m);c.arc(-r*.3,0,r*.93,m*.9,-m*.9,true);c.closePath();c.fill();
  c.globalAlpha=v*.75;c.strokeStyle=TINTA;c.lineWidth=1.8;c.lineCap="round";c.beginPath();c.arc(0,0,r+4,-m*.85,m*.7);c.stroke();c.restore()}
 else if(f.tipo==="muerte"){/* el Borrado se deshace en manchas que se abren y se secan */
  const z=f.esc||1;c.save();c.translate(f.x,f.y);c.fillStyle="#17131b";
  for(let i=0;i<9;i++){const a=f.ang+ruido(f.sem+i*1.7,0)*2.3,d=(6+Math.abs(ruido(f.sem+i*3.3,1))*32)*z*(.3+p*.95),r=(3+Math.abs(ruido(f.sem+i,2))*7)*z*(1-p*.5);
   c.globalAlpha=v*.75;c.beginPath();c.ellipse(Math.cos(a)*d,Math.sin(a)*d,r*1.3,r,a,0,TAU);c.fill()}
  c.globalAlpha=v*.45;c.beginPath();c.ellipse(0,0,16*z*(1-p*.35),12*z*(1-p*.35),f.ang,0,TAU);c.fill();c.restore()}
 else if(f.tipo==="salpica"){c.save();c.fillStyle=TINTA;c.globalAlpha=v*.7;
  for(let i=0;i<5;i++){c.beginPath();c.arc(f.x+ruido(f.sem+i,0)*9*(.4+p),f.y+ruido(f.sem+i,1)*9*(.4+p),1.2+Math.abs(ruido(f.sem+i,2))*2,0,TAU);c.fill()}c.restore()}}
function proyectil(q,alfa){const x=q.px+(q.x-q.px)*alfa,y=q.py+(q.y-q.py)*alfa;if(!seVe(x,y,40))return;
 c.save();c.translate(x,y);c.rotate(q.ang);c.strokeStyle=TINTA;c.lineCap="round";
 c.globalAlpha=.3;c.lineWidth=2;c.beginPath();c.moveTo(-34,0);c.lineTo(-9,0);c.stroke();
 c.globalAlpha=1;c.lineWidth=2.6;c.beginPath();c.moveTo(-11,0);c.lineTo(4,0);c.stroke();
 c.fillStyle=TINTA;c.beginPath();c.moveTo(10,0);c.lineTo(2,-3.4);c.lineTo(2,3.4);c.closePath();c.fill();c.restore()}

/* ---------- objetivos ---------- */
/* círculo de un objetivo: aguada, raya discontinua y, encima, el arco de lo que ya llevas hecho */
function zona(x,y,r,p,tono){c.save();c.translate(x,y);c.fillStyle=tono;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
 c.strokeStyle=TINTA;c.globalAlpha=.45;c.lineWidth=2.2;c.setLineDash([11,9]);c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.setLineDash([]);
 if(p>0){c.strokeStyle="#8a1c12";c.globalAlpha=.85;c.lineWidth=6;c.lineCap="round";c.beginPath();c.arc(0,0,r,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,p));c.stroke()}c.restore()}
/* FASE 7 · avisos del jefe: la forma del golpe en el suelo (cono, círculo o raya), que se va llenando de rojo hasta que cae */
function avisos(est){const A=est.avisos;if(!A)return;for(const a of A){const p=1-Math.max(0,a.t)/a.dura;c.save();c.translate(a.x,a.y);c.rotate(a.ang||0);
  const forma=k=>{c.beginPath();if(a.forma==="circulo")c.arc(0,0,a.r*k,0,TAU);else if(a.forma==="cono"){c.moveTo(0,0);c.arc(0,0,a.r*k,-a.medio,a.medio);c.closePath()}else c.rect(0,-a.ancho/2,a.largo*k,a.ancho)};
  c.fillStyle="#8a1c12";c.globalAlpha=.1;forma(1);c.fill();c.globalAlpha=.3;forma(a.forma==="raya"?p:Math.sqrt(p));c.fill();
  c.strokeStyle="#8a1c12";c.globalAlpha=.75;c.lineWidth=2.2;c.setLineDash([9,7]);forma(1);c.stroke();c.setLineDash([]);c.restore()}}
/* círculo que llama al jefe: aguada morada, cerco que late y una hoz pintada en el suelo */
function llamada(d,t){const lat=QUIETO?0:Math.sin(t*2);zona(d.x,d.y,d.r,0,"rgba(75,58,110,.16)");c.save();c.translate(d.x,d.y);
 c.strokeStyle="#4b3a6e";c.globalAlpha=.55+.2*lat;c.lineWidth=2.4;c.beginPath();c.arc(0,0,d.r*.62+lat*3,0,TAU);c.stroke();
 c.globalAlpha=.75;c.lineCap="round";c.lineWidth=3;c.beginPath();c.moveTo(-14,22);c.lineTo(8,-20);c.stroke();c.lineWidth=2.4;c.beginPath();c.arc(-6,-16,16,-1.9,-.1);c.stroke();c.restore()}
/* estandarte borrado: asta y bandera negra a medio borrar, que ondea. Sin bandera cuando ya se la han arrancado */
function estandarte(x,y,t,sin){c.save();c.translate(x,y);sombra(17,9);
 c.fillStyle="#4a3622";c.beginPath();c.ellipse(0,10,10,5.5,0,0,TAU);c.fill();c.strokeStyle=TINTA;c.lineWidth=1.4;c.stroke();
 linea(0,10,0,-68,4,1,"#4a3622");linea(1,10,1,-68,1.2,.75);
 c.fillStyle="#d9c08a";c.beginPath();c.arc(0,-70,3.6,0,TAU);c.fill();c.strokeStyle=TINTA;c.lineWidth=1.2;c.stroke();
 if(!sin){const w=QUIETO?0:Math.sin(t*2.6),w2=QUIETO?0:Math.sin(t*2.6+1.3),P=[[1,-65],[21,-62+w*2],[42,-64+w2*3],[38,-51+w*2],[44,-37+w2*3],[22,-34+w*2],[1,-36]];
  aguada(P,"#17131b",.93);tinta(tiembla(P,7,.7),1.9);
  c.save();c.strokeStyle="rgba("+PAPEL+",.75)";c.lineCap="round";c.lineWidth=3;c.beginPath();c.moveTo(8,-59);c.quadraticCurveTo(20,-49,34,-43);c.stroke();
  c.lineWidth=2;c.beginPath();c.moveTo(7,-45);c.lineTo(23,-53);c.stroke();c.restore()}
 else{linea(1,-63,10,-59,1.6,.8);linea(1,-52,8,-50,1.4,.7);linea(1,-40,6,-41,1.3,.6)}
 c.restore()}
/* fragmento que hay que recoger: una esquirla clara con un cerco rojo que late */
function fragmento(x,y,t,i){const lat=QUIETO?0:Math.sin(t*3+i*2);c.save();c.translate(x,y);
 c.strokeStyle="#8a1c12";c.globalAlpha=.4+.2*lat;c.lineWidth=1.7;c.beginPath();c.arc(0,0,21+lat*3,0,TAU);c.stroke();c.globalAlpha=1;
 c.fillStyle="rgba(58,40,20,.17)";c.beginPath();c.ellipse(4,9,11,6,0,0,TAU);c.fill();
 c.rotate(.3+i);c.fillStyle="#f1e8cf";c.strokeStyle=TINTA;c.lineWidth=1.9;c.lineJoin="round";
 c.beginPath();c.moveTo(0,-14);c.lineTo(9,-2);c.lineTo(3,13);c.lineTo(-7,8);c.lineTo(-9,-4);c.closePath();c.fill();c.stroke();
 linea(0,-14,-1,6,1,.5);linea(9,-2,-1,6,1,.4);c.restore()}
/* FASE 8 · cofre (ICONO TEMPORAL: el arte se hará cuando el motor esté terminado). Cerrado, con el arco de lo que llevas abriéndolo; abierto, la tapa levantada y vacío */
function cofre(k,t){const lat=QUIETO?0:Math.sin(t*2.4+k.x);c.save();c.translate(k.x,k.y);
 c.fillStyle="rgba(58,40,20,.17)";c.beginPath();c.ellipse(4,13,24,9,0,0,TAU);c.fill();c.lineJoin="round";c.strokeStyle=TINTA;c.lineWidth=2;
 if(!k.abierto){c.strokeStyle="#9a7a2c";c.globalAlpha=.4+.2*lat;c.lineWidth=1.7;c.beginPath();c.arc(0,0,30+lat*3,0,TAU);c.stroke();c.globalAlpha=1;c.strokeStyle=TINTA;c.lineWidth=2;
  c.fillStyle="#7a5a34";c.beginPath();c.rect(-19,-4,38,18);c.fill();c.stroke();
  c.fillStyle="#8d6b3f";c.beginPath();c.moveTo(-19,-4);c.quadraticCurveTo(-19,-19,0,-19);c.quadraticCurveTo(19,-19,19,-4);c.closePath();c.fill();c.stroke();
  c.fillStyle="#d9c08a";c.beginPath();c.rect(-4,-8,8,9);c.fill();c.stroke();linea(-9,-17,-9,14,1.2,.5);linea(9,-17,9,14,1.2,.5);
  if(k.prog>0){c.strokeStyle="#8a1c12";c.globalAlpha=.85;c.lineWidth=5;c.lineCap="round";c.beginPath();c.arc(0,0,34,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,k.prog/RTR.COFRES.seg));c.stroke()}}
 else{c.globalAlpha=.6;c.fillStyle="#3a2c1a";c.beginPath();c.rect(-19,-4,38,18);c.fill();c.stroke();c.fillStyle="#7a5a34";c.beginPath();c.rect(-19,2,38,12);c.fill();c.stroke();
  c.fillStyle="#8d6b3f";c.beginPath();c.moveTo(-19,-5);c.lineTo(-15,-22);c.lineTo(15,-22);c.lineTo(19,-5);c.closePath();c.fill();c.stroke()}
 c.restore()}
/* zona de salida: un arco de puerta a tinta dentro de un círculo verdoso que late */
function salida(s,t){const lat=QUIETO?0:Math.sin(t*2.2);zona(s.x,s.y,s.r,0,"rgba(70,110,84,.14)");c.save();c.translate(s.x,s.y);c.strokeStyle=TINTA;c.lineCap=c.lineJoin="round";
 c.globalAlpha=.4+.2*lat;c.lineWidth=2.4;c.beginPath();c.arc(0,0,s.r*.6+lat*4,0,TAU);c.stroke();
 c.globalAlpha=.85;c.lineWidth=3.2;c.beginPath();c.moveTo(-15,18);c.lineTo(-15,-6);c.arc(0,-6,15,Math.PI,0);c.lineTo(15,18);c.stroke();
 c.lineWidth=1.6;c.globalAlpha=.6;c.beginPath();c.moveTo(-22,18);c.lineTo(22,18);c.stroke();c.restore()}
/* capa 0 = lo que va en el suelo (círculos y salida); capa 1 = lo que se levanta (estandarte y fragmentos) */
function objetivos(est,t,capa){const O=est.obj;if(!O)return;
 if(!capa){for(const o of O.L){const d=o.d;if(o.estado!=="activo"||d.x==null||!seVe(d.x,d.y,d.r+20))continue;
   zona(d.x,d.y,d.r,d.seg?o.prog/d.seg:0,d.tipo==="aguantar"?"rgba(138,28,18,.08)":"rgba(96,112,128,.1)")}
  if(O.salida&&O.salida.activa&&seVe(O.salida.x,O.salida.y,O.salida.r+20))salida(O.salida,t);
  if(est.jefe&&est.jefe.estado==="llamada"&&seVe(est.jefe.d.x,est.jefe.d.y,est.jefe.d.r+20))llamada(est.jefe.d,t);avisos(est);return}
 if(est.cofres)for(const k of est.cofres)if(seVe(k.x,k.y,60))cofre(k,t);
 for(const o of O.L){const d=o.d;if(d.asp==="estandarte"&&seVe(d.x,d.y,90))estandarte(d.x,d.y,t,o.estado==="hecho");
  if(d.tipo==="recoger"&&o.estado==="activo")d.puntos.forEach((p,i)=>{if(!o.cog[i]&&seVe(p[0],p[1],40))fragmento(p[0],p[1],t,i)})}}
/* flechas en el borde de la pantalla: una grande a tinta hacia el objetivo principal (o la salida) y otras pequeñas, rojas, hacia los fragmentos */
function flechas(est){const O=est.obj;if(!O)return;const T=[];
 const pr=O.L.find(o=>o.mis==="principal"&&o.estado==="activo"&&o.d.x!=null);if(pr)T.push([pr.d.x,pr.d.y,1]);else if(O.salida&&O.salida.activa)T.push([O.salida.x,O.salida.y,1]);
 for(const o of O.L)if(o.d.tipo==="recoger"&&o.estado==="activo")o.d.puntos.forEach((p,i)=>{if(!o.cog[i])T.push([p[0],p[1],0])});
 for(const o of O.L)if(o.d.tipo==="marcados"&&o.estado==="activo")for(const b of est.borrados)if(b.enc===o.id&&!b.muerto)T.push([b.x,b.y,0]);   /* fase 8 */
 if(est.jefe&&est.jefe.estado==="llamada")T.push([est.jefe.d.x,est.jefe.d.y,0]);   /* fase 7: hacia el círculo que llama al jefe */
 const k=esc*dpr,m=58*dpr,w=cv.width,h=cv.height;
 for(const q of T){if(seVe(q[0],q[1],-30))continue;
  const sx=(q[0]-ojo.x)*k,sy=(q[1]-ojo.y)*k,f=Math.min((w/2-m)/Math.abs(sx||1e-6),(h/2-m)/Math.abs(sy||1e-6)),z=dpr*(q[2]?1.15:.7);
  c.save();c.translate(w/2+sx*f,h/2+sy*f);c.rotate(Math.atan2(sy,sx));c.scale(z,z);c.globalAlpha=q[2]?.9:.6;c.fillStyle=q[2]?TINTA:"#8a1c12";
  c.beginPath();c.moveTo(20,0);c.quadraticCurveTo(2,-4,-12,-14);c.quadraticCurveTo(-5,0,-12,14);c.quadraticCurveTo(2,4,20,0);c.fill();
  c.strokeStyle="rgba("+PAPEL+",.85)";c.lineWidth=1.5;c.stroke();c.restore()}}

/* ---------- una imagen ---------- */
const seVe=(x,y,m)=>x>ojo.x0-m&&x<ojo.x0+ojo.vw+m&&y>ojo.y0-m&&y<ojo.y0+ojo.vh+m;
function figura(e,alfa,t,libre){const f=ASPECTO[e.asp];if(!f)return;   /* libre: sin comprobar si cae en pantalla (lo llama rt-pintura.js, con otras coordenadas) */
 let x=e.x,y=e.y,ang=e.ang||0;
 if(e.px!=null){x=e.px+(e.x-e.px)*alfa;y=e.py+(e.y-e.py)*alfa;let d=ang-e.pang;d=Math.atan2(Math.sin(d),Math.cos(d));ang=e.pang+d*alfa}
 if(!libre&&!seVe(x,y,90*(e.esc||1)))return;
 if(ESTAMPA[e.asp]&&!(e.brote>0)){const z=e.esc||1,s=estampa(e.asp,e.sem%SPR_V,QUIETO?0:(Math.floor(t*7)+e.sem)%SPR_F,esc*dpr*z);
  /* al pegar da una embestida corta hacia delante; al recibir daño, un destello del color del papel */
  if(e.emb>0){const q=Math.sin(Math.min(1,e.emb/.2)*Math.PI)*8;x+=Math.cos(ang)*q;y+=Math.sin(ang)*q}
  c.save();c.translate(x,y);c.fillStyle="rgba(58,40,20,.17)";c.beginPath();c.ellipse(5*z,8*z,20*z,15*z,0,0,TAU);c.fill();
  c.rotate(ang);c.drawImage(s,-SPR_R*z,-SPR_R*z,SPR_R*2*z,SPR_R*2*z);
  if(e.gol>0){c.fillStyle="rgba("+PAPEL+",.62)";c.beginPath();c.ellipse(0,0,20*z,16*z,0,0,TAU);c.fill()}
  /* fase 5: marcado por una habilidad */
  if(e.estC){c.strokeStyle=e.estC;c.globalAlpha=.8;c.lineWidth=2.6;c.beginPath();c.arc(0,0,20*z,0,TAU);c.stroke()}   /* 6c: estado */
  if(e.enc){c.strokeStyle="#8a1c12";c.globalAlpha=.85;c.lineWidth=2.6;c.setLineDash([4,5]);c.beginPath();c.arc(0,0,27*z,0,TAU);c.stroke();c.setLineDash([])}   /* fase 8: señalado por un encargo */
  if(e.marca>0){c.strokeStyle="#4b3a6e";c.globalAlpha=Math.min(.85,e.marca);c.lineWidth=2.2;c.setLineDash([6,5]);c.beginPath();c.arc(0,0,24*z,0,TAU);c.stroke();c.setLineDash([])}
  c.restore();return}
 c.save();c.translate(x,y);if(e.esc)c.scale(e.esc,e.esc);f(e.px!=null?Object.assign({},e,{ang,t}):e);c.restore()}
function pinta(est,alfa){
 if(!c||!W||!est)return;
 const t=est.t;K=QUIETO?0:Math.floor(t*7);
 /* FASE 9a: si las imágenes pintadas están cargadas, pinta rt-pintura.js (cámara inclinada, figuras y decorado de Pollinations).
    Lo de aquí abajo (cenital, dibujado por código) se queda solo como reserva, por si las imágenes no cargan. */
 if(typeof RTP!=="undefined"&&RTP.listo()){RTP.pinta(est,alfa,{c,cv,W,H,dpr,esc,ALTO,velo:()=>velo||(velo=hazVelo()),efecto,zona,figura,ojo:o=>{ojo=o}});return}
 if(!suelo)suelo=hazSuelo();if(!velo)velo=hazVelo();
 /* qué trozo del mundo se ve: la cámara, recortada contra los bordes del mapa */
 const k=esc*dpr,vw=W/esc,vh=ALTO,cam=est.cam||{x:0,y:0},m=est.mapa,tam=m?m.tam:null;
 let cx=cam.px!=null?cam.px+(cam.x-cam.px)*alfa:cam.x,cy=cam.py!=null?cam.py+(cam.y-cam.py)*alfa:cam.y;
 if(tam){cx=tam[0]<=vw?tam[0]/2:Math.max(vw/2,Math.min(tam[0]-vw/2,cx));cy=tam[1]<=vh?tam[1]/2:Math.max(vh/2,Math.min(tam[1]-vh/2,cy))}
 ojo={x:cx,y:cy,x0:cx-vw/2,y0:cy-vh/2,vw,vh};
 c.setTransform(1,0,0,1,0,0);c.fillStyle="#3a2c1a";c.fillRect(0,0,cv.width,cv.height);
 c.setTransform(k,0,0,k,Math.round(-ojo.x0*k),Math.round(-ojo.y0*k));
 /* suelo */
 for(let bx=Math.floor(ojo.x0/BW)*BW;bx<ojo.x0+vw;bx+=BW)for(let by=Math.floor(ojo.y0/BH)*BH;by<ojo.y0+vh;by+=BH)c.drawImage(suelo,bx,by,BW+.6,BH+.6);
 if(tam){/* fuera del mapa, tinta; y una raya en el límite */
  c.save();c.fillStyle="rgba(40,28,14,.82)";c.beginPath();c.rect(ojo.x0-9,ojo.y0-9,vw+18,vh+18);c.rect(0,0,tam[0],tam[1]);c.fill("evenodd");
  c.strokeStyle=TINTA;c.lineWidth=5;c.globalAlpha=.7;c.strokeRect(0,0,tam[0],tam[1]);c.restore()}
 if(est.huellas)for(const e of est.huellas)figura(e,alfa,t);
 if(m&&m.muros){const L=[];for(let i=0;i<m.muros.length;i++){const w=m.muros[i];if(w[0]<ojo.x0+vw+20&&w[0]+w[2]>ojo.x0-20&&w[1]<ojo.y0+vh+20&&w[1]+w[3]>ojo.y0-20)L.push([w,i])}muros(L)}
 objetivos(est,t,0);
 const F=est.fx||[];for(const f of F)if(f.tipo==="muerte"&&seVe(f.x,f.y,90))efecto(f);   /* las manchas de los caídos, en el suelo */
 for(const L of[est.deco,est.borrados,est.heroe?[est.heroe]:null])if(L)for(const e of L)figura(e,alfa,t);
 objetivos(est,t,1);
 if(est.proy)for(const q of est.proy)proyectil(q,alfa);
 for(const f of F)if(f.tipo!=="muerte"&&seVe(f.x,f.y,f.m||90))efecto(f);
 c.setTransform(1,0,0,1,0,0);c.drawImage(velo,0,0);flechas(est);
}
return{get ALTO(){return ALTO},ajusta,pinta,ASPECTO,vista:()=>({W,H,esc,dpr,ojo})};
})();
