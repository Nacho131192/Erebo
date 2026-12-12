/* MOTOR EN TIEMPO REAL · EL OLVIDO NEGRO (la campaña, misión 2; 2026-12-12). Diseño: docs/superpowers/specs/2026-12-12-campana-puerta-design.md §8.3.
   Todo DE LA CASA y PROVISIONAL. Solo LÓGICA (la pintura, en rt-pintura.js y rt-mapa.js). Solo actúa si el mapa trae «olvido» (el final de la misión 2).
   Decisiones de Nacho (12-12-2026):
     · Un frente de suelo negro entra por el borde CONTRARIO A LA SALIDA y se come la zona poco a poco, a la vista. La zona de salida nunca se borra.
     · Dentro, el héroe pierde vida poco a poco (no «se olvida»): RTR.OLVIDO.dano de su vida máxima por segundo; tarda RTR.OLVIDO.seg en llegar.
     · Los Borrados que quedan dentro desaparecen SIN contar como bajas. Lo que se queda tragado se pierde (el diario, el corazón, Orwen de rodillas:
       eso lo miran rt-ruta / rt-portador / rt-aliado con RTOL.traga).
   API: RTOL.inicia(est) · RTOL.paso(est,dt) · RTOL.borde(est,y) · RTOL.dentro(est,x,y) · RTOL.traga(est,x,y) */
const RTOL=(()=>{
/* hoy las zonas tienen la salida a la izquierda: el frente entra por la derecha y avanza hacia la izquierda */
function inicia(est){const m=est.mapa;est.olvido=null;if(!m||!m.olvido)return;const K=RTR.OLVIDO,s=m.salida,x0=m.olvido.x0!=null?m.olvido.x0:m.tam[0],
  xFin=m.olvido.xFin!=null?m.olvido.xFin:s.x+s.r+K.margen;
 est.olvido={x:x0,x0,xFin,visto:false,sem:((m.gen&&m.gen.semilla)||7)%997,acum:0,tReg:0}}
/* la orilla a la altura y: ondulada (fija para cada zona), nunca más acá de xFin */
function borde(est,y){const O=est.olvido;if(!O)return Infinity;const A=RTR.OLVIDO.onda;
 return Math.max(O.xFin,O.x+A*(Math.sin(y/310+O.sem)*.6+Math.sin(y/97+O.sem*2)*.4))}
const dentro=(est,x,y)=>!!est.olvido&&x>borde(est,y);
const traga=dentro;
function paso(est,dt){const O=est.olvido;if(!O||est.fin)return;const K=RTR.OLVIDO,h=est.heroe;
 O.x=Math.max(O.xFin,O.x0-(O.x0-O.xFin)*Math.min(1,est.t/K.seg));
 /* el héroe dentro: pierde vida (sin Defensa) */
 if(dentro(est,h.x,h.y)){const dn=h.hpMax*K.dano*dt;h.hp-=dn;O.acum+=dn;h.dol=Math.max(h.dol||0,.2)}
 if((O.tReg+=dt)>=1){O.tReg=0;if(O.acum>0){RTC.registra(est,Math.round(O.acum*10)/10,"El Olvido",0);O.acum=0}}
 /* Orwen dentro (de pie): también pierde vida; de rodillas, la mira rt-aliado.js */
 const a=est.aliado;if(a&&!a.rodillas&&dentro(est,a.x,a.y))a.hp-=a.hpMax*K.dano*dt;
 /* los Borrados tragados se van, sin contar como bajas (el portador y el jefe, no: los lleva su módulo) */
 for(const b of est.borrados)if(!b.muerto&&!b.jefe&&!b.portador&&!(b.nace>0)&&dentro(est,b.x,b.y)){b.muerto=1;b.ido=1}
 /* se ve por primera vez: lo usa Orwen para avisar */
 if(!O.visto){const v=est.vista;if(v?borde(est,h.y)<v.x0+v.vw:borde(est,h.y)-h.x<1200)O.visto=true}}
return{inicia,paso,borde,dentro,traga};
})();
