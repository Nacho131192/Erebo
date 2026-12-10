/* MOTOR EN TIEMPO REAL · EXPEDICIÓN POR ZONAS Y MAPA DE RUTA (fase 4 de la hoja de ruta, 2026-12-08). Todo DE LA CASA y PROVISIONAL.
   Solo LÓGICA (no conoce el canvas ni el DOM): la usan expedicion.js (la vista), ruta.js (las pantallas) y las pruebas de Node (tools/prueba-ruta.mjs).
   Decisiones de Nacho (5 y 8-12-2026):
     · Forma A, «la carta del explorador»: grafo entero a la vista, de izquierda (el Muro) a derecha (tres finales). Sin niebla.
     · Entrada obligatoria + RTR.RUTA.pasos columnas + final. Por cualquier camino: 3 o 4 zonas que se JUEGAN contando la entrada
       (combate, élite, cofre) y el resto PARADAS (refugio, buhonero, encuentro).
     · Avanzar o volver: al acabar una zona el jugador puede irse con el 100 % de lo reunido. Caer con la principal de esa zona cumplida = 50 %;
       sin cumplirla = 0 %. Los dones se pierden siempre.
     · REPETIR: se puede volver a jugar una zona YA JUGADA del propio camino (lo que quedó atrás sin jugar queda cerrado). La zona sale con otra
       semilla y solo da EXPERIENCIA: ni oro, ni materiales, ni cofres, ni dones. Caer en una repetición = 50 %, cumplida o no la principal.
     · AMENAZA: cada zona jugada, nueva o repetida, sube un grado para el resto de la expedición (más Vida y más Borrados por oleada).
       PENDIENTE (Nacho, 8-12-2026): cuando se amplíe el catálogo de enemigos, la amenaza irá metiendo Borrados nuevos; hoy solo sube cifras.
     · Las paradas se usan una vez. La expedición NO se guarda a medias: volver al hub la pierde.
     · Solo existe un jefe, el Heraldo: los otros dos finales son retos con lo que hay (gran oleada y Capataces mayores) hasta que haya más jefes.
   API: RTRU.genera(semilla) → ruta · RTRU.nueva(semilla) → X (estado de la expedición) · RTRU.opciones(X) · RTRU.zona(X,nodo,rep) → mapa
        RTRU.antes(est,X,nodo,rep) / RTRU.despues(est,X) (alrededor de RTM.inicia) · RTRU.sale(est,X,nodo,rep,resumen,mat) · RTRU.guarda(est,X)
        RTRU.cobro(X,{motivo,rep,principal}) · RTRU.parada(X,nodo,opcion,oroHeroe) · RTRU.ficha(X,nodo) · RTRU.TIPOS · RTRU.ENCUENTROS */
