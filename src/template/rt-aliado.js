/* MOTOR EN TIEMPO REAL · EL ALIADO: ORWEN SAVIA, LA GUÍA (la campaña, misión 2; 2026-12-12). Diseño: docs/superpowers/specs/2026-12-12-campana-puerta-design.md §8.2.
   Todo DE LA CASA y PROVISIONAL. Solo LÓGICA (su figura y su bocadillo, en rt-pintura.js). Solo existe si la misión lo trae (CAMP: aliado:"orwen").
   Decisiones de Nacho (12-12-2026):
     · Va con el héroe en todas las zonas de la misión 2. Tiene el 70 % de la vida, el daño y la defensa del héroe, pero su MISMA velocidad.
     · IMITA lo que hace el héroe: siempre a su alrededor; si corre, corre; si ataca, ataca AL MISMO enemigo, con su bastón de caminante (cuerpo a cuerpo).
       No usa habilidades. No gana experiencia ni oro (lo que ella deshace cuenta como baja normal).
     · Si cae, queda DE RODILLAS; con el héroe RTR.ALIADO.<id>.levanta segundos a su lado, se levanta (con la mitad de su vida).
       Si acaba una zona de rodillas, empieza la siguiente con la mitad de su vida.
     · Habla: ventana con su retrato al empezar (expedicion.js, RUTA.dialogo) y bocadillos cortos en los momentos clave (RTAL.dice).
   API: RTAL.inicia(est,{id,prev}) · RTAL.paso(est,dt) · RTAL.recibe(est,e,bruto) · RTAL.dice(est,clave) · RTAL.guarda(est) · RTAL.FRASES */
