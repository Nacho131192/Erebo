/* MOTOR EN TIEMPO REAL · OBJETIVOS (fase 4, 2026-12-03). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA.
   La misión de cada mapa, leída de DATOS (rt-mapas.json): objetivos, salida, victoria. NO conoce el canvas.
   Cada objetivo: {id, mision:"principal"|"secundaria", tipo, texto, tras?, …}. «tras» = no se activa hasta cumplir ese otro.
     tomar     {x,y,r,seg}        quedarse dentro del círculo «seg» segundos seguidos (si sales, la cuenta se deshace deprisa)
     aguantar  {x,y,r,seg,oleada} sumar «seg» segundos dentro (si sales, se pierde despacio); mientras estás dentro, suelta su «oleada» cada «cada» s
     llegar    {x,y,r}            entrar en el círculo
     recoger   {puntos:[[x,y]…],r} pasar por encima de todos
     bajas     {n}                deshacer «n» Borrados en la partida
     marcados  {x,y,r,n,enemigo}  deshacer a «n» Borrados señalados, que aparecen juntos en ese punto al empezar (solo encargos, fase 8)
   FASE 8 (2026-12-04):
     · ENCARGOS de gremio y de vecinos: est.enc0=[{id,t,gr}] (los arrancados del tablón del Filo que se cumplen «durante una misión»). Los que tengan
       definición en el mapa (mapa.encargos[id]) entran como objetivos de mision:"encargo", en un apartado propio. No cuentan para la principal ni la secundaria.
     · COFRES: mapa.cofres=[[x,y]…]. Se abren quedándose RTR.COFRES.seg segundos al lado. Lo que sale va a est.botin y solo se cobra al volver por la salida.
       est.bonos={chest,chestBig,chestRe} = bonos de cofre del equipo del héroe (los pone expedicion.js).
   REGLAS DE LA MISIÓN (decisiones de Nacho, 2026-12-03):
     · Al cumplir TODA la principal aparece la salida (antes no existe) y las oleadas del mapa se quedan en la mitad.
     · Entrar en la salida = victoria. La secundaria es opcional (mejorará la recompensa, fase 8).
     · Para irse antes: pausa y abandonar, sin recompensa.
   API: RTO.inicia(est) · RTO.paso(est,dt) · RTO.modelo(est) (para la interfaz) · RTO.resumen(est) (para la hoja final). */
