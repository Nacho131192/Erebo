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
   LA VIGILIA DEL MURO (2026-12-11, vigilia.js): antes de bajar, brecha.js llama a RTBR.prepara(vm) con los modificadores del parte del día,
     las fortificaciones, las provisiones y los adornos (VIG.mods). Quedan en est.brecha.vm; sin ellos la Brecha es exactamente la de antes.
     Durante la vigilia se apuntan los HECHOS (est.brecha.h) con los que, al acabar, vigilia.js comprueba órdenes, pruebas y trofeos (RTBR.resumen).
     Teclas Z y X (hab 30 y 31): las provisiones de «una vez» (vendas, brea, sal, cuerno, estandarte).
   API: RTBR.N · kVida · kDano · mezcla · esMayor · esHeraldo · segundos · romano · inicia(est) · paso(est,dt) · sitio(est) · modelo(est)
        · campana(est,seguir) · abandona(est) · cobro(est) · apunta(libro,e) · prepara(vm) · resumen(est). */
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
/* con el parte «El Heraldo tiene prisa» el Heraldo llega antes (en la VIII y luego cada diez) */
const vmDe=est=>(est&&est.brecha&&est.brecha.vm)||{};
const esH=(est,L)=>{const o=vmDe(est).heraldoOff;return o?L>=o&&(L-o)%K().heraldo.cada===0:esHeraldo(L)};
const esM=(est,L)=>L>0&&L%K().mayor.cada===0&&!esH(est,L);
const mezclaV=(est,L)=>{const m=vmDe(est),a=K().acechador,c=K().capataz;return{acechador:parte(m.acechDesde!=null?[m.acechDesde,a[1],a[2]]:a,L),capataz:parte(m.capDesde!=null?[m.capDesde,c[1],c[2]]:c,L)}};
let SIG=null;
/* brecha.js: los modificadores de la vigilia para la PRÓXIMA partida */
function prepara(vm){SIG=vm&&typeof vm==="object"?vm:null}
const ROM=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
const romano=n=>{n=Math.max(0,Math.floor(n));if(!n)return"—";let s="";for(const[v,t]of ROM)while(n>=v){s+=t;n-=v}return s};
const avisa=(est,txt)=>{est.aviso={txt,n:est.n}};
const vivos=est=>{let n=0;for(const b of est.borrados)if(!b.muerto)n++;return n};
/* ---------- por dónde entran ---------- */
/* una entrada al azar según el reparto: q = "muro" (una brecha abierta), "lado" (un callejón) o "sur" (el portón) */
function elige(est){const C=K(),b=est.mapa.brecha,az=est.azar,B=est.brecha||{},m=B.vm||{};
 if(!m.este&&!m.callejon&&!m.sur&&!m.porton){   /* sin modificadores: el reparto de siempre (las mismas tiradas de azar) */
  if(az()<C.muralla){const E=B.boquete?b.brechas.concat([b.boquete]):b.brechas;return{p:E[Math.floor(az()*E.length)%E.length],q:"muro"}}
  let u=az(),i=0;for(;i<2;i++){u-=C.lados[i];if(u<0)break}return{p:b.lados[i],q:i<2?"lado":"sur"}}
 /* con el parte del día o el portón atrancado: pesos de cada entrada */
 const E=[{p:b.brechas[0],q:"muro",w:0},{p:b.brechas[1],q:"muro",w:0}];if(B.boquete)E.push({p:b.boquete,q:"muro",w:0});
 const nm=E.length;for(const e of E)e.w=C.muralla/nm;
 E.push({p:b.lados[0],q:"lado",w:(1-C.muralla)*C.lados[0]},{p:b.lados[1],q:"lado",w:(1-C.muralla)*C.lados[1]},{p:b.lados[2],q:"sur",w:(1-C.muralla)*C.lados[2]});
 const fija=(sel,parte)=>{const A=E.filter(sel),O=E.filter(e=>!sel(e)),sa=A.reduce((x,e)=>x+e.w,0),so=O.reduce((x,e)=>x+e.w,0);if(!sa||!so)return;A.forEach(e=>e.w*=parte/sa);O.forEach(e=>e.w*=(1-parte)/so)};
 if(m.este)fija(e=>e.p===b.brechas[1],m.este);if(m.callejon)fija(e=>e.q==="lado",m.callejon);if(m.sur)fija(e=>e.q==="sur",m.sur);
 if(m.porton&&(B.L||0)<m.porton)E[E.length-1].w=0;
 let t=E.reduce((x,e)=>x+e.w,0),u=az()*t;for(const e of E){u-=e.w;if(u<0)return e}return E[0]}
