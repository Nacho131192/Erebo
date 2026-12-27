/* MOTOR EN TIEMPO REAL · CENIZA MANSA, LA ALDEA DE LOS CALLADOS (campaña, misión 3; 2026-12-26). Diseño: docs/mision-3.md. Todo DE LA CASA y PROVISIONAL.
   PASOS 2, 3 Y 4 DEL DISEÑO: la aldea jugable, con cultistas, vecinos y Pregonero animados (Nacho los aprobó en GIF el 27-12-2026). No está en la campaña: solo se entra con #aldea en la dirección (expedicion.js).
   Aquí va solo la LÓGICA; cómo se ve, en rt-pintura-aldea.js. Solo existe si el mapa trae «aldea».
   DECIDIDO POR NACHO (26-12-2026): la aldea está callada y sin color; cuatro TÓTEMS la mantienen así y al romper cada uno su barrio lo recupera; el
     ojo del estandarte del OFICIANTE se va cerrando mientras borra a un vecino; Orwen nació aquí. El resto es propuesta de Claude que él aprobó.
   · EL MAPA es siempre el mismo (es un pueblo con nombre, no un sitio al azar): cuatro barrios en las esquinas y una plaza cerrada en el centro.
   · TÓTEM: un enemigo más para el héroe (lo ataca solo), pero no se mueve ni pega. Al perder un tercio y dos tercios de su vida llama a los suyos.
     Al romperse: el color sale de él hacia fuera, los cultistas del barrio quedan vendidos un momento, los vecinos se sueltan y llega un don.
     Los tótems que quedan se defienden mejor (GENTE).
   · VECINOS: diez sin nombre (Nacho, 27-12-2026: doce agobiaban) y uno con nombre en cada barrio, que cuenta su trozo de la historia si el jugador
     PULSA HABLAR a su lado (T, el botón que sale sobre él o la palanca derecha del mando); la ventana no salta sola (Nacho, 27-12-2026). El héroe no puede hacerles daño y
     los Borrados no los tocan: solo el Oficiante, y nunca a uno con nombre.
   · OFICIANTE: elige a un vecino, va hasta él, planta el estandarte y lo borra en «borra» segundos. Lo cortan un golpe fuerte, un aturdimiento, el
     quiebre o quitarle mucha vida. Si termina, el vecino se pierde y se vuelve un Errante. Solo empieza con el héroe cerca, para que dé tiempo a llegar.
   · ACÓLITO: pega dos veces seguidas, cada una con su aviso (rt-nuevo.js, aviso.acolito.dos).
   · LA PLAZA se abre con el cuarto tótem y dentro espera EL PREGONERO, el jefe (rt-pregonero.js): se le gana con la nana que cantan los vecinos salvados.
   · Tótem y Oficiante llevan b.portador=1: para el motor es «ni persigue ni ataca, lo mueve otro» (como el portador del corazón).
   est.aldea = {b:[barrios], vec:[vecinos], rotos, color:[{x,y,r,max}], tapa (0 = silencio, 1 = todo se oye), dialogo, ans, plaza, jefe}
   API: RTCM.mapa(id) · inicia(est) · paso(est,dt) · corta(est,e) · objetivo(est,o,cumple) · cuenta(est,o) · flechas(est) · marcas(est) · salvados(est) · CIFRAS */
