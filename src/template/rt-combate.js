/* MOTOR EN TIEMPO REAL · COMBATE (fase 3, 2026-12-03). Encargo: docs/motor-tiempo-real.md, apartado 4. Todo DE LA CASA y PROVISIONAL.
   Traduce las fichas a tiempo real y resuelve los golpes. NO conoce el canvas. Las cifras salen de rt-reglas.js (RTR.COMBATE).
   - Calidad X+  -> probabilidad de impactar (7-X)/6 (al héroe se le mejora en RTR.COMBATE.punteria).
   -       - Defensa X+ -> probabilidad de evitar cada impacto (7-X-Penetración)/6.
   - Vida        -> puntos de vida = Vida x RTR.COMBATE.herida.  - A(n) -> golpes (o proyectiles) por ataque.
   - Alcance     -> 1" = RTR.COMBATE.pulgada unidades. Sin alcance, cuerpo a cuerpo.
   EL HÉROE (decisiones de Nacho, 2026-12-03): pega con la barra espaciadora o, con «ataque automático», solo.
   CUERPO A CUERPO: siempre dentro de un arco de 120 grados hacia donde mira (60 a cada lado), al más cercano que esté dentro y pegado.
   A DISTANCIA: sin arco; dispara al más cercano que tenga a tiro, mire hacia donde mire (cambiado el mismo día, tras probarlo).
   ACIERTO: el héroe tiene su propia estadística (heroe.acierto, hoy RTR.COMBATE.aciertoHeroe = 60 %) y la Calidad ya no cuenta para él.
   De sus aciertos, cada tipo de Borrado evita una parte (BORRADOS.x.evita, hoy 40 %: el 60 % hace daño).
   ESQUIVA: la otra estadística propia del héroe (heroe.esquiva); hoy sale de su Defensa. Las dos subirán con niveles y equipo.
     · Cuerpo a cuerpo: los A(n) golpes se reparten entre los enemigos del arco, empezando por el más cercano.
     · A distancia: A(n) proyectiles hacia el más cercano del arco; se paran en muros y rocas, y el primero que tocan tira Calidad y Defensa.
     · Si lleva las dos armas, usa la de cuerpo a cuerpo cuando tiene a alguien pegado y la de distancia si no.
     · Con la barra y sin nadie en el arco, golpea o dispara al frente. En automático solo ataca si hay alguien.
   LOS BORRADOS pegan al tocar al héroe, cada uno a su ritmo. Tras recibir daño, el héroe tiene un respiro en el que nadie puede herirle.
   Cuando el héroe se queda sin vida, est.fin se rellena y la partida termina (la vista enseña la hoja final).
   Reglas especiales de armas y unidades (Guardia, Embestida, Furioso, Certero…): fase 6. Aquí solo lo de arriba.
   Fase 5: las habilidades (rt-habilidades.js) dejan en el héroe bAcC, bEsq, bAp y bExtra, y en los Borrados marca/mDef/mLi; aquí se aplican.
   API: RTC.ficha(h) · RTC.armasDe(h) · RTC.creaHeroe(ficha,x,y) · RTC.paso(est,dt,entrada). */
