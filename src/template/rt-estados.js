/* MOTOR EN TIEMPO REAL · ESTADOS Y CONSUMIBLES (fase 6c, 2026-12-03). Encargo: docs/motor-tiempo-real.md, 4.4 y 4.5. Todo DE LA CASA y PROVISIONAL.
   NO conoce el canvas. Cifras en rt-reglas.js (RTR.ESTADOS, RTR.CONSUMIBLES, RTR.ARCHIVO_ENEMIGOS).
   ESTADOS (decisión de Nacho: Afligido y Afectado NO existen). Valen para el héroe y para los Borrados; cada uno dura unos segundos:
     Aturdido    no ataca ni usa habilidades. El Borrado se queda quieto; el héroe apenas se arrastra (ESTADOS.aturdidoVel).
     Debilitado  se mueve a la mitad.
     Enfermo     pierde vida poco a poco. Héroe: ESTADOS.enfermoDano cada ESTADOS.enfermoCada s. Borrado (veneno): ESTADOS.venenoDano cada ESTADOS.venenoCada s mientras dure (2026-12-11: sin dados).
     Acobardado  (solo Borrados) huye del héroe y no ataca.
   CONSUMIBLES: los cuatro primeros del cinturón del héroe (h.inv), teclas Q, E, R y F. Se GASTAN DE VERDAD del héroe de la Taberna (decisión de Nacho).
     «Hasta el final de la ronda» = RTR.HABIL.ronda s; «3 rondas» = el triple. Un consumible que aquí no hace nada NO se gasta: avisa y se queda.
   LA BOMBA (2026-12-10, RTR.BOMBA): tecla G, cargas de la expedición (no del héroe de la Taberna). Va sola al Borrado más cercano;
     las mechas (dones) le añaden efectos. API: RTS.lanza(est) · RTS.carga(est) (+1, devuelve si cabía) · RTS.mecha(est,clave) · RTS.alDeshacer(est,e).
   HABILIDADES DE ENEMIGO ARCHIVADAS (RTR.ARCHIVO_ENEMIGOS): causan estados al héroe. NO las tiene ningún Borrado (decisión de Nacho). Para dársela a uno,
     se añade su nombre a BORRADOS.x.rg.hab, por ejemplo rg:{…,hab:["Toque del Olvido"]}.
   Deja en el héroe, para rt-combate.js y rt-mundo.js: kEst (velocidad), cAc (daño de más, en tanto por uno), cDef (Defensa de más), cAlc (alcance, en pulgadas).
   API: RTS.inicia(est,ficha) · RTS.paso(est,dt,entrada) · RTS.pone(est,quien,estado,seg) · RTS.tiene(quien,estado) · RTS.quieto(borrado)
        RTS.velB(est,borrado) · RTS.blancoIA(est) · RTS.alHerir(est,borrado,carga) · RTS.modelo(est). */
