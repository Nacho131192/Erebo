/* MOTOR EN TIEMPO REAL · JEFES (fase 7, 2026-12-03). Encargo: docs/motor-tiempo-real.md, fase 7. Todo DE LA CASA y PROVISIONAL.
   El HERALDO DEL UMBRAL como jefe. NO conoce el canvas. Cifras en rt-reglas.js (RTR.JEFES). El Heraldo «desaparece», nunca «muere».
   DECISIONES DE NACHO (2026-12-03):
     · Es OPCIONAL: al cumplir la misión principal aparecen la salida y, si el mapa lo trae (mapa.jefe), un círculo que lo llama. El jugador elige irse o entrar.
     · Tres fases según su vida: 1) hoz y Borrado · 2) por debajo de dos tercios, además Olvido y llama Borrados · 3) por debajo de un tercio,
       además Silencio, ataca más deprisa y se desvanece para reaparecer en otro punto.
     · Miedo y Villano: los Borrados que tiene cerca pegan más deprisa (lo aplica rt-combate.js con RTJ.prisa).
     · El Heraldo SÍ puede poner estados al héroe.
   CÓMO FUNCIONA: el Heraldo es un Borrado más de est.borrados (así le alcanzan las armas, los hechizos y las bombas del héroe sin tocar nada),
     marcado con jefe:1. Camina con la IA de siempre (rodea muros); lo que cambia es cómo ataca: cada ataque se AVISA en el suelo (est.avisos) y
     golpea al llenarse, solo si el héroe sigue dentro. No se le puede empujar, aturdir, acobardar ni debilitar.
     Hoz del vacío   cono delante de él.                              Su Ataque entero con Penetración 2. Siempre impacta si el héroe sigue dentro (2026-12-11).
     Borrado         círculo bajo los pies del héroe.                  El 85 % de su Ataque con Penetración 1.
     Olvido          raya larga hacia el héroe.                        Si le alcanza: sus habilidades se bloquean unos segundos y queda Debilitado.
     Silencio        círculo grande alrededor del Heraldo.             Si le pilla dentro: pierde D3 de Poder y queda Aturdido un momento.
     SIN punto débil (Nacho, 2026-12-06): nada de la zona le da ventaja al jugador; se la gana con armas, armaduras y niveles.
   API: RTJ.inicia(est) · RTJ.paso(est,dt) · RTJ.prisa(est,borrado) · RTJ.modelo(est). */