const RTO=(()=>{
const dentro=(h,x,y,r)=>(h.x-x)*(h.x-x)+(h.y-y)*(h.y-y)<=r*r;
function inicia(est){const m=est.mapa,s=m.salida;
 const E=m.encargos||{},D=(m.objetivos||[]).concat((est.enc0||[]).filter(e=>E[e.id]).map(e=>Object.assign({},E[e.id],{id:"enc:"+e.id,mision:"encargo",enc:e.id,gr:e.gr||"",titulo:e.t||""})));
 est.obj={L:D.map(d=>({d,id:d.id,mis:d.mision||"principal",estado:d.tras?"espera":"activo",prog:0,dentro:false,cog:d.puntos?d.puntos.map(()=>0):null,tOl:0})),
  principal:false,salida:s?{x:s.x,y:s.y,r:s.r,texto:s.texto||"Vuelve a la salida",activa:false}:null,ver:0};
 est.factorOleadas=1;est.aviso=null;
 est.cofres=(m.cofres||[]).map(p=>({x:p[0],y:p[1],abierto:0,prog:0,vuelve:0}));est.botin={oro:0,m:{ling:0,ascua:0,esq:0},cofres:0};
 /* DONES DE PRUEBA (2026-12-05): la base del héroe al empezar (los dones suman un % de ella), los que tiene, los pendientes de ofrecer y la oferta abierta */
 const h=est.heroe;est.dones={base:{hp:h.hpMax,atq:h.kAtq||1,vel:h.kEq||1,pw:h.pwMax||0},tiene:[],cola:0,oferta:null,ver:0};{const d0=RTB.donInicial(est);if(d0)elige(est,d0,1)}   /* árbol: Lo que no se olvida */
 /* los Borrados señalados de un encargo aparecen ya, juntos, en su punto */
 for(const o of est.obj.L)if(o.d.tipo==="marcados"){const n0=est.borrados.length;RTI.suelta(est,{enemigo:o.d.enemigo||"capataz"},o.d.n,"punto",o.d);
  for(let i=n0;i<est.borrados.length;i++){const b=est.borrados[i];b.enc=o.id;if(o.d.huye)b.huye=o.d.huye;   /* campaña: los vigías huyen (rt-ia.js) */if(o.d.elite){b.hp*=o.d.elite;b.hpMax*=o.d.elite;b.esc*=1.25;b.r*=1.15;b.nombre=o.d.nombreElite||"Capataz mayor"}}   /* ruta: élites */
  o.total=est.borrados.length-n0}}
/* fase 8: lo que guarda un cofre. Devuelve el texto del aviso */
const MAT={ling:["lingote","lingotes"],ascua:["ascua viva","ascuas vivas"],esq:["esquirla del Muro","esquirlas del Muro"]};
const lista=(oro,m)=>(oro?[oro+" de oro"]:[]).concat(["ling","ascua","esq"].filter(k=>m&&m[k]).map(k=>m[k]+" "+MAT[k][m[k]===1?0:1])).join(", ");
/* ¿(x,y) cae en un círculo que no es para cofres? salida, círculo que llama al jefe y zonas de objetivos y encargos (su radio + el del cofre) */
function vetado(est,x,y){const K=RTR.COFRES.radio,O=est.obj,s=O.salida,j=est.mapa.jefe,en=(p,r)=>p&&p.x!=null&&r>0&&Math.hypot(x-p.x,y-p.y)<=r+K;
 if(en(s,s&&s.r)||en(j,j&&j.r))return true;
 for(const o of O.L){const d=o.d;if(en(d,d.r))return true;if(d.puntos&&d.puntos.some(p=>Math.hypot(x-p[0],y-p[1])<=(d.r||30)+K))return true}
 return false}
/* un cofre abierto se vuelve a llenar; con probabilidad «mueve» (se tira una vez por vuelta) cambia de sitio si el suyo no se ve:
   a otro fuera de la vista, libre, lejos de los otros cofres y fuera de salida, jefe y objetivos. Si su sitio se ve, se llena ahí mismo */
function reabre(est,c){const K=RTR.COFRES,m=est.mapa,h=est.heroe;
 if(c.mueve==null)c.mueve=est.azar()<K.mueve?1:0;
 if(c.mueve&&!RTI.aLaVista(est,c.x,c.y)){const cerca=RTI.anillo(est).cerca;
  for(let i=0;i<60;i++){const x=30+est.azar()*(m.tam[0]-60),y=30+est.azar()*(m.tam[1]-60);
   if(Math.hypot(x-h.x,y-h.y)>cerca&&!RTI.aLaVista(est,x,y)&&RTI.libre(est,x,y)&&!vetado(est,x,y)&&est.cofres.every(o=>o===c||Math.hypot(x-o.x,y-o.y)>K.separa)){c.x=x;c.y=y;break}}}
 /* nunca reaparece encima del héroe: si sigue ahí, se aplaza y se reintenta cada segundo (sin volver a tirar «mueve») */
 if(Math.hypot(h.x-c.x,h.y-c.y)<=K.radio+h.r){c.vuelve=1;return}
 c.abierto=0;c.prog=0;c.vuelve=0;c.mueve=null;c.relleno=1;est.obj.ver++}
/* Nacho (2026-12-07): un cofre que ya se había abierto y ha vuelto solo da un don, sin oro ni materiales (para que no se pueda granjear el botín) */
function abre(est,c){const R=RTR.COFRES,q=est.bonos||{},mas=(q.chest||0)+(q.chestBig?1:0),d=()=>1+Math.floor(est.azar()*6);
 /* SUMINISTROS de la Brecha (2026-12-11): oro fijo y una carga de bomba si cabe; no dan don y no vuelven a cerrarse */
 if(c.sum){est.botin.oro+=c.sum.oro||0;est.botin.cofres++;c.abierto=1;c.vuelve=Infinity;est.obj.ver++;
  est.fx.push({tipo:"salpica",x:c.x,y:c.y,sem:est.n,v:1,dura:.5});RTC.son(est,"cofre",c.x,c.y);let nb=0;for(let k=c.sum.bombas||1;k>0;k--)if(RTS.carga(est))nb++;avisa(est,"Suministros: "+lista(c.sum.oro,null)+(nb>1?", "+nb+" bombas":nb?", una bomba":""));return}   /* la vigilia del Muro: «Refuerzos del puerto» da dos */
 if(c.relleno){est.botin.cofres++;c.abierto=1;c.vuelve=R.vuelve;est.obj.ver++;
  est.fx.push({tipo:"salpica",x:c.x,y:c.y,sem:est.n,v:1,dura:.5});RTC.son(est,"cofre",c.x,c.y);avisa(est,"Cofre: un don");if(est.dones)est.dones.cola++;RTB.cofre(est,c,null);return}
 let t=d();if(q.chestRe)t=Math.max(t,d());t+=mas;let f=R.tabla[0];for(const x of R.tabla)if(t>=x.min)f=x;
 const B=est.botin;B.oro+=f.oro||0;for(const k in f.m||{})B.m[k]+=f.m[k];B.cofres++;c.abierto=1;c.vuelve=RTR.COFRES.vuelve;est.obj.ver++;
 est.fx.push({tipo:"salpica",x:c.x,y:c.y,sem:est.n,v:1,dura:.5});RTC.son(est,"cofre",c.x,c.y);avisa(est,"Cofre: "+lista(f.oro,f.m)+(RTS.carga(est)?", una bomba":""));if(est.dones)est.dones.cola++;RTB.cofre(est,c,f)}
const avisa=(est,txt)=>{est.aviso={txt,n:est.n}};
function cumple(est,o){const O=est.obj;o.estado="hecho";O.ver++;if(est.dones)est.dones.cola++;avisa(est,"Cumplido: "+o.d.texto);RTC.son(est,"cumplido",est.heroe.x,est.heroe.y);
 for(const q of O.L)if(q.estado==="espera"&&q.d.tras===o.id)q.estado="activo";
 if(!O.principal&&O.L.filter(q=>q.mis==="principal").every(q=>q.estado==="hecho")){O.principal=true;est.factorOleadas=RTR.OBJETIVOS.oleadasTras;RTB.principal(est);
  if(O.salida){O.salida.activa=true;if(est.mapa.salidaCerca&&acerca(est))avisa(est,"Misión principal cumplida. Un arco de piedra se abre a unos pasos.");else avisa(est,"Misión principal cumplida. "+O.salida.texto+".")}}}
/* LA SALIDA SE ABRE CERCA (2026-12-27, arranque; docs/arranque.md): en las zonas de camino (mapa.salidaCerca, rt-ruta.js), al cumplir la principal el arco aparece
   a unos pasos del héroe, mirando primero hacia donde estaba, y no en la otra punta del mapa. Tiene que caber entero en sitio libre. Devuelve si se ha movido */
function acerca(est){const s=est.obj.salida,h=est.heroe,K=RTR.OBJETIVOS.salida;if(Math.hypot(s.x-h.x,s.y-h.y)<=K.max)return false;const a0=Math.atan2(s.y-h.y,s.x-h.x),q=s.r*.7;
 for(const d of K.dist)for(let i=0;i<16;i++){const a=a0+(i%2?-1:1)*Math.ceil(i/2)*Math.PI/8,x=Math.round(h.x+Math.cos(a)*d),y=Math.round(h.y+Math.sin(a)*d);
  if([[0,0],[q,0],[-q,0],[0,q],[0,-q]].some(o=>!RTI.libre(est,x+o[0],y+o[1]))||(est.cofres||[]).some(c=>Math.hypot(c.x-x,c.y-y)<s.r+60))continue;
  s.x=x;s.y=y;s.texto="Cruza el arco de piedra";RTC.fx(est,{tipo:"onda",x,y,r:s.r+40,tono:"#2f5d34",m:s.r+90,v:1,dura:.9});return true}
 return false}
/* topes de los dones (no se ofrece uno que ya está en su tope: no haría nada) */
const TOPE={eco:["eco",.6],piel:["kPiel",.5],rec:["kRec",.5]},
 tope=id=>TOPE[id][1],lleno=(h,id)=>!!TOPE[id]&&(h[TOPE[id][0]]||0)>=tope(id)-1e-9;
/* DONES DE PRUEBA: si hay alguno pendiente y no hay oferta abierta, se preparan entre min y max de los que aún no tiene.
   La vista (expedicion.js) ve est.dones.oferta, pausa y enseña la hoja; al elegir llama a RTO.elige. */
function ofrece(est){const D=est.dones,R=RTR.DONES;if(!D||!R||D.oferta||D.cola<=0)return;if(est.sinDones){D.cola=0;return}   /* ruta: zona repetida, sin dones */
 const h=est.heroe,veces=id=>D.tiene.filter(x=>x===id).length,
  libres=R.L.filter(d=>(!d.nuevo||est.nuevo)&&!(est.vetaDon&&est.vetaDon[d.id])&&veces(d.id)<(d.max||R.maxVeces||1)&&!lleno(h,d.id)&&(d.sirve!=="poder"||h.pwMax>0)&&(d.sirve!=="habil"||(h.todas||[]).some(s=>s.d.rec>0)));   /* se repiten hasta maxVeces; los de Poder y habilidad, solo a quien los usa */
 if(!libres.length){D.cola=0;return}D.cola--;
 const n=est.donesN||R.n||3,kr=1-.15*RTB.raro(est);D.oferta=libres.map(d=>[est.azar()*(d.raro?kr:1),d])   /* siempre 3, sin excepción (Nacho, 2026-12-10: «Cuarta opción» ya no suma) · árbol: Buen ojo para los dones */.sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1].id);D.ver++}
