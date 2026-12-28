/* LA VIGILIA DEL MURO · lógica pura (2026-12-11). Diseño: docs/superpowers/specs/2026-12-11-muro-vigilia-design.md. Todo DE LA CASA y PROVISIONAL.
   Une la sala del Muro (muro.js) con la Brecha (rt-brecha.js, brecha.js): rangos de la Guardia, pruebas de ascenso, órdenes de guardia,
   el parte del día, la ceniza de vigilia y la Intendencia, el libro de la vigilia (marcas, partes, órdenes, trofeos, memorial, crónica)
   y el estado del Muro. NO conoce la página ni el canvas: lo cargan también las pruebas de Node (tools/prueba-vigilia.mjs).
   DOS ESTADOS:
     · la COMPAÑÍA (C): ceniza, fortificaciones, provisiones en el arcón, adornos, el libro y el Muro. Se guarda en «psn-vigilia-v1» y en
       Supabase (tabla vigilias; vigilia-nube.js).
     · cada HÉROE (hv = h.vigilia, dentro de su ficha, que ya viaja a la tabla heroes): rango, órdenes cumplidas, órdenes abiertas,
       prueba de ascenso, ascenso pendiente y la primera vigilia del día.
   SUBIR DE RANGO (Nacho, 2026-12-11): imposible subir más de uno por vigilia. Orsen solo da la prueba del rango siguiente cuando el héroe
   ya tiene el anterior y las órdenes que pide; la prueba hay que ACEPTARLA en el Muro antes de bajar; el ascenso solo se aplica EN LA SALA
   (ceremonia, VIG.asciende) y solo entonces se puede pedir la prueba siguiente.
   Nada de esto sale de la Brecha: la ceniza nunca se cambia por oro y la cuerda de relevo solo cuenta para la ceniza.
   API: VIG.D (datos) · nuevo() · lee(x) · heroe(h) · rango(hv) · presenta(hv,az) · ofrecePrueba(hv) · acepta(hv) · asciende(hv) ·
        parteDe(fecha) · hoy() · rangoCompania(hvs) · puede(C,id,nivel,rangoHeroe,rangoCia) · compra(C,id,rangoHeroe,rangoCia) ·
        mods(C,parte,prov) · cierra(C,hv,res,ctx) · etapa(n) · fecha(f) */