const RTJ=(()=>{
const lim=(v,a,b)=>v<a?a:v>b?b:v;
function inicia(est){const d=est.mapa.jefe;est.avisos=[];
 est.jefe=d&&RTR.JEFES[d.tipo]?{d,J:RTR.JEFES[d.tipo],estado:"oculto",e:null,fase:1,t:0}:null}
/* aparece a unos pasos del héroe, en un punto libre, formándose como una mancha */
function llama(est){const B=est.jefe,J=B.J,h=est.heroe,d=B.d;let x=d.x,y=d.y;
 if(!d.fijo)for(let i=0;i<12;i++){const a=i/12*Math.PI*2+est.azar()*.4,px=h.x+Math.cos(a)*J.aparece,py=h.y+Math.sin(a)*J.aparece;
  if(![[0,0],[J.radio,0],[-J.radio,0],[0,J.radio],[0,-J.radio]].some(o=>RTC.tapado(est,px+o[0],py+o[1]))){x=px;y=py;break}}
 const hp=Math.round(J.vida*(d.vida||1));   /* d.vida: en la Brecha vuelve cada diez oleadas con más vida */
 const e={tipo:d.tipo,jefe:1,asp:J.asp,x,y,px:x,py:y,vx:0,vy:0,ang:Math.atan2(h.y-y,h.x-x),r:J.radio,esc:J.esc,peso:J.peso,vel:J.vel,sem:77,
  nace:J.nace,brote:1,nombre:J.nombre,ataque:J.ataque,defensa:J.defensa,velAtq:J.velAtq,cuerpo:J.cuerpo,dist:J.dist,hp,hpMax:hp,vida:J.vida,cd:0,emb:0,gol:0,muerto:0,
  rg:{},fuera:0,frac:0,sinEt:0,lento:0,et:0,para:0,golpe:0};
 /* al aparecer el jefe, los demás Borrados se deshacen, sin contar como bajas del héroe. Los señalados de un encargo también, pero NO cuentan para él:
    dejan una plaza pendiente (o.pend) que heredan los siguientes que aparezcan (rt-ia.js, crea), y el encargo se cumple con esos (Nacho, 2026-12-05) */
 for(const b of est.borrados){if(b.muerto||b.jefe)continue;if(b.enc){const o=est.obj.L.find(q=>q.id===b.enc);if(o)o.pend=(o.pend||0)+1;b.enc=0}b.muerto=1;RTC.fx(est,{tipo:"muerte",x:b.x,y:b.y,esc:b.esc,sem:b.sem,ang:0,v:1,dura:1.5})}
 e.pang=e.ang;est.borrados.push(e);B.e=e;B.estado="lucha";B.fase=1;B.t=0;B.cdAtq=J.nace+1;B.cdBor=3;B.cdOlv=5;B.cdSil=6;B.cdLlama=4;B.cdSalto=6;B.accion=null;
 est.aviso={txt:d.aviso||"El Heraldo del Umbral acude a la llamada.",n:est.n};est.obj.ver++}
/* LA BRECHA (2026-12-11): el Heraldo viene por orden del director, sin círculo que pisar, las veces que haga falta. o = {x,y,vida,aviso} */
function acude(est,o){const J=RTR.JEFES.heraldo;est.avisos=est.avisos||[];
 est.jefe={d:{tipo:"heraldo",x:o.x,y:o.y,r:0,fijo:1,vida:o.vida||1,aviso:o.aviso||"",texto:""},J,estado:"oculto",e:null,fase:1,t:0};llama(est);return est.jefe.e}
/* ---------- daño al héroe ---------- */
/* un ataque del Heraldo que le alcanza: «k» de su Ataque con Penetración «pen». Siempre entra; lo rebajan la Defensa del héroe y su equipo (RTC.danoHeroe) */
function golpea(est,k,pen,txt){if(est.nuevo&&est.heroe.esqT>0)return 0;   /* combate asistido: la esquiva también vale contra él */
 const h=est.heroe,J=est.jefe.J,sw=(h.eq&&h.eq.spellWard)||0,e=est.jefe.e||null;   /* Resistencia a hechizos: contra el Heraldo (2026-12-09) */
 let dn=RTC.danoHeroe(est,e,J.ataque*(k||1)*(est.kDano||1),pen,{sw});if(dn>0)dn=RTB.recibe(est,e,dn);
 if(dn>0){h.hp-=dn;RTC.registra(est,dn,(J.nombre||"Heraldo del Umbral")+": "+(txt||"ataque"),e?Math.hypot(e.x-h.x,e.y-h.y)-e.r-h.r:0);h.inv=RTR.COMBATE.respiro+((h.eq&&h.eq.respiroMas)||0);h.dol=.35;   /* 2026-12-12: el Colgante del parpadeo también cuenta contra el Heraldo */RTC.texto(est,h.x,h.y-h.r-6,"-"+RTR.fmt(dn),"sangre",1)}
 else RTC.texto(est,h.x,h.y-h.r-6,"sin daño","gris");
 if(txt)RTC.texto(est,h.x,h.y-h.r-40,txt,"hab");return dn}
/* ¿el héroe está dentro del aviso? */
function dentro(h,a){const dx=h.x-a.x,dy=h.y-a.y,d=Math.hypot(dx,dy);
 if(a.forma==="circulo")return d<=a.r+h.r*.5;
 if(a.forma==="cono"){if(d>a.r+h.r)return false;let g=Math.atan2(dy,dx)-a.ang;g=Math.atan2(Math.sin(g),Math.cos(g));return Math.abs(g)<=a.medio||d<h.r+10}
 /* raya: distancia al segmento */
 const ux=Math.cos(a.ang),uy=Math.sin(a.ang),u=lim(dx*ux+dy*uy,0,a.largo),qx=dx-ux*u,qy=dy-uy*u;return Math.hypot(qx,qy)<=a.ancho/2+h.r}
function avisa(est,a){a.t=a.dura;est.avisos.push(a);RTC.son(est,"aviso",a.x,a.y);return a}
/* lo que pasa cuando un aviso se llena */
function estalla(est,a){const B=est.jefe,J=B.J,h=est.heroe,e=B.e,si=dentro(h,a);RTC.son(est,"estalla",a.x,a.y);
 RTC.fx(est,{tipo:"onda",x:a.forma==="raya"?a.x+Math.cos(a.ang)*a.largo/2:a.x,y:a.forma==="raya"?a.y+Math.sin(a.ang)*a.largo/2:a.y,r:a.r||90,tono:"#8a1c12",m:a.r||200,v:1,dura:.45});
 if(a.que==="hoz"){if(e)e.golpe=1;RTC.fx(est,{tipo:"tajo",x:a.x,y:a.y,ang:a.ang,r:a.r,v:1,dura:.3});if(si)golpea(est,J.hoz.k,J.hoz.pen)}
 else if(a.que==="borrado"){if(si)golpea(est,J.borrado.k,J.borrado.pen)}
 else if(a.que==="olvido"){if(si){RTC.texto(est,h.x,h.y-h.r-40,"Olvido","hab",1);RTS.pone(est,h,"debilitado",J.olvido.debil);
   if(h.todas)for(const s of h.todas)if(s.cd<J.olvido.bloqueo)s.cd=J.olvido.bloqueo}}
 else if(a.que==="silencio"){if(si){const p=Math.min(h.pw||0,1+Math.floor(est.azar()*3));if(p>0)h.pw-=p;
   RTC.texto(est,h.x,h.y-h.r-40,p>0?"Silencio · −"+p+" Poder":"Silencio","hab",1);RTS.pone(est,h,"aturdido",J.silencio.aturde)}}}
function paso(est,dt){if(est.jefe&&est.jefe.propio){RTPR.paso(est,dt);return}   /* el Pregonero (misión 3) tiene su módulo */
 const B=est.jefe,A=est.avisos;
 /* los avisos se llenan aunque el Heraldo ya no esté */
 for(let i=A.length-1;i>=0;i--){const a=A[i];a.t-=dt;if(a.t<=0){A.splice(i,1);if(B&&B.estado==="lucha")estalla(est,a)}}
 if(!B||est.fin)return;const h=est.heroe,J=B.J,d=B.d,P=RTR.COMBATE.pulgada;
 if(B.estado==="oculto"){if(est.obj.principal||(d.ya&&est.obj.L.every(o=>o.mis!=="principal"||o.d.tipo==="jefe"||o.estado==="hecho"))){   /* d.ya (ruta, final del Heraldo): el jefe ES la principal */B.estado="llamada";est.obj.ver++;
  if(d.solo)llama(est)}   /* d.solo (campaña, el pueblo sin nombre): al coger el diario aparece él solo, sin círculo que pisar */
  return}
 if(B.estado==="llamada"){if((h.x-d.x)*(h.x-d.x)+(h.y-d.y)*(h.y-d.y)<=d.r*d.r)llama(est);return}
 if(B.estado!=="lucha")return;
 const e=B.e;B.t+=dt;
 /* ha caído: se deshace en tinta y desaparece */
 if(e.muerto||e.hp<=0){B.estado="ido";B.e=null;est.avisos.length=0;for(const b of est.borrados)b.llamado=0;   /* sin él, los que llamó ya pueden retirarse como rezagados */est.aviso={txt:"El Heraldo del Umbral desaparece.",n:est.n};est.obj.ver++;RTC.son(est,"jefeIdo",e.x,e.y);
  RTC.fx(est,{tipo:"onda",x:e.x,y:e.y,r:220,tono:"#17131b",m:260,v:1,dura:1.2});return}
 if(e.golpe>0)e.golpe=Math.max(0,e.golpe-dt*3);
 if(e.nace>0)return;
 if(e.roto>0){e.para=1;B.accion=null;return}   /* combate asistido: quebrado, no hace nada */
 /* fases */
 const f=e.hp>e.hpMax*2/3?1:e.hp>e.hpMax/3?2:3;
 if(f!==B.fase){B.fase=f;est.aviso={txt:f===2?"El Heraldo alza la voz: los Borrados acuden.":"El Heraldo se deshace y vuelve a formarse.",n:est.n};RTC.son(est,"jefeFase",e.x,e.y);RTC.fx(est,{tipo:"onda",x:e.x,y:e.y,r:160,tono:"#4b3a6e",m:200,v:1,dura:.8})}
 const k=f===3?J.prisa3:1;B.cdAtq-=dt;B.cdBor-=dt;B.cdOlv-=dt;B.cdSil-=dt;B.cdLlama-=dt;B.cdSalto-=dt;
 /* está preparando un golpe: quieto, mirando a donde apuntó */
 if(B.accion){e.para=1;e.ang=B.accion.ang;if((B.accion.t-=dt)<=0)B.accion=null;return}
 e.para=0;
 const dx=h.x-e.x,dy=h.y-e.y,dist=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx);
 /* fase 2: llama Borrados */
 if(f>=2&&B.cdLlama<=0){B.cdLlama=J.llama.cada;{const n0=est.borrados.length;RTI.suelta(est,{mezcla:J.llama.mezcla},J.llama.n,"alrededor");for(let i=n0;i<est.borrados.length;i++)est.borrados[i].llamado=1}}   /* llamado: los que trae él no se retiran como rezagados */
 /* fase 3: se desvanece y reaparece a unos pasos del héroe */
 if(f>=3&&B.cdSalto<=0&&dist>J.hoz.r){B.cdSalto=J.salto.cada;for(let i=0;i<10;i++){const a=est.azar()*Math.PI*2,x=h.x+Math.cos(a)*J.salto.dist*P,y=h.y+Math.sin(a)*J.salto.dist*P;
   if([[0,0],[e.r,0],[-e.r,0],[0,e.r],[0,-e.r]].some(o=>RTC.tapado(est,x+o[0],y+o[1])))continue;
   RTC.fx(est,{tipo:"onda",x:e.x,y:e.y,r:e.r+30,tono:"#4b3a6e",m:160,v:1,dura:.5});e.x=e.px=x;e.y=e.py=y;e.vx=e.vy=0;RTC.fx(est,{tipo:"onda",x,y,r:e.r+40,tono:"#4b3a6e",m:160,v:1,dura:.6});B.cdAtq=Math.max(B.cdAtq,.5);break}
  return}
 if(B.cdAtq>0)return;
 const hace=(que,o,pausa)=>{avisa(est,Object.assign({que},o));B.accion={t:o.dura+pausa,ang};B.cdAtq=J.entre*k};
 /* qué hace: el Silencio en cuanto puede (también con el héroe pegado); pegado, la hoz, y de vez en cuando un Borrado; de lejos, Olvido o Borrado */
 const pegado=dist-h.r<=J.hoz.r*.8;
 if(f>=3&&B.cdSil<=0&&dist<=J.silencio.r*P){B.cdSil=J.silencio.cada;hace("silencio",{forma:"circulo",x:e.x,y:e.y,r:J.silencio.r*P,dura:J.silencio.aviso},.4)}
 else if(pegado&&!(B.cdBor<=0&&est.azar()<J.borrado.pegado))hace("hoz",{forma:"cono",x:e.x,y:e.y,ang,r:J.hoz.r,medio:J.hoz.arco*Math.PI/360,dura:J.hoz.aviso*k},J.hoz.pausa);
 else if(!pegado&&f>=2&&B.cdOlv<=0&&dist<=J.olvido.alc*P){B.cdOlv=J.olvido.cada;hace("olvido",{forma:"raya",x:e.x,y:e.y,ang,largo:J.olvido.alc*P,ancho:J.olvido.ancho,dura:J.olvido.aviso},.3)}
 else if(B.cdBor<=0&&dist<=J.borrado.alc*P){B.cdBor=J.borrado.cada*k;hace("borrado",{forma:"circulo",x:h.x,y:h.y,r:J.borrado.r*P,dura:J.borrado.aviso},.2)}}
/* Miedo y Villano: los Borrados que están cerca del Heraldo pegan más deprisa. Devuelve por cuánto se multiplica su espera entre ataques */
function prisa(est,b){const B=est.jefe;if(!B||B.estado!=="lucha"||!B.e||b===B.e)return 1;const R=B.J.villano*RTR.COMBATE.pulgada;
 return(b.x-B.e.x)*(b.x-B.e.x)+(b.y-B.e.y)*(b.y-B.e.y)<=R*R?B.J.miedo:1}
/* para la interfaz: su barra de vida, y su línea en la lista de objetivos y en la hoja final */
function modelo(est){const B=est.jefe;if(!B||B.estado==="oculto")return null;if(B.propio)return RTPR.modelo(est);
 return{estado:B.estado,nombre:B.J.nombre,texto:B.d.texto||"Llama al Heraldo",hp:B.e?Math.max(0,B.e.hp):0,hpMax:B.e?B.e.hpMax:1,fase:B.fase}}
return{inicia,paso,prisa,modelo,acude,golpea,dentro};
})();
