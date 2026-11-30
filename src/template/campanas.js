/* ---------- selector de campañas (baraja del Umbral y Panorama del Muro) ---------- */
(function(){
const {f,rng,LOCK,MIS,won,mst,loreOpen}=CSH;
const ARROW='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CAMPS=[{n:"I",t:"El Pueblo Sin Nombre",h:"Un contrato del Filo os lleva a un pueblo al pie del Muro del que nadie recuerda el nombre. <em>Lo que allí se borra no vuelve.</em>",ac:"#5f86d6",on:true},{n:"II",t:"La Ruptura de Sael",h:"El agua olvidó la luna y la gravedad. Las mareas llegan a deshora, la lluvia sube hacia el cielo y, en una isla lejana, una fortaleza guarda lo que el mar no quiere devolver. <em>Allí empezó la Ruptura de Sael.</em>",ac:"#6f9ab6"}];

/* Reversos de las campañas selladas: colección «Neth, el borrado» (elegida 2026-11-17, maqueta docs/maquetas/reversos-cartas.html).
   Eclipse con corona del color de la campaña, marco con tramos que faltan y el motivo (provisional) medio borrado. */
const NBX={II:{acl:"#a9d38f",m:"Raíces",g:"root"},III:{acl:"#f19a7f",m:"Llama",g:"flame"},IV:{acl:"#a9c4e6",m:"Marea",g:"tide"},V:{acl:"#f1d58a",m:"Corona",g:"crown"}};
const NBG={
 root:"M0 20V-4M0 -4L-11 -15M0 -4L11 -15M0 4L-8 -3M0 4L8 -3M-6 -11L-10 -20M6 -11L10 -20M0 20L-11 26M0 20L11 26M0 20V28M-6 23L-15 22M6 23L15 22",
 flame:"M0 24C-13 20 -15 6 -9 -5C-7 2 -4 4 -2 1C-5 -9 1 -17 6 -24C6 -13 15 -7 13 6C11 17 6 22 0 24ZM0 18C-5 16 -6 10 -3 5C-2 8 0 9 1 7C1 3 3 0 5 -2C6 4 8 8 6 13C5 16 3 17 0 18Z",
 tide:"M7 -24A15 15 0 1 0 7 4A11 11 0 1 1 7 -24ZM-20 14Q-15 9 -10 14T0 14T10 14T20 14M-15 22Q-10 17 -5 22T5 22T15 22",
 crown:"M-17 10L-19 -12L-8 -1L0 -18L8 -1L19 -12L17 10ZM-17 17H17M-11 4H11"};
let NBU=0;
function nbStar(x,y,r,fill){return `<path d="M${x} ${y-r}L${f(x+r*.22)} ${f(y-r*.22)}L${x+r} ${y}L${f(x+r*.22)} ${f(y+r*.22)}L${x} ${y+r}L${f(x-r*.22)} ${f(y+r*.22)}L${x-r} ${y}L${f(x-r*.22)} ${f(y-r*.22)}Z" fill="${fill}"/>`}
function nethBack(c,k){const x=NBX[c.n],id="nb"+(NBU++)+"_",R=rng(90+k),cx=100,cy=140;
 let rays="";for(let i=0;i<64;i++){const a=i/64*Math.PI*2+R()*.04,r0=58,r1=r0+6+R()*(i%4?14:30);rays+=`<path d="M${f(cx+r0*Math.sin(a))} ${f(cy-r0*Math.cos(a))}L${f(cx+r1*Math.sin(a))} ${f(cy-r1*Math.cos(a))}" stroke-opacity="${f(.15+R()*.45)}"/>`}
 let arcs="";[[70,.2,1.3],[78,2.4,1.1],[86,4.1,.8],[94,1.2,.6]].forEach(([r,a0,len])=>{const a1=a0+len;arcs+=`<path d="M${f(cx+r*Math.sin(a0))} ${f(cy-r*Math.cos(a0))}A${r} ${r} 0 0 1 ${f(cx+r*Math.sin(a1))} ${f(cy-r*Math.cos(a1))}"/>`});
 let parts="";for(let i=0;i<22;i++){const px=cx-46+R()*92,py=cy-20+R()*60,s=.8+R()*1.6;parts+=`<rect class="nb-drift" x="${f(px)}" y="${f(py)}" width="${f(s)}" height="${f(s)}" fill="${R()<.3?x.acl:"#d9b86c"}" style="animation-delay:-${f(R()*7)}s;animation-duration:${f(5+R()*5)}s"/>`}
 let frag="";for(let i=0;i<10;i++){frag+=`<rect x="${f(150+R()*30)}" y="${f(40+R()*40)}" width="${f(1+R()*3)}" height="${f(1+R()*3)}" fill="#d9b86c" opacity="${f(.2+R()*.5)}"/>`}
 const y=262,G=`url(#${id}g)`;
 const num=`<path d="M66 ${y}H86M114 ${y}H134" stroke="#d9b86c" stroke-opacity=".55" stroke-width=".8"/>${nbStar(62,y,2.4,"#d9b86c")}${nbStar(138,y,2.4,"#d9b86c")}<text x="100" y="${y+4.5}" text-anchor="middle" fill="${G}" style="font:700 13px var(--disp);letter-spacing:.12em">${c.n}</text>`;
 return `<svg class="nbk" viewBox="0 0 200 310" aria-hidden="true"><defs>
 <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a4"/><stop offset=".35" stop-color="#c99a48"/><stop offset=".55" stop-color="#f1d48c"/><stop offset=".8" stop-color="#a87d34"/><stop offset="1" stop-color="#e8c97e"/></linearGradient>
 <radialGradient id="${id}bg" cx=".5" cy=".46" r=".75"><stop offset="0" stop-color="#141b2f"/><stop offset=".55" stop-color="#0c1120"/><stop offset="1" stop-color="#080b15"/></radialGradient>
 <radialGradient id="${id}ac" cx=".5" cy=".46" r=".5"><stop offset="0" stop-color="${c.ac}" stop-opacity=".34"/><stop offset="1" stop-color="${c.ac}" stop-opacity="0"/></radialGradient>
 <filter id="${id}gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .8 0 0 0 0 .75 0 0 0 0 .6 0 0 0 .07 0"/></filter>
 <radialGradient id="${id}ec" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#03050b"/><stop offset=".93" stop-color="#05070f"/><stop offset="1" stop-color="${c.ac}" stop-opacity=".6"/></radialGradient>
 <radialGradient id="${id}co" cx=".5" cy=".5" r=".5"><stop offset=".45" stop-color="${c.ac}" stop-opacity=".55"/><stop offset=".7" stop-color="${c.ac}" stop-opacity=".12"/><stop offset="1" stop-color="${c.ac}" stop-opacity="0"/></radialGradient>
 <filter id="${id}er" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="${7+k}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -2.4 1.55" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
 <filter id="${id}bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs>
 <rect width="200" height="310" rx="12" fill="url(#${id}bg)"/><rect width="200" height="310" rx="12" fill="url(#${id}ac)"/><rect width="200" height="310" rx="12" filter="url(#${id}gr)"/>
 <rect x="7" y="7" width="186" height="296" rx="9" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="120 7 30 4 60 11 200 5 90 14 70 6 300" stroke-dashoffset="${k*83}"/>
 <rect x="13" y="13" width="174" height="284" rx="6" fill="none" stroke="#d9b86c" stroke-opacity=".35" stroke-width=".7" stroke-dasharray="40 6 3 6 90 9 140 22 60" stroke-dashoffset="${k*61}"/>
 <g>${frag}</g>
 <circle class="nb-pulse" cx="${cx}" cy="${cy}" r="92" fill="url(#${id}co)"/>
 <g stroke="#d9b86c" stroke-width=".6">${rays}</g>
 <g fill="none" stroke="${G}" stroke-width=".9" stroke-linecap="round" filter="url(#${id}er)">${arcs}</g>
 <circle cx="${cx}" cy="${cy}" r="58" fill="url(#${id}ec)"/>
 <circle class="nb-pulse" cx="${cx}" cy="${cy}" r="58" fill="none" stroke="${x.acl}" stroke-width="2.4" filter="url(#${id}bl)"/>
 <circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="70 6 30 3 110 9 60 4"/>
 <g filter="url(#${id}er)"><g transform="translate(${cx} ${cy}) scale(1.25)" fill="none" stroke="${G}" stroke-width="1.36" stroke-linecap="round" stroke-linejoin="round"><path d="${NBG[x.g]}"/>${x.g==="crown"?[[-19,-12],[0,-18],[19,-12]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="${G}"/>`).join(""):""}</g></g>
 <g>${parts}</g>
 <g filter="url(#${id}er)"><text x="100" y="236" text-anchor="middle" fill="#d9b86c" fill-opacity=".85" style="font:600 7px var(--ui);letter-spacing:.42em">${x.m.toUpperCase()}</text></g>
 <g filter="url(#${id}er)">${num}</g></svg>`}

/* ===== Panorama del Muro: selector de campañas (elegido 2026-11-26; maqueta docs/maquetas/selector-campanas-v2.html, estructura A).
   Paisaje nocturno: el Muro en perspectiva con tramos borrados, Varek's Hold a su pie y una almenara por campaña en la cresta.
   La cámara (capas .cpL, cada una con su parallax data-p) viaja hasta la almenara elegida. Solo se entra con el botón (decisión de Nacho, 2026-11-18). ===== */
const K={sel:0,px:0,py:0,pt:0};
/* Lámina pintada (decisión de Nacho, 2026-11-26): la M3 de la tanda 7, en tinta y acuarela, 1792×768 (assets/web/panorama.jpg → IMG_PANORAMA).
   Cada campaña es un fuego en un lugar del paisaje (PFX, en píxeles de la lámina). Los efectos hablan el mismo idioma que la lámina:
   fuegos a tinta con «línea temblorosa» (turbulencia que cambia de semilla a saltos, como la animación hecha a mano), mancha de acuarela
   que se extiende al elegir, aguadas de niebla, destellos de la luna en el agua y motas de pigmento que suben a saltos.
   Si se cambia la lámina, hay que volver a colocar PFX. */
const PW=1792,PH=768;
const PFX=[[1062,500],[700,512],[438,408],[872,560],[1296,262]];/* agrupados hacia el centro (Nacho, 2026-11-26): I pueblo junto al Muro, II pueblo de la orilla izquierda, III ladera, IV desembocadura, V esquina alta del Muro */
const PFIRE=`<path d="M-17 4L15 -2M-13 -2L18 4" stroke="#17151d" stroke-width="2.6" stroke-linecap="round"/>
 <path class="cpWet" d="M-14 0C-20 -12 -14 -26 -6 -34C-6 -24 0 -22 2 -30C6 -38 4 -46 8 -52C14 -40 20 -26 16 -10C15 -4 12 0 10 0Z" fill="#e9a04a" opacity=".85"/>
 <path d="M-8 0C-11 -9 -7 -18 -2 -23C0 -16 3 -15 5 -20C9 -12 10 -5 7 0Z" fill="#d9622b" opacity=".85"/>
 <path d="M-4 0C-5 -6 -2 -11 1 -13C3 -8 5 -4 3 0Z" fill="#f8e2a8"/>
 <path d="M-14 0C-20 -12 -14 -26 -6 -34C-6 -24 0 -22 2 -30C6 -38 4 -46 8 -52C14 -40 20 -26 16 -10C15 -4 12 0 10 0" fill="none" stroke="#17151d" stroke-width="1.3" stroke-linejoin="round"/>`;
const PCAIRN=`<path d="M-16 4Q-17 -3 -9 -4Q-2 -5 -1 2Q0 5 -8 5Z M0 5Q-1 -2 6 -3Q14 -3 15 3Q15 6 7 6Z M-8 -4Q-8 -11 -1 -12Q6 -12 6 -5Q5 -2 -1 -3Z M-3 -12Q-3 -17 1 -18Q5 -17 4 -12Z" fill="#30364a" stroke="#14131a" stroke-width="1.2" stroke-linejoin="round"/>`;
function pFire(c,i){const [x,y]=PFX[i],lk=!c.on;
 const lab=`<text class="num" y="${c.on?30:38}">${c.n}</text>`,hit=`<rect x="-60" y="-90" width="120" height="140" fill="transparent"/>`;
 if(lk)return `<g class="cpB lk" data-kc="${i}" tabindex="0" role="button" aria-label="Campaña ${c.n}: todavía sin escribir" transform="translate(${x} ${y})"><ellipse class="cpFog" cy="-18" rx="80" ry="54"/><g filter="url(#cpBoil)" transform="scale(1.7)">${PCAIRN}</g><g class="cpSmk" transform="translate(0 -30)"><path d="M0 0C-8 -18 8 -34 -2 -58"/><path d="M5 -2C-1 -24 13 -38 5 -66"/></g>${lab}${hit}</g>`;
 return `<g class="cpB" data-kc="${i}" tabindex="0" role="button" aria-label="Campaña ${c.n}: ${c.t}" transform="translate(${x} ${y})"><g class="cpBloom"><ellipse cy="-22" rx="100" ry="74" fill="url(#cpWashG)" filter="url(#cpBleed)"/></g><g class="cpFire" filter="url(#cpBoil)">${PFIRE}</g>${lab}${hit}</g>`}
let PSC="";
function pScene(){if(PSC)return PSC;const R=rng(1211);
 const glint=(R,x0,w,y0,h)=>{let o="";for(let i=0;i<16;i++){const x=x0+R()*w+(R()-.5)*40,y=y0+R()*h,l=6+R()*16;o+=`<path class="cpGlint" d="M${f(x)} ${f(y)}h${f(l)}" style="animation-delay:-${f(R()*3)}s;animation-duration:${f(2.2+R()*2)}s"/>`}return o};
 const mistG=a=>a.map(([x,y,rx,ry],k)=>`<ellipse class="cpMist" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="animation-delay:-${k*13}s"/>`).join("");
 const lam=(k,img,gl,mi)=>`<g class="cpLam${k===0?" on":""}" data-k="${k}"><image href="${img}" width="${PW}" height="${PH}" preserveAspectRatio="none"/><g filter="url(#cpMistF)">${mi}</g><g>${gl}</g></g>`;
 PSC=`<svg class="cpSc" viewBox="0 0 ${PW} ${PH}" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Paisaje de la campaña elegida"><defs>
 <filter id="cpMistF" x="-20%" y="-50%" width="140%" height="200%"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="46"/><feGaussianBlur stdDeviation="5"/></filter></defs>
 <g class="cpCam">${lam(0,IMG_PANORAMA,glint(R,868,76,350,200),mistG([[560,612,330,40],[1010,650,380,44],[300,540,250,34]]))}${lam(1,IMG_SAEL,glint(rng(1313),880,110,340,110),mistG([[420,500,360,30],[1250,470,320,28],[900,560,420,36]]))}</g></svg>`;
 return PSC}
function pInfo(i){const c=CAMPS[i];
 if(!c.on)return `<p class="cpK">Campaña ${c.n}</p><h2 class="cpT">${c.t}</h2><span class="cpFlo" aria-hidden="true"></span><p class="cpH">${c.h}</p><p class="cpF">Seis misiones · todavía por escribir</p><div class="cpP"><ol aria-label="Progreso de la campaña">${MIS.map(()=>`<li class="lock" title="Sellada"></li>`).join("")}</ol><span>Seis misiones selladas</span></div><p class="cpS"><i></i>En preparación · aún no se puede jugar</p><p class="cpLk">${LOCK}Todavía sellada</p>`;
 const live=mst(0)==="live",nx=S.fin?1:0;
 const st=live?`Misión I en curso · Ronda ${S.round}`:won()?(S.fin?"Misión I cumplida · la II ya está abierta":"Misión I cumplida"):"1 de 6 misiones desbloqueadas";
 return `<p class="cpK">Campaña ${c.n}</p><h2 class="cpT">${c.t}</h2><span class="cpFlo" aria-hidden="true"></span><p class="cpH">${c.h}</p><p class="cpF">Seis misiones · desde Varek's Hold</p><div class="cpP"><ol aria-label="Progreso de la campaña">${MIS.map((m,k)=>`<li class="${mst(k)}" title="${mst(k)==="lock"?"Sellada":m.t}"></li>`).join("")}</ol><span>${live?"En curso":"Siguiente"}: ${MIS[nx].t}</span></div><p class="cpS${live?" live":""}"><i></i>${st}</p>${live?`<button class="cpGo cpGo2" type="button" data-nav="m1"><span>Continuar misión<small>Misión ${MIS[0].n} · ${MIS[0].t} · Ronda ${S.round}</small></span>${ARROW}</button>`:""}<button class="cpGo" type="button" data-nav="home"><span>${live?"Continuar la campaña":"Entrar en la campaña"}</span>${ARROW}</button>`}
function pNav(){const live=mst(0)==="live";
 return `<nav class="cpNav" aria-label="Menú principal"><button type="button" data-nav="hub"><span>Varek’s Hold</span></button><button type="button" class="on" aria-current="page"><span>Campañas</span></button><button type="button" data-lore><span>Lo que aún se recuerda</span></button></nav>`}
/* Cámara: un leve acercamiento que lleva el fuego elegido a 2/3 de la pantalla (al centro en móvil) sin enseñar el borde del papel; el ratón añade un poco de movimiento. */
function pPlace(now){const sc=$("#camp .cpSc"),cam=sc&&sc.querySelector(".cpCam");if(!cam)return;
 const W=sc.clientWidth||1,H=sc.clientHeight||1,asp=W/H,mb=STACK();let vw,vh,x0,y0;
 if(asp>=PW/PH){vw=PW;vh=PW/asp;x0=0;y0=(PH-vh)/2}else{vh=PH;vw=PH*asp;y0=0;x0=(PW-vw)/2}
 const z=1.05,M=24;
 let tx=x0+vw/2-PW/2*z-K.px*16,ty=y0+vh/2-PH/2*z-K.py*8;
 tx=Math.min(x0-M*z,Math.max(x0+vw-(PW-M)*z,tx));ty=Math.min(y0-M*.6*z,Math.max(y0+vh-(PH-10)*z,ty));
 const t=`translate(${f(tx)}px,${f(ty)}px) scale(${z})`;
 if(now){cam.style.transition="none";cam.style.transform=t;void cam.getBoundingClientRect();cam.style.transition=""}else cam.style.transform=t;
 sc.querySelectorAll(".cpLam").forEach(g=>g.classList.toggle("on",+g.dataset.k===K.sel));document.querySelectorAll("#camp .cpAg").forEach(g=>g.classList.toggle("on",+g.dataset.k===K.sel))}
/* Motas de pigmento que suben del fuego elegido, a saltos (unas 11 veces por segundo), como dibujadas cuadro a cuadro. */
const PE={cv:null,cx:null,p:[],raf:0,last:0,acc:0,step:0,W:0,H:0};
function pEmbSize(){const cv=PE.cv;if(!cv)return;const d=Math.min(2,devicePixelRatio||1),r=cv.getBoundingClientRect();PE.W=r.width;PE.H=r.height;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);PE.cx.setTransform(d,0,0,d,0,0)}
function pEmbInit(){const cv=$("#camp .cpEmb");if(!cv)return;PE.cv=cv;PE.cx=cv.getContext("2d");PE.p=[];pEmbSize();if(!PE.raf&&!REDUCE)PE.raf=requestAnimationFrame(pEmbTick)}
function pEmbTick(t){const dt=Math.min(50,t-(PE.last||t));PE.last=t;
 if(VIEW!=="camp"||document.hidden||!PE.cv||!PE.cv.isConnected){PE.raf=0;return}
 PE.step+=dt;if(PE.step<90){PE.raf=requestAnimationFrame(pEmbTick);return}
 const st=PE.step;PE.step=0;
 const cx=PE.cx;cx.clearRect(0,0,PE.W,PE.H);
 const fi=$("#camp .cpB.sel:not(.lk) .cpFire");
 if(fi&&PE.p.length<60){const r=fi.getBoundingClientRect(),cr=PE.cv.getBoundingClientRect(),ex=r.left+r.width/2-cr.left,ey=r.top+r.height*.25-cr.top;PE.acc+=st*.006;
  while(PE.acc>1){PE.acc--;PE.p.push({x:ex+(Math.random()-.5)*r.width*.5,y:ey,vx:(Math.random()-.5)*.4,vy:-(.5+Math.random()*.9),l:0,L:1600+Math.random()*1800,s:1+Math.random()*1.6,w:Math.random()*6})}}
 PE.p=PE.p.filter(p=>{p.l+=st;if(p.l>p.L)return false;const k=p.l/p.L,a=(1-k)*.75;p.x+=p.vx*st/16+Math.sin(p.l/380+p.w)*1.2;p.y+=p.vy*st/16;
  cx.fillStyle=`rgba(238,${(168-50*k)|0},${(88-40*k)|0},${(a*.55).toFixed(2)})`;cx.beginPath();cx.arc(p.x,p.y,p.s*1.5,0,7);cx.fill();
  cx.fillStyle=`rgba(250,${(200-60*k)|0},120,${a.toFixed(2)})`;cx.beginPath();cx.arc(p.x+.6,p.y-.4,p.s*.8,0,7);cx.fill();return true});
 PE.raf=requestAnimationFrame(pEmbTick)}
