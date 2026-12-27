/* PRIMEROS PASOS (2026-12-26): enseñar jugando. Nada de hojas de instrucciones: cada consejo sale la primera vez que hace falta, cuando lo que explica está
   pasando en pantalla, y no vuelve a salir. Uno cada vez, y con las teclas del aparato que se está usando.
   Qué se ha visto ya: opc.visto (bits), en psn-rt-v1. «Volver a ver los consejos», en Opciones, lo pone a cero.
   Lo llama expedicion.js una vez por paso.   API: PASOS1.mira(est) · PASOS1.monta({visto,guarda}) · PASOS1.olvida() */
const PASOS1=(()=>{
let V=0,guarda=()=>{},ya=null,t0=0,libre=0,est0=null;
const TAC=()=>!!document.querySelector("#exped .exUi[data-tactil]"),b=t=>"<b>"+t+"</b>",esq=()=>MANDO.hay()?b("A"):TAC()?"la "+b("mancha grande"):b("Espacio"),hab=()=>MANDO.hay()?b("X"):TAC()?"una "+b("mancha pequeña"):b("1");
const cerca=(e,q,d)=>Math.hypot(q.x-e.heroe.x,q.y-e.heroe.y)<d;
/* cuándo sale · qué dice · cuándo sobra */
const L=[
 {si:e=>e.t>1.4,txt:()=>MANDO.hay()?"Muévete con la "+b("palanca")+". Tu héroe ataca solo a quien tenga más cerca.":TAC()?"Arrastra el dedo por la "+b("izquierda")+" para moverte. Tu héroe ataca solo.":"Muévete con "+b("W A S D")+". Tu héroe ataca solo a quien tenga más cerca.",no:(e,m)=>m.anda>1.6},
 {si:e=>e.avisos.some(a=>a.de&&a.forma==="cono"&&cerca(e,a,190)),txt:()=>"La gota roja avisa: va a pegar. Pulsa "+esq()+" para apartarte.",no:(e,m)=>e.nuevo.cuenta.esquivas>m.esq},
 {si:e=>RTN.listo(e)&&e.bajas>1,txt:()=>"Rombos llenos: el próximo es un "+b("golpe fuerte")+". Acércate a varios a la vez.",no:(e,m)=>e.nuevo.cuenta.fuertes>m.fue},
 {si:e=>e.bajas>4&&(e.heroe.hab||[]).some(s=>s.cd<=0&&(s.d.coste||0)<=e.heroe.pw)&&e.borrados.filter(q=>!q.muerto&&cerca(e,q,320)).length>2,txt:()=>"Tienes una habilidad lista. Pulsa "+hab()+". Los golpes fuertes te la devuelven antes.",no:(e,m)=>(e.heroe.hab||[]).some(s=>s.cd>0)},
 {si:e=>!!e.heroe.justa,txt:()=>b("Esquiva justa")+": saliste en el último instante. Tu siguiente golpe hace el doble.",seg:4},
 {si:e=>e.borrados.some(q=>!q.muerto&&!q.jefe&&RTN.quiebreDe(q)&&cerca(e,q,420)),txt:()=>"Ese aguanta mucho. Los golpes fuertes le dejan marcas: cuando se llenan, "+b("se quiebra")+" y queda vendido.",no:(e,m)=>e.nuevo.cuenta.quiebres>m.qui,seg:9},
 {si:e=>e.avisos.some(a=>a.de&&a.de.tipo==="tirador"),txt:()=>"Un "+b("tirador")+". Sal de la raya antes de que dispare y ve a por él.",seg:6},
 {si:e=>e.borrados.some(q=>q.tipo==="lamento"&&q.canta>0&&cerca(e,q,460)),txt:()=>"Alguien "+b("canta")+". Mientras dure, los de su círculo aguantan mucho más. Ve primero a por ella; un golpe fuerte la calla.",no:e=>!e.borrados.some(q=>q.tipo==="lamento"),seg:9},
 {si:e=>e.borrados.some(q=>q.tipo==="espectro"&&q.fase===2&&cerca(e,q,420)),txt:()=>"Va por debajo del suelo. Sigue la "+b("mancha")+": saldrá a tu espalda. Apártate del círculo y dale mientras se recupera.",seg:9},
 {si:e=>e.avisos.some(a=>a.de&&a.de.tipo==="jinete"),txt:()=>"Un "+b("Jinete")+" va a cargar por esa raya. Si acaba en un muro (la barra dorada), se estrella y queda vendido.",seg:9},
 {si:e=>e.avisos.some(a=>a.de&&a.de.tipo==="costurera"),txt:()=>"La "+b("Costurera")+" lanza su aguja por esa raya. Si te alcanza, te cose la boca: tres segundos sin habilidades.",seg:8}];
let m={};
function mira(est){if(!est.nuevo||est.fin||V===(1<<L.length)-1&&!ya)return;if(est!==est0){est0=est;ya=null;libre=0;m={anda:0};RTU.consejo(null)}
 if(est.heroe.mov>.4)m.anda+=1/30;
 if(ya!=null){const q=L[ya],d=est.t-t0;if(q.no&&q.no(est,m)&&d>.8||d>(q.seg||8)){V|=1<<ya;guarda(V);ya=null;libre=est.t+1.6;RTU.consejo(null)}return}
 if(est.t<libre)return;for(let i=0;i<L.length;i++)if(!(V&1<<i)&&(i===0||V&1||est.t>6)&&L[i].si(est)){ya=i;t0=est.t;Object.assign(m,{esq:est.nuevo.cuenta.esquivas,fue:est.nuevo.cuenta.fuertes,qui:est.nuevo.cuenta.quiebres});RTU.consejo(L[i].txt());return}}
return{mira,monta(o){V=+o.visto||0;guarda=o.guarda||guarda},olvida(){V=0;ya=null;guarda(0)},n:L.length};
})();
