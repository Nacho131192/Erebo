/* MOTOR EN TIEMPO REAL · ENEMIGOS (fase 2, 2026-12-03). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA.
   Cuándo y dónde aparecen los Borrados y cómo persiguen al héroe. NO conoce el canvas. Las cifras salen de rt-reglas.js y los datos del mapa.
   - MAPA DE RUTAS: una rejilla invisible de casillas de CASILLA unidades. Cada pocas décimas de segundo se calcula, para todas las casillas
     a la vez, a cuántos pasos queda el héroe rodeando muros y rocas. Cada Borrado solo mira las casillas de su alrededor y va a la que
     esté más cerca del héroe: así 200 enemigos cuestan casi lo mismo que 20, y entran por las puertas en vez de pegarse a la pared.
     Cuando ya ve al héroe en línea recta, sin muros por medio, va derecho hacia él (si no, llegarían todos en fila por el mismo carril).
     2026-12-06 (mapas grandes): el mapa de rutas solo se extiende hasta RTR.IA.alcance casillas de camino desde el héroe. Más lejos no hace falta
     rodear nada al detalle: el Borrado va derecho hacia él (resbalando por los muros) hasta que entra en la zona calculada.
     La rejilla se rellena marcando cada muro y cada roca solo en sus casillas, y guarda qué casillas se alcanzan desde el inicio (conex),
     para no hacer aparecer a nadie en una bolsa cerrada.
   - APARICIÓN (datos del mapa):
       apariciones: [{x,y,r,n,enemigo|mezcla,t}]              puntos fijos, una vez, en el segundo t
       oleadas:     [{t,cada,n,crece,donde,enemigo|mezcla}]   en el segundo t y luego cada «cada» segundos; cada vez «crece» más
                    donde: "alrededor" (en un anillo fuera de la pantalla, alrededor del héroe) o "bordes" (en el borde del mapa)
                    mezcla: {tipo:peso,…} reparte los tipos al azar
     Nunca hay más de RTR.APARICION.tope vivos. El azar es el de la partida (est.azar), con semilla.
   - En esta fase persiguen siempre, desde que aparecen (decisión de Nacho). No hacen daño: el combate es la fase 3.
   API: RTI.inicia(est) · RTI.paso(est,dt) · RTI.crea(est,tipo,x,y) · RTI.horda(est,n). */
