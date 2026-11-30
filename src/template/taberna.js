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
const sing=s=>String(s||"").split(" ").map(w=>/^(los|las)$/i.test(w)?w:w.replace(/([oa])s$/i,"$1")).join(" ");
/* Las reglas se guardan con su palabra clave inglesa («Defense(+1)»); al jugador se le muestran en español («Defensa (+1)»). */
const esN=n=>{const r=(typeof TRAD!=="undefined"&&TRAD.reglas&&TRAD.reglas[TRB(n)])||null,v=(String(n).match(/\((.+)\)/)||[])[1];return r&&r.es?r.es+(v?` (${v})`:""):n};
const pct=(a,b)=>b?Math.max(0,Math.min(100,Math.round(a/b*100))):0;
const IC={bag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9.5 12.5h5"/></svg>',
 coin:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="8" rx="7" ry="3"/><path d="M5 8v4c0 1.7 3.1 3 7 3s7-1.3 7-3V8"/><path d="M5 12v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4"/></svg>',
 x:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6"/></svg>',l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',minus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
 del:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>'};
const GH='<svg class="tbGh" viewBox="0 0 100 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M50 8c9 0 15 7 15 16s-5 15-9 17c14 3 24 12 26 28l3 34c1 6-4 9-9 9h-4l-2 40h-8l-3-38H41l-3 38h-8l-2-40h-4c-5 0-10-3-9-9l3-34c2-16 12-25 26-28-4-2-9-8-9-17S41 8 50 8z"/></svg>';
const stp=(k,lbl)=>`<span class="tbStp"><button type="button" data-tb="inc" data-k="${k}" data-d="-1" aria-label="Restar ${lbl}">${IC.minus}</button><button type="button" data-tb="inc" data-k="${k}" data-d="1" aria-label="Sumar ${lbl}">${IC.plus}</button></span>`;

function html(){return`<div class="tbBg" aria-hidden="true"></div>
<div class="tbStage"><img class="tbImg" src="img/taberna/sala.jpg" width="${W0}" height="${H0}" alt="">
${FIRE.map(([x,y,r])=>`<i class="tbFire" aria-hidden="true" style="left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px"></i>`).join("")}<div class="tbDim" aria-hidden="true"></div><div class="tbSeats"></div></div>
<div class="tbVig" aria-hidden="true"></div>
<header class="tbBrand"><p>Varek’s Hold</p><h1>La Taberna</h1></header>
<button class="tbBack" type="button" data-tb="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="tbParty"><span>La compañía</span><b class="tbPc"></b><div class="tbDots" aria-hidden="true"></div></div>
<div class="tbModal" aria-hidden="true"><div class="tbScr" data-tb="close"></div><div class="tbCard" role="dialog" aria-modal="true" aria-label="Ficha del héroe"></div></div>
<p class="tbToast" role="status" aria-live="polite"></p>`}

function seats(){const L=heroes(),E=el(),n=L.length;
 const ord=SEATS.map((s,i)=>i).sort((a,b)=>(SEATS[a][2]+SEATS[a][4])-(SEATS[b][2]+SEATS[b][4]));
 E.querySelector(".tbSeats").innerHTML=ord.map(i=>{const[k,lx,ly,w,ht,hh,[px,py]]=SEATS[i],x=lx+w/2,y=ly+ht,h=L[i];
  if(h){const ko=hfKo(h);
   return`<div class="tbSeat${i===cur?" on":""}${ko?" ko":""}" data-i="${i}" style="left:${x}px;top:${y}px;z-index:${Math.round(y)}">
    <button type="button" class="tbFig" data-tb="open" data-i="${i}" style="width:${w}px;height:${ht}px" aria-label="${esc(h.name)}: abrir su ficha"><img src="img/taberna/${k}.png" alt=""></button>
    <i class="tbRim" style="width:${Math.round(ht*.9)}px;height:${Math.round(ht*.9)}px;bottom:${Math.round(ht*.05)}px"></i>
    <span class="tbPlate" style="left:${px-x}px;top:${py-y}px"><b>${esc(h.name)}</b><i>${esc(sing(h.raza))}${h.prof?" · "+esc(h.prof):""}</i><span class="tbHp"><span style="width:${pct(h.hp,h.hpMax)}%"></span></span></span></div>`}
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
 const xm=5*S.d,xp=hfX()+(h.xpx||0);
 return`<div class="tbPor"><span class="tbLv"><small>NIV</small><b>${esc(h.nivel)}</b></span><img src="img/taberna/${D[0]}.png" alt="">${hfKo(h)?`<span class="tbKo">Inconsciente</span>`:""}</div>
 <div class="tbBd"><button class="tbX" type="button" data-tb="close" aria-label="Cerrar la ficha">${IC.x}</button>
 <header class="tbHead"><div class="tbName"><h2>${esc(h.name)}</h2><p class="tbSub">${esc(sing(h.raza))}${h.prof?" · "+esc(h.prof):""}${h.pts?` · ${esc(h.pts)} pts`:""}</p></div>
 <div class="tbXp"><span class="tbLab">XP de la campaña</span><b>${xp} / ${xm}</b><div class="tbW"><i style="width:${pct(xp,xm)}%"></i></div></div></header>
 <div class="tbColA">
 <div class="tbTrk"><div class="tbTk v"><span class="tbLab">Vida</span><b>${h.hp}<small> / ${h.hpMax}</small></b>${stp("hp","vida")}<div class="tbW"><i style="width:${pct(h.hp,h.hpMax)}%"></i></div></div>
 <div class="tbTk p"><span class="tbLab">Poder</span><b>${h.pw}<small> / ${h.pwMax}</small></b>${stp("pw","poder")}<div class="tbW"><i style="width:${pct(h.pw,h.pwMax)}%"></i></div></div></div>
 <div class="tbAtt">${HF_STAT.map(([c,nm])=>`<div class="${hfDebuff(h,c)?"dn":""}"><b>${esc(h[c])}+</b><span>${nm}</span></div>`).join("")}</div>
 <div class="tbTwo"><div class="tbBox tbBag">${IC.bag}<div class="tbBagIn"><span class="tbLab">Bolsa</span><ul>${B.map(x=>`<li><span>${esc(x.n)}</span>${x.q>1?`<em>×${x.q}</em>`:""}</li>`).join("")}
   <li class="pot"><span>Poción de salud</span><em>×${h.pot}</em>${stp("pot","poción de salud")}</li></ul></div></div>
  <div class="tbBox tbGold">${IC.coin}<div><span class="tbLab">Oro</span><b>${esc(h.gold)}</b></div>${stp("gold","oro")}</div></div>
 <div class="tbStates"><span class="tbLab">Estados</span><div class="tbChips">${HF_ST.map(([c,n])=>`<button type="button" class="tbChip${h.st.includes(c)?" on":""}" data-tb="st" data-k="${c}" aria-pressed="${h.st.includes(c)}" aria-describedby="tbst-${c}">${n}<span class="tbTip" role="tooltip" id="tbst-${c}">${HF_STX[c]}</span></button>`).join("")}</div></div>
 <details class="tbMan"><summary>Añadir XP y oro de una misión jugada fuera de la web</summary><p>Apunta lo que ha ganado el héroe en una partida en casa.</p><div class="tbManR"><label><span>XP</span><input id="tbmXp" type="number" min="0" value="0"></label><label><span>Oro</span><input id="tbmGold" type="number" min="0" value="0"></label><button type="button" data-tb="addman">Añadir</button></div></details>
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
 if(a==="inc"){const k=b.dataset.k;h[k]=(+h[k]||0)+(+b.dataset.d);hfClamp(h)}
 else if(a==="st"){const k=b.dataset.k;h.st=h.st.includes(k)?h.st.filter(x=>x!==k):[...h.st,k]}
 else if(a==="tab"){tabK=b.dataset.k;delArm=false;repaint();return}
 else if(a==="addman"){const E=el(),xp=Math.max(0,parseInt((E.querySelector("#tbmXp")||{}).value,10)||0),g=Math.max(0,parseInt((E.querySelector("#tbmGold")||{}).value,10)||0);
  if(!xp&&!g)return;h.xpx=(h.xpx||0)+xp;h.gold=(+h.gold||0)+g;toast(`${h.name}: +${xp} XP y +${g} de oro.`)}
 else if(a==="del"){if(!delArm){delArm=true;repaint();return}
  const nm=h.name;HS.splice(cur,1);hfSave();delArm=false;const E=el();cur=-1;E.querySelector(".tbModal").classList.remove("on");E.querySelector(".tbModal").setAttribute("aria-hidden","true");E.classList.remove("sel");seats();toast(`${nm} ha dejado la compañía.`);
  const f=E.querySelector(".tbFig")||E.querySelector(".tbBack");if(f)f.focus({preventScroll:true});return}
 else return;
 delArm=false;hfSave();seats();repaint()}
function leave(){close()}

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
  else act(b)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&VIEW==="tab"&&cur>=0&&!(typeof HC!=="undefined"&&HC.isOpen())){e.preventDefault();close()}});
 E.querySelector(".tbImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
return{build,fit,paint,leave,isOpen:()=>cur>=0,show(){build();paint();requestAnimationFrame(fit)},focus(){const b=el().querySelector(".tbFig")||el().querySelector(".tbBack");if(b)b.focus({preventScroll:true})}};
})();
