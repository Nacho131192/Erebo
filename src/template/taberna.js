/* ---------- La Taberna de Varek's Hold (2026-11-30) ----------
   Se entra desde el hub. Lámina img/taberna/sala.jpg (1792×768, vista alta con parroquianos; no incrustada: hay que subirla
   junto a la página, igual que los héroes img/taberna/<dibujo>.png). Maqueta elegida por Nacho: lámina IV, ficha B (tablilla
   central), asiento libre 2 (silueta de tinta), luz atenuada; dibujos de los héroes: ver «Asientos FIJOS» abajo
   (docs/notas/web-diseno.md §11). Cinco asientos = máximo de la compañía (HF_MAX). Los héroes son los de HS (psn-heroes-v1).
   La tablilla es la ÚNICA ficha del héroe (la antigua, medallones + hoja lateral, se quitó el 2026-11-30 y está en
   assets/borradores/ficha-antigua/). Lleva todos los datos; sin importar ni editar (decisión de Nacho), con «Eliminar héroe».
   Asientos FIJOS (petición de Nacho, 2026-11-30): cada sitio tiene su propio dibujo, pintado dentro de la lámina (recorte de la
   sala + flux.2-klein-4b, luego solo la figura con su sombra, al doble de resolución): 1 ogro en el banco de primer plano,
   2 elfo en el banco de la mesita del fondo, 3 saurio apoyado en el poste del fondo (tapa al parroquiano que se apoya ahí), 4 elfo oscuro (Hilda) y 5 orco en los
   taburetes de la barra.
   El héroe i ocupa el asiento i sea cual sea su raza. [dibujo, x, y, ancho, alto] en px de la lámina (esquina de la capa);
   el sexto valor es el alto de la silueta del asiento libre y el séptimo [x, y] el pie del letrero con el nombre (colocado a mano
   para que los de Wakiisen/Legolas y los de la barra no se pisen). Si cambia la lámina, rehacer las capas (docs/notas/web-diseno.md §11). */
