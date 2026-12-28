/* LA CAMPAÑA POR LA PUERTA (2026-12-12). Diseño: docs/superpowers/specs/2026-12-12-campana-puerta-design.md · plan: docs/superpowers/plans/2026-12-12-campana-puerta-m1.md
   Todo es regla DE LA CASA y las cifras son PROVISIONALES.
   Cada salida por la Puerta es una misión de la campaña I. El avance es DE LA COMPAÑÍA (Nacho), no de cada héroe: lo juega cualquier héroe.
   Se guarda dentro de la vigilia (VIGN.get().campana → «psn-vigilia-v1» y la tabla vigilias de Supabase); si el navegador y la nube no coinciden,
   manda el avance mayor y se juntan las cinemáticas vistas (vigilia-nube.js, bajar()).
   Caer o volver al hub no hace avanzar. Repetir una misión superada no cambia la actual ni obliga a ver cinemáticas.
   Mientras no existan las misiones 3-6, al acabar la última escrita no se enseña nada especial (Nacho): la Puerta ofrece las superadas.
   Estado: {mision, superadas:[n], vistas:{idCinematica:1}}
   API: CAMP.MISIONES · nuevo() · lee(x) · mezcla(a,b) · disponibles(C) · supera(C,n) · vista(C,id) · yaVista(C,id) · mision(n) · get() · guarda(C) */