const RTCM=(()=>{
const TAU=Math.PI*2,CIFRAS={
 borra:7,                      /* segundos que tarda el Oficiante en borrar a un vecino */
 olvida:5,                     /* si lo cortan, lo borrado se recupera a este ritmo (segundos para volver de lleno a nada) */
 cortado:3,descansa:5,         /* lo que tarda en volver a empezar: si lo cortan · si ha terminado con uno */
 quita:.4,                     /* con esta parte de su vida perdida mientras borra, también se corta */
 cerca:950,                    /* solo empieza si el héroe está a menos de esto del vecino */
 puebla:1250,                  /* a esta distancia del tótem aparece la gente del barrio (fuera de la vista) */
 llama:[2,1],                  /* cultistas que llama el tótem a un tercio y dos tercios: 2, y uno más por cada tótem ya roto */
 vendidos:2.6,                 /* segundos que quedan vendidos los cultistas del barrio al romperse su tótem */
 don:2.2,                      /* segundos entre que se rompe y se ofrece el don: antes hay que ver volver el color */
 color:620,                    /* a qué velocidad se extiende el color */
 llora:3.2,anda:128,           /* lo que tarda un vecino en echar a andar al soltarse · a qué velocidad anda */
 guia:215};                    /* la de Anselmo, que va por delante */
/* lo que guarda un barrio según los tótems ya rotos: [acólitos, Borrados, costureras, oficiantes] */
const GENTE=[[3,2,0,1],[4,2,1,1],[4,3,1,2],[5,3,2,2]];
const BARRIOS=[{id:"horno",n:"El horno",x:1320,y:900},{id:"pozo",n:"El pozo",x:4440,y:900},{id:"camposanto",n:"El camposanto",x:4440,y:3420},{id:"viejas",n:"Las casas viejas",x:1320,y:3420}];
const PLAZA={x:2880,y:2160,w:1120,h:860},POZO={x:3140,y:1990,r:42,sienta:[-50,22]};   /* sienta: dónde acaba sentado el Pregonero, respecto al pozo */
/* TEXTOS: propuesta de Claude, de docs/mision-3.md; Nacho los revisa */
const TXT={
 anselmo:["Bajad la voz. No, da igual: no os va a contestar nadie.","Son esos palos. Desde que los clavaron, aquí se les cayó el habla. Hay cuatro, uno en cada barrio.","Yo estaba de camino. A mí no me tocó."],
 toribio:["Pan. Trajeron pan. ¿Sabe usted lo que es que alguien venga con pan ese invierno?","Solo pedían un nombre. Yo les di el de mi hermano.","Dolía menos. Eso es lo que no le perdono a nadie: que dolía menos."],
 iria:["En mi casa hay cinco sillas y somos dos. Nadie sabe de quién son las otras.","Primero la gente les daba los nombres de los muertos. Luego los de las cosas. Cuando quisieron decir que no, ya no les salía la palabra.","Yo cuento las sillas todas las noches. Por si vuelve a faltar una."],
 bram:["Yo grabé cada una de estas piedras. Mire: lisas.","Por la noche sacan cajas de hierro. Una latía.","Yo de lo que late no entiendo. A mí me llega todo cuando ya no."],
 maela:["Buscan a quien sepa la nana entera. Dicen que, mientras alguien la recuerde, algo no termina de apagarse.","Yo la canté cien veces y ese verso siempre estuvo ahí. Se lo juro.","¿Han visto a una niña que cantaba? Se fue al Muro."],
 maelaOrwen:["(Le toca la cara a Orwen con las dos manos.) Ysel. Has tardado.","(Orwen no conoce ese nombre. Pero tararea, y Maela la sigue, y las dos se callan en el mismo verso.)","Es esa la que buscan. La nana entera. Dicen que, mientras alguien la recuerde, algo no termina de apagarse."],
 roto:["En algún sitio, un gallo canta a deshora.","Un perro ladra dos veces, como si preguntara.","Alguien se ríe detrás de una ventana, y se asusta de haberse reído.","Las puertas de la plaza se abren."],
 perdido:"Nadie recuerda quién estaba en esa puerta.",borra:"¡Están borrando a un vecino! Un golpe fuerte lo corta.",borraClasico:"¡Están borrando a un vecino! Ve a por el Oficiante.",llama:"El tótem llama a los suyos.",
 libre:["¿Qué día es?","Mi nombre… ¡Mi nombre!","No me suelte.","¿Cuánto llevo aquí?","Tenía la palabra en la boca.","Había alguien más en casa.","¿Eso era mi voz?","Gracias. Gracias. Gracias.","¿Quién ha barrido la plaza?","Se me había olvidado llorar.","Dígame algo. Lo que sea.","Yo antes silbaba."],
 anselmoBarrio:{horno:"Ese palo de ahí. Yo no me acerco más.",pozo:"El del pozo. Cuidado, que ese mira.",camposanto:"Entre las tumbas. Yo os espero aquí.",viejas:"Aquí vive la vieja Maela. Tratadla bien."}};
/* los de nombre: figura, quién es y dónde está respecto al tótem de su barrio */
const NOMBRES={horno:["toribio","Toribio Horno","El panadero",-235,-150],pozo:["iria","Iria","Nueve años",-225,130],camposanto:["bram","Bram Ledo","El sepulturero",235,-130],viejas:["maela","Maela Cardo","La nodriza",230,-140]};
/* dónde espera Anselmo en cada barrio: junto al camino por el que se llega */
const ANSELMO={horno:[240,335],pozo:[-240,335],camposanto:[-230,-250],viejas:[290,-250]};
/* los sin nombre de cada barrio: figura (1 a 4) y sitio. Tres en los dos barrios de la entrada y dos en los del fondo, que suelen ser los últimos y
   llevan dos Oficiantes */
const GENTES={horno:[[1,250,-190],[3,300,150],[2,-120,285]],pozo:[[2,265,-150],[1,170,280]],camposanto:[[3,-280,-90],[1,-150,265]],viejas:[[4,-270,-120],[2,-190,240],[3,215,225]]};

const TOTAL=Object.values(GENTES).reduce((n,L)=>n+L.length,0),MITAD=8;   /* MITAD: con estos salvados, media recompensa */

/* ---------- el mapa ---------- */
/* casas y cosas de cada barrio, respecto a su tótem. Una casa es un muro con el nombre de su lámina; lo demás, [x, y, radio, pieza] */
const PLANO={
 horno:{casas:[[-560,-430,"casa-paja-1"],[-250,-600,"casa-adobe-1"],[330,-590,"casa-dos-plantas-1"],[640,-330,"casa-paja-3"],[-700,-70,"casa-adobe-2"],[-640,330,"casa-dos-plantas-2"],[-240,560,"casa-paja-2"],[640,420,"casa-adobe-3"]],
  cosas:[[20,-390,60,"herreria"],[200,-400,30,"lena"],[-170,-400,24,"barriles"],[430,-120,44,"puesto"],[-430,60,32,"heno"],[-420,250,30,"tinajas"],[430,300,36,"tendedero-1"],[60,520,30,"cerca"]]},
 pozo:{casas:[[-640,-400,"casa-dos-plantas-3"],[-300,-600,"casa-paja-2"],[260,-610,"casa-adobe-2"],[600,-440,"casa-paja-1"],[720,-40,"casa-dos-plantas-1"],[640,380,"casa-adobe-1"],[-660,360,"casa-paja-3"]],
  cosas:[[150,-330,34,"pozo-pueblo"],[-430,-150,45,"huerto-pueblo-1"],[430,120,45,"huerto-pueblo-3"],[-420,240,30,"cerca"],[400,-250,24,"barriles"],[-120,470,28,"seto-1"],[330,460,30,"tinajas"],[-380,-420,22,"arbol-otono"]]},
 camposanto:{casas:[[-700,-380,"casa-adobe-3"],[-690,300,"casa-paja-2"],[-330,620,"casa-dos-plantas-3"]],
  cosas:[[60,-520,75,"capilla"],[430,-420,65,"mausoleo"],[-330,-380,30,"lapidas"],[-420,-160,30,"lapidas"],[400,-90,30,"lapidas"],[470,130,30,"lapidas"],[-400,130,30,"lapidas"],[60,420,30,"lapidas"],[260,480,30,"lapidas"],
   [-90,-330,18,"farol-piedra"],[610,-180,28,"arbol-retorcido"],[560,420,28,"arbol-retorcido"],[-180,470,28,"verja"],[-560,-20,28,"verja"]]},
 viejas:{casas:[[-520,-470,"casa-adobe-1"],[-200,-590,"casa-dos-plantas-2"],[250,-560,"casa-paja-1"],[-690,-140,"casa-paja-3"],[-650,280,"casa-adobe-2"],[-330,520,"casa-dos-plantas-1"],[120,570,"casa-adobe-3"],[540,430,"casa-paja-2"]],
  cosas:[[60,-380,36,"tendedero-2"],[430,-330,45,"huerto-pueblo-2"],[-430,60,30,"lena"],[440,60,24,"barriles"],[-400,-300,30,"cerca"],[400,250,30,"tinajas"],[-110,410,28,"seto-2"]]}};
function mapa(id){const m={id:id||"ruta-ceniza-mansa",nombre:"Ceniza Mansa",lema:"",ruptura:"muro",tam:[5760,4320],muros:[],obstaculos:[],objetivos:[],apariciones:[],oleadas:[],cofres:[],encargos:{},caminos:[],guardias:[],jefe:null,aldea:1,
  inicio:[270,2160],salida:{x:230,y:2330,r:85,texto:"Vuelve al carro de Anselmo"}};
 const casa=(x,y,k)=>m.muros.push([Math.round(x-80),Math.round(y-55),160,110,k]),cosa=(x,y,r,k,asp)=>m.obstaculos.push({x:Math.round(x),y:Math.round(y),r,asp:asp||"roca",pieza:k});
 for(const b of BARRIOS){const P=PLANO[b.id];for(const c of P.casas)casa(b.x+c[0],b.y+c[1],c[2]);for(const c of P.cosas)cosa(b.x+c[0],b.y+c[1],c[2],c[3])}
 /* la plaza: muro de piedra y dos puertas cerradas con barricadas (el quinto dato dice la lámina; el sexto, que es una puerta) */
 const x0=PLAZA.x-PLAZA.w/2,y0=PLAZA.y-PLAZA.h/2,x1=x0+PLAZA.w,y1=y0+PLAZA.h,g=100;
 for(const y of[y0,y1-40]){m.muros.push([x0,y,PLAZA.w/2-g,40],[PLAZA.x+g,y,PLAZA.w/2-g,40],[PLAZA.x-g,y,g*2,40,"barricada","puerta"])}
 m.muros.push([x0,y0,40,PLAZA.h],[x1-40,y0,40,PLAZA.h]);
 cosa(x0+110,y0+120,24,"barriles");cosa(x1-120,y0+130,44,"puesto");cosa(x0+130,y1-130,44,"puesto");cosa(x1-110,y1-130,30,"tinajas");cosa(POZO.x,POZO.y,POZO.r,"pozo");
 /* la entrada: el camino, el carro de Anselmo y las primeras casas */
 cosa(430,1960,44,"carreta");casa(900,1900,"casa-paja-2");casa(1250,2470,"casa-adobe-1");casa(1680,1830,"casa-dos-plantas-3");cosa(720,2420,30,"cerca");cosa(1080,2330,32,"heno");cosa(1500,2300,30,"lena");cosa(1500,1960,24,"barriles");
 /* calles entre barrios */
 casa(2460,900,"casa-adobe-3");casa(2900,760,"casa-paja-1");casa(3330,920,"casa-dos-plantas-2");cosa(2700,1080,30,"tinajas");cosa(3130,1090,30,"cerca");
 casa(2470,3400,"casa-dos-plantas-3");casa(2900,3560,"casa-adobe-2");casa(3340,3390,"casa-paja-3");cosa(2690,3250,44,"carro-volcado");cosa(3120,3250,24,"barriles");
 casa(4330,1900,"casa-adobe-2");casa(4700,2380,"casa-paja-2");casa(5180,1960,"casa-dos-plantas-1");cosa(4520,2230,36,"tendedero-3");cosa(5000,2160,30,"heno");cosa(4180,2420,30,"cerca");
 const R=[[2080,2160],[2120,1560],[2880,1450],[3640,1560],[3690,2160],[3640,2760],[2880,2870],[2120,2760],[2080,2160]],V=(...p)=>m.caminos.push({w:150,p:suave(p)});
 V([0,2160],[600,2170],[1300,2140],[2080,2160]);V(...R);V(R[1],[1760,1230],[1320,1010]);V(R[3],[4000,1230],[4440,1010]);V(R[5],[4000,3090],[4440,3310]);V(R[7],[1760,3090],[1320,3310]);V([2880,1450],[2880,1690]);V([2880,2870],[2880,2630]);V(R[4],[4400,2120],[5760,2170]);
 /* árboles y matas donde quede sitio: siempre los mismos */
 const az=RTG.azarDe(7741),L=[["arbol-otono",24],["arbol-otono",24],["arbol-seco",22],["pino",20],["matorral",26],["arbusto",28],["tocon",24],["roca-musgo",30]],
  aCam=(x,y)=>{let d=1e9;for(const c of m.caminos)for(const p of c.p)d=Math.min(d,Math.hypot(p[0]-x,p[1]-y));return d};
 for(let i=0,n=0;i<900&&n<72;i++){const x=70+az()*(m.tam[0]-140),y=70+az()*(m.tam[1]-140),q=L[Math.floor(az()*L.length)];
  if(aCam(x,y)<190||BARRIOS.some(b=>Math.hypot(b.x-x,b.y-y)<560)||Math.abs(x-PLAZA.x)<PLAZA.w/2+140&&Math.abs(y-PLAZA.y)<PLAZA.h/2+140||m.obstaculos.some(o=>Math.hypot(o.x-x,o.y-y)<o.r+q[1]+95)||m.muros.some(w=>x>w[0]-130&&x<w[0]+w[2]+130&&y>w[1]-130&&y<w[1]+w[3]+150))continue;cosa(x,y,q[1],q[0]);n++}
 /* suelos: uno por barrio, y las calles de rastrojo */
 const T=["rastrojo","tierra","prado","hojarasca","grava","adoquin"],c=[];for(let j=0;j<9;j++)for(let i=0;i<12;i++){const x=(i+.5)*480,y=(j+.5)*480;let v=0;BARRIOS.forEach((b,k)=>{if(Math.hypot(b.x-x,b.y-y)<900)v=k+1});if(Math.abs(x-PLAZA.x)<620&&Math.abs(y-PLAZA.y)<500)v=5;c.push(v)}
 m.suelo={celda:480,cols:12,filas:9,tipos:T,c,ambiente:"Ceniza Mansa"};
 m.barrios=BARRIOS.map(b=>({tema:"cm-"+b.id,celda:[b.x/480-.5,b.y/480-.5]})).concat({tema:"cm-plaza",celda:[5.5,4]},{tema:"cm-entrada",celda:[1,4]});
 m.cofres=[[5480,620],[5420,3900],[330,3760],[300,560],[2880,330],[5450,2420]];
 m.objetivos=[{id:"totems",mision:"principal",tipo:"totems",n:4,texto:"Rompe los tótems del Culto"},{id:"plaza",mision:"principal",tipo:"plaza",tras:"totems",texto:"Haz callar al Pregonero"},
  {id:"vecinos",mision:"secundaria",tipo:"vecinos",n:TOTAL,texto:"Que no se pierda ningún vecino"}];
 m.oleadas=[{t:45,cada:34,n:2,crece:.5,donde:"alrededor",mezcla:{errante:4,acechador:2,acolito:3}}];
 return m}
/* un camino con las esquinas suavizadas y un punto cada poco (lo usan el dibujo y la distancia de los árboles) */
function suave(p){for(let r=0;r<2;r++){const q=[p[0]];for(let n=0;n<p.length-1;n++){const a=p[n],b=p[n+1];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p[p.length-1]);p=q}
 const o=[p[0]];for(let n=1;n<p.length;n++){const a=o[o.length-1],b=p[n],d=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.ceil(d/160));for(let i=1;i<=k;i++)o.push([Math.round(a[0]+(b[0]-a[0])*i/k),Math.round(a[1]+(b[1]-a[1])*i/k)])}return o}

/* ---------- arranque ---------- */
const avisa=(est,txt)=>{est.aviso={txt,n:est.n}},cambia=est=>{if(est.obj)est.obj.ver++};
const callados=A=>A.vec.filter(v=>!v.nombre);
const salvados=est=>callados(est.aldea).filter(v=>v.estado!=="perdido").length;
function inicia(est){est.aldea=null;const m=est.mapa;if(!m||!m.aldea)return;const A=est.aldea={b:[],vec:[],rotos:0,color:[],tapa:0,dialogo:null,cerca:null,plaza:0,jefe:null,donT:0,avisado:0,ans:{x:430,y:2100,b:-1,globo:null,via:null,vx:0,vy:0},sitios:0};
 BARRIOS.forEach((B,i)=>{const e=RTI.crea(est,"totem",B.x,B.y);if(e){e.nace=e.brote=0;e.portador=1;e.enc="totem";e.barrio=i;e.x0=B.x;e.y0=B.y}
  A.b.push({id:B.id,n:B.n,x:B.x,y:B.y,totem:e,roto:0,gente:0,grupo:-1,llamadas:0});
  const N=NOMBRES[B.id];A.vec.push({fig:N[0],nombre:N[1],quien:N[2],b:i,x:B.x+N[3],y:B.y+N[4],estado:"callado",prog:0,hablado:0,globo:null,via:null,vx:0,vy:0});
  for(const q of GENTES[B.id])A.vec.push({fig:"vecino-"+q[0],b:i,x:B.x+q[1],y:B.y+q[2],estado:"callado",prog:0,globo:null,via:null,vx:0,vy:0})});
 A.dialogo={fig:"anselmo",nombre:"Anselmo Rueda",quien:"El carretero",lineas:TXT.anselmo}}
/* la gente del barrio, dormida, cuando el héroe se acerca (aún no se ve) */
function puebla(est,i){const A=est.aldea,b=A.b[i],G=GENTE[Math.min(3,A.rotos)],L=[],az=est.azar,tipos=[];b.gente=1;
 for(let k=0;k<G[0];k++)tipos.push("acolito");for(let k=0;k<G[1];k++)tipos.push("errante");for(let k=0;k<G[2];k++)tipos.push("costurera");for(let k=0;k<G[3];k++)tipos.push("oficiante");
 b.grupo=est.ia.gu.length;
 tipos.forEach((t,k)=>{let p=null;for(let j=0;j<30&&!p;j++){const a=k/tipos.length*TAU+az()*.5,d=120+az()*(170+j*6),x=b.x+Math.cos(a)*d,y=b.y+Math.sin(a)*d;if(RTI.libre(est,x,y))p=[x,y]}
  if(!p)return;const e=RTI.crea(est,t,p[0],p[1]);if(!e)return;e.nace=e.brote=0;e.llamado=1;e.barrio=i;if(t==="oficiante"){e.portador=1;e.of={fase:0,v:null,t:.8+az()*1.5}}else{e.dormido=1;e.grupo=b.grupo;L.push(e)}});
 est.ia.gu.push({L,dormido:1,t:0})}

/* ---------- el Oficiante ---------- */
const suelta=(e,seg)=>{const o=e.of;if(o.v){if(o.v.of===e)o.v.of=null;if(o.v.estado==="borrando")o.v.estado="callado"}o.v=null;o.fase=3;o.t=seg};
/* lo cortan: golpe fuerte (rt-nuevo.js), aturdido, vendido o mucha vida perdida */
function corta(est,e){if(!est.aldea||!e.of||e.of.fase!==2)return;suelta(e,CIFRAS.cortado);e.of.corte=est.t;RTC.texto(est,e.x,e.y-e.r-40,"¡Cortado!","hab",1);RTC.son(est,"choca",e.x,e.y);est.aldea.cortes=(est.aldea.cortes||0)+1}
function oficiante(est,e,dt){const A=est.aldea,o=e.of,h=est.heroe;if(e.nace>0||e.muerto)return;
 if(RTS.quieto(e)||e.roto>0){if(o.fase===2)corta(est,e);else if(o.fase===1)suelta(e,1);return}
 const G=est.ia.gu[A.b[e.barrio].grupo],alerta=!G||!G.dormido||Math.hypot(h.x-e.x,h.y-e.y)<560;
 const anda=(x,y)=>{const dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy)||1,v=Math.min(e.vel*Math.max(0,RTS.velB(est,e)),d/dt),px=e.x,py=e.y;e.x+=dx/d*v*dt;e.y+=dy/d*v*dt;RTM.choca(est,e);e.vx=(e.x-px)/dt;e.vy=(e.y-py)/dt;e.ang=Math.atan2(dy,dx);return d};
 if(o.fase===3){e.vx=e.vy=0;if((o.t-=dt)<=0){o.fase=0;o.t=0}return}
 if(o.fase===0){e.vx=e.vy=0;if((o.t-=dt)>0||!alerta||A.b[e.barrio].roto)return;let mj=null,md=1e9;
  for(const v of callados(A)){if(v.b!==e.barrio||v.estado!=="callado"||v.of||Math.hypot(v.x-h.x,v.y-h.y)>CIFRAS.cerca)continue;const d=Math.hypot(v.x-e.x,v.y-e.y);if(d<md){md=d;mj=v}}
  if(!mj){o.t=.5;return}o.v=mj;mj.of=e;o.fase=1;o.t=0;
  /* se planta a su lado, no detrás ni delante: así se ven los dos y el ojo no le tapa. Por el lado que le pille más cerca, si se puede */
  const l=e.x>=mj.x?1:-1;o.p=[l,-l].map(k=>[mj.x+k*78,mj.y+5]).find(p=>RTI.libre(est,p[0],p[1]))||[mj.x+l*60,mj.y+40];return}
 const v=o.v;if(!v||v.estado==="libre"||v.estado==="perdido"){suelta(e,1);return}
 if(o.fase===1){o.t+=dt;const d=anda(o.p[0],o.p[1]);
  if(d<14||o.t>4&&Math.hypot(e.x-v.x,e.y-v.y)<300){o.fase=2;o.t=0;o.hp=e.hp;e.vx=e.vy=0;v.estado="borrando";RTC.son(est,"aviso",e.x,e.y);if(!A.avisado){A.avisado=1;avisa(est,est.nuevo?TXT.borra:TXT.borraClasico)}}
  else if(o.t>7)suelta(e,1);return}
 /* borrando */
 e.vx=e.vy=0;e.ang=Math.atan2(v.y-e.y,v.x-e.x);if(e.hp<=o.hp-e.hpMax*CIFRAS.quita){corta(est,e);return}
 v.prog=Math.min(1,v.prog+dt/CIFRAS.borra);if(v.prog<1)return;
 v.estado="perdido";v.of=null;v.tPerdido=est.t;o.v=null;o.fase=3;o.t=CIFRAS.descansa;avisa(est,TXT.perdido);RTC.son(est,"deshace",v.x,v.y);RTC.fx(est,{tipo:"estallido",x:v.x,y:v.y,r:70,sem:est.n,v:1,dura:.6});
 const s=[est.sinTiradores,est.sinEspeciales];est.sinTiradores=est.sinEspeciales=1;const b=RTI.crea(est,"errante",v.x,v.y);[est.sinTiradores,est.sinEspeciales]=s;if(b)b.llamado=1;cambia(est)}   /* siempre un Errante: era una persona */

