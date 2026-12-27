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
   Sin canvas ni DOM: lo prueba tools/prueba-compania.mjs.
   API: CIA.bolsa() → {oro, mat:{ling,ascua,esq}, t} · CIA.ata(lista) → cuánto oro ha trasladado · CIA.deNube(lista) · CIA.mezcla(navegador,cuenta) · CIA.guarda() · CIA.alDia()
        CIA.activo(lista) · CIA.activa(h) · CIA.on(f) · CIA.MAT */
const CIA=(()=>{
const MAT=["ling","ascua","esq"],CLAVE="psn-activo";
const hayVig=()=>typeof VIGN!=="undefined";
const ent=v=>Math.max(0,Math.round(+v||0));
const limpia=b=>{const o=b&&typeof b==="object"&&!Array.isArray(b)?b:{},m=o.mat&&typeof o.mat==="object"?o.mat:{};return{oro:ent(o.oro),mat:{ling:ent(m.ling),ascua:ent(m.ascua),esq:ent(m.esq)},t:+o.t||0}};
let mem=null,sucia=false,tAv=0;const subs=[];
/* la bolsa viva: siempre se pide de nuevo, porque al entrar en la cuenta la vigilia entera se cambia por otra */
function bolsa(){if(hayVig()){const V=VIGN.get();if(!V.bolsa||typeof V.bolsa!=="object"||!V.bolsa.mat)V.bolsa=limpia(V.bolsa);return V.bolsa}return mem||(mem=limpia(null))}
const avisa=()=>{if(tAv)return;tAv=1;const f=()=>{tAv=0;subs.forEach(g=>{try{g()}catch(e){}})};typeof requestAnimationFrame==="function"?requestAnimationFrame(f):f()};
const toca=()=>{bolsa().t=Date.now();sucia=true;avisa()};
const atado=h=>{const d=Object.getOwnPropertyDescriptor(h,"gold");return!!(d&&d.get)};
/* ata un héroe a la bolsa; si traía la suya, la vuelca. Devuelve el oro trasladado */
function ataUno(h){if(!h||typeof h!=="object"||atado(h))return 0;const o=ent(h.gold),M=h.mat&&typeof h.mat==="object"?h.mat:null;let n=0;
 if(o||M&&MAT.some(k=>ent(M[k]))){const b=bolsa();b.oro+=o;n=o;if(M)for(const k of MAT)b.mat[k]+=ent(M[k]);sucia=true;avisa()}   /* el traslado no cuenta como «tocada» (t): eso es solo cobrar y pagar de verdad */
 delete h.gold;delete h.mat;
 Object.defineProperty(h,"gold",{get:()=>bolsa().oro,set:v=>{const b=bolsa(),n2=ent(v);if(n2!==b.oro){b.oro=n2;toca()}},enumerable:false,configurable:true});
 /* quien escribe h.mat={} quiere «empezar de vacío»: aquí no pisa la bolsa. Lo que cambia dentro (M.ling+=2) sí la cambia: es el mismo objeto */
 Object.defineProperty(h,"mat",{get:()=>bolsa().mat,set:()=>{},enumerable:false,configurable:true});return n}
function ata(L){let n=0;for(const h of L||[])n+=ataUno(h);return n}
/* los héroes acaban de bajar de la cuenta y sustituyen a los del navegador. Si traen bolsa propia (la cuenta es de antes del 27-12-2026):
   · con la bolsa común aún sin estrenar (t = 0: solo tiene lo trasladado de los héroes de este navegador, que acaban de ser sustituidos),
     manda la cuenta y la común se rehace con la suya; si no, se contaría dos veces;
   · con la bolsa ya en uso (t > 0), lo que traigan se suma: es oro ganado desde una página sin actualizar. */
function deNube(L){const propia=(L||[]).some(h=>h&&!atado(h)&&(ent(h.gold)||h.mat&&MAT.some(k=>ent(h.mat[k]))));if(propia&&!bolsa().t){const b=bolsa();b.oro=0;for(const k of MAT)b.mat[k]=0}return ata(L)}
/* navegador (a) y cuenta (b), al entrar: manda la de la cuenta si la tiene, como con los héroes (nube.js); si la cuenta aún no tiene bolsa, la del navegador */
function mezcla(a,b){return b?limpia(b):a?limpia(a):null}
/* se guarda con la vigilia, y solo si algo ha cambiado (los materiales se suman por dentro, sin pasar por aquí: por eso se compara) */
let ult=null;
function guarda(){const s=JSON.stringify(bolsa());if(ult===null&&!sucia){ult=s;return false}   /* la primera vez solo se toma nota de cómo está: abrir el juego no es tocar la bolsa */
 if(s===ult&&!sucia)return false;if(ult!==null&&s!==ult&&!sucia)bolsa().t=Date.now();ult=JSON.stringify(bolsa());sucia=false;if(hayVig())VIGN.guarda();avisa();return true}
/* la bolsa acaba de cambiarse entera desde fuera (al entrar en la cuenta): se toma nota de cómo queda y se repinta quien la enseñe */
function alDia(){ult=JSON.stringify(bolsa());sucia=false;avisa()}
/* ---------- el héroe activo ---------- */
const lee=()=>{try{return typeof localStorage!=="undefined"&&localStorage.getItem(CLAVE)||""}catch(e){return""}};
let act=lee();
function activo(L){L=L||[];return L.find(h=>h&&h.fig===act)||L[0]||null}
function activa(h){if(!h||!h.fig||h.fig===act)return;act=h.fig;try{if(typeof localStorage!=="undefined")localStorage.setItem(CLAVE,act)}catch(e){}avisa()}
return{MAT,bolsa,ata,deNube,mezcla,limpia,guarda,alDia,activo,activa,atado,on:f=>subs.push(f)};
})();
