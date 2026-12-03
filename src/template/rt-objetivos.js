/* MOTOR EN TIEMPO REAL · OBJETIVOS (fase 4, 2026-12-03). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA.
   La misión de cada mapa, leída de DATOS (rt-mapas.json): objetivos, salida, victoria. NO conoce el canvas.
   Cada objetivo: {id, mision:"principal"|"secundaria", tipo, texto, tras?, …}. «tras» = no se activa hasta cumplir ese otro.
     tomar     {x,y,r,seg}        quedarse dentro del círculo «seg» segundos seguidos (si sales, la cuenta se deshace deprisa)
     aguantar  {x,y,r,seg,oleada} sumar «seg» segundos dentro (si sales, se pierde despacio); mientras estás dentro, suelta su «oleada» cada «cada» s
     llegar    {x,y,r}            entrar en el círculo
     recoger   {puntos:[[x,y]…],r} pasar por encima de todos
     bajas     {n}                deshacer «n» Borrados en la partida
   REGLAS DE LA MISIÓN (decisiones de Nacho, 2026-12-03):
     · Al cumplir TODA la principal aparece la salida (antes no existe) y las oleadas del mapa se quedan en la mitad.
     · Entrar en la salida = victoria. La secundaria es opcional (mejorará la recompensa, fase 8).
     · Para irse antes: pausa y abandonar, sin recompensa.
   API: RTO.inicia(est) · RTO.paso(est,dt) · RTO.modelo(est) (para la interfaz) · RTO.resumen(est) (para la hoja final). */
const RTO=(()=>{
const dentro=(h,x,y,r)=>(h.x-x)*(h.x-x)+(h.y-y)*(h.y-y)<=r*r;
function inicia(est){const m=est.mapa,s=m.salida;
 est.obj={L:(m.objetivos||[]).map(d=>({d,id:d.id,mis:d.mision||"principal",estado:d.tras?"espera":"activo",prog:0,dentro:false,cog:d.puntos?d.puntos.map(()=>0):null,tOl:0})),
  principal:false,salida:s?{x:s.x,y:s.y,r:s.r,texto:s.texto||"Vuelve a la salida",activa:false}:null,ver:0};
 est.factorOleadas=1;est.aviso=null}
const avisa=(est,txt)=>{est.aviso={txt,n:est.n}};
function cumple(est,o){const O=est.obj;o.estado="hecho";O.ver++;avisa(est,"Cumplido: "+o.d.texto);
 for(const q of O.L)if(q.estado==="espera"&&q.d.tras===o.id)q.estado="activo";
 if(!O.principal&&O.L.filter(q=>q.mis==="principal").every(q=>q.estado==="hecho")){O.principal=true;est.factorOleadas=RTR.OBJETIVOS.oleadasTras;
  if(O.salida){O.salida.activa=true;avisa(est,"Misión principal cumplida. "+O.salida.texto+".")}}}
function paso(est,dt){if(est.fin)return;const h=est.heroe,O=est.obj,R=RTR.OBJETIVOS;
 for(const o of O.L){if(o.estado!=="activo")continue;const d=o.d;
  if(d.tipo==="tomar"||d.tipo==="aguantar"){const p0=o.prog,e0=o.dentro;o.dentro=dentro(h,d.x,d.y,d.r);
   if(o.dentro)o.prog+=dt;else o.prog=Math.max(0,o.prog-dt*(d.tipo==="tomar"?R.pierdeTomar:R.pierdeAguantar));
   if(d.oleada&&o.dentro){o.tOl-=dt;if(o.tOl<=0){o.tOl=d.oleada.cada||10;RTI.suelta(est,d.oleada,d.oleada.n||5,d.oleada.donde||"alrededor")}}
   if(e0!==o.dentro||Math.ceil(d.seg-o.prog)!==Math.ceil(d.seg-p0))O.ver++;
   if(o.prog>=d.seg)cumple(est,o)}
  else if(d.tipo==="llegar"){if(dentro(h,d.x,d.y,d.r))cumple(est,o)}
  else if(d.tipo==="recoger"){d.puntos.forEach((p,i)=>{if(!o.cog[i]&&dentro(h,p[0],p[1],(d.r||30)+h.r)){o.cog[i]=1;o.prog++;O.ver++;
    est.fx.push({tipo:"salpica",x:p[0],y:p[1],sem:est.n+i,v:1,dura:.5});if(o.prog<d.puntos.length)avisa(est,o.prog+" de "+d.puntos.length)}});
   if(o.prog>=d.puntos.length)cumple(est,o)}
  else if(d.tipo==="bajas"){const b=Math.min(d.n,est.bajas);if(b!==o.prog){o.prog=b;O.ver++}if(o.prog>=d.n)cumple(est,o)}}
 const s=O.salida;if(s&&s.activa&&!est.fin&&dentro(h,s.x,s.y,s.r))est.fin={motivo:"victoria",t:est.t,bajas:est.bajas,heroe:h.nombre}}
/* lo que cuenta de cada objetivo: «3 s», «2 de 3», «12 de 25» */
function cuenta(o){const d=o.d;if(o.estado!=="activo")return"";
 if(d.tipo==="tomar"||d.tipo==="aguantar")return o.prog>0||o.dentro?Math.max(0,Math.ceil(d.seg-o.prog))+" s":d.seg+" s";
 if(d.tipo==="recoger")return o.prog+" de "+d.puntos.length;if(d.tipo==="bajas")return o.prog+" de "+d.n;return""}
function modelo(est){const O=est.obj,f=m=>O.L.filter(o=>o.mis===m).map(o=>({texto:o.d.texto,estado:o.estado,cuenta:cuenta(o)}));
 const p=f("principal");if(O.salida)p.push({texto:O.salida.texto,estado:O.salida.activa?"activo":"espera",cuenta:""});
 /* fase 7: el jefe, opcional, como una línea más de la secundaria */
 const s=f("secundaria"),j=RTJ.modelo(est);if(j)s.push({texto:j.estado==="ido"?"El Heraldo del Umbral desaparece":j.estado==="lucha"?"Enfréntate al Heraldo del Umbral":j.texto,estado:j.estado==="ido"?"hecho":"activo",cuenta:""});
 return{principal:p,secundaria:s}}
function resumen(est){const O=est.obj,f=m=>O.L.filter(o=>o.mis===m).map(o=>({texto:o.d.texto,hecho:o.estado==="hecho"}));
 const s=f("secundaria"),j=RTJ.modelo(est);if(j&&j.estado!=="llamada")s.push({texto:j.estado==="ido"?"El Heraldo del Umbral desaparece":"El Heraldo del Umbral sigue en pie",hecho:j.estado==="ido"});
 return{principal:f("principal"),secundaria:s,principalHecha:O.principal}}
return{inicia,paso,modelo,resumen};
})();