/* un punto libre dentro de esa entrada (las brechas son anchas; los callejones, altos) */
function punto(est,e){const az=est.azar,x=e.p[0],y=e.p[1];
 for(let k=0;k<12;k++){const px=x+(az()-.5)*(e.q==="lado"?40:e.q==="sur"?220:140),py=e.q==="lado"?y+(az()-.5)*220:e.q==="sur"?y+(az()-.5)*40:y-14+az()*54;if(RTI.libre(est,px,py))return[px,py]}
 return[x,y]}
const sitio=est=>punto(est,elige(est));
/* ---------- empezar ---------- */
const prox=(est,L)=>{const c=vmDe(est).sumCada||K().suministro.cada;return L+c[0]+Math.floor(est.azar()*(c[1]-c[0]+1))};
function inicia(est){const C=K();
 est.brecha={L:0,fase:"respiro",t:C.respiro[0],dur:C.respiro[0],porSalir:0,total:0,tSale:0,cada:1,grupo:0,ent:null,elites:0,tUlt:0,furia:0,debe:[],
  marca:0,limpias:0,mayores:0,heraldos:0,vueltas:0,boquete:0,campana:0,jefe:0,sumEn:0,cura:0,vm:SIG||{},ini:0,
  /* hechos de la vigilia (vigilia.js): listas de oleadas y contadores */
  h:{hogL:[],hogAlc:0,furiaL:[],bombaL:[],vidaMin3:1,acechMax:0,acechOla:0,sinFuria:0,sinFuriaR:0,rapidas:0,rapidasR:0,sinHoguera:0,sinHogR:0,
   mayorSinCap:0,mayorSinDano:0,danoOla:0,capOla:0,fuOla:0,tEmp:0,heraldoSeg:[],sumCae:0,sumAbiertos:0,sumATiempo:0,consInicio:0,gT:-1,bomba:-1},
  mios:[],act:[],cuerno:0,cuT:0,ball:0,estd:0,racion:0,catT:-1,vigia:null,tic:0};
 SIG=null;const V=est.brecha.vm;est.brecha.act=(V.activas||[]).map((id,i)=>({id,tecla:i?"X":"Z",usada:0}));est.brecha.racion=V.racion||0;
 if(V.donesN)est.donesN=V.donesN;else delete est.donesN;
 est.brecha.sumEn=prox(est,0);est.kVida=1;est.kDano=1;
 est.vetaDon={hambre:1};for(const id of C.sinDon)est.vetaDon[id]=1}