const RTS=(()=>{
const NOM={aturdido:"Aturdido",debilitado:"Debilitado",enfermo:"Enfermo",acobardado:"Acobardado"};
const TONO={aturdido:"#a0782a",debilitado:"#6b4d30",enfermo:"#3f6b4a",acobardado:"#4b3a6e"};
const TECLAS=["Q","E","R","F"];
const tiene=(o,n)=>!!(o&&o.st&&o.st[n]>0);
const quieto=e=>tiene(e,"aturdido")||tiene(e,"acobardado");
const nota=(est,txt)=>{const h=est.heroe;RTC.texto(est,h.x,h.y-h.r-40,txt,"gris")};
function pone(est,o,n,seg){if(!o||o.muerto||o.jefe||!NOM[n])return false;   /* al jefe no le entran los estados */
const E=RTR.ESTADOS,esH=o===est.heroe;
 if(esH&&n==="enfermo"&&o.eq&&o.eq.immEn){nota(est,"inmune");return false}   /* Colgante de la víbora */
 if(esH&&o.eq&&((n==="aturdido"&&o.eq.immAt)||(n==="debilitado"&&o.eq.immDe))){nota(est,"inmune");return false}   /* Colgante del cabrero / de la salamandra (2026-12-09) */
 if(esH&&n==="acobardado")return false;
 if(esH){seg=RTB.estadoHeroe(est,n,seg||E[n]);if(!(seg>0))return false}   /* árbol: Sangre fría, Pie firme, Égida */
 o.st=o.st||{};const nuevo=!(o.st[n]>0);o.st[n]=Math.max(o.st[n]||0,seg||E[n]);if(n==="enfermo"&&nuevo)o.tEnf=esH?E.enfermoCada:E.venenoCada;
 if(nuevo)RTC.texto(est,o.x,o.y-o.r-(esH?24:0),NOM[n],"hab");return true}
function tic(est,o,dt,esH){const st=o.st,E=RTR.ESTADOS,C=RTR.COMBATE;let col=null;
 for(const n in st)if(st[n]>0){st[n]-=dt;if(st[n]>0)col=TONO[n]}
 if(st.enfermo>0&&(o.tEnf-=dt)<=0){
  if(esH){o.tEnf=E.enfermoCada;const dn=Math.round(E.enfermoDano*(1-(o.kPiel||0))*10)/10;   /* lo ponen los Borrados: Piel de corteza lo rebaja */
   o.hp-=dn;RTC.registra(est,dn,"Estado Enfermo",0);o.dol=.3;RTC.texto(est,o.x,o.y-o.r-6,"-"+RTR.fmt(dn),"sangre")}
  else{o.tEnf=E.venenoCada;RTC.hiere(est,o,E.venenoDano/C.herida,0,0,1,1,Infinity)}}   /* el veneno no cuenta la Defensa */
 o.estC=col}
/* ---------- lo que lee la IA ---------- */
/* factor de velocidad de un Borrado: 0 = quieto, −1 = huye; si no, lo que le frenan los estados */
function velB(est,e){const E=RTR.ESTADOS;if(e.para||e.aClavo>0||tiene(e,"aturdido"))return 0;   /* aClavo: clavado por el árbol */   /* para: el jefe, mientras prepara un golpe */
 if(tiene(e,"acobardado"))return -1;let k=1;if(e.aLen>0)k*=e.aLenK||1;
 if(tiene(e,"debilitado"))k*=E.debilitadoVel;
 return k}
/* a quién persiguen los Borrados: el héroe o, si hay, el señuelo */
function blancoIA(est){const s=est.cons&&est.cons.sen;if(s){if(!s.ent)return s;if(!s.ent.muerto)return s.ent}return RTB.oculto(est)||est.heroe}   /* árbol · Manto umbrío: van a donde la vieron */
/* ---------- habilidades de enemigo archivadas ---------- */
function alHerir(est,e,carga){const L=(e.rg||{}).hab;if(!L)return;const A=RTR.ARCHIVO_ENEMIGOS,h=est.heroe;
 for(const n of L){const d=A[n];if(!d||(d.al!=="herir"&&!(d.al==="carga"&&carga)))continue;if(est.azar()<(d.prob||1))pone(est,h,d.estado,d.seg)}}
function auras(est,dt){const A=RTR.ARCHIVO_ENEMIGOS,h=est.heroe,P=RTR.COMBATE.pulgada;
 for(const e of est.borrados){const L=e.rg&&e.rg.hab;if(!L||e.nace>0||e.muerto||quieto(e))continue;
  for(const n of L){const d=A[n];if(!d||d.al!=="cerca")continue;e.tHab=e.tHab==null?d.cada*est.azar():e.tHab-dt;
   if(e.tHab<=0&&Math.hypot(e.x-h.x,e.y-h.y)<=d.alc*P+e.r){e.tHab=d.cada;RTC.fx(est,{tipo:"onda",x:e.x,y:e.y,r:d.alc*P,tono:"#2a2018",m:160,v:1,dura:.6});pone(est,h,d.estado,d.seg)}}}}
/* ---------- consumibles ---------- */
function cinto(src){const out=[null,null,null,null];if(!src||!Array.isArray(src.inv))return out;const I=typeof CONS!=="undefined"?CONS:{};
 src.inv.slice(0,4).forEach((x,i)=>{const n=x&&(I[x.k]?I[x.k].n:x.n);if(n)out[i]={n,id:x.id}});return out}
function inicia(est,f){est.cons={L:cinto(f&&f.src),src:f&&f.src||null,buffs:[],zonas:[],sen:null,cd:0,vino:0,bajas0:0,ver:1};
 est.bomba={n:RTR.BOMBA.inicio,mechas:[],cd:0,ver:1};
 const h=est.heroe;h.st={};h.kEst=1;h.cAc=h.cDef=h.cAlc=0}
/* lo usado desaparece del héroe de verdad (su cinturón de la Taberna) y se guarda */
function gasta(c,it){const s=c.src;if(!s||!Array.isArray(s.inv))return;const j=s.inv.findIndex(x=>x&&x.id===it.id);if(j<0)return;s.inv.splice(j,1);
 try{if(typeof hfSave==="function"&&typeof HS!=="undefined"&&HS.includes(s))hfSave()}catch(e){}}
function cerca(est,alc){const h=est.heroe;let m=null,md=alc*RTR.COMBATE.pulgada;
 for(const e of est.borrados){if(e.nace>0||e.muerto)continue;const d=Math.hypot(e.x-h.x,e.y-h.y)-e.r;if(d<=md){md=d;m=e}}return m}
function unidad(est,t,incluye){const R=RTR.HABIL.unidad*RTR.COMBATE.pulgada,L=incluye?[t]:[];
 for(const o of est.borrados){if(o===t||o.nace>0||o.muerto)continue;if(Math.hypot(o.x-t.x,o.y-t.y)-o.r<=R)L.push(o)}return L}
/* el punto libre más lejano, hasta «d» unidades, desde (x,y) en la dirección (ux,uy) */
function libre(est,x,y,ux,uy,d){for(let s=d;s>8;s-=8)if(!RTC.tapado(est,x+ux*s,y+uy*s))return[x+ux*s,y+uy*s];return[x,y]}
const onda=(est,x,y,r,tono)=>RTC.fx(est,{tipo:"onda",x,y,r,tono,m:160,v:1,dura:.6});
function aplica(est,d){const h=est.heroe,c=est.cons,C=RTR.COMBATE,HB=RTR.HABIL,E=RTR.ESTADOS,P=C.pulgada,dur=(d.rondas||1)*HB.ronda*RTB.duraCons(est);   /* árbol: Estómago de hierro */
 const ux=Math.cos(h.ang),uy=Math.sin(h.ang);
 switch(d.k){
  case"mejora":c.buffs.push({t:dur,ac:d.ac||0,esq:d.esq||0,vel:d.vel||0,alc:d.masAlc||0});onda(est,h.x,h.y,60,d.tono);return true;
  case"vino":c.vino=dur;c.bajas0=est.bajas;onda(est,h.x,h.y,60,d.tono);return true;
  case"cura":{if(h.eq&&h.eq.noPotion){nota(est,"no puede beber");return false}if(h.hp>=h.hpMax){nota(est,"vida completa");return false}
   const v=Math.min(h.hpMax-h.hp,(d.n+((h.eq||{}).potHeal||0)+RTB.pocion(est))*C.herida*RTB.kCura(est));   /* árbol: Mano tendida */h.hp+=v;RTC.texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura");return true}
  case"poder":{if(!h.pwMax||h.pw>=h.pwMax){nota(est,h.pwMax?"Poder completo":"sin Poder que recuperar");return false}
   const g=Math.min(h.pwMax-h.pw,d.n);h.pw+=g;RTC.texto(est,h.x,h.y-h.r-40,"+"+g+" Poder","hab");return true}
  case"limpia":{if(!Object.keys(h.st).some(n=>h.st[n]>0)){nota(est,"sin estados");return false}h.st={};onda(est,h.x,h.y,60,d.tono);return true}
  case"salto":{const p=libre(est,h.x,h.y,ux,uy,d.salto*P);if(p[0]===h.x&&p[1]===h.y){nota(est,"sin sitio");return false}
   onda(est,h.x,h.y,40,d.tono);h.x=h.px=p[0];h.y=h.py=p[1];onda(est,h.x,h.y,50,d.tono);return true}}
 return false}
/* ---------- la bomba (2026-12-10) ---------- */
const MAXB=()=>RTR.BOMBA.max;
function carga(est){const b=est.bomba;if(!b||b.n>=MAXB())return false;b.n++;b.ver++;return true}
function mecha(est,k){const b=est.bomba;if(!b||!RTR.BOMBA.MECHAS[k]||b.mechas.includes(k))return;b.mechas.push(k);b.ver++}
/* Errantes no; el jefe no suelta bombas (el Heraldo se desvanece, no cae) */
function alDeshacer(est,e){if(!e||e.jefe||!e.tipo||e.tipo==="errante")return;if(est.azar()<RTR.BOMBA.elite&&carga(est))RTC.texto(est,e.x,e.y-e.r-10,"+1 bomba","hab")}
function lanza(est){const b=est.bomba,B=RTR.BOMBA,M=B.MECHAS,h=est.heroe,E=RTR.ESTADOS,P=RTR.COMBATE.pulgada;if(!b||b.cd>0)return;
 if(b.n<=0){nota(est,"sin bombas");return}
 if(tiene(h,"aturdido")){nota(est,"Aturdido");return}
 const t=cerca(est,B.alc);if(!t){nota(est,"sin blanco");return}
 const U=unidad(est,t,true).sort((a,c)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(c.x-t.x,c.y-t.y));
 U.slice(0,B.explosion).forEach(e=>RTC.impactoSuelto(est,e,B.ap));
 for(const k of b.mechas){const m=M[k];
  if(k==="brea")est.cons.zonas.push({tipo:"brea",x:t.x,y:t.y,r:E.zona*P,t:m.seg,tono:m.tono,pulso:0,tic:0});
  else if(k==="zumbido")U.forEach(e=>pone(est,e,"aturdido",m.seg));
  else if(k==="bilis")U.forEach(e=>pone(est,e,"enfermo",E.veneno));
  else if(k==="trueno")U.forEach(e=>{if(e.jefe||e.muerto)return;const dx=e.x-h.x,dy=e.y-h.y,l=Math.hypot(dx,dy)||1,p=libre(est,e.x,e.y,dx/l,dy/l,m.empuja*P);e.x=p[0];e.y=p[1];e.vx=e.vy=0})}
 onda(est,t.x,t.y,E.zona*P,b.mechas.length?M[b.mechas[b.mechas.length-1]].tono:B.tono);RTC.son(est,"consumible",h.x,h.y);
 b.n--;b.cd=B.rec;b.ver++}
function usa(est,i){const c=est.cons,it=c.L[i];if(!it||c.cd>0)return;const d=RTR.CONSUMIBLES[it.n];
 if(!d||d.k==="nada"){nota(est,"aquí no hace nada");return}
 if(!aplica(est,d))return;RTC.son(est,"consumible",est.heroe.x,est.heroe.y);
 RTC.texto(est,est.heroe.x,est.heroe.y-est.heroe.r-56,it.n,"hab");c.cd=RTR.ESTADOS.consRec;if(!RTB.noGasta(est)){c.L[i]=null;gasta(c,it)}c.ver++}   /* árbol: Reserva de boticario y Morral hondo */
function paso(est,dt,ent){const h=est.heroe,c=est.cons,E=RTR.ESTADOS,C=RTR.COMBATE;if(!c)return;
 if(c.cd>0)c.cd-=dt;if(est.bomba&&est.bomba.cd>0)est.bomba.cd-=dt;
 if(ent&&ent.hab===20)lanza(est);else if(ent&&ent.hab>=10&&ent.hab<14)usa(est,ent.hab-10);   /* 20 = G, la bomba */
 /* estados */
 tic(est,h,dt,true);
 for(const e of est.borrados)if(e.st&&!e.muerto)tic(est,e,dt,false);
 auras(est,dt);
 /* elixires */
 let ac=0,es=0,al=0,kv=1;for(const b of c.buffs){b.t-=dt;ac+=b.ac;es+=b.esq;al+=b.alc;if(b.vel)kv*=b.vel}
 if(c.buffs.some(b=>b.t<=0))c.buffs=c.buffs.filter(b=>b.t>0);
 /* Vino del vencedor: al deshacer un Borrado, un acelerón */
 if(c.vino>0){c.vino-=dt;if(est.bajas>c.bajas0){c.vino=0;c.buffs.push({t:E.vinoDura,ac:0,esq:0,alc:0,vel:E.vinoVel})}}
 /* zonas: el charco de brea de la bomba (hiere a los Borrados de dentro) */
 for(const z of c.zonas){z.t-=dt;if((z.pulso-=dt)<=0){z.pulso=.9;onda(est,z.x,z.y,z.r,z.tono)}
  if(z.tipo==="brea"&&(z.tic-=dt)<=0){z.tic=E.breaCada;for(const e of est.borrados){if(e.nace>0||e.muerto||(e.x-z.x)*(e.x-z.x)+(e.y-z.y)*(e.y-z.y)>z.r*z.r)continue;
   /* el charco quema: daño fijo, sin contar la Defensa (2026-12-11: antes, un dado por herida que le quedara) */
   RTC.hiere(est,e,E.breaDano/C.herida,0,0,1,1,Infinity)}}}
 if(c.zonas.some(z=>z.t<=0))c.zonas=c.zonas.filter(z=>z.t>0);
 /* señuelo: dura lo suyo, o hasta que un Borrado llega a 1″ de él (el cebo, hasta que cae el Borrado elegido) */
 const s=c.sen;if(s){s.t-=dt;const x=s.ent?s.ent.x:s.x,y=s.ent?s.ent.y:s.y;if((s.pulso-=dt)<=0){s.pulso=.7;onda(est,x,y,26,s.tono)}
  let fuera=s.t<=0||(s.ent&&s.ent.muerto);
  if(!fuera&&!s.ent)for(const e of est.borrados){if(e.nace>0||e.muerto)continue;if(Math.hypot(e.x-x,e.y-y)<e.r+s.r+C.pulgada){fuera=true;break}}
  if(fuera)c.sen=null}
 h.cAc=ac/6;h.cDef=es*RTR.EQUIPO.defPocion;h.cAlc=al;   /* Trago del campeón: +17 % de daño · Savia de roca y Elixir de granito: Defensa +4 y +8 */
 h.kEst=kv*(tiene(h,"aturdido")?E.aturdidoVel:1)*(tiene(h,"debilitado")?E.debilitadoVel:1)}
/* lo que dice la ficha de la bomba: la base y lo que añade cada mecha */
function txtBomba(b){const B=RTR.BOMBA;return B.base+(b.mechas.length?" Además "+b.mechas.map(k=>B.MECHAS[k].txt).join(", ")+".":" Las mechas que encuentres en los dones le añaden efectos.")}
/* para la interfaz: el cinturón, la bomba y los estados del héroe */
function modelo(est){const c=est.cons,h=est.heroe,b=est.bomba;if(!c||!h)return null;
 return{ver:c.ver+"|"+(b?b.ver:0),
  bomba:b?{n:b.mechas.length?"Bomba de "+b.mechas.map(k=>RTR.BOMBA.MECHAS[k].n).join(", ").replace(/, ([^,]*)$/," y $1"):"Bomba de pólvora",cargas:b.n,max:RTR.BOMBA.max,tecla:"G",txt:txtBomba(b),
   tono:b.mechas.length?RTR.BOMBA.MECHAS[b.mechas[b.mechas.length-1]].tono:RTR.BOMBA.tono}:null,
  L:c.L.map((it,i)=>{if(!it)return null;const d=RTR.CONSUMIBLES[it.n]||{};return{n:it.n,tecla:TECLAS[i],txt:d.txt||"Aquí todavía no tiene efecto.",tono:d.tono||"#6b4d30",nada:!d.k||d.k==="nada"}}),
  st:Object.keys(NOM).filter(n=>tiene(h,n)).map(n=>({n:NOM[n],t:h.st[n],tono:TONO[n]}))}}
return{inicia,paso,pone,tiene,quieto,velB,blancoIA,alHerir,modelo,cinto,lanza,carga,mecha,alDeshacer};
})();
