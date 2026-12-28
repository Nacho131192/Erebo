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
function renovar(){const old=leer(),t=tierMax(),x={gen:(old?old.gen:0)+1,tier:t,s:{},v:{},vis:old?(old.vis==null?+old.gen||0:+old.vis):0};
 for(const k in TIPOS)x.s[k]=surtir(k,t,old&&old.s[k]||[]);guardar(x);ITEMS=null;sel=-1;
 if(built&&sec>=0)cat();return x}
/* Surtido guardado; si no hay o tiene objetos que ya no están en el catálogo, se hace uno nuevo. */
/* GÉNERO NUEVO (2026-12-28, paso 5): el surtido cambia al volver de cada misión (gen); al entrar en el Mercado queda visto (vis) y se apaga el lacre */
const nuevo=()=>{const x=leer();return!!x&&x.vis!=null&&+x.vis<(+x.gen||0)};   /* una partida de antes (sin vis) no tiene nada nuevo hasta su próxima misión */
const visto=()=>{const x=leer();if(x&&(x.vis==null||+x.vis<(+x.gen||0))){const era=x.vis!=null;x.vis=x.gen;guardar(x);return era}return false};
const estado=()=>{const x=leer();if(x&&Object.keys(TIPOS).every(k=>Array.isArray(x.s[k])&&x.s[k].every(n=>EQ.data[TIPOS[k][0]][n])))return x;const y=renovar();y.vis=y.gen;guardar(y);return y};   /* montar el surtido por primera vez no es «género nuevo» */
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
/* ---------- Lysa Brannoc: ventana con retrato (como Orsen en el Muro). Enseña el renombre de la compañía, que suben los encargos de gremio del Filo. ---------- */
function lysa(txt){const D=q(".tdLy");q(".tdBoc").classList.remove("on");hot(-1);D.hidden=false;el().classList.add("ly");
 let p=0;try{p=typeof FILO!=="undefined"&&FILO.renombre?FILO.renombre():0}catch(e){}   /* 2026-12-28: un renombre, el de la compañía (filo.js) */
 q(".tdLyEsc").innerHTML=`<b>Renombre de la compañía</b><em>${p} ${p===1?"punto":"puntos"}</em><i>${p?"Ganado con los encargos de gremio del tablón del Filo.":"Sube con los encargos de gremio del tablón del Filo."}</i>`;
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
/* ===== EL MOSTRADOR (2026-12-28, paso 4 del pueblo; estilos en mostrador.css) =====
   Lo que Nacho eligió sobre las maquetas: un mostrador con cuatro pestañas (Armas · Armaduras · Amuletos · La forja, en la barra de arriba:
   CAB.hoja) en «lista y detalle». A la izquierda, el género del puesto, con lo que el héroe activo puede llevar delante y lo que no, al final y
   apagado; cada fila dice si le mejora (verde) o le empeora (rojo). A la derecha, LO QUE CAMBIA en él (TAB.compara: Defensa y Ataque del arma, con
   barras), sus reglas con todas las letras y, abajo a la derecha, el botón: «Comprar y equipar» de un toque (antes, doce entre dos sitios).
   Para quién se compra lo dice la barra (el héroe activo); ya no hay desplegable. Sustituye al pliego de feria y la hoja clavada del 2026-12-02,
   que en un teléfono se leían a 9 px. La forja es la cuarta pestaña: lleva a la Herrería, que tiene el mismo mostrador (herreria.js). */
const PEST=[["arma","Armas"],["arm","Armaduras"],["amu","Amuletos"],["forja","La forja"]],COIN_M='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#c9a24c" stroke="#6e4a2c" stroke-width="1.4"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#6e4a2c" stroke-width="1"/></svg>';
const dec=x=>(Math.round(x*10)/10).toString().replace(".",",");
let pend="",pendN="";   /* la sección que hay que abrir al llegar (lo pide la forja al cambiar de pestaña) */
function barra(){if(typeof CAB==="undefined"||!CAB.hoja)return;const ab=sec>=0;
 CAB.hoja({vista:"tienda",sub:ab?"La calle":"Varek’s Hold",nombre:"El Mercado",voz:ab?"Volver a la calle del Mercado":"El Mercado. Volver al mapa de Varek’s Hold",heroe:true,on:ab?SEC[sec].k:"",
  pes:PEST.map(([k,n])=>({k,n,punto:k==="forja"&&typeof HERR!=="undefined"&&!!HERR.listos&&HERR.listos()})),
  alVolver:()=>{if(sec>=0)cerrar();else NAV("hub")},
  alPes:k=>{if(k==="forja"){cerrar();NAV("herreria")}else{const i=SEC.findIndex(x=>x.k===k);if(i>=0&&i!==sec)abrir(i)}}})}
/* qué le hace a quien compra: +2 de Defensa, −1 de Ataque… (solo lo que se equipa) */
function mejora(c){if(!c||!c.ok)return"";const d=c.cat==="arma"?c.atq[1]-c.atq[0]:c.cat==="armadura"||c.cat==="escudo"?c.def[1]-c.def[0]:0,n=c.cat==="arma"?"Ataque":"Defensa";
 if(c.cat!=="arma"&&c.cat!=="armadura"&&c.cat!=="escudo")return"";return d>0?`<em class="sube">${n} +${dec(d)}</em>`:d<0?`<em class="baja">${n} −${dec(-d)}</em>`:`<em>${n} igual</em>`}
/* LA MEJOR COMPRA (2026-12-28, «Hoy en Varek's Hold»): de las armas y armaduras del surtido, la que más mejora al héroe activo y a la que le llega el oro.
   Devuelve {n, oro, mejora:"Defensa +2", heroe, sec} o null. A igual mejora, la más barata. */
function mejorCompra(){try{const h=buyer();if(!h)return null;const C=catalogo(),dB=TAB.defBase(h);let m=null;
  for(const k of["arm","arma"])for(const o of C[k]){if(o.vend||porque(o,h))continue;const c=TAB.compara(h,o.n,dB);if(!c||!c.ok)continue;
   const d=c.cat==="arma"?c.atq[1]-c.atq[0]:c.cat==="armadura"||c.cat==="escudo"?c.def[1]-c.def[0]:0;if(!(d>0))continue;const oro=EQ.precio(h,o.g).final;
   if(!m||d>m.d||(d===m.d&&oro<m.oro))m={n:o.n,oro,d,mejora:(c.cat==="arma"?"Ataque":"Defensa")+" +"+dec(d),heroe:h.name,sec:k}}
  return m}catch(e){return null}}
function filas(){const s=SEC[sec],L=lista(),h=buyer();
 if(!L.length)return`<div class="msVacio"><b>${s.vac}</b>Las estanterías se llenarán cuando lleguen las primeras piezas.</div>`;
 const dB=h?TAB.defBase(h):0,V=L.map((o,i)=>{const f=EQ.ficha(o.n),no=!!(h&&f.clases&&!f.clases.includes(h.prof));return{o,i,no,c:h&&!no?TAB.compara(h,o.n,dB):null}});
 let ant=null,out="";
 for(const v of V.filter(x=>!x.no).concat(V.filter(x=>x.no))){const g=v.no?"no":v.o.f;if(g!==ant){ant=g;out+=`<div class="msGr" role="presentation">${v.no?"No son para "+esc(h.name):esc(s.f[v.o.f]||"")}</div>`}
  const o=v.o;out+=`<button class="msF${v.no?" no":""}" type="button" role="option" data-td="item" data-i="${v.i}"${o.vend?' data-vend="1"':""} aria-selected="${v.i===sel}"><span class="ico${o.t?" t"+o.t:""}"><img src="img/equipo/${TAB.ico(o.n)}.svg" alt="" loading="lazy"></span><span class="n"><b>${esc(o.n)}</b><i>${esc(o.tipo)}${o.t?` · ${CAL(o.t)}`:""}</i></span><span class="p">${o.vend?"<i>Vendido</i>":`${mejora(v.c)}<b>${COIN_M}${precio(o)}</b>`}</span></button>`}
 return out}
/* Tabla del arma, una línea por dato: alcance, ataque, penetración y lo especial (2026-12-27: antes, cuatro columnas con las siglas RNG, ATK, AP y SPE) */
function tabla(k){let r="",a="",p="";const spe=[];
 for(const t of hfSplit(k)){let m;if((m=t.match(/^(\d+)\s*["″]$/)))r=m[1]+" pasos";else if((m=t.match(/^A(\d+)$/)))a=m[1];else if((m=t.match(/^PA\((\d+)\)$/)))p=m[1];else spe.push(t)}
 return`<table class="tdWv"><tbody>${[["Alcance",r||"cuerpo a cuerpo"],["Ataque",a||"—"],["Penetración",p||"—"],["Especial",spe.join(", ")]].filter(x=>x[1]).map(([c,v])=>`<tr><th scope="row">${c}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>`}
function ficha(){const s=SEC[sec],o=lista()[sel],h=buyer();
 if(!o)return`<div class="msDc"><p class="hjNone">Toca una pieza para ver ${h?"lo que cambia en "+esc(h.name):s.pista}.</p></div>`;
 const f=EQ.ficha(o.n),R=EQ.reglas(o.n),no=porque(o,h),claseNo=!!(h&&f.clases&&!f.clases.includes(h.prof)),c=h&&!claseNo&&!o.vend?TAB.compara(h,o.n):null,niv=!!(h&&f.nivel&&(+h.nivel||1)<f.nivel);   /* lo vendido ya no se compara: puede que lo lleve puesto */
 const barras=c&&c.ok?((c.cat==="armadura"||c.cat==="escudo"||c.def[0]!==c.def[1])?TAB.cmpSt("Defensa",dec(c.def[0]),dec(c.def[1]),TAB.TOPE.Defensa):"")+(c.arma?TAB.cmpSt("Ataque",c.atq[0],c.atq[1],TAB.TOPE.AtqEq):""):"";
 const hoy=c&&c.ok?(c.fuera.length?"Sustituye a "+c.fuera.map(x=>esc(EQ.nombre(x))).join(" y ")+", que vuelve a la mochila de la compañía.":"Va a un hueco libre: hoy no lleva nada ahí."):"";
 const cons=TAB.esCons(o.n),lib=cons&&h?TAB.cintoLibre(h):0,alCinto=cons&&!no&&lib>0;   /* 2026-12-28: lo que se bebe va directo al cinto si hay hueco */
 const equipa=!no&&!!c&&c.ok&&!niv,aviso=no||(niv?`${h.name} podrá ponérselo a nivel ${f.nivel}.`:c&&!c.ok?c.por:cons&&h&&!lib?`El cinto de ${h.name} está lleno: irá a la mochila de la compañía.`:"");
 return`<div class="msDc"><h3>${c&&c.ok?"Lo que cambia en "+esc(h.name):esc(s.n)}</h3><div class="msNom">${esc(o.n)}</div><div class="hjSub">${esc(o.tipo)}${o.t?` · calidad ${CAL(o.t)}`:""}${f.manos?` · ${f.manos===2?"dos manos":"una mano"}`:""}</div>
  ${barras}${sec===1?tabla(f.efecto):R.length?"":`<p class="hjDd">${esc(EN_PASOS(f.efecto))}</p>`}
  ${R.length?`<dl class="msRg">${R.map(r=>`<dt>${esc(String(r.regla).replace(/\s*\((.+)\)\s*$/," $1"))}</dt><dd>${esc(EN_PASOS(r.texto))}</dd>`).join("")}</dl>`:""}
  ${f.apoyo?`<p class="hrNota">Incluye arma de apoyo: ${esc(f.apoyo)}.</p>`:""}${f.uso?`<p class="hrNota">${esc(EN_PASOS(f.uso))}</p>`:""}
  ${f.descripcion?`<p class="msHoy">${esc(f.descripcion)}</p>`:""}${hoy?`<p class="msHoy">${hoy}</p>`:""}${alCinto?`<p class="msHoy">Va al cinto de ${esc(h.name)} (lleva ${4-lib} de 4): es lo que entra en la misión.</p>`:""}${aviso?`<p class="hjReq bad">${esc(aviso)}</p>`:""}</div>
 <div class="msPie"><span class="msPrecio">${o.vend?"Vendido":COIN_M+precio(o)}</span>${equipa?`<button type="button" class="hjTin" data-td="comprar" aria-label="Solo comprar"><span><i class="msLg">Solo </i>comprar</span></button><button type="button" class="hjBtn" data-td="equipar">Comprar y equipar</button>`:alCinto?`<button type="button" class="hjTin" data-td="comprar" aria-label="Solo comprar: a la mochila"><span><i class="msLg">Solo </i>comprar</span></button><button type="button" class="hjBtn" data-td="equipar">Comprar y al cinto</button>`:`<button type="button" class="hjBtn" data-td="comprar" ${no?"disabled":""}>Comprar</button>`}</div>`}
/* Pie de la ficha: para quién se compra, el precio y el lacre. Dice por qué no se puede, si no se puede. */
function porque(o,h){if(o.vend)return"Vendido: volverá a haber género cuando el puesto se renueve.";
 if(!h)return cl().length?"Elige para qué héroe es la compra.":hs().length?"Toda la compañía está en el mar.":"Primero hay que tener un héroe (en la Posada).";
 const f=EQ.ficha(o.n);if(f.clases&&!f.clases.includes(h.prof))return`${h.name} (${h.prof}) no puede llevarlo.`;
 const p=EQ.precio(h,o.g);if((+h.gold||0)<p.final)return`A la compañía no le llega el oro: tiene ${+h.gold||0}.`;
 if(typeof TAB==="undefined"||!TAB.cabe||!TAB.cabe(h,o.n))return"La mochila de la compañía está llena.";return""}
/* comprar(pon): paga la compañía, el objeto va a la mochila de quien compra y, si pon, se lo pone en el acto (lo que llevaba vuelve a la mochila) */
function comprar(pon){const o=lista()[sel],h=buyer();if(!o||porque(o,h)){if(o)typeof SON!=="undefined"&&SON.ui("nopuede");return}
 const p=EQ.precio(h,o.g);h.gold=(+h.gold||0)-p.final;h.desc1=0;typeof SON!=="undefined"&&SON.ui("monedas");TAB.putBag(h,o.n);   /* el Precio de amigo se gasta en la primera compra */
 let puesto=false,por="";const cons=TAB.esCons(o.n);if(pon){por=cons?TAB.alCinto(h,o.n):TAB.pon(h,o.n);puesto=!por}
 if(o.slot){const X=estado();X.v[o.slot]=1;guardar(X)}
 if(typeof hfSave==="function")hfSave();ITEMS=null;try{if(typeof TAB!=="undefined")TAB.paint()}catch(e){}
 cat();if(typeof toast==="function")toast(puesto?(cons?`${h.name} compra ${o.n} por ${p.final} de oro y se lo cuelga del cinto.`:`${h.name} compra ${o.n} por ${p.final} de oro y se lo pone.`):`${h.name} compra ${o.n} por ${p.final} de oro. Está en la mochila de la compañía.${por?" No se lo ha podido poner: "+por+".":""}`)}
/* pinta el mostrador del puesto abierto, sin perder por dónde iba la lista */
function cat(){const s=SEC[sec],C=q(".tdCat"),fl=C.querySelector(".msFilas"),y=fl?fl.scrollTop:0,dc=C.querySelector(".msDc"),y2=dc?dc.scrollTop:0,a=document.activeElement,d=a&&C.contains(a)?a.dataset:null,foco=d&&d.td?`[data-td="${d.td}"]${d.i!=null?`[data-i="${d.i}"]`:""}`:"";
 C.innerHTML=`<div class="msIn hjU"><div class="msDos">
  <section class="msL" aria-label="${s.n}"><button class="msTen" type="button" data-td="ten" aria-label="${s.de}, ${s.rol} del Mercado: oír otra frase"><b>${s.de}</b><span class="tdTenQ">${esc(frase())}</span></button>
   <div class="msFilas" role="listbox" aria-label="Género de ${s.n}">${filas()}</div></section>
  <section class="msD" aria-label="La pieza elegida" aria-live="polite">${ficha()}</section></div></div>`;
 const f2=C.querySelector(".msFilas");if(f2)f2.scrollTop=y;const d2=C.querySelector(".msDc");if(d2)d2.scrollTop=y2;escalaCat();
 if(foco){const f=C.querySelector(foco);if(f&&!f.disabled)f.focus({preventScroll:true})}}
function escalaCat(){const C=q(".tdCat"),I=C&&C.querySelector(".msIn");if(I&&!C.hidden&&typeof TAB!=="undefined")TAB.escala(C,I,296)}
/* El tendero dice otra frase (escrita) en su renglón, encima de la lista. */
function tendero(){escribe(q(".tdTenQ"),frase())}
function abrir(i){if(i<0||!SEC[i])return;lyCierra();const ya=sec>=0;sec=i;sel=-1;fil=0;tq=fr++;hot(-1);q(".tdBoc").classList.remove("on");acerca(i);const C=q(".tdCat");C.hidden=false;el().classList.add("cat");cat();barra();
 if(!ya){const x=C.querySelector(".msF");if(x)x.focus({preventScroll:true})}}
function cerrar(){const C=q(".tdCat");if(C.hidden)return;C.hidden=true;C.innerHTML="";el().classList.remove("cat");clearInterval(typ);aleja();
 const h=q(`.tdHit[data-td="sec"][data-i="${sec}"]`);sec=-1;barra();if(h)h.focus({preventScroll:true})}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 /* 2026-12-09 (Nacho): con el catálogo abierto, pinchar fuera de los dos papeles lo cierra */
 E.addEventListener("click",e=>{if(e.target.closest(".tdCat")&&!e.target.closest(".msL,.msD")){cerrar();return}
  const b=e.target.closest("[data-td]");if(!b){lyCierra();return}const a=b.dataset.td,i=+b.dataset.i;
  if(a==="sec")abrir(i);else if(a==="lysa"||a==="lyhabla")lysa();else if(a==="lyenc")lysa(LYE[le++%LYE.length]);else if(a==="lycierra")lyCierra();
  else if(a==="amb"){lyCierra();dice(AMB[i].n,AMB[i].q)}
  else if(a==="ten"){tq++;tendero()}
  else if(a==="back")NAV("hub");else if(a==="cerrar")cerrar();
  else if(a==="item"){sel=i;cat()}
  else if(a==="comprar")comprar(false);else if(a==="equipar")comprar(true)});
 /* cambia el héroe activo en la barra: los precios (sus descuentos) y lo que le mejora son otros */
 addEventListener("psn-activo",()=>{comprador=null;if(built&&sec>=0)cat()});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".tdHit");hot(h&&q(".tdLy").hidden?+h.dataset.zi:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".tdHit");hot(h?+h.dataset.zi:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".tdHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();h.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
 document.addEventListener("keydown",e=>{if(e.key!=="Escape"||VIEW!=="tienda")return;if(!q(".tdCat").hidden){e.preventDefault();cerrar()}else if(!q(".tdLy").hidden){e.preventDefault();lyCierra()}});
 q(".tdImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(sec>=0&&el().classList.contains("cerca")){fitSc();acerca(sec)}else fit();escalaCat()},120)});
 fit()}
return{build,fit,renovar,pide:(k,n)=>{pend=k;pendN=n||""},PEST,leave(){if(built){cerrar();lyCierra();hot(-1);clearInterval(typ);clearTimeout(tz);q(".tdBoc").classList.remove("on")}try{if(typeof CAB!=="undefined"&&CAB.hoja)CAB.hoja(null)}catch(e){}},
 nuevo,mejorCompra,
 show(){build();if(visto())try{CAB.pinta()}catch(e){}barra();requestAnimationFrame(()=>{fit();if(pend){const i=SEC.findIndex(x=>x.k===pend),n=pendN;pend=pendN="";if(i>=0){abrir(i);
   if(n){const j=lista().findIndex(o=>o.n===n);if(j>=0){sel=j;cat();const f=q(`.msF[data-i="${j}"]`);if(f)try{f.scrollIntoView({block:"nearest"})}catch(e){}}}}}})},   /* pide(puesto, pieza): se abre ya con esa pieza elegida («Hoy en Varek's Hold») */
 focus(){const b=q(".tdBack");if(b)b.focus({preventScroll:true})}};
})();