const VIG=(()=>{
const ROM=n=>{const T=[[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];let s="";n=Math.floor(n);for(const[v,t]of T)while(n>=v){s+=t;n-=v}return s||"—"};
const sin=(L,a,b)=>!(L||[]).some(x=>x>=a&&x<=b);   /* ningún valor de la lista entre a y b */
/* ================= DATOS (DE LA CASA y PROVISIONALES) ================= */
const RANGOS=[
 {n:"Forastero"},
 {n:"Recluta de la vigilia",ord:0,prueba:{id:"p1",n:"Primera guardia",txt:"Limpia la oleada III.",ok:r=>r.marca>=3}},
 {n:"Centinela",ord:1,prueba:{id:"p2",n:"Sin descanso",txt:"Limpia la oleada VI sin que los Borrados se enfurezcan.",ok:r=>r.marca>=6&&sin(r.furiaL,1,6)}},
 {n:"Guardia de la brecha",ord:4,prueba:{id:"p3",n:"Frente al Umbral",txt:"Haz desaparecer al Heraldo del Umbral.",ok:r=>r.heraldos>=1}},
 {n:"Custodio de honor",ord:9,prueba:{id:"p4",n:"Sin calor",txt:"Limpia la oleada XV sin pisar la hoguera desde la X.",ok:r=>r.marca>=15&&sin(r.hogL,10,15)}},
 {n:"Cerrojo",ord:16,prueba:{id:"p5",n:"Muro de uno",txt:"Limpia la oleada XXII sin que ningún Borrado llegue a la hoguera.",ok:r=>r.marca>=22&&!(r.hogAlc>0&&r.hogAlc<=22)}},
 {n:"Llave del Muro",ord:28,prueba:{id:"p6",n:"Tres veces el Umbral",txt:"Limpia la oleada XXX con sus tres Heraldos.",ok:r=>r.marca>=30&&r.heraldos>=3}},
 {n:"Hermano de la Cerradura",ord:50,prueba:{id:"p7",n:"La última cerradura",txt:"Limpia la oleada XL sin llevar provisiones.",ok:r=>r.marca>=40&&!r.prov}}];
/* órdenes de guardia: [id, texto, rango, ceniza, comprobación sobre el resumen de la vigilia] */
const ORDENES=[
 ["o1","Aguanta hasta la oleada V",0,2,r=>r.marca>=5],
 ["o2","Abate 100 Borrados en una vigilia",0,2,r=>r.bajas>=100],
 ["o3","Limpia la oleada III sin bajar de media vida",0,3,r=>r.marca>=3&&r.vidaMin3>=.5],
 ["o4","Aguanta hasta la oleada VIII",1,3,r=>r.marca>=8],
 ["o5","Abate 150 Borrados en una vigilia",1,3,r=>r.bajas>=150],
 ["o6","Abre los suministros antes de que acabe la oleada siguiente",1,3,r=>r.sumATiempo>=1],
 ["o7","Limpia tres oleadas seguidas sin furia",2,4,r=>r.sinFuria>=3],
 ["o8","Limpia la oleada V sin pisar la hoguera",2,4,r=>r.marca>=5&&sin(r.hogL,0,5)],
 ["o9","Abate 10 Acechadores en una sola oleada",2,4,r=>r.acechMax>=10],
 ["o10","Haz desaparecer al Heraldo",3,6,r=>r.heraldos>=1],
 ["o11","Llega a la oleada X sin abrir los suministros",3,6,r=>r.marca>=10&&!r.sumAbiertos],
 ["o12","Limpia una oleada mayor sin recibir daño de un Capataz",3,6,r=>r.mayorSinCap>=1],
 ["o13","Llega a la oleada XV con un solo consumible en el cinturón",4,8,r=>r.marca>=15&&r.consInicio<=1],
 ["o14","Haz desaparecer al Heraldo en menos de 60 s",4,8,r=>(r.heraldoSeg||[]).some(s=>s<60)],
 ["o15","Limpia cinco oleadas seguidas, cada una en menos de 40 s",4,8,r=>r.rapidas>=5],
 ["o16","Que ningún Borrado llegue a la hoguera hasta la oleada XX",5,10,r=>r.marca>=20&&!(r.hogAlc>0&&r.hogAlc<=20)],
 ["o17","Limpia la oleada XX sin usar bombas",5,10,r=>r.marca>=20&&sin(r.bombaL,0,20)],
 ["o18","Abate 400 Borrados en una vigilia",5,10,r=>r.bajas>=400],
 ["o19","Limpia la oleada XXV",6,12,r=>r.marca>=25],
 ["o20","Haz desaparecer al Heraldo tres veces en una vigilia",6,15,r=>r.heraldos>=3],
 ["o21","Llega a la oleada XXX sin que los Borrados se enfurezcan ni una vez",6,15,r=>r.marca>=30&&sin(r.furiaL,0,30)],
 ["o22","Limpia la oleada XXXV sin llevar provisiones",7,20,r=>r.marca>=35&&!r.prov],
 ["o23","Abate 1 000 Borrados en una vigilia",7,20,r=>r.bajas>=1000],
 ["o24","Haz desaparecer al Heraldo cuatro veces en una vigilia",7,25,r=>r.heraldos>=4]].map(([id,n,rango,ceniza,ok])=>({id,n,rango,ceniza,ok}));
/* el parte del día: [id, nombre, en contra, a favor, modificadores] */
const PARTES=[
 ["aprieta","Aprietan por el este","La mitad de las entradas, por la brecha del este","La hoguera cura un 12 %",{este:.5,hogCura:.12}],
 ["niebla","Niebla de la Ruptura","Se ve menos lejos","Los Borrados entran más despacio",{vista:.62,entraK:1.3}],
 ["noche","Noche sin luna","Faroles apagados","Suministros cada 2 a 3 oleadas",{vista:.55,sumCada:[2,3]}],
 ["elites","Élites adelantadas","Capataces desde la oleada III","+50 % de ceniza",{capDesde:2,cenizaK:1.5}],
 ["callejon","Los callejones están tomados","La mitad de las entradas, por los callejones","Respiro de 10 s",{callejon:.5,respiro:10}],
 ["lena","Leña húmeda","La hoguera no cura","Un don más tras la oleada V",{hogCura:0,donV:1}],
 ["prisa","El Heraldo tiene prisa","El Heraldo llega en la oleada VIII (y después cada diez)","Su ceniza, doble",{heraldoOff:8,heraldoCen:2}],
 ["calma","Calma tensa","Un 20 % más de Borrados por oleada","Sin furia hasta la oleada X",{nK:1.2,sinFuriaHasta:10}],
 ["relevo","Relevo de guardia","Nada","Una carga de bomba más al empezar",{bombas:1}],
 ["aviva","La mancha se aviva","La mancha frena un 10 % al héroe","+2 de ceniza por oleada mayor",{manchaFrena:.9,cenMayor:2}],
 ["puerto","Refuerzos del puerto","Un Capataz más en cada oleada mayor","Los suministros dan dos cargas de bomba",{elitesMas:1,sumBombas:2}],
 ["brasas","Brasas en las torres","La furia llega a los 35 s, no a los 45","Los braseros de las torres queman a los Borrados que pasan debajo",{retraso:35,braseros:1}],
 ["cerradura","Día de la Cerradura","El Heraldo, con un 25 % más de vida","+1 de ceniza por cada oleada limpia",{heraldoVida:.25,cenOla:1}],
 ["porton","Portón roto","Un tercio de las entradas, por el portón del sur","Hoja de cuatro dones en vez de tres",{sur:1/3,donesN:4}],
 ["viento","Viento del norte","La mancha crece el doble","Acechadores solo desde la oleada V",{manchaK:2,acechDesde:4}]].map(([id,n,contra,favor,m])=>({id,n,contra,favor,m}));
/* fortificaciones: niveles [{txt, rango, precio, m}] */
const FORT=[
 {id:"barricadas",n:"Barricadas reforzadas",L:[["Frenan un 20 % a quien pasa junto a ellas",1,15,{barricada:.2}],["Frenan un 30 %",3,45,{barricada:.3}],["Frenan un 40 % y les quitan algo de vida",5,100,{barricada:.4,barricadaHiere:1}]]},
 {id:"hoguera",n:"Hoguera mayor",L:[["Radio 200 y cura un 10 %",1,15,{hogR:200,hogCuraF:.1}],["Radio 250 y cura un 12 %",3,45,{hogR:250,hogCuraF:.12}],["También cura un poco durante la oleada",5,100,{hogR:250,hogCuraF:.12,hogOla:1}]]},
 {id:"ballesteros",n:"Ballesteros en las torres",L:[["Una saeta cada 4 s a un Borrado junto a la muralla",2,25,{ballesta:4,torres:2}],["Una saeta cada 3 s",4,60,{ballesta:3,torres:2}],["Las cuatro torres disparan",6,120,{ballesta:3,torres:4}]]},
 {id:"atalaya",n:"Vigía en la atalaya",L:[["Avisa por qué entrada llega el próximo grupo",2,25,{vigia:1}],["Avisa también de las élites",4,60,{vigia:2}]]},
 {id:"catapulta",n:"Catapulta cargada",L:[["Un disparo al grupo más grande en cada oleada mayor",3,40,{catapulta:1}],["También en cada oleada múltiplo de 3",5,80,{catapulta:2}],["Y en cada Heraldo",6,120,{catapulta:3}]]},
 {id:"armero",n:"Armero surtido",L:[["Una carga de bomba más al empezar",1,20,{bombasF:1}],["Repone una carga cada 5 oleadas",4,60,{bombasF:1,repone:5}]]},
 {id:"campana",n:"Campana templada",L:[["Respiro de 8 s",2,20,{respiroF:8}],["Respiro de 10 s",4,50,{respiroF:10}]]},
 {id:"intendencia",n:"Intendencia generosa",L:[["Los suministros dan 30 de oro",3,35,{sumOro:30}],["Y caen cada 3 a 4 oleadas",5,80,{sumOro:30,sumCadaF:[3,4]}]]},
 {id:"abrojos",n:"Abrojos en los callejones",L:[["Los callejones frenan un 25 %",2,25,{abrojos:.25}],["Frenan un 40 %",5,70,{abrojos:.4}]]},
 {id:"porton",n:"Portón atrancado",L:[["El portón del sur no se abre hasta la oleada V",3,40,{porton:5}],["No se abre hasta la oleada X",6,110,{porton:10}]]},
 {id:"altar",n:"Altar de la Cerradura",L:[["Hoja de cuatro dones tras cada oleada mayor",5,90,{altar:1}]]},
 {id:"faroles",n:"Faroles de aceite",L:[["Anulan la menor visión de la niebla y la noche sin luna",3,30,{faroles:1}]]}].map(f=>({id:f.id,n:f.n,L:f.L.map(([txt,rango,precio,m])=>({txt,rango,precio,m}))}));
/* provisiones: un solo uso; «activa» = se usa con una tecla (Z, X) durante la vigilia */
const PROV=[
 ["carta","Carta de suministro","Un cofre de suministros nada más empezar.",0,4,0],
 ["racion","Ración doble","La hoguera cura el doble en tres respiros.",1,5,0],
 ["don","Don de partida","Un don, elegido de la hoja, antes de la oleada I.",1,8,0],
 ["vendas","Vendas de campaña","Una vez: recuperas un 25 % de vida.",1,5,1],
 ["brea","Barril de brea","Una vez: prendes la brecha más cercana y arde durante una oleada.",2,6,1],
 ["sal","Sal de la Línea Blanca","Una vez: apaga la furia al momento.",2,6,1],
 ["piedra","Piedra de afilar","+15 % de daño hasta la oleada V.",2,6,0],
 ["saco","Saco de ceniza","+50 % de ceniza en esta vigilia.",3,10,0],
 ["cuerda","Cuerda de relevo","Si caes, te llevas el 75 % de la ceniza y no la mitad.",4,12,0],
 ["cuerno","Cuerno de los Custodios","Una vez: bajan dos Custodios de la muralla y golpean durante 30 s.",4,12,1],
 ["mapa","Mapa del intendente","La primera oleada mayor llega sin élites.",4,10,0],
 ["estandarte","Estandarte de la Cerradura","Una vez: durante esa oleada, los Borrados cercanos pegan un 20 % menos.",5,10,1]].map(([id,n,txt,rango,precio,activa])=>({id,n,txt,rango,precio,activa}));
/* adornos: sin efecto en el juego. g = grupo (solo se lleva uno de cada grupo a la vez) */
const ADORNOS=[
 ["llama-azul","llama","Llama azul de la Cerradura",1,10],["llama-verde","llama","Llama verde de brasa",3,10],["llama-blanca","llama","Llama blanca de la Línea",5,10],
 ["est-cerradura","estandarte","Estandarte de la Cerradura negra",2,15],["est-varek","estandarte","Estandarte de Varek's Hold",2,15],["est-custodios","estandarte","Estandarte de los Custodios",2,15],
 ["marco-hierro","marco","Marco de hierro para la insignia",1,10],["marco-plata","marco","Marco de plata para la insignia",4,25],["marco-oro","marco","Marco de oro para la insignia",6,50],
 ["tapas-negro","tapas","Tapas de cuero negro para el libro",2,15],["tapas-rojo","tapas","Tapas de cuero rojo para el libro",2,15],["tapas-hierro","tapas","Tapas de hierro para el libro",2,15],
 ["sello","sello","Sello de lacre en las páginas de las marcas",3,20],
 ["tambor","tambor","Tambor de la vigilia: otro redoble al empezar cada oleada",3,20],
 ["capa","capa","Capa de la guardia sobre el héroe en la Brecha",5,40]].map(([id,g,n,rango,precio])=>({id,g,n,rango,precio}));
const ETAPAS=[["Resquebrajado",0,0],["Apuntalado",50,10],["Remendado",150,20],["Firme",350,40],["Inquebrantable",700,80]].map(([n,desde,premio])=>({n,desde,premio}));
/* trofeos: [id, nombre, cómo, ¿cuelga en la pared?, comprobación (C = compañía ya actualizada, r = resumen, hvs = héroes)] */
const TROFEOS=[
 ["sangre","Primera sangre","Limpiar la oleada I",0,(C,r)=>r&&r.marca>=1],
 ["mascara","La máscara del Umbral","Hacer desaparecer al primer Heraldo",1,(C,r)=>r&&r.heraldos>=1],
 ["tres","Tres veces vuelve","Tres Heraldos en una vigilia",0,(C,r)=>r&&r.heraldos>=3],
 ["rasgado","Estandarte rasgado","Limpiar la oleada XX",1,(C,r)=>r&&r.marca>=20],
 ["cadena","Cadena rota","Limpiar la oleada XXX",1,(C,r)=>r&&r.marca>=30],
 ["yelmo","El yelmo del Umbral","Limpiar la oleada XL",1,(C,r)=>r&&r.marca>=40],
 ["sincalor","Sin calor","Diez oleadas seguidas sin pisar la hoguera",0,(C,r)=>r&&r.sinHoguera>=10],
 ["montana","Montaña de ceniza","1 000 abatidos entre toda la compañía",1,C=>C.libro.cronica.bajas>=1000],
 ["diezmil","Diez mil","10 000 abatidos entre toda la compañía",0,C=>C.libro.cronica.bajas>=10000],
 ["campanilla","La campanilla","Siete días seguidos con al menos una vigilia",1,C=>racha(C.libro.dias)>=7],
 ["leal","Leal","25 órdenes cumplidas entre toda la compañía",0,C=>C.libro.cronica.ordenes>=25],
 ["dorado","Estandarte de la Cerradura","Un héroe llega a Hermano de la Cerradura",1,(C,r,hvs)=>(hvs||[]).some(v=>v&&v.rango>=7)],
 ["guardia","Toda la guardia","Todos los héroes de la compañía, al menos Centinela",0,(C,r,hvs)=>(hvs||[]).length>0&&(hvs||[]).every(v=>v&&v.rango>=2)],
 ["firme","Muro firme","El Muro llega a «Firme»",0,C=>C.libro.cronica.acum>=350],
 ["angular","Piedra angular","El Muro llega a «Inquebrantable»",1,C=>C.libro.cronica.acum>=700],
 ["rasguno","Sin un rasguño","Limpiar una oleada mayor sin recibir daño",0,(C,r)=>r&&r.mayorSinDano>=1]].map(([id,n,como,pared,ok])=>({id,n,como,pared,ok}));
const CEN={ola:1,mayor:2,heraldo:5,cae:.5,cuerda:.75,primera:{cada:3,tope:10}};
const D={RANGOS,ORDENES,PARTES,FORT,PROV,ADORNOS,ETAPAS,TROFEOS,CEN,MAXPROV:2};
/* ================= utilidades ================= */
const dos=n=>("0"+n).slice(-2);
const hoy=(d)=>{d=d||new Date();return d.getFullYear()+"-"+dos(d.getMonth()+1)+"-"+dos(d.getDate())};
const fecha=f=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(f||"");if(!m)return String(f||"");const MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];return(+m[3])+" de "+MES[+m[2]-1]};
const diaN=f=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(f||"");return m?Math.round(Date.UTC(+m[1],+m[2]-1,+m[3])/864e5):NaN};
/* días seguidos con vigilia, contando hacia atrás desde el último */
function racha(L){const N=[...new Set((L||[]).map(diaN).filter(x=>!isNaN(x)))].sort((a,b)=>b-a);let n=N.length?1:0;for(let i=1;i<N.length&&N[i]===N[i-1]-1;i++)n++;return n}
/* el parte de un día: sale solo de la fecha (el mismo en todos los aparatos) */
function parteDe(f){let h=2166136261;for(const c of String(f||hoy()))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return PARTES[h%PARTES.length]}
const orden=id=>ORDENES.find(o=>o.id===id);
const etapa=n=>{let i=0;for(let k=0;k<ETAPAS.length;k++)if(n>=ETAPAS[k].desde)i=k;return i};
/* ================= estado de la compañía ================= */
function nuevo(){return{v:1,ceniza:0,fort:{},prov:{},ador:{},usa:{},
 libro:{heroes:{},mejores:[],partes:{},ordenes:[],trofeos:{},memorial:[],dias:[],
  cronica:{acum:0,vigilias:0,bajas:0,heraldos:0,seg:0,ceniza:0,ordenes:0,etapas:{}}},
 pendiente:{trofeos:[],etapa:0},campana:null,bolsa:null,pueblo:null}}   /* pueblo (2026-12-27): qué sitios están abiertos (pueblo.js) */   /* bolsa (2026-12-27): el oro y los materiales de la compañía (compania.js) */
