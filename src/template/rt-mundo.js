/* MOTOR EN TIEMPO REAL · MUNDO (fases 1-3, 2026-12-03). Encargo: docs/motor-tiempo-real.md.
   El estado del juego y su lógica: entidades, movimiento y colisiones. NO conoce el canvas (eso es rt-dibujo.js).
   - Un héroe de prueba que se mueve con el teclado por un mapa leído de DATOS (rt-mapas.json), sin atravesar muros ni obstáculos.
   - Muros: rectángulos [x,y,ancho,alto]. Obstáculos: círculos {x,y,r,asp}. Todo lo que se mueve choca como un círculo y RESBALA por lo que toca.
   - Fase 2: los Borrados (los mueve rt-ia.js) se empujan entre sí para no amontonarse y con el héroe. Para no comparar cada uno con todos,
     una REJILLA ESPACIAL apunta en qué casilla está cada uno y solo se miran los de las casillas vecinas.
   - La cámara (est.cam) sigue al héroe con retardo; el recorte contra los bordes del mapa lo hace el dibujo, que es quien sabe cuánto se ve.
   - Fase 3: el héroe sale de la ficha de un héroe real (rt-combate.js) y el combate se resuelve al final de cada paso.
   - Fase 4: la misión del mapa (objetivos, salida, victoria) la lleva rt-objetivos.js, también al final de cada paso.
   - Fase 5: habilidades y hechizos (rt-habilidades.js), justo antes del combate; h.kVel multiplica la velocidad del héroe.
   - 2026-12-06 (mapas grandes): REJILLA FIJA de muros y obstáculos (est.fijo). Cada casilla de FIJO unidades guarda qué muros y qué rocas
     tiene cerca (con un margen mayor que el radio de cualquier figura), así que choca() y RTC.tapado() solo miran esos y no el mapa entero.
   Las cifras salen de rt-reglas.js.
   API: RTM.MAPAS · RTM.mapa(id) · RTM.inicia(est,idMapa,fichaHeroe) · RTM.paso(est,dt,entrada) · RTM.cerca(est,x,y) → {w:[muros],o:[rocas]}. */
