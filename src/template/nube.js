/* ---------- Héroes en la nube: Supabase (2026-12-02, petición de Nacho) ----------
   Proyecto «Nacho131192's Project» (lucacqqxvkioobypyjge). Tabla public.heroes: una fila por héroe (orden 0-4 = asiento de la Taberna,
   datos = la ficha entera de HS: nivel, XP, oro, equipo, mochila…). Cada jugador solo ve y cambia los suyos (RLS). Máximo 5.
   Entrada con USUARIO y CONTRASEÑA (2026-12-09, antes era con el correo y enlace mágico). Supabase solo admite correo + contraseña,
   así que el usuario se convierte en un correo interno que nadie recibe (usuario@DOM_); el jugador nunca lo ve. El alta normal
   (signUp) rechaza ese dominio inventado, por eso «Crear cuenta» pasa por la función de servidor «registro»
   (supabase/functions/registro/index.ts, desplegada en el proyecto) y luego se entra con signInWithPassword.
   No hay recuperación de contraseña (no hay correo real al que mandarla).
   Al entrar: si la cuenta ya tiene héroes, sustituyen a los del navegador; si está vacía, se suben los del navegador.
   Después, cada hfSave() sube la compañía (con 1,5 s de espera para juntar cambios). Sin entrar, todo sigue solo en el navegador.
   Las partidas a medias NO se guardan aquí (decisión de Nacho). La librería (supabase-js, MIT) se carga de jsDelivr con versión fija
   e integridad comprobada; si no carga (sin internet), el juego sigue en local. La clave es la publicable: va a la vista a propósito. */
const NUBE=(()=>{
const DOM_="jugadores.erebo.invalid";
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
  const ret=typeof hfRetira==="function"?hfRetira():0;
  const bom=typeof hfSinBombas==="function"?hfSinBombas():0;if(ret||bom)push();   /* 2026-12-10: las bombas de la Tienda se quitan y se devuelve su oro */
  try{if(typeof EQ!=="undefined")HS.forEach(h=>EQ.repasaHeroe(h))}catch(e){}   /* 2026-12-27: armas con nombre repasado (equipo.js) */
  /* 2026-12-27: la bolsa es de la compañía (compania.js). Si los héroes de la cuenta aún traían la suya, pasa a la común y se vuelven a guardar
     sin ella, aquí y en la cuenta: si no, la próxima vez se contaría dos veces */
  try{if(typeof CIA!=="undefined"){const traian=HS.some(h=>h&&!CIA.atado(h)&&("gold" in h||"mat" in h));CIA.deNube(HS);CIA.guarda();if(traian){try{localStorage.setItem(HKEY,JSON.stringify(HS))}catch(e){}push()}}}catch(e){}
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
 sb=window.supabase.createClient(URL_,KEY_,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 sb.auth.onAuthStateChange((ev,s)=>{setTimeout(()=>sesion(s),0)});
 sb.auth.getSession().then(({data})=>sesion(data&&data.session));
 avisa()}
/* 2026-12-26: la biblioteca va en el proyecto (src/lib/supabase.js, la del paquete oficial de npm); jsDelivr queda de reserva */
(function cargar(otro){if(!/^https?:$/.test(location.protocol))return;if(window.supabase){init();return}
 const s=document.createElement("script");if(!otro)s.src="lib/supabase.js";else{s.src=LIB;s.integrity=SRI;s.crossOrigin="anonymous"}s.async=true;s.onload=init;
 s.onerror=()=>{if(!otro){cargar(true);return}msg("Sin conexión con el servidor: los héroes se guardan solo en este navegador.");avisa()};document.head.appendChild(s)})();
addEventListener("visibilitychange",()=>{if(document.hidden)ahora()});
/* Usuario: 3-20 letras sin tilde, números, punto, guion o guion bajo; sin distinguir mayúsculas. */
const USU=/^[a-z0-9._-]{3,20}$/;
const norm=u=>String(u||"").trim().toLowerCase();
const correoDe=u=>u+"@"+DOM_;
/* nuevo=true → crea la cuenta y entra; nuevo=false → entra en una cuenta que ya existe. */
async function entrar(usuario,clave,nuevo){if(!sb)return{error:"Todavía no hay conexión con el servidor. Prueba en unos segundos."};
 const u=norm(usuario);
 if(!USU.test(u))return{error:"El usuario debe tener de 3 a 20 caracteres: letras sin tilde, números, punto, guion o guion bajo."};
 if(String(clave||"").length<6)return{error:"La contraseña debe tener al menos 6 caracteres."};
 /* Alta: la función «registro» (supabase/functions/registro) crea la cuenta ya confirmada; después se entra como siempre. */
 if(nuevo){let r;try{r=await fetch(URL_+"/functions/v1/registro",{method:"POST",headers:{"Content-Type":"application/json",apikey:KEY_},body:JSON.stringify({usuario:u,clave})})}
  catch(e){return{error:"No se pudo conectar con el servidor. Prueba otra vez."}}
  if(r.status===409)return{error:"Ese usuario ya existe. Elige otro o pulsa «Entrar»."};
  if(!r.ok)return{error:"No se pudo crear la cuenta. Prueba otra vez en un rato."}}
 const{error}=await sb.auth.signInWithPassword({email:correoDe(u),password:clave});
 if(error)return{error:/invalid.*credentials|invalid login/i.test(error.message)?"Usuario o contraseña incorrectos.":/rate|limit|seconds/i.test(error.message)?"Demasiados intentos seguidos. Espera un poco y vuelve a probar.":"No se pudo entrar: "+error.message};
 return{ok:true}}
const nombre=()=>user?((user.user_metadata&&user.user_metadata.usuario)||String(user.email||"").split("@")[0]):"";
async function salir(){if(!sb)return;await ahora();await sb.auth.signOut();user=null;listo=false;msg("Has salido. Los héroes siguen en este navegador.");avisa()}
/* 2026-12-11: la vigilia del Muro (vigilia-nube.js) usa el mismo cliente y la misma sesión */
return{push,entrar,salir,on:f=>subs.push(f),cliente:()=>sb,get uid(){return user?user.id:""},get usuario(){return nombre()},get dentro(){return!!user},get estado(){return estado},get fallo(){return fallo}};
})();