/* aplica el don elegido: suma «pct» de la estadística BASE (no de lo que ya lleva sumado). Cada vez que se repite suma otra vez */
function elige(est,id,libre){const D=est.dones,R=RTR.DONES;   /* libre: sin oferta (el don guardado de la salida anterior) */
 if(id==="ninguno"&&D&&D.oferta){D.oferta=null;D.ver++;est.obj.ver++;avisa(est,"Sin don");RTB.dejarlo(est);return true}   /* «No coger ninguno»: no hay don y las oleadas no crecen · árbol: Dejarlo pasar */
 const d=R&&R.L.find(x=>x.id===id);if(!D||!d||(!libre&&(!D.oferta||!D.oferta.includes(id))))return false;
 const h=est.heroe,B=D.base,k=(d.raro?(R.pctRaro||R.pct):R.pct)*RTB.nitido(est);   /* los raros suben más (Nacho, 2026-12-05) · árbol: Recuerdo nítido */
 if(id==="vida"){const m=Math.round(B.hp*k);h.hpMax+=m;h.hp=Math.min(h.hpMax,h.hp+m)}
 else if(id==="esq")h.defensa=(h.defensa||0)+20*k;   /* Velo del Olvido (2026-12-11): +2 de Defensa por vez (antes, Esquiva) */
 else if(id==="atq")h.kAtq=(h.kAtq||1)+B.atq*k;
 else if(id==="ac")h.dPen=(h.dPen||0)+10*k;   /* Pulso firme (2026-12-11): +1 de Penetración por vez (antes, Acierto) */
 else if(id==="vel")h.kEq=(h.kEq||1)+B.vel*k;
 else if(id==="dan")h.kDan=(h.kDan||1)+k;
 else if(id==="piel")h.kPiel=Math.min(tope("piel"),(h.kPiel||0)+k);
 else if(id==="regen")h.regen=(h.regen||0)+B.hp*k/60;
 else if(id==="rec")h.kRec=Math.min(tope("rec"),(h.kRec||0)+k);
 else if(id==="pozo"){const m=Math.max(1,Math.round(B.pw*k));h.pwMax+=m;h.pw+=m}   /* siempre enteros: el Poder se pinta en gotas */
 else if(id==="saqueo")h.kSaq=(h.kSaq||1)+k;
 else if(id==="hambre")h.hambre=(h.hambre||0)+1;
 else if(id==="eco")h.eco=Math.min(tope("eco"),(h.eco||0)+k);   /* 15 % por vez (18 % con Recuerdo nítido) */
 else if(d.mecha)RTS.mecha(est,d.mecha);   /* mechas de la bomba (2026-12-10) */
 D.tiene.push(id);D.oferta=null;D.ver++;est.obj.ver++;avisa(est,"Don: "+d.n);RTB.don(est);return true}
