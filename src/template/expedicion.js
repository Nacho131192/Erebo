/* EXPEDICIONES · vista #exped (fases 0-4, 2026-12-03). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA.
   La vista del motor en tiempo real: un canvas a pantalla completa con la interfaz encima. Arranca el motor al empezar y lo PARA al salir.
   Recorrido: se entra -> hoja «¿Quién parte?» con los héroes de la compañía (los de la Taberna, HS) -> partida en el mapa de prueba
   «ruinas-prueba», con su misión (principal y secundaria) -> hoja final: «Expedición cumplida» al llegar a la salida o «Tu héroe ha caído»
   -> vuelta a Varek's Hold. Para irse antes: pausa y «Abandonar la expedición», sin recompensa. El héroe no pierde nada permanente.
   FASE 8 (2026-12-04) · VUELTA AL HUB. Decisiones de Nacho:
     · Se entra por LA PUERTA del hub (no por el Puerto: las expediciones de los barcos serán otro modo, fase 10). Primero un selector rápido de mapas
       («¿Adónde?»; hoy solo las Ruinas), después «¿Quién parte?». Las campañas y misiones ya creadas NO se usan todavía: quedan a un enlace del selector.
     · Recompensas al volver por la salida (premia): experiencia, oro y materiales de la Herrería según lo cumplido, más lo de los cofres y la paga de los
       encargos cumplidos. Cifras en RTR.RECOMPENSA y RTR.COFRES (provisionales). ABANDONAR O CAER NO DA NADA: lo de los cofres se pierde y los encargos siguen arrancados.
     · Runas y accesorios de oro, experiencia y cofres: EQ.mods(héroe) -> est.bonos. Las runas ⚓ no se tocan (son de las expediciones).
     · Encargos: FILO.enMision() -> est.enc0; los cumplidos se cobran con FILO.cumplir(id), que además da el escalafón del gremio.
     · Al acabar (victoria o caída) se renuevan la Tienda y el tablón y quedan listos los encargos de la Herrería, como tras una misión del tablero.
   Opciones del jugador: localStorage «psn-rt-v1» = {auto:true|false} (ataque automático; sin marcar se pega con la barra espaciadora).
   Solo en modo de pruebas (#exped en la dirección): contador de ritmo, tecla H, que suelta Borrados hasta el tope, y tecla T, que enseña
   la tanda siguiente de habilidades (fase 5: se elegirán en la ficha de la Taberna; pendiente).
   Entrada: la Puerta del hub (NAV("exped")). De pruebas: abrir la página con #exped en la dirección. El Puerto no se ha tocado.
   FASE 4 (2026-12-08) · EXPEDICIÓN POR ZONAS Y MAPA DE RUTA. En «¿Adónde?» la primera opción es «Más allá del Muro»: héroe -> hoja «Antes de salir»
     (RUTA.preparar) -> zona de entrada -> «Avanzar o volver» -> la carta (mapa de ruta) -> zona o parada -> … -> final -> hoja de cierre.
     El estado de la expedición es X (RTRU.nueva); la lógica, de rt-ruta.js; las pantallas, de ruta.js. NO se guarda a medias: salir al hub la pierde.
     Cobro (cobra): 100 % al volver o terminar, 50 % al caer con la principal de la zona cumplida o repitiendo, 0 % si no. Las zonas sueltas
     («Ruinas del Muro» y «Ruinas de prueba») siguen como estaban.
   API: EXPED.build/fit/show/leave/focus. */
