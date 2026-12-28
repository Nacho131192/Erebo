/* LA COMPAÑÍA (2026-12-27). Diseño y decisiones de Nacho: docs/pueblo.md (maqueta del pueblo, decisión 3A: «Una bolsa, la de la compañía»).
   EL ORO Y LOS MATERIALES SON DE TODOS. Antes cada héroe tenía su bolsa (h.gold) y sus materiales (h.mat = {ling, ascua, esq}); con tres héroes había
   tres bolsas, cada compra preguntaba a quién se le cobraba y el héroe que no salía no ganaba nada.
   CÓMO ESTÁ HECHO, para no tocar una por una las cincuenta líneas que cobran y pagan (Mercado, Herrería, Puerto, Filo, expedición, travesías):
   a cada héroe de la compañía se le ATA la bolsa. Su «gold» y su «mat» dejan de ser datos suyos y pasan a ser dos puertas a la bolsa común:
   leer h.gold da el oro de la compañía y escribirlo lo cambia, sea el héroe que sea. No se guardan con el héroe (no salen en su JSON): la bolsa
   se guarda una sola vez, dentro de la vigilia (psn-vigilia-v1 y, con cuenta, la tabla «vigilias»), como el avance de la campaña.
   EL TRASLADO: un héroe con bolsa propia (partidas de antes del 27-12-2026, o bajadas de una cuenta que aún no se ha subido) la vuelca en la
   común al atarlo. Nadie pierde nada: las tres bolsas se suman.
   Un héroe que NO es de la compañía (el de prueba, las copias de las misiones en obras, Ilmar Roca) no tiene bolsa: cobra y paga en el aire.
   EL HÉROE ACTIVO: para quién se compra, se forja y con quién se sale si no se dice otra cosa. Se recuerda por su figura (psn-activo).
   LA MOCHILA TAMBIÉN (2026-12-28, paso 4 del pueblo; era parte de la decisión 3A): lo que se compra o se encuentra y no se lleva puesto está en
   una sola mochila, la de la compañía, y se lo puede poner cualquiera. Va dentro de la bolsa (bolsa().moch = [{n, q?} | null], MOCH casillas) y
   se hace igual que el oro: el «bag» de cada héroe atado es una puerta a ella y no se guarda con él. Al atarlo, lo que llevara en la suya pasa a
   la común (los consumibles iguales se apilan); si no caben, la mochila crece: no se pierde nada. El cinto (h.inv) y las pociones siguen siendo de cada uno.
   Sin canvas ni DOM: lo prueba tools/prueba-compania.mjs.
   API: CIA.bolsa() → {oro, mat:{ling,ascua,esq}, t} · CIA.ata(lista) → cuánto oro ha trasladado · CIA.deNube(lista) · CIA.mezcla(navegador,cuenta) · CIA.guarda() · CIA.alDia()
        CIA.activo(lista) · CIA.activa(h) · CIA.on(f) · CIA.MAT */