/* ---------- se rompe un tótem ---------- */
function rompe(est,i){const A=est.aldea,b=A.b[i];b.roto=1;b.tRoto=est.t;A.rotos++;A.color.push({x:b.x,y:b.y,r:0,max:A.rotos>=4?7000:1500});if(A.rotos<A.b.length)A.donT=CIFRAS.don;avisa(est,TXT.roto[A.rotos-1]);RTC.son(est,"jefeIdo",b.x,b.y);cambia(est);
 RTC.fx(est,{tipo:"onda",x:b.x,y:b.y,r:520,tono:"#c9973a",m:560,v:1,dura:1.1});RTC.fx(est,{tipo:"estallido",x:b.x,y:b.y,r:150,sem:i,v:1,dura:.7});
 for(const e of est.borrados){if(e.muerto||e.jefe||e.nace>0||Math.hypot(e.x-b.x,e.y-b.y)>900||e.tipo==="totem")continue;if(e.dormido)RTI.despierta(est,e.grupo);if(est.nuevo){e.marcas=0;e.roto=e.rotoDe=CIFRAS.vendidos;e.prep=0;e.av=null}}
 if(est.avisos)est.avisos=est.avisos.filter(a=>!a.de||!(a.de.roto>0));
 let n=0;for(const v of A.vec)if(v.b===i&&v.estado!=="perdido"){v.estado="libre";v.prog=0;v.of=null;if(!v.nombre)v.globo={txt:TXT.libre[(i*3+n++)%TXT.libre.length],t:est.t+.6+n*.8,dura:3.4}}
 if(A.rotos>=A.b.length)abre(est)}
