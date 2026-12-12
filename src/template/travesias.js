/* ---------- LAS TRAVESÍAS DEL PUERTO (2026-12-12) ----------
   Se manda a UN héroe a una travesía un tiempo y vuelve con oro, materiales de la Herrería y algo de experiencia.
   Diseño y decisiones de Nacho: docs/superpowers/specs/2026-12-12-travesias-puerto-design.md (maqueta assets/borradores/maqueta-puerto-exp/).
   REGLAS (de la casa, cifras provisionales):
     · Cuatro cartas a la vista, al azar entre las que la compañía tiene a su alcance (hasta ALCANCE niveles por encima del héroe más alto);
       siempre una SIN REQUISITOS, una larga (8 h o más) y una «hasta tu vuelta». Cambian todas cuando vuelve un barco; también pagando PAGAR de oro.
     · Requisitos: nivel, estilo (por la figura del héroe) y fianza. La fianza se paga al zarpar y SOLO se devuelve si la travesía se completa.
       Las travesías con fianza dan el DOBLE de oro.
     · Como mucho MAXMAR héroes en el mar a la vez. Antes de zarpar se confirma; si no zarpa, no pasa nada.
     · Tiempo real (marca de hora al zarpar). «Hasta tu vuelta» (d = 0) acaba al volver de la Puerta, pero SOLO si la expedición superó
       al menos una zona (si no, entrar y salir haría correr la cuenta).
     · Mar bravo: 1 de cada MAR vuelve con la mitad del botín (la fianza sí vuelve: la travesía se ha completado).
     · Cancelar una travesía ya zarpada: el héroe vuelve al momento SIN NADA y pierde la fianza.
     · De vuelta, el barco espera en el muelle (el hub avisa) hasta que se recoge. Hasta entonces el héroe «se puede ver, no tocar».
   EL HÉROE guarda su travesía en h.mar = {x, sale (ms), dura (h; 0 = hasta tu vuelta), fianza, vuelto, o (botín), mal}. Viaja con la ficha (Supabase).
   La selección de cartas, en localStorage «psn-puerto-v1» = {gen, sel:[ids], nuevas:[ids]}.
   API: TRAV.REP, TRAV.C, TRAV.carta(id), TRAV.estilos(h), TRAV.falta(h,x), TRAV.botin(x), TRAV.fuera(h), TRAV.enMar(h), TRAV.deVuelta(h),
        TRAV.seleccion(), TRAV.puede(h,x), TRAV.zarpa(h,id), TRAV.tick(), TRAV.puerta(superada), TRAV.cancela(h), TRAV.cobra(h), TRAV.paga(h),
        TRAV.flota(), TRAV.resta(h), TRAV.dura(x), TRAV.ahora/azar (se cambian en las pruebas). También en Node (tools/prueba-travesias.mjs). */
