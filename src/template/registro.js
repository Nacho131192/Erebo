/* GUARDADO SEGURO Y REGISTRO LOCAL (2026-12-26). Va lo primero de todo el código, antes de leer a los héroes.
   COFRE · los héroes no se pierden:
     · una copia buena por sesión, y la anterior (psn-heroes-copia-1 y -2);
     · si lo guardado está roto, se aparta (psn-heroes-roto) y se recupera la copia. Antes se empezaba de cero y, al cerrar, se escribía encima;
     · el guardado lleva número (psn-guardado): cuando cambie la forma de los datos, la migración va en MIGRA y siempre con copia previa.
   REG · para poder arreglar lo que falle: los últimos errores y un resumen de las últimas partidas (combate, zona, tiempo, golpes, ritmo de imagen). Se
     queda en este navegador: NO se manda a ningún sitio. Se ve con Ctrl + Mayúsculas + E o abriendo la página con ?registro; «Copiar» lo pone en el portapapeles.
   API: COFRE.lee(clave) · COFRE.escribe(clave,lista) · COFRE.aviso() · REG.error(e,donde) · REG.partida(o) · REG.texto() · REG.abre() */
const COFRE=(()=>{
const VER=6,MIGRA={/* 7:L=>L.map(h=>…) */},C=["psn-heroes-copia-1","psn-heroes-copia-2"];let aviso="";
const lee1=k=>{try{return localStorage.getItem(k)}catch(e){return null}},pon=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
const lista=t=>{if(t==null)return null;try{const L=JSON.parse(t);return Array.isArray(L)?L:null}catch(e){return null}};
function lee(clave){const t=lee1(clave);let L=lista(t);
 if(L===null&&t!=null&&t!=="null"){pon("psn-heroes-roto",t);for(const c of C){const r=lista(lee1(c));if(r){L=r;aviso="Lo guardado estaba dañado. Se ha recuperado la última copia buena de tu compañía.";break}}if(L===null)aviso="Lo guardado estaba dañado y no había copia. Se ha apartado por si se puede recuperar.";try{REG.error(new Error("Guardado de héroes ilegible"),"guardado")}catch(e){}}
 if(L===null)return null;
 const v=+lee1("psn-guardado")||5;if(L.length&&v<VER){copia(L);for(let n=v+1;n<=VER;n++)if(MIGRA[n])try{L=MIGRA[n](L)}catch(e){aviso="No se pudo actualizar el guardado; se deja como estaba.";break}}
 if(L.length)copia(L);pon("psn-guardado",String(VER));return L}
function copia(L){const n=JSON.stringify(L),a=lee1(C[0]);if(a===n)return;if(lista(a))pon(C[1],a);pon(C[0],n)}
let sinSitio=false;
function escribe(clave,L){if(!Array.isArray(L))return false;const ok=pon(clave,JSON.stringify(L));if(!ok&&!sinSitio){sinSitio=true;aviso="El navegador no deja guardar. Lo que hagas ahora se perderá al cerrar.";ensena()}return ok}
function ensena(){if(!aviso)return;const t=aviso;aviso="";const p=()=>{const d=document.createElement("div");d.className="cofreAviso";d.setAttribute("role","alert");d.textContent=t;const b=document.createElement("button");b.type="button";b.textContent="Entendido";b.onclick=()=>d.remove();d.append(b);document.body.append(d)};document.body?p():addEventListener("DOMContentLoaded",p)}
return{lee,escribe,copia,ensena,VER,aviso:()=>aviso};
})();
const REG=(()=>{
const KEY="psn-registro-v1",E=40,P=60;let D={e:[],p:[]};try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x&&Array.isArray(x.e)&&Array.isArray(x.p))D=x}catch(e){}
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}},cuando=()=>new Date().toISOString().slice(0,19).replace("T"," ");
function error(e,donde){const m=String(e&&e.message||e).slice(0,300),s=String(e&&e.stack||"").split("\n").slice(1,4).map(l=>l.trim().replace(/https?:\/\/[^/]+/,"")).join(" < ").slice(0,400),u=D.e[D.e.length-1];
 if(u&&u.m===m&&u.s===s){u.n=(u.n||1)+1;u.f=cuando()}else D.e.push({f:cuando(),m,s,v:donde||(typeof VIEW!=="undefined"?VIEW:"")});if(D.e.length>E)D.e.shift();guarda()}
addEventListener("error",e=>{if(e.error||e.message)error(e.error||e.message)});addEventListener("unhandledrejection",e=>error(e.reason,"promesa"));
function partida(o){D.p.push(Object.assign({f:cuando()},o));if(D.p.length>P)D.p.shift();guarda()}
/* lo que se apunta de una partida del motor */
function deEst(est,o){const N=est.nuevo,h=est.heroe,r=RT.ritmo();partida(Object.assign({t:Math.round(est.t),bajas:est.bajas,clase:h.clase||"",nivel:h.nivel||0,vida:Math.round(100*Math.max(0,h.hp)/h.hpMax),combate:N?"asistido":"clásico",img:r.img,luz:typeof RTL!=="undefined"?RTL.calidad():null},N?N.cuenta:{},o||{}))}
function texto(){const n=D.p.length,s=k=>D.p.reduce((a,x)=>a+(+x[k]||0),0);return["Érebo · registro local ("+cuando()+")",navigator.userAgent,innerWidth+"×"+innerHeight+" @"+devicePixelRatio,"","ERRORES ("+D.e.length+")",...D.e.slice().reverse().map(e=>e.f+" ["+e.v+"]"+(e.n>1?" ×"+e.n:"")+" "+e.m+(e.s?"\n    "+e.s:"")),"","PARTIDAS ("+n+")"+(n?" · media "+Math.round(s("t")/n)+" s, "+Math.round(s("bajas")/n)+" bajas, "+Math.round(s("img")/n)+" img/s":""),...D.p.slice().reverse().map(x=>Object.entries(x).map(([k,v])=>k==="f"?v:k+"="+v).join(" "))].join("\n")}
function abre(){let d=document.querySelector(".regHoja");if(d){d.remove();return}d=document.createElement("div");d.className="regHoja";d.setAttribute("role","dialog");d.setAttribute("aria-label","Registro local");const t=document.createElement("pre");t.textContent=texto();t.tabIndex=0;
 const f=document.createElement("div"),B=(n,g)=>{const b=document.createElement("button");b.type="button";b.textContent=n;b.onclick=()=>g(b);f.append(b)};
 B("Copiar",b=>navigator.clipboard.writeText(t.textContent).then(()=>b.textContent="Copiado",()=>{const s=getSelection();s.selectAllChildren(t)}));B("Vaciar",()=>{D={e:[],p:[]};guarda();t.textContent=texto()});B("Cerrar",()=>d.remove());d.append(f,t);document.body.append(d);f.firstChild.focus()}
addEventListener("keydown",e=>{if(e.ctrlKey&&e.shiftKey&&e.code==="KeyE"){e.preventDefault();abre()}});if(/[?&]registro\b/.test(location.search))addEventListener("load",abre);
return{error,partida,deEst,texto,abre,datos:()=>D};
})();