const TAB=(()=>{
const W0=1792,H0=768,VIS=[60,1732];
const SEATS=[["banco-ogro",547,374,219,307,230,[612,378]],["banco-elfo",725.5,355,120,189,160,[800,350]],["columna-saurio",1016,296,117,209.5,180,[1072,290]],
 ["barra-elfo-oscuro",1241.5,356,177.5,252,200,[1296,350]],["barra-orco",1435.5,442,189.5,254,200,[1536,432]]];
const FIRE=[[330,520,170]];
const TABS=[["regla","Reglas"],["hab","Habilidades"],["equipo","Equipo"]];
let built=false,sc=1,ox=0,oy=0,cur=-1,tT=0,tabK="regla",delArm=false;
const el=()=>document.getElementById("tab");
const heroes=()=>HS.slice(0,HF_MAX);
/* Raza en singular para la ficha («Elfos silvanos» → «Elfo silvano»); el dato guardado no cambia. */
const sing=s=>String(s||"").split(" ").map(w=>/^(los|las)$/i.test(w)?w:/^huestes$/i.test(w)?w.slice(0,-1):w.replace(/([oa])s$/i,"$1")).join(" ");
/* Las reglas se guardan con su palabra clave inglesa («Defense(+1)»); al jugador se le muestran en español («Defensa (+1)»). */
const esN=n=>{const r=(typeof TRAD!=="undefined"&&TRAD.reglas&&TRAD.reglas[TRB(n)])||null,v=(String(n).match(/\((.+)\)/)||[])[1];return r&&r.es?r.es+(v?` (${v})`:""):n};
const pct=(a,b)=>b?Math.max(0,Math.min(100,Math.round(a/b*100))):0;
/* ---------- Niveles de los héroes (2026-12-01, petición de Nacho; tabla en docs/niveles-heroes.md) ----------
   Nivel máximo 20 (de la casa). XPT[n] = XP total que hace falta para el nivel n. En cada nivel se elige UNA opción (OPS[n]).
   La XP total del héroe es h.xpx (la misión, los cofres y los eventos la suman directamente). h.nivel solo sube aquí,
   al elegir la mejora; h.lvH guarda lo elegido en cada nivel. Un héroe con nivel mayor que su XP (los de serie) parte de la XP de su nivel. */
const NMAX=20,XPT=[0,0,3,6,12,18,27,36,48,60,75,90,108,126,147,168,192,216,243,270,300];
/* Puntos del héroe (2026-12-01): dato interno, no se enseña en ninguna pantalla. Todos parten de 125 y suben con cada mejora según
   docs/coste-heroes-creador.md. Con ellos se calcula el tamaño de las oleadas. */
const BASEPTS=125;
const costCal=n=>n<=2?20:n===3?10:0,costVida=(n,hp)=>Math.round(n*(hp>22?15:hp>=18?8:5)/5)*5,costAt=h=>5*(21-Math.min(16,(+h.fue)+(+h.des)+(+h.vol)));
const NAT={fue:"Fuerza",des:"Destreza",vol:"Voluntad"};
const oV=n=>({k:"vida",n,t:`Vida +${n}`}),oP=n=>({k:"pod",n,t:`Poder +${n}`}),oC={k:"cal",t:"Calidad +1"},oH=n=>({k:"hab",n,t:n===1?"1 habilidad":"2 habilidades"}),oL={k:"lanz",t:"Lanzador +1"};
const oA=["fue","des","vol"].map(a=>({k:"attr",a,t:`+1 ${NAT[a]}`}));
const OPS=[0,0,[oV(1),oH(1)],oA,[oV(2),oC],[oP(2),oH(2),oL],[oV(1),oP(1)],oA,[oV(2),oP(2)],[oP(2),oH(2),oL],[oV(1),oH(1)],oA,[oV(2),oC],[oP(2),oH(2),oL],[oV(1),oP(1)],oA,[oV(2),oP(2)],oA,[oV(3),oC],[oP(2),oH(2),oL],
 [{k:"multi",parts:[oV(2),oP(1)],t:"Vida +2 y Poder +1"},{k:"attr2",t:"+1 a dos atributos distintos"}]];
const lvl=h=>Math.min(NMAX,Math.max(1,+h.nivel||1));
const lvOf=xp=>{let l=1;for(let i=2;i<=NMAX;i++)if(xp>=XPT[i])l=i;return l};
/* XP del héroe. La primera vez que se mira, un héroe cuyo nivel supera su XP (los de serie) sube a la XP de ese nivel. */
const xpOf=h=>{if(!h.xs){h.xs=1;if((+h.xpx||0)<XPT[lvl(h)])h.xpx=XPT[lvl(h)]}return +h.xpx||0};
const pend=h=>Math.max(0,lvOf(xpOf(h))-lvl(h));
const nrmS=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();
/* Habilidades que puede coger al llegar al nivel L: las de su clase y las comunes de los tiers abiertos (1 desde el nivel 2, 2 desde el 5, 3 desde el 9). */
/* Habilidades en desuso (sin efecto en el tablero hasta que se implementen): no se ofrecen al subir de nivel. */
const DESUSO=["Suprimir","Silencio","Salto"];
function pool(h,L){if(typeof TV==="undefined")return[];const tm=L>=9?3:L>=5?2:1,own=new Set((h.sk||[]).map(s=>nrmS(s.n))),pc=nrmS(h.prof);
 return TV.skills().filter(s=>!DESUSO.includes(s.n)&&s.tier<=tm&&(s.cls==="Comunes"||nrmS(s.cls)===pc)&&!own.has(nrmS(s.n))).sort((a,b)=>a.tier-b.tier||a.n.localeCompare(b.n,"es"))}
const casterIdx=h=>(h.sk||[]).findIndex(s=>s.g==="regla"&&/^(Lanzador|Caster)\(\d+\)/i.test(s.n));
/* Por qué una opción no se puede elegir (cadena vacía si se puede). */
function bad(h,o,L){if(o.k==="cal")return+h.cal<=2?"Ya es 2+":"";if(o.k==="attr")return+h[o.a]<=2?"Ya es 2+":"";
 if(o.k==="attr2")return Object.keys(NAT).filter(a=>+h[a]>2).length<2?"Faltan atributos que mejorar":"";
 if(o.k==="hab")return pool(h,L).length?"":"No quedan habilidades";return""}
const need=(h,o,L)=>o.k==="hab"?Math.min(o.n,pool(h,L).length):o.k==="attr2"?2:0;
/* Antes → después de cada parte de la mejora. */
function eff(h,o){return(o.k==="multi"?o.parts:[o]).map(p=>p.k==="vida"?`Vida ${h.hpMax} → ${h.hpMax+p.n}`:p.k==="pod"?`Poder ${h.pwMax} → ${h.pwMax+p.n}`:p.k==="cal"?`Calidad ${h.cal}+ → ${Math.max(2,h.cal-1)}+`:
 p.k==="attr"?`${NAT[p.a]} ${h[p.a]}+ → ${Math.max(2,h[p.a]-1)}+`:p.k==="lanz"?(()=>{const i=casterIdx(h),v=i>=0?+(h.sk[i].n.match(/\((\d+)\)/)||[0,0])[1]:0;return`Lanzador ${v?"("+v+")":"(ninguno)"} → (${v+1})`})():"").filter(Boolean).join(" · ")}
function applyUp(h,o,sel,L){const out=[];h.pts=+h.pts||BASEPTS;
 (o.k==="multi"?o.parts:[o]).forEach(p=>{
  if(p.k==="vida"){h.pts+=costVida(p.n,+h.hpMax);h.hpMax=(+h.hpMax||1)+p.n;h.hp=(+h.hp||0)+p.n;out.push(`Vida +${p.n}`)}
  else if(p.k==="pod"){h.pts+=15*p.n;h.pwMax=(+h.pwMax||0)+p.n;h.pw=(+h.pw||0)+p.n;out.push(`Poder +${p.n}`)}
  else if(p.k==="cal"){const n=Math.max(2,+h.cal-1);if(n<+h.cal)h.pts+=costCal(n);h.cal=n;out.push("Calidad +1")}
  else if(p.k==="attr"){const c0=costAt(h);h[p.a]=Math.max(2,+h[p.a]-1);h.pts+=costAt(h)-c0;out.push(`+1 ${NAT[p.a]}`)}
  else if(p.k==="attr2"){sel.forEach(a=>{const c0=costAt(h);h[a]=Math.max(2,+h[a]-1);h.pts+=costAt(h)-c0;out.push(`+1 ${NAT[a]}`)})}
  else if(p.k==="lanz"){const i=casterIdx(h);if(i>=0){h.pts+=10;const v=+h.sk[i].n.match(/\((\d+)\)/)[1]+1;h.sk[i].n=h.sk[i].n.replace(/\(\d+\)/,`(${v})`);out.push(`Lanzador(${v})`)}
   else{h.pts+=10;let d="";try{d=HC.rule("Lanzador(1)").t||""}catch(e){}h.sk=(h.sk||[]).concat({g:"regla",n:"Lanzador(1)",k:"",d});out.push("Lanzador(1)")}}
  else if(p.k==="hab"){const P=pool(h,L);sel.forEach(n=>{const s=P.find(x=>x.n===n);if(s){h.pts+=5;h.sk=(h.sk||[]).concat({g:"hab",n:s.n,k:s.a,d:s.e});out.push(s.n)}})}});
 h.nivel=L;h.pts=Math.round(h.pts/5)*5;h.lvH=(h.lvH||[]).concat({n:L,t:out.join(" · ")});hfClamp(h);return out.join(" · ")}

const IC={bag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9.5 12.5h5"/></svg>',
 coin:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="8" rx="7" ry="3"/><path d="M5 8v4c0 1.7 3.1 3 7 3s7-1.3 7-3V8"/><path d="M5 12v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4"/></svg>',
 x:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6"/></svg>',l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',minus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
 del:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>'};
const GH='<svg class="tbGh" viewBox="0 0 100 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M50 8c9 0 15 7 15 16s-5 15-9 17c14 3 24 12 26 28l3 34c1 6-4 9-9 9h-4l-2 40h-8l-3-38H41l-3 38h-8l-2-40h-4c-5 0-10-3-9-9l3-34c2-16 12-25 26-28-4-2-9-8-9-17S41 8 50 8z"/></svg>';
/* La tablilla es solo de lectura (petición de Nacho, 2026-12-01): sin botones para subir o bajar vida, poder, pociones ni oro, ni para marcar estados. */

function html(){return`<div class="tbBg" aria-hidden="true"></div>
<div class="tbStage"><img class="tbImg" src="img/taberna/sala.jpg" width="${W0}" height="${H0}" alt="">
${FIRE.map(([x,y,r])=>`<i class="tbFire" aria-hidden="true" style="left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px"></i>`).join("")}<div class="tbDim" aria-hidden="true"></div><div class="tbSeats"></div></div>
<div class="tbVig" aria-hidden="true"></div>
<header class="tbBrand"><p>Varek’s Hold</p><h1>La Taberna</h1></header>
<button class="tbBack" type="button" data-tb="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="tbParty"><span>La compañía</span><b class="tbPc"></b><div class="tbDots" aria-hidden="true"></div></div>
<div class="tbModal" aria-hidden="true"><div class="tbScr" data-tb="close"></div><div class="tbCard" role="dialog" aria-modal="true" aria-label="Ficha del héroe"></div></div>
<div class="tbLvM" aria-hidden="true"><div class="tbScr"></div><div class="tbLvC" role="dialog" aria-modal="true" aria-label="Subida de nivel"></div></div>
<p class="tbToast" role="status" aria-live="polite"></p>`}

function seats(){const L=heroes(),E=el(),n=L.length;
 const ord=SEATS.map((s,i)=>i).sort((a,b)=>(SEATS[a][2]+SEATS[a][4])-(SEATS[b][2]+SEATS[b][4]));
 E.querySelector(".tbSeats").innerHTML=ord.map(i=>{const[k,lx,ly,w,ht,hh,[px,py]]=SEATS[i],x=lx+w/2,y=ly+ht,h=L[i];
  if(h){const ko=hfKo(h);
   return`<div class="tbSeat${i===cur?" on":""}${ko?" ko":""}" data-i="${i}" style="left:${x}px;top:${y}px;z-index:${Math.round(y)}">
    <button type="button" class="tbFig" data-tb="open" data-i="${i}" style="width:${w}px;height:${ht}px" aria-label="${esc(h.name)}: abrir su ficha"><img src="img/taberna/${k}.png" alt=""></button>
    <i class="tbRim" style="width:${Math.round(ht*.9)}px;height:${Math.round(ht*.9)}px;bottom:${Math.round(ht*.05)}px"></i>
    <span class="tbPlate" style="left:${px-x}px;top:${py-y}px"><b>${esc(h.name)}</b><i>${esc(sing(h.raza))}${h.prof?" · "+esc(h.prof):""}</i>${pend(h)?`<em class="tbUpB">¡Sube de nivel!</em>`:""}<span class="tbHp"><span style="width:${pct(h.hp,h.hpMax)}%"></span></span></span></div>`}
  return`<div class="tbSeat" data-i="${i}" style="left:${x}px;top:${y}px;z-index:${y}">
   <button type="button" class="tbFree" data-tb="new" style="width:${Math.round(hh*.62)}px;height:${hh}px" aria-label="Asiento libre: crear un héroe">${GH}<span class="tbMed">${IC.plus}</span><span class="tbLbl">Asiento libre</span></button></div>`}).join("");
 E.querySelector(".tbPc").textContent=`${n} / ${HF_MAX}`;
 E.querySelector(".tbDots").innerHTML=SEATS.map((s,i)=>`<i class="${L[i]?"on":""}"></i>`).join("")}

/* Bolsa: lo que lleva dentro (armas, objetos y consumibles de la ficha; las pociones de salud aparte, con su contador). */
function bolsa(h){return(h.sk||[]).filter(s=>s.g==="equipo").map(s=>{const m=String(s.n).match(/^(\d+)\s*×\s*(.+)$/);return{n:m?m[2]:s.n,q:m?+m[1]:1,c:s.k==="Consumible"}})}
/* Reglas, habilidades y equipo con su explicación, igual que en la ficha antigua (y el perfil de cada arma). */
function lista(h){const L=(h.sk||[]).filter(s=>s.g===tabK);
 if(!L.length)return`<p class="tbEmpty">Nada anotado todavía.</p>`;
 return L.map(s=>{const w=s.g==="equipo"&&s.k&&s.k!=="Consumible",t=hfExplain(s),nm=s.g==="regla"?esN(s.n):s.n;
  return`<div class="tbIt"><b>${esc(nm)}${s.k&&!w?`<span class="kw">${esc(s.k)}</span>`:""}</b>${w?hfWeapon(s.k):""}${t?`<p>${esc(t)}</p>`:s.g==="equipo"?"":`<p class="nd">Sin explicación todavía.</p>`}</div>`}).join("")}

/* Ficha del héroe (maqueta B, «tablilla central»): todos los datos del héroe. */
function card(i){const h=heroes()[i],D=SEATS[i],idx=heroes().map((x,j)=>j),k=idx.indexOf(i),B=bolsa(h);
 const L=lvl(h),xp=xpOf(h),nx=L<NMAX?XPT[L+1]:0,pd=pend(h);
 return`<div class="tbPor"><span class="tbLv"><small>NIV</small><b>${esc(h.nivel)}</b></span><img src="img/taberna/${D[0]}.png" alt="">${hfKo(h)?`<span class="tbKo">Inconsciente</span>`:""}</div>
 <div class="tbBd"><button class="tbX" type="button" data-tb="close" aria-label="Cerrar la ficha">${IC.x}</button>
 <header class="tbHead"><div class="tbName"><h2>${esc(h.name)}</h2><p class="tbSub">${esc(sing(h.raza))}${h.prof?" · "+esc(h.prof):""}</p></div>
 <div class="tbXp"><span class="tbLab">XP de la campaña</span><b>${xp}${nx?` / ${nx}`:" · nivel máximo"}</b><div class="tbW"><i style="width:${nx?pct(xp-XPT[L],nx-XPT[L]):100}%"></i></div>${pd?`<button class="tbUp" type="button" data-tb="lvl" data-i="${i}">${pd>1?`Puede subir ${pd} niveles`:`¡Sube a nivel ${L+1}!`} Elegir mejora</button>`:""}</div></header>
 <div class="tbColA">
 <div class="tbTrk"><div class="tbTk v"><span class="tbLab">Vida</span><b>${h.hp}<small> / ${h.hpMax}</small></b><div class="tbW"><i style="width:${pct(h.hp,h.hpMax)}%"></i></div></div>
 <div class="tbTk p"><span class="tbLab">Poder</span><b>${h.pw}<small> / ${h.pwMax}</small></b><div class="tbW"><i style="width:${pct(h.pw,h.pwMax)}%"></i></div></div></div>
 <div class="tbAtt">${HF_STAT.map(([c,nm])=>`<div class="${hfDebuff(h,c)?"dn":""}"><b>${esc(h[c])}+</b><span>${nm}</span></div>`).join("")}</div>
 <div class="tbTwo"><div class="tbBox tbBag">${IC.bag}<div class="tbBagIn"><span class="tbLab">Bolsa</span><ul>${B.map(x=>`<li><span>${esc(x.n)}</span>${x.q>1?`<em>×${x.q}</em>`:""}</li>`).join("")}
   <li class="pot"><span>Poción de salud</span><em>×${h.pot}</em></li></ul></div></div>
  <div class="tbBox tbGold">${IC.coin}<div><span class="tbLab">Oro</span><b>${esc(h.gold)}</b></div></div></div>
 <div class="tbStates"><span class="tbLab">Estados</span><div class="tbChips">${HF_ST.map(([c,n])=>`<span class="tbChip${h.st.includes(c)?" on":""}" tabindex="0" aria-describedby="tbst-${c}">${n}<span class="tbTip" role="tooltip" id="tbst-${c}">${HF_STX[c]}</span></span>`).join("")}</div></div>
 </div>
 <div class="tbColB"><div class="tbTabs" role="tablist">${TABS.map(([c,n])=>`<button type="button" role="tab" aria-selected="${tabK===c}" class="${tabK===c?"on":""}" data-tb="tab" data-k="${c}">${n}<small>${(h.sk||[]).filter(s=>s.g===c).length}</small></button>`).join("")}</div>
 <div class="tbList" role="tabpanel">${lista(h)}</div></div>
 <div class="tbFoot"><div class="tbNav"><button type="button" data-tb="go" data-i="${idx[k-1]??""}" ${k<=0?"disabled":""} aria-label="Héroe anterior">${IC.l}</button><button type="button" data-tb="go" data-i="${idx[k+1]??""}" ${k>=idx.length-1?"disabled":""} aria-label="Héroe siguiente">${IC.r}</button></div>
  <button class="tbDel${delArm?" arm":""}" type="button" data-tb="del">${IC.del}${delArm?`Pulsa otra vez para eliminar a ${esc(h.name)}`:"Eliminar héroe"}</button></div></div>`}

/* Repinta la tablilla sin perder el desplazamiento ni el foco del botón pulsado. */
function repaint(){const E=el(),bd=E.querySelector(".tbCard .tbBd"),y=bd?bd.scrollTop:0,a=document.activeElement,key=a&&a.dataset&&a.dataset.tb?`[data-tb="${a.dataset.tb}"]${a.dataset.k?`[data-k="${a.dataset.k}"]`:""}${a.dataset.d?`[data-d="${a.dataset.d}"]`:""}`:"";
 E.querySelector(".tbCard").innerHTML=card(cur);const nb=E.querySelector(".tbCard .tbBd");if(nb)nb.scrollTop=y;
 if(key){const f=E.querySelector(".tbCard "+key);if(f)f.focus({preventScroll:true})}}
/* Tamaño fijo (petición de Nacho, 2026-11-30): todas las tablillas miden lo mismo, la altura de la más larga
   (todos los héroes × las tres pestañas), medida en una copia invisible del mismo ancho. Si no cabe en la pantalla,
   se queda en el alto disponible y el contenido se desplaza dentro. */
function size(){const E=el();if(!E||!heroes().length)return;const C=E.querySelector(".tbCard"),M=E.querySelector(".tbModal");
 const w=C.offsetWidth;if(!w)return;const m=document.createElement("div");m.className="tbCard";m.setAttribute("aria-hidden","true");
 m.style.cssText=`position:absolute;left:-99999px;top:0;visibility:hidden;width:${w}px;height:auto;max-height:none;transform:none;transition:none`;
 M.appendChild(m);const keep=[tabK,delArm];let H=0;
 heroes().forEach((h,i)=>TABS.forEach(([k])=>{tabK=k;delArm=false;m.innerHTML=card(i);const b=m.querySelector(".tbBd");b.style.maxHeight="none";H=Math.max(H,m.offsetHeight)}));
 [tabK,delArm]=keep;m.remove();
 const cs=getComputedStyle(M),avail=M.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
 C.style.height=Math.ceil(Math.min(H,avail))+"px"}
function open(i){if(!heroes()[i])return;if(i!==cur){tabK="regla";delArm=false}cur=i;const E=el(),M=E.querySelector(".tbModal");
 size();E.querySelector(".tbCard").innerHTML=card(i);E.classList.add("sel");E.querySelectorAll(".tbSeat").forEach(s=>s.classList.toggle("on",+s.dataset.i===i));
 M.classList.add("on");M.setAttribute("aria-hidden","false");
 requestAnimationFrame(()=>{const b=E.querySelector(".tbCard .tbX");if(b)b.focus({preventScroll:true})})}
function close(){if(cur<0)return;const E=el(),M=E.querySelector(".tbModal"),was=cur;cur=-1;delArm=false;
 M.classList.remove("on");M.setAttribute("aria-hidden","true");E.classList.remove("sel");E.querySelectorAll(".tbSeat.on").forEach(s=>s.classList.remove("on"));
 const f=E.querySelector(`.tbFig[data-i="${was}"]`)||E.querySelector(".tbBack");if(f)f.focus({preventScroll:true})}
function toast(t){const p=el().querySelector(".tbToast");p.textContent=t;p.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>p.classList.remove("on"),4200)}
function paint(){if(!built)return;seats();if(cur>=0){if(heroes()[cur]){size();repaint()}else close()}}
/* Cambios en el héroe: se guardan y se repintan asiento y tablilla. */
function act(b){const h=heroes()[cur];if(!h)return;const a=b.dataset.tb;
 if(a==="tab"){tabK=b.dataset.k;delArm=false;repaint();return}
 else if(a==="del"){if(!delArm){delArm=true;repaint();return}
  const nm=h.name;HS.splice(cur,1);hfSave();delArm=false;const E=el();cur=-1;E.querySelector(".tbModal").classList.remove("on");E.querySelector(".tbModal").setAttribute("aria-hidden","true");E.classList.remove("sel");seats();toast(`${nm} ha dejado la compañía.`);
  const f=E.querySelector(".tbFig")||E.querySelector(".tbBack");if(f)f.focus({preventScroll:true});return}
 else return;
 delArm=false;hfSave();seats();repaint()}
function leave(){lvClose();close()}
/* ---------- Ventana de subida de nivel ---------- */
let LV=null;
const lvEl=()=>el().querySelector(".tbLvM");
function lvHTML(){const h=heroes()[LV.i];if(!h)return"";const L=lvl(h)+1,ops=OPS[L],o=ops[LV.o],n=o?need(h,o,L):0,P=o&&o.k==="hab"?pool(h,L):[],tier=L>=9?3:L>=5?2:1;
 const ok=o&&!bad(h,o,L)&&LV.sel.length===n;
 let pick="";
 if(o&&o.k==="hab")pick=`<div class="tbLvPk"><p class="tbLab">Elige ${n===1?"una habilidad":n+" habilidades"} · ${LV.sel.length} de ${n}</p><div class="tbLvSk">${P.map(s=>`<button type="button" class="tbLvS${LV.sel.includes(s.n)?" on":""}" data-tb="lvsk" data-n="${esc(s.n)}" aria-pressed="${LV.sel.includes(s.n)}"><b>${esc(s.n)}</b><small>${esc(s.cls==="Comunes"?"Común":s.cls)} · Tier ${s.tier||"inicial"} · ${esc(s.a)}</small><span>${esc(s.e)}</span></button>`).join("")}</div></div>`;
 else if(o&&o.k==="attr2")pick=`<div class="tbLvPk"><p class="tbLab">Elige dos atributos · ${LV.sel.length} de 2</p><div class="tbLvAt">${Object.keys(NAT).map(a=>`<button type="button" class="tbLvS${LV.sel.includes(a)?" on":""}" data-tb="lvat" data-a="${a}" ${+h[a]<=2?"disabled":""} aria-pressed="${LV.sel.includes(a)}"><b>${NAT[a]}</b><small>${h[a]}+ → ${Math.max(2,h[a]-1)}+</small></button>`).join("")}</div></div>`;
 return`<header class="tbLvH"><span class="tbLvN"><small>NIVEL</small><b>${L}</b></span><div><p class="tbLab">${esc(h.name)} · ${esc(h.prof||"Héroe")}</p><h3>Sube de nivel</h3><p class="tbLvP">Elige <strong>una</strong> mejora.${L===2||L===5||L===9?` Se abren las habilidades de Tier ${tier}.`:""}</p></div></header>
 <div class="tbLvO" role="radiogroup" aria-label="Mejoras del nivel ${L}">${ops.map((x,j)=>{const b=bad(h,x,L);return`<button type="button" class="tbLvOp${LV.o===j?" on":""}" role="radio" aria-checked="${LV.o===j}" data-tb="lvopt" data-j="${j}" ${b?"disabled":""}><b>${esc(x.t)}</b><small>${b?esc(b):esc(eff(h,x)||(x.k==="hab"?"Una habilidad de tu clase o común":x.k==="attr2"?"Dos de Fuerza, Destreza y Voluntad":""))}</small></button>`}).join("")}</div>${pick}
 <footer class="tbLvF"><button type="button" class="tbLvLater" data-tb="lvno">Más tarde</button><button type="button" class="tbLvOk" data-tb="lvok" ${ok?"":"disabled"}>Confirmar nivel ${L}</button></footer>`}
function lvPaint(){const C=lvEl().querySelector(".tbLvC"),y=C.scrollTop;C.innerHTML=lvHTML();C.scrollTop=y}
function lvOpen(i){const h=heroes()[i];if(!h||!pend(h))return;LV={i,o:-1,sel:[]};const M=lvEl();lvPaint();M.classList.add("on");M.setAttribute("aria-hidden","false");
 requestAnimationFrame(()=>{const b=M.querySelector(".tbLvOp:not([disabled])");if(b)b.focus({preventScroll:true})})}
function lvClose(){if(!LV)return;const M=lvEl();LV=null;M.classList.remove("on");M.setAttribute("aria-hidden","true")}
function lvAct(b){const a=b.dataset.tb,h=LV&&heroes()[LV.i];if(!h){lvClose();return}const L=lvl(h)+1,o=OPS[L][LV.o];
 if(a==="lvno"){lvClose();return}
 if(a==="lvopt"){const j=+b.dataset.j;if(!bad(h,OPS[L][j],L)){LV.o=j;LV.sel=[]}}
 else if(a==="lvsk"&&o){const n=b.dataset.n,k=LV.sel.indexOf(n),m=need(h,o,L);if(k>=0)LV.sel.splice(k,1);else{LV.sel.push(n);if(LV.sel.length>m)LV.sel.shift()}}
 else if(a==="lvat"&&o){const n=b.dataset.a,k=LV.sel.indexOf(n);if(k>=0)LV.sel.splice(k,1);else{LV.sel.push(n);if(LV.sel.length>2)LV.sel.shift()}}
 else if(a==="lvok"&&o&&!bad(h,o,L)&&LV.sel.length===need(h,o,L)){const txt=applyUp(h,o,LV.sel.slice(),L),i=LV.i;hfSave();seats();if(cur>=0)repaint();
  if(pend(h)){LV={i,o:-1,sel:[]};lvPaint();toast(`${h.name} sube a nivel ${L}: ${txt}. Aún puede subir más.`)}else{lvClose();toast(`${h.name} sube a nivel ${L}: ${txt}.`)}return}
 lvPaint()}
/* Abre la ficha del primer héroe que puede subir y su ventana de mejora (al volver de una misión). */
function levelUps(){const i=heroes().findIndex(h=>pend(h));if(i<0)return false;open(i);lvOpen(i);return true}

function fit(){const E=el();if(!E||E.hidden)return;const W=E.clientWidth||innerWidth,H=E.clientHeight||innerHeight;
 sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));
 ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));oy=(H-H0*sc)/2;
 E.querySelector(".tbStage").style.transform=`translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) scale(${sc.toFixed(4)})`;
 E.style.setProperty("--tbs",Math.max(.62,Math.min(1.15,sc)).toFixed(3));
 if(cur>=0)size()}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();seats();
 E.addEventListener("click",e=>{const b=e.target.closest("[data-tb]");if(!b)return;const a=b.dataset.tb;
  if(a==="open")open(+b.dataset.i);
  else if(a==="go"&&b.dataset.i!=="")open(+b.dataset.i);
  else if(a==="close")close();
  /* Asiento libre → el creador de héroes actual (creador.js, HC). Al crear, HC.create() guarda y llama a TAB.paint(). */
  else if(a==="new"){if(heroes().length>=HF_MAX)toast("La compañía está completa: cinco héroes.");else if(typeof HC!=="undefined")HC.open()}
  else if(a==="back")NAV("hub");
  else if(a==="lvl")lvOpen(+b.dataset.i);
  else if(/^lv(opt|sk|at|ok|no)$/.test(a))lvAct(b);
  else act(b)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&VIEW==="tab"&&LV){e.preventDefault();lvClose();return}if(e.key==="Escape"&&VIEW==="tab"&&cur>=0&&!(typeof HC!=="undefined"&&HC.isOpen())){e.preventDefault();close()}});
 E.querySelector(".tbImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
try{const RET=["Burla","Maldición rencorosa","Reagrupar","Voluntad de acero","Fortaleza"];HS.forEach(h=>{if(h.sk)h.sk=h.sk.filter(x=>!(x.g==="hab"&&RET.includes(x.n)));if(h.raza==="Forasteros")h.raza="Pueblos de Alba";else if(h.raza==="Mercenarios")h.raza="Huestes de acero";xpOf(h);if(!h.pb){h.pb=1;h.pts=BASEPTS}});hfSave()}catch(e){}
return{build,fit,paint,leave,levelUps,pend,xp:xpOf,lvOf:h=>lvOf(xpOf(h)),isOpen:()=>cur>=0||!!LV,show(){build();paint();requestAnimationFrame(fit);setTimeout(()=>{if(VIEW==="tab"&&!LV){const n=heroes().filter(h=>pend(h)).map(h=>h.name);if(n.length)toast(n.length===1?`${n[0]} puede subir de nivel: abre su ficha.`:`${n.join(", ")} pueden subir de nivel: abre sus fichas.`)}},700)},focus(){const b=el().querySelector(".tbFig")||el().querySelector(".tbBack");if(b)b.focus({preventScroll:true})}};
})();