/* oleadas: cada don elegido trae RTR.DONES.oleadas más Borrados en cada oleada (mapa y objetivos) */
const masDones=est=>(est.kOleada||1)*(1+(est.dones&&RTR.DONES?est.dones.tiene.length*Math.max(0,(RTR.DONES.oleadas||0)-RTB.olvido(est)):0));   /* árbol: Contener el Olvido · kOleada: amenaza de la ruta */
/* CON CIFRAS (2026-12-27): lo que ese don cambia en ESTE héroe, {de, a, u}. Las mismas cuentas que elige(): tools/prueba-dones.mjs comprueba que lo que se
   enseña es lo que se aplica. null = no hay cifra: la carta lleva una frase. par: redondea siempre igual
   (un decimal, como la barra de vida; los tantos por ciento, enteros), para que lo que promete una carta sea lo que enseñe la siguiente. Solo si no se notara, uno más */
const par=(a,b,u,pc)=>{const f=(v,d)=>String(+(v*(pc?100:1)).toFixed(d)).replace(".",",")+(pc?" %":"");let d=pc?0:1;while(d<3&&f(a,d)===f(b,d))d++;return{de:f(a,d),a:f(b,d),u}};
function claro(est,id){const D=est.dones,R=RTR.DONES,d=R.L.find(x=>x.id===id),h=est.heroe,B=D.base,H=RTR.HEROE,k=(d.raro?(R.pctRaro||R.pct):R.pct)*RTB.nitido(est),w=h.cuerpo||h.dist||{atq:H.ataque};
 if(id==="vida")return par(h.hpMax,h.hpMax+Math.round(B.hp*k),"de vida");
 if(id==="esq")return par(h.defensa||0,(h.defensa||0)+20*k,"de defensa");
 if(id==="atq"){const v=(w.alc?h.velAtqDist||H.velAtqDist:h.velAtq||H.velAtq)/RTC.ritmo(w);return par(v*(h.kAtq||1),v*((h.kAtq||1)+B.atq*k),"golpes por segundo")}
 if(id==="ac"){const c=RTR.BORRADOS.capataz.defensa,p=(w.ap||0)+(h.dPen||0);return par(RTC.reduce(c,p),RTC.reduce(c,p+10*k),"de tu daño a un Capataz",1)}
 if(id==="vel")return par((h.kEq||1)/B.vel,(h.kEq||1)/B.vel+k,"de velocidad",1);
 if(id==="dan"){const v=(h.ataque||H.ataque)*(w.atq||H.ataque)/H.ataque;return par(v*(h.kDan||1),v*((h.kDan||1)+k),"de daño por golpe")}
 if(id==="piel")return par(1-(h.kPiel||0),1-Math.min(tope("piel"),(h.kPiel||0)+k),"del daño",1);
 if(id==="regen")return par((h.regen||0)*60,(h.regen||0)*60+B.hp*k,"de vida por minuto");
 if(id==="rec")return par(1-(h.kRec||0),1-Math.min(tope("rec"),(h.kRec||0)+k),"de espera",1);
 if(id==="pozo")return par(h.pwMax,h.pwMax+Math.max(1,Math.round(B.pw*k)),"de Poder");
 if(id==="saqueo")return par(RTR.COFRES.seg/(h.kSaq||1),RTR.COFRES.seg/((h.kSaq||1)+k),"segundos");
 if(id==="hambre")return par(2*(h.hambre||0),2*(h.hambre||0)+2,"de vida por baja");
 if(id==="eco")return par(h.eco||0,Math.min(tope("eco"),(h.eco||0)+k),"de las veces",1);
 if(id==="doble"){const n=RTR.NUEVO.esquiva.cargas+D.tiene.filter(x=>x==="doble").length;return par(n,n+1,"esquivas seguidas")}
 if(id==="compas"){const n=RTN.cada(est);return par(n,Math.max(2,n-1),"golpes hasta el fuerte")}
 return null}