/* lee lo guardado (o el libro viejo de la Brecha, «psn-brecha-v1»: {heroes, mejores}) y lo completa sin perder nada */
function lee(x,viejo){const C=nuevo();const o=x&&typeof x==="object"&&!Array.isArray(x)?x:null;
 if(o){for(const k of["ceniza"])C[k]=Math.max(0,Math.floor(+o[k]||0));for(const k of["fort","prov","ador","usa"])if(o[k]&&typeof o[k]==="object")C[k]=Object.assign({},o[k]);
  const L=o.libro||{};for(const k of["heroes","partes","trofeos"])if(L[k]&&typeof L[k]==="object"&&!Array.isArray(L[k]))C.libro[k]=Object.assign({},L[k]);
  for(const k of["mejores","ordenes","memorial","dias"])if(Array.isArray(L[k]))C.libro[k]=L[k].slice();
  if(L.cronica)C.libro.cronica=Object.assign(C.libro.cronica,L.cronica,{etapas:Object.assign({},L.cronica.etapas||{})});
  if(o.pendiente)C.pendiente={trofeos:Array.isArray(o.pendiente.trofeos)?o.pendiente.trofeos.slice():[],etapa:+o.pendiente.etapa||0};
  /* la campaña por la Puerta (2026-12-12): el avance de la compañía viaja dentro de la vigilia; campana.js (CAMP.lee) la completa */
  if(o.campana&&typeof o.campana==="object"&&!Array.isArray(o.campana))C.campana=JSON.parse(JSON.stringify(o.campana));
  if(o.bolsa&&typeof o.bolsa==="object"&&!Array.isArray(o.bolsa))C.bolsa=JSON.parse(JSON.stringify(o.bolsa));
  if(o.pueblo&&typeof o.pueblo==="object"&&!Array.isArray(o.pueblo))C.pueblo=JSON.parse(JSON.stringify(o.pueblo))}
 if(viejo&&typeof viejo==="object"){if(viejo.heroes&&typeof viejo.heroes==="object")for(const k in viejo.heroes)if(!C.libro.heroes[k])C.libro.heroes[k]=viejo.heroes[k];
  if(Array.isArray(viejo.mejores)&&!C.libro.mejores.length)C.libro.mejores=viejo.mejores.slice()}
 return C}