const TRAV=(()=>{
const C={VISTA:4,MAXMAR:2,ESCALA:1.45,XP:3,VUELTA:2,MAR:8,PAGAR:10,ALCANCE:6,FIANZA:2};
const SKEY="psn-puerto-v1",H=3600000;
const EST={linea:"Primera línea",dist:"A distancia",magia:"Magia",sigilo:"Sigilo"};
/* estilo de cada figura de los doce héroes (h.fig, creador.js) */
const FIG={paladin:["linea"],orco:["linea"],enana:["linea","magia"],forjado:["linea"],saurio:["linea","sigilo"],elfa:["dist","sigilo"],rata:["sigilo"],
 druida:["magia"],mago:["dist","magia"],demonio:["dist","magia"],brujo:["dist","magia"],cuervo:["magia","sigilo"]};
/* EL REPERTORIO. d = horas (0 = «hasta tu vuelta»); r = requisitos {niv, est, fianza}; b = botín base {oro, ling, ascua, esq} (antes de ESCALA) */
const REP=[
 {id:"redes",n:"Redes al alba",l:"La ensenada del puerto",d:.5,r:{},b:{oro:6},t:"Echar una mano a los barqueros con las redes. Poca paga, pero el pescado es fresco y nadie pregunta."},
 {id:"recado",n:"Recado a la ensenada",l:"Calas del sur",d:1,r:{},b:{oro:10},t:"Llevar un paquete sellado a una barca fondeada. No hace falta saber qué hay dentro."},
 {id:"guardia",n:"Guardia del muelle",l:"El propio Puerto",d:0,r:{},b:{oro:16,ling:1},t:"Mientras la compañía cruza la Puerta, alguien tiene que vigilar los almacenes de Nerevan."},
 {id:"sal",n:"Escolta del barco de la sal",l:"Las salinas de la costa",d:2,r:{niv:2},b:{oro:20,ling:1},t:"Un mercante cargado de sal y un capitán nervioso. Dicen que algo nada debajo del casco."},
 {id:"contra",n:"Cargamento sin papeles",l:"Una cala sin nombre",d:3,r:{fianza:20},b:{oro:48},t:"Hay que adelantar algo de oro para el soborno. Si sale bien, se multiplica. Nerevan no quiere saber nada."},
 {id:"pecios",n:"Pecios de la Ruptura",l:"Los bajíos del norte",d:3,r:{niv:3},b:{oro:18,ling:2},t:"Desde la Ruptura del Muro, la marea escupe barcos que nadie recuerda haber perdido. Su hierro sigue sirviendo."},
 {id:"estuario",n:"Remontar el estuario",l:"El río Gris",d:0,r:{niv:3,est:"dist"},b:{oro:18,ascua:1},t:"Cazar desde la borda mientras dure vuestra salida. Hacen falta buenos ojos y mejor pulso."},
 {id:"faro",n:"El faro apagado",l:"Punta Vigía",d:5,r:{niv:4,est:"dist"},b:{oro:30,ling:1,ascua:1},t:"El farero no contesta desde hace tres noches. Hay que volver a encender la llama y ver por qué se apagó."},
 {id:"minas",n:"Las minas de la costa de hierro",l:"Acantilados de Orrin",d:5,r:{niv:5,est:"linea"},b:{oro:22,ling:4},t:"Escoltar a los mineros por galerías que dan al mar. El mineral lo pagan en lingotes."},
 {id:"patrulla",n:"Patrulla de la costa",l:"Costa este",d:0,r:{niv:5},b:{oro:28,ling:2,ascua:1},t:"Recorrer la costa en una barcaza armada mientras dure vuestra salida por la Puerta."},
 {id:"flota",n:"Con la flota abisal",l:"Rumbo a mar abierto",d:8,r:{niv:6},b:{oro:44,ling:2},t:"Nerevan presta un puesto en una de sus naves. Se paga bien, siempre que no le hables al timonel."},
 {id:"ceniza",n:"Las islas de ceniza",l:"El archipiélago humeante",d:8,r:{niv:7},b:{oro:36,ascua:3},t:"Volcanes dormidos y fraguas abandonadas. Las brasas de allí no se apagan ni bajo el agua."},
 {id:"coral",n:"El arrecife de coral negro",l:"Las aguas de Nerevan",d:12,r:{niv:9,est:"magia"},b:{oro:55,ling:1,ascua:2},t:"El coral canta de noche. Hace falta alguien que entienda la canción antes de que la canción lo entienda a él."},
 {id:"cantera",n:"La cantera de la marea baja",l:"Bajo el Muro, por mar",d:12,r:{niv:10},b:{oro:42,ling:2,esq:1},t:"Con la bajamar quedan al descubierto sillares caídos del Muro. Arrancarles esquirlas cuesta sudor y algo más."},
 {id:"convoy",n:"El convoy del interior",l:"Por el río hasta los reinos",d:24,r:{niv:8},b:{oro:85,ling:3,ascua:1},t:"Un día entero protegiendo gabarras de grano. Aburrido, largo y muy bien pagado."},
 {id:"biblio",n:"Las bibliotecas anegadas",l:"La ciudad hundida",d:24,r:{niv:12,est:"magia"},b:{oro:65,ascua:2,esq:1},t:"Torres de un saber anterior a la Ruptura, con el agua por las rodillas. Lo escrito allí se borra al mirarlo."},
 {id:"aduana",n:"La aduana dormida",l:"El puerto de Dunmar",d:24,r:{niv:10,est:"sigilo"},b:{oro:110,ling:1},t:"Entrar de noche, salir antes del alba con los sellos del gobernador. Nadie debe saber que estuviste."},
 {id:"leviatan",n:"La caza del leviatán",l:"La Fosa",d:48,r:{niv:15,est:"linea"},b:{oro:150,ling:4,ascua:3,esq:1},t:"Algo grande hunde barcos en la Fosa. Nerevan ofrece su mejor arpón y una parte del botín."},
 {id:"bruma",n:"Más allá de la bruma",l:"Donde acaban las cartas",d:72,r:{niv:20},b:{oro:230,ling:5,ascua:3,esq:3},t:"Navegar hasta el borde del mapa y volver para contarlo. Muy pocos vuelven. Los que vuelven, lo hacen ricos."}];
const api={ahora:()=>Date.now(),azar:()=>Math.random()};
const carta=id=>REP.find(x=>x.id===id)||null;
const hs=()=>typeof HS!=="undefined"&&Array.isArray(HS)?HS.slice(0,typeof HF_MAX!=="undefined"?HF_MAX:HS.length):[];
const guardaH=()=>{try{if(typeof hfSave==="function")hfSave()}catch(e){}};
const niv=h=>Math.max(1,+(h&&h.nivel)||1);
const estilos=h=>FIG[h&&h.fig]||[];
const libre=x=>!x.r.niv&&!x.r.est&&!x.r.fianza;
const horas=x=>x.d||C.VUELTA;
const dura=x=>!x.d?"Hasta tu vuelta":x.d<1?`${Math.round(x.d*60)} min`:x.d<24?`${x.d} ${x.d===1?"hora":"horas"}`:`${x.d/24} ${x.d===24?"día":"días"}`;
/* el héroe y su travesía */
const fuera=h=>!!(h&&h.mar&&carta(h.mar.x));
const enMar=h=>fuera(h)&&!h.mar.vuelto;
const deVuelta=h=>fuera(h)&&!!h.mar.vuelto;
const flota=()=>hs().filter(enMar);
/* lo que le falta a un héroe para una travesía (vacío = puede ir) */
function falta(h,x){const f=[];if(x.r.niv&&niv(h)<x.r.niv)f.push(`nivel ${x.r.niv}`);if(x.r.est&&!estilos(h).includes(x.r.est))f.push(EST[x.r.est]);if(x.r.fianza&&(+h.gold||0)<x.r.fianza)f.push(`${x.r.fianza} de oro de fianza`);return f}
/* el botín completo de una travesía (sin contar la fianza que vuelve) */
function botin(x){const o={};for(const m of["oro","ling","ascua","esq"]){const v=x.b[m]||0;if(v)o[m]=Math.max(1,Math.round(v*C.ESCALA*(m==="oro"&&x.r.fianza?C.FIANZA:1)))}
 o.xp=Math.max(1,Math.round(C.XP*Math.sqrt(horas(x))));return o}
/* ---------- las cartas a la vista ---------- */
function lee(){try{const s=JSON.parse(localStorage.getItem(SKEY)||"null");if(s&&Array.isArray(s.sel))return s}catch(e){}return null}
let S=null;
function guarda(){try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}}
function elegir(){if(!S)S=lee();const prev=S&&S.sel?S.sel:[],ocup=hs().filter(fuera).map(h=>h.mar.x),L=hs(),max=L.length?Math.max(...L.map(niv)):1;
 /* las que ya estaban a la vista no repiten si hay de dónde elegir */
 let pool=REP.filter(x=>!ocup.includes(x.id)&&(x.r.niv||1)<=max+C.ALCANCE);const sin=pool.filter(x=>!prev.includes(x.id));if(sin.length>=C.VISTA+2)pool=sin.concat(pool.filter(libre).filter(x=>!sin.includes(x)));
 const sel=[],de=()=>sel.map(carta),coge=f=>{const c=pool.filter(x=>!sel.includes(x.id)&&f(x));if(c.length)sel.push(c[Math.floor(api.azar()*c.length)].id)};
 coge(libre);if(!de().some(x=>x.d>=8))coge(x=>x.d>=8);if(!de().some(x=>!x.d))coge(x=>!x.d);
 let g=0;while(sel.length<C.VISTA&&g++<80)coge(()=>true);
 /* barajadas, para que la sin requisitos no salga siempre la primera */
 for(let i=sel.length-1;i>0;i--){const j=Math.floor(api.azar()*(i+1));[sel[i],sel[j]]=[sel[j],sel[i]]}
 S={gen:((S&&S.gen)||0)+1,sel,nuevas:prev.length?sel.filter(id=>!prev.includes(id)):[]};guarda()}
/* las cartas de ahora. Sin cartas (o con alguna que ya no existe) se eligen de nuevo; si no queda ninguna sin requisitos (alguien zarpó con
   ella), se añade otra sin requisitos y las demás se quedan: solo cambian todas cuando vuelve un barco o pagando */
function seleccion(){if(!S)S=lee();const ocup=hs().filter(fuera).map(h=>h.mar.x);
 if(!S||!S.sel.length||S.sel.some(id=>!carta(id)))elegir();
 else{const n0=S.sel.join();S.sel=S.sel.filter(id=>!ocup.includes(id));
  if(!S.sel.map(carta).some(libre)){const c=REP.filter(x=>libre(x)&&!ocup.includes(x.id)&&!S.sel.includes(x.id));if(c.length){const id=c[Math.floor(api.azar()*c.length)].id;S.sel.push(id);S.nuevas=[id]}}
  if(S.sel.join()!==n0)guarda()}
 return{sel:S.sel.map(carta),nuevas:S.nuevas||[],gen:S.gen}}
/* ---------- zarpar, volver, cancelar, cobrar ---------- */
/* {ok, por} */
function puede(h,x){if(!h||!x)return{ok:false,por:"No hay travesía."};if(fuera(h))return{ok:false,por:enMar(h)?"Está en el mar.":"Su barco espera en el muelle."};
 if(flota().length>=C.MAXMAR)return{ok:false,por:`Ya hay ${C.MAXMAR} héroes en el mar.`};const f=falta(h,x);if(f.length)return{ok:false,por:"Le falta: "+f.join(", ")+"."};return{ok:true,por:""}}
function zarpa(h,id){const x=carta(id),p=puede(h,x);if(!p.ok)return p;if(!S)S=lee();if(S&&S.sel&&!S.sel.includes(id))return{ok:false,por:"Esa carta ya no está en la mesa."};
 if(x.r.fianza)h.gold=(+h.gold||0)-x.r.fianza;
 h.mar={x:id,sale:api.ahora(),dura:x.d,fianza:x.r.fianza||0};if(S&&S.sel){S.sel=S.sel.filter(i=>i!==id);S.nuevas=[];guarda()}guardaH();return{ok:true,por:""}}
/* el barco llega: se tira el mar bravo y queda esperando en el muelle */
function llega(h){const x=carta(h.mar.x);let o=botin(x);const mal=api.azar()<1/C.MAR;
 if(mal)o=Object.fromEntries(Object.entries(o).map(([k,v])=>[k,Math.floor(v/2)]).filter(([,v])=>v>0));
 if(h.mar.fianza)o.oro=(o.oro||0)+h.mar.fianza;   /* completada: la fianza vuelve */
 h.mar.vuelto=1;h.mar.o=o;h.mar.mal=mal?1:0}
/* el reloj: los barcos con hora que ya han cumplido. Devuelve cuántos han llegado ahora */
function tick(){const t=api.ahora();let n=0;for(const h of hs())if(enMar(h)&&h.mar.dura&&t-h.mar.sale>=h.mar.dura*H){llega(h);n++}
 if(n){elegir();guardaH()}return n}
/* al volver de la Puerta. superada = la expedición superó al menos una zona. Devuelve {vueltos, pendientes} */
function puerta(superada){const L=hs().filter(h=>enMar(h)&&!h.mar.dura);if(!L.length)return{vueltos:0,pendientes:0};
 if(!superada)return{vueltos:0,pendientes:L.length};L.forEach(llega);elegir();guardaH();return{vueltos:L.length,pendientes:0}}
/* cancelar: vuelve ya, sin nada, y la fianza se pierde. No cambia las cartas */
function cancela(h){if(!enMar(h))return false;delete h.mar;guardaH();return true}
/* recoger lo traído: va al héroe (oro, materiales, experiencia y su subida de nivel). Devuelve {o, mal, x, sube} */
function cobra(h){if(!deVuelta(h))return null;const m=h.mar,o=m.o||{},x=carta(m.x);
 h.gold=(+h.gold||0)+(o.oro||0);const M=h.mat&&typeof h.mat==="object"?h.mat:(h.mat={});for(const k of["ling","ascua","esq"])if(o[k])M[k]=(+M[k]||0)+o[k];
 let sube=false;if(o.xp){try{if(typeof TAB!=="undefined")TAB.xp(h)}catch(e){}h.xpx=(+h.xpx||0)+o.xp;try{if(typeof TAB!=="undefined"&&TAB.sube)sube=TAB.sube(h)>0}catch(e){}}
 delete h.mar;guardaH();return{o,mal:!!m.mal,x,sube}}
/* cambiar las cartas pagando: paga el héroe dado */
function paga(h){if(!h||fuera(h)||(+h.gold||0)<C.PAGAR)return false;h.gold-=C.PAGAR;elegir();guardaH();return true}
/* horas que faltan (0 = ya; null = hasta tu vuelta) */
function resta(h){if(!enMar(h))return 0;if(!h.mar.dura)return null;return Math.max(0,h.mar.dura-(api.ahora()-h.mar.sale)/H)}
return Object.assign(api,{C,EST,REP,carta,estilos,falta,botin,dura,fuera,enMar,deVuelta,flota,seleccion,puede,zarpa,tick,puerta,cancela,cobra,paga,resta,libre,
 /* solo pruebas: olvida las cartas guardadas */_olvida(){S=null}});
})();