const CIA=(()=>{
const MAT=["ling","ascua","esq"],CLAVE="psn-activo",MOCH=30;   /* MOCH: casillas de la mochila de la compañía */
const cosa=c=>c&&typeof c==="object"&&typeof c.n==="string"&&c.n?(c.q>1?{n:c.n,q:Math.round(c.q)}:{n:c.n}):null;
const apila=n=>{try{return typeof EQ!=="undefined"&&!!(EQ.data&&EQ.data.consumibles&&Object.prototype.hasOwnProperty.call(EQ.data.consumibles,n))}catch(e){return false}};
const hayVig=()=>typeof VIGN!=="undefined";
const ent=v=>Math.max(0,Math.round(+v||0));
const limpia=b=>{const o=b&&typeof b==="object"&&!Array.isArray(b)?b:{},m=o.mat&&typeof o.mat==="object"?o.mat:{};return{oro:ent(o.oro),mat:{ling:ent(m.ling),ascua:ent(m.ascua),esq:ent(m.esq)},moch:Array.isArray(o.moch)?o.moch.map(cosa):[],t:+o.t||0,tm:+o.tm||0}};   /* tm: cuándo se usó la mochila por última vez (0 = solo tiene lo trasladado) */
let mem=null,sucia=false,tAv=0;const subs=[];
/* la bolsa viva: siempre se pide de nuevo, porque al entrar en la cuenta la vigilia entera se cambia por otra */
function bolsa(){if(hayVig()){const V=VIGN.get();if(!V.bolsa||typeof V.bolsa!=="object"||!V.bolsa.mat)V.bolsa=limpia(V.bolsa);if(!Array.isArray(V.bolsa.moch))V.bolsa.moch=[];return V.bolsa}return mem||(mem=limpia(null))}
/* la mochila de la compañía: siempre el mismo array mientras no se cambie la bolsa entera */
const mochila=()=>bolsa().moch;
/* mete un objeto: los consumibles iguales se apilan; lo demás, a la primera casilla libre y, si no la hay, la mochila crece */
function mete(c){const M=mochila(),o=cosa(c);if(!o)return;if(apila(o.n)){const j=M.findIndex(x=>x&&x.n===o.n);if(j>=0){M[j].q=(M[j].q||1)+(o.q||1);return}}
 const i=M.findIndex(x=>!x);if(i>=0)M[i]=o;else M.push(o)}
const avisa=()=>{if(tAv)return;tAv=1;const f=()=>{tAv=0;subs.forEach(g=>{try{g()}catch(e){}})};typeof requestAnimationFrame==="function"?requestAnimationFrame(f):f()};
const toca=()=>{bolsa().t=Date.now();sucia=true;avisa()};
const atado=h=>{const d=Object.getOwnPropertyDescriptor(h,"gold");return!!(d&&d.get)};
/* ata un héroe a la bolsa; si traía la suya, la vuelca. Devuelve el oro trasladado */
function ataUno(h){if(!h||typeof h!=="object"||atado(h))return 0;const o=ent(h.gold),M=h.mat&&typeof h.mat==="object"?h.mat:null;let n=0;
 const suya=Array.isArray(h.bag)?h.bag.filter(c=>c&&c.n):[];if(suya.length){suya.forEach(mete);sucia=migra=true;avisa()}   /* su mochila pasa a la de todos (el traslado no cuenta como usarla) */
 delete h.bag;Object.defineProperty(h,"bag",{get:mochila,set:()=>{},enumerable:false,configurable:true});
 if(o||M&&MAT.some(k=>ent(M[k]))){const b=bolsa();b.oro+=o;n=o;if(M)for(const k of MAT)b.mat[k]+=ent(M[k]);sucia=true;avisa()}   /* el traslado no cuenta como «tocada» (t): eso es solo cobrar y pagar de verdad */
 delete h.gold;delete h.mat;
 Object.defineProperty(h,"gold",{get:()=>bolsa().oro,set:v=>{const b=bolsa(),n2=ent(v);if(n2!==b.oro){b.oro=n2;toca()}},enumerable:false,configurable:true});
 /* quien escribe h.mat={} quiere «empezar de vacío»: aquí no pisa la bolsa. Lo que cambia dentro (M.ling+=2) sí la cambia: es el mismo objeto */
 Object.defineProperty(h,"mat",{get:()=>bolsa().mat,set:()=>{},enumerable:false,configurable:true});return n}
/* junta los montones del mismo consumible (al trasladar las mochilas puede que el catálogo aún no esté cargado y queden dos) */
function apilaTodo(){const M=mochila();for(let i=1;i<M.length;i++){const c=M[i];if(!c||!apila(c.n))continue;const j=M.findIndex(x=>x&&x.n===c.n);if(j<i){M[j].q=(M[j].q||1)+(c.q||1);M[i]=null;sucia=migra=true}}}
function ata(L){let n=0;for(const h of L||[])n+=ataUno(h);apilaTodo();return n}
/* los héroes acaban de bajar de la cuenta y sustituyen a los del navegador. Si traen bolsa propia (la cuenta es de antes del 27-12-2026):
   · con la bolsa común aún sin estrenar (t = 0: solo tiene lo trasladado de los héroes de este navegador, que acaban de ser sustituidos),
     manda la cuenta y la común se rehace con la suya; si no, se contaría dos veces;
   · con la bolsa ya en uso (t > 0), lo que traigan se suma: es oro ganado desde una página sin actualizar. */
function deNube(L){const propia=(L||[]).some(h=>h&&!atado(h)&&(ent(h.gold)||h.mat&&MAT.some(k=>ent(h.mat[k]))||Array.isArray(h.bag)&&h.bag.some(c=>c&&c.n)));if(propia&&!bolsa().t){const b=bolsa();b.oro=0;for(const k of MAT)b.mat[k]=0}
 /* la mochila, igual que el oro, con su propia marca (tm): si traen la suya y la común solo tiene lo trasladado de este navegador, manda la cuenta */
 if((L||[]).some(h=>h&&!atado(h)&&Array.isArray(h.bag)&&h.bag.some(c=>c&&c.n))&&!bolsa().tm)mochila().length=0;return ata(L)}
/* navegador (a) y cuenta (b), al entrar: manda la de la cuenta si la tiene, como con los héroes (nube.js); si la cuenta aún no tiene bolsa, la del navegador */
function mezcla(a,b){const r=b?limpia(b):a?limpia(a):null;
 if(r&&b&&a&&!Array.isArray(b.moch)&&Array.isArray(a.moch))r.moch=limpia(a).moch;   /* la bolsa de la cuenta es de antes de la mochila común: no borra la de este navegador */
 return r}
/* se guarda con la vigilia, y solo si algo ha cambiado (los materiales se suman por dentro, sin pasar por aquí: por eso se compara) */
let ult=null,ultM=null,migra=false;
function guarda(){const sm=JSON.stringify(mochila());if(ultM!==null&&sm!==ultM&&!migra)bolsa().tm=Date.now();ultM=sm;migra=false;   /* la mochila se toca por dentro (es un array): se nota al guardar */
 const s=JSON.stringify(bolsa());if(ult===null&&!sucia){ult=s;return false}   /* la primera vez solo se toma nota de cómo está: abrir el juego no es tocar la bolsa */
 if(s===ult&&!sucia)return false;if(ult!==null&&s!==ult&&!sucia)bolsa().t=Date.now();ult=JSON.stringify(bolsa());sucia=false;if(hayVig())VIGN.guarda();avisa();return true}
/* la bolsa acaba de cambiarse entera desde fuera (al entrar en la cuenta): se toma nota de cómo queda y se repinta quien la enseñe */
function alDia(){ult=JSON.stringify(bolsa());ultM=JSON.stringify(mochila());sucia=false;avisa()}
/* ---------- el héroe activo ---------- */
const lee=()=>{try{return typeof localStorage!=="undefined"&&localStorage.getItem(CLAVE)||""}catch(e){return""}};
let act=lee();
function activo(L){L=L||[];return L.find(h=>h&&h.fig===act)||L[0]||null}
function activa(h){if(!h||!h.fig||h.fig===act)return;act=h.fig;try{if(typeof localStorage!=="undefined")localStorage.setItem(CLAVE,act)}catch(e){}avisa()}
return{MAT,MOCH,bolsa,mochila,mete,ata,deNube,mezcla,limpia,guarda,alDia,activo,activa,atado,on:f=>subs.push(f)};
})();