const RTC=(()=>{
const lim=(v,a,b)=>v<a?a:v>b?b:v;
const pImp=cal=>lim((7-cal)/6,0,1),pEvi=(def,ap)=>lim((7-def-(ap||0))/6,0,1);
/* el héroe: si RTR.COMBATE fija sus probabilidades, mandan esas; si no (null), las de la tabla */
const pImpH=h=>h.acierto!=null?h.acierto:pImp(h.cal-RTR.COMBATE.punteria);
/* lo que evita un Borrado de los golpes del héroe */
const pEviB=(e,ap)=>e.evita!=null?e.evita:pEvi(e.def,ap);
const pEviH=(h,ap)=>lim((h.esquiva!=null?h.esquiva-(ap||0)/6:pEvi(h.def,ap))+(h.bEsq||0),0,1);
/* fase 5: Penetración que añaden las habilidades (h.bAp) y lo que evita de menos un Borrado marcado (e.mDef). Se cuenta en sextos, aparte de «evita» */
const eviB=(e,ap,mas)=>lim(pEviB(e,ap)-(mas+(e.marca>0?e.mDef||0:0))/6,0,1);
/* «18", A3, Penetración(1), Certero» -> {alc:18,a:3,ap:1,reglas:["Certero"]} */
function arma(n,k){const w={n:String(n).trim(),alc:0,a:1,ap:0,reglas:[]};
 String(k||"").split(/,(?![^(]*\))/).forEach(p=>{p=p.trim();if(!p)return;let m;
  if((m=p.match(/^(\d+)\s*["″]$/)))w.alc=+m[1];else if((m=p.match(/^A(\d+)$/i)))w.a=+m[1];
  else if((m=p.match(/^(?:AP|PA|Penetración)\(\+?(\d+)\)$/i)))w.ap=+m[1];else w.reglas.push(p)});return w}
/* armas del héroe: las equipadas (equipo.js) o, si no tiene, las de su ficha */
function armasDe(h){let L=[];try{if(typeof EQ!=="undefined"&&h.eq)L=EQ.weapons(h)||[]}catch(e){L=[]}
 if(!L.length)L=(h.sk||[]).filter(s=>s.g==="equipo"&&/(^|[\s,])A\d+/.test(s.k||"")).map(s=>({n:s.n,k:s.k}));
 if(!L.length)L=[{n:"Golpe",k:"A1"}];return L.map(x=>arma(x.n,x.k))}
/* lo que el motor necesita de un héroe de la Taberna */
function ficha(h){const A=armasDe(h);return{nombre:h.name||"Héroe",clase:h.prof||"",raza:h.raza||"",nivel:h.nivel||1,
 poder:+h.pwMax||0,lanz:+((((h.sk||[]).find(s=>/^Lanzador\(\d+\)/.test(s.n||""))||{}).n||"").match(/\d+/)||[0])[0],spk:h.spk||"",habs:(h.sk||[]).filter(s=>s.g==="hab").map(s=>s.n),
 cal:+h.cal||4,def:+h.def||4,acierto:RTR.COMBATE.aciertoHeroe,esquiva:pEvi(+h.def||4,0),vida:+(h.hpMax||h.hp)||3,armas:A,cuerpo:A.find(w=>!w.alc)||null,dist:A.find(w=>w.alc)||null}}
function creaHeroe(f,x,y){const H=RTR.HEROE,v=f.vida*RTR.COMBATE.herida;
 return{asp:"heroe:prueba",sem:5,x,y,px:x,py:y,r:H.radio,vx:0,vy:0,ang:0,pang:0,fase:0,mov:0,
  nombre:f.nombre,cal:f.cal,def:f.def,acierto:f.acierto,esquiva:f.esquiva,hp:v,hpMax:v,cuerpo:f.cuerpo,dist:f.dist,cd:0,inv:0,golpe:0,dol:0}}

function fx(est,o){const F=est.fx;F.push(o);if(F.length>180)F.shift()}
const texto=(est,x,y,txt,tono,grande)=>fx(est,{tipo:"num",x:x+(est.azar()-.5)*14,y:y-14,txt,tono,grande:grande?1:0,v:1,dura:.85});
/* un enemigo recibe «her» heridas */
function hiere(est,e,her,ux,uy){const C=RTR.COMBATE;e.hp-=her*C.herida;e.gol=.14;e.x+=ux*C.empujon/e.peso;e.y+=uy*C.empujon/e.peso;
 texto(est,e.x,e.y-e.r,String(her*C.herida),"dano",her>1);
 if(e.hp<=0&&!e.muerto){e.muerto=1;est.bajas++;fx(est,{tipo:"muerte",x:e.x,y:e.y,esc:e.esc,sem:e.sem,ang:Math.atan2(uy,ux),v:1,dura:1.5})}}
/* quién está a tiro dentro del arco. Devuelve el arma que toca usar y los blancos, del más cercano al más lejano */
function apunta(est){const h=est.heroe,C=RTR.COMBATE,medio=C.arco*Math.PI/360,cu=[],di=[];
 const aD=h.dist?h.dist.alc*C.pulgada:0;
 for(const e of est.borrados){if(e.nace>0||e.muerto)continue;const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)-e.r;
  if(d>C.cuerpo&&d>aD)continue;let a=Math.atan2(dy,dx)-h.ang;a=Math.atan2(Math.sin(a),Math.cos(a));
  /* el arco solo cuenta para el cuerpo a cuerpo; a distancia dispara al más cercano que tenga a tiro, esté donde esté */
  if(h.cuerpo&&d<=C.cuerpo&&Math.abs(a)<=medio)cu.push([d,e]);else if(h.dist&&d<=aD)di.push([d,e])}
 const ord=L=>L.sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
 if(cu.length)return{arma:h.cuerpo,blancos:ord(cu)};
 if(di.length)return{arma:h.dist,blancos:ord(di)};
 return{arma:h.dist||h.cuerpo,blancos:[]}}
function ataca(est,o){const h=est.heroe,C=RTR.COMBATE,w=o.arma,az=est.azar;if(!w)return;
 const t=o.blancos[0],ang=t?Math.atan2(t.y-h.y,t.x-h.x):h.ang;h.golpe=1;
 if(!w.alc){h.cd=C.ciclo;fx(est,{tipo:"tajo",x:h.x,y:h.y,ang,r:C.cuerpo+16,v:1,dura:.26});
  if(!o.blancos.length)return;const R=new Map();
  for(let i=0;i<w.a;i++){const e=o.blancos[i%o.blancos.length],r=R.get(e)||{imp:0,her:0};R.set(e,r);
   /* fase 5: mejoras del héroe y marcas del enemigo. Luchador impredecible: a suertes, +1 a impactar o Penetración +1 */
   let pi=pImpH(h)+(h.bAcC||0),mas=h.bAp||0;if(e.marca>0&&e.mLi){if(az()<.5)mas++;else pi+=1/6}
   if(az()<pi){r.imp++;if(!(az()<eviB(e,w.ap,mas)))r.her++}}
  /* «el próximo ataque que acierte causa un impacto más» */
  if(h.bExtra)for(const[e,r]of R)if(r.imp){r.imp++;if(!(az()<eviB(e,w.ap,h.bAp||0)))r.her++;h.bExtra=0;h.gastaExtra=1;break}
  R.forEach((r,e)=>{const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;
   if(r.her)hiere(est,e,r.her,dx/d,dy/d);else texto(est,e.x,e.y-e.r,r.imp?"evitado":"fallo","gris")})}
 else{h.cd=C.cicloDist;const vida=w.alc*C.pulgada*1.12/C.proyVel;
  for(let i=0;i<w.a;i++){const a=ang+(az()-.5)*C.dispersion,ux=Math.cos(a),uy=Math.sin(a),s=18-i*16;
   est.proy.push({x:h.x+ux*s,y:h.y+uy*s,px:h.x+ux*s,py:h.y+uy*s,vx:ux*C.proyVel,vy:uy*C.proyVel,ang:a,vida:vida+i*16/C.proyVel,pi:pImpH(h),ap:w.ap})}}}
/* ¿el punto está dentro de un muro o una roca? */
function tapado(est,x,y){const m=est.mapa;if(x<0||y<0||x>m.tam[0]||y>m.tam[1])return true;
 for(const w of m.muros)if(x>=w[0]&&x<=w[0]+w[2]&&y>=w[1]&&y<=w[1]+w[3])return true;
 for(const o of est.deco)if(o.r&&(x-o.x)*(x-o.x)+(y-o.y)*(y-o.y)<o.r*o.r*.8)return true;return false}
function proyectiles(est,dt){const P=est.proy,az=est.azar;
 for(let i=P.length-1;i>=0;i--){const p=P[i];p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vida-=dt;let fuera=p.vida<=0;
  if(!fuera&&tapado(est,p.x,p.y)){fuera=true;fx(est,{tipo:"salpica",x:p.x,y:p.y,sem:est.n+i,v:1,dura:.35})}
  if(!fuera)for(const e of est.borrados){if(e.nace>0||e.muerto)continue;
   /* distancia del enemigo al tramo recorrido en este paso, para que un proyectil rápido no lo salte */
   const sx=p.x-p.px,sy=p.y-p.py,l2=sx*sx+sy*sy||1,u=lim(((e.x-p.px)*sx+(e.y-p.py)*sy)/l2,0,1),qx=p.px+sx*u-e.x,qy=p.py+sy*u-e.y;
   if(qx*qx+qy*qy>(e.r+4)*(e.r+4))continue;fuera=true;const v=Math.hypot(p.vx,p.vy)||1;
   if(!(az()<p.pi))texto(est,e.x,e.y-e.r,"fallo","gris");
   else{const h=est.heroe,mas=h.bAp||0;let her=az()<eviB(e,p.ap,mas)?0:1;
    if(h.bExtra){if(!(az()<eviB(e,p.ap,mas)))her++;h.bExtra=0;h.gastaExtra=1}
    if(her)hiere(est,e,her,p.vx/v,p.vy/v);else texto(est,e.x,e.y-e.r,"evitado","gris")}break}
  if(fuera)P.splice(i,1)}}
function enemigos(est,dt){const h=est.heroe,C=RTR.COMBATE,az=est.azar;
 for(const e of est.borrados){if(e.gol>0)e.gol-=dt;if(e.emb>0)e.emb-=dt;if(e.nace>0||e.muerto)continue;if(e.cd>0)e.cd-=dt;
  if(e.cd>0||h.inv>0)continue;const d=Math.hypot(e.x-h.x,e.y-h.y);if(d>e.r+h.r+C.toque)continue;
  e.cd=C.cadEnemigo*(.85+az()*.3);e.emb=C.embDura;let imp=0,her=0;
  for(let i=0;i<e.a;i++)if(az()<pImp(e.cal)){imp++;if(!(az()<pEviH(h,e.ap)))her++}
  if(her>C.heridasEnemigo)her=C.heridasEnemigo;
  if(her){h.hp-=her*C.danoEnemigo;h.inv=C.respiro;h.dol=.3;texto(est,h.x,h.y-h.r-6,"-"+her*C.danoEnemigo,"sangre",her>2)}
  else texto(est,h.x,h.y-h.r-6,imp?"evitado":"fallo","gris")}}
function paso(est,dt,ent){const h=est.heroe,C=RTR.COMBATE;
 if(h.cd>0)h.cd-=dt;if(h.inv>0)h.inv-=dt;if(h.dol>0)h.dol-=dt;if(h.golpe>0)h.golpe=Math.max(0,h.golpe-dt/C.gesto);
 const pulsa=!!(ent&&ent.atq);
 if((pulsa||est.opc.auto)&&h.cd<=0){const o=apunta(est);if(o.blancos.length||pulsa)ataca(est,o)}
 proyectiles(est,dt);enemigos(est,dt);
 if(est.borrados.some(e=>e.muerto))est.borrados=est.borrados.filter(e=>!e.muerto);
 for(let i=est.fx.length-1;i>=0;i--){const f=est.fx[i];f.v-=dt/f.dura;if(f.v<=0)est.fx.splice(i,1)}
 if(h.hp<=0){h.hp=0;est.fin={motivo:"caido",t:est.t,bajas:est.bajas,heroe:h.nombre}}}
return{arma,armasDe,ficha,creaHeroe,paso,pImp,pEvi,hiere,texto,fx,tapado};
})();
