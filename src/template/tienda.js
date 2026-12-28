/* ---------- La Tienda de Varek's Hold (2026-12-01) ----------
   Se entra desde el hub («La Tienda»). Lámina img/tienda/sala.jpg (1792×768, frontal al mostrador; no incrustada: hay que subirla
   junto a la página, igual que img/tienda/brunna.png y img/tienda/hoja.png). Maqueta elegida por Nacho (docs/notas/web-diseno.md §13):
   lámina IV, vendedora Brunna (enana) en el poste entre Armaduras y Armas, secciones A (brillo de acuarela y nombre al pasar),
   bocadillo C (cartela abajo con su nombre), catálogo B (pliego de feria a la izquierda + hoja clavada a la derecha), con ilustración.
   Tres secciones: armaduras y escudos (izquierda), armas (centro), amuletos y accesorios (derecha). Posiciones en px de la lámina;
   si cambia la lámina hay que medirlas otra vez. La capa de Brunna está al doble de resolución (tools/taberna-capa.ps1 -K 2).
   El catálogo sale de EQ.data (2026-12-02): todo lo que tiene precio. Fuera las armas de Tier 0, las iniciales y las de apoyo
   (no se compran). Ficha: nombre, descripción, efecto y después los datos.
   SURTIDO QUE ROTA (2026-12-02, Nacho): de armas, armaduras, escudos, anillos y colgantes solo hay 5 de cada tipo (armas: 5 cuerpo a cuerpo
   y 5 a distancia desde el 2026-12-09), de los tiers 1
   hasta el del héroe de más nivel (nivel 1→T1, 5→T2, 10→T3, 15→T4, 17→T5). Se renueva al ganar, perder o abandonar una misión
   (abandonar, solo con 4 rondas completas o más): el tablero llama a TIENDA.renovar(). En cada renovación, al menos 2 de los 5 de
   cada tipo son distintos de los anteriores (si hay bastantes en el catálogo). Lo que se compra queda «Vendido» hasta la siguiente.
   Pociones y elixires no rotan. Estado en localStorage «psn-tienda-v1»: {gen,tier,s:{tipo:[nombres]},v:{"tipo:i":1}}.
   Comprar: el héroe elegido paga (con sus descuentos) y el objeto va a su mochila (TAB.putBag). */
/* EL MERCADO MAYOR (2026-12-12, Nacho): la Tienda deja de ser una sala propia y pasa a ser TRES PUESTOS del Mercado. Esta vista (sigue
   llamándose #tienda / TIENDA / NAV("tienda") por dentro, para no tocar a quien la llama) es ahora el Mercado: se entra por «Mercado»
   en el hub y «La Tienda» ya no está allí. Elegido sobre la maqueta (docs/notas/web-diseno.md, «El Mercado Mayor»): lámina «la calle» con el Muro liso
   al fondo (img/mercado/calle.jpg, 1792×768), Lysa Brannoc «la banquera», Voz del Mercado (zona propia; al pulsarla, ventana con retrato
   como Orsen en el Muro, tono cercano y zalamero; de momento solo habla y avisa de que habrá encargos), tres tenderos, «te acercas al
   puesto» (la lámina se acerca al puesto, entra su lámina de cerca img/mercado/cerca-<k>.jpg con el tendero a la izquierda y el
   catálogo de siempre sale a la derecha) y los demás puestos con rótulo al pasar (no venden nada todavía).
   Las posiciones están en px de la lámina: si cambia, hay que medirlas otra vez. Imágenes NO incrustadas: img/mercado/*. */