/* lo de un héroe (h.vigilia), completado */
function heroe(h){const v=h&&h.vigilia&&typeof h.vigilia==="object"?h.vigilia:{};
 const r={rango:Math.max(0,Math.min(7,Math.floor(+v.rango||0))),ordenes:Math.max(0,Math.floor(+v.ordenes||0)),abiertas:Array.isArray(v.abiertas)?v.abiertas.filter(orden):[],
  ultima:v.ultima||"",prueba:v.prueba&&v.prueba.id?{id:v.prueba.id,aceptada:!!v.prueba.aceptada}:null,ascenso:+v.ascenso||0,presentado:!!v.presentado,dia:v.dia||"",mejor:+v.mejor||0};
 if(h)h.vigilia=r;return r}
const rango=hv=>RANGOS[(hv&&hv.rango)||0];
const rangoCompania=hvs=>Math.max(0,...(hvs||[]).map(v=>(v&&v.rango)||0));
/* repone las órdenes abiertas hasta tres: de su rango o de los de debajo, al menos una de su rango si la hay, sin repetir la última */
function reparte(hv,az){az=az||Math.random;const tengo=new Set(hv.abiertas);
 while(hv.abiertas.length<3){const pool=ORDENES.filter(o=>o.rango<=hv.rango&&!tengo.has(o.id)&&o.id!==hv.ultima);if(!pool.length)break;
  const suyas=pool.filter(o=>o.rango===hv.rango),deSuRango=hv.abiertas.some(id=>orden(id).rango===hv.rango);
  const P=!deSuRango&&suyas.length?suyas:pool,o=P[Math.floor(az()*P.length)%P.length];hv.abiertas.push(o.id);tengo.add(o.id)}
 return hv}
