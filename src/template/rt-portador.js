/* MOTOR EN TIEMPO REAL · EL PORTADOR DEL CORAZÓN (la campaña, misión 2; 2026-12-12). Diseño: docs/superpowers/specs/2026-12-12-campana-puerta-design.md §8.4.
   Todo DE LA CASA y PROVISIONAL (cifras en RTR.BORRADOS.portador y RTR.PORTADOR). Solo LÓGICA. Solo si el mapa trae «portador» (el final de la misión 2).
   · Un cultista del Umbral con el corazón de raíz en un relicario de hierro, escoltado por 4 Errantes. Camina HACIA EL NEGRO (en sentido contrario al
     héroe), lento (60 % de la velocidad del héroe), NO ataca y aguanta vida y media de Capataz.
   · Al perder un tercio y dos tercios de su vida, llama a 3 Errantes más. Cada 8 s brotan raíces a su alrededor que ENRAÍZAN al héroe 1,5 s si está cerca.
   · Si cae, suelta el corazón; se coge pasando por encima. Si el portador entra en el negro, o el corazón se queda en el suelo dentro, se pierde.
   · Mientras el héroe lleva el corazón, los Borrados van a por él: ya lo hacen (persiguen al héroe, no a Orwen).
   est.corazon = {x, y, estado: "portador" | "suelo" | "heroe" | "perdido"} · est.portador = el Borrado · est.portadorVisto
   API: RTPO.inicia(est) · RTPO.paso(est,dt) */
const RTPO=(()=>{
const avisa=(est,txt)=>{est.aviso={txt,n:est.n}};
function inicia(est){const m=est.mapa;est.portador=null;est.corazon=null;est.portadorVisto=false;if(!m||!m.portador)return;const K=RTR.PORTADOR,p=m.portador;
 const P=RTI.crea(est,"portador",p.x,p.y);if(!P)return;P.nace=0;P.brote=0;P.portador=1;P.enc="corazon";P.tRaiz=K.raices.cada;P.llamadas=0;est.portador=P;
 RTI.suelta(est,{enemigo:"errante"},K.escolta,"punto",{x:p.x,y:p.y,r:160});
 for(const b of est.borrados)if(b!==P&&Math.hypot(b.x-p.x,b.y-p.y)<400){b.nace=0;b.brote=0}
 est.corazon={x:p.x,y:p.y,estado:"portador",avisar:1}}   /* el aviso, en el primer paso (RTRU.despues borra los avisos al empezar) */
function paso(est,dt){const C=est.corazon;if(!C||est.fin)return;const K=RTR.PORTADOR,P=est.portador,h=est.heroe,ve=(x,y)=>{const v=est.vista;return v?x>v.x0&&x<v.x0+v.vw&&y>v.y0&&y<v.y0+v.vh:Math.hypot(x-h.x,y-h.y)<1100};
 if(C.avisar){C.avisar=0;avisa(est,"¡Se llevan el corazón!")}
 if(C.estado==="portador"){
  if(P.muerto&&!P.ido){C.estado="suelo";C.x=P.x;C.y=P.y;avisa(est,"El relicario rueda por el suelo: el corazón late a la vista");return}
  C.x=P.x;C.y=P.y;if(!est.portadorVisto&&ve(P.x,P.y))est.portadorVisto=true;
  /* camina hacia el negro: hacia la orilla, por su fila */
  const fx=typeof RTOL!=="undefined"&&est.olvido?RTOL.borde(est,P.y)+200:est.mapa.tam[0],dx=fx-P.x,d=Math.abs(dx)||1,v=P.vel*Math.max(0,RTS.velB(est,P));
  P.px=P.x;P.py=P.y;P.x+=Math.sign(dx)*Math.min(d,v*dt);RTM.choca(est,P);P.ang=dx>=0?0:Math.PI;P.vx=(P.x-P.px)/dt;P.vy=(P.y-P.py)/dt;
  if(typeof RTOL!=="undefined"&&RTOL.traga(est,P.x,P.y)){P.muerto=1;P.ido=1;C.estado="perdido";avisa(est,"El Olvido se ha tragado el corazón");return}
  /* llama a su escolta al perder un tercio y dos tercios */
  const umbral=P.hp<=P.hpMax/3?2:P.hp<=P.hpMax*2/3?1:0;
  while(P.llamadas<umbral){P.llamadas++;RTI.suelta(est,{enemigo:"errante"},K.llama,"punto",{x:P.x,y:P.y,r:180})}
  /* raíces del corazón */
  if((P.tRaiz-=dt)<=0){P.tRaiz=K.raices.cada;est.fx.push({tipo:"onda",x:P.x,y:P.y,r:K.raices.r,tono:"#4a3a1c",m:K.raices.r+40,v:1,dura:.8});est.raices={x:P.x,y:P.y,t:est.t};
   if(Math.hypot(h.x-P.x,h.y-P.y)<=K.raices.r+h.r){h.enraizado=Math.max(h.enraizado||0,K.raices.frena);est.aviso={txt:"¡Las raíces te sujetan!",n:est.n}}}
  return}
 if(C.estado==="suelo"){
  if(typeof RTOL!=="undefined"&&RTOL.traga(est,C.x,C.y)){C.estado="perdido";avisa(est,"El Olvido se ha tragado el corazón");return}
  if(Math.hypot(h.x-C.x,h.y-C.y)<=K.coger+h.r){C.estado="heroe";avisa(est,"Llevas el corazón de raíz");RTC.son(est,"recoger",C.x,C.y)}
  return}
 if(C.estado==="heroe"){C.x=h.x;C.y=h.y}}
return{inicia,paso};
})();
