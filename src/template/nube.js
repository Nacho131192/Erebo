/* ---------- Héroes en la nube: Supabase (2026-12-02, petición de Nacho) ----------
   Proyecto «Nacho131192's Project» (lucacqqxvkioobypyjge). Tabla public.heroes: una fila por héroe (orden 0-4 = asiento de la Taberna,
   datos = la ficha entera de HS: nivel, XP, oro, equipo, mochila…). Cada jugador solo ve y cambia los suyos (RLS). Máximo 5.
   Entrada con el correo (enlace mágico, flujo implícito para que el enlace funcione aunque se abra en otro navegador).
   Al entrar: si la cuenta ya tiene héroes, sustituyen a los del navegador; si está vacía, se suben los del navegador.
   Después, cada hfSave() sube la compañía (con 1,5 s de espera para juntar cambios). Sin entrar, todo sigue solo en el navegador.
   Las partidas a medias NO se guardan aquí (decisión de Nacho). La librería (supabase-js, MIT) se carga de jsDelivr con versión fija
   e integridad comprobada; si no carga (sin internet), el juego sigue en local. La clave es la publicable: va a la vista a propósito. */
const NUBE=(()=>{
const URL_="https://lucacqqxvkioobypyjge.supabase.co",KEY_="sb_publishable_04HC_5dzlGgmyEqDYSFgvA_rwRa6pZe";
const LIB="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.min.js",SRI="sha384-WNkkpSDVun++lc5olg6hk3UJoG6WIndnfdfLtjOTYBJYWqroRMUETn46wGgXAmM5";
let sb=null,user=null,listo=false,ultimo="",tPush=0,subiendo=false,otraVez=false,estado="",fallo=false;
const subs=[];const avisa=()=>subs.forEach(f=>{try{f()}catch(e){}});
const msg=t=>{estado=t;avisa()};
const filas=()=>HS.slice(0,HF_MAX).map((h,i)=>({jugador:user.id,orden:i,datos:h}));
/* Carga inicial al entrar: la cuenta manda; si está vacía, se sube lo del navegador. */
async function bajar(){listo=false;msg("Cargando tus héroes…");
 const{data,error}=await sb.from("heroes").select("orden,datos").order("orden");
 if(error){fallo=true;msg("No se pudieron cargar tus héroes. Siguen los del navegador.");return}
 if(data.length){HS.splice(0,HS.length,...data.map(r=>r.datos));try{localStorage.setItem(HKEY,JSON.stringify(HS))}catch(e){}
  ultimo=JSON.stringify(HS.slice(0,HF_MAX));listo=true;fallo=false;
  /* 2026-12-09: los héroes de antes (no son ninguno de los diez) se retiran también de la cuenta; quedan guardados en el navegador (hfRetira) */
  const ret=typeof hfRetira==="function"?hfRetira():0;if(ret)push();
  try{if(typeof TAB!=="undefined"){HS.forEach(h=>TAB.iniFix(h));TAB.paint()}}catch(e){}
  const n=HS.length;msg((n===1?"1 héroe cargado de tu cuenta.":`${n} héroes cargados de tu cuenta.`)+(ret?` ${ret===1?"Se ha retirado 1 héroe":`Se han retirado ${ret} héroes`} de antes (solo quedan los diez héroes nuevos).`:""))}
 else{listo=true;await subir();if(!fallo)msg(HS.length?"Tus héroes ya están guardados en tu cuenta.":"Cuenta lista.")}}
/* Sube la compañía: upsert por asiento y borra los asientos que han quedado vacíos. */
async function subir(){if(!sb||!user||!listo)return;const snap=JSON.stringify(HS.slice(0,HF_MAX));if(snap===ultimo)return;
 if(subiendo){otraVez=true;return}subiendo=true;
 try{const f=filas();let r=f.length?await sb.from("heroes").upsert(f,{onConflict:"jugador,orden"}):{error:null};
  if(!r.error)r=await sb.from("heroes").delete().eq("jugador",user.id).gte("orden",f.length);
  if(r.error)throw r.error;ultimo=snap;if(fallo){fallo=false;msg("Guardado en tu cuenta.")}}
 catch(e){fallo=true;msg("No se pudo guardar en tu cuenta; se reintentará. Los héroes siguen en el navegador.")}
 finally{subiendo=false;if(otraVez){otraVez=false;push()}}}
function push(){if(!user||!listo)return;clearTimeout(tPush);tPush=setTimeout(subir,1500)}
function ahora(){clearTimeout(tPush);subir()}
async function sesion(s){const u=s&&s.user||null;if((u&&u.id)===(user&&user.id))return;user=u;ultimo="";listo=false;
 if(user)await bajar();else msg("");avisa()}
function init(){if(!window.supabase||sb)return;
 sb=window.supabase.createClient(URL_,KEY_,{auth:{flowType:"implicit",persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 sb.auth.onAuthStateChange((ev,s)=>{setTimeout(()=>sesion(s),0)});
 sb.auth.getSession().then(({data,error})=>{
  if(/access_token=|error_description=/.test(location.hash)){if(/error_description=/.test(location.hash))msg("El enlace ya no vale o ha caducado. Pide otro.");try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}
  sesion(data&&data.session)});
 avisa()}
(function cargar(){if(!/^https?:$/.test(location.protocol))return;if(window.supabase){init();return}
 const s=document.createElement("script");s.src=LIB;s.integrity=SRI;s.crossOrigin="anonymous";s.async=true;s.onload=init;
 s.onerror=()=>{msg("Sin conexión con el servidor: los héroes se guardan solo en este navegador.");avisa()};document.head.appendChild(s)})();
addEventListener("visibilitychange",()=>{if(document.hidden)ahora()});
async function entrar(correo){if(!sb)return{error:"Todavía no hay conexión con el servidor. Prueba en unos segundos."};
 const destino=location.origin+location.pathname;
 const{error}=await sb.auth.signInWithOtp({email:correo,options:{emailRedirectTo:destino,shouldCreateUser:true}});
 if(error)return{error:/rate|limit|seconds/i.test(error.message)?"Has pedido demasiados enlaces seguidos. Espera un poco y vuelve a probar.":"No se pudo enviar el enlace: "+error.message};
 return{ok:true}}
async function salir(){if(!sb)return;await ahora();await sb.auth.signOut();user=null;listo=false;msg("Has salido. Los héroes siguen en este navegador.");avisa()}
return{push,entrar,salir,on:f=>subs.push(f),get correo(){return user&&user.email||""},get dentro(){return!!user},get disponible(){return!!sb},get estado(){return estado},get fallo(){return fallo}};
})();