function camp(){const el=$("#camp");el.style.setProperty("--ac",CAMPS[K.sel].ac);
 el.innerHTML=`<div class="cpStage">${pScene()}<canvas class="cpEmb" aria-hidden="true"></canvas><div class="cpShade"></div></div>${CAMPS.map((c,k)=>`<div class="cpAg${k===K.sel?" on":""}" data-k="${k}" aria-hidden="true"></div>`).join("")}<div class="cpPg" aria-hidden="true"></div><header class="kbrand">${SIG}<div><b>Érebo</b><span>Campañas de Érebo</span></div></header>${pNav()}<div class="cpInfo" id="cpInfo">${pInfo(K.sel)}</div><p class="cpHint"><kbd>←</kbd><kbd>→</kbd> cambiar de campaña</p><button type="button" class="cpArr l" data-ad="-1" aria-label="Campaña anterior"><canvas width="384" height="384"></canvas></button><button type="button" class="cpArr r" data-ad="1" aria-label="Campaña siguiente"><canvas width="384" height="384"></canvas></button>`;
 pPlace(true);pEmbInit();pArrInit()}
/* Botones laterales: medallón a tinta y acuarela; al pasar el ratón se enciende en 7 fotogramas (y se apaga al revés). Fotogramas en img/boton/ (hay que subirlos junto a la página). */
const ARRF=[...Array(7)].map((_,i)=>{const im=new Image();im.src=`img/boton/flecha-${i}.png`;return im});
function pArrInit(){document.querySelectorAll("#camp .cpArr").forEach(el=>{const cv=el.querySelector("canvas"),x=cv.getContext("2d"),N=ARRF.length;let f=0,dir=0,t=0;
 const draw=()=>{x.clearRect(0,0,384,384);if(ARRF[f].complete&&ARRF[f].naturalWidth)x.drawImage(ARRF[f],0,0)};
 const tick=n=>{if(!dir||!el.isConnected)return;if(n-t>=72){t=n;f+=dir;if(f>=N-1){f=N-1;dir=0}else if(f<=0){f=0;dir=0}draw()}requestAnimationFrame(tick)};
 const go=d=>{if(REDUCE){f=d>0?N-1:0;draw();return}const run=!dir;dir=d;if(run)requestAnimationFrame(tick)};
 el.addEventListener("pointerenter",()=>go(1));el.addEventListener("pointerleave",()=>go(-1));el.addEventListener("focus",()=>go(1));el.addEventListener("blur",()=>go(-1));
 el.addEventListener("pointerup",e=>{if(e.pointerType==="touch")setTimeout(()=>go(-1),500)});
 ARRF[0].addEventListener("load",draw);draw()});pArrSync()}