/* mas: cada don trae más enemigos (masDones); en la Brecha no, ni si el árbol lo quita: entonces no se avisa */
const oferta=est=>{const D=est.dones,R=RTR.DONES;if(!D||!D.oferta)return null;return{mas:!est.brecha&&(R.oleadas||0)-RTB.olvido(est)>1e-9,L:D.oferta.map(id=>{const tienes=D.tiene.filter(x=>x===id).length,d=R.L.find(x=>x.id===id);return Object.assign({},d,{tienes,frase:tienes&&d.f2||d.f||""},claro(est,id))})}};
function paso(est,dt){if(est.fin)return;ofrece(est);const h=est.heroe,O=est.obj,R=RTR.OBJETIVOS;
 for(const c of est.cofres){const K=RTR.COFRES;if(c.abierto){c.vuelve-=dt;if(c.vuelve<=0)reabre(est,c);continue}
  if(dentro(h,c.x,c.y,K.radio+h.r)){c.prog+=dt*(h.kSaq||1);if(c.prog>=K.seg)abre(est,c)}else if(c.prog>0)c.prog=Math.max(0,c.prog-dt*2)}
 for(const o of O.L){if(o.estado!=="activo")continue;const d=o.d;
  if(d.tipo==="tomar"||d.tipo==="aguantar"){const p0=o.prog,e0=o.dentro,q0=o.parado;o.dentro=dentro(h,d.x,d.y,d.r);
   /* campaña · el carro volcado (Nacho): con algún Borrado dentro del círculo el tiempo se PARA, pero no vuelve a cero; sigue al despejarse */
   o.parado=!!(d.pausa&&est.borrados.some(b=>!b.muerto&&!b.jefe&&!(b.nace>0)&&dentro(b,d.x,d.y,d.r)));
   if(o.parado){if(!q0)O.ver++}
   else if(o.dentro)o.prog+=dt;else o.prog=Math.max(0,o.prog-dt*(d.tipo==="tomar"?R.pierdeTomar:R.pierdeAguantar));
   if(q0&&!o.parado)O.ver++;
   if(d.oleada&&o.dentro){o.tOl-=dt;if(o.tOl<=0){o.tOl=d.oleada.cada||10;RTI.suelta(est,d.oleada,Math.max(1,Math.round((d.oleada.n||5)*masDones(est))),d.oleada.donde||"alrededor")}}
   if(e0!==o.dentro||Math.ceil(d.seg-o.prog)!==Math.ceil(d.seg-p0))O.ver++;
   if(o.prog>=d.seg)cumple(est,o)}
  else if(d.tipo==="llegar"){if(dentro(h,d.x,d.y,d.r))cumple(est,o)}
  else if(d.tipo==="recoger"){
   /* misión 2: lo que el Olvido se traga antes de cogerlo (el diario) pierde la zona (Nacho, 2026-12-12) */
   if(d.traga&&est.olvido&&typeof RTOL!=="undefined"&&d.puntos.some((p,i)=>!o.cog[i]&&RTOL.traga(est,p[0],p[1]))){avisa(est,"El Olvido se ha tragado el diario");RTC.son(est,"cae",h.x,h.y);est.fin={motivo:"caido",olvido:1,t:est.t,bajas:est.bajas,heroe:h.nombre};return}
   d.puntos.forEach((p,i)=>{if(!o.cog[i]&&dentro(h,p[0],p[1],(d.r||30)+h.r)){o.cog[i]=1;o.prog++;O.ver++;
    est.fx.push({tipo:"salpica",x:p[0],y:p[1],sem:est.n+i,v:1,dura:.5});RTC.son(est,"recoger",p[0],p[1]);if(o.prog<d.puntos.length)avisa(est,o.prog+" de "+d.puntos.length);
    /* campaña · las hogueras de aviso: cada una encendida llama a una oleada allí mismo */
    if(d.oleadaAlCoger){const W=d.oleadaAlCoger;RTI.suelta(est,W,Math.max(1,Math.round((W.n||3)*masDones(est))),W.donde||"punto",{x:p[0],y:p[1],r:W.r||260})}}});
   if(o.prog>=d.puntos.length)cumple(est,o)}
  else if(d.tipo==="jefe"){const j=est.jefe;if(j&&j.estado==="ido")cumple(est,o)}   /* ruta: final del Heraldo */
  else if(d.tipo==="bajas"){const b=Math.min(d.n,est.bajas);if(b!==o.prog){o.prog=b;O.ver++}if(o.prog>=d.n)cumple(est,o)}
  else if(d.tipo==="marcados"){let v=0;for(const b of est.borrados)if(b.enc===o.id&&!b.muerto)v++;const p=(o.total||0)-v-(o.pend||0);   /* pend: plazas de señalados que se fueron con el jefe */if(p!==o.prog){o.prog=p;O.ver++}if(o.prog>=(o.total||0))cumple(est,o)}
  else if(est.aldea)RTCM.objetivo(est,o,cumple)}   /* misión 3: tótems, plaza y vecinos (rt-aldea.js) */
 const s=O.salida;if(s&&s.activa&&!est.fin&&dentro(h,s.x,s.y,s.r)){
  /* misión 2 · la secundaria doble se mira al cruzar la salida: Orwen en pie y a su lado; el corazón, en manos del héroe */
  for(const o of O.L){if(o.estado!=="activo")continue;const a=est.aliado;
   if(o.d.tipo==="orwen"&&a&&!a.rodillas&&!a.tragada&&Math.hypot(a.x-h.x,a.y-h.y)<400)o.estado="hecho";
   if(o.d.tipo==="vecinos"&&est.aldea)RTCM.cierra(est,o);
   if(o.d.tipo==="corazon"&&est.corazon&&est.corazon.estado==="heroe")o.estado="hecho"}
  RTC.son(est,"victoria",h.x,h.y);est.fin={motivo:"victoria",t:est.t,bajas:est.bajas,heroe:h.nombre}}}
