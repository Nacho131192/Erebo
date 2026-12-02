/* ---------- La Tienda de Varek's Hold (2026-12-01) ----------
   Se entra desde el hub («La Tienda»). Lámina img/tienda/sala.jpg (1792×768, frontal al mostrador; no incrustada: hay que subirla
   junto a la página, igual que img/tienda/brunna.png y img/tienda/hoja.png). Maqueta elegida por Nacho (docs/notas/web-diseno.md §13):
   lámina IV, vendedora Brunna (enana) en el poste entre Armaduras y Armas, secciones A (brillo de acuarela y nombre al pasar),
   bocadillo C (cartela abajo con su nombre), catálogo B (pliego de feria a la izquierda + hoja clavada a la derecha), con ilustración.
   Tres secciones: armaduras y escudos (izquierda), armas (centro), amuletos y accesorios (derecha). Posiciones en px de la lámina;
   si cambia la lámina hay que medirlas otra vez. La capa de Brunna está al doble de resolución (tools/taberna-capa.ps1 -K 2).
   El catálogo sale de EQ.data (2026-12-02): todo lo que tiene precio. Fuera las armas de Tier 0, las iniciales y las de apoyo
   (no se compran). Ficha: nombre, descripción, efecto y después los datos. Comprar aún no hace nada. */
