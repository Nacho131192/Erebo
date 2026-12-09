/* MOTOR EN TIEMPO REAL · HABILIDADES Y HECHIZOS (fase 5, 2026-12-03). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA y PROVISIONAL.
   Qué lleva el héroe, el Poder, las recargas y lo que hace cada habilidad. NO conoce el canvas. Las cifras y la lista de habilidades
   y hechizos salen de rt-reglas.js (RTR.HABIL, RTR.PODER, RTR.HABILIDADES, RTR.HECHIZOS).
   DECISIONES DE NACHO (2026-12-03): teclas 1 a 4; el hechizo va solo al enemigo más cercano; las tiradas de habilidad nunca fallan
   (el límite es la recarga y el Poder); las que en el tablero cuestan una herida, aquí no quitan vida y tardan más en recargarse.
   - Habilidad de clase: UNA por héroe. Si alguna de las suyas está traducida, esa; si no, la de su clase (prestada hasta traducir el resto).
     No gasta Poder: solo recarga.
   - Hechizos: los de su lista (h.spk), si es Lanzador. Gastan Poder; tras lanzar uno hay un instante antes del siguiente.
   - Barra: los primeros RTR.HABIL.ranuras de la lista (habilidad y hechizos). ELEGIR CUÁLES se hará en la ficha de la Taberna (pendiente);
     mientras, en modo de pruebas la tecla T enseña la tanda siguiente (RTH.rota).
   - Poder: tope = RTR.PODER.base + Poder de la ficha; se recupera con el tiempo según el nivel de Lanzador.
   - Efectos (campo «ef» de cada habilidad):
       impactos  n impactos al blanco y a su «unidad» (los Borrados a 3″): cada uno lo puede evitar el Borrado; ap, letal y destructivo.
       atrae     arrastra al blanco hacia el héroe.
       marca     el blanco y su unidad quedan marcados un tiempo: def (evitan peor) o li (Luchador impredecible, cuerpo a cuerpo).
       mejora    el héroe mejora un tiempo: acCuerpo y esq (en sextos), ap (Penetración de sus armas), vel (multiplica su velocidad).
       proximo   se guarda para el próximo ataque (extra) o el próximo hechizo (hechAp, hechAlc, hechPoder).
       cura      recupera heridas.
   Lo que deja en el héroe para que lo lean rt-combate.js y rt-mundo.js: bAcC, bEsq, bAp, bExtra, kVel, aura.
   Fuera de esta fase: dotes de «una vez por partida», pasivas de clase, estados (Acobardado…), equipo y runas (fase 6).
   API: RTH.inicia(est,ficha) · RTH.paso(est,dt,entrada) · RTH.modelo(est) · RTH.rota(est) · RTH.lista(ficha). */
