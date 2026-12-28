/* LA HERRERÍA DE VAREK'S HOLD (2026-12-02). Vista #herreria, desde «La Herrería» del hub.
   Elección de Nacho sobre la maqueta (docs/notas/web-diseno.md §15): lámina II, herrero Grumnir Mediojo, manuscrito B (un solo
   pergamino apaisado), los cuatro servicios, pago con oro y materiales, y trabajo POR ENCARGO (listo tras la próxima misión).
   Imagen NO incrustada: img/herreria/sala.jpg (el herrero va pintado dentro de la lámina) + img/ficha/papel-contrato.png.
   REGLAS DE LA CASA, cifras provisionales. Las piezas mejoradas las fabrica EQ.hecha (equipo.js): son entradas nuevas del catálogo.
   El héroe guarda: h.mat = {ling, ascua, esq} (materiales) y h.yunque = [{n: pieza que saldrá, de: pieza entregada, listo}].
   API: HERR.build/fit/show/leave/focus · HERR.tick() (fin de misión: los encargos quedan listos) · HERR.botin(h,dif,jefe) (materiales). */
const HERR=(()=>{
const W0=1792,H0=768,VIS=[230,1330],ROM=["","I","II","III","IV","V"],NIV=[0,1,5,10,15,17];
const HERRERO="Grumnir Mediojo";
const Z=[{k:"habla",n:HERRERO,t:"Maestro herrero",poly:"440,268 565,262 665,300 735,400 722,560 705,662 425,662 432,520 445,360",lab:[580,150]},
 {k:"horno",n:"La Fragua",t:"Reforjar, templar y grabar el equipo",poly:"715,30 1090,30 1105,570 715,570",lab:[900,36]}];
const FU=[880,440];
const FRASES=["El acero no miente, forastero. Enséñame lo que llevas encima y te diré qué se puede sacar de ello.",
 "¿Ves esta hoja? Aún no tiene nombre. Dos golpes más y se lo habrá ganado.",
 "Lo que buscas está en el horno. Ahí se reforja, se templa y se graba. Yo solo pongo el brazo.",
 "Déjamela y vuelve cuando hayas terminado ahí fuera. El buen acero no se hace en una tarde.",
 "Desde la Ruptura del Muro no doy abasto: todo el mundo quiere un filo mejor que el de ayer.",
 "Sin prisas. Lo que se forja deprisa, se rompe deprisa."];
const LISTO="Ya tienes lo tuyo esperando junto al horno. Míralo bien antes de darme las gracias.";
const SRV={reforja:"Reforjar",temple:"Templar",runas:"Runas",fundir:"Fundir"};
const EXPL={reforja:"El herrero deshace la pieza y la vuelve a forjar un grado por encima: gana ataque, penetración o defensa.",
 temple:"Tres grados de temple dentro del mismo tier. Arma: +1 Ataque, +1 Penetración, +1 Ataque. Armadura y escudo: +1 Vida, +2 Vida, +2 Defensa.",
 runas:"Una runa añade una regla a la pieza. Un hueco por pieza; dos desde la calidad maestra.",
 fundir:"La pieza se pierde y vuelve a ser metal. Solo piezas de la mochila."};
const RUNAS={armas:["Preciso","Estocada","Desgarrador","Pinchar"],iniciales:["Preciso","Estocada","Desgarrador","Pinchar"],
 armaduras:["Velo","Abrigo","Desviar(1)","Escurridizo"],escudos:["Represalia","Reflejar","Afianzado(1)","Atrincherado"]};
const GT={armas:[0,0,25,30,40,140],armaduras:[0,0,50,70,100,150],escudos:[0,0,50,70,100,150],accesorios:[0,0,30,55,70,180]};
const MN={ling:["lingote de hierro","lingotes de hierro"],ascua:["ascua viva","ascuas vivas"],esq:["esquirla del Muro","esquirlas del Muro"]};
const COIN='<svg class="hrCoin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#c9a24c" stroke="#6e4a2c" stroke-width="1.4"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#6e4a2c" stroke-width="1"/></svg>';
const MI={ling:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10l4 9H3z" fill="#9aa3ad" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 8l2 9M17 8l-2 9" stroke="#2b1d12" stroke-width="1" fill="none"/></svg>',
 ascua:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" fill="#e0703a" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 esq:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2l6 8-3 12-7-9z" fill="#7d93c8" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/><path d="M11 2l3 20M7 13l10-3" stroke="#2b1d12" stroke-width="1" fill="none"/></svg>'};
const MART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7l6-3 5 5-3 3zM11 11l8 8"/><path d="M3 21h10M5 21l1-3h4l1 3"/></svg>';
const FLAMA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/><path d="M4 21h16"/></svg>';
const CARA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7l6-3 5 5-3 3zM11 11l8 8"/></svg>';
let built=false,fr=0,typ=0,abierta=false,quien=null;
const S={sel:"",srv:"temple",fil:0,runa:"",res:null,fund:0};
const el=()=>document.getElementById("herreria");
const q=s=>el().querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hs=()=>typeof HS!=="undefined"?HS.slice(0,typeof HF_MAX!=="undefined"?HF_MAX:HS.length):[];
const cl=()=>hs().filter(h=>typeof TRAV==="undefined"||!TRAV.fuera(h));   /* travesías (2026-12-12): quien está en el mar no usa la forja */
const heroe=()=>{const L=cl();if(quien&&L.includes(quien))return quien;const a=typeof CIA!=="undefined"?CIA.activo(L):null;return quien=a&&L.includes(a)?a:L[0]||null};   /* 2026-12-27: por defecto, el héroe activo (compania.js) */
const matOf=h=>{const m=h.mat&&typeof h.mat==="object"?h.mat:(h.mat={});["ling","ascua","esq"].forEach(k=>m[k]=+m[k]||0);return m};
const guarda=()=>{if(typeof hfSave==="function")hfSave()};
const aviso=t=>{const p=q(".hrToast");if(!p)return;p.textContent=t;p.classList.add("on");clearTimeout(aviso.t);aviso.t=setTimeout(()=>p.classList.remove("on"),4200)};
const ico=n=>`img/equipo/${typeof TAB!=="undefined"?TAB.ico(n):"espada"}.svg`;
/* ---------- piezas del héroe: equipadas, en la mochila y en el yunque ---------- */
function piezas(h){const out=[],E=EQ.of(h).eq;
 [E.armadura].concat(E.armas,E.escudo,E.anillos,E.colgante).filter(Boolean).forEach((n,i)=>out.push({id:"eq:"+i,src:"eq",n}));
 (h.bag||[]).forEach((c,i)=>{if(c&&c.n&&EQ.forja(c.n))out.push({id:"bag:"+i,src:"bag",i,n:c.n})});
 (h.yunque||[]).forEach((o,i)=>{if(o&&EQ.forja(o.n))out.push({id:"yq:"+i,src:"yq",i,n:o.n,de:o.de,listo:!!o.listo})});
 return out}
const FC=[null,["armas","iniciales"],["armaduras","escudos"],["accesorios"]],FIL=["Todas","Armas","Armaduras","Accesorios"];
const vis=h=>piezas(h).filter(z=>!S.fil||FC[S.fil].includes(EQ.forja(z.n).cat));
const pieza=h=>{const L=piezas(h);return L.find(z=>z.id===S.sel)||null};
function quitaEq(h,n){const e=EQ.of(h).eq,N={armadura:e.armadura,armas:e.armas.slice(),escudo:e.escudo,anillos:e.anillos.slice(),colgante:e.colgante,atributos:(e.atributos||[]).slice()};
 if(N.armadura===n)N.armadura="";else if(N.armas.includes(n))N.armas.splice(N.armas.indexOf(n),1);else if(N.escudo===n)N.escudo="";
 else if(N.anillos.includes(n))N.anillos.splice(N.anillos.indexOf(n),1);else if(N.colgante===n)N.colgante="";EQ.equip(h,N)}
const huecos=f=>f.cat==="accesorios"?0:f.t>=4?2:1;
const baseR=r=>r.replace(/\(.*$/,"");
/* Las armas iniciales usan los nombres del creador: la misma regla no se graba dos veces con otro nombre. */
const SIN={Preciso:"Certero",Estocada:"Embestida",Desgarrador:"Tajo certero"};
/* Runas que admite la pieza: en armas, el catálogo de runas por tier (EQ.runas); en armaduras y escudos, la lista corta de RUNAS.
   No se ofrece una runa ya grabada ni una que daría una regla que el arma ya tiene. */
function runasDe(f){const tk=EQ.ficha(f.n).efecto.split(/,\s*/).map(baseR),tiene=r=>tk.includes(baseR(r))||tk.includes(SIN[r]);
 if(f.cat==="armas"||f.cat==="iniciales")return EQ.runas(f.n).filter(R=>!f.runas.includes(R.n)&&!R.tk.some(k=>!/^Runa /.test(k)&&tiene(k))).map(R=>R.n);
 return(RUNAS[f.cat]||[]).filter(r=>!tiene(r))}
/* Coste de grabar: según el tier de la runa (las de armadura y escudo, como una de tier I). */
const RCOSTE=[0,40,70,110,160,240];
const tierRuna=r=>{const R=EQ.runa(r);return R?R.t:1};
/* ---------- qué ofrece la forja por una pieza: resultado, coste y por qué no ---------- */
function oferta(h,z,s){const f=EQ.forja(z.n),o={ok:true,por:"",oro:0,m:{ling:0,ascua:0,esq:0}},no=t=>({ok:false,por:t});
 if(z.src==="yq")return no(z.listo?"Ya está lista: recógela.":"Está en el yunque: estará lista al volver de la próxima misión.");
 const acc=f.cat==="accesorios";
 if(s==="reforja"){let t;
  if(f.cat==="iniciales")return no("Las armas de inicio no se reforjan, pero sí se templan y se graban.");
  if(acc){const nx=EQ.sube(z.n);if(!nx)return no("Esta pieza no tiene una forma superior a la que llevarla.");o.res=nx;t=EQ.forja(nx).t}
  else{if(f.t>=5)return no("Ya es de la mejor calidad.");t=f.t+1;o.res=EQ.hecha(f.base,t,f.temple,f.runas)}
  /* COSTES EN MATERIALES (2026-12-09, Nacho: «hacen falta muy pocos»). Reforjar a tier t: 2t lingotes, t ascuas y, desde el IV, t−2 esquirlas
     (tier II: 4 y 2 · III: 6 y 3 · IV: 8, 4 y 2 · V: 10, 5 y 3). Antes: t lingotes, t−1 ascuas y t−3 esquirlas. */
  o.oro=GT[f.cat][t];o.m={ling:2*t,ascua:t,esq:t>=4?t-2:0};const niv=+h.nivel||1;
  if(niv<NIV[t])o.nota=`Para llevar una pieza de calidad ${CAL(t)} hará falta nivel ${NIV[t]} (${h.name} es nivel ${niv}).`}
 else if(s==="temple"){if(acc)return no("Los anillos y colgantes no pasan por el temple.");if(f.temple>=3)return no("Ya tiene los tres grados de temple.");
  const g=f.temple+1;o.res=EQ.hecha(f.base,f.t,g,f.runas);o.oro=Math.max(10,Math.round((f.precio||10)*[0,.3,.5,.8][g]/5)*5);o.m={ling:2*g,ascua:g,esq:g>=3?1:0}}   /* temple g (2026-12-09): 2g lingotes, g ascuas y una esquirla el tercero (antes g lingotes y 1 ascua desde el segundo) */
 else if(s==="runas"){if(acc)return no("Los anillos y colgantes no admiten runas.");
  if(f.runas.length>=huecos(f))return no(f.t&&f.t<4?"No le quedan huecos de runa. Al llegar a calidad maestra gana otro.":"No le quedan huecos de runa.");
  o.runas=runasDe(f);
  if(!o.runas.includes(S.runa)){o.ok=false;o.por=o.runas.length?"Elige la runa que quieres grabar.":"No hay más runas que grabar en esta pieza."}else{const t=tierRuna(S.runa);o.oro=Math.round(RCOSTE[t]*(1-.25*Math.min(1,RTB.oficio(h,"u18")+RTB.oficio(h,"al17"))));   /* + Grabadora del gremio (mago) */   /* árbol · Lectora de runas (enana) */o.m={ling:1,ascua:t+1,esq:Math.max(0,t-1)};   /* runa de tier t (2026-12-09): 1 lingote, t+1 ascuas y t−1 esquirlas (antes t ascuas y t−2 esquirlas) */o.res=EQ.hecha(f.base,f.t,f.temple,f.runas.concat(S.runa))}}
 else{if(z.src!=="bag")return no("Está equipada. Quítasela al héroe en la Posada antes de fundirla.");
  const fu=RTB.oficio(h,"f2");o.fundir=1;o.da={oro:Math.round((f.precio||0)*.25*(1+.25*fu)),ling:Math.ceil(Math.max(1,f.t)/2)+fu+RTB.oficio(h,"fj14"),   /* + Forjado en la forja */ascua:(f.t>=3?1:0)+RTB.oficio(h,"i18")};   /* fundir (2026-12-09): tier/2 lingotes (1, 1, 2, 2, 3) y una ascua desde el III; antes, tantos lingotes como tier: comprar piezas baratas para fundirlas salía a cuenta */return o}   /* árbol · Fundidor · Fuego de forja (demonio) */
 if(o.oro)o.oro=Math.max(0,Math.round(o.oro*(1-.05*RTB.oficio(h,"f1")-.1*RTB.oficio(h,"f12")-((s==="temple"||s==="reforja")?.15*Math.min(1,RTB.oficio(h,"ng17")+RTB.oficio(h,"la17")+RTB.oficio(h,"ep17")):0))));   /* + Manitas del gremio, Afinador, Maestro de armas (mejorar) */   /* árbol · Mano de herrero, Maestro de Varek's Hold */
 if(o.ok){const M=matOf(h);if((+h.gold||0)<o.oro){o.ok=false;o.por=`A la compañía no le llega el oro: tiene ${+h.gold||0}.`}
  else if(M.ling<o.m.ling||M.ascua<o.m.ascua||M.esq<o.m.esq){o.ok=false;o.por="Faltan materiales: se ganan en las misiones o fundiendo piezas."}}
 return o}
/* ---------- bloques del pergamino ---------- */
const mat=(k,n,M)=>`<span class="hrMat${M&&M[k]<n?" no":""}" title="${MN[k][1]}">${MI[k]}${n}${M?`<small>/ ${M[k]}</small>`:""}</span>`;
const bolsa=h=>{const M=matOf(h);return`<span class="hrBolsa"><span class="hrMat" title="Oro">${COIN}${+h.gold||0}</span>${["ling","ascua","esq"].map(k=>mat(k,M[k])).join("")}</span>`};
function marcas(z){if(z.src==="yq")return`<span class="hrBusy">${z.listo?"Lista":"En el yunque"}</span>`;const f=EQ.forja(z.n);if(f.cat==="accesorios")return"";
 return[1,2,3].map(i=>`<span class="hrPip${f.temple>=i?" on":""}"></span>`).join("")+Array.from({length:huecos(f)},(_,i)=>`<span class="hrRn${f.runas[i]?" on":""}" title="${f.runas[i]?"Runa: "+esc(f.runas[i]):"Hueco de runa"}">${f.runas[i]?"ᚱ":""}</span>`).join("")}
/* ===== EL MOSTRADOR DE LA FORJA (2026-12-28, paso 4 del pueblo; estilos en mostrador.css) =====
   La cuarta pestaña del mostrador del Mercado, con el mismo reparto que los puestos (tienda.js): a la izquierda, las piezas del héroe activo
   (en el yunque, equipadas y en la mochila); a la derecha, lo que la forja puede hacerle a la pieza tocada. Lo que Nacho decidió: «la forja hace
   dos cosas, no cuatro: MEJORAR y FUNDIR». Reforjar, templar y grabar runas siguen siendo las mismas reglas (oferta()), pero ya no son tres
   pestañas que hay que entender antes de elegir pieza: se elige la pieza y la forja dice qué mejoras admite, con lo que cuesta cada una.
   Sustituye al pergamino apaisado de cuatro servicios, que en un teléfono se leía a 5 px. Para quién se forja lo dice la barra (el héroe activo). */
const OPS=[["temple","Templar"],["reforja","Reforjar"],["runas","Grabar una runa"]];
const corta=r=>String(r).replace(/^Runa (de la |del |de )?/,"");
const costeM=(h,o)=>{const M=matOf(h);return`<span class="msCoste"><span class="msMat${(+h.gold||0)<o.oro?" no":""}" title="Oro">${COIN}${o.oro}</span>${["ling","ascua","esq"].filter(k=>o.m[k]).map(k=>`<span class="msMat${M[k]<o.m[k]?" no":""}" title="${MN[k][1]}">${MI[k]}${o.m[k]}</span>`).join("")}</span>`};
function listaF(h){const L=piezas(h),G=[["yq","En el yunque"],["eq","Lo que lleva puesto"],["bag","En la mochila"]];
 if(!L.length)return`<div class="msVacio"><b>Nada que forjar</b>${esc(h.name)} no lleva armas, armaduras ni accesorios. Los puestos están en esta misma calle.</div>`;
 return G.map(([g,t])=>{const X=L.filter(z=>z.src===g);if(!X.length)return"";
  return`<div class="msGr" role="presentation">${t}</div>`+X.map(z=>{const f=EQ.forja(z.n),ex=[f.cat==="iniciales"?"de inicio":f.t?CAL(f.t):"",f.temple?"temple "+f.temple:"",f.runas.length?f.runas.map(corta).join(", "):""].filter(Boolean).join(" · ")||EQ.ficha(z.n).tipo;
   return`<button class="msF" type="button" role="option" data-hr="sel" data-id="${z.id}" aria-selected="${z.id===S.sel}"><span class="ico${f.t?" t"+f.t:""}"><img src="${ico(z.n)}" alt=""></span><span class="n"><b>${esc(f.base)}</b><i>${esc(ex)}</i></span>${z.src==="yq"?`<span class="p"><span class="msEst${z.listo?" ya":""}">${z.listo?"Lista":"En obra"}</span></span>`:""}</button>`}).join("")}).join("")}
function fila(k,a,b,tx){const up=String(a)!==String(b);if(!up)return"";   /* 2026-12-28: solo lo que cambia */return`<tr><th scope="row">${k}</th><td class="${tx?"tx":""}">${esc(a)}</td><td class="fl">→</td><td class="${tx?"tx ":""}${up?"up":""}">${esc(b)}</td></tr>`}
function perfil(n){const f=EQ.forja(n),p=EQ.ficha(n).efecto,r={t:f.t?CAL(f.t):"—",cat:f.cat,p:EN_PASOS(p)};
 if(f.cat==="armas"||f.cat==="iniciales"){r.alc="cuerpo a cuerpo";r.atq="—";r.pa="—";const sp=[];
  p.split(/,\s*/).forEach(t=>{let m;if((m=t.match(/^(\d+)\s*["″]$/)))r.alc=m[1]+" pasos";else if((m=t.match(/^A(\d+)$/)))r.atq=m[1];else if((m=t.match(/^PA\((\d+)\)$/)))r.pa=m[1];else sp.push(t)});r.reg=sp.join(", ")||"—"}
 return r}
function compara(a,b){const A=perfil(a),B=perfil(b);let h=fila("Calidad",A.t,B.t);
 if(A.alc)h+=fila("Alcance",A.alc,B.alc)+fila("Ataque",A.atq,B.atq)+fila("Penetración",A.pa,B.pa)+fila("Reglas",A.reg,B.reg,1);
 else h+=(A.cat==="accesorios"?fila("Pieza",a,b,1):"")+fila(A.cat==="accesorios"?"Efecto":"Protección",A.p,B.p,1);
 return`<table class="hrCmp"><thead><tr><th></th><th>Ahora</th><th></th><th>Después</th></tr></thead><tbody>${h}</tbody></table>`}
function detalleF(h,z){
 if(!z)return`<div class="msDc"><p class="hjNone">Toca una pieza para ver qué puede hacerle la forja.</p></div>`;
 const f=EQ.forja(z.n),rs=S.res&&S.res.id===z.id?`<p class="hrNota"><b>${esc(S.res.tx)}.</b></p>`:"";
 /* en el yunque: lo que se entregó, lo que saldrá y, si ya está, recogerla */
 if(z.src==="yq")return`<div class="msDc"><h3>En el yunque</h3><div class="msNom">${esc(f.base)}</div><div class="hjSub">${z.listo?"El trabajo está hecho: recógela y volverá a la mochila":HERRERO+" trabaja en ella"}</div>
  <table class="hrCmp"><thead><tr><th>Se entregó</th><th></th><th>${z.listo?"Lista":"Saldrá"}</th></tr></thead><tbody><tr><td class="tx">${esc(EQ.nombre(z.de))}</td><td class="fl">→</td><td class="tx up">${esc(EQ.nombre(z.n))}</td></tr></tbody></table>
  ${compara(z.de,z.n)}${z.listo?"":`<p class="hrNota">Estará lista al volver de la próxima misión.</p>`}${rs}</div>
  <div class="msPie">${z.listo?`<button type="button" class="hjBtn" data-hr="recoger">Recoger</button>`:""}</div>`;
 const cab=`<h3>Lo que la forja puede hacerle</h3><div class="msNom">${esc(f.base)}</div><div class="hjSub">${esc(EQ.ficha(z.n).tipo)}${f.t?" · calidad "+CAL(f.t):""}${f.temple?" · temple "+f.temple:""}${f.runas.length?" · "+esc(f.runas.map(corta).join(", ")):""} · ${z.src==="eq"?"la lleva "+esc(h.name):"en la mochila"}</div>`;
 /* fundir: se pregunta dos veces, porque la pieza se pierde */
 if(S.fund){const o=oferta(h,z,"fundir");
  return`<div class="msDc">${cab}<table class="hrCmp"><thead><tr><th>Se pierde</th><th></th><th>Se recupera</th></tr></thead><tbody><tr><td class="tx">${esc(EQ.nombre(z.n))}</td><td class="fl">→</td><td>${o.fundir?`<span class="msCoste"><span class="msMat">${MI.ling}${o.da.ling}</span>${o.da.ascua?`<span class="msMat">${MI.ascua}${o.da.ascua}</span>`:""}${o.da.oro?`<span class="msMat">${COIN}${o.da.oro}</span>`:""}</span>`:"—"}</td></tr></tbody></table>
   <p class="hrNota${o.fundir?"":" no"}">${o.fundir?"La pieza vuelve a ser metal y no se recupera.":esc(o.por)}</p></div>
   <div class="msPie"><button type="button" class="hjTin" data-hr="nofundir"><span>No, déjala</span></button><button type="button" class="hjBtn" data-hr="fundir" ${o.fundir?"":"disabled"}>Fundirla</button></div>`}
 /* mejorar: las tres cosas que sabe hacer la forja, cada una con lo que cuesta; la que no se puede dice por qué */
 const O=OPS.map(([k,t])=>({k,t,o:oferta(h,z,k)})),vale=x=>!!(x.o.res||x.o.runas&&x.o.runas.length);
 if(!O.some(x=>x.k===S.srv)||!S.tocada&&!vale(O.find(x=>x.k===S.srv))){const p=O.find(vale);S.srv=p?p.k:"temple";S.runa=""}   /* por defecto, la primera mejora que admite; si el jugador toca otra, se le explica por qué no */
 const X=O.find(x=>x.k===S.srv),o=X.o,hay=O.some(vale);
 const ops=O.map(x=>{const ok=vale(x),sub=!ok?x.o.por:x.k==="temple"?`Grado ${f.temple+1} de 3`:x.k==="reforja"?`A calidad ${CAL(EQ.forja(x.o.res).t)}`:S.runa&&x.k===S.srv?corta(S.runa):x.o.runas.length===1?"Una runa posible":x.o.runas.length+" runas posibles";
  return`<button type="button" class="msOp${ok?"":" no"}" data-hr="srv" data-k="${x.k}" aria-pressed="${x.k===S.srv}"><span><b>${x.k==="runas"?"Runa":x.t}</b><i>${esc(ok?sub:"no admite")}</i></span></button>`}).join("");
 let c="";
 if(S.srv==="runas"&&o.runas&&o.runas.length){c+=`<div class="msRunas" role="group" aria-label="Runas que admite">${o.runas.map(r=>`<button type="button" class="msRuna" data-hr="runa" data-r="${esc(r)}" aria-pressed="${S.runa===r}">${esc(corta(r))}</button>`).join("")}</div>`;
  if(S.runa){const R=EQ.runa(S.runa),G=R||!o.res?null:EQ.reglas(o.res).find(q=>q.regla===S.runa);c+=R?`<p class="hrNota"><b>${esc(R.n)}.</b> ${esc(EN_PASOS(R.d))}${R.exp?" Sin efecto hasta que se abran las Expediciones.":""}</p>`:G?`<p class="hrNota"><b>${esc(G.regla)}.</b> ${esc(EN_PASOS(G.texto))}</p>`:""}}
 if(o.res)c+=compara(z.n,o.res)+`<p class="hrNota">Se queda en el yunque y estará lista al volver de la próxima misión${z.src==="eq"?`. ${esc(h.name)} irá sin ella`:""}.</p>`;
 if(o.nota)c+=`<p class="hrNota">${esc(o.nota)}</p>`;
 if(o.por)c+=`<p class="hrNota no">${esc(o.por)}</p>`;
 return`<div class="msDc">${cab}<div class="msOps" role="group" aria-label="Mejoras">${ops}</div>${c}${rs}</div>
  <div class="msPie">${o.res?costeM(h,o):""}${z.src==="bag"?`<button type="button" class="hjTin" data-hr="fundir"><span>Fundir</span></button>`:""}<button type="button" class="hjBtn" data-hr="forjar" ${o.ok?"":"disabled"}>Mejorar</button></div>`}
/* ---------- escena ---------- */
function html(){const src="img/herreria/sala.jpg";
 return`<div class="hrBg" aria-hidden="true"></div>
<div class="hrStage"><img class="hrImg" src="${src}" width="${W0}" height="${H0}" alt="">
<svg class="hrZ" viewBox="0 0 ${W0} ${H0}"><defs><filter id="hrLit"><feComponentTransfer><feFuncR type="linear" slope="1.22"/><feFuncG type="linear" slope="1.15"/><feFuncB type="linear" slope="1.04"/></feComponentTransfer></filter><filter id="hrSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="26"/></filter>
${Z.map((z,i)=>`<mask id="hrCp${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}"><polygon points="${z.poly}" fill="#fff" filter="url(#hrSoft)"/></mask>`).join("")}</defs>
${[1,0].map(i=>`<g data-z="${i}"><image href="${src}" width="${W0}" height="${H0}" mask="url(#hrCp${i})" filter="url(#hrLit)"/><polygon class="hrHit" points="${Z[i].poly}" data-hr="${Z[i].k}" data-i="${i}" tabindex="0" role="button" aria-label="${i?"Abrir la fragua: mejorar el equipo":"Hablar con "+HERRERO}"/></g>`).join("")}</svg>
<i class="hrFuego" style="left:${FU[0]}px;top:${FU[1]}px"></i>
${Array.from({length:9},(_,i)=>`<i class="hrChispa" style="left:${FU[0]-70+i*17}px;top:${FU[1]-10+(i%3)*14}px;--d:${(3+i%4*.9).toFixed(1)}s;--r:${(-i*.83).toFixed(2)}s;--x:${(i%2?1:-1)*(12+i*5)}px"></i>`).join("")}
${Z.map((z,i)=>i?`<div class="hrLab" data-l="${i}" style="left:${z.lab[0]}px;top:${z.lab[1]}px" aria-hidden="true">${i?FLAMA:CARA}<b>${z.n}</b><i>${z.t}</i></div>`:"").join("")}</div>
<div class="hrVig" aria-hidden="true"></div>
<button class="hrBack" type="button" data-hr="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="hrBoc" aria-live="polite"><span class="hrBocN">${HERRERO}</span><span class="hrBocQ"></span></div>
<p class="hrToast" role="status" aria-live="polite"></p>
<div class="hrCat" role="dialog" aria-modal="true" aria-label="La fragua" hidden></div>`}
function fit(){const E=el();if(!E||E.hidden||!built)return;const M=typeof CAB!=="undefined"?CAB.marco():{top:0,pie:0},W=E.clientWidth||innerWidth,H=(E.clientHeight||innerHeight)-M.top-M.pie;   /* 2026-12-27: la lámina, en el hueco entre la barra y la cinta (cabecera.js) */
 const sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));let ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));
 q(".hrStage").style.transform=`translate(${ox.toFixed(1)}px,${((H-H0*sc)/2+M.top).toFixed(1)}px) scale(${sc.toFixed(4)})`;
 escalaCat()}
function hot(i){const E=el();if(abierta)i=-1;E.classList.toggle("foco",i===1);E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".hrLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i))}
/* Cartela fija (petición de Nacho, 2026-12-03): aparece al entrar y no se va; al pulsar al herrero cambia la frase. */
function di(h){const b=q(".hrBoc"),t=q(".hrBocQ");clearInterval(typ);b.classList.add("on");
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){t.textContent=h;return}let k=0;t.textContent="";
 typ=setInterval(()=>{k+=2;t.textContent=h.slice(0,k);if(k>=h.length)clearInterval(typ)},22)}
const habla=()=>di(FRASES[fr++%FRASES.length]);
let dicho=FRASES[0];
function pinta(){const C=q(".hrCat"),h=heroe(),fl=C.querySelector(".msFilas"),y=fl?fl.scrollTop:0,dc=C.querySelector(".msDc"),y2=dc?dc.scrollTop:0,a=document.activeElement,d=a&&C.contains(a)?a.dataset:null,foco=d&&d.hr?`[data-hr="${d.hr}"]${d.id?`[data-id="${d.id}"]`:""}${d.k?`[data-k="${d.k}"]`:""}`:"";
 let izq,der;
 if(!h){izq=`<div class="msVacio"><b>La forja espera</b>${hs().length?"Toda la compañía está en el mar: espera a que vuelva algún barco del Puerto.":"Primero hay que tener un héroe: se alistan en la Posada."}</div>`;der=`<div class="msDc"></div>`}
 else{const P=piezas(h);if(!P.some(z=>z.id===S.sel)){const l=P.find(z=>z.src==="yq"&&z.listo);S.sel=l?l.id:P.length?P[0].id:"";S.fund=0}izq=listaF(h);der=detalleF(h,pieza(h))}
 C.innerHTML=`<div class="msIn hjU"><div class="msDos">
  <section class="msL" aria-label="Las piezas de ${h?esc(h.name):"la compañía"}"><button class="msTen" type="button" data-hr="habla" aria-label="${HERRERO}, maestro herrero: oír otra frase"><b>${HERRERO}</b><span class="hrQ">${esc(dicho)}</span></button>
   <div class="msFilas" role="listbox" aria-label="Piezas">${izq}</div></section>
  <section class="msD" aria-label="La pieza elegida" aria-live="polite">${der}</section></div></div>`;
 const f2=C.querySelector(".msFilas");if(f2)f2.scrollTop=y;const d2=C.querySelector(".msDc");if(d2)d2.scrollTop=y2;escalaCat();
 if(foco){const f=C.querySelector(foco);if(f&&!f.disabled)f.focus({preventScroll:true})}}
function escalaCat(){const C=q(".hrCat"),I=C&&C.querySelector(".msIn");if(I&&!C.hidden&&typeof TAB!=="undefined")TAB.escala(C,I,296)}
/* la barra de arriba es la del mostrador del Mercado, con «La forja» marcada (cabecera.js) */
function barra(){if(typeof CAB==="undefined"||!CAB.hoja)return;const P=typeof TIENDA!=="undefined"&&TIENDA.PEST?TIENDA.PEST:[["forja","La forja"]];
 CAB.hoja({vista:"herreria",sub:"La calle",nombre:"El Mercado",voz:"Volver a la calle del Mercado",heroe:true,on:"forja",pes:P.map(([k,n])=>({k,n,punto:k==="forja"&&listos()})),
  alVolver:()=>NAV("tienda"),alPes:k=>{if(k==="forja")return;if(typeof TIENDA!=="undefined"&&TIENDA.pide)TIENDA.pide(k);NAV("tienda")}})}
function abrir(){hot(-1);abierta=true;S.res=null;S.fund=0;el().classList.add("cat");const C=q(".hrCat");C.hidden=false;pinta()}
function cerrar(){const C=q(".hrCat");if(C.hidden)return;abierta=false;C.hidden=true;C.innerHTML="";el().classList.remove("cat")}
/* ---------- encargar, fundir y recoger ---------- */
function forjar(){const h=heroe(),z=h&&pieza(h);if(!z)return;const o=oferta(h,z,S.srv);if(!o.ok)return;const M=matOf(h);
 const fin=()=>{
  if(o.fundir){h.bag[z.i]=null;h.gold=(+h.gold||0)+o.da.oro;M.ling+=o.da.ling;M.ascua+=o.da.ascua;guarda();S.sel="";pinta();aviso(`${EQ.nombre(z.n)} vuelve a ser metal.`);return}
  h.gold=(+h.gold||0)-o.oro;M.ling-=o.m.ling;M.ascua-=o.m.ascua;M.esq-=o.m.esq;
  if(z.src==="eq")quitaEq(h,z.n);else h.bag[z.i]=null;
  /* árbol · Oficio: Temple afortunado (un grado más), Runa sin coste (devuelve los materiales) y Encargo urgente (listo al momento) */
  let extra="";const fz=EQ.forja(z.n);
  if(S.srv==="temple"&&fz&&fz.temple+2<=3&&Math.random()<.1*RTB.oficio(h,"f4")){o.res=EQ.hecha(fz.base,fz.t,fz.temple+2,fz.runas);extra=" Le ha salido un grado de temple de más."}
  if(S.srv==="runas"&&Math.random()<.15*RTB.oficio(h,"f7")){M.ling+=o.m.ling;M.ascua+=o.m.ascua;M.esq+=o.m.esq;extra+=" La runa no ha gastado materiales."}
  const urge=RTB.oficio(h,"f5")>0;
  if(!Array.isArray(h.yunque))h.yunque=[];h.yunque.push(urge?{n:o.res,de:z.n,listo:1}:{n:o.res,de:z.n});S.sel="yq:"+(h.yunque.length-1);S.runa="";S.res={id:S.sel,tx:"Encargo aceptado"};
  guarda();pinta();aviso(`${HERRERO} se queda con ${EQ.nombre(z.n)}. ${urge?"Ya está lista: recógela.":"Estará lista al volver de la próxima misión."}${extra}`)};
 const g=q("#hrGran");if(g&&!matchMedia("(prefers-reduced-motion:reduce)").matches){g.classList.add("golpe");setTimeout(fin,900)}else fin()}
function recoger(){const h=heroe(),z=h&&pieza(h);if(!z||z.src!=="yq"||!z.listo)return;
 if(typeof TAB==="undefined"||!TAB.cabe(h,z.n)){aviso("La mochila de la compañía está llena.");return}
 TAB.putBag(h,z.n);h.yunque.splice(z.i,1);guarda();const b=piezas(h).filter(x=>x.src==="bag"&&x.n===z.n).pop();S.sel=b?b.id:"";S.res=b?{id:b.id,tx:"Recogida: está en la mochila"}:null;pinta()}
/* Fin de misión: todos los encargos quedan listos. */
function tick(){let n=0;hs().forEach(h=>(h.yunque||[]).forEach(o=>{if(o&&!o.listo){o.listo=1;n++}}));if(n)guarda();return n}
/* Materiales que se lleva un héroe al escapar de una misión (dif = dificultad 1-5). Devuelve el texto para el resumen. */
/* MATERIALES MÁS ESCASOS (2026-12-09, Nacho: «conseguimos demasiado»; la mayoría vendrá de las misiones principales y las expediciones del Puerto).
   Por zona ganada: lingotes = D/2 redondeado arriba (1, 1, 2, 2, 3), una ascua desde D 4 y la esquirla solo con el jefe.
   Antes: D+1 lingotes, D/2 ascuas y una esquirla desde D 3 (una expedición sacaba unos 13 lingotes y 5 ascuas). */
function botin(h,dif,jefe){const M=matOf(h),d=Math.max(1,+dif||1),g={ling:Math.ceil(d/2),ascua:d>=4?1:0,esq:jefe?1:0};
 return["ling","ascua","esq"].filter(k=>g[k]).map(k=>{M[k]+=g[k];return`+${g[k]} ${MN[k][g[k]===1?0:1]}`}).join(" · ")}
const listos=()=>hs().some(h=>(h.yunque||[]).some(o=>o&&o.listo));
/* para «Hoy en Varek's Hold» (2026-12-28): cuántas piezas esperan y el nombre de la primera */
const esperan=()=>{const L=[];hs().forEach(h=>(h.yunque||[]).forEach(o=>{if(o&&o.listo)L.push(o.n)}));return{n:L.length,nombre:L.length?EQ.nombre(L[0]):""}};
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 E.addEventListener("click",e=>{const b=e.target.closest("[data-hr]");if(!b)return;const a=b.dataset.hr;
  if(a==="habla"){dicho=FRASES[++fr%FRASES.length];const t=q(".hrQ");if(t)t.textContent=dicho;else habla()}else if(a==="horno")abrir();else if(a==="back")NAV("hub");else if(a==="cerrar")cerrar();
  else if(a==="sel"){S.sel=b.dataset.id;S.runa="";S.res=null;S.fund=0;S.tocada=0;pinta()}
  else if(a==="srv"){S.srv=b.dataset.k;S.runa="";S.res=null;S.tocada=1;pinta()}else if(a==="runa"){S.runa=S.runa===b.dataset.r?"":b.dataset.r;pinta()}
  else if(a==="fundir"){if(!S.fund){S.fund=1;S.res=null;pinta()}else{const ant=S.srv;S.srv="fundir";S.fund=0;forjar();S.srv=ant}}else if(a==="nofundir"){S.fund=0;pinta()}
  else if(a==="forjar")forjar();else if(a==="recoger")recoger()});
 /* cambia el héroe activo en la barra: las piezas son las suyas */
 addEventListener("psn-activo",()=>{quien=null;S.sel="";S.runa="";S.res=null;S.fund=0;if(built&&abierta)pinta()});
 E.addEventListener("change",e=>{const s=e.target.closest('[data-hr="para"]');if(!s)return;quien=cl()[+s.value]||null;if(quien&&typeof CIA!=="undefined")CIA.activa(quien);S.sel="";S.runa="";S.res=null;pinta()});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".hrHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".hrHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".hrHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();if(+h.dataset.i)abrir();else habla()}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&typeof VIEW!=="undefined"&&VIEW==="herreria"&&abierta&&!(typeof CAB!=="undefined"&&CAB.abierto())){e.preventDefault();NAV("tienda")}});
 q(".hrImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{fit();escalaCat()},120)});
 fit()}
return{build,fit,tick,botin,listos,esperan,leave(){if(built){cerrar();hot(-1);clearInterval(typ)}try{if(typeof CAB!=="undefined"&&CAB.hoja)CAB.hoja(null)}catch(e){}},
 /* 2026-12-28: la Herrería es la cuarta pestaña del mostrador del Mercado: al entrar, el mostrador ya está abierto */
 show(){build();dicho=listos()?LISTO:FRASES[fr++%FRASES.length];barra();abrir();requestAnimationFrame(()=>{fit();escalaCat()})},
 focus(){const b=q(".hrBack");if(b)b.focus({preventScroll:true})}};
})();