/* lo que cuenta de cada objetivo: «3 s», «2 de 3», «12 de 25» */
function cuenta(o){const d=o.d;if(o.estado!=="activo")return"";
 if(d.tipo==="tomar"||d.tipo==="aguantar")return o.parado?"¡despéjalo!":o.prog>0||o.dentro?Math.max(0,Math.ceil(d.seg-o.prog))+" s":d.seg+" s";
 if(d.tipo==="recoger")return d.puntos.length>1?o.prog+" de "+d.puntos.length:"";if(d.tipo==="bajas")return o.prog+" de "+d.n;if(d.tipo==="marcados")return o.prog+" de "+(o.total||d.n);if(typeof RTCM!=="undefined"&&(d.tipo==="totems"||d.tipo==="vecinos"))return RTCM.cuenta(o);return""}
function modelo(est){const O=est.obj,f=m=>O.L.filter(o=>o.mis===m).map(o=>({texto:o.d.texto,estado:o.estado,cuenta:cuenta(o)}));
 const p=f("principal");if(O.salida)p.push({texto:O.salida.texto,estado:O.salida.activa?"activo":"espera",cuenta:""});
 /* fase 7: el jefe, opcional, como una línea más de la secundaria */
 const s=f("secundaria"),j=O.L.some(o=>o.d.tipo==="jefe")||est.jefe&&est.jefe.propio?null:RTJ.modelo(est);if(j)s.push({texto:j.estado==="ido"?"El Heraldo del Umbral desaparece":j.estado==="lucha"?"Enfréntate al Heraldo del Umbral":j.texto,estado:j.estado==="ido"?"hecho":"activo",cuenta:""});
 const C=est.cofres||[];
 return{principal:p,secundaria:s,encargos:O.L.filter(o=>o.mis==="encargo").map(o=>({texto:o.d.texto,estado:o.estado,cuenta:cuenta(o),gr:o.d.gr})),cofres:C.length?{n:est.botin.cofres,total:C.length}:null,
  dones:est.dones&&RTR.DONES?agrupa(est.dones.tiene):[]}}
