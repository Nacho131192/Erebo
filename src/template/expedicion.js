/* EXPEDICIONES · vista #exped (fases 0-4, 2026-12-03). Encargo: docs/motor-tiempo-real.md. Todo DE LA CASA.
   La vista del motor en tiempo real: un canvas a pantalla completa con la interfaz encima. Arranca el motor al empezar y lo PARA al salir.
   Recorrido: se entra -> hoja «¿Quién parte?» con los héroes de la compañía (los de la Taberna, HS) -> partida en el mapa de prueba
   «ruinas-prueba», con su misión (principal y secundaria) -> hoja final: «Expedición cumplida» al llegar a la salida o «Tu héroe ha caído»
   -> vuelta a Varek's Hold. Para irse antes: pausa y «Abandonar la expedición», sin recompensa. El héroe no pierde nada permanente.
   FASE 8 (2026-12-04) · VUELTA AL HUB. Decisiones de Nacho:
     · Se entra por LA PUERTA del hub (no por el Puerto: las expediciones de los barcos serán otro modo, fase 10). Primero un selector rápido de mapas
       («¿Adónde?»; hoy solo las Ruinas), después «¿Quién parte?». Las campañas, el mapa de misiones y la página de misión se quitaron el 2026-12-09 (Nacho: se rediseña el sistema de juego).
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
   2026-12-11 (Nacho) · UNA SOLA SALIDA: la Puerta ya no pregunta «¿Adónde?». Se va siempre «Más allá del Muro» (la carta de ruta; cada zona la
     genera rt-generador.js). Fuera del juego «Ruinas del Muro» (zona suelta) y las «Ruinas de prueba» (su mapa vive solo para las pruebas de Node,
     tools/ruinas-prueba.json). Recorrido: la Puerta -> «¿Quién parte?» -> «Expedición» (los dos en el mismo pergamino, sobre la lámina del hub,
     RUTA.elegir y RUTA.preparar) -> la carta. En «Expedición» el jugador marca qué encargos del Filo se lleva (LLEVA; por defecto, todos).
   API: EXPED.build/fit/show/leave/focus. */