const RTAL=(()=>{
/* FRASES: propuesta de Claude a partir de docs/mision-2.md; Nacho las revisa */
const FRASES={
 presenta:["Orwen Savia. La patrulla me mandó a vigilar la Senda… eso creo.","El bosque lleva semanas retirándose de algo. Viene detrás de vosotros.","(Se toca el broche de la capa sin mirarlo.) Esto me lo dieron en algún sitio. No recuerdo dónde."],
 presentaCorta:["Otra vez la Senda. Las raíces se apartan para mí. No sé por qué."],
 negro:"No miréis atrás. No queda nada que mirar.",portador:"¡Eso no es suyo, es del bosque!",cae:"Seguid… ya os alcanzo.",
 levantada:"Las raíces me sostienen. Vamos.",corazon:"Late. Todavía late."};
const REPITE={cae:1,levantada:1};   /* estas, cada vez; las demás, una vez por zona */
const K=id=>RTR.ALIADO[id]||RTR.ALIADO.orwen;
function inicia(est,o){const h=est.heroe,A=K(o.id),hpMax=Math.round(h.hpMax*A.k),p=o.prev;
 let hp=hpMax;if(p&&p.hp!=null)hp=p.rodillas?Math.round(hpMax/2):Math.max(1,Math.min(hpMax,p.hp));
 est.aliado={id:o.id,nombre:A.nombre,x:h.x-70,y:h.y+40,px:h.x-70,py:h.y+40,r:Math.round(h.r*.85),vx:0,vy:0,ang:0,pang:0,fase:0,mov:0,
  hp,hpMax,defensa:(h.defensa||0)*A.k,kDan:A.k,cd:0,golpe:0,anim:null,rodillas:false,tLevanta:0,levantada:0,dichas:{},bocadillo:null,tragada:false}}
const vivo=e=>e&&!e.muerto&&e.hp>0&&!(e.nace>0);
function dice(est,clave){const a=est.aliado;if(!a)return;if(!REPITE[clave]&&a.dichas[clave])return;a.dichas[clave]=1;
 const f=FRASES[clave];a.bocadillo={txt:Array.isArray(f)?f[0]:f,t:est.t,dura:4}}
/* un golpe de un Borrado: su Defensa con la fórmula de siempre (RTC.reduce) */
function recibe(est,e,bruto){const a=est.aliado;if(!a||a.rodillas)return 0;const dn=Math.round(bruto*RTC.reduce(a.defensa,0)*10)/10;a.hp-=dn;a.dol=.3;
 RTC.fx(est,{tipo:"num",x:a.x,y:a.y-a.r-14,txt:"-"+RTR.fmt(dn),tono:"sangre",grande:0,v:1,dura:.85});return dn}
function paso(est,dt){const a=est.aliado;if(!a||est.fin)return;const h=est.heroe,A=K(a.id),H=RTR.HEROE;
 if(a.tragada)return;a.px=a.x;a.py=a.y;a.pang=a.ang;if(a.cd>0)a.cd-=dt;if(a.dol>0)a.dol-=dt;if(a.golpe>0)a.golpe=Math.max(0,a.golpe-dt*3);
 if(a.bocadillo&&est.t-a.bocadillo.t>a.bocadillo.dura)a.bocadillo=null;
 /* los momentos clave: el negro a la vista, el portador a la vista, el corazón recuperado (cada uno, una vez por zona) */
 if(!a.rodillas){if(est.olvido&&est.olvido.visto)dice(est,"negro");if(est.portadorVisto)dice(est,"portador");if(est.corazon&&est.corazon.estado==="heroe")dice(est,"corazon")}
 /* de rodillas: quieta; el héroe a su lado la levanta */
 if(!a.rodillas&&a.hp<=0){a.hp=0;a.rodillas=true;a.tLevanta=0;a.vx=a.vy=0;a.mov=0;dice(est,"cae");RTC.son(est,"cae",a.x,a.y)}
 if(a.rodillas){if(Math.hypot(h.x-a.x,h.y-a.y)<=A.radioLevanta+h.r){a.tLevanta+=dt;if(a.tLevanta>=A.levanta){a.rodillas=false;a.hp=Math.round(a.hpMax/2);a.tLevanta=0;a.levantada++;dice(est,"levantada")}}else a.tLevanta=0;
  if(!a.tragada&&typeof RTOL!=="undefined"&&RTOL.traga(est,a.x,a.y)){a.tragada=true;est.aviso={txt:"El Olvido se ha tragado a Orwen",n:est.n}}   /* esa parte de la secundaria se pierde */
  return}
 /* imita: si el héroe ha atacado hace poco, va a por su blanco; si no, a su sitio detrás de él */
 const b=est.ultBlanco,ataca=vivo(b)&&est.t-(est.tAtq||-9)<2&&Math.hypot(b.x-h.x,b.y-h.y)<A.lejos;
 let tx,ty,cerca=A.sigue[0];
 if(ataca){tx=b.x;ty=b.y;cerca=a.r+b.r+A.alcance*.8}
 else{const v=Math.hypot(h.vx,h.vy),ux=v>20?h.vx/v:Math.cos(h.ang),uy=v>20?h.vy/v:Math.sin(h.ang);tx=h.x-ux*A.sigue[1]+uy*40;ty=h.y-uy*A.sigue[1]-ux*40}
 const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),vel=H.vel*(h.kVel||1)*(h.kEq||1)*(h.kArb||1)*(h.kEst==null?1:h.kEst),   /* su misma velocidad */
  q=d>cerca?Math.min(1,(d-cerca)/60):0,k=1-Math.exp(-H.arranque*dt);
 a.vx+=((d?dx/d:0)*vel*q-a.vx)*k;a.vy+=((d?dy/d:0)*vel*q-a.vy)*k;const x0=a.x,y0=a.y;a.x+=a.vx*dt;a.y+=a.vy*dt;RTM.choca(est,a);
 a.vx=(a.x-x0)/dt;a.vy=(a.y-y0)/dt;const sp=Math.hypot(a.vx,a.vy);a.mov=Math.min(1,sp/H.vel);a.fase+=sp*dt*H.zancada;
 if(sp>12)a.ang=Math.atan2(a.vy,a.vx);
 /* el bastón: al alcance de su blanco, al ritmo de ataque del héroe */
 if(ataca&&a.cd<=0&&Math.hypot(b.x-a.x,b.y-a.y)<=a.r+b.r+A.alcance){const w=h.cuerpo||h.dist||{},atq=(w.atq||h.ataque||H.ataque)*(h.kAtq||1),ux=(b.x-a.x)/(Math.hypot(b.x-a.x,b.y-a.y)||1),uy=(b.y-a.y)/(Math.hypot(b.x-a.x,b.y-a.y)||1);
  a.cd=1/((h.velAtq||H.velAtq)*(h.kAtq||1));a.golpe=1;a.ang=Math.atan2(uy,ux);a.anim={q:"tajo",t:est.t,ang:a.ang};
  RTC.hiere(est,b,a.kDan*atq/RTR.COMBATE.herida,ux,uy,1,1,0);RTC.fx(est,{tipo:"tajo",x:a.x,y:a.y,ang:a.ang,r:a.r+A.alcance,v:1,dura:.26})}}
/* lo que pasa a la zona siguiente */
const guarda=est=>{const a=est.aliado;return a?{hp:a.hp,hpMax:a.hpMax,rodillas:a.rodillas}:null};
return{FRASES,inicia,paso,recibe,dice,guarda};
})();
