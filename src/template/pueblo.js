/* EL PUEBLO: CINCO SITIOS QUE SE ABREN POCO A POCO (2026-12-27, paso 2 del pueblo). Diseño y decisiones de Nacho: docs/pueblo.md.
   Solo las REGLAS, sin canvas ni DOM (lo prueba tools/prueba-pueblo.mjs). Lo que se ve lo pintan cabecera.js (la barra de arriba y la cinta) y hub.js (el mapa).
   CINCO SITIOS (decisión 1A): la Puerta, la Posada, el Mercado, el Filo y el Muro. Lo demás no desaparece, se muda dentro:
     · la Taberna es la planta baja de la Posada (bar.js) · la Herrería es un puesto más del Mercado (herreria.js) · a la Brecha se baja desde el Muro (brecha.js)
     · el Puerto espera a que haya más misiones: solo se ve mientras algún héroe siga en el mar o tenga su barco en el muelle, para que nadie se quede fuera.
   SE ABRE POCO A POCO (decisión 6B de la maqueta del arranque, docs/arranque.md): al principio, la Puerta y la Posada. Al volver de la misión 1,
   el Mercado (con su fragua). Tras la 2, el Filo y la taberna. El Muro (con la Brecha), tras la 3; mientras la 3 no esté escrita, tras la última que haya.
   QUIEN YA TENÍA PARTIDA LO CONSERVA TODO ABIERTO: una partida que ya existía antes de este cambio (alDia), o una compañía con camino hecho
   (un héroe de nivel 5 o más, o crónica en el libro del Muro), lo tiene todo.
   Lo abierto no se vuelve a cerrar nunca: se apunta en la vigilia (psn-vigilia-v1 y la cuenta) y, entre el navegador y la cuenta, se junta.
   Estado: {ab:{llave:1}, vis:{llave:1}, dicho:{llave:1}} · ab = abierto · vis = ya se ha entrado (apaga el lacre) · dicho = ya se anunció la apertura.
   API: PUEBLO.SITIOS · LLAVES · nuevo() · lee(x) · mezcla(a,b) · pon(P,datos) → llaves recién abiertas · alDia(P) · abierto(P,llave) · nuevoEn(P,llave)
        entra(P,llave) · anuncia(P) → llaves por anunciar · sitioDe(vista) · llaveDe(vista) · cuando(llave,nMisiones) · LINEA · get() · guarda()
        hoy(datos,tope) → las líneas de la nota del mapa · vuelta() / toca() → si la nota está por enseñar (al volver de una misión) */
