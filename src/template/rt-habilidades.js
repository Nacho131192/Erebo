/* MOTOR EN TIEMPO REAL · HABILIDADES (fase 5, 2026-12-03; limpiado el 2026-12-09). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA y PROVISIONAL.
   La barra del héroe (teclas 1 a 4), el Poder, las recargas y las mejoras temporales. NO conoce el canvas.
   Qué habilidades hay y qué hace cada una lo decide rt-arbol.js (RTB): aquí solo se lanzan (RTB.usa), se cobran (RTB.pago) y se recargan (RTB.recarga).
   2026-12-09 (Nacho, limpieza): fuera la habilidad de clase y los hechizos de antes y todo su intérprete de efectos (impactos, atrae, marca,
   mejora, próximo, cura); está en la rama motor-tablero-por-turnos.
   - Poder: tope = RTR.PODER.base + Poder de la ficha; se recupera con el tiempo según h.lanz (el orco y el saurio lo llenan de otro modo: rt-arbol.js).
   - h.buffs: mejoras temporales que pone rt-arbol.js; de ellas sale lo que leen rt-combate.js y rt-mundo.js: bAcC (daño cuerpo a cuerpo), bDef (Defensa), bAp, bExtra, kVel, aura.
   API: RTH.inicia(est,ficha) · RTH.paso(est,dt,entrada) · RTH.modelo(est) · RTH.rota(est) · RTH.lista(ficha) · RTH.barra · RTH.clave · RTH.texto. */
const RTH=(()=>{
const texto=d=>String(d.txt||"");
/* todo lo que este héroe puede llevar: la dote y las habilidades de su árbol y las del oficio común */
function lista(f){return RTB.activas(f)}
/* LA BARRA (2026-12-08, Nacho): las habilidades se equipan y desequipan en la ficha de la Taberna (pestaña «Combate») o en el árbol.
   Clave de cada una: su id del árbol o, si no es del árbol, su nombre. Se guardan en h.arbol.barra, en orden (teclas 1 a 4).
   Mientras el jugador no haya tocado nada (f.man falso) se llevan las cuatro primeras, como antes; después, exactamente las que elija (pueden ser menos). */
const clave=d=>d.arb||d.n;
function barra(f,L){L=L||lista(f);const R=RTR.HABIL.ranuras;if(!f.man)return L.slice(0,R);return(f.barra||[]).map(k=>L.find(d=>clave(d)===k)).filter(Boolean).slice(0,R)}
function inicia(est,f){const h=est.heroe,P=RTR.PODER,L=lista(f),B=barra(f,L);
 h.lanz=f.lanz||0;h.todas=B.concat(L.filter(d=>!B.includes(d))).map(d=>({d,cd:0}));h.nBar=f.man?B.length:-1;h.tanda=0;h.buffs=[];
 h.pwMax=h.todas.some(s=>s.d.coste)?P.base+(f.poder||0):0;h.pw=Math.round(h.pwMax*P.inicio);
 h.bAcC=h.bDef=h.bAp=h.bExtra=0;h.kVel=1;h.aura=null;h.gastaExtra=0;
 est.hab={ver:0};ranuras(est)}
function ranuras(est){const h=est.heroe,n=h.todas.length,k=h.nBar>=0?h.nBar:Math.min(RTR.HABIL.ranuras,n);h.hab=[];
 for(let i=0;i<k;i++)h.hab.push(h.todas[(h.tanda+i)%n]);est.hab.ver++}
/* solo pruebas: enseña la tanda siguiente de habilidades (hasta que se elijan en la Taberna) */
function rota(est){const h=est.heroe,n=h.todas.length;if(n<=RTR.HABIL.ranuras||h.nBar>=0)return;h.tanda=(h.tanda+RTR.HABIL.ranuras)%n;ranuras(est)}

const nota=(est,txt)=>RTC.texto(est,est.heroe.x,est.heroe.y-est.heroe.r-22,txt,"gris");
function usa(est,i){const h=est.heroe,s=h.hab[i];if(!s)return;const d=s.d;
 if(s.cd>0){nota(est,"en recarga");return}
 if(d.coste&&h.pw<d.coste&&!RTB.gratisYa(est)){nota(est,h.rabia?"sin Rabia":h.ki?"sin Ki":"sin Poder");return}   /* Infierno del Cambio y Pacto eterno las dejan gratis */
 /* las resuelve rt-arbol.js: si no hay blanco, ni se paga ni se recarga */
 if(!RTB.usa(est,d))return;if(d.coste)h.pw=Math.max(0,h.pw-RTB.pago(est,d));   /* lo que cuesta de verdad (Suerte apañada, Sin precio, Fervor, Mareas del caos…) */
 s.cd=RTB.recarga(est,s);h.golpe=1;est.hab.ver++;RTC.texto(est,h.x,h.y-h.r-22,d.n,"hab");RTC.son(est,"habilidad",h.x,h.y)}
function paso(est,dt,ent){const h=est.heroe;if(!h.todas)return;
 for(const s of h.todas)if(s.cd>0)s.cd=Math.max(0,s.cd-dt);
 if(h.lanz>0&&h.pw<h.pwMax)h.pw=Math.min(h.pwMax,h.pw+dt*h.lanz*(h.kPod||1)/RTR.PODER.cada);
 if(h.gastaExtra){h.gastaExtra=0;h.buffs=h.buffs.filter(b=>!b.extra)}
 for(const b of h.buffs)b.t-=dt;if(h.buffs.some(b=>b.t<=0))h.buffs=h.buffs.filter(b=>b.t>0);
 if(ent&&ent.hab>=0&&ent.hab<10&&!RTS.tiene(h,"aturdido"))usa(est,ent.hab);   /* 10 a 13 son los consumibles (rt-estados.js) */
 /* lo que leen el combate y el movimiento */
 let ac=0,es=0,ap=0,ex=0,kv=1;for(const b of h.buffs){ac+=b.acCuerpo||0;es+=b.esq||0;ap+=b.ap||0;ex+=b.extra||0;if(b.vel)kv*=b.vel}
 h.bAcC=ac/6;h.bDef=es*RTR.EQUIPO.defPocion;h.bAp=ap;h.bExtra=ex;h.kVel=kv;h.aura=h.buffs.length?h.buffs[h.buffs.length-1].tono:null}
/* para la interfaz: Poder y estado de cada hueco */
function modelo(est){const h=est.heroe;if(!h||!h.hab)return null;
 return{ver:est.hab.ver,pw:h.pw,pwMax:h.pwMax,rabia:!!h.rabia,ki:!!h.ki,L:h.hab.map(s=>{   /* rabia: el orco llena la barra peleando (rt-arbol.js) */const d=s.d,act=h.buffs.find(b=>b.n===d.n);
  return{n:d.n,tipo:d.tipo,coste:d.coste||0,ico:d.ico,tono:d.tono,txt:texto(d),cd:s.cd,rec:d.rec*(1-(h.kRec||0)),
   estado:s.cd>0?"recarga":d.coste>h.pw?"sinpoder":"lista",activa:act?act.t:0}})}}
return{inicia,paso,modelo,rota,lista,texto,barra,clave};
})();