function empieza(est){const B=est.brecha,C=K(),L=++B.L,b=est.mapa.brecha,V=B.vm,H=B.h;B.debe.push(L);
 H.tEmp=est.t;H.danoOla=0;H.capOla=0;H.acechOla=0;H.fuOla=B.furia?1:0;B.estd=0;
 if(V.altar&&!V.donesN)delete est.donesN;   /* el altar: la hoja de cuatro solo tras la mayor */
 if(V.piedra&&L===V.piedra+1&&B.piedra){est.heroe.kDan=(est.heroe.kDan||1)/1.15;B.piedra=0}
 if(V.carta&&L===1)suministro(est);
 if(V.tambor)RTC.son(est,"tambor",est.heroe.x,est.heroe.y);
 if(V.catapulta&&(esM(est,L)||(V.catapulta>=2&&L%3===0)||(V.catapulta>=3&&esH(est,L))))B.catT=8;
 if(L>=C.hambre)delete est.vetaDon.hambre;
 est.kVida=kVida(L);est.kDano=kDano(L);B.fase="oleada";B.tUlt=est.t;B.grupo=0;B.tSale=0;B.jefe=0;B.elites=0;
 let abre=false;if(L>=C.boquete&&!B.boquete){B.boquete=1;abre=true;RTC.fx(est,{tipo:"onda",x:b.boquete[0],y:b.boquete[1],r:240,tono:"#17131b",m:300,v:1,dura:1.2});RTC.son(est,"jefeFase",b.boquete[0],b.boquete[1])}
 if(esH(est,L)){B.porSalir=0;B.total=1;B.jefe=1;
  RTJ.acude(est,{x:b.boquete[0],y:b.boquete[1]+60,vida:1+C.heraldo.vida*B.vueltas+(V.heraldoVida||0),aviso:(abre?"La muralla cede. ":"")+"El Heraldo del Umbral cruza la brecha."});B.vueltas++;return}
 const may=esM(est,L),n0=Math.round(N(L)*(V.nK||1)),n=may?Math.round(n0*C.mayor.n):n0;B.total=B.porSalir=n;B.cada=(C.entra[0]+C.entra[1]*n)*(V.entraK||1)/n;
 if(may){B.elites=C.mayor.elites+Math.floor(L/C.mayor.elitesCada)+(V.elitesMas||0);if(V.mapa&&!B.mapaUsado){B.elites=0;B.mapaUsado=1}}
 avisa(est,(abre?"La muralla cede: se abre un boquete. ":"")+(may?"Oleada mayor · ":"Oleada ")+romano(L));RTC.son(est,"aviso",est.heroe.x,est.heroe.y)}
/* ---------- suministros ---------- */
function suministro(est){const C=K().suministro,m=est.mapa,b=m.brecha,h=est.heroe,az=est.azar;est.cofres=est.cofres.filter(c=>!c.sum);
 for(let k=0;k<60;k++){const x=200+az()*(m.tam[0]-400),y=b.muro+250+az()*(m.tam[1]-b.muro-450);
  if(Math.hypot(x-h.x,y-h.y)<C.lejos||Math.hypot(x-b.hoguera[0],y-b.hoguera[1])<140||!RTI.libre(est,x,y))continue;
  const V=(est.brecha&&est.brecha.vm)||{};est.cofres.push({x,y,abierto:0,prog:0,vuelve:0,sum:{oro:V.sumOro||C.oro,bombas:V.sumBombas||1}});est.obj.ver++;if(est.brecha)est.brecha.h.sumCae=est.brecha.L;return true}
 return false}
/* ---------- el patio queda limpio ---------- */
function limpia(est){const B=est.brecha,C=K(),L=B.L,h=est.heroe,V=B.vm,H=B.h;let camp=false;const seg=est.t-H.tEmp;
 for(const w of B.debe){B.limpias++;if(esM(est,w)){B.mayores++;camp=true;if(!H.capOla)H.mayorSinCap++;if(!H.danoOla)H.mayorSinDano++;if(V.altar)est.donesN=4}
  if(esH(est,w)){B.heraldos++;camp=true;H.heraldoSeg.push(Math.round(seg))}if(est.dones){est.dones.cola++;if(V.donV&&w===5)est.dones.cola++}
  /* rachas: sin furia, deprisa, sin pisar la hoguera */
  H.sinFuriaR=H.fuOla?0:H.sinFuriaR+1;H.sinFuria=Math.max(H.sinFuria,H.sinFuriaR);
  H.rapidasR=seg<40?H.rapidasR+1:0;H.rapidas=Math.max(H.rapidas,H.rapidasR);
  H.sinHogR=H.hogL.includes(w)?0:H.sinHogR+1;H.sinHoguera=Math.max(H.sinHoguera,H.sinHogR);
  if(V.repone&&B.limpias%V.repone===0&&RTS.carga(est))RTC.texto(est,h.x,h.y-h.r-30,"+1 bomba (armero)","hab")}
 H.acechMax=Math.max(H.acechMax,H.acechOla);
 B.debe=[];B.marca=L;B.furia=0;B.jefe=0;B.fase="respiro";B.t=B.dur=esM(est,L)||esH(est,L)?C.respiro[2]:(V.respiro||C.respiro[1]);B.cura=0;if(camp)B.campana=1;
 if(B.racion>0)B.racionAhora=1;
 let txt="Oleada "+romano(L)+" limpia";if(camp)txt="Suena la campana";
 if(L>=B.sumEn){if(suministro(est))txt="Suministros en el patio";B.sumEn=prox(est,L)}
 avisa(est,txt);est.obj.ver++;RTC.son(est,"cumplido",h.x,h.y)}