const RTH=(()=>{
const lim=(v,a,b)=>v<a?a:v>b?b:v;
const texto=(d)=>String(d.txt||"").replace(/\{r\}/g,RTR.HABIL.ronda).replace(/\{p\}/g,RTR.HABIL.proxima);
/* todo lo que este héroe podría llevar: su habilidad de clase y, si es Lanzador, los hechizos de su lista */
function lista(f){if(RTB.arbolDe(f))return RTB.activas(f);   /* 2026-12-07 (Nacho): el paladín solo usa las de su árbol (rt-arbol.js): ni la de clase de antes ni hechizos. 2026-12-09: igual el orco y la elfa (todo héroe con árbol propio) */
 const L=[],H=RTR.HABILIDADES;
 let n=(f.habs||[]).find(x=>H[x]),prestada=0;
 if(!n){n=Object.keys(H).find(k=>H[k].clase===f.clase);prestada=1}
 if(n)L.push(Object.assign({n,tipo:"habilidad",coste:0,rec:H[n].vida?RTR.HABIL.recVida:RTR.HABIL.rec,prestada},H[n]));
 if(f.lanz>0)for(const s of RTR.HECHIZOS[f.spk]||[])L.push(Object.assign({tipo:"hechizo",rec:RTR.HABIL.recHechizo},s));
 return L.concat(RTB.activas(f))}   /* los demás suman las del oficio común que hayan comprado */
/* LA BARRA (2026-12-08, Nacho): las habilidades se equipan y desequipan en la ficha de la Taberna (pestaña «Combate») o en el árbol.
   Clave de cada una: su id del árbol o, si no es del árbol, su nombre. Se guardan en h.arbol.barra, en orden (teclas 1 a 4).
   Mientras el jugador no haya tocado nada (f.man falso) se llevan las cuatro primeras, como antes; después, exactamente las que elija (pueden ser menos). */
const clave=d=>d.arb||d.n;
function barra(f,L){L=L||lista(f);const R=RTR.HABIL.ranuras;if(!f.man)return L.slice(0,R);return(f.barra||[]).map(k=>L.find(d=>clave(d)===k)).filter(Boolean).slice(0,R)}
function inicia(est,f){const h=est.heroe,P=RTR.PODER,L=lista(f),B=barra(f,L);
 h.lanz=f.lanz||0;h.todas=B.concat(L.filter(d=>!B.includes(d))).map(d=>({d,cd:0}));h.nBar=f.man?B.length:-1;h.tanda=0;h.buffs=[];
 h.pwMax=h.todas.some(s=>s.d.coste)?P.base+(f.poder||0):0;h.pw=Math.round(h.pwMax*P.inicio);
 h.bAcC=h.bEsq=h.bAp=h.bExtra=0;h.kVel=1;h.aura=null;h.gastaExtra=0;
 est.hab={ver:0};ranuras(est)}
function ranuras(est){const h=est.heroe,n=h.todas.length,k=h.nBar>=0?h.nBar:Math.min(RTR.HABIL.ranuras,n);h.hab=[];
 for(let i=0;i<k;i++)h.hab.push(h.todas[(h.tanda+i)%n]);est.hab.ver++}
/* solo pruebas: enseña la tanda siguiente de habilidades (hasta que se elijan en la Taberna) */
function rota(est){const h=est.heroe,n=h.todas.length;if(n<=RTR.HABIL.ranuras||h.nBar>=0)return;h.tanda=(h.tanda+RTR.HABIL.ranuras)%n;ranuras(est)}

const fx=(est,o)=>RTC.fx(est,o);
const nota=(est,txt)=>RTC.texto(est,est.heroe.x,est.heroe.y-est.heroe.r-22,txt,"gris");
/* ¿se ve el punto desde el héroe? (sin muros ni rocas por medio) */
function seVe(est,x,y){const h=est.heroe,dx=x-h.x,dy=y-h.y,n=Math.ceil(Math.hypot(dx,dy)/20);
 for(let i=1;i<n;i++)if(RTC.tapado(est,h.x+dx*i/n,h.y+dy*i/n))return false;return true}
/* el Borrado más cercano dentro del alcance (y a la vista, si hace falta) */
function blanco(est,alc,vista){const h=est.heroe;let m=null,md=1e9;
 for(const e of est.borrados){if(e.nace>0||e.muerto)continue;const d=Math.hypot(e.x-h.x,e.y-h.y)-e.r;
  if(d>alc||d>=md||(vista&&!seVe(est,e.x,e.y)))continue;m=e;md=d}return m}
/* «su unidad»: el blanco y los que tiene alrededor, del más cercano a él al más lejano */
function unidad(est,t){const r=RTR.HABIL.unidad*RTR.COMBATE.pulgada,L=[];
 for(const e of est.borrados){if(e===t||e.nace>0||e.muerto)continue;const d=Math.hypot(e.x-t.x,e.y-t.y)-e.r;if(d<=r)L.push([d,e])}
 return[t].concat(L.sort((a,b)=>a[0]-b[0]).map(p=>p[1]))}
const evita=(e,ap)=>RTC.eviB(e,0,ap);   /* misma escala de Penetración que las armas (rt-combate.js) */
function impactos(est,o,t,ap){const h=est.heroe,C=RTR.COMBATE,az=est.azar,U=o.letal?[t]:unidad(est,t),vida=new Map,R=new Map,por=o.letal||1;
 for(let i=0;i<o.n;i++){const e=U.find(x=>(vida.has(x)?vida.get(x):x.hp)>0);if(!e)break;const r=R.get(e)||{her:0};R.set(e,r);
  const a=ap+(o.ap||0)+(o.destructivo&&e.hp>e.hpMax/2?1:0);
  if(az()<evita(e,a))continue;r.her+=por;vida.set(e,(vida.has(e)?vida.get(e):e.hp)-por*C.herida)}
 R.forEach((r,e)=>{const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;
  if(r.her)RTC.hiere(est,e,r.her,dx/d,dy/d);else RTC.texto(est,e.x,e.y-e.r,"evitado","gris")})}
function pone(h,b){h.buffs=h.buffs.filter(x=>x.n!==b.n);h.buffs.push(b)}
function usa(est,i){const h=est.heroe,s=h.hab[i],HB=RTR.HABIL,C=RTR.COMBATE;if(!s)return;const d=s.d,hech=d.tipo==="hechizo";
 if(s.cd>0){nota(est,"en recarga");return}
 if(d.coste&&h.pw<d.coste&&!(d.arb&&RTB.gratisYa(est))){nota(est,h.rabia?"sin Rabia":h.ki?"sin Ki":"sin Poder");return}   /* árbol: Infierno del Cambio y Pacto eterno las dejan gratis */
 /* las del árbol las resuelve rt-arbol.js: si no hay blanco, ni se paga ni se recarga */
 if(d.arb){if(!RTB.usa(est,d))return;if(d.coste)h.pw=Math.max(0,h.pw-RTB.pago(est,d));   /* árbol: lo que cuesta de verdad (Suerte apañada, Sin precio, Fervor, Mareas del caos…) */s.cd=RTB.recarga(est,s);h.golpe=1;est.hab.ver++;RTC.texto(est,h.x,h.y-h.r-22,d.n,"hab");RTC.son(est,"habilidad",h.x,h.y);return}
 /* lo guardado para «el próximo hechizo» solo se gasta en uno que lo aproveche: la Penetración, en uno con impactos; el alcance, en uno con alcance */
 const conImp=d.ef.some(o=>o.k==="impactos"),pr=hech?h.buffs.filter(b=>(b.hechAp&&conImp)||(b.hechAlc&&d.alc)||b.hechPoder):[];
 let t=null;if(d.alc){t=blanco(est,(d.alc+(hech&&h.eq?h.eq.spellRange||0:0)+pr.reduce((a,b)=>a+(b.hechAlc||0),0))*C.pulgada,d.vista);if(!t){nota(est,"sin blanco");return}}
 /* se paga y empieza la recarga */
 if(d.coste)h.pw-=d.coste;const rec=d.rec*(1-(h.kRec||0));s.cd=rec;if(hech)for(const o of h.todas)if(o.d.tipo==="hechizo"&&o.cd<rec)o.cd=rec;   /* Memoria viva: kRec acorta también la recarga común de hechizos */
 const ap=pr.reduce((a,b)=>a+(b.hechAp||0),0);h.golpe=1;est.hab.ver++;
 RTC.texto(est,h.x,h.y-h.r-22,d.n,"hab");RTC.son(est,hech?"hechizo":"habilidad",h.x,h.y);
 if(t)fx(est,{tipo:"rayo",x:t.x,y:t.y,x0:h.x,y0:h.y,tono:d.tono,sem:est.n,m:420,v:1,dura:.45});
 else fx(est,{tipo:"onda",x:h.x,y:h.y,r:70,tono:d.tono,m:160,v:1,dura:.6});
 for(const o of d.ef){
  if(o.k==="impactos")impactos(est,o,t,ap);
  else if(o.k==="atrae"){if(!t.muerto&&!t.jefe){const dx=h.x-t.x,dy=h.y-t.y,dd=Math.hypot(dx,dy)||1,q=Math.max(0,Math.min(o.tira*C.pulgada,dd-t.r-h.r-2));t.x+=dx/dd*q;t.y+=dy/dd*q;RTM.choca(est,t)}}
  else if(o.k==="marca"){const dur=HB[o.dura]||HB.ronda;for(const e of unidad(est,t)){e.marca=dur;e.mDef=o.def||0;e.mLi=o.li||0}
   fx(est,{tipo:"onda",x:t.x,y:t.y,r:HB.unidad*C.pulgada+t.r,tono:d.tono,m:160,v:1,dura:.6})}
  else if(o.k==="mejora")pone(h,{n:d.n,t:HB.ronda,tono:d.tono,acCuerpo:o.acCuerpo||0,esq:o.esq||0,ap:o.ap||0,vel:o.vel||0});
  else if(o.k==="proximo")pone(h,{n:d.n,t:HB.proxima,tono:d.tono,extra:o.extra||0,hechAp:o.hechAp||0,hechAlc:o.hechAlc||0,hechPoder:o.hechPoder||0});
  else if(o.k==="cura"){const v=Math.min(h.hpMax-h.hp,o.n*C.herida*RTB.kCura(est));h.hp+=v;RTC.texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura")}}
 /* lo que estaba guardado para «el próximo hechizo» se gasta ahora */
 if(pr.length){if(pr.some(b=>b.hechPoder)){const g=Math.min(h.pwMax-h.pw,3+Math.floor(est.azar()*3));h.pw+=g;if(g>0)RTC.texto(est,h.x,h.y-h.r-40,"+"+g+" Poder","hab")}
  h.buffs=h.buffs.filter(b=>!pr.includes(b))}}
function paso(est,dt,ent){const h=est.heroe;if(!h.todas)return;
 for(const s of h.todas)if(s.cd>0)s.cd=Math.max(0,s.cd-dt);
 if(h.lanz>0&&h.pw<h.pwMax)h.pw=Math.min(h.pwMax,h.pw+dt*h.lanz*(h.kPod||1)/RTR.PODER.cada);
 if(h.gastaExtra){h.gastaExtra=0;h.buffs=h.buffs.filter(b=>!b.extra)}
 for(const b of h.buffs)b.t-=dt;if(h.buffs.some(b=>b.t<=0))h.buffs=h.buffs.filter(b=>b.t>0);
 for(const e of est.borrados)if(e.marca>0)e.marca-=dt;
 if(ent&&ent.hab>=0&&ent.hab<10&&!RTS.tiene(h,"aturdido"))usa(est,ent.hab);   /* 10 a 13 son los consumibles (rt-estados.js) */
 /* lo que leen el combate y el movimiento */
 let ac=0,es=0,ap=0,ex=0,kv=1;for(const b of h.buffs){ac+=b.acCuerpo||0;es+=b.esq||0;ap+=b.ap||0;ex+=b.extra||0;if(b.vel)kv*=b.vel}
 h.bAcC=ac/6;h.bEsq=es/6;h.bAp=ap;h.bExtra=ex;h.kVel=kv;h.aura=h.buffs.length?h.buffs[h.buffs.length-1].tono:null}
/* para la interfaz: Poder y estado de cada hueco */
function modelo(est){const h=est.heroe;if(!h||!h.hab)return null;
 return{ver:est.hab.ver,pw:h.pw,pwMax:h.pwMax,rabia:!!h.rabia,ki:!!h.ki,L:h.hab.map(s=>{   /* rabia: el orco llena la barra peleando (rt-arbol.js) */const d=s.d,act=h.buffs.find(b=>b.n===d.n);
  return{n:d.n,tipo:d.tipo,coste:d.coste||0,ico:d.ico,tono:d.tono,txt:texto(d),cd:s.cd,rec:d.rec*(1-(h.kRec||0)),
   estado:s.cd>0?"recarga":d.coste>h.pw?"sinpoder":"lista",activa:act?act.t:0}})}}
return{inicia,paso,modelo,rota,lista,texto,barra,clave,texto};
})();