const TIENDA=(()=>{
const W0=1792,H0=768,VIS=[40,1752],LAM="img/mercado/calle.jpg";
const LYSA={n:"Lysa Brannoc",c:"Voz del Mercado",img:"img/mercado/lysa.jpg",poly:"880,270 1000,262 1080,440 1085,768 835,768 845,440",lab:[960,150]};
/* Lysa: cercana y zalamera. Siempre deja caer que más adelante tendrá encargos. LYE = lo que dice si le preguntas por ellos. */
const LYF=["¡Mirad quién baja del Muro! Pasad, pasad, que el oro se enfría en la bolsa.",
 "Me han hablado de vosotros. Bien, casi siempre. Pronto os buscaré para un asuntillo.",
 "Hoy solo os vendo; mañana, quizá os contrate. Preguntad por mí cuando el Mercado os llame.",
 "Nueve gremios me votaron y los nueve creen que les debo un favor. Qué ricura de gente.",
 "Gastad, gastad. Cada moneda que dejáis aquí acaba volviendo a mí, y yo me acuerdo de quién la trajo."];
const LYE=["¿Trabajo? Todavía no, tesoros. Pero no os vayáis lejos: tengo cuentas que alguien tendrá que cuadrar.",
 "Paciencia. Cuando el Mercado tenga un encargo para vosotros, seré yo quien os mande llamar."];
/* Puestos de ambiente: e = [centroX, centroY, radioX, radioY]; q = lo que se oye al pulsar. */
const AMB=[
 {n:"Pan y fruta",t:"Horneado esta noche",e:[668,455,58,42],lab:[668,372],q:"«¡Hogazas calientes! Las de ayer, a mitad de precio y sin preguntas.»"},
 {n:"Carnes y salazones",t:"Colgadas al fresco",e:[1262,368,46,46],lab:[1262,286],q:"«Curado al viento del Muro. No hay sal que lo iguale.»"},
 {n:"Frutas y hortalizas",t:"De las huertas del Arrabal",e:[1292,458,78,36],lab:[1300,518],q:"«Del Arrabal, recogido esta mañana. Tócalo, tócalo, que no muerde.»"},
 {n:"La mesa de cambio",t:"Pesos, medidas y deudas",e:[1172,548,92,58],lab:[1190,622],q:"Balanza, libros y monedas apiladas. Nadie toca nada de la mesa de la Voz."}];
const ICO={
 arm:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M12 3v18M5 9h14"/>',
 arma:'<path d="M14.5 3H20v5.5L9 19.5 4.5 15z"/><path d="M7 13l4 4M3 21l3-3M5 16.5l2.5 2.5"/>',
 amu:'<path d="M5 3c1 5 4 8 7 8s6-3 7-8"/><path d="M12 11l4 5-4 5-4-5z"/><circle cx="12" cy="16" r="1.2"/>',
 lysa:'<path d="M12 4v16M8 20h8M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>'};
const SEC=[
 {k:"arm",n:"Armaduras y escudos",c:"Armaduras",t:"Cotas, petos y escudos",vac:"Aún no hay armaduras ni escudos",poly:"35,140 430,140 430,465 462,520 462,720 35,720",lab:[335,60],foco:[250,440],
  de:"Meridel Tresremaches",rol:"armera",q:["Pruébatela. Si aprieta, es que te queda bien; si no aprieta, es que es de otro.","Todo remachado a mano. Tres remaches donde otros ponen uno.","Un escudo cuesta menos que un brazo. Haz la cuenta."],
  f:["Todas","Armaduras","Escudos"],pista:"su defensa y quién puede llevarla"},
 {k:"arma",n:"Armas",c:"Armas",t:"Acero para cada mano",vac:"Aún no hay armas",poly:"432,290 655,290 668,640 470,655 470,520 432,465",lab:[548,196],foco:[550,470],
  de:"Brunna Yunquefirme",rol:"armera",q:["Si se corta, se para o se clava, lo tengo. Mira sin prisa.","¿Vienes del Muro? Entonces necesitarás algo mejor que lo que traes.","Ahora vendo al aire libre. El acero es el mismo; el frío, no."],
  f:["Todas","Cuerpo a cuerpo","A distancia"],pista:"su perfil de combate"},
 {k:"amu",n:"Amuletos y accesorios",c:"Amuletos",t:"Talismanes, anillos y reliquias",vac:"Aún no hay amuletos ni accesorios",poly:"1385,300 1420,238 1762,158 1772,722 1390,722",lab:[1440,96],foco:[1580,440],
  de:"Odo Cuentaluces",rol:"buhonero de amuletos",q:["Cada uno de estos ya ha salvado una vida. No siempre la de quien lo llevaba.","No me preguntes cómo funcionan. Pregúntame cuánto cuestan.","Las luces las cuento yo. Tú elige la que te guiñe el ojo."],
  f:["Todos","Anillos","Colgantes","Pociones","Elixires"],pista:"su efecto"}];   /* sin Bombas desde el 2026-12-10: la bomba es de la expedición (RTR.BOMBA) */
/* Zonas de la lámina, de abajo arriba (la última queda encima): ambiente, puestos y Lysa. a = qué hace al pulsar, i = su índice. */
const Z=[...AMB.map((z,i)=>({a:"amb",i,e:z.e,lab:z.lab,n:z.n,t:z.t,aria:z.n})),
 ...SEC.map((z,i)=>({a:"sec",i,poly:z.poly,lab:z.lab,k:z.k,n:z.n,t:"El puesto de "+z.de,aria:"Acercarse al puesto de "+z.n})),
 {a:"lysa",i:0,poly:LYSA.poly,lab:LYSA.lab,k:"lysa",n:LYSA.n,t:LYSA.c,aria:"Hablar con "+LYSA.n+", "+LYSA.c}];
/* Objetos a la venta por sección, ordenados por tier, precio y nombre. f = índice del filtro de la sección. */
const ROM=["","I","II","III","IV","V"];
let ITEMS=null;
/* ---------- surtido que rota ---------- */
const SKEY="psn-tienda-v1",POR=5,NUEVOS=2,NIV=[0,1,5,10,15,17];
/* 2026-12-09 (Nacho): las armas, 5 de cuerpo a cuerpo y 5 a distancia (antes, 5 en total). A distancia = su perfil empieza por el alcance (24″…). */
const LEJOS=it=>/^\s*\d+["″]/.test(it.p||"");
const TIPOS={armasCC:["armas",it=>!LEJOS(it)],armasDi:["armas",LEJOS],armaduras:["armaduras",()=>true],escudos:["escudos",()=>true],
 anillos:["accesorios",it=>it.j==="Anillo"],colgantes:["accesorios",it=>it.j==="Colgante"]};
const hs=()=>typeof HS!=="undefined"?HS.slice(0,typeof HF_MAX!=="undefined"?HF_MAX:HS.length):[];
const cl=()=>hs().filter(h=>typeof TRAV==="undefined"||!TRAV.fuera(h));   /* travesías (2026-12-12): quien está en el mar no compra */
/* Tier máximo: el del héroe de más nivel (sin héroes, tier 1). */
function tierMax(){const n=Math.max(1,...hs().map(h=>+h.nivel||1));let t=1;for(let i=1;i<NIV.length;i++)if(n>=NIV[i])t=i;return t}
const pool=(k,t)=>{const[c,ok]=TIPOS[k],D=EQ.data[c];return Object.keys(D).filter(n=>{const it=D[n];return it["g$"]&&it.t>=1&&it.t<=t&&ok(it)})};
const azar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 5 distintos; al menos NUEVOS que no estaban en el surtido anterior (si el catálogo lo permite). */
function surtir(k,t,prev){const P=pool(k,t),out=azar(P.filter(n=>!prev.includes(n))).slice(0,NUEVOS),por=POR+(typeof RTB!=="undefined"?RTB.compania("f8"):0);   /* árbol · Cliente de la casa */
 return out.concat(azar(P.filter(n=>!out.includes(n))).slice(0,por-out.length))}
function leer(){try{const x=JSON.parse(localStorage.getItem(SKEY)||"null");if(x&&x.s&&x.v)return x}catch(e){}return null}
function guardar(x){try{localStorage.setItem(SKEY,JSON.stringify(x))}catch(e){}}
function renovar(){const old=leer(),t=tierMax(),x={gen:(old?old.gen:0)+1,tier:t,s:{},v:{}};
 for(const k in TIPOS)x.s[k]=surtir(k,t,old&&old.s[k]||[]);guardar(x);ITEMS=null;sel=-1;
 if(built&&sec>=0)cat();return x}
/* Surtido guardado; si no hay o tiene objetos que ya no están en el catálogo, se hace uno nuevo. */
const estado=()=>{const x=leer();if(x&&Object.keys(TIPOS).every(k=>Array.isArray(x.s[k])&&x.s[k].every(n=>EQ.data[TIPOS[k][0]][n])))return x;return renovar()};
function catalogo(){
 if(ITEMS)return ITEMS;const D=EQ.data,C={arm:[],arma:[],amu:[]},X=estado();
 const add=(k,cat,tipo,f,sk)=>{const L=sk?X.s[sk]:Object.keys(D[cat]);L.forEach((n,i)=>{const it=D[cat][n];
  if(it&&it["g$"])C[k].push({n,t:it.t||0,g:parseInt(it["g$"],10),p:it.p||"",tipo:tipo(it),f:f(it),slot:sk?sk+":"+i:"",vend:sk?!!X.v[sk+":"+i]:false})})};
 add("arm","armaduras",it=>"Armadura "+it.tipo.toLowerCase(),()=>1,"armaduras");
 add("arm","escudos",()=>"Escudo",()=>2,"escudos");
 add("arma","armas",it=>(it.m===2?"Dos manos":"Una mano"),()=>1,"armasCC");
 add("arma","armas",it=>(it.m===2?"Dos manos":"Una mano")+" · a distancia",()=>2,"armasDi");
 add("amu","accesorios",it=>it.j,()=>1,"anillos");
 add("amu","accesorios",it=>it.j,()=>2,"colgantes");
 add("amu","consumibles",it=>it.tipo,it=>({"Poción":3,"Elixir":4})[it.tipo]);
 C.amu.forEach(o=>{if(!o.p){const it=D.consumibles[o.n];if(it)o.p=it.p||""}});
 /* En Armaduras y escudos van primero las armaduras y después los escudos (f = 1 y 2). */
 for(const k in C)C[k].sort((a,b)=>(k==="arm"||k==="arma"?a.f-b.f:0)||a.t-b.t||a.g-b.g||a.n.localeCompare(b.n,"es"));
 return ITEMS=C}
let built=false,sc=1,ox=0,oy=0,fr=0,typ=0,sec=-1,sel=-1,fil=0,ly=0,le=0,tq=0,tz=0;
const el=()=>document.getElementById("tienda");
const q=s=>el().querySelector(s);
const ico=(k,c)=>`<svg class="${c||"tdIc"}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
/* La forma de una zona (polígono o elipse) con los atributos que toquen: sirve para la máscara y para la zona que se pulsa. */
const forma=(z,at)=>z.poly?`<polygon points="${z.poly}" ${at}/>`:`<ellipse cx="${z.e[0]}" cy="${z.e[1]}" rx="${z.e[2]}" ry="${z.e[3]}" ${at}/>`;
function html(){
 return`<div class="tdBg" aria-hidden="true"></div>
<div class="tdStage"><img class="tdImg" src="${LAM}" width="${W0}" height="${H0}" alt="">
<svg class="tdZ" viewBox="0 0 ${W0} ${H0}"><defs><filter id="tdLit"><feComponentTransfer><feFuncR type="linear" slope="1.2"/><feFuncG type="linear" slope="1.15"/><feFuncB type="linear" slope="1.04"/></feComponentTransfer></filter><filter id="tdSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="30"/></filter><filter id="tdSoft2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>
${Z.map((z,i)=>`<mask id="tdCp${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}">${forma(z,`fill="#fff" filter="url(#tdSoft${z.a==="amb"?2:""})"`)}</mask>`).join("")}</defs>
${Z.map((z,i)=>`<g data-z="${i}"><image href="${LAM}" width="${W0}" height="${H0}" mask="url(#tdCp${i})" filter="url(#tdLit)"/>${forma(z,`class="tdHit" data-td="${z.a}" data-i="${z.i}" data-zi="${i}" tabindex="0" role="button" aria-label="${z.aria}"`)}</g>`).join("")}</svg>
${Z.map((z,i)=>`<div class="tdLab${z.a==="amb"?" amb":""}" data-l="${i}" style="left:${z.lab[0]}px;top:${z.lab[1]}px" aria-hidden="true">${z.k?ico(z.k):""}<b>${z.n}</b><i>${z.t}</i></div>`).join("")}</div>
<div class="tdCerca" aria-hidden="true"></div>
<div class="tdVig" aria-hidden="true"></div>
<header class="tdBrand" aria-hidden="true"><p>Varek’s Hold</p><h1>El Mercado Mayor</h1></header>
<button class="tdBack" type="button" data-td="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="tdBoc" aria-live="polite"><span class="tdBocN"></span><span class="tdBocQ"></span></div>
<div class="tdLy" role="dialog" aria-label="${LYSA.n}, ${LYSA.c}" hidden><i class="tdLyFoto" style="background-image:url(${LYSA.img})" aria-hidden="true"></i><div class="tdLyDer">
 <div class="tdLyCab"><span class="tdLyN"><b>${LYSA.n}</b><i>${LYSA.c}</i></span><span class="tdLyEsc"></span></div>
 <p class="tdLyTxt" aria-live="polite"></p>
 <div class="tdLyOpc"><button class="tdTin" type="button" data-td="lyhabla">Hablar</button><button class="tdTin" type="button" data-td="lyenc">Encargos</button><button class="tdTin" type="button" data-td="lycierra">Despedirse</button></div></div></div>
<div class="tdCat" role="dialog" aria-modal="true" aria-label="Catálogo" hidden></div>`}
/* La lámina cubre la pantalla sin recortar la franja VIS (igual que la Taberna). */
function fitSc(){const E=el(),M=typeof CAB!=="undefined"?CAB.marco():{top:0,pie:0},W=E.clientWidth||innerWidth,H=(E.clientHeight||innerHeight)-M.top-M.pie;sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]))}
function fit(){const E=el();if(!E||E.hidden||!built)return;const M=typeof CAB!=="undefined"?CAB.marco():{top:0,pie:0},W=E.clientWidth||innerWidth,H=(E.clientHeight||innerHeight)-M.top-M.pie;   /* 2026-12-27: la lámina, en el hueco entre la barra y la cinta (cabecera.js) */
 sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));
 ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));oy=(H-H0*sc)/2+M.top;
 q(".tdStage").style.transform=`translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) scale(${sc.toFixed(4)})`;
 E.style.setProperty("--tds",Math.max(.62,Math.min(1.15,sc)).toFixed(3))}
/* i = índice de la zona en Z (−1 = ninguna). Los puestos de ambiente se iluminan sin apagar el resto de la lámina. */
function hot(i){const E=el();E.classList.toggle("foco",i>=0&&Z[i].a!=="amb");E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".tdLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i))}
/* Escribe una frase letra a letra (de golpe si se pide menos movimiento). Solo habla uno a la vez. */
function escribe(t,h){clearInterval(typ);if(!t)return;if(matchMedia("(prefers-reduced-motion:reduce)").matches){t.textContent=h;return}
 let k=0;t.textContent="";typ=setInterval(()=>{k+=2;if(k>=h.length){t.textContent=h;clearInterval(typ)}else t.textContent=h.slice(0,k)},22)}
/* Cartela de abajo: lo que se oye en un puesto de ambiente. Se va sola. */
function dice(n,h){const b=q(".tdBoc");q(".tdBocN").textContent=n;b.classList.remove("on");void b.offsetWidth;b.classList.add("on");escribe(q(".tdBocQ"),h);
 clearTimeout(tz);tz=setTimeout(()=>b.classList.remove("on"),5200)}
/* ---------- Lysa Brannoc: ventana con retrato (como Orsen en el Muro). Enseña el escalafón del Mercado, que suben los encargos de gremio del Filo. ---------- */
function lysa(txt){const D=q(".tdLy");q(".tdBoc").classList.remove("on");hot(-1);D.hidden=false;el().classList.add("ly");
 let p=0;try{p=typeof FILO!=="undefined"&&FILO.esc?+FILO.esc().mercado||0:0}catch(e){}
 q(".tdLyEsc").innerHTML=`<b>Escalafón del Mercado</b><em>${p} ${p===1?"punto":"puntos"}</em><i>${p?"Ganados con los encargos de gremio del tablón del Filo.":"Sube con los encargos de gremio del tablón del Filo."}</i>`;
 escribe(q(".tdLyTxt"),txt||LYF[ly++%LYF.length])}
function lyCierra(){const D=q(".tdLy");if(!D||D.hidden)return;D.hidden=true;el().classList.remove("ly");clearInterval(typ)}
/* ---------- te acercas al puesto: la lámina se acerca y entra la lámina de cerca, con el tendero a la izquierda ---------- */
const frase=()=>SEC[sec].q[tq%SEC[sec].q.length];
function acerca(i){const s=SEC[i],E=el(),W=E.clientWidth||innerWidth,H=E.clientHeight||innerHeight,z=sc*1.9,st=q(".tdStage");
 q(".tdCerca").style.backgroundImage=`url(img/mercado/cerca-${s.k}.jpg)`;
 st.style.transition="transform .75s cubic-bezier(.2,.8,.2,1)";st.style.transform=`translate(${(W*.22-s.foco[0]*z).toFixed(1)}px,${(H*.5-s.foco[1]*z).toFixed(1)}px) scale(${z.toFixed(4)})`;
 E.classList.add("cerca")}
function aleja(){const E=el(),st=q(".tdStage");if(!E.classList.contains("cerca"))return;E.classList.remove("cerca");fit();setTimeout(()=>{if(!E.classList.contains("cerca"))st.style.transition=""},800)}
/* ---------- catálogo: pliego de feria (lista) + hoja clavada (ficha) ---------- */
const COIN='<svg class="tdCoin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#c9a24c" stroke="#6e4a2c" stroke-width="1.4"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#6e4a2c" stroke-width="1"/></svg>';
const VACIO='<svg class="tdVac" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 50h44M14 50V22M50 50V22M10 22h44M14 36h36"/><path d="M22 22v-6M42 22v-6" opacity=".6"/></svg>';
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const lista=()=>catalogo()[SEC[sec].k].filter(o=>!fil||o.f===fil);
const dibujo=n=>`<img class="tdDib" src="img/equipo/${TAB.ico(n)}.svg" alt="" loading="lazy">`;
/* Quién compra: el héroe elegido (comprador) o, si solo hay uno, ese. Sus anillos de descuento se aplican aquí. */
let comprador=null;
const buyer=()=>{const L=cl();if(comprador&&L.includes(comprador))return comprador;const a=typeof CIA!=="undefined"?CIA.activo(L):null;return a&&L.includes(a)?a:L.length===1?L[0]:null};   /* 2026-12-27: si no se dice otra cosa, para el héroe activo (compania.js) */
function precio(o){const p=EQ.precio(buyer(),o.g);return p.descuento?`<s>${p.base}</s> ${p.final}`:`${p.final}`}
/* Resumen bajo el nombre: en armas, alcance, ataques, penetración y reglas; en lo demás, el efecto. */
function resumen(o){if(!o.p)return"";
 if(sec!==1)return`<span class="tdRes">${esc(EN_PASOS(o.p))}</span>`;
 let r="",a="",pa="";const spe=[];
 for(const t of hfSplit(o.p)){let m;if((m=t.match(/^(\d+)\s*["″]$/)))r=m[1]+" pasos";else if((m=t.match(/^A(\d+)$/)))a=m[1];else if((m=t.match(/^PA\((\d+)\)$/)))pa=m[1];else spe.push(t)}
 const ch=(k,v)=>`<span class="tdCh"><small>${k}</small>${esc(v)}</span>`;
 return`<span class="tdRes tdResA">${r?ch("",r):""}${ch("Ataque",a||"—")}${spe.length?`<em>${esc(spe.join(", "))}</em>`:""}</span>`}   /* la penetración, en la ficha; «cuerpo a cuerpo» ya lo dice el rótulo del grupo */
function filas(){const s=SEC[sec],L=lista();
 if(!L.length)return`<div class="tdVacio">${VACIO}<b>${s.vac}</b><span>Las estanterías se llenarán cuando lleguen las primeras piezas.</span></div>`;
 const grp=(o,i)=>sec<=1&&!fil&&(i===0||L[i-1].f!==o.f)?`<div class="tdGrp" role="presentation">${s.f[o.f]}</div>`:"";
 return L.map((o,i)=>grp(o,i)+`<button class="tdFila" type="button" data-td="item" data-i="${i}"${o.vend?' data-vend="1"':""} aria-selected="${i===sel}"><span class="tdMed">${dibujo(o.n)}${o.t?`<b class="tdMt" aria-hidden="true">${ROM[o.t]}</b>`:""}</span><span class="tdFn"><b>${esc(o.n)}</b><i>${esc(o.tipo)}${o.t?` · ${CAL(o.t)}`:""}</i>${resumen(o)}</span><span class="tdPr">${o.vend?`<em class="tdVen">Vendido</em>`:`${precio(o)} oro`}</span></button>`).join("")}
/* Tabla del arma, una línea por dato: alcance, ataque, penetración y lo especial (2026-12-27: antes, cuatro columnas con las siglas RNG, ATK, AP y SPE) */
function tabla(k){let r="",a="",p="";const spe=[];
 for(const t of hfSplit(k)){let m;if((m=t.match(/^(\d+)\s*["″]$/)))r=m[1]+" pasos";else if((m=t.match(/^A(\d+)$/)))a=m[1];else if((m=t.match(/^PA\((\d+)\)$/)))p=m[1];else spe.push(t)}
 return`<table class="tdWv"><tbody>${[["Alcance",r||"cuerpo a cuerpo"],["Ataque",a||"—"],["Penetración",p||"—"],["Especial",spe.join(", ")]].filter(x=>x[1]).map(([c,v])=>`<tr><th scope="row">${c}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>`}
function ficha(){const s=SEC[sec],o=lista()[sel];
 if(!o)return`<div class="tdNada">${VACIO}<b>Elige un objeto del catálogo</b><span>Aquí aparecerán ${s.pista}, su precio y su historia.</span></div>`;
 const f=EQ.ficha(o.n),R=EQ.reglas(o.n),datos=[];
 if(f.tier)datos.push(["Calidad",CAL(f.tier)]);if(f.nivel)datos.push(["Nivel",f.nivel]);if(f.manos)datos.push(["Manos",f.manos]);
 return`<h4>${esc(o.n)}</h4><div class="tdTipo">${esc(o.tipo)}</div>
 <div class="tdCuerpo" tabindex="0">
 <div class="tdIlus">${dibujo(o.n)}</div>
 <p class="tdDesc">${esc(f.descripcion)}</p>
 ${sec===1?tabla(f.efecto):`<p class="tdEf">${esc(EN_PASOS(f.efecto))}</p>`}
 ${f.apoyo?`<p class="tdNota">Incluye arma de apoyo: ${esc(f.apoyo)}</p>`:""}${f.uso?`<p class="tdNota">${esc(EN_PASOS(f.uso))}</p>`:""}
 ${datos.length?`<dl class="tdSt">${datos.map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join("")}</dl>`:""}
 ${f.clases?`<p class="tdNota">Pueden llevarlo: ${esc(f.clases.join(", "))}</p>`:""}
 ${R.length?`<dl class="tdRg">${R.map(r=>`<dt>${esc(r.regla)}</dt><dd>${esc(EN_PASOS(r.texto))}</dd>`).join("")}</dl>`:""}
 </div>
 ${compra(o)}`}
/* Pie de la ficha: para quién se compra, el precio y el lacre. Dice por qué no se puede, si no se puede. */
function porque(o,h){if(o.vend)return"Vendido: volverá a haber género cuando el puesto se renueve.";
 if(!h)return cl().length?"Elige para qué héroe es la compra.":hs().length?"Toda la compañía está en el mar.":"Primero hay que tener un héroe (en la Posada).";
 const f=EQ.ficha(o.n);if(f.clases&&!f.clases.includes(h.prof))return`${h.name} (${h.prof}) no puede llevarlo.`;
 const p=EQ.precio(h,o.g);if((+h.gold||0)<p.final)return`A la compañía no le llega el oro: tiene ${+h.gold||0}.`;
 if(typeof TAB==="undefined"||!TAB.cabe||!TAB.cabe(h,o.n))return`La mochila de ${h.name} está llena.`;return""}
function compra(o){const L=cl(),h=buyer(),no=porque(o,h),f=EQ.ficha(o.n),niv=h&&f.nivel&&(+h.nivel||1)<f.nivel;
 const para=L.length>1?`<label class="tdPara">Para <select data-td="para">${!h?`<option value="">Elige héroe</option>`:""}${L.map((x,i)=>`<option value="${i}"${x===h?" selected":""}>${esc(x.name)}</option>`).join("")}</select></label>`:h?`<span class="tdPara">Para ${esc(h.name)}</span>`:"";
 const bolsa=h?`<span class="tdBolsa">En la bolsa: <b>${+h.gold||0}</b></span>`:"";
 return`<div class="tdQuien"><div class="tdParaF">${para}${bolsa}</div>${no?`<span class="tdNo">${esc(no)}</span>`:niv?`<span class="tdNo">Podrá equiparlo a nivel ${f.nivel}.</span>`:""}</div>
 <div class="tdCompra"><span class="tdPrecio">${COIN}${o.vend?"Vendido":precio(o)+" oro"}</span><button class="tdLacre" type="button" data-td="comprar" ${no?"disabled":""}><span>C</span>Comprar</button></div>`}
function comprar(){const o=lista()[sel],h=buyer();if(!o||porque(o,h)){if(o)typeof SON!=="undefined"&&SON.ui("nopuede");return}
 const p=EQ.precio(h,o.g);h.gold=(+h.gold||0)-p.final;h.desc1=0;typeof SON!=="undefined"&&SON.ui("monedas");TAB.putBag(h,o.n);   /* el Precio de amigo se gasta en la primera compra */
 if(o.slot){const X=estado();X.v[o.slot]=1;guardar(X)}
 if(typeof hfSave==="function")hfSave();ITEMS=null;
 const cs=q(".tdFilas"),y=cs?cs.scrollTop:0;cat();const c2=q(".tdFilas");if(c2)c2.scrollTop=y;
 if(typeof toast==="function")toast(`${h.name} compra ${o.n} por ${p.final} de oro. Está en su mochila.`)}
function pie(){const L=lista(),v=L.filter(o=>o.vend).length,r=L.length-v;
 return`<span>${r} ${r===1?"objeto":"objetos"} a la venta${v?` · ${v} ${v===1?"vendido":"vendidos"}`:""}</span><span>${L.some(o=>o.slot)?"Género nuevo tras cada misión":"Precios en oro"}</span>`}
function cat(){const s=SEC[sec],C=q(".tdCat");
 C.innerHTML=`<button class="tdTen" type="button" data-td="ten" aria-label="${s.de}, ${s.rol} del Mercado: oír otra frase"><b>${s.de}</b><i>${s.rol} del Mercado</i><span class="tdTenQ">${esc(frase())}</span></button>
 <button class="tdX" type="button" data-td="cerrar" aria-label="Volver a la calle del Mercado"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="tdDup">
  <section class="tdPl" aria-label="Catálogo de ${s.n}"><div class="tdPlIn">
   <header class="tdPlCab"><span class="tdFeria">Género de hoy · ${estado().tier>1?"de corriente a "+CAL(estado().tier):"corriente"} · cambia tras cada misión</span><span class="tdEye">Mercado Mayor · Varek's Hold</span><h3${s.n.length>12?' class="largo"':""}>${s.n}</h3><span class="tdLema">${s.t}</span></header>
   <div class="tdOrla" aria-hidden="true"></div>
   <div class="tdPest" role="tablist">${SEC.map((x,i)=>`<button type="button" role="tab" data-td="pest" data-i="${i}" aria-selected="${i===sec}">${x.c}</button>`).join("")}</div>
   <div class="tdFil">${s.f.map((f,i)=>`<button type="button" data-td="fil" data-i="${i}" aria-pressed="${i===fil}">${f}</button>`).join("")}</div>
   <div class="tdFilas">${filas()}</div>
   <footer class="tdPie">${pie()}</footer>
  </div></section>
  <section class="tdHoja" aria-label="Ficha del objeto"><div class="tdHojaIn">${ficha()}</div></section>
 </div>`}
/* El tendero dice su frase (escrita) en su cartela, a la izquierda del catálogo. */
function tendero(){escribe(q(".tdTenQ"),frase())}
function abrir(i){lyCierra();sec=i;sel=-1;fil=0;tq=fr++;hot(-1);q(".tdBoc").classList.remove("on");acerca(i);cat();const C=q(".tdCat");C.hidden=false;el().classList.add("cat");tendero();
 const x=C.querySelector(".tdX");if(x)x.focus({preventScroll:true})}
function cerrar(){const C=q(".tdCat");if(C.hidden)return;C.hidden=true;el().classList.remove("cat");clearInterval(typ);aleja();
 const h=q(`.tdHit[data-td="sec"][data-i="${sec}"]`);if(h)h.focus({preventScroll:true});sec=-1}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 /* 2026-12-09 (Nacho): con el catálogo abierto, pinchar fuera de los dos papeles lo cierra */
 E.addEventListener("click",e=>{if(e.target.closest(".tdCat")&&!e.target.closest(".tdPl,.tdHoja,.tdX,.tdTen")){cerrar();return}
  const b=e.target.closest("[data-td]");if(!b){lyCierra();return}const a=b.dataset.td,i=+b.dataset.i;
  if(a==="sec")abrir(i);else if(a==="lysa"||a==="lyhabla")lysa();else if(a==="lyenc")lysa(LYE[le++%LYE.length]);else if(a==="lycierra")lyCierra();
  else if(a==="amb"){lyCierra();dice(AMB[i].n,AMB[i].q)}
  else if(a==="ten"){tq++;tendero()}
  else if(a==="back")NAV("hub");else if(a==="cerrar")cerrar();
  else if(a==="pest"){sec=i;sel=-1;fil=0;tq=fr++;acerca(i);cat();tendero()}
  else if(a==="fil"){fil=i;sel=-1;cat()}
  else if(a==="item"){sel=i;q(".tdHojaIn").innerHTML=ficha();E.querySelectorAll(".tdFila").forEach(f=>f.setAttribute("aria-selected",f===b))}
  else if(a==="comprar")comprar()});
 E.addEventListener("change",e=>{const s=e.target.closest('[data-td="para"]');if(!s)return;comprador=cl()[+s.value]||null;if(comprador&&typeof CIA!=="undefined")CIA.activa(comprador);q(".tdHojaIn").innerHTML=ficha();
  E.querySelectorAll(".tdFila").forEach((b,i)=>{const o=lista()[i],p=b.querySelector(".tdPr");if(o&&p&&!o.vend)p.innerHTML=precio(o)+" oro"})});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".tdHit");hot(h&&q(".tdLy").hidden?+h.dataset.zi:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".tdHit");hot(h?+h.dataset.zi:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".tdHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();h.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
 document.addEventListener("keydown",e=>{if(e.key!=="Escape"||VIEW!=="tienda")return;if(!q(".tdCat").hidden){e.preventDefault();cerrar()}else if(!q(".tdLy").hidden){e.preventDefault();lyCierra()}});
 q(".tdImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(sec>=0&&el().classList.contains("cerca")){fitSc();acerca(sec)}else fit()},120)});
 fit()}
return{build,fit,renovar,leave(){if(built){cerrar();lyCierra();hot(-1);clearInterval(typ);clearTimeout(tz);q(".tdBoc").classList.remove("on")}},
 show(){build();requestAnimationFrame(fit)},
 focus(){const b=q(".tdBack");if(b)b.focus({preventScroll:true})}};
})();