/* la prueba que Orsen puede dar ahora (o null): solo con el rango anterior y las órdenes; nunca con un ascenso pendiente */
function ofrecePrueba(hv){if(!hv||!hv.presentado||hv.ascenso||hv.rango>=7)return null;const R=RANGOS[hv.rango+1];return hv.ordenes>=R.ord?R.prueba:null}
function presenta(hv,az){if(!hv.presentado){hv.presentado=true}reparte(hv,az);const p=ofrecePrueba(hv);if(p&&(!hv.prueba||hv.prueba.id!==p.id))hv.prueba={id:p.id,aceptada:false};return hv}
function acepta(hv){const p=ofrecePrueba(hv);if(!p)return false;hv.prueba={id:p.id,aceptada:true};return true}
/* la ceremonia: solo en la sala. Devuelve el rango nuevo (o 0) */
function asciende(hv,az){if(!hv||!hv.ascenso)return 0;hv.rango=Math.min(7,hv.ascenso);hv.ascenso=0;hv.prueba=null;hv.abiertas=hv.abiertas.filter(id=>orden(id));presenta(hv,az);return hv.rango}
/* ================= la Intendencia ================= */
/* ¿se puede comprar? → {ok, precio, rango, por} (por: «rango», «ceniza», «tope») */
function puede(C,id,rH,rC){const f=FORT.find(x=>x.id===id);
 if(f){const n=(C.fort[id]||0);if(n>=f.L.length)return{ok:false,por:"tope"};const N=f.L[n];return N.rango>rC?{ok:false,por:"rango",rango:N.rango,precio:N.precio}:C.ceniza<N.precio?{ok:false,por:"ceniza",precio:N.precio,rango:N.rango}:{ok:true,precio:N.precio,rango:N.rango,nivel:n+1}}
 const p=PROV.find(x=>x.id===id);if(p)return p.rango>rH?{ok:false,por:"rango",rango:p.rango,precio:p.precio}:C.ceniza<p.precio?{ok:false,por:"ceniza",precio:p.precio,rango:p.rango}:{ok:true,precio:p.precio,rango:p.rango};
 const a=ADORNOS.find(x=>x.id===id);if(a)return C.ador[id]?{ok:false,por:"tiene"}:a.rango>rC?{ok:false,por:"rango",rango:a.rango,precio:a.precio}:C.ceniza<a.precio?{ok:false,por:"ceniza",precio:a.precio,rango:a.rango}:{ok:true,precio:a.precio,rango:a.rango};
 return{ok:false,por:"nada"}}