const RTRU=(()=>{
const azarDe=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const mezcla=(s,k)=>(Math.imul((s^(k*0x9E3779B1))>>>0,2654435761)^(s>>>13))>>>0;
/* juega: se juega en el motor · sello: imagen de src/img/ruta/s-<sello>.jpg */
const TIPOS={
 puerta:{n:"Entrada",juega:1,sello:"puerta"},combate:{n:"Combate",juega:1,sello:"combate"},elite:{n:"Élite",juega:1,sello:"elite"},tesoro:{n:"Cofre",juega:1,sello:"tesoro"},
 descanso:{n:"Refugio",sello:"descanso"},tienda:{n:"Buhonero",sello:"tienda"},evento:{n:"Encuentro",sello:"evento"},final:{n:"Final",juega:1,sello:"jefe"}};
/* lugares: nombre y lámina (src/img/ruta/<img>.jpg). Los de combate rotan con la semilla */
const LUGARES={
 puerta:[["Al pie del Muro","cruce"]],
 combate:[["La aldea vacía","z-aldea"],["El árbol ahogado","z-bosque"],["La empalizada rota","z-campamento"],["El desfiladero","z-desfiladero"],["Las calles sin nombre","z-aldea"],["El bosque viejo","z-bosque"]],
 elite:[["El campamento de los Capataces","z-campamento"],["La cantera tomada","z-desfiladero"]],
 tesoro:[["La cámara de la cantera","z-desfiladero"],["La bodega del templo","z-templo"]],
 descanso:[["El refugio del farol","descanso"]],tienda:[["El buhonero","tienda"]],evento:[["Un encuentro en el camino","evento"]]};
const FINALES=[
 {id:"heraldo",n:"El templo de la escalinata",img:"z-templo",obj:"Haz que el Heraldo del Umbral se desvanezca",ene:"El Heraldo del Umbral"},
 {id:"oleada",n:"El pozo de la aldea",img:"z-aldea",obj:"Resiste la gran oleada",ene:"Todos los que quedan"},
 {id:"mayor",n:"La cantera de los Capataces",img:"z-desfiladero",obj:"Deshaz a los tres Capataces mayores",ene:"Capataces mayores con escolta"}];
/* ENCUENTROS: cada opción, algo a cambio de algo. Efectos: vida (fracción de la Vida máxima, ±), oro (±), don (dones a elegir al empezar la zona
   siguiente), amenaza (±grados), xp, pierdeDon (pierde uno al azar), poder (1 = lo rellena), escudo (fracción de la Vida, zona siguiente).
   «pide»: lo que hay que tener para poder elegirla. */
const ENCUENTROS=[
 {id:"carta",n:"El viajero de la carta",txt:"«No recuerdo a quién iba dirigida. Quizá a ti.»",
  op:[{t:"Abrir la carta",d:"Un don; la amenaza sube un grado",e:{don:1,amenaza:1}},{t:"Devolvérsela sin leer",d:"Recuperas un 20 % de la Vida",e:{vida:.2}},{t:"Comprarle el silencio",d:"Pagas 30 de oro; la amenaza baja un grado",e:{oro:-30,amenaza:-1},pide:{oro:30}}]},
 {id:"pozo",n:"El pozo que respira",txt:"Del brocal sale una niebla fría. Abajo, algo brilla.",
  op:[{t:"Bajar a por ello",d:"40 de oro; pierdes un 20 % de la Vida",e:{oro:40,vida:-.2}},{t:"Beber del cubo",d:"Recuperas un 30 % de la Vida; pierdes un don al azar",e:{vida:.3,pierdeDon:1},pide:{dones:1}},{t:"Seguir de largo",d:"No pasa nada",e:{}}]},
 {id:"nombre",n:"La lápida a medio borrar",txt:"Queda la mitad de un nombre. Con un cuchillo se podría repasar.",
  op:[{t:"Repasar el nombre",d:"30 de experiencia; la amenaza sube un grado",e:{xp:30,amenaza:1}},{t:"Dejar una moneda",d:"Pagas 15 de oro; escudo del 25 % en la zona siguiente",e:{oro:-15,escudo:.25},pide:{oro:15}},{t:"Seguir de largo",d:"No pasa nada",e:{}}]},
 {id:"tahur",n:"El tahúr sin sombra",txt:"Baraja sin mirar las cartas. «Doble o nada, forastero.»",
  op:[{t:"Apostar un don",d:"Pierdes un don al azar y eliges entre dos ofertas nuevas",e:{pierdeDon:1,don:2},pide:{dones:1}},{t:"Apostar sangre",d:"Pierdes un 25 % de la Vida; un don",e:{vida:-.25,don:1}},{t:"No jugar",d:"No pasa nada",e:{}}]},
 {id:"centinela",n:"El centinela dormido",txt:"Un guardia del Muro, sentado contra un mojón. Respira. No despierta.",
  op:[{t:"Velar a su lado",d:"Rellenas el Poder; la amenaza sube un grado",e:{poder:1,amenaza:1}},{t:"Coger su petaca",d:"Recuperas un 25 % de la Vida",e:{vida:.25}},{t:"Registrarle la bolsa",d:"25 de oro",e:{oro:25}}]},
 {id:"cuervos",n:"El árbol de los cuervos",txt:"Cien cuervos en un árbol seco. Todos miran hacia donde vas.",
  op:[{t:"Seguirlos",d:"La amenaza baja un grado; pierdes un 10 % de la Vida",e:{amenaza:-1,vida:-.1}},{t:"Espantarlos",d:"20 de experiencia",e:{xp:20}},{t:"Darles de comer",d:"Pagas 10 de oro; un don",e:{oro:-10,don:1},pide:{oro:10}}]}];

/* ---------- el mapa ---------- */
const X0=26.5,X1=70.3,Y0=24,Y1=78;   /* la hoja del pergamino, en % de la pantalla (lámina mesa.jpg) */
function aristas(az,a,b){const E=[],cruza=(i,j)=>E.some(e=>(e[0]<i&&e[1]>j)||(e[0]>i&&e[1]<j)),mete=(i,j)=>{if(!E.some(e=>e[0]===i&&e[1]===j))E.push([i,j])};
 for(let i=0;i<a;i++)mete(i,a===1?0:Math.round(i*(b-1)/(a-1)));
 if(a===1)for(let j=1;j<b;j++)mete(0,j);
 for(let i=0;i<a&&a>1;i++){const j0=Math.round(i*(b-1)/(a-1));for(const j of[j0-1,j0+1])if(j>=0&&j<b&&az()<.55&&!cruza(i,j))mete(i,j)}
 for(let j=0;j<b;j++)if(!E.some(e=>e[1]===j)){const i0=b===1?0:Math.round(j*(a-1)/(b-1));let k=[i0,i0-1,i0+1].find(i=>i>=0&&i<a&&!cruza(i,j));mete(k==null?i0:k,j)}
 return E}
function intento(sem){const az=azarDe(sem),K=RTR.RUTA,P=K.pasos,tam=[1];for(let c=1;c<=P;c++)tam.push(az()<.5?3:4);tam.push(3);
 for(let c=2;c<=P;c++)if(tam[c]===tam[c-1]&&az()<.6)tam[c]=tam[c]===3?4:3;
 const N=[],E=[],id=(c,i)=>"c"+c+"n"+i,C=tam.length,fin=FINALES.map((f,i)=>[az(),f]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const saco=()=>{const r=az();return r<.4?"combate":r<.53?"elite":r<.64?"tesoro":r<.77?"evento":r<.89?"tienda":"descanso"};
 for(let c=0;c<C;c++)for(let i=0;i<tam[c];i++){
  let tipo=c===0?"puerta":c===C-1?"final":saco();if(c===1&&tipo==="elite")tipo="combate";   /* el primer paso, sin élite */
  const L=LUGARES[tipo],l=tipo==="final"?[fin[i].n,fin[i].img]:L[Math.floor(az()*L.length)];
  const y=tam[c]===1?50:Y0+(Y1-Y0)*i/(tam[c]-1)+(az()-.5)*5,x=X0+(X1-X0)*c/(C-1)+(c&&c<C-1?(az()-.5)*2.4:0);
  N.push({id:id(c,i),col:c,fila:i,tipo,x:+x.toFixed(2),y:+y.toFixed(2),sem:mezcla(sem,c*16+i+1),nombre:l[0],img:l[1],final:tipo==="final"?fin[i].id:"",enc:tipo==="evento"?ENCUENTROS[Math.floor(az()*ENCUENTROS.length)].id:""})}
 for(let c=0;c<C-1;c++)for(const[i,j]of aristas(az,tam[c],tam[c+1]))E.push([id(c,i),id(c+1,j)]);
 return{semilla:sem>>>0,nodos:N,aristas:E,cols:C}}
const nodo=(R,id)=>R.nodos.find(n=>n.id===id),sig=(R,id)=>R.aristas.filter(e=>e[0]===id).map(e=>e[1]);
/* todos los caminos de la entrada a un final */
function caminos(R){const out=[],va=(id,c)=>{const s=sig(R,id);if(!s.length){out.push(c);return}for(const t of s)va(t,c.concat(t))};va("c0n0",["c0n0"]);return out}
/* ¿vale? por cualquier camino: 3 o 4 zonas que se juegan (entrada incluida, final aparte), sin dos paradas iguales seguidas; todo nodo alcanzable */
function comprueba(R){const fallos=[],C=caminos(R),vistos=new Set;
 for(const c of C){c.forEach(id=>vistos.add(id));const T=c.map(id=>nodo(R,id).tipo),j=T.slice(0,-1).filter(t=>TIPOS[t].juega).length;
  if(j<3||j>4)fallos.push("camino con "+j+" zonas de combate");
  for(let i=1;i<T.length;i++)if(!TIPOS[T[i]].juega&&T[i]===T[i-1])fallos.push("dos paradas iguales seguidas")}
 if(vistos.size!==R.nodos.length)fallos.push("nodos sin camino");
 for(let c=1;c<R.cols-1;c++){const t=new Set(R.nodos.filter(n=>n.col===c).map(n=>n.tipo));if(t.size<2)fallos.push("columna de un solo tipo")}
 return{ok:!fallos.length,fallos:[...new Set(fallos)]}}
function genera(semilla){const s=semilla>>>0;let r=null;
 for(let k=0;k<400;k++){r=intento(k?mezcla(s,k):s);r.semilla=s;if(comprueba(r).ok){r.intentos=k+1;return r}}
 /* no debería pasar: se arregla a mano el último (columnas alternas de combate y parada) */
 for(const n of r.nodos)if(n.col>0&&n.col<r.cols-1){const juega=n.col%2===1,L=juega?["combate","elite","tesoro"]:["evento","tienda","descanso"];n.tipo=L[n.fila%3];if(n.col===1&&n.tipo==="elite")n.tipo="combate";const l=LUGARES[n.tipo][0];n.nombre=l[0];n.img=l[1];n.enc=n.tipo==="evento"?ENCUENTROS[n.fila%ENCUENTROS.length].id:""}
 r.intentos=401;return r}

/* ---------- el estado de la expedición ---------- */
function nueva(semilla){return{ruta:genera(semilla),pos:"",camino:[],veces:{},amenaza:0,hp:null,hpMax:null,pw:null,dones:[],cola:0,escudo:0,
  total:{xp:0,oro:0,m:{ling:0,ascua:0,esq:0},cofres:0},enc:[],zonas:[],t:0,bajas:0,jefe:false}}
/* a dónde se puede ir: avanzar (los que salen del nodo actual) y repetir (zonas jugadas del propio camino) */
function opciones(X){if(!X.pos)return{avanzar:["c0n0"],repetir:[]};
 return{avanzar:sig(X.ruta,X.pos),repetir:X.camino.filter(id=>{const t=nodo(X.ruta,id).tipo;return TIPOS[t].juega&&t!=="final"})}}
/* lo que aún se puede alcanzar avanzando (para apagar en la carta lo que quedó cerrado) */
function alcanzables(X){const S=new Set,va=id=>{for(const t of sig(X.ruta,id))if(!S.has(t)){S.add(t);va(t)}};if(X.pos)va(X.pos);else{S.add("c0n0");va("c0n0")}return S}
const dif=X=>Math.max(1,Math.min(5,1+Math.floor(X.amenaza/RTR.RUTA.difCada)));

/* la zona de un nodo: la genera RTG y aquí se le cambia la misión según el tipo */
function zona(X,n,rep){const K=RTR.RUTA,v=(X.veces[n.id]||0),s=rep?mezcla(n.sem,100+v):n.sem,m=RTG.genera(s,K.zona),az=azarDe(mezcla(s,7));
 const O=m.objetivos,est=O.find(o=>o.id==="estandarte"),tem=O.find(o=>o.id==="templo"),caza=O.find(o=>o.id==="caza"),j=m.jefe,quita=o=>{const i=O.indexOf(o);if(i>=0)O.splice(i,1)};
 m.id="ruta-"+n.id+"-"+s;m.nombre=n.nombre;m.lema="";if(caza){caza.n=K.bajas;caza.texto="Deshaz "+K.bajas+" Borrados"}
 let t=n.tipo;
 if(t==="combate"){const var_=Math.floor(az()*3);
  if(var_===1){quita(est);delete tem.tras;tem.seg=30;tem.texto="Resiste en el templo"}
  else if(var_===2){quita(tem);O.push({id:"limpia",mision:"principal",tipo:"bajas",tras:"estandarte",n:40,texto:"Deshaz 40 Borrados"})}}
 else if(t==="elite"){quita(est);quita(tem);O.unshift({id:"elite",mision:"principal",tipo:"marcados",x:j.x,y:j.y,r:90,n:K.elite.n,enemigo:"capataz",elite:K.elite.vida,texto:"Deshaz a los dos Capataces mayores"})}
 else if(t==="tesoro"){quita(est);delete tem.tras;Object.assign(tem,{r:130,seg:K.cofre.seg,texto:"Fuerza el cofre grande y aguanta"})}
 else if(t==="final"){
  if(n.final==="heraldo"){quita(tem);O.push({id:"jefe",mision:"principal",tipo:"jefe",tras:"estandarte",texto:"Haz que el Heraldo del Umbral se desvanezca"});j.ya=1;j.texto="Llama al Heraldo del Umbral"}
  else if(n.final==="oleada"){Object.assign(tem,{seg:K.oleada.seg,texto:"Resiste la gran oleada"});tem.oleada=Object.assign({},tem.oleada,{n:K.oleada.n,cada:K.oleada.cada})}
  else{quita(tem);O.push({id:"mayor",mision:"principal",tipo:"marcados",tras:"estandarte",x:j.x,y:j.y,r:90,n:K.mayor.n,enemigo:"capataz",elite:K.mayor.vida,texto:"Deshaz a los tres Capataces mayores"})}}
 if(!(t==="final"&&n.final==="heraldo"))m.jefe=null;   /* el Heraldo solo sale en su final */
 if(rep)m.cofres=[];   /* repetida: sin cofres */
 return m}
/* antes de RTM.inicia: lo que necesita el mundo al nacer (los guardias y los señalados aparecen ahí) */
function antes(est,X,n,rep){const A=RTR.RUTA.amenaza;est.kVida=1+A.vida*X.amenaza;est.kOleada=1+A.oleada*X.amenaza;est.sinDones=rep?1:0;est.ruta={nodo:n.id,rep:!!rep,amenaza:X.amenaza};
 est.enc0=(est.enc0||[]).filter(e=>!X.enc.includes(e.id))}
/* después de RTM.inicia: el héroe llega como salió de la zona anterior (dones, Vida, Poder) y con lo que le dieron las paradas */
function despues(est,X){const h=est.heroe,D=est.dones;
 if(X.hp!=null){const ya=D.tiene.slice();for(const id of X.dones){const i=ya.indexOf(id);if(i>=0){ya.splice(i,1);continue}RTO.elige(est,id,1)}   /* el don guardado del árbol ya lo ha puesto RTO.inicia */
  h.hp=Math.max(1,Math.min(h.hpMax,X.hp));if(X.pw!=null&&h.pwMax!=null)h.pw=Math.min(h.pwMax,X.pw);if(X.bombas!=null&&est.bomba){est.bomba.n=X.bombas;est.bomba.ver++}est.aviso=null}   /* las cargas de bomba siguen de una zona a otra */
 if(X.escudo>0&&est.arb){const v=Math.round(h.hpMax*X.escudo);est.arb.escudo=(est.arb.escudo||0)+v;h.aEsc=est.arb.escudo;X.escudo=0}
 if(!est.sinDones&&X.cola>0){D.cola+=X.cola;X.cola=0}}
/* el héroe tal como queda (se llama al salir de una zona, y al caer para la hoja final) */
function guarda(est,X){const h=est.heroe;X.hp=h.hp;X.hpMax=h.hpMax;X.pw=h.pw!=null?h.pw:null;X.dones=est.dones.tiene.slice();if(est.bomba)X.bombas=est.bomba.n}
/* al salir por la salida de una zona: se suma lo ganado y sube la amenaza. r = RTO.resumen(est); mat = materiales de la Herrería (los pone la vista).
   parcial: cayó con la principal cumplida (cuenta lo hecho, sin lo de la salida) */
function sale(est,X,n,rep,r,mat,parcial){const K=RTR.RECOMPENSA,U=RTR.RUTA,D=dif(X),B=est.botin,g={xp:0,oro:0,m:{ling:0,ascua:0,esq:0},cofres:0,D};
 g.xp=Math.min(K.xpTope*D,(r.principalHecha?K.xpPrincipal*D:0)+Math.round(K.xpSecundaria*D*(r.parte||0))+(r.jefe?K.xpJefe*D+1:0));
 if(!rep){g.oro=(parcial?0:K.oro*D)+(r.jefe?K.oroJefe:0)+B.oro;for(const k in g.m)g.m[k]=B.m[k]+((!parcial&&mat&&mat[k])||0);g.cofres=B.cofres;
  if(r.principalHecha&&n.tipo==="elite")g.oro+=Math.round(U.elite.oro*(1+OF(X).elite));   /* árbol · Recompensa de élite */
  if(r.principalHecha&&n.tipo==="tesoro"){g.oro+=Math.round(U.cofre.oro*(1+OF(X).elite));for(const k in U.cofre.m)g.m[k]+=U.cofre.m[k];g.cofres++}
  if(!parcial&&n.tipo==="elite")X.cola+=U.elite.dones}
 if(rep)g.xp=Math.round(g.xp*(1+OF(X).tierra));   /* árbol · Tierra conocida (elfa) */
 const T=X.total;T.xp+=g.xp;T.oro+=g.oro;T.cofres+=g.cofres;for(const k in g.m)T.m[k]+=g.m[k];
 for(const e of r.encargos)if(e.hecho&&!X.enc.includes(e.id))X.enc.push(e.id);
 X.t+=est.t;X.bajas+=est.bajas;if(r.jefe)X.jefe=true;guarda(est,X);
 X.zonas.push({id:n.id,tipo:n.tipo,nombre:n.nombre,rep:!!rep,t:est.t,bajas:est.bajas,cae:!!parcial});
 if(!parcial){X.veces[n.id]=(X.veces[n.id]||0)+1;X.amenaza++;if(!rep){X.pos=n.id;X.camino.push(n.id)}}
 return g}
/* caída sin nada que sumar: solo deja constancia para la hoja final */
function cae(est,X,n,rep){X.t+=est.t;X.bajas+=est.bajas;guarda(est,X);X.zonas.push({id:n.id,tipo:n.tipo,nombre:n.nombre,rep:!!rep,t:est.t,bajas:est.bajas,cae:true})}
/* qué parte se cobra */
function cobro(X,o){const C=RTR.RUTA.cobro;if(o.motivo!=="cae")return C.vuelve;return o.rep||o.principal?C.caePrincipal:C.cae}

/* ---------- paradas ---------- */
/* lo que el árbol del héroe cambia en la carta (X.of, lo pone expedicion.js al cruzar la Puerta; rt-arbol.js, RTB.ruta):
   buh = descuento del buhonero · ref = cura de más en los refugios · elite = oro de más en élite y cofre · tierra = experiencia de más al repetir */
const OF=X=>X.of||{buh:0,ref:0,elite:0,tierra:0},   /* refPw: el refugio rellena el Poder · limosna: el primer ungüento del buhonero, gratis (enana) */
 limo=X=>OF(X).limosna&&!X.limUsada,pz=(X,v)=>Math.max(1,Math.round(v*(1-OF(X).buh)));
const oroDe=(X,h)=>X.total.oro+(h||0);
/* gasta primero el oro reunido en la expedición y después el del héroe; devuelve lo que sale del héroe */
function paga(X,n,h){const a=Math.min(X.total.oro,n);X.total.oro-=a;return n-a}
function cura(X,f){if(X.hp==null)return;X.hp=Math.max(1,Math.min(X.hpMax,X.hp+Math.round(X.hpMax*f)))}
const repetibles=X=>[...new Set(X.dones)].filter(id=>X.dones.filter(x=>x===id).length<(((RTR.DONES.L.find(d=>d.id===id)||{}).max)||RTR.DONES.maxVeces||1));   /* las mechas, una vez */
/* lo que ofrece una parada: [{id,t,d,ok}] */
function oferta(X,n,oroHeroe){const U=RTR.RUTA,oro=oroDe(X,oroHeroe),nd=id=>(RTR.DONES.L.find(x=>x.id===id)||{}).n||id;
 if(n.tipo==="descanso"){const R=repetibles(X);return{n:n.nombre,txt:"Aquí la niebla no entra. Solo da tiempo a una cosa.",op:[
   {id:"cura",t:"Descansar",d:"Recuperas un "+Math.round((U.refugio.cura+OF(X).ref)*100)+" % de la Vida",ok:true},
   {id:"afila",t:"Afilar",d:R.length?"Repites un don que ya tienes: "+nd(R[0]):"No tienes ningún don que se pueda repetir",ok:!!R.length},
   {id:"vela",t:"Velar",d:"La zona siguiente empieza con un escudo del "+Math.round(U.refugio.escudo*100)+" % de la Vida",ok:true}]}}
 if(n.tipo==="tienda"){const B=U.buhonero,c0=limo(X)?0:pz(X,B.cura[0]),cd=pz(X,B.don),cp=pz(X,B.poder);return{n:n.nombre,txt:"Vende de todo y no pregunta de dónde vienes. Llevas "+oro+" de oro.",varias:true,op:[
   {id:"cura",t:"Ungüento · "+c0+" de oro",d:"Recuperas un "+Math.round(B.cura[1]*100)+" % de la Vida",ok:oro>=c0&&X.hp<X.hpMax},
   {id:"don",t:"Un don a elegir · "+cd+" de oro",d:"Lo eliges al empezar la zona siguiente",ok:oro>=cd},
   {id:"poder",t:"Agua del Muro · "+cp+" de oro",d:"Rellenas el Poder",ok:oro>=cp&&X.pw!=null},
   {id:"sal",t:"Seguir camino",d:"",ok:true}]}}
 const E=ENCUENTROS.find(e=>e.id===n.enc)||ENCUENTROS[0];
 return{n:E.n,txt:E.txt,op:E.op.map((o,i)=>({id:"o"+i,t:o.t,d:o.d,ok:!o.pide||((o.pide.oro||0)<=oro&&(o.pide.dones||0)<=X.dones.length)}))}}
/* aplica la opción elegida. Devuelve {ok, texto, deHeroe (oro que sale del héroe), fin (la parada se acaba)} */
function parada(X,n,id,oroHeroe,azar){const U=RTR.RUTA,az=azar||Math.random,r={ok:true,texto:"",deHeroe:0,fin:true},O=oferta(X,n,oroHeroe),o=O.op.find(x=>x.id===id);
 if(!o||!o.ok)return{ok:false,texto:"",deHeroe:0,fin:false};
 const efecto=e=>{const L=[];
  if(e.oro<0)r.deHeroe+=paga(X,-e.oro,oroHeroe);if(e.oro>0)X.total.oro+=e.oro;if(e.oro)L.push((e.oro>0?"+":"")+e.oro+" de oro");
  if(e.vida){cura(X,e.vida);L.push((e.vida>0?"+":"−")+Math.round(Math.abs(e.vida)*100)+" % de Vida")}
  if(e.pierdeDon&&X.dones.length){const i=Math.floor(az()*X.dones.length),d=X.dones.splice(i,1)[0];L.push("Pierdes "+((RTR.DONES.L.find(x=>x.id===d)||{}).n||d))}
  if(e.don){X.cola+=e.don;L.push(e.don===1?"Un don en la zona siguiente":e.don+" dones en la zona siguiente")}
  if(e.amenaza){X.amenaza=Math.max(0,X.amenaza+e.amenaza);L.push("Amenaza "+(e.amenaza>0?"+":"−")+Math.abs(e.amenaza))}
  if(e.xp){X.total.xp+=e.xp;L.push("+"+e.xp+" de experiencia")}
  if(e.poder&&X.pw!=null){X.pw=99;L.push("Poder relleno")}
  if(e.escudo){X.escudo=Math.max(X.escudo,e.escudo);L.push("Escudo en la zona siguiente")}
  return L.join(" · ")||"Nada cambia."};
 if(n.tipo==="descanso"){if(id==="cura"&&OF(X).refPw&&X.pw!=null)X.pw=99;r.texto=id==="cura"?efecto({vida:U.refugio.cura+OF(X).ref}):id==="vela"?efecto({escudo:U.refugio.escudo}):(X.dones.push(repetibles(X)[0]),"Don repetido")}
 else if(n.tipo==="tienda"){const B=U.buhonero;r.fin=id==="sal";
  const gratis=id==="cura"&&limo(X);if(gratis)X.limUsada=1;
  r.texto=id==="cura"?efecto({oro:gratis?0:-pz(X,B.cura[0]),vida:B.cura[1]}):id==="don"?efecto({oro:-pz(X,B.don),don:1}):id==="poder"?efecto({oro:-pz(X,B.poder),poder:1}):""}
 else{const E=ENCUENTROS.find(e=>e.id===n.enc)||ENCUENTROS[0];r.texto=efecto(E.op[+id.slice(1)].e)}
 if(r.fin&&X.pos!==n.id){X.pos=n.id;X.camino.push(n.id);X.zonas.push({id:n.id,tipo:n.tipo,nombre:n.nombre,t:0,bajas:0})}
 return r}
/* la ficha de un nodo para la carta: qué hay, sin jugarlo */
function ficha(X,n){const T=TIPOS[n.tipo],U=RTR.RUTA,f={tipo:T.n,nombre:n.nombre,img:n.img,juega:!!T.juega,obj:"Sin combate",ene:"Ninguno",rec:""};
 if(n.tipo==="puerta"||n.tipo==="combate"){f.obj="Cumplir la misión de la zona";f.ene="Errantes, Acechadores y algún Capataz";f.rec="Dones al cumplir objetivos y abrir cofres · oro"}
 else if(n.tipo==="elite"){f.obj="Deshacer a los dos Capataces mayores";f.ene="Capataces mayores con escolta";f.rec="Un don más al salir · "+U.elite.oro+" de oro"}
 else if(n.tipo==="tesoro"){f.obj="Forzar el cofre grande y aguantar "+U.cofre.seg+" s";f.ene="Oleadas mientras se abre";f.rec=U.cofre.oro+" de oro y materiales"}
 else if(n.tipo==="final"){const F=FINALES.find(x=>x.id===n.final);f.obj=F.obj;f.ene=F.ene;f.rec="Fin de la expedición: cobras el 100 %"}
 else if(n.tipo==="descanso")f.rec="Curar, repetir un don o un escudo";
 else if(n.tipo==="tienda")f.rec="Gastar oro en Vida, dones y Poder";
 else{f.obj="Una decisión";f.ene="Depende de lo que elijas";f.rec="Algo a cambio de algo"}
 return f}
return{TIPOS,ENCUENTROS,FINALES,genera,comprueba,caminos,nueva,opciones,alcanzables,dif,zona,antes,despues,guarda,sale,cae,cobro,oferta,parada,ficha,nodo};
})();