function pArrSync(){const l=$("#camp .cpArr.l"),r=$("#camp .cpArr.r");if(l)l.disabled=K.sel<=0;if(r)r.disabled=K.sel>=CAMPS.length-1}
function kselect(i){if(i===K.sel)return;K.sel=i;$("#camp").style.setProperty("--ac",CAMPS[i].ac);pPlace();
 const inf=$("#cpInfo");inf.innerHTML=pInfo(i);inf.classList.remove("sw");void inf.offsetWidth;inf.classList.add("sw");inf.addEventListener("animationend",()=>inf.classList.remove("sw"),{once:true});pArrSync()}
/* Los fuegos solo eligen campaña; se entra con el botón. Si se vuelve a tocar el elegido, el botón late (o el fuego apagado tiembla). */
$("#camp").addEventListener("click",e=>{const lb=e.target.closest("[data-lore]");if(lb){loreOpen(lb);return}
 const ab=e.target.closest(".cpArr");if(ab){kselect(Math.max(0,Math.min(CAMPS.length-1,K.sel+ +ab.dataset.ad)));return}
 const b=e.target.closest(".cpB");if(!b)return;const i=+b.dataset.kc;
 if(K.sel===i){if(b.classList.contains("lk")){b.classList.remove("shake");void b.getBoundingClientRect();b.classList.add("shake")}
  else{const g=$('#camp .cpGo[data-nav="home"]');if(g&&g.animate&&!REDUCE)g.animate([{filter:"none"},{filter:"brightness(1.45)"},{filter:"none"}],{duration:520,iterations:2})}}
 kselect(i)});