const RTI=(()=>{
const CASILLA=40,LEJOS=1e9,TAU=Math.PI*2;
const DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1];
const REJ=new WeakMap();
/* Casillas por las que no se puede pasar: las que tocan un muro o una roca, con la holgura de un Borrado. Una vez por mapa. */
function rejilla(m){let g=REJ.get(m);if(g)return g;
 const cols=Math.ceil(m.tam[0]/CASILLA),fil=Math.ceil(m.tam[1]/CASILLA),bloq=new Uint8Array(cols*fil),hol=RTR.IA.holgura,aj=RTR.OBSTACULO.ajuste,C=CASILLA;
 /* cada muro y cada roca marca solo las casillas que tiene alrededor (mismo resultado que mirar cada casilla contra todo el mapa) */
 const caja=(x0,y0,x1,y1,f)=>{const i0=Math.max(0,Math.floor(x0/C)),i1=Math.min(cols-1,Math.floor(x1/C)),j0=Math.max(0,Math.floor(y0/C)),j1=Math.min(fil-1,Math.floor(y1/C));
  for(let y=j0;y<=j1;y++)for(let x=i0;x<=i1;x++)if(!bloq[y*cols+x]&&f((x+.5)*C,(y+.5)*C))bloq[y*cols+x]=1};
 for(const w of m.muros)caja(w[0]-hol,w[1]-hol,w[0]+w[2]+hol,w[1]+w[3]+hol,(cx,cy)=>Math.hypot(cx-Math.max(w[0],Math.min(w[0]+w[2],cx)),cy-Math.max(w[1],Math.min(w[1]+w[3],cy)))<hol);
 for(const o of m.obstaculos||[]){const R=o.r*aj+hol*.7;caja(o.x-R,o.y-R,o.x+R,o.y+R,(cx,cy)=>Math.hypot(cx-o.x,cy-o.y)<R)}
 /* casillas a las que se llega desde el inicio */
 const conex=new Uint8Array(cols*fil),p0=m.inicio?Math.min(fil-1,m.inicio[1]/C|0)*cols+Math.min(cols-1,m.inicio[0]/C|0):-1,pila=[];
 if(p0>=0&&!bloq[p0]){conex[p0]=1;pila.push(p0)}
 while(pila.length){const k=pila.pop(),x=k%cols,y=(k/cols)|0;for(let q=0;q<4;q++){const nx=x+DX[q],ny=y+DY[q];if(nx<0||ny<0||nx>=cols||ny>=fil)continue;const j=ny*cols+nx;if(!conex[j]&&!bloq[j]){conex[j]=1;pila.push(j)}}}
 if(pila.length===0&&!conex.some(v=>v))for(let k=0;k<conex.length;k++)conex[k]=bloq[k]?0:1;
 g={cols,fil,bloq,conex,dist:new Float32Array(cols*fil),md:new Float32Array(cols*fil*8+8),mi:new Int32Array(cols*fil*8+8)};REJ.set(m,g);return g}
const casilla=(g,x,y)=>{const cx=Math.max(0,Math.min(g.cols-1,x/CASILLA|0)),cy=Math.max(0,Math.min(g.fil-1,y/CASILLA|0));return cy*g.cols+cx};
/* ¿Hay paso libre en línea recta de (x0,y0) a (x1,y1)? Se mira la rejilla a saltos de media casilla. */
function despejado(g,x0,y0,x1,y1,d){const n=Math.ceil(d/(CASILLA*.5)),sx=(x1-x0)/n,sy=(y1-y0)/n;
 for(let i=1;i<n;i++)if(g.bloq[casilla(g,x0+sx*i,y0+sy*i)])return false;return true}
/* A cuántos pasos queda el héroe desde cada casilla (Dijkstra con montículo; en diagonal no se cortan esquinas). */
function rutas(est){const g=est.ia.rj,{cols,fil,bloq,dist,md,mi}=g;dist.fill(LEJOS);
 let n=0;const mete=(d,i)=>{let k=n++;while(k>0){const p=(k-1)>>1;if(md[p]<=d)break;md[k]=md[p];mi[k]=mi[p];k=p}md[k]=d;mi[k]=i};
 const T=RTS.blancoIA(est),c0=casilla(g,T.x,T.y);   /* 6c: si hay señuelo, las rutas van a él */dist[c0]=0;mete(0,c0);
 const lim=RTR.IA.alcance||LEJOS;   /* más allá, no se calcula: el Borrado va derecho */
 while(n>0){const d=md[0],i=mi[0];n--;if(d>lim)break;
  if(n>0){const ld=md[n],li=mi[n];let k=0;for(;;){let h=2*k+1;if(h>=n)break;if(h+1<n&&md[h+1]<md[h])h++;if(md[h]>=ld)break;md[k]=md[h];mi[k]=mi[h];k=h}md[k]=ld;mi[k]=li}
  if(d>dist[i])continue;const x=i%cols,y=(i/cols)|0;
  for(let q=0;q<8;q++){const nx=x+DX[q],ny=y+DY[q];if(nx<0||ny<0||nx>=cols||ny>=fil)continue;const j=ny*cols+nx;if(bloq[j])continue;
   if(q>3&&(bloq[y*cols+nx]||bloq[ny*cols+x]))continue;
   const nd=d+(q>3?1.4142:1);if(nd<dist[j]){dist[j]=nd;mete(nd,j)}}}}

/* ---------- aparición ---------- */
function crea(est,tipo,x,y){const B=RTR.BORRADOS[tipo]||RTR.BORRADOS.errante,e=est.borrados;
 if(e.length>=RTR.APARICION.tope)return null;
 const b={tipo,asp:B.asp,x,y,px:x,py:y,vx:0,vy:0,ang:Math.atan2(est.heroe.y-y,est.heroe.x-x),r:B.radio,esc:B.esc,peso:B.peso,vel:B.vel*(.92+est.azar()*.16),
  sem:1+(est.ia.cuenta++*17)%9973,nace:RTR.APARICION.dura,brote:1,ux:0,uy:0,tap:0,fren:0,
  nombre:B.nombre,cal:B.cal,acierta:B.acierta,def:B.def,evita:B.evita,evita5:B.evita5,a:B.a,ap:B.ap,dano:B.dano,hp:B.vida*RTR.COMBATE.herida,hpMax:B.vida*RTR.COMBATE.herida,cd:.3+est.azar()*.6,emb:0,gol:0,muerto:0,
  /* fase 6a: sus reglas (rg), su Vida de tabla, cuánto lleva sin tocar al héroe y cuándo puede usar Etéreo */
  vida:B.vida,rg:B.rg||{},fuera:9,frac:0,sinEt:0,lento:0,et:RTR.REGLAS.etereoCada[0]*est.azar()+4};b.pang=b.ang;e.push(b);/* plazas pendientes de un encargo de señalados (se fueron al aparecer un jefe): las hereda el siguiente que aparece */
 if(est.obj)for(const o of est.obj.L)if(o.d.tipo==="marcados"&&o.estado==="activo"&&o.pend>0){b.enc=o.id;o.pend--;break}
 return b}
const libre=(est,x,y)=>{const m=est.mapa,g=est.ia.rj;if(x<30||y<30||x>m.tam[0]-30||y>m.tam[1]-30)return false;const c=casilla(g,x,y);return!g.bloq[c]&&g.conex[c]===1};
/* busca un sitio libre y alcanzable según «donde»; si no lo encuentra, devuelve null */
function sitio(est,donde,p){const A=RTR.APARICION,h=est.heroe,m=est.mapa,az=est.azar;
 for(let k=0;k<40;k++){let x,y;
  if(donde==="punto"){const a=az()*TAU,d=Math.sqrt(az())*(p.r||60);x=p.x+Math.cos(a)*d;y=p.y+Math.sin(a)*d}
  else if(donde==="bordes"){const l=az()*4|0,u=az();x=l===0?40:l===1?m.tam[0]-40:40+u*(m.tam[0]-80);y=l===2?40:l===3?m.tam[1]-40:40+u*(m.tam[1]-80)}
  else{const a=az()*TAU,d=A.cerca+az()*(A.lejos-A.cerca);x=h.x+Math.cos(a)*d;y=h.y+Math.sin(a)*d}
  if(libre(est,x,y))return[x,y]}
 return null}
function tipoDe(est,o){if(!o.mezcla)return o.enemigo||"errante";let t=0;for(const k in o.mezcla)t+=o.mezcla[k];let r=est.azar()*t;for(const k in o.mezcla){r-=o.mezcla[k];if(r<=0)return k}return"errante"}
function suelta(est,o,n,donde,p){for(let i=0;i<n;i++){if(est.borrados.length>=RTR.APARICION.tope)return;
  const s=sitio(est,donde,p)||(donde!=="punto"&&sitio(est,donde==="bordes"?"alrededor":"bordes"));if(s)crea(est,tipoDe(est,o),s[0],s[1])}}
function horda(est,n){suelta(est,{mezcla:{errante:6,acechador:3,capataz:1}},n,"alrededor")}

function inicia(est){const m=est.mapa;
 est.ia={rj:rejilla(m),tRuta:0,cuenta:0,ol:(m.oleadas||[]).map(o=>({o,prox:o.t||0,k:0})),ap:(m.apariciones||[]).map(a=>({a,hecho:false}))};
 rutas(est)}
function paso(est,dt){const ia=est.ia,I=RTR.IA,h=RTS.blancoIA(est),g=ia.rj;   /* h: a quién persiguen (el héroe o un señuelo, fase 6c) */
 if(--ia.tRuta<=0){ia.tRuta=I.cadaRuta;rutas(est)}
 /* quién aparece ahora */
 for(const x of ia.ap)if(!x.hecho&&est.t>=(x.a.t||0)){x.hecho=true;suelta(est,x.a,x.a.n||1,"punto",x.a)}
 /* mientras pelea un jefe, las oleadas del mapa se paran (su reloj también) y solo llegan los Borrados que llama él */
 if(est.jefe&&est.jefe.estado==="lucha")for(const x of ia.ol)x.prox+=dt;
 else for(const x of ia.ol)while(est.t>=x.prox){suelta(est,x.o,Math.max(1,Math.round(((x.o.n||1)+(x.o.crece||0)*x.k)*(est.factorOleadas||1)*RTO.masDones(est))),x.o.donde||"alrededor");x.k++;x.prox=x.o.cada?x.prox+x.o.cada:Infinity}
 if(est.orden){if(est.orden.horda)horda(est,est.orden.horda);est.orden=null}
 /* persecución */
 const gi=1-Math.exp(-I.giro*dt),{cols,fil,bloq,dist}=g;
 for(const e of est.borrados){e.px=e.x;e.py=e.y;e.pang=e.ang;
  if(e.nace>0){e.nace-=dt;e.brote=Math.max(0,e.nace/RTR.APARICION.dura);continue}
  const hx=h.x-e.x,hy=h.y-e.y,dh=Math.hypot(hx,hy)||1e-6;let ux=hx/dh,uy=hy/dh,v=e.vel;
  /* fase 6a · Etéreo (de la casa): cada cierto tiempo se desvanece y reaparece unas pulgadas más cerca del héroe; después anda más despacio un momento */
  if(e.lento>0){e.lento-=dt;v*=RTR.REGLAS.etereoLento}
  if(e===h)continue;   /* el cebo no se persigue a sí mismo */
  if(e.rg.etereo&&!RTS.quieto(e)&&(e.et-=dt)<=0){const K=RTR.REGLAS,P=RTR.COMBATE.pulgada;e.et=1;
   if(!(e.sinEt>0)&&dh>K.etereoMin*P&&dh<K.etereoMax*P){const s=Math.min(K.etereoSalto*P,dh-e.r-h.r-24),tx=e.x+ux*s,ty=e.y+uy*s;
    if(s>P&&![[0,0],[e.r,0],[-e.r,0],[0,e.r],[0,-e.r]].some(o=>RTC.tapado(est,tx+o[0],ty+o[1]))){
     RTC.fx(est,{tipo:"onda",x:e.x,y:e.y,r:e.r+10,tono:"#4b3a6e",m:120,v:1,dura:.45});RTC.fx(est,{tipo:"onda",x:tx,y:ty,r:e.r+16,tono:"#4b3a6e",m:120,v:1,dura:.55});
     e.x=e.px=tx;e.y=e.py=ty;e.vx=e.vy=0;e.lento=K.etereoDura;e.et=K.etereoCada[0]+est.azar()*(K.etereoCada[1]-K.etereoCada[0]);continue}}}
  if(dh<e.r+h.r+I.contacto)v=0;                                   /* ya le ha alcanzado: se queda a su lado */
  else if(dh>CASILLA*1.6&&!(dh<I.vista&&despejado(g,e.x,e.y,h.x,h.y,dh))){   /* si le ve en línea recta, va derecho; si no, por el mapa de rutas */const ci=casilla(g,e.x,e.y),cx=ci%cols,cy=(ci/cols)|0,mio=bloq[ci];let mej=mio?LEJOS:dist[ci],bj=-1;
   for(let q=0;q<8;q++){const nx=cx+DX[q],ny=cy+DY[q];if(nx<0||ny<0||nx>=cols||ny>=fil)continue;const j=ny*cols+nx;
    if(dist[j]>=mej)continue;if(q>3&&!mio&&(bloq[cy*cols+nx]||bloq[ny*cols+cx]))continue;mej=dist[j];bj=j}
   if(bj>=0){const tx=(bj%cols+.5)*CASILLA-e.x,ty=(((bj/cols)|0)+.5)*CASILLA-e.y,tl=Math.hypot(tx,ty)||1e-6;ux=tx/tl;uy=ty/tl}}
  /* 6c: estados y bombas. 0 = Aturdido (quieto); −1 = Acobardado (huye); si no, lo que le frenan */ {const k=RTS.velB(est,e);if(k<0){ux=-ux;uy=-uy;v=e.vel}else v*=k}
  e.ux=ux;e.uy=uy;
  /* tiene delante a otro que está parado (lo apunta rt-mundo.js al empujarse): no empuja. Si solo le estorba por un lado, lo rodea
     por el otro; si le estorban por los dos, ya está encajado en el corro y hace cola. */
  if(dh>I.corro)e.tap=0;   /* lejos del héroe no se hace cola: de camino van a toda velocidad */
  e.fren=e.tap||!v?1:0;    /* frenado: ha llegado al héroe o tiene a otro frenado delante. Los frenados son los que estorban a los de atrás */
  if(e.tap&&v){if(e.tap===3)v*=I.cola;else{const s=e.tap===1?-1:1,lx=-uy*s,ly=ux*s;ux=ux*I.cola+lx*I.rodeo;uy=uy*I.cola+ly*I.rodeo}}e.tap=0;
  e.vx+=(ux*v-e.vx)*gi;e.vy+=(uy*v-e.vy)*gi;e.x+=e.vx*dt;e.y+=e.vy*dt;
  /* mira hacia donde va; parado, mira al héroe */
  const sp=Math.hypot(e.vx,e.vy);let d=(sp>12?Math.atan2(e.vy,e.vx):Math.atan2(hy,hx))-e.ang;d=Math.atan2(Math.sin(d),Math.cos(d));e.ang+=d*gi}}
return{CASILLA,inicia,paso,crea,suelta,horda,rejilla};
})();