const PUEBLO=(()=>{
/* los cinco, en el orden de la cinta. vistas: las pantallas que tiene dentro (la primera es por la que se entra). llave: lo que hay que tener abierto */
const SITIOS=[
 {id:"puerta",n:"La Puerta",corto:"Puerta",vistas:["exped"]},
 {id:"posada",n:"La Posada",corto:"Posada",vistas:["tab","bar"],salas:[{v:"tab",n:"La mesa larga"},{v:"bar",n:"La taberna",llave:"taberna"}]},
 {id:"mercado",n:"El Mercado",corto:"Mercado",titulo:"El Mercado Mayor",vistas:["tienda","herreria"],llave:"mercado",salas:[{v:"tienda",n:"Los puestos"},{v:"herreria",n:"La fragua"}]},
 {id:"filo",n:"El Filo",corto:"Filo",vistas:["filo"],llave:"filo"},
 {id:"muro",n:"El Muro",corto:"Muro",vistas:["muro"],llave:"muro"}];
const PUERTO={id:"puerto",n:"El Puerto",corto:"Puerto",vistas:["puerto"]};   /* fuera de los cinco: solo mientras haya barcos */
const LLAVES=["mercado","filo","taberna","muro"];
/* lo que dice el pueblo al abrirse cada cosa: para qué sirve */
const LINEA={
 mercado:["Se abre el Mercado","Ya traes oro. Aquí se compran armas, armaduras y amuletos, y Grumnir los mejora en su fragua."],
 filo:["Se abre el Filo","Dagan Thorne tiene encargos clavados en el tablón: se cumplen en las misiones y se cobran aparte."],
 taberna:["Abre la taberna de la Posada","Abajo sirve Odo Barrilete, que guarda la crónica de lo que lleváis andado."],
 muro:["Se abre el Muro","Orsen Valdrake lleva el libro de la vigilia. Desde aquí se baja a la Brecha, a contener las oleadas."]};
const nuevo=()=>({ab:{},vis:{},dicho:{}});
const marcas=o=>{const r={};if(o&&typeof o==="object"&&!Array.isArray(o))for(const k of LLAVES)if(o[k])r[k]=1;return r};
function lee(x){const o=x&&typeof x==="object"&&!Array.isArray(x)?x:null;return o?{ab:marcas(o.ab),vis:marcas(o.vis),dicho:marcas(o.dicho)}:nuevo()}
/* navegador y cuenta: todo se junta (lo abierto no se cierra) */
function mezcla(a,b){if(!a&&!b)return null;const A=lee(a),B=lee(b);return{ab:Object.assign(A.ab,B.ab),vis:Object.assign(A.vis,B.vis),dicho:Object.assign(A.dicho,B.dicho)}}
/* la misión que abre el Muro: la 3; mientras no esté escrita, la última que haya */
const delMuro=n=>Math.max(1,Math.min(3,Math.floor(+n)||1));
/* qué abre la campaña: superadas = misiones superadas · nMis = cuántas hay escritas */
function debe(superadas,nMis){const s=n=>(superadas||[]).includes(n),r={};if(s(1))r.mercado=1;if(s(2)){r.filo=1;r.taberna=1}if(s(delMuro(nMis)))r.muro=1;return r}
/* ¿una compañía con camino hecho? Un héroe de nivel 5 pide unas cuatro misiones; la crónica del Muro solo se escribe en la Brecha */
const veterana=(heroes,cronica)=>(heroes||[]).some(h=>h&&(+h.nivel||1)>=5)||(+cronica||0)>0;
/* abre lo que toque y dice qué se acaba de abrir. datos = {superadas, nMis, heroes, cronica} */
function pon(P,d){d=d||{};const antes=Object.assign({},P.ab),toca=veterana(d.heroes,d.cronica)?Object.fromEntries(LLAVES.map(k=>[k,1])):debe(d.superadas,d.nMis);
 if(veterana(d.heroes,d.cronica))for(const k of LLAVES){P.vis[k]=1;P.dicho[k]=1}   /* a quien ya lo conocía no se le anuncia nada */
 Object.assign(P.ab,toca);return LLAVES.filter(k=>P.ab[k]&&!antes[k])}
/* una partida que ya existía antes de este cambio: todo abierto, visto y dicho */
function alDia(P){for(const k of LLAVES){P.ab[k]=1;P.vis[k]=1;P.dicho[k]=1}return P}
const abierto=(P,k)=>!k||!!(P&&P.ab[k]);
const nuevoEn=(P,k)=>!!(k&&P&&P.ab[k]&&!P.vis[k]);
function entra(P,k){if(!k||!P.ab[k]||P.vis[k])return false;P.vis[k]=1;P.dicho[k]=1;return true}
/* lo abierto que aún no se ha anunciado, en su orden; al pedirlo queda dicho */
function anuncia(P){const L=LLAVES.filter(k=>P.ab[k]&&!P.dicho[k]);for(const k of L)P.dicho[k]=1;return L}
const TODOS=SITIOS.concat([PUERTO]);
const sitioDe=v=>TODOS.find(s=>s.vistas.includes(v))||null;
/* la llave que hace falta para estar en una vista (la de la sala, si la tiene; si no, la del sitio) */
function llaveDe(v){const s=sitioDe(v);if(!s)return"";const sala=(s.salas||[]).find(x=>x.v===v);return sala&&sala.llave||s.llave||""}
const ORD=["","la primera","la segunda","la tercera"];
const cuando=(k,nMis)=>"Tras "+ORD[k==="mercado"?1:k==="muro"?delMuro(Math.max(2,nMis)):2]+" misión";
/* dónde vive: en el navegador, dentro de la vigilia; en Node (pruebas), en memoria */
let mem=null,ult="";const hayVig=()=>typeof VIGN!=="undefined";
function get(){if(hayVig()){const V=VIGN.get();if(!V.pueblo||!V.pueblo.ab)V.pueblo=lee(V.pueblo);return V.pueblo}return mem||(mem=nuevo())}
function guarda(){const s=JSON.stringify(get());if(s===ult)return false;ult=s;if(hayVig())VIGN.guarda();return true}
const hay=()=>hayVig()?!!(VIGN.get().pueblo&&VIGN.get().pueblo.ab):!!mem;   /* ¿se ha apuntado ya algo alguna vez? */
/* «HOY EN VAREK'S HOLD» (2026-12-28, paso 5 del pueblo; decisión 7A y arreglo 8: «al volver, un resumen que te deja donde gastar»).
   Qué se puede hacer ahora con lo que hay, en dos o tres líneas, por orden de urgencia; cada una lleva a su sitio (ir: a qué vista; el resto lo sabe hub.js).
   datos = {aperturas:[llave…], forja:{n, nombre}, puntos:[{nombre, n, i}], compra:{n, oro, mejora, heroe, sec}, avisos:n, genero:bool, barcos:n}
   Lo que no se puede usar (un sitio cerrado) no llega aquí: lo filtra quien junta los datos. Lo recién abierto va primero y siempre entero. */
const pl=(n,uno,varios)=>n===1?uno:varios;
function hoy(d,tope){d=d||{};tope=tope||3;const L=[];
 for(const k of d.aperturas||[])if(LINEA[k])L.push({k,t:LINEA[k][0],d:LINEA[k][1],ir:k});
 const f=d.forja;if(f&&f.n>0)L.push({k:"forja",t:pl(f.n,"Tu encargo está listo","Tus encargos están listos"),d:f.n===1&&f.nombre?`«${f.nombre}» espera en el yunque de Grumnir.`:`${f.n} piezas esperan en el yunque de Grumnir.`,ir:"forja"});
 const P=(d.puntos||[]).filter(x=>x&&x.n>0);
 if(P.length===1)L.push({k:"puntos",t:`${P[0].nombre} tiene ${P[0].n} ${pl(P[0].n,"punto","puntos")} de habilidad`,d:"Sin gastar. Se aprenden en su hoja, en la Posada.",ir:"puntos",i:P[0].i});
 else if(P.length>1)L.push({k:"puntos",t:"Hay puntos de habilidad sin gastar",d:P.map(x=>`${x.nombre} (${x.n})`).join(", ").replace(/, ([^,]*)$/,(m,u)=>(/^h?i/i.test(u)?" e ":" y ")+u)+". Se aprenden en su hoja, en la Posada.",ir:"puntos",i:P[0].i});
 const c=d.compra;if(c&&c.n)L.push({k:"compra",t:`Te llega para ${c.n}`,d:`${c.oro} de oro${c.mejora?" · "+c.mejora+(c.heroe?" para "+c.heroe:""):""}.`,ir:"compra",sec:c.sec||"",n:c.n});
 if(d.avisos>0)L.push({k:"avisos",t:pl(d.avisos,"Hay un aviso nuevo en el tablón","Hay avisos nuevos en el tablón"),d:`Dagan Thorne ha clavado ${d.avisos} ${pl(d.avisos,"encargo","encargos")} desde la última vez.`,ir:"avisos"});
 if(d.genero&&!(c&&c.n))L.push({k:"genero",t:"Ha llegado género nuevo",d:"Los puestos del Mercado han cambiado de surtido.",ir:"genero"});
 if(d.barcos>0)L.push({k:"barcos",t:pl(d.barcos,"Un barco tuyo ha vuelto","Han vuelto barcos tuyos"),d:"Lo traído espera en el muelle del Puerto.",ir:"barcos"});
 const nA=(d.aperturas||[]).filter(k=>LINEA[k]).length;return L.slice(0,Math.max(tope,nA))}
/* la nota se abre sola al volver de cada misión (lo dice expedicion.js) y cuando se abre un sitio; el resto del tiempo queda recogida en su etiqueta */
let porDecir=false;const vuelta=()=>{porDecir=true},toca=()=>{const v=porDecir;porDecir=false;return v};
return{SITIOS,PUERTO,LLAVES,LINEA,nuevo,lee,mezcla,debe,veterana,pon,alDia,abierto,nuevoEn,entra,anuncia,sitioDe,llaveDe,cuando,delMuro,get,guarda,hay,hoy,vuelta,toca};
})();