$("#camp").addEventListener("keydown",e=>{const b=e.target.closest(".cpB");if(b&&(e.key==="Enter"||e.key===" ")){e.preventDefault();b.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
$("#camp").addEventListener("pointermove",e=>{if(e.pointerType==="touch"||STACK()||REDUCE)return;const n=performance.now();if(n-K.pt<80)return;K.pt=n;K.px=e.clientX/innerWidth-.5;K.py=e.clientY/innerHeight-.5;pPlace()});
let pRz=0;addEventListener("resize",()=>{clearTimeout(pRz);pRz=setTimeout(()=>{if(VIEW==="camp"){pEmbSize();pPlace(true)}},150)});
document.addEventListener("keydown",e=>{if(VIEW!=="camp"||(e.key!=="ArrowRight"&&e.key!=="ArrowLeft"))return;
 if((typeof TAB!=="undefined"&&TAB.isOpen())||document.getElementById("lorOv")||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
 e.preventDefault();const i=Math.max(0,Math.min(CAMPS.length-1,K.sel+(e.key==="ArrowRight"?1:-1)));kselect(i);
 const a=document.activeElement;if(a&&a.classList&&a.classList.contains("cpB")){const c=$(`#camp .cpB[data-kc="${i}"]`);if(c)c.focus({preventScroll:true})}});

Object.assign(HOME,{
 camp,
 focusCamp(){const c=$(`#camp .cpB[data-kc="${K.sel}"]`);if(c)c.focus({preventScroll:true})}
});
})();