function compra(C,id,rH,rC){const q=puede(C,id,rH,rC);if(!q.ok)return q;C.ceniza-=q.precio;
 if(FORT.some(f=>f.id===id))C.fort[id]=(C.fort[id]||0)+1;
 else if(PROV.some(p=>p.id===id))C.prov[id]=(C.prov[id]||0)+1;
 else{const a=ADORNOS.find(x=>x.id===id);C.ador[id]=1;C.usa[a.g]=id}
 return q}
/* lleva (o deja) un adorno comprado */
function usaAdorno(C,id){const a=ADORNOS.find(x=>x.id===id);if(!a||!C.ador[id])return false;if(C.usa[a.g]===id)delete C.usa[a.g];else C.usa[a.g]=id;return true}
/* ================= lo que la Brecha recibe ================= */
/* junta el parte, las fortificaciones, las provisiones y los adornos en un solo objeto de modificadores (rt-brecha.js lo lee como est.brecha.vm) */
function mods(C,parte,prov){const m={};
 for(const f of FORT){const n=(C&&C.fort[f.id])||0;if(n)Object.assign(m,f.L[n-1].m)}
 const P=parte&&parte.m?parte.m:{};for(const k in P)m[k]=P[k];
 /* lo que dan dos fuentes a la vez se suma o manda la mejor */
 if(m.hogCuraF!=null&&P.hogCura==null)m.hogCura=m.hogCuraF;else if(m.hogCuraF!=null&&P.hogCura>0)m.hogCura=Math.max(P.hogCura,m.hogCuraF);
 if(m.respiroF)m.respiro=Math.max(m.respiro||0,m.respiroF);
 if(m.sumCadaF&&!P.sumCada)m.sumCada=m.sumCadaF;
 m.bombas=(P.bombas||0)+(m.bombasF||0);
 if(m.faroles&&m.vista)delete m.vista;
 m.prov={};for(const id of prov||[])m.prov[id]=(m.prov[id]||0)+1;
 m.activas=(prov||[]).filter(id=>(PROV.find(p=>p.id===id)||{}).activa);
 if(m.prov.saco)m.cenizaK=(m.cenizaK||1)*1.5;
 if(m.prov.racion)m.racion=3;
 if(m.prov.piedra)m.piedra=5;
 if(m.prov.mapa)m.mapa=1;
 if(m.prov.carta)m.carta=1;
 if(m.prov.don)m.donInicio=1;
 const u=(C&&C.usa)||{};m.llama=u.llama||"";m.estandarte=u.estandarte||"";m.tambor=!!u.tambor;m.capa=!!u.capa;
 return m}