/* la plaza: fuera las dos barricadas, y el que la guarda */
function abre(est){const A=est.aldea,m=est.mapa;A.plaza=1;m.muros=m.muros.filter(w=>w[5]!=="puerta");RTM.rehaz(est);RTI.rehaz(est);
 for(const y of[PLAZA.y-PLAZA.h/2+20,PLAZA.y+PLAZA.h/2-20])RTC.fx(est,{tipo:"estallido",x:PLAZA.x,y,r:130,sem:y,v:1,dura:.7});
 A.jefe=RTPR.pon(est,PLAZA.x,PLAZA.y,[POZO.x+POZO.sienta[0],POZO.y+POZO.sienta[1]]);est.jefe.grupo=est.ia.gu.length;
 const L=[];for(const[x,y]of[[-190,70],[190,90]]){const e=RTI.crea(est,"acolito",PLAZA.x+x,PLAZA.y+y);if(e){e.nace=e.brote=0;e.dormido=1;e.llamado=1;L.push(e)}}for(const e of L)e.grupo=est.ia.gu.length;est.ia.gu.push({L,dormido:1,t:0})}

/* ---------- un paso ---------- */
/* andar por un camino ya buscado (RTI.camino): v.via se va gastando */
function anda(v,vel,dt){const p=v.via[0],dx=p[0]-v.x,dy=p[1]-v.y,d=Math.hypot(dx,dy),s=vel*dt;if(d<=s){v.x=p[0];v.y=p[1];v.via.shift();if(!v.via.length){v.via=null;v.vx=v.vy=0}return}v.vx=dx/d*vel;v.vy=dy/d*vel;v.x+=v.vx*dt;v.y+=v.vy*dt}
const va=(est,S,x,y)=>{const L=RTI.camino(est,S.x,S.y,x,y);S.fin=[x,y];if(L.length)S.via=L;else{S.x=x;S.y=y;S.via=null}};
/* el jugador ha pulsado hablar. Se puede repetir las veces que quiera. Devuelve si había con quién */
function conversa(est){const A=est.aldea,v=A&&A.cerca;if(!v||A.dialogo||est.fin)return false;const O=v.fig==="maela"&&est.aliado&&est.aliado.id==="orwen";if(!v.hablado){v.hablado=1;cambia(est)}A.dialogo={fig:v.fig,nombre:v.nombre,quien:v.quien,lineas:TXT[O?"maelaOrwen":v.fig]};return true}
function paso(est,dt){const A=est.aldea;if(!A||est.fin)return;const h=est.heroe;
 A.tapa+=(A.rotos/A.b.length-A.tapa)*(1-Math.exp(-dt*1.2));
 for(const c of A.color)if(c.r<c.max)c.r=Math.min(c.max,c.r+CIFRAS.color*(c.max>3000?2.2:1)*dt);
 if(A.donT>0&&(A.donT-=dt)<=0&&est.dones)est.dones.cola++;
 A.b.forEach((b,i)=>{const T=b.totem;if(b.roto)return;if(!b.gente&&Math.hypot(h.x-b.x,h.y-b.y)<CIFRAS.puebla)puebla(est,i);if(!T)return;
  if(T.muerto){rompe(est,i);return}T.x=T.x0;T.y=T.y0;T.vx=T.vy=0;if(T.roto>0)T.roto=0;T.marcas=0;
  if(T.hp<T.hpMax&&b.grupo>=0)RTI.despierta(est,b.grupo);
  const u=T.hp<=T.hpMax/3?2:T.hp<=T.hpMax*2/3?1:0;while(b.llamadas<u){b.llamadas++;avisa(est,TXT.llama);RTC.son(est,"canto",T.x,T.y);RTI.suelta(est,{mezcla:{acolito:3,errante:2}},CIFRAS.llama[0]+CIFRAS.llama[1]*A.rotos,"alrededor")}});
 for(const e of est.borrados)if(e.of){if(e.muerto){if(e.of.v)suelta(e,9)}else oficiante(est,e,dt)}
 for(const v of A.vec){if(v.estado==="callado"&&v.prog>0)v.prog=Math.max(0,v.prog-dt/CIFRAS.olvida);
  /* con la plaza abierta, los salvados van andando hasta ella (si aún tienen algo que contar, esperan). A quien nadie mira, se le da por llegado */
  if(v.estado==="libre"&&A.plaza&&!(v.nombre&&!v.hablado)&&est.t-A.b[v.b].tRoto>CIFRAS.llora){const L=A.sitios++,s=[PLAZA.x+(L%2?1:-1)*(430-(L>>1)%2*70),PLAZA.y-250+(L>>1)*66];v.estado="plaza";if(RTI.aLaVista(est,v.x,v.y))v.via=RTI.camino(est,v.x,v.y,s[0],s[1]);if(!v.via||!v.via.length){v.via=null;[v.x,v.y]=s}v.sitio=s}
  if(v.via){anda(v,CIFRAS.anda,dt);if(v.via&&!RTI.aLaVista(est,v.x,v.y)&&!RTI.aLaVista(est,v.sitio[0],v.sitio[1])){v.via=null;v.vx=v.vy=0;[v.x,v.y]=v.sitio}}}
 /* con quién se puede hablar ahora mismo: el más cercano de los que ya tienen voz */
 A.cerca=null;let dc=130;for(const v of A.vec)if(v.nombre&&(v.estado==="libre"||v.estado==="plaza")&&!v.via){const d=Math.hypot(v.x-h.x,v.y-h.y);if(d<dc){dc=d;A.cerca=v}}
 /* Anselmo: va andando a la entrada del barrio más cercano que siga en pie, y espera. Ningún enemigo le hace caso, pase por donde pase */
 let mj=-1,md=1500;A.b.forEach((b,i)=>{if(b.roto)return;const d=Math.hypot(h.x-b.x,h.y-b.y);if(d<md){md=d;mj=i}});const S=A.ans;
 if(mj>=0&&S.b!==mj){const b=A.b[mj],[ax,ay]=ANSELMO[b.id],x=b.x+ax,y=b.y+ay;S.b=mj;S.dicho=0;va(est,S,x,y)}
 else if(A.obj&&A.obj.salida&&A.obj.salida.activa){if(S.b!==9){S.b=9;va(est,S,430,2100)}}
 else if(A.plaza&&S.b!==8){S.b=8;const l=h.y<PLAZA.y?-1:1;va(est,S,PLAZA.x+230,PLAZA.y+l*(PLAZA.h/2-95))}   /* con la plaza abierta entra también, y se queda junto a la puerta */
 if(S.via){anda(S,CIFRAS.guia,dt);if(S.via&&Math.hypot(S.x-h.x,S.y-h.y)>1500&&!RTI.aLaVista(est,S.fin[0],S.fin[1])){S.via=null;S.vx=S.vy=0;[S.x,S.y]=S.fin}}
 if(S.b>=0&&S.b<4&&!S.via&&!S.dicho&&Math.hypot(S.x-h.x,S.y-h.y)<330){S.dicho=1;S.globo={txt:TXT.anselmoBarrio[A.b[S.b].id],t:est.t,dura:4}}}