const RTM=(()=>{
const MAPAS=%%RT_MAPAS%%;
const CEL=64;   /* casilla de la rejilla espacial: mayor que el diámetro del Borrado más grande */
const FIJO=160,MARGEN=72;   /* rejilla fija: lado de la casilla y margen (mayor que el radio de cualquier figura: el Heraldo tiene 30) */
const NADA={w:[],o:[]};
function fijo(est){const m=est.mapa,cols=Math.ceil(m.tam[0]/FIJO)+1,fil=Math.ceil(m.tam[1]/FIJO)+1,C=new Array(cols*fil);
 const mete=(x0,y0,x1,y1,k,v)=>{const i0=Math.max(0,Math.floor((x0-MARGEN)/FIJO)),i1=Math.min(cols-1,Math.floor((x1+MARGEN)/FIJO)),j0=Math.max(0,Math.floor((y0-MARGEN)/FIJO)),j1=Math.min(fil-1,Math.floor((y1+MARGEN)/FIJO));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const q=j*cols+i;(C[q]||(C[q]={w:[],o:[]}))[k].push(v)}};
 for(const w of m.muros)mete(w[0],w[1],w[0]+w[2],w[1]+w[3],"w",w);
 for(const o of est.deco)if(o.r)mete(o.x-o.r,o.y-o.r,o.x+o.r,o.y+o.r,"o",o);
 est.fijo={cols,fil,C}}
/* muros y rocas cerca de (x,y): los de su casilla de la rejilla fija */
function cerca(est,x,y){const F=est.fijo;if(!F)return{w:est.mapa.muros,o:est.deco};const i=x/FIJO|0,j=y/FIJO|0;if(i<0||j<0||i>=F.cols||j>=F.fil)return NADA;return F.C[j*F.cols+i]||NADA}
const lim=(v,a,b)=>v<a?a:v>b?b:v;
const mapa=id=>MAPAS.find(m=>m.id===id)||MAPAS[0];
function inicia(est,id,f){
 const m=mapa(id),x=m.inicio[0],y=m.inicio[1];
 est.mapa=m;
 est.heroe=RTC.creaHeroe(f||RTC.ficha(RTR.HEROE_PRUEBA),x,y);
 est.proy=[];est.fx=[];est.bajas=0;est.fin=null;est.opc=est.opc||{auto:false};
 est.deco=(m.obstaculos||[]).map((o,i)=>({asp:"decorado:"+(o.asp||"roca"),pieza:o.pieza,x:o.x,y:o.y,r:o.r,esc:o.r/20,sem:11+i*13}));
 fijo(est);
 est.borrados=[];est.huellas=[];est.tHuella=0;est.orden=null;
 est.cam={x,y,px:x,py:y};
 const cols=Math.ceil(m.tam[0]/CEL)+1,fil=Math.ceil(m.tam[1]/CEL)+1;
 est.esp={cols,fil,cab:new Int32Array(cols*fil),sig:new Int32Array(256)};
 RTH.inicia(est,f||RTC.ficha(RTR.HEROE_PRUEBA));RTS.inicia(est,f);RTB.inicia(est,f||RTC.ficha(RTR.HEROE_PRUEBA));RTI.inicia(est);RTO.inicia(est);RTJ.inicia(est);if(typeof RTOL!=="undefined")RTOL.inicia(est);
 est.aliado=null;if(est.aliadoCfg&&typeof RTAL!=="undefined")RTAL.inicia(est,est.aliadoCfg);
 if(typeof RTPO!=="undefined")RTPO.inicia(est);   /* la campaña: el portador del corazón (rt-portador.js) */   /* la campaña: Orwen (rt-aliado.js) */   /* la campaña: el Olvido negro (rt-olvido.js) */
 est.aldea=null;if(m.aldea&&typeof RTCM!=="undefined")RTCM.inicia(est);est.patrulla=null;if(m.patrulla&&typeof RTPT!=="undefined")RTPT.inicia(est);   /* el arranque: la patrulla (rt-patrulla.js) */   /* la campaña, misión 3: Ceniza Mansa (rt-aldea.js) */
 if(typeof RTN!=="undefined")RTN.inicia(est);   /* combate asistido (2026-12-26), si está puesto en las opciones */
 if(m.brecha)RTBR.inicia(est)}   /* la Brecha (2026-12-11): otro director, solo si el mapa lo trae (rt-brecha.js) */
/* Saca el círculo «e» de muros, obstáculos y bordes del mapa. Varias pasadas, por si al salir de uno se mete en otro (esquinas). */
function choca(est,e){
 const m=est.mapa,aj=RTR.OBSTACULO.ajuste;
 for(let p=0;p<4;p++){let toca=false;const Q=cerca(est,e.x,e.y);
  for(const w of Q.w){
   const cx=lim(e.x,w[0],w[0]+w[2]),cy=lim(e.y,w[1],w[1]+w[3]),dx=e.x-cx,dy=e.y-cy,d2=dx*dx+dy*dy;
   if(d2>=e.r*e.r)continue;toca=true;
   if(d2>1e-9){const d=Math.sqrt(d2),k=(e.r-d)/d;e.x+=dx*k;e.y+=dy*k}
   else{/* el centro ha quedado dentro del muro: sale por el lado más cercano */
    const l=e.x-w[0],r=w[0]+w[2]-e.x,t=e.y-w[1],b=w[1]+w[3]-e.y,mn=Math.min(l,r,t,b);
    if(mn===l)e.x=w[0]-e.r;else if(mn===r)e.x=w[0]+w[2]+e.r;else if(mn===t)e.y=w[1]-e.r;else e.y=w[1]+w[3]+e.r}}
  for(const o of Q.o){
   const dx=e.x-o.x,dy=e.y-o.y,rr=e.r+o.r*aj,d2=dx*dx+dy*dy;if(d2>=rr*rr)continue;toca=true;
   const d=Math.sqrt(d2);if(d>1e-6){e.x=o.x+dx/d*rr;e.y=o.y+dy/d*rr}else e.x=o.x+rr}
  const x=lim(e.x,e.r,m.tam[0]-e.r),y=lim(e.y,e.r,m.tam[1]-e.r);if(x!==e.x||y!==e.y){e.x=x;e.y=y;toca=true}
  if(!toca)break}}
/* Empujones: los Borrados se apartan entre sí (el más pesado cede menos) y con el héroe (que los aparta, pero no atraviesa un grupo cerrado). */
function empuja(est){
 const B=est.borrados,n=B.length;if(!n)return;
 const E=est.esp,S=RTR.SEPARACION,h=est.heroe;if(E.sig.length<n)E.sig=new Int32Array(n*2);
 const{cols,fil,cab,sig}=E;cab.fill(-1);
 for(let i=0;i<n;i++){const e=B[i];if(e.nace>0){sig[i]=-2;continue}const c=lim(e.y/CEL|0,0,fil-1)*cols+lim(e.x/CEL|0,0,cols-1);e.cel=c;sig[i]=cab[c];cab[c]=i}
 for(let it=0;it<S.pasadas;it++)for(let i=0;i<n;i++){const a=B[i];if(sig[i]===-2)continue;const cx=a.cel%cols,cy=(a.cel/cols)|0;
  for(let oy=-1;oy<=1;oy++){const y=cy+oy;if(y<0||y>=fil)continue;
   for(let ox=-1;ox<=1;ox++){const x=cx+ox;if(x<0||x>=cols)continue;
    for(let j=cab[y*cols+x];j>=0;j=sig[j]){if(j<=i)continue;const b=B[j],dx=b.x-a.x,dy=b.y-a.y,rr=a.r+b.r,d2=dx*dx+dy*dy;if(d2>=rr*rr)continue;
     let d=Math.sqrt(d2),ux,uy;if(d>1e-4){ux=dx/d;uy=dy/d}else{const an=(i*.618+j*.382)*6.283;ux=Math.cos(an);uy=Math.sin(an);d=0}
     const o=(rr-d)*S.fuerza,pa=b.peso/(a.peso+b.peso);a.x-=ux*o*pa;a.y-=uy*o*pa;b.x+=ux*o*(1-pa);b.y+=uy*o*(1-pa);
     /* el que tiene delante a otro que está frenado lo apunta, y por qué lado le estorba: 1 izquierda, 2 derecha, 3 los dos (lo lee rt-ia.js) */
     if(!it){if(ux*a.ux+uy*a.uy>S.delante&&b.fren)a.tap|=(a.ux*uy-a.uy*ux>0?1:2);if(-(ux*b.ux+uy*b.uy)>S.delante&&a.fren)b.tap|=(b.uy*ux-b.ux*uy>0?1:2)}}}}}
 /* con el héroe */
 if(!(h.rueda>0))for(let i=0;i<n;i++){const e=B[i];if(sig[i]===-2)continue;const dx=e.x-h.x,dy=e.y-h.y,rr=e.r+h.r,d2=dx*dx+dy*dy;if(d2>=rr*rr)continue;
  const d=Math.sqrt(d2)||1e-4,o=rr-d,ph=Math.min(.5,S.heroeCede*e.peso);e.x+=dx/d*o*(1-ph);e.y+=dy/d*o*(1-ph);h.x-=dx/d*o*ph;h.y-=dy/d*o*ph}
 for(let i=0;i<n;i++)if(sig[i]!==-2)choca(est,B[i]);
 choca(est,h)}
/* con el combate asistido, rt-nuevo.js envuelve al paso de siempre; con el clásico, es este y nada más */
function paso(est,dt,ent){if(est.nuevo&&typeof RTN!=="undefined")RTN.paso(est,dt,ent,pasoBase);else pasoBase(est,dt,ent)}
function pasoBase(est,dt,ent){
 if(est.fin)return;   /* la partida ha terminado: el mundo se queda quieto */
 const h=est.heroe,H=RTR.HEROE,C=RTR.CAMARA,cam=est.cam;
 h.px=h.x;h.py=h.y;h.pang=h.ang;cam.px=cam.x;cam.py=cam.y;
 /* entrada: en diagonal no se corre más */
 let ix=ent?ent.x:0,iy=ent?ent.y:0;const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
 const a=1-Math.exp(-H.arranque*dt);const vel=H.vel*(h.kVel||1)*(h.kEq||1)*(h.kArb||1)*(h.kCam||1)*(h.kEst==null?1:h.kEst)*(h.enraizado>0?RTR.PORTADOR.raices.k:1);if(h.enraizado>0)h.enraizado-=dt;   /* enraizado: las raíces del portador y la bestia de raíz (misión 2) · kArb: Bastión andante (árbol) */h.vx+=(ix*vel-h.vx)*a;h.vy+=(iy*vel-h.vy)*a;
 if(!l&&Math.hypot(h.vx,h.vy)<4)h.vx=h.vy=0;
 const x0=h.x,y0=h.y;h.x+=h.vx*dt;h.y+=h.vy*dt;choca(est,h);
 /* los enemigos deciden y se mueven; después todos se empujan */
 RTI.paso(est,dt);empuja(est);
 /* misión 2: la primera vez que se ve un cartógrafo borrado, una línea de la narración (docs/mision-2.md) */
 if(!est.vioCarto&&est.n%15===0)for(const b of est.borrados)if(b.tipo==="cartografo"&&!b.muerto&&!(b.nace>0)&&Math.hypot(b.x-h.x,b.y-h.y)<700){est.vioCarto=1;est.aviso={txt:"Lleva el sombrero de un cartógrafo y la cara de nadie.",n:est.n};break}RTS.paso(est,dt,ent);RTH.paso(est,dt,ent);RTB.paso(est,dt);RTC.paso(est,dt,ent);RTJ.paso(est,dt);RTO.paso(est,dt);if(est.aliado)RTAL.paso(est,dt);if(est.corazon)RTPO.paso(est,dt);if(est.olvido)RTOL.paso(est,dt);if(est.aldea)RTCM.paso(est,dt);if(est.patrulla)RTPT.paso(est,dt);if(est.brecha)RTBR.paso(est,dt,ent);
 /* la velocidad que cuenta es la que de verdad ha podido recorrer: así resbala por los muros y no «empuja» contra ellos */
 h.vx=(h.x-x0)/dt;h.vy=(h.y-y0)/dt;const v=Math.hypot(h.vx,h.vy);
 h.mov=Math.min(1,v/H.vel);h.fase+=v*dt*H.zancada;
 /* mira hacia donde camina (decisión de Nacho, 2026-12-03; el ataque se decidirá en la fase 3) */
 if(l>0){let d=Math.atan2(iy,ix)-h.ang;d=Math.atan2(Math.sin(d),Math.cos(d));h.ang+=d*(1-Math.exp(-H.giro*dt))}
 /* huellas de tinta que se van secando */
 if(h.mov>.3){est.tHuella-=dt;if(est.tHuella<=0){est.tHuella=H.huella;est.huellas.push({asp:"marca:huella",sem:est.n,x:h.x,y:h.y,ang:h.ang,v:1})}}
 for(const u of est.huellas)u.v-=dt/4;while(est.huellas.length&&est.huellas[0].v<=0)est.huellas.shift();
 /* cámara */
 const k=1-Math.exp(-C.suavidad*dt);cam.x+=(h.x+h.vx/H.vel*C.adelanto-cam.x)*k;cam.y+=(h.y+h.vy/H.vel*C.adelanto-cam.y)*k}
/* rehaz: cuando cambian los muros a mitad de partida (la plaza de Ceniza Mansa se abre) */
return{MAPAS,mapa,inicia,paso,choca,cerca,rehaz:fijo};
})();
