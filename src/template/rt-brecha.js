/* MOTOR EN TIEMPO REAL · LA BRECHA (2026-12-11). Diseño: docs/superpowers/specs/2026-12-11-la-brecha-design.md. Todo DE LA CASA y PROVISIONAL.
   Oleadas sin fin al pie del Muro: el mismo motor con OTRO DIRECTOR. No hay objetivos, ni salida, ni encargos: se aguanta lo que se pueda.
   NO conoce el canvas ni la página (lo cargan también las pruebas de Node, tools/prueba-brecha.mjs). Cifras: RTR.BRECHA (rt-reglas.js).
   CÓMO ENTRA EN EL MOTOR: el patio (rt-brecha.json, lo escribe tools/brecha-mapa.mjs) se añade a RTM.MAPAS al cargarse este archivo. Como el mapa
     trae el apartado «brecha», RTM.inicia llama a RTBR.inicia y RTM.paso a RTBR.paso. En cualquier otro mapa, nada de esto existe.
   LO QUE DECIDIÓ NACHO (2026-12-11):
     · Oleada L: N = 20 × (1 + 0,12 × (L − 1)) Borrados, que entran de uno en uno durante 18 + 0,5 × N s; cada tres comparten entrada.
       El 70 % entra por las brechas de la muralla; el resto, por los dos callejones (35 % cada uno) y el portón del sur (30 %).
     · Vida +15 % y daño +8 % por oleada hasta la X; desde la X, vida × 1,15 y daño × 1,08 POR OLEADA (que nadie esté una hora dentro).
     · La oleada acaba cuando el patio queda vacío (oleada LIMPIA): respiro, y un don por cada oleada limpia. LA MARCA ES LA ÚLTIMA OLEADA LIMPIA.
     · Si a los 45 s del último que entró aún quedan, la siguiente entra igual y sube la FURIA: todos corren un 15 % más por grado (los que hay
       y los que entren) hasta que el patio se limpie. Lo debido (dones, oro) se entrega al limpiar.
     · Oleada mayor cada cinco (la mitad más y dos Capataces mayores, uno más por cada diez oleadas). El Heraldo cada diez: los demás se apartan,
       vuelve con un 50 % más de vida cada vez y la oleada acaba cuando desaparece. En la X se abre un boquete en el centro de la muralla.
     · Tras cada mayor y cada Heraldo suena la campana: retirarse (todo) o seguir (si cae, la mitad). Abandonar cuenta como caer.
     · Suministros cada 3 a 5 oleadas limpias; la hoguera cura un 8 % en cada respiro; sin «Manos de saqueador» y «Hambre de ceniza» desde la XX.
   est.brecha = {L oleada actual, fase "respiro"|"oleada", t (lo que queda de respiro), porSalir, total, furia, debe:[oleadas dentro sin limpiar],
     marca, limpias, mayores, heraldos, vueltas (veces que ha venido el Heraldo), boquete, campana (pendiente de contestar), sumEn (oleada de los próximos suministros)}.
   API: RTBR.N · kVida · kDano · mezcla · esMayor · esHeraldo · segundos · romano · inicia(est) · paso(est,dt) · sitio(est) · modelo(est)
        · campana(est,seguir) · abandona(est) · cobro(est) · apunta(libro,e). */