/* ---------- objetivos, flechas y mapa (rt-objetivos.js, rt-pintura.js, rt-mapa.js) ---------- */
function objetivo(est,o,cumple){const A=est.aldea;if(!A)return;const O=est.obj;A.obj=O;
 if(o.d.tipo==="totems"){if(o.prog!==A.rotos){o.prog=A.rotos;O.ver++}if(o.prog>=o.d.n)cumple(est,o)}
 else if(o.d.tipo==="plaza"){const f=est.jefe&&est.jefe.fin;if(A.jefe&&A.jefe.muerto&&(!f||f.fase>0))cumple(est,o)}   /* cuando cae de rodillas: antes, que se le vea abrir la boca */
 else if(o.d.tipo==="vecinos"){const n=salvados(est);if(n!==o.prog){o.prog=n;O.ver++}}}
const cuenta=o=>o.d.tipo==="plaza"?"":o.prog+" de "+o.d.n;
/* al cruzar la salida: todos, la recompensa entera; con MITAD o más, la mitad */
function cierra(est,o){const n=salvados(est);o.prog=n;if(n>=o.d.n)o.estado="hecho";else if(n>=MITAD)o.medio=1}
/* [x, y, clase]: 1 grande, 0 roja (con prisa), 2 violeta */
function flechas(est){const A=est.aldea,L=[],h=est.heroe;let mj=null,md=1e9;for(const b of A.b)if(!b.roto){const d=Math.hypot(b.x-h.x,b.y-h.y);if(d<md){md=d;mj=b}}
 if(mj)L.push([mj.x,mj.y,1]);if(A.jefe&&!A.jefe.muerto)L.push([A.jefe.x,A.jefe.y,1]);for(const v of A.vec){if(v.estado==="borrando")L.push([v.x,v.y,0]);if(v.nombre&&v.estado==="libre"&&!v.hablado)L.push([v.x,v.y,2])}return L}
function marcas(est){const A=est.aldea,L=[];for(const b of A.b)if(!b.roto)L.push([b.x,b.y,"estandarte"]);if(A.jefe&&!A.jefe.muerto)L.push([A.jefe.x,A.jefe.y,"templo"]);for(const v of A.vec){if(v.estado==="borrando")L.push([v.x,v.y,"encargo"]);if(v.nombre&&v.estado==="libre"&&!v.hablado)L.push([v.x,v.y,"punto"])}return L}
return{CIFRAS,GENTE,POZO,TOTAL,MITAD,conversa,BARRIOS,PLAZA,TXT,mapa,inicia,paso,corta,objetivo,cuenta,cierra,flechas,marcas,salvados};
})();