const TIENDA=(()=>{
const W0=1792,H0=768,VIS=[40,1752];
const VEND={n:"Brunna Yunquefirme",img:"img/tienda/brunna.png",x:358,y:307.5,w:306.5,h:286.5};
const ICO={
 arm:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M12 3v18M5 9h14"/>',
 arma:'<path d="M14.5 3H20v5.5L9 19.5 4.5 15z"/><path d="M7 13l4 4M3 21l3-3M5 16.5l2.5 2.5"/>',
 amu:'<path d="M5 3c1 5 4 8 7 8s6-3 7-8"/><path d="M12 11l4 5-4 5-4-5z"/><circle cx="12" cy="16" r="1.2"/>'};
const SEC=[
 {k:"arm",n:"Armaduras y escudos",c:"Armaduras",t:"Cotas, petos y escudos",vac:"Aún no hay armaduras ni escudos",poly:"15,160 425,160 425,555 230,575 230,725 15,725",lab:[300,112],
  f:["Todas","Armaduras","Escudos"],pista:"su defensa y quién puede llevarla"},
 {k:"arma",n:"Armas",c:"Armas",t:"Acero para cada mano",vac:"Aún no hay armas",poly:"600,118 1228,118 1228,562 600,562",lab:[912,18],
  f:["Todas","Cuerpo a cuerpo","A distancia"],pista:"su perfil de combate"},
 {k:"amu",n:"Amuletos y accesorios",c:"Amuletos",t:"Talismanes, anillos y reliquias",vac:"Aún no hay amuletos ni accesorios",poly:"1340,140 1780,140 1780,725 1340,725",lab:[1565,96],
  f:["Todos","Anillos","Colgantes","Pociones","Elixires","Bombas"],pista:"su efecto"}];
/* Objetos a la venta por sección, ordenados por tier, precio y nombre. f = índice del filtro de la sección. */
const ROM=["","I","II","III","IV","V"];
let ITEMS=null;
function catalogo(){
 if(ITEMS)return ITEMS;const D=EQ.data,C={arm:[],arma:[],amu:[]};
 const add=(k,cat,tipo,f)=>{for(const n in D[cat]){const it=D[cat][n];if(it["g$"])C[k].push({n,t:it.t||0,g:parseInt(it["g$"],10),tipo:tipo(it),f:f(it)})}};
 const lejos=it=>/^\s*\d+["″]/.test(it.p);
 add("arm","armaduras",it=>"Armadura "+it.tipo.toLowerCase(),()=>1);
 add("arm","escudos",()=>"Escudo",()=>2);
 add("arma","armas",it=>(it.m===2?"Dos manos":"Una mano")+(lejos(it)?" · a distancia":""),it=>lejos(it)?2:1);
 add("amu","accesorios",it=>it.j,it=>it.j==="Anillo"?1:2);
 add("amu","consumibles",it=>it.tipo,it=>({"Poción":3,"Elixir":4,"Bomba":5})[it.tipo]);
 for(const k in C)C[k].sort((a,b)=>a.t-b.t||a.g-b.g||a.n.localeCompare(b.n,"es"));
 return ITEMS=C}
const FRASES=["¿Qué andas buscando, viajero? Aquí hay <em>de todo</em>: acero, cota y algún amuleto que otro.",
 "Pasa, pasa. Si se corta, se para o se lleva al cuello, <em>lo tengo</em>.",
 "Mira sin prisa. Armas en el centro, armaduras a un lado y <em>baratijas con poder</em> al otro.",
 "¿Vienes del Muro? Entonces necesitarás <em>algo mejor</em> que lo que traes."];
let built=false,sc=1,ox=0,oy=0,fr=0,typ=0,sec=-1,sel=-1,fil=0;
const el=()=>document.getElementById("tienda");
const q=s=>el().querySelector(s);
const ico=(k,c)=>`<svg class="${c||"tdIc"}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
function html(){
 return`<div class="tdBg" aria-hidden="true"></div>
<div class="tdStage"><img class="tdImg" src="img/tienda/sala.jpg" width="${W0}" height="${H0}" alt="">
<svg class="tdZ" viewBox="0 0 ${W0} ${H0}"><defs><filter id="tdLit"><feComponentTransfer><feFuncR type="linear" slope="1.2"/><feFuncG type="linear" slope="1.15"/><feFuncB type="linear" slope="1.04"/></feComponentTransfer></filter><filter id="tdSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="30"/></filter>
${SEC.map((s,i)=>`<mask id="tdCp${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}"><polygon points="${s.poly}" fill="#fff" filter="url(#tdSoft)"/></mask>`).join("")}</defs>
${SEC.map((s,i)=>`<g data-z="${i}"><image href="img/tienda/sala.jpg" width="${W0}" height="${H0}" mask="url(#tdCp${i})" filter="url(#tdLit)"/><polygon class="tdHit" points="${s.poly}" data-td="sec" data-i="${i}" tabindex="0" role="button" aria-label="Abrir el catálogo de ${s.n}"/></g>`).join("")}</svg>
<button class="tdVend" type="button" data-td="habla" aria-label="Hablar con ${VEND.n}" style="left:${VEND.x}px;top:${VEND.y}px;width:${VEND.w}px;height:${VEND.h}px"><img src="${VEND.img}" alt=""></button>
${SEC.map((s,i)=>`<div class="tdLab" data-l="${i}" style="left:${s.lab[0]}px;top:${s.lab[1]}px" aria-hidden="true">${ico(s.k)}<b>${s.n}</b><i>${s.t}</i></div>`).join("")}</div>
<div class="tdVig" aria-hidden="true"></div>
<button class="tdBack" type="button" data-td="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="tdBoc" aria-live="polite"><span class="tdBocN">${VEND.n}</span><span class="tdBocQ"></span></div>
<div class="tdCat" role="dialog" aria-modal="true" aria-label="Catálogo" hidden></div>`}
/* La lámina cubre la pantalla sin recortar la franja VIS (igual que la Taberna). */
function fit(){const E=el();if(!E||E.hidden||!built)return;const W=E.clientWidth||innerWidth,H=E.clientHeight||innerHeight;
 sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));
 ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));oy=(H-H0*sc)/2;
 q(".tdStage").style.transform=`translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) scale(${sc.toFixed(4)})`;
 E.style.setProperty("--tds",Math.max(.62,Math.min(1.15,sc)).toFixed(3))}
function hot(i){const E=el();E.classList.toggle("foco",i>=0);E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".tdLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i))}
/* Cartela de la vendedora: escribe la frase letra a letra (sin animación si se pide menos movimiento). */
function habla(n){const b=q(".tdBoc"),t=q(".tdBocQ"),h=FRASES[n%FRASES.length];clearInterval(typ);
 b.classList.remove("on");void b.offsetWidth;b.classList.add("on");
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){t.innerHTML=h;return}
 const p=h.replace(/<[^>]+>/g,"");let k=0;t.textContent="";
 typ=setInterval(()=>{k+=2;if(k>=p.length){t.innerHTML=h;clearInterval(typ)}else t.textContent=p.slice(0,k)},22)}
/* ---------- catálogo: pliego de feria (lista) + hoja clavada (ficha) ---------- */
const COIN='<svg class="tdCoin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#c9a24c" stroke="#6e4a2c" stroke-width="1.4"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#6e4a2c" stroke-width="1"/></svg>';
const VACIO='<svg class="tdVac" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 50h44M14 50V22M50 50V22M10 22h44M14 36h36"/><path d="M22 22v-6M42 22v-6" opacity=".6"/></svg>';
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const lista=()=>catalogo()[SEC[sec].k].filter(o=>!fil||o.f===fil);
const dibujo=n=>`<img class="tdDib" src="img/equipo/${TAB.ico(n)}.svg" alt="" loading="lazy">`;
/* Quién compra: el héroe elegido (comprador) o, si solo hay uno, ese. Sus anillos de descuento se aplican aquí. */
let comprador=null;
const buyer=()=>comprador||(typeof HS!=="undefined"&&HS.length===1?HS[0]:null);
function precio(o){const p=EQ.precio(buyer(),o.g);return p.descuento?`<s>${p.base}</s> ${p.final}`:`${p.final}`}
function filas(){const s=SEC[sec],L=lista();
 if(!L.length)return`<div class="tdVacio">${VACIO}<b>${s.vac}</b><span>Las estanterías se llenarán cuando lleguen las primeras piezas.</span></div>`;
 return L.map((o,i)=>`<button class="tdFila" type="button" data-td="item" data-i="${i}" aria-selected="${i===sel}"><span class="tdMed">${dibujo(o.n)}</span><span class="tdFn"><b>${esc(o.n)}</b><i>${esc(o.tipo)}${o.t?` · Tier ${ROM[o.t]}`:""}</i></span><span class="tdPr">${precio(o)} oro</span></button>`).join("")}
/* Tabla del arma: RNG, ATK, AP y SPE, con su nombre en español debajo. */
function tabla(k){let r="",a="",p="";const spe=[];
 for(const t of hfSplit(k)){let m;if((m=t.match(/^(\d+)\s*["″]$/)))r=m[1]+"″";else if((m=t.match(/^A(\d+)$/)))a=m[1];else if((m=t.match(/^PA\((\d+)\)$/)))p=m[1];else spe.push(t)}
 return`<table class="tdWt"><thead><tr>${[["RNG","Alcance"],["ATK","Ataques"],["AP","Penetr."],["SPE","Reglas"]].map(([c,t])=>`<th scope="col">${c}<small>${t}</small></th>`).join("")}</tr></thead><tbody><tr>${[r||"C/C",a,p,spe.join(", ")].map(v=>`<td>${v?esc(v):"—"}</td>`).join("")}</tr></tbody></table>`}
function ficha(){const s=SEC[sec],o=lista()[sel];
 if(!o)return`<div class="tdNada">${VACIO}<b>Elige un objeto del catálogo</b><span>Aquí aparecerán ${s.pista}, su precio y su historia.</span></div>`;
 const f=EQ.ficha(o.n),R=EQ.reglas(o.n),datos=[];
 if(f.tier)datos.push(["Tier",ROM[f.tier]]);if(f.nivel)datos.push(["Nivel",f.nivel]);if(f.manos)datos.push(["Manos",f.manos]);
 return`<h4>${esc(o.n)}</h4><div class="tdTipo">${esc(o.tipo)}</div>
 <div class="tdCuerpo" tabindex="0">
 <div class="tdIlus">${dibujo(o.n)}</div>
 <p class="tdDesc">${esc(f.descripcion)}</p>
 ${sec===1?tabla(f.efecto):`<p class="tdEf">${esc(f.efecto)}</p>`}
 ${f.apoyo?`<p class="tdNota">Incluye arma de apoyo: ${esc(f.apoyo)}</p>`:""}${f.uso?`<p class="tdNota">${esc(f.uso)}</p>`:""}
 ${datos.length?`<dl class="tdSt">${datos.map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join("")}</dl>`:""}
 ${f.clases?`<p class="tdNota">Pueden llevarlo: ${esc(f.clases.join(", "))}</p>`:""}
 ${R.length?`<dl class="tdRg">${R.map(r=>`<dt>${esc(r.regla)}</dt><dd>${esc(r.texto)}</dd>`).join("")}</dl>`:""}
 </div>
 <div class="tdCompra"><span class="tdPrecio">${COIN}${precio(o)} oro</span><button class="tdLacre" type="button" disabled title="Las compras llegarán más adelante"><span>C</span>Comprar</button></div>`}
function cat(){const s=SEC[sec],C=q(".tdCat");
 C.innerHTML=`<button class="tdX" type="button" data-td="cerrar" aria-label="Volver al mostrador"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="tdDup">
  <section class="tdPl" aria-label="Catálogo de ${s.n}"><div class="tdPlIn">
   <header class="tdPlCab"><span class="tdFeria">Gran surtido · se compra y se vende</span><span class="tdEye">Catálogo de la casa · Varek's Hold</span><h3>${s.n}</h3><span class="tdLema">${s.t}</span></header>
   <div class="tdOrla" aria-hidden="true"></div>
   <div class="tdPest" role="tablist">${SEC.map((x,i)=>`<button type="button" role="tab" data-td="pest" data-i="${i}" aria-selected="${i===sec}">${x.c}</button>`).join("")}</div>
   <div class="tdFil">${s.f.map((f,i)=>`<button type="button" data-td="fil" data-i="${i}" aria-pressed="${i===fil}">${f}</button>`).join("")}</div>
   <div class="tdFilas">${filas()}</div>
   <footer class="tdPie"><span>${lista().length} ${lista().length===1?"objeto":"objetos"}</span><span>Precios en oro</span></footer>
  </div></section>
  <section class="tdHoja" aria-label="Ficha del objeto"><div class="tdHojaIn">${ficha()}</div></section>
 </div>`}
function abrir(i){sec=i;sel=-1;fil=0;hot(-1);q(".tdBoc").classList.remove("on");cat();const C=q(".tdCat");C.hidden=false;el().classList.add("cat");
 const x=C.querySelector(".tdX");if(x)x.focus({preventScroll:true})}
function cerrar(){const C=q(".tdCat");if(C.hidden)return;C.hidden=true;el().classList.remove("cat");
 const h=q(`.tdHit[data-i="${sec}"]`);if(h)h.focus({preventScroll:true});sec=-1}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 E.addEventListener("click",e=>{const b=e.target.closest("[data-td]");if(!b)return;const a=b.dataset.td,i=+b.dataset.i;
  if(a==="sec")abrir(i);else if(a==="habla")habla(++fr);else if(a==="back")NAV("hub");else if(a==="cerrar")cerrar();
  else if(a==="pest"){sec=i;sel=-1;fil=0;cat()}
  else if(a==="fil"){fil=i;sel=-1;cat()}
  else if(a==="item"){sel=i;q(".tdHojaIn").innerHTML=ficha();E.querySelectorAll(".tdFila").forEach(f=>f.setAttribute("aria-selected",f===b))}});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".tdHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".tdHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".tdHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();abrir(+h.dataset.i)}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&VIEW==="tienda"&&!q(".tdCat").hidden){e.preventDefault();cerrar()}});
 q(".tdImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
return{build,fit,comprador(h){comprador=h},leave(){if(built){cerrar();hot(-1);clearInterval(typ)}},
 show(){build();requestAnimationFrame(fit);setTimeout(()=>{if(VIEW==="tienda")habla(fr)},450)},
 focus(){const b=q(".tdBack");if(b)b.focus({preventScroll:true})}};
})();