const CAMP=(()=>{
/* ambientes: la ambientación de cada columna de la carta (0 = entrada … última = final), del verde al gris (Nacho).
   amenaza0: grado de amenaza con el que empieza (cada misión, uno más que la anterior). final: el nodo de la misión (rt-ruta.js). */
const MISIONES=[
 {n:1,nombre:"El pueblo vacío",encargo:"Llega al pueblo del norte, encuentra el diario y vuelve para contarlo.",   /* encargo (2026-12-27, arranque): lo que dice la hoja de expedición */
  final:{id:"pueblo",n:"El pueblo sin nombre",img:"z-aldea",obj:"Encuentra el diario y haz que el Heraldo del Umbral se desvanezca",ene:"El Heraldo del Umbral",temas:["pueblo"]},
  ambientes:["verde","verde","verde-otono","otono","otono-apagado","sombria"],amenaza0:0,cine:{inicio:"contrato",unaVez:true,fin:"m1-fin"}},   /* unaVez (2026-12-27, arranque): el contrato no se repite en cada salida */
 /* MISIÓN 2 (2026-12-12; diseño §8, plan docs/superpowers/plans/2026-12-12-campana-puerta-m2.md): bosque de verdad en todas las columnas (temas),
    Orwen Savia en todas las zonas (aliado), el Olvido negro en el final. textos: lo que dicen el estandarte y el templo en el bosque */
 {n:2,nombre:"El camino de las raíces",encargo:"Sigue el camino del diario por el bosque de Eryn y recupera el diario de los cartógrafos.",
  final:{id:"bosque",n:"El bosque del Olvido",img:"z-bosque",obj:"Recupera el diario de los cartógrafos y sal antes de que el Olvido te alcance",ene:"El portador del corazón y su escolta",temas:["bosque"]},
  temas:["bosque"],ambientes:["verde","verde","verde-otono","otono","otono-apagado","sombria"],amenaza0:1,aliado:"orwen",
  /* los enemigos de la misión (tarea 7): sustituyen a la mezcla de siempre en oleadas, guardias y objetivos */
  enemigos:{errante:4,acechador:2,capataz:1,cartografo:3,"bestia-raiz":1},
  textos:{estandarte:"Arranca el estandarte del Culto del claro",templo:"Resiste junto al tótem del Culto"},estandarte:"estandarte-culto",cine:{inicio:"m2-inicio",fin:"m2-fin",finSin:"m2-fin-sin"}}];   /* finSin: si no se salvó el corazón */
/* EN OBRAS: misiones que se pueden probar pero que la Puerta todavía no ofrece. Para estrenar una, se pasa a MISIONES.
   La 3 (docs/mision-3.md): de momento solo su final, la aldea; se entra con #aldea en la dirección (expedicion.js) */
const BORRADORES=[{n:3,nombre:"La aldea de los callados",final:{id:"aldea",n:"Ceniza Mansa",img:"z-aldea",obj:"Rompe los tótems, haz callar al Pregonero y que no se pierda ningún vecino",ene:"El Culto del Umbral"},
  ambientes:["verde-otono","otono","otono","otono-apagado","otono-apagado","sombria"],amenaza0:2,aliado:"orwen",cine:{inicio:"m3-inicio",inicioSin:"m3-inicio-sin",fin:"m3-fin",finSin:"m3-fin-sin"}}];   /* inicioSin: si Orwen no va · finSin: si se perdió algún vecino */
const mision=n=>MISIONES.find(m=>m.n===n)||null,borrador=n=>BORRADORES.find(m=>m.n===n)||null;
function nuevo(){return{mision:1,superadas:[],vistas:{}}}   /* y, cuando se sabe, orwen: 1 si salió contigo del bosque (misión 2), 0 si no */
/* normaliza lo guardado; lo que no valga vuelve al principio */
function lee(x){const o=x&&typeof x==="object"&&!Array.isArray(x)?x:null,C=nuevo();if(!o)return C;
 const m=Math.floor(+o.mision);if(!(m>=1)||!Array.isArray(o.superadas))return C;
 C.mision=m;C.superadas=[...new Set(o.superadas.map(v=>Math.floor(+v)).filter(v=>v>=1))].sort((a,b)=>a-b);
 if(o.vistas&&typeof o.vistas==="object"&&!Array.isArray(o.vistas))for(const k in o.vistas)if(o.vistas[k])C.vistas[k]=1;
 if(o.orwen===0||o.orwen===1)C.orwen=o.orwen;
 return C}
/* navegador y nube: manda la misión mayor; superadas y vistas se juntan */
function mezcla(a,b){const A=lee(a),B=lee(b),C=nuevo();C.mision=Math.max(A.mision,B.mision);
 C.superadas=[...new Set(A.superadas.concat(B.superadas))].sort((x,y)=>x-y);C.vistas=Object.assign({},A.vistas,B.vistas);
 if(A.orwen!=null||B.orwen!=null)C.orwen=Math.max(A.orwen||0,B.orwen||0);return C}   /* Orwen: basta con haberla sacado una vez */
/* lo que ofrece la Puerta: la actual (si ya está escrita) y las superadas, sin repetir, en orden */
function disponibles(C){const L=[];if(mision(C.mision))L.push(C.mision);for(const n of C.superadas)if(mision(n)&&!L.includes(n))L.push(n);return L.sort((a,b)=>a-b)}
/* superar la misión n: se apunta; si era la actual, se abre la siguiente. Devuelve si avanzó */
function supera(C,n){if(!C.superadas.includes(n)){C.superadas.push(n);C.superadas.sort((a,b)=>a-b)}if(n!==C.mision)return false;C.mision=n+1;return true}
/* ORWEN (2026-12-28, para la misión 3): al acabar la misión 2 se apunta si salió contigo. Sacarla una vez vale para siempre; a quien superó
   la misión 2 antes de que esto se guardara se le da por salvada (docs/mision-3.md) */
function apuntaOrwen(C,salio){C.orwen=Math.max(C.orwen||0,salio?1:0)}
const conOrwen=C=>!C||C.orwen!==0;
/* qué cinemática toca: la de entrada, sin el aliado si no viene; la de salida, la «sin» si el final no fue pleno */
const cineInicio=(M,conAliado)=>M&&M.cine?(M.cine.inicioSin&&!conAliado?M.cine.inicioSin:M.cine.inicio)||"":"";
const cineFin=(M,pleno)=>M&&M.cine?(M.cine.finSin&&!pleno?M.cine.finSin:M.cine.fin)||"":"";
/* quien vio la crónica de nueve láminas («m1-inicio», hasta el 27-12-2026) ya ha visto el contrato, que es su resumen */
const vista=(C,id)=>{C.vistas[id]=1},yaVista=(C,id)=>!!(C&&C.vistas&&(C.vistas[id]||id==="contrato"&&C.vistas["m1-inicio"]));
/* EL ESTRENO (2026-12-27, docs/arranque.md): ¿es alguien que abre el juego por primera vez? Sin héroes, sin misiones superadas y sin haber visto el contrato */
const estreno=(C,heroes)=>!(heroes&&heroes.length)&&!C.superadas.length&&C.mision===1&&!yaVista(C,"contrato");
/* dónde vive: en el navegador, dentro de la vigilia; en Node (pruebas), en memoria */
let mem=null;const hayVig=()=>typeof VIGN!=="undefined";
function get(){if(hayVig()){const V=VIGN.get();V.campana=lee(V.campana);return V.campana}if(!mem)mem=nuevo();return mem}
function guarda(C){if(hayVig()){VIGN.get().campana=lee(C);VIGN.guarda()}else mem=lee(C)}
return{MISIONES,mision,borrador,nuevo,lee,mezcla,disponibles,supera,vista,yaVista,estreno,get,guarda,apuntaOrwen,conOrwen,cineInicio,cineFin}})();