const EXPED=(()=>{
const OKEY="psn-rt-v1";
/* OTRO DIRECTOR (la Brecha, 2026-12-11). El motor solo tiene un lienzo y una interfaz, así que otro modo de juego usa esta misma vista con su
   director: D = {sinMapa, entra(api), alPaso(est), alFin(est), alSalir(), sale()}. EXPED.dirige(D) lo deja apuntado para la PRÓXIMA entrada en #exped;
   al salir de la vista se olvida y la Puerta vuelve a abrir la expedición de siempre. Con director: sin encargos del Filo, sin lista de objetivos,
   sin minimapa, y al acabar no se renuevan la Tienda ni el tablón (eso lo decide él). api = {fichas(), partida(f,{mapa,rotulo:[a,b],ayuda}), termina(), est()} */
let DIR=null,DIRP=null;
let PRU=null;   /* PUERTA DE OBRAS (2026-12-26): {mis, amenaza} de una misión sin estrenar (CAMP.borrador). Se entra con #aldea; se juega con copias de los héroes y no se guarda nada */
let LLEVA=null,X=null,NODO=null,REP=false,ult=null;   /* fase 4: la expedición en curso, el nodo que se juega y la última partida */
let MAPA="",cur=null,built=false,cv=null,movido=false,pruebas=false,acabada=false,fichas=[],objN=-1,avN=-1;
const opc={auto:false,son:true,vol:70,mus:45,amb:60,texto:1,contraste:false,dalt:false,quieto:false,vel:1,combate:"asistido",impacto:1,luces:true,visto:0};   /* combate, impacto, luces y visto (primeros pasos): 2026-12-26 · 9b: sonido y volumen · 9d: accesibilidad */
try{const o=JSON.parse(localStorage.getItem(OKEY)||"{}");opc.auto=!!(o&&o.auto);if(o&&o.son===false)opc.son=false;if(o&&o.vol!=null)opc.vol=Math.max(0,Math.min(100,+o.vol||0));
 for(const k of["contraste","dalt","quieto"])opc[k]=!!(o&&o[k]);if(o&&[1,1.15,1.3].includes(+o.texto))opc.texto=+o.texto;if(o&&[1,.85,.7].includes(+o.vel))opc.vel=+o.vel;if(o&&(o.combate==="clasico"||o.combate==="asistido"))opc.combate=o.combate;if(o&&[0,1,2].includes(o.impacto))opc.impacto=o.impacto;if(o&&o.luces===false)opc.luces=false;opc.visto=+(o&&o.visto)||0;const So=SONE.opciones(o);opc.mus=So.mus;opc.amb=So.amb}catch(e){}
/* 9d: aplica las opciones de accesibilidad a la interfaz, al dibujo y al reloj */
const aplica=()=>{RTU.ajustes(opc);try{RTP.opciones({dalt:opc.dalt,contraste:opc.contraste,quieto:opc.quieto});RTL.opciones({luces:opc.luces});RTT.opciones({impacto:opc.impacto,quieto:opc.quieto||SIN_MOV.matches})}catch(e){}RT.velocidad(opc.vel);RTU.combate(opc.combate);const e=RT.est();if(e&&typeof RTN!=="undefined")RTN.pon(e,opc.combate==="asistido")};
const SIN_MOV=matchMedia("(prefers-reduced-motion:reduce)");
const ponSonido=()=>{RTA.mudo(!opc.son);RTA.vol(opc.vol/100);if(typeof SON!=="undefined")SON.opciones(opc)};ponSonido();
/* SONIDO DE FONDO (2026-12-12, sonido.js): el combate (con margen, SONE.combate), el zumbido del Olvido (5 veces por segundo) y la oleada de la Brecha */
let mC={on:false,t:0},olvT=0;
/* la campana del hub cambia los volúmenes (hub.js): aquí se copian para que guarda() no los pise */
addEventListener("psn-sonido",e=>{const S=e.detail||{};for(const k of["son","vol","mus","amb"])if(S[k]!=null)opc[k]=S[k]});
function sonFondo(est,dt){if(typeof SON==="undefined")return;SON.combate(!est.fin&&SONE.combate(mC,est,dt));
 if((olvT+=dt)>=.2){olvT=0;SON.olvido(est.fin?0:SONE.olvido(est))}
 if(est.aldea){const v=est.aldea.rotos?Math.max(.02,est.aldea.tapa):0;SON.tapa(v);if((est.aldea.tR=(est.aldea.tR||0)-dt)<=0){est.aldea.tR=.5;RTA.tapa(v>.97?1:v)}RTA.nana(typeof RTPR!=="undefined"?RTPR.canto(est):null)}   /* Ceniza Mansa: el sonido vuelve con el color */
 if(est.brecha)SON.oleada(est.brecha.L)}
const guarda=()=>{try{localStorage.setItem(OKEY,JSON.stringify(opc))}catch(e){}};
const el=()=>document.getElementById("exped");
/* con la hoja de dones abierta no se reanuda con Escape: hay que elegir uno */
function alternar(){if(RTMA.abierto()){cierraMapa();return}if(RT.motivo()==="don"||RT.motivo()==="campana"||RT.motivo()==="dialogo"||RT.motivo()==="carga")return;if(RT.enPausa())RT.sigue();else RT.pausa("jugador")}
/* ORIENTACIÓN (2026-12-06, elección de Nacho «B y C juntas»): minimapa abajo a la derecha y mapa grande con M o pinchando el minimapa (rt-mapa.js).
   El mapa grande pausa la partida con el motivo "mapa", que no enseña la hoja de pausa. */
let mini=null,grande=null;
function abreMapa(){const e=RT.est();if(DIR&&DIR.sinMapa)return;if(!e||e.fin||RT.enPausa()||RTMA.abierto())return;RT.pausa("mapa");RTMA.abre(e)}
function cierraMapa(){if(!RTMA.abierto())return;RTMA.cierra();RT.sigue()}
/* la lógica es de rt-mundo.js; aquí solo se pone al día la interfaz */
/* DONES DE PRUEBA: si la lógica ha preparado una oferta, se pausa y se enseña la hoja (una sola vez por oferta) */
let donV=-1;
/* lo que se ve, en unidades de mundo: de ahí sale el anillo de aparición (RTI.anillo) */
/* el tamaño de la pantalla y el trozo del mundo que se pinta de verdad (cámara inclinada, adelantada y recortada en los bordes): para que nada aparezca a la vista */
function pantalla(est){const v=typeof RTD!=="undefined"&&RTD.vista&&RTD.vista();if(v&&v.W>0&&v.H>0&&v.esc>0)est.pantalla={w:v.W/v.esc,h:v.H/v.esc};
 const o=v&&v.ojo;if(o&&o.vw>0&&o.vh>0)est.vista={x0:o.x0,y0:o.y0,vw:o.vw,vh:o.vh}}
function paso(est,dt,ent){pantalla(est);RTM.paso(est,dt,ent);
 if(est.dones&&est.dones.oferta&&est.dones.ver!==donV&&!est.fin){donV=est.dones.ver;RTU.dones(RTO.oferta(est));RT.pausa("don")}
 else if(est.aldea&&est.aldea.dialogo&&!est.fin&&!RT.enPausa())hablan(est);RTT.oye(est);RTA.oye(est);if(typeof PASOS1!=="undefined")PASOS1.mira(est);sonFondo(est,dt);RTU.vida(est.heroe);RTU.habil(RTH.modelo(est));RTU.cinto(RTS.modelo(est));RTU.jefe(RTJ.modelo(est));RTU.esquiva(est.nuevo?RTN.modelo(est):null);
 if(!DIR&&est.obj.ver!==objN){objN=est.obj.ver;RTU.objetivos(RTO.modelo(est))}
 if(DIR&&DIR.alPaso)DIR.alPaso(est);
 if(est.aviso&&est.aviso.n!==avN){avN=est.aviso.n;RTU.aviso(est.aviso.txt)}
 if(!movido&&est.heroe.mov>.5&&est.t>1.2){movido=true;RTU.ayuda(false)}
 if(est.fin&&!acabada&&(X||DIR)){acabada=true;RT.termina();RTU.ayuda(false);if(DIR)DIR.alFin(est);else finZona(est)}}
/* misión 3: el botón de hablar, flotando sobre quien está al lado. Va con la imagen, no con la lógica, para que siga a la cámara sin temblar */
function botonHabla(est){const v=est.aldea&&!est.fin&&!RT.enPausa()?est.aldea.cerca:null;if(!v){RTU.habla(null);return}const V=RTD.vista(),o=V.ojo;if(!o)return;
 RTU.habla({nombre:v.nombre,x:(v.x-o.x0)*V.esc,y:((v.y-o.y0)*.62-(RTPA.ALTO[v.fig]||100)-14)*V.esc})}
function conversa(){const e=RT.est();if(e&&e.aldea&&!RT.enPausa()&&RTCM.conversa(e)){RTU.habla(null);if(e.aldea.dialogo)hablan(e)}}
/* misión 3: los de Ceniza Mansa cuentan su trozo, con su retrato */
function hablan(est){const d=est.aldea.dialogo;est.aldea.dialogo=null;RT.pausa("dialogo");RUTA.dialogo({retrato:"img/aldea/"+d.fig+".jpg",reserva:"img/ruta/z-aldea.jpg",fondo:"z-aldea",nombre:d.nombre,quien:d.quien,lineas:d.lineas,alSeguir(){RUTA.cierra();RT.sigue();RTU.foco()}})}
const real=h=>typeof HS!=="undefined"&&Array.isArray(HS)&&HS.includes(h);
/* fin de una misión jugada hasta el final: como shopTick() del tablero */
function cierre(){try{if(typeof PUEBLO!=="undefined")PUEBLO.vuelta()}catch(e){}   /* al volver, «Hoy en Varek's Hold» (hub.js) */
 try{if(typeof TIENDA!=="undefined")TIENDA.renovar()}catch(e){}try{if(typeof FILO!=="undefined")FILO.tick()}catch(e){}try{if(typeof HERR!=="undefined")HERR.tick()}catch(e){}}
/* LA PUERTA (2026-12-11): «¿Quién parte?» en el pergamino, sobre la lámina del hub. Al elegir, la hoja «Expedición» (prepara) */
function toma(i){const f=fichas[i];if(!f)return;cur=f;RTA.despierta();try{RTP.figura(f.src||{prof:f.clase});RTP.adelanta()}catch(e){}if(PRU)obras();else prepara()}
/* ARRANQUE (2026-12-27, «un solo botón para salir»): con un solo héroe no hay nada que elegir: la Puerta abre ya su hoja de expedición */
function puertaAbre(){if(fichas.length===1&&!PRU){RTMA.oculta();RT.para();X=null;RUTA.tira(null);RTU.cierra();RTU.objetivos(null);PUERTA(true);toma(0)}else elegir()}
function elegir(){if(typeof SON!=="undefined")SON.lugar("hub");   /* de vuelta al pergamino de la Puerta: suena el pueblo */
 RTMA.oculta();RT.para();X=null;RUTA.tira(null);RTU.cierra();RTU.objetivos(null);PUERTA(true);
 RUTA.elegir({heroes:fichas.map(f=>({nombre:f.nombre,linea:[f.clase,f.raza,"nivel "+f.nivel].filter(Boolean).join(" · "),
   datos:f.armas.map(w=>w.n).join(" y ")+" · Vida "+Math.round(f.vida*RTR.COMBATE.herida*(f.kNv||1))+" · Ataque "+RTR.fmt(f.ataque)+" · Defensa "+RTR.fmt(f.defensa),habil:(f.habil||[]).join(" · ")})),
   alElegir:i=>toma(i),   /* el audio solo arranca tras un clic: este */
  alHub:()=>NAV("hub")})}
/* arranca una partida en MAPA con el héroe f. antes/despues: lo que la expedición pone alrededor de RTM.inicia (rt-ruta.js) */
function arranca(f,antes,despues,ayuda){try{RTP.figura(f.src||{prof:f.clase})}catch(x){}   /* la figura de su clase entre los diez héroes de Nacho (2026-12-09) */
 movido=!ayuda;donV=-1;acabada=false;mC={on:false,t:0};olvT=0;objN=avN=-1;RTU.cierra();RTU.reinicia();RTA.tapa(1);RTU.combate(opc.combate);RTU.ayuda(!!ayuda&&(opc.combate!=="asistido"||!!(opc.visto&1)));RTL.reinicia();RTT.reinicia();
 RT.arranca({inicia:e=>{e.opc=opc;e.enc0=DIR?[]:(typeof FILO!=="undefined"?FILO.enMision():[]).filter(x=>!LLEVA||LLEVA.includes(x.id));try{e.bonos=EQ.mods(f.src)}catch(x){e.bonos={}}if(antes)antes(e);RTM.inicia(e,MAPA,f);if(despues)despues(e);if(DIR&&DIR.sinMapa)RTMA.oculta();else RTMA.inicia(e,mini,grande)},paso,
  dibuja:(e,a)=>{RTD.pinta(e,a);if(e.aldea)botonHabla(e);RTMA.cuadro(e);RTT.cuadro()},alCambiar:(p,m)=>{if(p&&(m==="mapa"||m==="campana"||m==="dialogo"||m==="carga"))return;RTU.pausa(p,m)}});
 RTU.vida(RT.est().heroe);RTU.habil(RTH.modelo(RT.est()));RTU.cinto(RTS.modelo(RT.est()));RTU.objetivos(DIR?null:RTO.modelo(RT.est()));objN=RT.est().obj.ver;RTU.foco();fit();cargaArte()}
/* 2026-12-26: la partida espera a que estén las láminas de este mapa, con su hoja de carga. Si alguna imprescindible no llega, se sigue con los dibujos de reserva */
let relC=0;
function cargaArte(){clearInterval(relC);const e=RT.est();if(!e)return;const br=!!e.mapa.brecha;RTP.prepara(e.mapa,{nuevo:!!e.nuevo,trio:RTES.posibles(e),aliado:!!e.aliado});if(br)RTPB.pide();
 const lista=()=>{const a=RTP.estado().estado,b=br?RTPB.estado().estado:2;return(a===2||a===3)&&(b===2||b===3)};if(lista()){RT.pinta();return}
 RT.pausa("carga");RTU.carga(0);
 relC=setInterval(()=>{if(RT.est()!==e){clearInterval(relC);RTU.carga(null);return}RTU.carga(RTP.carga());if(!lista())return;clearInterval(relC);RTU.carga(null);RT.pinta();
  if(RT.motivo()!=="carga")return;RT.sigue();if(RUTA.abierta())RT.pausa("dialogo");else RTU.foco()},60)}
/* una partida de otro director (la Brecha): su mapa y su rótulo, sin expedición alrededor */
function partidaDir(f,o){cur=f;X=null;PUERTA(false);RUTA.cierra();RUTA.tira(null);RT.para();MAPA=o.mapa;RTA.despierta();if(typeof SON!=="undefined")SON.partida(o.mapa==="brecha"?{brecha:true}:{mision:0});RTU.rotulo(o.rotulo[0],o.rotulo[1]);arranca(f,null,null,!!o.ayuda);fit()}
const API={fichas:()=>fichas,partida:partidaDir,est:()=>RT.est(),termina(){acabada=true;RT.termina();RTU.ayuda(false)}};
/* ---------- FASE 4 · la expedición por zonas ---------- */
const oroH=()=>real(cur&&cur.src)?(+cur.src.gold||0):0;
/* «Expedición»: encargos = los arrancados del tablón del Filo que se pueden cumplir fuera del Muro; el jugador elige cuáles lleva */
/* LA CAMPAÑA (2026-12-12, Nacho): cada salida por la Puerta es una misión de la campaña I (campana.js). La Puerta ofrece la actual y las superadas;
   al cruzar, la cinemática de entrada (la primera vez entera, después con «Saltar») y la carta de esa misión. Al ganar su final por primera vez,
   la cinemática del final y se abre la siguiente. Caer o volver no mueve la campaña; los héroes de prueba (no reales), tampoco. */
const hayCamp=()=>typeof CAMP!=="undefined";
/* ¿el final fue pleno? En la aldea, los diez vecinos a salvo; en el bosque, el corazón en manos del héroe. Decide la cinemática de salida */
const pleno=u=>!!u&&(u.aldea?RTCM.salvados(u)===RTCM.TOTAL:!!(u.corazon&&u.corazon.estado==="heroe"));
function obras(){const M=CAMP.borrador(PRU.mis),sin=!!PRU.sin;LLEVA=[];
 const va=()=>{if(typeof SON!=="undefined")SON.partida({mision:M.n});X=RTRU.nueva(20261226,M);X.amenaza=PRU.amenaza==null?M.amenaza0:PRU.amenaza;X.prueba=1;if(sin)X.sinAliado=1;juega(X.ruta.nodos.find(n=>n.tipo==="final").id,false);RTU.rotulo(M.final.n,"En obras · no se guarda nada")};
 /* 2026-12-28: en obras también se ve la cinemática de entrada (con #aldea-sin, la de quien llega sin Orwen); no se apunta como vista */
 const id=CAMP.cineInicio(M,!sin);if(id&&typeof INTRO!=="undefined"&&INTRO.GUIONES[id])INTRO.show(id,{saltar:true,directo:true,sigue:true,alFin:va});else va()}
function prepara(){const f=cur,h=f.src,T=(typeof FILO!=="undefined"?FILO.enMision():[]).filter(e=>RTG.ENCARGOS[e.id]);
 const C=hayCamp()?CAMP.get():null,disp=C?CAMP.disponibles(C):[],misiones=disp.map(n=>({n,nombre:CAMP.mision(n).nombre})),mis0=C&&disp.includes(C.mision)?C.mision:disp[disp.length-1]||0;
 const sm=/[?&]semilla=(\d+)/.exec(location.search),solo=fichas.length===1;   /* la semilla ya no está en la hoja: para fijarla, ?semilla=N en la dirección */
 RUTA.preparar({heroe:{nombre:f.nombre,nivel:f.nivel,clase:f.clase},misiones,mision:mis0,encargo:n=>(CAMP.mision(n)||{}).encargo||"",atras:solo?"Volver a Varek’s Hold":"Elegir otro héroe",encargos:T.map(e=>({id:e.id,t:e.t,gr:e.gr,oro:e.oro})),lleva:LLEVA&&T.some(e=>LLEVA.includes(e.id))?RTG.compatibles(LLEVA.filter(id=>T.some(e=>e.id===id))):RTG.compatibles(T.map(e=>e.id)),
  cinto:RTS.cinto(h).filter(Boolean).map(c=>c.n),don:h&&h.arbol&&h.arbol.don||"",semilla:sm?(+sm[1])>>>0:semillaNueva(),
  alCruzar:(s,lleva,mn)=>{LLEVA=lleva.slice();const M=hayCamp()&&mn?CAMP.mision(mn):null;
   const sal=()=>{if(typeof SON!=="undefined")SON.partida({mision:M?M.n:0});X=RTRU.nueva(s,M);X.of=RTB.ruta(h);juega("c0n0",false)};   /* X.of: lo que el árbol del héroe cambia en la carta (Oficio y Bosque de la elfa) */
   if(!M||typeof INTRO==="undefined"){sal();return}
   /* un solo botón (2026-12-27): la cinemática arranca sola (el clic de «Cruzar la Puerta» ya vale para el sonido), se puede saltar siempre y su
      título se va solo. La que es de una sola vez (el contrato de la misión 1) no se repite */
   const C=CAMP.get(),id=CAMP.cineInicio(M,CAMP.conOrwen(C));if(M.cine.unaVez&&CAMP.yaVista(C,id)){sal();return}   /* 2026-12-28: la de entrada puede cambiar si el aliado no viene */
   INTRO.show(id,{saltar:true,directo:true,sigue:true,alFin:()=>{if(real(h)){const C2=CAMP.get();CAMP.vista(C2,id);CAMP.guarda(C2)}sal()}})},alAtras:()=>{if(solo)NAV("hub");else elegir()}})}
const semillaNueva=()=>((Date.now()*2654435761)^Math.floor(Math.random()*4294967296))>>>0;
/* EL ESTRENO (2026-12-27, docs/arranque.md): quien acaba de firmar sale ya hacia la misión 1, sin pergaminos de por medio. EXPED.estrena(h) lo apunta
   y la vista, al abrirse (show), arranca con él */
let ESTR=null;
function directa(h){const f=RTC.ficha(h);f.habil=RTH.lista(f).map(d=>d.n);fichas=[f];cur=f;RTA.despierta();try{RTP.figura(h);RTP.adelanta()}catch(e){}
 const M=hayCamp()?CAMP.mision(1):null;LLEVA=[];if(typeof SON!=="undefined")SON.partida({mision:M?M.n:0});X=RTRU.nueva(semillaNueva(),M);X.of=RTB.ruta(h);juega("c0n0",false)}
function juega(id,rep){PUERTA(false);const n=RTRU.nodo(X.ruta,id),z=RTRU.zona(X,n,rep);NODO=n;REP=!!rep;
 for(let i=RTM.MAPAS.length-1;i>=0;i--)if(/^(zona|ruta)-/.test(RTM.MAPAS[i].id))RTM.MAPAS.splice(i,1);RTM.MAPAS.push(z);MAPA=z.id;
 const num=X.zonas.filter(q=>RTRU.TIPOS[q.tipo].juega).length+1;RUTA.cierra();RT.para();{const Mi=hayCamp()&&X.mis?CAMP.mision(X.mis):null;RTU.rotulo(n.nombre,rep?"Repetición":num===1&&Mi?"Misión "+Mi.n+" · "+Mi.nombre:X.amenaza>0?"Amenaza "+X.amenaza:"");RTU.ajustes({semilla:X.ruta.semilla})}   /* 2026-12-27: sin «Zona 1 · amenaza 0» */
 arranca(cur,e=>RTRU.antes(e,X,n,rep),e=>RTRU.despues(e,X),!X.pos);
 RUTA.tira({tipos:X.camino.map(c=>RTRU.nodo(X.ruta,c).tipo),actual:n.tipo,texto:rep?"Repetición: solo experiencia":"Zona "+(n.col+1)+" de "+X.ruta.cols});fit();
 /* la campaña · Orwen se presenta al empezar la misión 2 (la primera vez entera; después, corta) */
 const M=hayCamp()&&X.mis?CAMP.mision(X.mis):null;if(M&&M.aliado&&n.id==="c0n0"&&!rep&&typeof RTAL!=="undefined"){const C=CAMP.get(),ya=CAMP.yaVista(C,"orwen"),A=RTR.ALIADO[M.aliado];
  RT.pausa("dialogo");RUTA.dialogo({retrato:"img/bosque/orwen.jpg",reserva:"img/ruta/z-bosque.jpg",nombre:A.nombre,quien:"La guía de la Senda",lineas:ya?RTAL.FRASES.presentaCorta:RTAL.FRASES.presenta,
   alSeguir:()=>{if(!ya&&real(cur&&cur.src)){const C2=CAMP.get();CAMP.vista(C2,"orwen");CAMP.guarda(C2)}RUTA.cierra();RT.sigue();RTU.foco()}})}}
/* la zona ha terminado: por la salida (se suma lo ganado y se decide) o cayendo (se cobra según la regla y se acaba) */
function finZona(est){if(!(X&&X.prueba))try{REG.deEst(est,{modo:"zona",mis:X&&X.mis||0,amenaza:X?X.amenaza:0,nodo:NODO&&NODO.tipo||"",fin:est.fin.motivo,dones:est.dones?est.dones.tiene.length:0})}catch(e){}const r=RTO.resumen(est),n=NODO,rep=REP;ult=est;RUTA.tira(null);RTMA.oculta();
 if(est.fin.motivo==="victoria"){const base={};if(!rep&&typeof HERR!=="undefined")try{HERR.botin(base,RTRU.dif(X),r.jefe)}catch(e){}
  const g=RTRU.sale(est,X,n,rep,r,base.mat||{});if(n.tipo==="final"){termina("final");return}
  RUTA.decide({X,nombre:n.nombre,gana:g,rep,alVolver:()=>termina("vuelve"),alSeguir:carta});return}
 const pr=!!est.obj.principal;if(rep||pr)RTRU.sale(est,X,n,rep,r,null,true);else RTRU.cae(est,X,n,rep);termina("cae",{rep,principal:pr})}
function carta(){const C=hayCamp()?CAMP.get():null;RUTA.carta({X,heroe:cur,alPartir:entra,alVolver:()=>termina("vuelve"),leyenda:!!C&&!CAMP.yaVista(C,"carta"),
  alLeyenda:()=>{if(!hayCamp()||!real(cur&&cur.src))return;const C2=CAMP.get();if(CAMP.yaVista(C2,"carta"))return;CAMP.vista(C2,"carta");CAMP.guarda(C2)}})}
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
function termina(motivo,o){o=o||{};const pct=RTRU.cobro(X,Object.assign({motivo},o)),p=cobra(pct),Xf=X,h=cur&&cur.src;X=null;LLEVA=null;RUTA.tira(null);
 /* TRAVESÍAS «hasta tu vuelta» (2026-12-12, Nacho): vuelven al volver de la Puerta, pero solo si la expedición superó al menos una zona */
 if(real(h)&&!Xf.prueba&&typeof TRAV!=="undefined")try{const sup=Xf.zonas.some(z=>!z.cae&&!z.rep&&RTRU.TIPOS[z.tipo]&&RTRU.TIPOS[z.tipo].juega),t=TRAV.puerta(sup);
  if(t.vueltos)p.nota=(p.nota?p.nota+" ":"")+(t.vueltos>1?`Han vuelto ${t.vueltos} barcos al Puerto: lo traído espera en el muelle.`:"Ha vuelto un barco al Puerto: lo traído espera en el muelle.");
  else if(t.pendientes)p.nota=(p.nota?p.nota+" ":"")+"Tu barco aún no ha vuelto: apenas asomasteis la nariz por la Puerta. Hay que superar al menos la primera zona para que la marea cambie."}catch(e){}
 const hoja=()=>RUTA.resumen({motivo,pct,X:Xf,lugar:NODO?NODO.nombre:"",rep:!!o.rep,premio:p,guardaDon:pct===1&&real(h)&&!!h.arbol&&!!(ult&&RTB.premio(ult).guarda),
  alGuardaDon:id=>{if(!real(h)||!h.arbol)return false;h.arbol.don=id;try{hfSave()}catch(e){}return true},
  alHub:()=>NAV("hub"),alOtra:()=>{RUTA.cierra();RT.para();puertaAbre()},alTaberna:()=>{NAV("tab");setTimeout(()=>{try{TAB.levelUps()}catch(e){}},750)}});
 /* la campaña: ganar el final de la misión la da por superada; si era la actual, se abre la siguiente y antes de la hoja se ve su cinemática */
 let cine=null;
 let mas=null;
 if(motivo==="final"&&Xf.mis&&real(h)&&hayCamp()){const C=CAMP.get(),M=CAMP.mision(Xf.mis);if(Xf.mis===2&&ult&&ult.aliado)CAMP.apuntaOrwen(C,!(ult.aliado.rodillas||ult.aliado.tragada));   /* 2026-12-28: para la misión 3 */
   if(CAMP.supera(C,Xf.mis)&&M&&M.cine.fin){cine=CAMP.cineFin(M,pleno(ult));
   /* la crónica por entregas (2026-12-27): al superar una misión por primera vez, su lámina de la crónica cierra la cinemática. Quien vio la crónica entera de antes ya las conoce */
   const cr=typeof INTRO!=="undefined"&&INTRO.cronica?INTRO.cronica(Xf.mis):null;if(cr&&!CAMP.yaVista(C,"m1-inicio")&&!CAMP.yaVista(C,"cron-"+Xf.mis)){CAMP.vista(C,"cron-"+Xf.mis);mas=[cr]}}CAMP.guarda(C)}
 /* misión 2: lo que se salvó, en la hoja de cierre */
 if(ult&&ult.aldea)p.nota=(p.nota?p.nota+" ":"")+"Vecinos salvados: "+RTCM.salvados(ult)+" de "+RTCM.TOTAL+". Tótems rotos: "+ult.aldea.rotos+" de 4.";
 if(motivo==="final"&&ult&&!ult.aldea&&(ult.aliado||ult.corazon)){const L=[];if(ult.aliado)L.push(ult.aliado.rodillas||ult.aliado.tragada?"Orwen no ha salido contigo.":"Orwen Savia ha salido contigo.");if(ult.corazon)L.push(ult.corazon.estado==="heroe"?"Llevas el corazón de raíz.":"El corazón de raíz se ha perdido.");p.nota=(p.nota?p.nota+" ":"")+L.join(" ")}
 /* en obras (#aldea) la cinemática de salida se ve igual, sin apuntar nada */
 if(motivo==="final"&&Xf.prueba&&Xf.mis&&hayCamp()){const Mb=CAMP.borrador(Xf.mis),id=CAMP.cineFin(Mb,pleno(ult));if(id&&typeof INTRO!=="undefined"&&INTRO.GUIONES[id])cine=id}
 if(cine&&typeof INTRO!=="undefined"){INTRO.show(cine,{saltar:true,mas,alFin:()=>{if(!Xf.prueba){const C2=CAMP.get();CAMP.vista(C2,cine);CAMP.guarda(C2)}hoja()}})}
 else hoja();
 if(!Xf.prueba)cierre()}
function build(){const E=el();if(!E||built)return;built=true;
 E.innerHTML='<canvas class="exCv" aria-label="Campo de la expedición"></canvas><div class="exUi"></div>';cv=E.querySelector(".exCv");
 RTU.monta(E.querySelector(".exUi"),{alPausar:()=>RT.pausa("jugador"),alSeguir:()=>RT.sigue(),alSalir:()=>{if(DIR&&DIR.alSalir)DIR.alSalir();else NAV("hub")},alHabil:i=>RT.habil(i),alHabla:conversa,alEje:(x,y)=>RT.palanca(x,y),alAtq:v=>{const e=RT.est();if(e&&e.nuevo){if(v)RT.esquiva()}else RT.ataca(v)},alOpcion:(k,v)=>{if(k==="consejos"){PASOS1.olvida();return}opc[k]=typeof opc[k]==="boolean"?!!v:v;guarda();aplica();if(k==="impacto"&&opc.impacto)RTT.reinicia()},alDon:id=>{const e=RT.est();if(!e||!RTO.elige(e,id))return;RTU.finDon();RTU.vida(e.heroe);if(!DIR)RTU.objetivos(RTO.modelo(e));objN=e.obj.ver;RT.sigue()},alAuto:v=>{opc.auto=v;guarda()},
  alSonido:(on,v,m,a,k)=>{opc.son=on;opc.vol=v;if(m!=null)opc.mus=m;if(a!=null)opc.amb=a;ponSonido();guarda();if(on&&(!k||k==="vol"))RTA.prueba("recoger")}});
 PASOS1.monta({visto:opc.visto,guarda:v=>{opc.visto=v;guarda()}});
 RUTA.monta(E);RTT.monta(cv,E.querySelector(".rtGolpe"));
 aplica();   /* una campanilla, para oír el volumen nuevo */
 /* el minimapa va el PRIMERO de la capa de interfaz (las hojas de pausa y de fin le quedan encima); el mapa grande, el último */
 const U=E.querySelector(".exUi");U.insertAdjacentHTML("afterbegin",'<canvas class="rtMini" hidden role="button" tabindex="-1" aria-label="Minimapa. Pulsa M o pincha para ver el mapa grande"></canvas>');
 U.insertAdjacentHTML("beforeend",'<canvas class="rtMapa" hidden aria-label="Mapa de la zona"></canvas>');mini=U.querySelector(".rtMini");grande=U.querySelector(".rtMapa");
 mini.addEventListener("click",abreMapa);grande.addEventListener("click",cierraMapa);
 /* el canvas se reajusta cuando cambia su tamaño real (ventana, barra de desplazamiento, marco girado del móvil) */
 let rz=0;const re=()=>{clearTimeout(rz);rz=setTimeout(fit,120)};addEventListener("resize",re);if(window.ResizeObserver)new ResizeObserver(re).observe(cv);
 document.addEventListener("keydown",e=>{if(typeof VIEW==="undefined"||VIEW!=="exped"||!RT.activo()||RUTA.abierta())return;
  if(RT.motivo()==="don"){const n=/^(?:Digit|Numpad)([1-5])$/.exec(e.code);if(n&&!e.repeat){e.preventDefault();RTU.donTecla(+n[1])}return}   /* la hoja de dones: 1, 2, 3 y ninguno */
  if(e.code==="KeyM"&&!e.repeat){e.preventDefault();if(RTMA.abierto())cierraMapa();else abreMapa()}
  else if(e.code==="KeyT"&&!e.repeat&&RT.est()&&RT.est().aldea){if(RT.est().aldea.cerca)e.preventDefault();conversa()}
  else if(e.key==="Escape"||e.key==="p"||e.key==="P"){e.preventDefault();alternar()}
  else if(pruebas&&e.code==="KeyH"&&!RT.enPausa())RT.est().orden={horda:RTR.APARICION.tope}
  else if(pruebas&&e.code==="KeyT"&&!RT.enPausa()){RTH.rota(RT.est());RTU.habil(RTH.modelo(RT.est()))}})}
function fit(){const E=el();if(!E||E.hidden||!built)return;RTU.escala(E.clientWidth,E.clientHeight);if(RTD.ajusta(cv))RT.pinta();RTMA.ajusta()}
return{build,fit,dirige(D){DIRP=D||null},
 /* las opciones, también desde el menú del pueblo (cabecera.js): leerlas y cambiar una, como lo hace la pausa */
 opciones:()=>Object.assign({},opc),opcion(k,v){if(k==="consejos"){opc.visto=0;guarda();PASOS1.olvida();return}opc[k]=typeof opc[k]==="boolean"?!!v:v;guarda();try{aplica()}catch(e){}},
 show(){build();RT.para();X=null;DIR=DIRP;DIRP=null;RUTA.cierra();RUTA.tira(null);pruebas=/^#exped/.test(location.hash);
  if(ESTR){const h=ESTR;ESTR=null;RTU.ayuda(false);RTU.auto(opc.auto);RTU.sonido(opc.son,opc.vol,opc.mus,opc.amb);RTU.dev(false);directa(h);requestAnimationFrame(fit);return}
  RTU.ayuda(false);RTU.auto(opc.auto);RTU.sonido(opc.son,opc.vol,opc.mus,opc.amb);
  RTU.dev(pruebas,r=>{const e=RT.est();return(e?e.borrados.length:0)+" Borrados · "+r.ms.toFixed(2)+" ms/paso · H: horda · T: otras habilidades"});
  /* quién puede ir: los héroes de la compañía. Sin ninguno, la Puerta lleva a firmar (estreno.js, 2026-12-27); el héroe de prueba queda solo para
     las puertas de pruebas (#exped, las misiones en obras) y los directores (la Brecha) */
  const L=typeof HS!=="undefined"&&Array.isArray(HS)?HS:[],Lc=typeof TRAV!=="undefined"?L.filter(h=>!TRAV.fuera(h)):L;   /* travesías (2026-12-12): quien está en el mar no sale */
  fichas=(PRU?(L.length?JSON.parse(JSON.stringify(L)):[Object.assign({},RTR.HEROE_PRUEBA,{prof:"Paladín",nivel:6,nvA:5})]):L.length?Lc:[RTR.HEROE_PRUEBA]).map(RTC.ficha);fichas.forEach(f=>{f.habil=RTH.lista(f).map(d=>d.n)});
  if(DIR){RTMA.oculta();RTU.cierra();RTU.objetivos(null);DIR.entra(API)}
  else if(!L.length&&!PRU&&!pruebas&&typeof ESTRENO!=="undefined"){RTMA.oculta();RTU.cierra();RTU.objetivos(null);PUERTA(true);RTU.rotulo("Varek's Hold","La Puerta");ESTRENO.puerta()}
  else{RTU.rotulo("Varek's Hold","La Puerta");puertaAbre()}requestAnimationFrame(fit)},
 /* el estreno: h (un héroe de la compañía) sale ya hacia la misión 1 */
 estrena(h){ESTR=h;if(VIEW==="exped")this.show();else NAV("exped")},
 /* o = {mis, amenaza}: la próxima entrada en la vista abre esa misión en obras; al salir se olvida */
 prueba(o){PRU=o||null},
 leave(){PRU=null;RTA.tapa(1);if(DIR){try{if(DIR.sale)DIR.sale()}catch(e){}DIR=null}PUERTA(false);RT.para();RTMA.oculta();X=null;LLEVA=null;   /* 2026-12-12: la siguiente salida vuelve a llevar todos los encargos */if(built){RUTA.cierra();RUTA.tira(null);RTU.dev(false);RTU.cierra();RTU.objetivos(null)}},
 /* 2026-12-12: el primer botón de la hoja que se vea (las de la Puerta y la carta son de ruta.js, .ru; las del motor, .rtVelo). Antes buscaba .rtHer, que ya no existe */
 focus(){const E=built&&el(),b=E&&(E.querySelector(".ru:not([hidden]) .ruHer")||E.querySelector(".ru:not([hidden]) button:not([disabled])")||E.querySelector(".rtVelo:not([hidden]) button"));if(b)b.focus({preventScroll:true})}};
})();