/* ================= al acabar la vigilia ================= */
/* res: resumen de la vigilia (RTBR.resumen) + {motivo, marca, t, bajas, oleada}. ctx: {clave, heroe, fecha, parte, hvs (los demás héroes), az}
   Devuelve el informe de lo que ha pasado (para el pergamino final y para Orsen). Cambia C y hv. */
function cierra(C,hv,res,ctx){ctx=ctx||{};const f=ctx.fecha||hoy(),L=C.libro,cr=L.cronica,P=ctx.parte||parteDe(f),m=res.vm||{},az=ctx.az||Math.random;
 const inf={ceniza:0,cenizaVig:0,ordenes:[],prueba:null,primera:0,trofeos:[],etapa:0,marcaNueva:false,diaNuevo:false};
 /* 1 · la ceniza de la vigilia */
 let c=res.limpias*CEN.ola+res.mayores*(CEN.mayor+(m.cenMayor||0))+res.heraldos*CEN.heraldo*(m.heraldoCen||1)+res.limpias*(m.cenOla||0);
 c*=m.cenizaK||1;const pct=res.motivo==="retirada"?1:(m.prov&&m.prov.cuerda?CEN.cuerda:CEN.cae);inf.cenizaVig=Math.floor(c*pct);inf.ceniza+=inf.cenizaVig;
 /* 2 · órdenes (cuentan aunque caiga, si lo pedido se logró) */
 if(hv&&hv.presentado){const quedan=[];for(const id of hv.abiertas){const o=orden(id);if(o&&o.ok(res)){inf.ordenes.push(o);hv.ordenes++;cr.ordenes++;inf.ceniza+=o.ceniza;hv.ultima=id;
    L.ordenes.unshift({heroe:ctx.heroe||"",id,n:o.n,fecha:f,ceniza:o.ceniza});}else quedan.push(id)}
  hv.abiertas=quedan;if(L.ordenes.length>100)L.ordenes.length=100;
  /* 3 · la prueba de ascenso: solo si estaba ACEPTADA. El ascenso queda pendiente hasta la sala */
  if(hv.prueba&&hv.prueba.aceptada&&!hv.ascenso){const R=RANGOS[hv.rango+1];if(R&&R.prueba.id===hv.prueba.id&&hv.ordenes>=R.ord&&R.prueba.ok(res)){hv.ascenso=hv.rango+1;hv.prueba=null;inf.prueba=R.prueba}}
  reparte(hv,az)}
 /* 4 · la primera vigilia del día de este héroe */
 if(hv&&hv.dia!==f){hv.dia=f;inf.primera=Math.min(CEN.primera.tope,Math.floor(res.marca/CEN.primera.cada));inf.ceniza+=inf.primera}
 /* 5 · el libro: marcas, el día, el memorial */
 const r={heroe:ctx.heroe||"",ola:res.marca,t:Math.round(res.t||0),bajas:res.bajas||0,fecha:f};
 if(res.marca>=1){const prev=L.heroes[ctx.clave];if(!prev||r.ola>prev.ola||(r.ola===prev.ola&&r.t<prev.t)){L.heroes[ctx.clave]=r;inf.marcaNueva=true}
  L.mejores.push(r);L.mejores.sort((a,b)=>b.ola-a.ola||a.t-b.t);L.mejores.length=Math.min(5,L.mejores.length);
  if(hv)hv.mejor=Math.max(hv.mejor||0,res.marca)}
 const dd=L.partes[f]||{parte:P.id,ola:0,heroe:""};dd.parte=P.id;if(res.marca>dd.ola){dd.ola=res.marca;dd.heroe=ctx.heroe||"";inf.diaNuevo=true}L.partes[f]=dd;
 {const K=Object.keys(L.partes).sort().reverse();for(const k of K.slice(30))delete L.partes[k]}
 if(res.motivo!=="retirada"&&res.oleada>=1){L.memorial.unshift({heroe:ctx.heroe||"",ola:res.oleada,bajas:res.bajas||0,fecha:f,dejo:res.motivo==="abandono"?1:0});if(L.memorial.length>100)L.memorial.length=100}
 if(!L.dias.includes(f)){L.dias.push(f);L.dias.sort();if(L.dias.length>60)L.dias=L.dias.slice(-60)}
 /* 6 · la crónica y el Muro */
 const e0=etapa(cr.acum);cr.acum+=res.limpias;cr.vigilias++;cr.bajas+=res.bajas||0;cr.heraldos+=res.heraldos;cr.seg+=Math.round(res.t||0);
 const e1=etapa(cr.acum);for(let k=e0+1;k<=e1;k++){inf.ceniza+=ETAPAS[k].premio;cr.etapas[k]=f;inf.etapa=k;C.pendiente.etapa=k}
 cr.ceniza+=inf.ceniza;C.ceniza+=inf.ceniza;
 /* 7 · trofeos nuevos */
 const hvs=(ctx.hvs||[]).concat(hv?[hv]:[]);
 for(const T of TROFEOS)if(!L.trofeos[T.id]&&T.ok(C,res,hvs)){L.trofeos[T.id]={fecha:f,heroe:ctx.heroe||""};inf.trofeos.push(T);if(T.pared)C.pendiente.trofeos.push(T.id)}
 return inf}
/* trofeos que no dependen de una vigilia (al ascender en la sala: «Toda la guardia», «Estandarte de la Cerradura») */
function revisa(C,hvs,quien,f){const L=C.libro,N=[];for(const T of TROFEOS)if(!L.trofeos[T.id]&&T.ok(C,null,hvs)){L.trofeos[T.id]={fecha:f||hoy(),heroe:quien||""};N.push(T);if(T.pared)C.pendiente.trofeos.push(T.id)}return N}
return{D,ROM,nuevo,lee,heroe,rango,rangoCompania,reparte,ofrecePrueba,presenta,acepta,asciende,parteDe,hoy,fecha,racha,etapa,orden,puede,compra,usaAdorno,mods,cierra,revisa};
})();