/* ---------- la vigilia del Muro: efectos del patio, provisiones y hechos (vigilia.js) ---------- */
const lejos=(a,b)=>Math.hypot(a.x-b[0],a.y-b[1]);
function cercano(est,x,y,max,filtro){let m=null,d=max;for(const e of est.borrados){if(e.muerto||e.nace>0||(filtro&&!filtro(e)))continue;const k=Math.hypot(e.x-x,e.y-y);if(k<d){d=k;m=e}}return m}
function frena(e,k){e.aLen=.6;e.aLenK=Math.min(e.aLenK&&e.aLen>0?e.aLenK:1,1-k)}
/* provisiones de una vez (Z, X) */
function usaProv(est,i){const B=est.brecha,a=B.act[i],h=est.heroe,C=K(),b=est.mapa.brecha;if(!a||a.usada)return;
 if(a.id==="vendas"){if(h.hp>=h.hpMax){RTC.texto(est,h.x,h.y-h.r-30,"ya tienes toda la vida","gris");return}const v=Math.min(h.hpMax-h.hp,h.hpMax*.25);h.hp+=v;RTC.texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura",1)}
 else if(a.id==="brea"){const E=B.boquete?b.brechas.concat([b.boquete]):b.brechas;let p=E[0];for(const q of E)if(lejos(h,q)<lejos(h,p))p=q;
  if(est.cons)est.cons.zonas.push({tipo:"brea",x:p[0],y:p[1]+80,r:230,t:B.fase==="oleada"?Math.max(25,segundos(B.L)+20):45,tono:"#3a1e10",pulso:0,tic:0});avisa(est,"Arde la brecha")}
 else if(a.id==="sal"){if(!B.furia){RTC.texto(est,h.x,h.y-h.r-30,"no hay furia que apagar","gris");return}
  for(const e of est.borrados)if(!e.muerto&&e.furia){e.vel/=Math.pow(1+C.furia,e.furia);e.furia=0}B.furia=0;avisa(est,"La sal apaga la furia")}
 else if(a.id==="cuerno"){B.cuerno=30;B.cuT=0;avisa(est,"Bajan dos Custodios de la muralla")}
 else if(a.id==="estandarte"){B.estd=1;avisa(est,"El estandarte de la Cerradura ondea")}
 else return;
 a.usada=1;B.h.provUsadas=(B.h.provUsadas||0)+1;RTC.son(est,"consumible",h.x,h.y)}
function vigilia(est,dt,ent){const B=est.brecha,V=B.vm,H=B.h,h=est.heroe,b=est.mapa.brecha,C=K();
 /* al empezar (el primer paso): bombas de más, el don de partida, la piedra de afilar, consumibles del cinturón */
 if(!B.ini){B.ini=1;for(let k=V.bombas||0;k>0;k--)RTS.carga(est);if(V.donInicio&&est.dones)est.dones.cola++;
  if(V.piedra){h.kDan=(h.kDan||1)*1.15;B.piedra=1}
  H.consInicio=est.cons&&est.cons.L?est.cons.L.filter(Boolean).length:0;H.bomba=est.bomba?est.bomba.n:0}
 if(ent&&(ent.hab===30||ent.hab===31))usaProv(est,ent.hab-30);
 /* hechos: la hoguera, la vida en las tres primeras, golpes recibidos, bombas, bajas por tipo, suministros */
 const g=b.hoguera,r=V.hogR||C.hoguera.r;if(B.L>0&&Math.hypot(h.x-g[0],h.y-g[1])<=r&&!H.hogL.includes(B.L))H.hogL.push(B.L);
 if(B.fase==="oleada"&&B.L<=3&&h.hpMax)H.vidaMin3=Math.min(H.vidaMin3,h.hp/h.hpMax);
 if(est.golpes)for(const x of est.golpes)if(x.t>H.gT){H.gT=x.t;if(B.fase==="oleada"){H.danoOla+=x.dn||0;if(/^Capataz/.test(x.quien||""))H.capOla+=x.dn||0}}
 if(est.bomba){if(est.bomba.n<H.bomba)H.bombaL.push(B.L);H.bomba=est.bomba.n}
 if(B.mios.length){const q=[];for(const e of B.mios){if(e.muerto){if(!e.sinContar&&e.tipo==="acechador")H.acechOla++}else q.push(e)}B.mios=q}
 for(const c of est.cofres)if(c.sum&&c.abierto&&!c.contado){c.contado=1;H.sumAbiertos++;if(B.marca<=H.sumCae)H.sumATiempo++}
 if(B.fase==="oleada"&&!H.hogAlc){for(const e of est.borrados)if(!e.muerto&&!e.jefe&&Math.hypot(e.x-g[0],e.y-g[1])<120){H.hogAlc=B.L;break}}
 if(B.vigia&&(B.vigia.t-=dt)<=0)B.vigia=null;
 /* cada medio segundo: barricadas, abrojos, braseros, estandarte; y el resto de efectos con su reloj */
 B.tic-=dt;const tic=B.tic<=0;if(tic)B.tic=.5;
 if(tic){const P=est.deco||[],bar=V.barricada?P.filter(o=>o.pieza==="barricada"):null;
  for(const e of est.borrados){if(e.muerto||e.nace>0||e.jefe)continue;
   if(bar)for(const o of bar)if(Math.hypot(e.x-o.x,e.y-o.y)<o.r+70){frena(e,V.barricada);if(V.barricadaHiere&&est.azar()<.12)RTC.hiere(est,e,1,0,0);break}
   if(V.abrojos)for(let i=0;i<2;i++)if(Math.hypot(e.x-b.lados[i][0],e.y-b.lados[i][1])<300)frena(e,V.abrojos);
   if(V.braseros&&e.y<b.muro+220)for(const x of b.torres)if(Math.abs(e.x-x)<150&&est.azar()<.1){RTC.hiere(est,e,1,0,0);RTC.fx(est,{tipo:"onda",x:e.x,y:e.y,r:40,tono:"#c0501a",v:1,dura:.5});break}
   if(B.estd&&!e.estd&&Math.hypot(e.x-h.x,e.y-h.y)<480){e.estd=1;if(e.ataque!=null)e.ataque*=.8}}
  /* la mancha avivada frena al héroe */
  if(V.manchaFrena){const R=RTR.BRECHA.mancha,rr=R.r0+R.crece*Math.min(R.tope,B.L||1)*(V.manchaK||1),E=B.boquete?b.brechas.concat([b.boquete]):b.brechas;B.enMancha=E.some(p=>Math.hypot(h.x-p[0],h.y-p[1]+60)<rr)}
  if(V.hogOla&&B.fase==="oleada"&&Math.hypot(h.x-g[0],h.y-g[1])<=r&&h.hp<h.hpMax)h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.004)}
 if(B.enMancha&&V.manchaFrena)h.kEst=(h.kEst==null?1:h.kEst)*V.manchaFrena;
 if(!est.arb)for(const e of est.borrados)if(e.aLen>0)e.aLen-=dt;   /* sin árbol nadie descuenta la lentitud: la descuenta la Brecha */
 /* ballesteros en las torres */
 if(V.ballesta&&B.fase==="oleada"&&(B.ball-=dt)<=0){B.ball=V.ballesta;const T=V.torres>=4?b.torres:b.torres.slice(1,3);
  for(const x of T){const e=cercano(est,x,b.muro+40,950,o=>o.y<b.muro+800);if(!e)continue;RTC.fx(est,{tipo:"rayo",x0:x,y0:b.muro-120,x:e.x,y:e.y,tono:"#3a2a1a",sem:est.n,v:1,dura:.35});RTC.impactoSuelto(est,e,1);break}}
 /* la catapulta: a los 8 s de empezar la oleada, al grupo más apretado */
 if(B.catT>=0&&B.fase==="oleada"&&(B.catT-=dt)<0){let m=null,n=0;for(const e of est.borrados){if(e.muerto||e.nace>0)continue;let k=0;for(const o of est.borrados)if(!o.muerto&&Math.hypot(o.x-e.x,o.y-e.y)<200)k++;if(k>n){n=k;m=e}}
  if(m){const x=m.x,y=m.y;for(const e of est.borrados)if(!e.muerto&&e.nace<=0&&Math.hypot(e.x-x,e.y-y)<200)RTC.impactoSuelto(est,e,2);RTC.fx(est,{tipo:"onda",x,y,r:200,tono:"#5a3a1a",v:1,dura:1});RTC.son(est,"jefeFase",x,y);avisa(est,"¡Catapulta!")}}
 /* el cuerno: dos Custodios golpean al Borrado más cercano al héroe */
 if(B.cuerno>0){B.cuerno-=dt;if((B.cuT-=dt)<=0){B.cuT=.6;const e=cercano(est,h.x,h.y,520);if(e){RTC.fx(est,{tipo:"tajo",x:e.x,y:e.y,r:46,ang:est.azar()*6.28,v:1,dura:.3});RTC.hiere(est,e,1,0,0)}}}}