const RTBR=(()=>{
const PATIO=%%RT_BRECHA%%;
RTM.MAPAS.push(PATIO);
const K=()=>RTR.BRECHA,lim=(v,a,b)=>v<a?a:v>b?b:v;
/* ---------- la curva ---------- */
const sube=(lin,k,L)=>{const C=K();return L>C.lx?(1+lin*(C.lx-1))*Math.pow(k,L-C.lx):1+lin*(L-1)};
const N=L=>Math.round(K().n0*(1+K().crece*(L-1)));
const kVida=L=>sube(K().vida,K().vidaK,L),kDano=L=>sube(K().dano,K().danoK,L);
const parte=(q,L)=>lim((L-q[0])*q[1],0,q[2]);
const mezcla=L=>({acechador:parte(K().acechador,L),capataz:parte(K().capataz,L)});
const esHeraldo=L=>L>0&&L%K().heraldo.cada===0,esMayor=L=>L>0&&L%K().mayor.cada===0&&!esHeraldo(L);
const segundos=L=>K().entra[0]+K().entra[1]*N(L);
const ROM=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
const romano=n=>{n=Math.max(0,Math.floor(n));if(!n)return"—";let s="";for(const[v,t]of ROM)while(n>=v){s+=t;n-=v}return s};
const avisa=(est,txt)=>{est.aviso={txt,n:est.n}};
const vivos=est=>{let n=0;for(const b of est.borrados)if(!b.muerto)n++;return n};
/* ---------- por dónde entran ---------- */
/* una entrada al azar según el reparto: q = "muro" (una brecha abierta), "lado" (un callejón) o "sur" (el portón) */
function elige(est){const C=K(),b=est.mapa.brecha,az=est.azar;
 if(az()<C.muralla){const E=est.brecha&&est.brecha.boquete?b.brechas.concat([b.boquete]):b.brechas;return{p:E[Math.floor(az()*E.length)%E.length],q:"muro"}}
 let u=az(),i=0;for(;i<2;i++){u-=C.lados[i];if(u<0)break}return{p:b.lados[i],q:i<2?"lado":"sur"}}
/* un punto libre dentro de esa entrada (las brechas son anchas; los callejones, altos) */
function punto(est,e){const az=est.azar,x=e.p[0],y=e.p[1];
 for(let k=0;k<12;k++){const px=x+(az()-.5)*(e.q==="lado"?40:e.q==="sur"?220:140),py=e.q==="lado"?y+(az()-.5)*220:e.q==="sur"?y+(az()-.5)*40:y-14+az()*54;if(RTI.libre(est,px,py))return[px,py]}
 return[x,y]}
const sitio=est=>punto(est,elige(est));
/* ---------- empezar ---------- */
const prox=(est,L)=>{const c=K().suministro.cada;return L+c[0]+Math.floor(est.azar()*(c[1]-c[0]+1))};
function inicia(est){const C=K();
 est.brecha={L:0,fase:"respiro",t:C.respiro[0],dur:C.respiro[0],porSalir:0,total:0,tSale:0,cada:1,grupo:0,ent:null,elites:0,tUlt:0,furia:0,debe:[],
  marca:0,limpias:0,mayores:0,heraldos:0,vueltas:0,boquete:0,campana:0,jefe:0,sumEn:0,cura:0};
 est.brecha.sumEn=prox(est,0);est.kVida=1;est.kDano=1;
 est.vetaDon={hambre:1};for(const id of C.sinDon)est.vetaDon[id]=1}
function empieza(est){const B=est.brecha,C=K(),L=++B.L,b=est.mapa.brecha;B.debe.push(L);
 if(L>=C.hambre)delete est.vetaDon.hambre;
 est.kVida=kVida(L);est.kDano=kDano(L);B.fase="oleada";B.tUlt=est.t;B.grupo=0;B.tSale=0;B.jefe=0;B.elites=0;
 let abre=false;if(L>=C.boquete&&!B.boquete){B.boquete=1;abre=true;RTC.fx(est,{tipo:"onda",x:b.boquete[0],y:b.boquete[1],r:240,tono:"#17131b",m:300,v:1,dura:1.2});RTC.son(est,"jefeFase",b.boquete[0],b.boquete[1])}
 if(esHeraldo(L)){B.porSalir=0;B.total=1;B.jefe=1;
  RTJ.acude(est,{x:b.boquete[0],y:b.boquete[1]+60,vida:1+C.heraldo.vida*B.vueltas,aviso:(abre?"La muralla cede. ":"")+"El Heraldo del Umbral cruza la brecha."});B.vueltas++;return}
 const may=esMayor(L),n=may?Math.round(N(L)*C.mayor.n):N(L);B.total=B.porSalir=n;B.cada=(C.entra[0]+C.entra[1]*n)/n;
 if(may)B.elites=C.mayor.elites+Math.floor(L/C.mayor.elitesCada);
 avisa(est,(abre?"La muralla cede: se abre un boquete. ":"")+(may?"Oleada mayor · ":"Oleada ")+romano(L));RTC.son(est,"aviso",est.heroe.x,est.heroe.y)}
/* ---------- suministros ---------- */
function suministro(est){const C=K().suministro,m=est.mapa,b=m.brecha,h=est.heroe,az=est.azar;est.cofres=est.cofres.filter(c=>!c.sum);
 for(let k=0;k<60;k++){const x=200+az()*(m.tam[0]-400),y=b.muro+250+az()*(m.tam[1]-b.muro-450);
  if(Math.hypot(x-h.x,y-h.y)<C.lejos||Math.hypot(x-b.hoguera[0],y-b.hoguera[1])<140||!RTI.libre(est,x,y))continue;
  est.cofres.push({x,y,abierto:0,prog:0,vuelve:0,sum:{oro:C.oro}});est.obj.ver++;return true}
 return false}
/* ---------- el patio queda limpio ---------- */
function limpia(est){const B=est.brecha,C=K(),L=B.L,h=est.heroe;let camp=false;
 for(const w of B.debe){B.limpias++;if(esMayor(w)){B.mayores++;camp=true}if(esHeraldo(w)){B.heraldos++;camp=true}if(est.dones)est.dones.cola++}
 B.debe=[];B.marca=L;B.furia=0;B.jefe=0;B.fase="respiro";B.t=B.dur=esMayor(L)||esHeraldo(L)?C.respiro[2]:C.respiro[1];B.cura=0;if(camp)B.campana=1;
 let txt="Oleada "+romano(L)+" limpia";if(camp)txt="Suena la campana";
 if(L>=B.sumEn){if(suministro(est))txt="Suministros en el patio";B.sumEn=prox(est,L)}
 avisa(est,txt);est.obj.ver++;RTC.son(est,"cumplido",h.x,h.y)}
function paso(est,dt){const B=est.brecha,C=K();if(!B||est.fin)return;const h=est.heroe;
 if(B.fase==="respiro"){
  /* la hoguera de la vigilia: junto a ella, hasta un 8 % de la vida máxima repartido a lo largo del respiro */
  if(B.L>0&&h.hp<h.hpMax){const g=est.mapa.brecha.hoguera,tope=C.hoguera.cura*h.hpMax;
   if(B.cura<tope&&Math.hypot(h.x-g[0],h.y-g[1])<=C.hoguera.r){const v=Math.min(tope*dt/B.dur,tope-B.cura,h.hpMax-h.hp);h.hp+=v;B.cura+=v}}
  if(B.campana)return;   /* hasta que se conteste a la campana no entra nadie */
  B.t-=dt;if(B.t<=0)empieza(est);return}
 /* el Heraldo: la oleada acaba cuando desaparece; los que llamó se deshacen con él, sin contar */
 if(B.jefe){if(est.jefe&&est.jefe.estado==="ido"){for(const b of est.borrados)if(!b.muerto){b.muerto=1;RTC.fx(est,{tipo:"muerte",x:b.x,y:b.y,esc:b.esc,sem:b.sem,ang:0,v:1,dura:1.5})}limpia(est)}return}
 if(B.porSalir>0){B.tSale-=dt;
  while(B.tSale<=0&&B.porSalir>0){if(B.grupo<=0){B.ent=elige(est);B.grupo=C.grupo}
   const mz=mezcla(B.L),u=est.azar(),el=B.elites>0,tipo=el||u<mz.capataz?"capataz":u<mz.capataz+mz.acechador?"acechador":"errante";
   const s=punto(est,B.ent),b=RTI.crea(est,tipo,s[0],s[1]);
   if(!b){B.tSale=.5;break}   /* tope de vivos: los que faltan esperan */
   B.grupo--;B.tSale+=B.cada;B.porSalir--;B.tUlt=est.t;
   if(B.furia){b.vel*=Math.pow(1+C.furia,B.furia);b.furia=B.furia}
   if(el){b.hp*=C.mayor.vida;b.hpMax*=C.mayor.vida;b.esc*=1.25;b.r*=1.15;b.nombre="Capataz mayor";b.elite=1;B.elites--}}}
 if(B.porSalir>0)return;
 if(!vivos(est)){limpia(est);return}
 /* retraso: entra la siguiente sin respiro y todos se enfurecen */
 if(est.t-B.tUlt>C.retraso){B.furia++;for(const b of est.borrados)if(!b.muerto&&!b.jefe){b.vel*=1+C.furia;b.furia=B.furia}
  empieza(est);if(!B.jefe)avisa(est,"Los Borrados se enfurecen. "+(esMayor(B.L)?"Oleada mayor · ":"Oleada ")+romano(B.L))}}
/* ---------- para la interfaz ---------- */
function modelo(est){const B=est.brecha;if(!B)return null;const L=B.L,ol=B.fase==="oleada";
 return{L,num:romano(L),fase:B.fase,quedan:ol?(B.jefe?1:B.porSalir+vivos(est)):0,total:B.total,cuenta:ol?0:Math.max(0,Math.ceil(B.t)),furia:B.furia,bajas:est.bajas,t:est.t,
  marca:B.marca,mayor:ol&&esMayor(L),heraldo:ol&&!!B.jefe,campana:B.campana}}
/* la campana: seguir, o retirarse con todo */
function campana(est,seguir){const B=est.brecha;if(!B||!B.campana||est.fin)return false;B.campana=0;
 if(!seguir)est.fin={motivo:"retirada",t:est.t,bajas:est.bajas,heroe:est.heroe.nombre};return true}
function abandona(est){if(est&&est.brecha&&!est.fin)est.fin={motivo:"abandono",t:est.t,bajas:est.bajas,heroe:est.heroe.nombre}}
/* ---------- lo que se lleva el héroe ---------- */
function cobro(est,como){const B=est.brecha,P=K().premio,D=RTR.RECOMPENSA,q=est.bonos||{},A=RTB.premio(est)||{},f=est.fin||{},up=(v,p)=>Math.ceil(v*(1+(p||0)/100));
 const oro0=P.oro*B.limpias+P.oroMayor*B.mayores+D.oroJefe*B.heraldos+((est.botin&&est.botin.oro)||0),xp0=Math.floor(B.limpias/P.xpCada)+(D.xpJefe*D.dif+1)*B.heraldos;
 const motivo=como||f.motivo||"",pct=motivo==="retirada"?1:P.cae;   /* como: «si se retirase ahora» (la hoja de la campana) */
 return{motivo,pct,oro0,xp0,oro:Math.floor(up(oro0,(q.gold||0)+100*(A.oro||0))*pct),xp:Math.floor(up(xp0,(q.xp||0)+100*(A.xp||0))*pct),
  marca:B.marca,oleada:B.L,limpias:B.limpias,mayores:B.mayores,heraldos:B.heraldos,t:f.t!=null?f.t:est.t,bajas:f.bajas!=null?f.bajas:est.bajas,dones:est.dones?est.dones.tiene.slice():[]}}
/* ---------- el libro de la vigilia ---------- */
/* manda la oleada; a igualdad, el menor tiempo */
const mejor=(a,b)=>!b||a.ola>b.ola||(a.ola===b.ola&&a.t<b.t);
function apunta(libro,e){const ok=libro&&typeof libro==="object",H=ok&&libro.heroes&&typeof libro.heroes==="object"&&!Array.isArray(libro.heroes)?libro.heroes:{},M=ok&&Array.isArray(libro.mejores)?libro.mejores:[];
 const L={v:1,heroes:Object.assign({},H),mejores:M.slice()};if(!e||!(e.ola>=1))return{libro:L,nueva:false};
 const r={heroe:String(e.heroe||""),ola:Math.floor(e.ola),t:+e.t||0,bajas:+e.bajas||0,fecha:String(e.fecha||"")},nueva=mejor(r,L.heroes[e.clave]);
 if(nueva)L.heroes[e.clave]=r;
 L.mejores.push(r);L.mejores.sort((a,b)=>b.ola-a.ola||a.t-b.t);L.mejores.length=Math.min(5,L.mejores.length);return{libro:L,nueva}}
return{PATIO,N,kVida,kDano,mezcla,esMayor,esHeraldo,segundos,romano,inicia,paso,sitio,modelo,campana,abandona,cobro,apunta};
})();
