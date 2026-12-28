/* LA VIGILIA DEL MURO · guardado (2026-12-11). Diseño: docs/superpowers/specs/2026-12-11-muro-vigilia-design.md §10.
   Lo de la COMPAÑÍA (ceniza, Intendencia, libro de la vigilia, estado del Muro) vive siempre en el navegador («psn-vigilia-v1») y, con la cuenta
   abierta, en Supabase: tabla public.vigilias, una fila por jugador (jugador = auth.uid(), datos jsonb), con RLS como la de los héroes.
   Igual que los héroes (nube.js): al entrar, si la cuenta ya tiene vigilia, manda; si está vacía, se sube la del navegador. Cada cambio se sube
   con 1,5 s de espera. Si dos aparatos cambian a la vez, gana el último que guarda. Sin cuenta o sin red, todo sigue en el navegador.
   Lo de cada HÉROE (h.vigilia: rango, órdenes, prueba) va en su ficha y viaja con ella a la tabla heroes (hfSave). Las vigilias a medias NO se guardan.
   El libro viejo de la Brecha («psn-brecha-v1») se traslada la primera vez.
   API: VIGN.get() · VIGN.guarda() · VIGN.on(f) · VIGN.estado */
const VIGN=(()=>{
const KEY="psn-vigilia-v1",VIEJO="psn-brecha-v1";
const json=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
let C=VIG.lee(json(KEY),json(VIEJO)),uid="",listo=false,t=0,subiendo=false,otra=false,ultimo="",estado="";
const subs=[],avisa=()=>subs.forEach(f=>{try{f()}catch(e){}});
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(C))}catch(e){}};
local();
async function subir(){const sb=typeof NUBE!=="undefined"&&NUBE.cliente();if(!sb||!uid||!listo)return;const snap=JSON.stringify(C);if(snap===ultimo)return;
 if(subiendo){otra=true;return}subiendo=true;
 try{const r=await sb.from("vigilias").upsert({jugador:uid,datos:C},{onConflict:"jugador"});if(r.error)throw r.error;ultimo=snap;estado=""}
 catch(e){estado="No se pudo guardar la vigilia en tu cuenta; se reintentará."}
 finally{subiendo=false;if(otra){otra=false;push()}avisa()}}
function push(){clearTimeout(t);t=setTimeout(subir,1500)}
async function bajar(){const sb=NUBE.cliente();listo=false;
 const r=await sb.from("vigilias").select("datos").eq("jugador",uid).maybeSingle();
 if(r.error){estado="No se pudo cargar la vigilia de tu cuenta. Sigue la del navegador.";avisa();return}
 /* la campaña (2026-12-12): no se pierde el avance de ninguno de los dos; manda el mayor y se juntan las cinemáticas vistas */
 if(r.data&&r.data.datos){const loc=C.campana,locB=C.bolsa,locP=C.pueblo;C=VIG.lee(r.data.datos);ultimo=JSON.stringify(C);
  /* los sitios abiertos del pueblo (2026-12-27, pueblo.js): se juntan; lo abierto no se cierra */
  if(typeof PUEBLO!=="undefined"&&(locP||C.pueblo)){const m=PUEBLO.mezcla(locP,C.pueblo);if(JSON.stringify(m)!==JSON.stringify(C.pueblo)){C.pueblo=m;ultimo=""}}
  /* la bolsa de la compañía (2026-12-27): manda la de la cuenta, si la tiene (compania.js) */
  if(typeof CIA!=="undefined"&&(locB||C.bolsa)){const m=CIA.mezcla(locB,C.bolsa);if(JSON.stringify(m)!==JSON.stringify(C.bolsa)){C.bolsa=m;ultimo=""}}
  if(typeof CAMP!=="undefined"&&(loc||C.campana)){const m=CAMP.mezcla(loc,C.campana);if(JSON.stringify(m)!==JSON.stringify(C.campana)){C.campana=m;ultimo=""}}
  local();listo=true;estado="";try{if(typeof CIA!=="undefined")CIA.alDia()}catch(e){}avisa();if(!ultimo)push()}
 else{listo=true;await subir()}}
/* cambia la sesión de la cuenta (entrar, salir, otro jugador) */
function mira(){if(typeof NUBE==="undefined")return;const u=NUBE.uid||"";if(u===uid)return;uid=u;listo=false;ultimo="";if(uid&&NUBE.cliente())bajar().catch(()=>{estado="Sin conexión: la vigilia se guarda solo en este navegador.";avisa()})}
if(typeof NUBE!=="undefined"){NUBE.on(mira);setTimeout(mira,0)}
addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(t);subir()}});
return{get:()=>C,guarda(){local();push();avisa()},on:f=>subs.push(f),get estado(){return estado}};
})();