const EXPED=(()=>{
const OKEY="psn-rt-v1";
let modo="",X=null,NODO=null,REP=false,ult=null;   /* fase 4: la expedición en curso, el nodo que se juega y la última partida */
let MAPA="ruinas-prueba",cur=null,built=false,cv=null,movido=false,pruebas=false,acabada=false,fichas=[],objN=-1,avN=-1;
const opc={auto:false,son:true,vol:70,texto:1,contraste:false,dalt:false,quieto:false,vel:1};   /* 9b: sonido y volumen · 9d: accesibilidad */
try{const o=JSON.parse(localStorage.getItem(OKEY)||"{}");opc.auto=!!(o&&o.auto);if(o&&o.son===false)opc.son=false;if(o&&o.vol!=null)opc.vol=Math.max(0,Math.min(100,+o.vol||0));
 for(const k of["contraste","dalt","quieto"])opc[k]=!!(o&&o[k]);if(o&&[1,1.15,1.3].includes(+o.texto))opc.texto=+o.texto;if(o&&[1,.85,.7].includes(+o.vel))opc.vel=+o.vel}catch(e){}
/* 9d: aplica las opciones de accesibilidad a la interfaz, al dibujo y al reloj */
const aplica=()=>{RTU.ajustes(opc);try{RTP.opciones({dalt:opc.dalt,contraste:opc.contraste,quieto:opc.quieto})}catch(e){}RT.velocidad(opc.vel)};
const ponSonido=()=>{RTA.mudo(!opc.son);RTA.vol(opc.vol/100)};ponSonido();
const guarda=()=>{try{localStorage.setItem(OKEY,JSON.stringify(opc))}catch(e){}};
const el=()=>document.getElementById("exped");
/* con la hoja de dones abierta no se reanuda con Escape: hay que elegir uno */
function alternar(){if(RTMA.abierto()){cierraMapa();return}if(RT.motivo()==="don")return;if(RT.enPausa())RT.sigue();else RT.pausa("jugador")}
/* ORIENTACIÓN (2026-12-06, elección de Nacho «B y C juntas»): minimapa abajo a la derecha y mapa grande con M o pinchando el minimapa (rt-mapa.js).
   El mapa grande pausa la partida con el motivo "mapa", que no enseña la hoja de pausa. */
let mini=null,grande=null;
function abreMapa(){const e=RT.est();if(!e||e.fin||RT.enPausa()||RTMA.abierto())return;RT.pausa("mapa");RTMA.abre(e)}
function cierraMapa(){if(!RTMA.abierto())return;RTMA.cierra();RT.sigue()}
/* la lógica es de rt-mundo.js; aquí solo se pone al día la interfaz */
/* DONES DE PRUEBA: si la lógica ha preparado una oferta, se pausa y se enseña la hoja (una sola vez por oferta) */
let donV=-1;
/* lo que se ve, en unidades de mundo: de ahí sale el anillo de aparición (RTI.anillo) */
/* el tamaño de la pantalla y el trozo del mundo que se pinta de verdad (cámara inclinada, adelantada y recortada en los bordes): para que nada aparezca a la vista */
function pantalla(est){const v=typeof RTD!=="undefined"&&RTD.vista&&RTD.vista();if(v&&v.W>0&&v.H>0&&v.esc>0)est.pantalla={w:v.W/v.esc,h:v.H/v.esc};
 const o=v&&v.ojo;if(o&&o.vw>0&&o.vh>0)est.vista={x0:o.x0,y0:o.y0,vw:o.vw,vh:o.vh}}
function paso(est,dt,ent){pantalla(est);RTM.paso(est,dt,ent);
 if(est.dones&&est.dones.oferta&&est.dones.ver!==donV&&!est.fin){donV=est.dones.ver;RTU.dones(RTO.oferta(est));RT.pausa("don")}RTA.oye(est);RTU.vida(est.heroe);RTU.habil(RTH.modelo(est));RTU.cinto(RTS.modelo(est));RTU.jefe(RTJ.modelo(est));
 if(est.obj.ver!==objN){objN=est.obj.ver;RTU.objetivos(RTO.modelo(est))}
 if(est.aviso&&est.aviso.n!==avN){avN=est.aviso.n;RTU.aviso(est.aviso.txt)}
 if(!movido&&est.heroe.mov>.5&&est.t>1.2){movido=true;RTU.ayuda(false)}
 if(est.fin&&!acabada&&X){acabada=true;RT.termina();RTU.ayuda(false);finZona(est);return}
 if(est.fin&&!acabada){acabada=true;RT.termina();RTU.ayuda(false);const r=RTO.resumen(est);
  RTU.fin(Object.assign({golpes:est.golpes||[],lugar:"las "+est.mapa.nombre,resumen:r,premio:est.fin.motivo==="victoria"?premia(est,r):leccion(est,r),dones:est.fin.motivo==="victoria"&&RTB.premio(est).guarda&&real(cur&&cur.src)&&est.dones?[...new Set(est.dones.tiene)].map(id=>RTR.DONES.L.find(x=>x.id===id)).filter(Boolean):null},est.fin));cierre()}}
const real=h=>typeof HS!=="undefined"&&Array.isArray(HS)&&HS.includes(h);
/* fin de una misión jugada hasta el final: como shopTick() del tablero */
function cierre(){try{if(typeof TIENDA!=="undefined")TIENDA.renovar()}catch(e){}try{if(typeof FILO!=="undefined")FILO.tick()}catch(e){}try{if(typeof HERR!=="undefined")HERR.tick()}catch(e){}}
/* árbol · Lección aprendida: al caer, la mitad de la experiencia de lo cumplido (sin oro ni materiales). null si no la tiene */
function leccion(est,r){if(!RTB.premio(est).leccion)return null;const K=RTR.RECOMPENSA,D=K.dif,h=cur&&cur.src,ok=real(h);
 const xp=Math.ceil(Math.min(K.xpTope*D,(est.obj&&est.obj.principal?K.xpPrincipal*D:0)+Math.round(K.xpSecundaria*D*(r.parte||0))+(r.jefe?K.xpJefe*D+1:0))/2);
 if(ok&&xp>0){if(typeof TAB!=="undefined")TAB.xp(h);h.xpx=(+h.xpx||0)+xp;try{hfSave();if(typeof TAB!=="undefined")TAB.paint()}catch(e){}}
 return{xp,oro:0,mat:"",enc:[],sube:false,nota:ok?"Lección aprendida: la mitad de la experiencia de lo cumplido.":"Héroe de prueba: no se guarda nada."}}
/* FASE 8 · reparte la recompensa al héroe de la Taberna y devuelve lo cobrado, para la hoja final. r = RTO.resumen(est) */
function premia(est,r){const K=RTR.RECOMPENSA,D=K.dif,q=est.bonos||{},B=est.botin,h=cur&&cur.src,ok=real(h),pct=(v,p)=>Math.ceil(v*(1+(p||0)/100));
 const xp=pct(Math.min(K.xpTope*D,K.xpPrincipal*D+Math.round(K.xpSecundaria*D*r.parte)+(r.jefe?K.xpJefe*D+1:0)),(q.xp||0)+100*RTB.premio(est).xp);   /* árbol: Buena memoria */
 let oro=pct(K.oro*D+(r.jefe?K.oroJefe:0)+B.oro,(q.gold||0)+100*(RTB.premio(est).oro||0));   /* árbol: Botín de expedición, Botín de guerra */
 /* materiales: los de la misión (misma cuenta que la Herrería da tras el tablero) más los de los cofres y los encargos */
 const base={};if(typeof HERR!=="undefined")HERR.botin(base,D,r.jefe);const m={ling:0,ascua:0,esq:0};for(const k in m)m[k]=((base.mat||{})[k]||0)+B.m[k];
 const enc=[];if(ok&&typeof FILO!=="undefined")for(const o of r.encargos)if(o.hecho){const e=FILO.cumplir(o.id);if(!e)continue;oro+=Math.round((e.oro||0)*(1+RTB.premio(est).filo)*(Math.random()<RTB.premio(est).dobleFilo?2:1));   /* árbol: Contactos en el Filo (a veces paga el doble) */   /* árbol: Veterano del Filo */for(const k in e.m||{})m[k]+=e.m[k];enc.push({id:o.id,paga:r.lista(e.oro,e.m)})}
 const nota=[B.cofres?(B.cofres===1?"un cofre":B.cofres+" cofres"):"",enc.length?(enc.length===1?"un encargo":enc.length+" encargos"):""].filter(Boolean).join(" y ");
 const p={xp,oro,mat:r.lista(0,m),enc,sube:false,nota:ok?(nota?"Cuenta "+nota+".":""):"Héroe de prueba: no se guarda nada."};
 if(ok){if(typeof TAB!=="undefined")TAB.xp(h);h.xpx=(+h.xpx||0)+xp;h.gold=(+h.gold||0)+oro;if(RTB.premio(est).amigo)h.desc1=1;   /* Precio de amigo: la primera compra tras la salida */
  const M=h.mat&&typeof h.mat==="object"?h.mat:(h.mat={});for(const k in m)M[k]=(+M[k]||0)+m[k];h.hp=h.hpMax;if(h.pwMax!=null)h.pw=h.pwMax;
  try{if(typeof TAB!=="undefined"&&TAB.sube)p.sube=TAB.sube(h)>0;if(typeof hfSave==="function")hfSave();if(typeof TAB!=="undefined")TAB.paint()}catch(e){}}
 return p}
/* qué mapas hay y cuántos encargos arrancados se pueden cumplir en cada uno.
   2026-12-06 (Nacho): una sola Puerta. «Ruinas del Muro» genera una ZONA NUEVA en cada salida (rt-generador.js, semilla nueva), con todos los
   encargos del Filo; las Ruinas de prueba siguen ahí (no se borran). */
function mapas(){RTMA.oculta();const T=typeof FILO!=="undefined"?FILO.enMision():[];RTU.rotulo("Varek's Hold","La Puerta");
 const L=RTM.MAPAS.filter(m=>!/^zona-/.test(m.id)).map(m=>({id:m.id,nombre:m.nombre,nota:m.lema||"Mapa de prueba",encargos:T.filter(e=>(m.encargos||{})[e.id]).length}));
 if(typeof RTG!=="undefined")L.unshift({id:"exped",nombre:"Más allá del Muro",nota:"Expedición con mapa de ruta",encargos:T.filter(e=>RTG.ENCARGOS[e.id]).length},{id:"zona",nombre:"Ruinas del Muro",nota:"Zona nueva en cada salida · "+RTG.COLS+" × "+RTG.FILAS,encargos:T.filter(e=>RTG.ENCARGOS[e.id]).length});
 RTU.mapas(L)}
function mapa(id){modo="";
 if(id==="exped"){modo="exped";RTU.rotulo("Más allá del Muro","Expedición");RTU.elige(fichas);return}
 if(id==="zona"&&typeof RTG!=="undefined"){const s=((Date.now()*2654435761)^Math.floor(Math.random()*4294967296))>>>0,z=RTG.genera(s);
  for(let i=RTM.MAPAS.length-1;i>=0;i--)if(/^zona-/.test(RTM.MAPAS[i].id))RTM.MAPAS.splice(i,1);   /* solo la zona de esta salida */
  RTM.MAPAS.push(z);MAPA=z.id;RTU.rotulo(z.nombre,"Semilla "+s);RTU.elige(fichas);return}
 MAPA=RTM.mapa(id).id;RTU.rotulo(RTM.mapa(MAPA).nombre,"Mapa de prueba");RTU.elige(fichas)}
function empieza(i){const f=fichas[i];if(!f)return;cur=f;RTA.despierta();   /* el audio solo arranca tras un clic: este */
 if(modo==="exped"){RTU.cierra();prepara();return}arranca(f,null,null,true)}
/* arranca una partida en MAPA con el héroe f. antes/despues: lo que la expedición pone alrededor de RTM.inicia (rt-ruta.js) */
function arranca(f,antes,despues,ayuda){try{RTP.figura(f.src||{prof:f.clase})}catch(x){}   /* la figura de su clase entre los diez héroes de Nacho (2026-12-09) */
 movido=!ayuda;donV=-1;acabada=false;objN=avN=-1;RTU.cierra();RTU.reinicia();RTU.ayuda(!!ayuda);
 RT.arranca({inicia:e=>{e.opc=opc;e.enc0=typeof FILO!=="undefined"?FILO.enMision():[];try{e.bonos=EQ.mods(f.src)}catch(x){e.bonos={}}if(antes)antes(e);RTM.inicia(e,MAPA,f);if(despues)despues(e);RTMA.inicia(e,mini,grande)},paso,
  dibuja:(e,a)=>{RTD.pinta(e,a);RTMA.cuadro(e)},alCambiar:(p,m)=>{if(p&&m==="mapa")return;RTU.pausa(p,m)}});
 RTU.vida(RT.est().heroe);RTU.habil(RTH.modelo(RT.est()));RTU.cinto(RTS.modelo(RT.est()));RTU.objetivos(RTO.modelo(RT.est()));objN=RT.est().obj.ver;RTU.foco();fit()}
/* ---------- FASE 4 · la expedición por zonas ---------- */
const oroH=()=>real(cur&&cur.src)?(+cur.src.gold||0):0;
function prepara(){const f=cur,h=f.src;RUTA.preparar({heroe:{nombre:f.nombre,nivel:f.nivel,clase:f.clase},encargos:(typeof FILO!=="undefined"?FILO.enMision():[]).map(e=>e.t),
  cinto:RTS.cinto(h).filter(Boolean).map(c=>c.n),don:h&&h.arbol&&h.arbol.don||"",semilla:((Date.now()*2654435761)^Math.floor(Math.random()*4294967296))>>>0,
  alCruzar:s=>{X=RTRU.nueva(s);X.of=RTB.ruta(h);juega("c0n0",false)}   /* X.of: lo que el árbol del héroe cambia en la carta (Oficio y Bosque de la elfa) */,alAtras:()=>{RUTA.cierra();RTU.elige(fichas)}})}
function juega(id,rep){const n=RTRU.nodo(X.ruta,id),z=RTRU.zona(X,n,rep);NODO=n;REP=!!rep;
 for(let i=RTM.MAPAS.length-1;i>=0;i--)if(/^(zona|ruta)-/.test(RTM.MAPAS[i].id))RTM.MAPAS.splice(i,1);RTM.MAPAS.push(z);MAPA=z.id;
 const num=X.zonas.filter(q=>RTRU.TIPOS[q.tipo].juega).length+1;RUTA.cierra();RT.para();RTU.rotulo(n.nombre,(rep?"Repetición · ":"")+"Zona "+num+" · amenaza "+X.amenaza);
 arranca(cur,e=>RTRU.antes(e,X,n,rep),e=>RTRU.despues(e,X),!X.pos);
 RUTA.tira({tipos:X.camino.map(c=>RTRU.nodo(X.ruta,c).tipo),actual:n.tipo,texto:rep?"Repetición: solo experiencia":"Paso "+(n.col+1)+" de "+X.ruta.cols});fit()}
/* la zona ha terminado: por la salida (se suma lo ganado y se decide) o cayendo (se cobra según la regla y se acaba) */
function finZona(est){const r=RTO.resumen(est),n=NODO,rep=REP;ult=est;RUTA.tira(null);RTMA.oculta();
 if(est.fin.motivo==="victoria"){const base={};if(!rep&&typeof HERR!=="undefined")try{HERR.botin(base,RTRU.dif(X),r.jefe)}catch(e){}
  const g=RTRU.sale(est,X,n,rep,r,base.mat||{});if(n.tipo==="final"){termina("final");return}
  RUTA.decide({X,nombre:n.nombre,gana:g,rep,alVolver:()=>termina("vuelve"),alSeguir:carta});return}
 const pr=!!est.obj.principal;if(rep||pr)RTRU.sale(est,X,n,rep,r,null,true);else RTRU.cae(est,X,n,rep);termina("cae",{rep,principal:pr})}
function carta(){RUTA.carta({X,heroe:cur,alPartir:entra,alVolver:()=>termina("vuelve")})}
function entra(id,rep){const n=RTRU.nodo(X.ruta,id);if(RTRU.TIPOS[n.tipo].juega){juega(id,rep);return}
 const pinta=txt=>{const o=RTRU.oferta(X,n,oroH());RUTA.parada({nodo:n,oferta:o,texto:txt,alElegir:op=>{const r=RTRU.parada(X,n,op,oroH());if(!r.ok)return;
   if(r.deHeroe&&real(cur.src)){cur.src.gold=Math.max(0,(+cur.src.gold||0)-r.deHeroe);try{hfSave()}catch(e){}}
   if(!r.fin)pinta(r.texto);else if(r.texto)RUTA.parada({nodo:n,titulo:o.n,hecho:r.texto,alSeguir:carta});else carta()}})};pinta("")}
/* reparte al héroe de la Taberna la parte «pct» de lo reunido y devuelve lo cobrado, para la hoja final */
function cobra(pct){const T=X.total,h=cur&&cur.src,ok=real(h),q=(ult&&ult.bonos)||{},A=ult?RTB.premio(ult):{},up=(v,p)=>Math.ceil(v*(1+(p||0)/100));
 const xp0=up(T.xp,(q.xp||0)+100*(A.xp||0));let xp=Math.floor(xp0*pct),oro=up(T.oro,(q.gold||0)+100*(A.oro||0)),enc=0;   /* árbol: Botín de expedición, Botín de guerra */const m={ling:T.m.ling,ascua:T.m.ascua,esq:T.m.esq};
 if(pct>0&&ok&&typeof FILO!=="undefined")for(const id of X.enc){const e=FILO.cumplir(id);if(!e)continue;oro+=Math.round((e.oro||0)*(1+(A.filo||0))*(Math.random()<(A.dobleFilo||0)?2:1));for(const k in e.m||{})m[k]=(m[k]||0)+e.m[k];enc++}
 oro=Math.floor(oro*pct);for(const k in m)m[k]=Math.floor(m[k]*pct);let nota="";
 if(pct===0&&A.leccion&&xp0>0){xp=Math.ceil(xp0/2);nota="Lección aprendida: la mitad de la experiencia."}   /* árbol */
 const p={xp,oro,m,enc,sube:false,nota:ok?nota:"Héroe de prueba: no se guarda nada."};
 if(ok){if(typeof TAB!=="undefined")TAB.xp(h);h.xpx=(+h.xpx||0)+xp;h.gold=(+h.gold||0)+oro;if(A.amigo&&pct>0)h.desc1=1;const M=h.mat&&typeof h.mat==="object"?h.mat:(h.mat={});for(const k in m)M[k]=(+M[k]||0)+m[k];
  h.hp=h.hpMax;if(h.pwMax!=null)h.pw=h.pwMax;try{if(typeof TAB!=="undefined"&&TAB.sube)p.sube=TAB.sube(h)>0;if(typeof hfSave==="function")hfSave();if(typeof TAB!=="undefined")TAB.paint()}catch(e){}}
 return p}
function termina(motivo,o){o=o||{};const pct=RTRU.cobro(X,Object.assign({motivo},o)),p=cobra(pct),Xf=X,h=cur&&cur.src;X=null;RUTA.tira(null);
 RUTA.resumen({motivo,pct,X:Xf,lugar:NODO?NODO.nombre:"",rep:!!o.rep,premio:p,guardaDon:pct===1&&real(h)&&!!h.arbol&&!!(ult&&RTB.premio(ult).guarda),
  alGuardaDon:id=>{if(!real(h)||!h.arbol)return false;h.arbol.don=id;try{hfSave()}catch(e){}return true},
  alHub:()=>NAV("hub"),alOtra:()=>{RUTA.cierra();RT.para();mapas()},alTaberna:()=>{NAV("tab");setTimeout(()=>{try{TAB.levelUps()}catch(e){}},750)}});cierre()}
function build(){const E=el();if(!E||built)return;built=true;
 E.innerHTML='<canvas class="exCv" aria-label="Campo de la expedición"></canvas><div class="exUi"></div>';cv=E.querySelector(".exCv");
 RTU.monta(E.querySelector(".exUi"),{alPausar:()=>RT.pausa("jugador"),alSeguir:()=>RT.sigue(),alSalir:()=>NAV("hub"),alElegir:empieza,alMapa:mapa,alMapas:mapas,alCampanas:()=>NAV("camp"),alTaberna:()=>{NAV("tab");setTimeout(()=>{try{TAB.levelUps()}catch(e){}},750)},alHabil:i=>RT.habil(i),alEje:(x,y)=>RT.palanca(x,y),alAtq:v=>RT.ataca(v),alOpcion:(k,v)=>{opc[k]=typeof opc[k]==="boolean"?!!v:v;guarda();aplica()},alGuardaDon:id=>{const h=cur&&cur.src;if(!real(h)||!h.arbol)return false;h.arbol.don=id;try{hfSave()}catch(e){}return true},alDon:id=>{const e=RT.est();if(e&&id==="otras"){if(RTO.otras(e)){donV=e.dones.ver;RTU.dones(RTO.oferta(e))}return}   /* árbol: Don repetido */if(!e||!RTO.elige(e,id))return;RTU.finDon();RTU.vida(e.heroe);RTU.objetivos(RTO.modelo(e));objN=e.obj.ver;RT.sigue()},alAuto:v=>{opc.auto=v;guarda()},
  alSonido:(on,v)=>{opc.son=on;opc.vol=v;ponSonido();guarda();if(on)RTA.prueba("recoger")}});
 RUTA.monta(E);
 aplica();   /* una campanilla, para oír el volumen nuevo */
 /* el minimapa va el PRIMERO de la capa de interfaz (las hojas de pausa y de fin le quedan encima); el mapa grande, el último */
 const U=E.querySelector(".exUi");U.insertAdjacentHTML("afterbegin",'<canvas class="rtMini" hidden role="button" tabindex="-1" aria-label="Minimapa. Pulsa M o pincha para ver el mapa grande"></canvas>');
 U.insertAdjacentHTML("beforeend",'<canvas class="rtMapa" hidden aria-label="Mapa de la zona"></canvas>');mini=U.querySelector(".rtMini");grande=U.querySelector(".rtMapa");
 mini.addEventListener("click",abreMapa);grande.addEventListener("click",cierraMapa);
 /* el canvas se reajusta cuando cambia su tamaño real (ventana, barra de desplazamiento, marco girado del móvil) */
 let rz=0;const re=()=>{clearTimeout(rz);rz=setTimeout(fit,120)};addEventListener("resize",re);if(window.ResizeObserver)new ResizeObserver(re).observe(cv);
 document.addEventListener("keydown",e=>{if(typeof VIEW==="undefined"||VIEW!=="exped"||!RT.activo()||RUTA.abierta()||document.body.classList.contains("tvopen"))return;
  if(e.code==="KeyM"&&!e.repeat){e.preventDefault();if(RTMA.abierto())cierraMapa();else abreMapa()}
  else if(e.key==="Escape"||e.key==="p"||e.key==="P"){e.preventDefault();alternar()}
  else if(pruebas&&e.code==="KeyH"&&!RT.enPausa())RT.est().orden={horda:RTR.APARICION.tope}
  else if(pruebas&&e.code==="KeyT"&&!RT.enPausa()){RTH.rota(RT.est());RTU.habil(RTH.modelo(RT.est()))}})}
function fit(){const E=el();if(!E||E.hidden||!built)return;if(RTD.ajusta(cv))RT.pinta();RTMA.ajusta()}
return{build,fit,
 show(){build();RT.para();X=null;modo="";RUTA.cierra();RUTA.tira(null);pruebas=/^#exped/.test(location.hash);
  RTU.ayuda(false);RTU.auto(opc.auto);RTU.sonido(opc.son,opc.vol);
  RTU.dev(pruebas,r=>{const e=RT.est();return(e?e.borrados.length:0)+" Borrados · "+r.ms.toFixed(2)+" ms/paso · H: horda · T: otras habilidades"});
  /* quién puede ir: los héroes de la compañía; si no hay ninguno, uno de prueba */
  const L=typeof HS!=="undefined"&&Array.isArray(HS)?HS:[];fichas=(L.length?L:[RTR.HEROE_PRUEBA]).map(RTC.ficha);fichas.forEach(f=>{const T=RTH.lista(f),hz=T.filter(d=>d.tipo==="hechizo").length;f.habil=T.filter(d=>d.tipo!=="hechizo").map(d=>d.n).concat(hz?[hz+" hechizos"]:[])});
  mapas();requestAnimationFrame(fit)},
 leave(){RT.para();RTMA.oculta();X=null;if(built){RUTA.cierra();RUTA.tira(null);RTU.dev(false);RTU.cierra();RTU.objetivos(null)}},
 focus(){const b=built&&el().querySelector(".rtVelo:not([hidden]) .rtHer");if(b)b.focus({preventScroll:true})}};
})();