/* el resumen que vigilia.js comprueba al acabar */
function resumen(est){const B=est.brecha;if(!B)return null;const H=B.h,f=est.fin||{},V=B.vm||{};
 return{marca:B.marca,oleada:B.L,limpias:B.limpias,mayores:B.mayores,heraldos:B.heraldos,bajas:f.bajas!=null?f.bajas:est.bajas,t:f.t!=null?f.t:est.t,motivo:f.motivo||"",
  hogL:H.hogL.slice(),hogAlc:H.hogAlc,furiaL:H.furiaL.slice(),bombaL:H.bombaL.slice(),vidaMin3:H.vidaMin3,acechMax:Math.max(H.acechMax,H.acechOla),
  sinFuria:H.sinFuria,rapidas:H.rapidas,sinHoguera:H.sinHoguera,mayorSinCap:H.mayorSinCap,mayorSinDano:H.mayorSinDano,heraldoSeg:H.heraldoSeg.slice(),
  sumAbiertos:H.sumAbiertos,sumATiempo:H.sumATiempo,consInicio:H.consInicio,prov:Object.keys(V.prov||{}).length,provUsadas:H.provUsadas||0,vm:V}}
function paso(est,dt,ent){const B=est.brecha,C=K();if(!B||est.fin)return;const h=est.heroe,V=B.vm;
 vigilia(est,dt,ent);
 if(B.fase==="respiro"){
  /* la hoguera de la vigilia: junto a ella, hasta un 8 % de la vida máxima repartido a lo largo del respiro (más con la hoguera mayor; el doble con la ración) */
  const cura=(V.hogCura!=null?V.hogCura:C.hoguera.cura)*(B.racionAhora?2:1);
  if(B.L>0&&h.hp<h.hpMax&&cura>0){const g=est.mapa.brecha.hoguera,tope=cura*h.hpMax;
   if(B.cura<tope&&Math.hypot(h.x-g[0],h.y-g[1])<=(V.hogR||C.hoguera.r)){const v=Math.min(tope*dt/B.dur,tope-B.cura,h.hpMax-h.hp);h.hp+=v;B.cura+=v}}
  if(B.campana)return;   /* hasta que se conteste a la campana no entra nadie */
  B.t-=dt;if(B.t<=0){if(B.racionAhora){B.racionAhora=0;B.racion--}empieza(est)}return}
 /* el Heraldo: la oleada acaba cuando desaparece; los que llamó se deshacen con él, sin contar */
 if(B.jefe){if(est.jefe&&est.jefe.estado==="ido"){for(const b of est.borrados)if(!b.muerto){b.muerto=1;b.sinContar=1;RTC.fx(est,{tipo:"muerte",x:b.x,y:b.y,esc:b.esc,sem:b.sem,ang:0,v:1,dura:1.5})}limpia(est)}return}
 if(B.porSalir>0){B.tSale-=dt;
  while(B.tSale<=0&&B.porSalir>0){if(B.grupo<=0){B.ent=elige(est);B.grupo=C.grupo}
   if(V.vigia&&B.grupo===C.grupo)B.vigia={x:B.ent.p[0],y:B.ent.p[1],q:B.ent.q,elite:B.elites>0&&V.vigia>=2,t:4};
   const mz=mezclaV(est,B.L),u=est.azar(),el=B.elites>0,tipo=el||u<mz.capataz?"capataz":u<mz.capataz+mz.acechador?"acechador":"errante";
   const s=punto(est,B.ent),b=RTI.crea(est,tipo,s[0],s[1]);
   if(!b){B.tSale=.5;break}   /* tope de vivos: los que faltan esperan */
   B.grupo--;B.tSale+=B.cada;B.porSalir--;B.tUlt=est.t;B.mios.push(b);
   if(B.furia){b.vel*=Math.pow(1+C.furia,B.furia);b.furia=B.furia}
   if(el){b.hp*=C.mayor.vida;b.hpMax*=C.mayor.vida;b.esc*=1.25;b.r*=1.15;b.nombre="Capataz mayor";b.elite=1;B.elites--}}}
 if(B.porSalir>0)return;
 if(!vivos(est)){limpia(est);return}
 /* retraso: entra la siguiente sin respiro y todos se enfurecen */
 if(est.t-B.tUlt>(V.retraso||C.retraso)){if(!(V.sinFuriaHasta&&B.L<V.sinFuriaHasta)){B.furia++;B.h.fuOla=1;B.h.furiaL.push(B.L);for(const b of est.borrados)if(!b.muerto&&!b.jefe){b.vel*=1+C.furia;b.furia=B.furia}}
  const fu=B.furia;empieza(est);if(!B.jefe)avisa(est,(fu?"Los Borrados se enfurecen. ":"")+(esM(est,B.L)?"Oleada mayor · ":"Oleada ")+romano(B.L))}}
/* ---------- para la interfaz ---------- */
function modelo(est){const B=est.brecha;if(!B)return null;const L=B.L,ol=B.fase==="oleada";
 return{L,num:romano(L),fase:B.fase,quedan:ol?(B.jefe?1:B.porSalir+vivos(est)):0,total:B.total,cuenta:ol?0:Math.max(0,Math.ceil(B.t)),furia:B.furia,bajas:est.bajas,t:est.t,
  marca:B.marca,mayor:ol&&esM(est,L),heraldo:ol&&!!B.jefe,campana:B.campana,
  act:B.act.map(a=>({id:a.id,tecla:a.tecla,usada:a.usada})),vigia:B.vigia?(B.vigia.elite?"élites por ":"próximo grupo por ")+(B.vigia.q==="lado"?(B.vigia.x<est.mapa.tam[0]/2?"el callejón del oeste":"el callejón del este"):B.vigia.q==="sur"?"el portón del sur":"la muralla"):"",cuerno:B.cuerno>0?Math.ceil(B.cuerno):0}}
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
return{prepara,resumen,PATIO,N,kVida,kDano,mezcla,esMayor,esHeraldo,segundos,romano,inicia,paso,sitio,modelo,campana,abandona,cobro,apunta};
})();