/* los dones que tiene, juntos: «Paso ligero ×2» */
function agrupa(L){const c=new Map;for(const id of L)c.set(id,(c.get(id)||0)+1);return[...c].map(([id,n])=>((RTR.DONES.L.find(x=>x.id===id)||{}).n||id)+(n>1?" ×"+n:""))}
function resumen(est){const O=est.obj,f=m=>O.L.filter(o=>o.mis===m).map(o=>({texto:o.d.texto,hecho:o.estado==="hecho"}));
 const s=f("secundaria"),j=RTJ.modelo(est);if(j&&!j.propio&&j.estado!=="llamada"&&!O.L.some(o=>o.d.tipo==="jefe"))s.push({texto:j.estado==="ido"?"El Heraldo del Umbral desaparece":"El Heraldo del Umbral sigue en pie",hecho:j.estado==="ido"});
 /* fase 8: para las recompensas. «parte» = fracción cumplida de la secundaria del mapa (sin contar al jefe) */
 const S=O.L.filter(o=>o.mis==="secundaria"),C=est.cofres||[];
 return{principal:f("principal"),secundaria:s,principalHecha:O.principal,parte:S.length?S.reduce((n,o)=>n+(o.estado==="hecho"?1:o.medio?.5:0),0)/S.length:0,jefe:!!(j&&j.estado==="ido"),
  encargos:O.L.filter(o=>o.mis==="encargo").map(o=>({id:o.d.enc,texto:o.d.texto,titulo:o.d.titulo,gr:o.d.gr,hecho:o.estado==="hecho"})),
  cofres:{n:est.botin.cofres,total:C.length},botin:est.botin,lista}}
return{inicia,paso,modelo,resumen,elige,oferta,claro,masDones,cumple};
})();
