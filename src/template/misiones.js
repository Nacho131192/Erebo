/* ---------- selector de misiones (mapa del norte) y datos compartidos de la campaña ---------- */
const HOME={},CSH={};
(function(){
const f=n=>+n.toFixed(1);
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>';
const BACKI='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const KORN='<div class="korn" aria-hidden="true"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l2.2 7L8 15 5.8 8z"/></svg></div>';
/* Textos de las misiones II-VI: provisionales. */
const MIS=[
 {n:"I",t:"El pueblo vacío",z:"Ruptura del Muro",h:"Un pueblo entero que nadie recuerda. Entrad, buscad lo que quede y salid antes de que el pueblo os olvide también a vosotros."},
 {n:"II",t:"El camino de las raíces",z:"Bosque de Eryn",h:"El diario os lleva al bosque, donde una guía os espera en el límite. Detrás de vosotros avanza el olvido, y lo que dejó la expedición de los cartógrafos no durará mucho."},
 {n:"III",t:"La aldea de los callados",z:"Ceniza Mansa",h:"Los cultistas del Umbral tomaron Ceniza Mansa sin quemar una casa. Sus vecinos siguen dentro, y ninguno se atreve a hablar."},
 {n:"IV",t:"La emboscada",z:"Culto del Umbral",h:"Un camino que parece seguro y un guía que parece sincero. Antes de que acabe la jornada, alguien os habrá mentido."},
 {n:"V",t:"La cripta primordial",z:"Deudores de Vael",h:"Bajo la piedra duerme la ruina de un Primordial, y alguien ha venido a cobrar lo que se le debe."},
 {n:"VI",t:"El corazón del borrado",z:"Culto del Umbral",h:"Todos los rastros llevan al mismo sitio. Allí donde la Ruptura empezó a borrar, os espera el final del camino."}];
/* Campañas de Érebo: de momento solo una; el resto, cartas boca abajo. */
const won=()=>S.prim&&S.end&&!S.defeat;
try{localStorage.removeItem("psn-all-open")}catch(e){}
const mst=i=>i===1?(S.fin?"open":"lock"):i?"lock":won()?"done":S.round?"live":"open";
const SHORT={open:"Disponible",live:"En curso",done:"Cumplida",lock:"Sellada"};
const stl=i=>{const s=mst(i);return s==="live"?`Partida en curso · Ronda ${S.round}`:s==="done"?"Cumplida":s==="open"?"Lista para jugar":"Sellada"};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ===== mapa ===== */
/* P, WP, terrain… son el mapa vectorial antiguo: la página ya no lo dibuja, pero tools/mapa-misiones-guia.py los copia para la guía de composición. */
/* La ficha de la misión empieza cerrada: al entrar se ve el mapa (decisión de Nacho, 2026-11-18). */
const M={sel:0,open:false,pg:0,pg0:""};
const P=[[395,598],[652,498],[316,408],[614,312],[360,212],[590,106]],VK=[500,742];
const WP=[VK,[452,676],P[0],[528,566],P[1],[486,462],P[2],[468,352],P[3],[488,256],P[4],[470,150],P[5]];
const SEG=(()=>{const o=[];for(let i=0;i<WP.length-1;i++){const p0=WP[i-1]||WP[i],p1=WP[i],p2=WP[i+1],p3=WP[i+2]||p2;o.push([p1,[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6],p2])}return o})();
const cpart=s=>`C${f(s[1][0])} ${f(s[1][1])} ${f(s[2][0])} ${f(s[2][1])} ${s[3][0]} ${s[3][1]}`;
const legD=k=>`M${SEG[2*k][0][0]} ${SEG[2*k][0][1]}${cpart(SEG[2*k])}${cpart(SEG[2*k+1])}`;
const RP=(()=>{const o=[];for(const s of SEG)for(let t=0;t<=1;t+=.05){const u=1-t;o.push([u*u*u*s[0][0]+3*u*u*t*s[1][0]+3*u*t*t*s[2][0]+t*t*t*s[3][0],u*u*u*s[0][1]+3*u*u*t*s[1][1]+3*u*t*t*s[2][1]+t*t*t*s[3][1]])}return o})();
const FOR=[[720,505,205,92],[172,612,96,52],[842,392,92,58]],LAKE=[165,318,72,38];
const inE=(x,y,e,m=1)=>((x-e[0])/(e[2]*m))**2+((y-e[1])/(e[3]*m))**2<1;
function clear(x,y,pr=26){
 if(P.some(p=>Math.hypot(p[0]-x,p[1]-y)<64))return false;
 if(Math.hypot(VK[0]-x,VK[1]-y)<80)return false;
 if(RP.some(p=>Math.hypot(p[0]-x,p[1]-y)<pr))return false;
 if(inE(x,y,LAKE,1.5))return false;
 if(x<360&&y<150)return false;if(x>820&&y<200)return false;if(x<210&&y>690)return false;
 return true}
function blob(r,n,R,j){const pts=[];for(let k=0;k<n;k++){const a=k/n*Math.PI*2,rr=r+(R()*2-1)*j;pts.push([rr*Math.cos(a),rr*Math.sin(a)])}
 let d="";for(let k=0;k<n;k++){const a=pts[k],b=pts[(k+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];d+=(k?"":`M${f((pts[n-1][0]+a[0])/2)} ${f((pts[n-1][1]+a[1])/2)}`)+`Q${f(a[0])} ${f(a[1])} ${f(m[0])} ${f(m[1])}`}return d+"Z"}
let TERR=null;
function terrain(){if(TERR)return TERR;const R=rng(11);let s="";
 s+=`<path class="wt" d="M196 346C238 392 252 432 224 482S190 562 232 612S264 692 238 744S252 792 262 812"/>`;
 s+=`<ellipse class="lk" cx="${LAKE[0]}" cy="${LAKE[1]}" rx="${LAKE[2]}" ry="${LAKE[3]}"/><ellipse class="rp" cx="${LAKE[0]}" cy="${LAKE[1]}" rx="${LAKE[2]+10}" ry="${LAKE[3]+8}" stroke-dasharray="3 6"/><path class="rp" d="M128 312h22M168 326h26M142 336h14M176 300h18"/>`;
 for(let k=0,c=0;k<400&&c<34;k++){const x=60+R()*880,y=470+R()*215;if(!clear(x,y)||FOR.some(e=>inE(x,y,e,1.1)))continue;c++;s+=`<path class="mhl" d="M${f(x-13)} ${f(y)}Q${f(x)} ${f(y-11)} ${f(x+13)} ${f(y)}M${f(x+3)} ${f(y-5)}l4 4"/>`}
 const mts=[];for(let k=0;k<1600&&mts.length<84;k++){const x=70+R()*860,y=150+R()*235;if(!clear(x,y,30)||FOR.some(e=>inE(x,y,e,1.15)))continue;if(mts.some(m=>Math.hypot(m.x-x,(m.y-y)*1.5)<36))continue;mts.push({x,y,s:.75+R()*.5+(390-y)/420})}
 mts.sort((a,b)=>a.y-b.y).forEach(({x,y,s:k})=>{const w=20*k,h=25*k,px=x-w*.1,py=y-h;s+=`<path class="mt" d="M${f(x-w)} ${f(y)}L${f(px)} ${f(py)}L${f(x+w)} ${f(y)}"/><path class="mts" d="M${f(px)} ${f(py)}L${f(x+w)} ${f(y)}L${f(x+w*.2)} ${f(y)}Q${f(x+w*.05)} ${f(y-h*.45)} ${f(px)} ${f(py)}Z"/>`});
 const trs=[];for(const e of FOR){const want=Math.round(e[2]*e[3]/140);for(let k=0,c=0;k<want*12&&c<want;k++){const x=e[0]+(R()*2-1)*e[2],y=e[1]+(R()*2-1)*e[3];if(!inE(x,y,e)||!clear(x,y,20))continue;if(trs.some(t=>Math.hypot(t.x-x,(t.y-y)*1.3)<15))continue;c++;trs.push({x,y,s:.8+R()*.45})}}
 trs.sort((a,b)=>a.y-b.y).forEach(({x,y,s:k})=>{const r=6.5*k,cy=y-6*k;s+=`<path class="tk" d="M${f(x)} ${f(cy+r-1)}V${f(y+2)}"/><circle class="tr" cx="${f(x)}" cy="${f(cy)}" r="${f(r)}"/><path class="trs" d="M${f(x+r*.35)} ${f(cy-r*.7)}A${f(r)} ${f(r)} 0 0 1 ${f(x+r*.35)} ${f(cy+r*.7)}"/>`});
 s+=`<path class="fr" d="M24 660C200 648 300 672 450 658S700 646 820 662S940 654 996 660"/>`;
 [-2.5,-1.95,-.55,.25,2.35,2.95].forEach((a,k)=>{const r=44+(k%2)*9,x=P[0][0]+r*Math.cos(a),y=P[0][1]+r*Math.sin(a)+6;s+=`<path class="gl" d="M${f(x-6)} ${f(y)}v-7l6-6 6 6v7z"/>`});
 for(let k=0;k<26;k++){if(k%9===4)continue;const a=k/26*Math.PI*2,x=P[2][0]+38*Math.cos(a),y=P[2][1]+38*Math.sin(a);s+=`<path class="tk" stroke-width="1.6" d="M${f(x)} ${f(y)}l${f(Math.cos(a)*6)} ${f(Math.sin(a)*6-3)}"/>`}
 {const x=P[3][0]-52,y=P[3][1]+22;s+=`<path class="tk" stroke-width="1.8" d="M${x-9} ${y-9}l18 18M${x+9} ${y-9}l-18 18M${x-11} ${y+5}l5 5M${x+11} ${y+5}l-5 5"/>`}
 {const x=P[4][0]+52,y=P[4][1]+30;s+=`<path class="gl" d="M${x-11} ${y}v-11a11 11 0 0 1 22 0v11z"/><path class="tk" d="M${x-15} ${y+3}h30M${x-4} ${y}v-6a4 4 0 0 1 8 0v6"/>`}
 return TERR=s}
/* Terreno de las franjas laterales del mapa antiguo. Sin uso en la página: lo lee tools/mapa-misiones-guia.py (guía de composición de la lámina). */
const SIDEC={};
function sideTerr(ext){if(!ext)return"";if(SIDEC[ext])return SIDEC[ext];const R=rng(31);let s="";
 for(const[a,b]of[[-ext,0],[1000,1000+ext]]){const w=b-a;if(w<40)continue;
  const mts=[];for(let k=0;k<900&&mts.length<Math.round(w/14);k++){const x=a+20+R()*(w-40),y=170+R()*220;if(mts.some(m=>Math.hypot(m.x-x,(m.y-y)*1.5)<36))continue;mts.push({x,y,s:.75+R()*.5+(390-y)/420})}
  mts.sort((p,q)=>p.y-q.y).forEach(({x,y,s:k})=>{const W=20*k,h=25*k,px=x-W*.1,py=y-h;s+=`<path class="mt" d="M${f(x-W)} ${f(y)}L${f(px)} ${f(py)}L${f(x+W)} ${f(y)}"/><path class="mts" d="M${f(px)} ${f(py)}L${f(x+W)} ${f(y)}L${f(x+W*.2)} ${f(y)}Q${f(x+W*.05)} ${f(y-h*.45)} ${f(px)} ${f(py)}Z"/>`});
  const cx=a+w/2,trs=[];for(let k=0;k<700&&trs.length<Math.round(w/9);k++){const x=cx+(R()*2-1)*w*.42,y=520+R()*125;if(trs.some(t=>Math.hypot(t.x-x,(t.y-y)*1.3)<15))continue;trs.push({x,y,s:.8+R()*.45})}
  trs.sort((p,q)=>p.y-q.y).forEach(({x,y,s:k})=>{const r=6.5*k,cy=y-6*k;s+=`<path class="tk" d="M${f(x)} ${f(cy+r-1)}V${f(y+2)}"/><circle class="tr" cx="${f(x)}" cy="${f(cy)}" r="${f(r)}"/><path class="trs" d="M${f(x+r*.35)} ${f(cy-r*.7)}A${f(r)} ${f(r)} 0 0 1 ${f(x+r*.35)} ${f(cy+r*.7)}"/>`});
  for(let k=0;k<Math.round(w/22);k++){const x=a+15+R()*(w-30),y=440+R()*70;s+=`<path class="mhl" d="M${f(x-13)} ${f(y)}Q${f(x)} ${f(y-11)} ${f(x+13)} ${f(y)}"/>`}}
 return SIDEC[ext]=s}
/* ===== Mapa a tinta y acuarela (2026-11-26; maqueta docs/maquetas/selector-misiones-v4, decisiones de Nacho) =====
   La lámina img/mapa/mapa.jpg (2752×1536, Nano Banana Pro) se escala para cubrir la pantalla. Todo lo de encima va en px de la lámina:
   MWG.m = estandarte de cada misión, MWG.w = puntos de paso de cada tramo del camino (desde Varek's Hold). Si cambia la lámina, hay que volver a medirlos.
   Lo no descubierto queda bajo un velo de aguada y nubes; la niebla se retira hasta la misión más lejana desbloqueada (se recuerda lo visto para animar solo lo nuevo). */
const MWG={town:[1530,1300],tl:[1530,1500],
 m:[[1270,1120],[1830,950],[1206,775],[1692,680],[540,470],[1350,330]],
 w:[[[1400,1210]],[[1520,1060]],[[1600,920],[1400,840]],[[1400,770],[1560,720]],[[1450,600],[1150,500],[850,420]],[[700,400],[1040,340]]],
 focus:[1400,850]};
const MWS={open:["estandarte",8,1.1],live:["estandarte",8,1.1],done:["estandarte",8,1.4],lock:["estandarte-roto",4,1.6,1]};
const FKEY="psn-map-seen2";
let seen=null;try{seen=JSON.parse(localStorage.getItem(FKEY))}catch(e){}
const mwFar=sts=>sts.reduce((a,s,i)=>s!=="lock"?i:a,0);
const mwFog=far=>far>=5?-400:MWG.m[far][1]-70;
/* camino: curva suave por los puntos de paso; las pisadas se muestrean sobre ella */
const mwLeg=k=>[k?MWG.m[k-1]:MWG.town,...MWG.w[k],MWG.m[k]];
function mwSegs(p){const o=[];for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;o.push([p1,[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6],p2])}return o}
const mwD=p=>`M${p[0][0]} ${p[0][1]}`+mwSegs(p).map(s=>`C${f(s[1][0])} ${f(s[1][1])} ${f(s[2][0])} ${f(s[2][1])} ${s[3][0]} ${s[3][1]}`).join("");
function mwSample(p){const o=[];let L=0,pv=null;for(const s of mwSegs(p))for(let i=0;i<=40;i++){const t=i/40,u=1-t,q=[u*u*u*s[0][0]+3*u*u*t*s[1][0]+3*u*t*t*s[2][0]+t*t*t*s[3][0],u*u*u*s[0][1]+3*u*u*t*s[1][1]+3*u*t*t*s[2][1]+t*t*t*s[3][1]];if(pv)L+=Math.hypot(q[0]-pv[0],q[1]-pv[1]);o.push([q[0],q[1],L]);pv=q}return o}
const MWFOOT="M0 -11c4.2 0 5.7 3.7 5.2 8.2l-1 5.7c-.5 3-7.5 3-8 0l-1-5.7c-.5-4.5 1-8.2 4.8-8.2zM-2.5 7.5h5l-.2 4c-.3 2.2-4.3 2.2-4.6 0z";
function mwSteps(k,fresh){const sp=mwSample(mwLeg(k)),L=sp[sp.length-1][2],a=k?80:40,stp=30,n=Math.max(0,Math.floor((L-a-80)/stp));let g="";
 for(let i=0;i<n;i++){const d=a+i*stp;let j=1;while(j<sp.length-1&&sp[j][2]<d)j++;const A=sp[j-1],B=sp[j],t=(d-A[2])/((B[2]-A[2])||1),x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t,an=Math.atan2(B[1]-A[1],B[0]-A[0]),s=i%2?1:-1;
  g+=`<path class="fp${fresh?" nw":""}" d="${MWFOOT}" transform="translate(${f(x-Math.sin(an)*9*s)} ${f(y+Math.cos(an)*9*s)}) rotate(${f(an*180/Math.PI+90)})"${fresh?` style="animation-delay:${(1.2+i*2.6/n).toFixed(2)}s"`:""}/>`}
 return g}
/* Nubes de acuarela (posiciones fijas) y velo: tapan casi del todo lo que aún no se ha descubierto. */
const TOUCH=matchMedia("(pointer:coarse)").matches;
const MWCLOUDS=(()=>{const R=rng(7),N=TOUCH?60:150;let c="";for(let k=0;k<N;k++){const x=-500+R()*3500,y=-300+R()*1750,w=780+R()*720,fr=Math.floor(R()*4);
 c+=`<svg class="cloud" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(w*.62)}" viewBox="${fr*400} 0 400 400" preserveAspectRatio="none" opacity="${f(.92+R()*.08)}"><image href="img/mapa/nubes.png" width="1600" height="400"/></svg>`}return c})();
function mwSVG(sts){const far=mwFar(sts),un=sts.map((s,i)=>s!=="lock"),known=seen?seen.u:[],from=seen?mwFog(seen.far):1600;
 const circ=(r,col)=>MWG.m.map((p,i)=>un[i]?`<circle class="rv" data-k="${i}" cx="${p[0]}" cy="${p[1]-40}" r="${r}" fill="${col}" style="transform:scale(${known.includes(i)?1:0})"/>`:"").join("")+`<circle cx="${MWG.town[0]}" cy="${MWG.town[1]}" r="${r+50}" fill="${col}"/>`;
 const area=`maskUnits="userSpaceOnUse" x="-300" y="-300" width="3352" height="2136"`,full=`x="-300" y="-300" width="3352" height="2136"`;
 /* En táctil, el borde de acuarela (turbulencia + desplazamiento a pantalla completa) se cambia por degradados suaves: el filtro cuelga el móvil. */
 const gFog=TOUCH?"":` filter="url(#mwBlot)"`;
 const fogr=col=>`<rect class="fogr" x="-300" y="0" width="3352" height="2200" fill="${col}" style="transform:translateY(${from}px)"/>`;
 const mrev=`<mask id="mwRev" ${area}><g${gFog}><rect ${full} fill="#000"/>${fogr(TOUCH?"url(#mwSoft)":"#fff")}${circ(270,TOUCH?"url(#mwSoftR)":"#fff")}</g></mask>`;
 const minv=`<mask id="mwInv" ${area}><g${gFog}><rect ${full} fill="#fff"/>${fogr(TOUCH?"url(#mwSoftI)":"#000")}${circ(270,TOUCH?"url(#mwSoftRI)":"#000")}</g></mask>`;
 let legs="",fps="";for(let k=0;k<6;k++){if(un[k])fps+=mwSteps(k,!known.includes(k));else legs+=`<path class="ghost" d="${mwD(mwLeg(k))}"/>`}
 return `<defs>
 <filter id="mwBlot" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".006 .009" numOctaves="4" seed="5" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="230" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="7"/></filter>
 <filter id="mwMist" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".0025 .005" numOctaves="4" seed="21" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 3 -1.1"/></filter>
 <filter id="mwTide"><feColorMatrix type="matrix" values=".55 0 0 0 0  0 .52 0 0 0  0 0 .6 0 0  0 0 0 1 0"/></filter>
 <filter id="mwDull"><feColorMatrix type="saturate" values=".25"/><feComponentTransfer><feFuncR type="linear" slope=".42"/><feFuncG type="linear" slope=".45"/><feFuncB type="linear" slope=".58"/></feComponentTransfer></filter>
 <filter id="mwPencil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.2 1.7" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
 <linearGradient id="mwSoft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity="1"/></linearGradient>
 <linearGradient id="mwSoftI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".08" stop-color="#000" stop-opacity="1"/></linearGradient>
 <radialGradient id="mwSoftR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <radialGradient id="mwSoftRI" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000"/><stop offset=".8" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 ${mrev}
 ${minv}
 </defs>
 <image href="img/mapa/mapa-apagado.jpg" width="2752" height="1536"/>
 <image href="img/mapa/mapa.jpg" width="2752" height="1536" mask="url(#mwRev)"/>
 <g mask="url(#mwInv)"><rect ${full} fill="#323a58" opacity=".95"/>${MWCLOUDS}</g>
 <g>${legs}</g><g>${fps}</g>`}
function mwMarks(sts){const known=seen?seen.u:[];
 return MWG.m.map((p,i)=>{const s=sts[i],[file,n,d,alt]=MWS[s],m=MIS[i];
  return `<div class="mwMk s-${s}${alt?" alt":""}${M.sel===i?" on":""}${s!=="lock"&&!known.includes(i)?" ign":""}" data-k="${i}" style="left:${p[0]}px;top:${p[1]}px;--n:${n};--d:${d}s"><i class="glow"></i><i class="spr" style="background-image:url(img/mapa/${file}.png)"></i>
  <button class="hit" type="button" data-mi="${i}" aria-label="Misión ${m.n}, ${m.t}: ${stl(i)}"></button></div>`}).join("")}
function mwLabels(sts){return MWG.m.map((p,i)=>{const s=sts[i],m=MIS[i];
  return `<div class="mwLb s-${s}${M.sel===i?" on":""}" data-k="${i}" style="left:${p[0]}px;top:${p[1]}px"><span class="lab"><b>${s==="lock"?"Sellada":m.t}</b><small>${s==="lock"?"Todavía en preparación":`Misión ${m.n} · ${SHORT[s]}${s==="live"?` · Ronda ${S.round}`:""}`}</small></span></div>`}).join("")}
function mwDrifts(far){const R=rng(13),top=mwFog(far)-260;if(top<120)return"";let h="";
 for(let k=0;k<(TOUCH?5:14);k++){const w=860+R()*560,x=-200+R()*2900,y=-200+R()*Math.max(0,top-w*.3),fr=Math.floor(R()*4);
  h+=`<i class="mwDrift" style="left:${f(x)}px;top:${f(y)}px;width:${f(w)}px;height:${f(w*.62)}px;background-position:${fr*33.333}% 0;animation-delay:-${f(R()*80)}s"></i>`}return h}
/* Cámara: la lámina cubre el hueco; el recorrido queda en la zona libre (a la derecha de la columna) y la misión elegida, siempre a la vista.
   Bajo la columna puede asomar el borde de la lámina, que se funde. Un poco de parallax con el ratón. */
const MWC={tx:0,ty:0,s:1,px:0,py:0};
function mwCam(instant){const v=$("#home .mwView"),st=$("#home .mwStage");if(!v||!st||$("#home").hidden)return;
 const r=v.getBoundingClientRect(),W=r.width,H=r.height;if(!W||!H)return;
 const stack=STACK(),side=$("#home .mside"),L=stack?0:Math.max(0,side.getBoundingClientRect().right-r.left-20);
 /* escala: la lámina cubre la altura (y el ancho); en móvil, un poco más cerca */
 /* escala: la lámina cubre el hueco; si las cartelas no caben a esa escala, se aleja un poco (hasta un 12 %) */
 const s0=Math.max(W/2752,H/1536)*(stack?1.5:1),padL=stack?12:95,padR=16;
 const labs=Array.from(document.querySelectorAll("#home .mwLb .lab"));
 const lwU=labs.length?Math.max(...labs.map(l=>l.offsetWidth))/2:0;
 let s=s0,lo,hi,cov0,cov1;
 for(let k=0;k<=12;k++){
  s=s0*(1-k*.01);
  const xs=MWG.m.map(p=>p[0]*s),sx0=Math.min(...xs),sx1=Math.max(...xs),lw=lwU*s;
  cov0=W-2752*s;cov1=stack?0:L;
  lo=Math.max(cov0,L+padL+lw-sx0);hi=Math.min(cov1,W-padR-lw-sx1);
  if(lo<=hi)break;
  if(k===12){lo=cov0;hi=cov1}
 }
 const sel=MWG.m[M.sel]||MWG.m[0],fx=MWG.focus[0]*.8+sel[0]*.2,fy=MWG.focus[1]*.8+sel[1]*.2;
 const want=L+(W-L)/2-fx*s+MWC.px;
 const tx=Math.min(hi,Math.max(lo,want));
 /* vertical: la lámina cubre la altura */
 const ty=1536*s<H?H-1536*s:Math.min(0,Math.max(H-1536*s,H/2-fy*s+MWC.py));
 st.classList.toggle("instant",!!instant);st.style.transform=`translate(${f(tx)}px,${f(ty)}px) scale(${s.toFixed(4)})`;Object.assign(MWC,{tx,ty,s});
 const ls=$("#home .mwLabStage");if(ls){ls.classList.toggle("instant",!!instant);ls.style.transform=st.style.transform}
 $$m(".mwLb").forEach(k=>k.classList.toggle("under",!stack&&tx+MWG.m[+k.dataset.k][0]*s<L+30))}
let mwRz=0;addEventListener("resize",()=>{clearTimeout(mwRz);mwRz=setTimeout(()=>{if(VIEW==="home"){mwSize();mwCam(true);placePop()}},120)});
/* Motas de pigmento que suben de los estandartes encendidos (~18 fps, solo con el mapa a la vista).
   El bucle se para al salir del mapa y, en táctil, se apaga: era un repintado de lienzo continuo que cargaba el móvil. */
let mwP=[],mwT=0,mwRAF=0;
function mwSize(){const c=$("#home .mwMotes");if(!c)return;const d=TOUCH?1:Math.min(2,devicePixelRatio||1),r=c.getBoundingClientRect();c.width=r.width*d;c.height=r.height*d;c.getContext("2d").setTransform(d,0,0,d,0,0)}
function mwTick(t){if(VIEW!=="home"||REDUCE||TOUCH){mwRAF=0;return}if(t-mwT<55){mwRAF=requestAnimationFrame(mwTick);return}mwT=t;const c=$("#home .mwMotes");if(!c||!c.width){mwRAF=requestAnimationFrame(mwTick);return}const x=c.getContext("2d"),r=c.getBoundingClientRect();x.clearRect(0,0,r.width,r.height);
 MWG.m.forEach((p,i)=>{const s=mst(i);if(s==="lock"||Math.random()>(s==="open"?.5:.3))return;
  mwP.push({x:MWC.tx+p[0]*MWC.s+(Math.random()-.5)*18,y:MWC.ty+(p[1]-90)*MWC.s,vx:(Math.random()-.5)*.5,vy:-(.6+Math.random()*1.1),l:1,c:s==="live"?"190,160,255":s==="done"?"255,214,120":"255,160,70",r:.8+Math.random()*1.6})});
 mwP=mwP.filter(q=>(q.l-=.022)>0);for(const q of mwP){q.x+=q.vx+Math.sin(q.y*.05)*.3;q.y+=q.vy;x.fillStyle=`rgba(${q.c},${(q.l*.85).toFixed(2)})`;x.beginPath();x.arc(q.x,q.y,q.r,0,7);x.fill()}mwRAF=requestAnimationFrame(mwTick)}
function mwStart(){if(!mwRAF){mwT=0;mwRAF=requestAnimationFrame(mwTick)}}
const XI='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
/* Ficha de la misión elegida: el contrato del Filo (2026-11-27, maqueta ficha-mision-v6), centrado sobre el mapa (en móvil, debajo del mapa).
   Se planta con un «plof»; las sombras de los héroes y del Heraldo (velado) son láminas a tinta y acuarela; el botón es una línea de firma. */
const CT_HEROES=["guerrero","maga","picaro","arquero"];
const CT_SIG=`<svg class="sig" viewBox="0 0 190 46" aria-hidden="true"><path d="M6 34c8-14 14-26 20-24 6 2-6 26-2 27 5 1 12-20 18-19 5 1-3 17 2 17 6 0 10-13 15-12 4 1 0 10 4 10 5 0 9-9 14-9 6 0 2 9 8 9 7 0 12-12 20-12 6 0 0 11 6 11 9 0 18-9 30-12 10-2 22-1 30 1M44 22c18-3 40-4 70-3"/></svg>`;
function popHTML(){const i=M.sel,m=MIS[i],st=mst(i),lk=st==="lock";
 const sign=`<div class="ctSign"><div role="img" aria-label="De dos a cuatro héroes"><div class="ctFigs">${CT_HEROES.map(h=>`<img src="img/ficha/heroe-${h}.png" alt="">`).join("")}</div><span class="ctLab">Firman · de dos a cuatro</span></div><div class="ctBoss" role="img" aria-label="Jefe opcional"><img src="img/ficha/jefe-heraldo.png" alt=""><span class="ctLab">Jefe<span class="ctOpt">opcional</span></span></div></div>`;
 let body,right="",state=SHORT[st];
 if(lk)body=`<div class="ctLock">${LOCK}<span>Sellada. Se abrirá al cumplir la misión ${MIS[i-1].n}; todavía está en preparación.</span></div>`;
 else{body=`<dl class="ctCl"><dt>Asunto</dt><dd>${m.z}</dd><dt>Paga</dt><dd>Cinco monedas por cada grado de riesgo</dd><dt>Que no conste</dt><dd>Nada de lo que veáis allí dentro</dd></dl>${sign}`;
  if(i>0&&st==="open"){state="Desbloqueada";right=`<p class="ctSoon">Su mesa llegará en una versión futura.</p>`}
  else if(st==="done"){const xp=(S.prim?2*S.d:0)+(S.secDone?S.d:0)+(S.dead?2*S.d+1:0);
   body+=`<div class="ctRes"><div><span>Final</span><b>${S.dead?"Heraldo desaparecido":"Sin pelea de jefe"}</b></div><div><span>Por héroe</span><b>${xp} XP</b></div><div><span>Paga</span><b>${5*S.d+(S.dead?5:0)} oro</b></div></div>`}
  else if(st==="live"){const mk=(S.mk||[]).filter(Boolean).length;state=`En curso · Ronda ${S.round}`;
   body+=`<p class="ctChips"><span>Alerta <b>${S.al}/6</b></span><span><b>${mk}</b> de 2 rastros</span></p>`}
  else if(i===0)body+=`<p class="ctNote">Al margen, a otra mano: «Si veis al Heraldo, no os debe nada. Podéis iros.»</p>`;
  if(!right){const t=st==="live"?"Continuar la partida":st==="done"?"Ver la misión":"Firmar el contrato";
   right=`<button class="ctFirma${st==="open"?"":" signed"}" type="button" data-ctbtn><span class="x2" aria-hidden="true">X</span>${CT_SIG}<i class="ln"></i><span class="t">${t}<span class="ar" aria-hidden="true">→</span></span></button>`}}
 /* Primera hoja = la ficha de siempre; detrás van las del manuscrito (manuscrito.js). Las misiones selladas no tienen hojas. */
 const np=lk?1:MANU.count(i);M.pg=0;
 M.pg0=`<div class="ctTxt"><div class="ctHead"><p class="ctEb">Contrato del Filo</p><p class="ctEb">Encargo nº ${m.n}</p></div><h2 class="ctTtl">${m.t}</h2><p class="ctHook${lk?" blur":""}"${lk?' aria-hidden="true"':""}>${m.h}</p>${body}</div>
  <div class="ctFoot"><div class="ctFl"><span class="ctSeal" aria-hidden="true"></span><p class="ctSt"><i></i>${state}</p></div><div class="ctFr">${right}</div></div>`;
 return `<div class="ct ${st}" data-np="${np}"><i class="ctPuff"></i>${np>1?MANU.backs(i,np):""}<div class="ctSheet">${MANU.paper(i,0)}<button class="ctX" type="button" data-mclose aria-label="Cerrar la ficha">${XI}</button>
  <div class="ctPg">${M.pg0}</div>${np>1?MANU.arrows(np,0):""}</div><i class="ctMotas"></i></div>`}
/* Pasa de hoja: la de delante sale hacia un lado y entra la siguiente, con su propio papel y sus manchas. */
function ctGo(d){const ct=document.querySelector("#mpop .ct");if(!ct||ct.dataset.busy)return;const np=+ct.dataset.np,k=M.pg+d;if(k<0||k>=np)return;
 const sh=ct.querySelector(".ctSheet"),i=M.sel,m=MIS[i],o=d>0?1:-1;ct.dataset.busy=1;
 const swap=()=>{M.pg=k;sh.querySelector(".ctPaper").outerHTML=MANU.paper(i,k);const pg=sh.querySelector(".ctPg");pg.innerHTML=k?MANU.page(i,k,m):M.pg0;
  sh.querySelector(".ctArr.l").hidden=!k;sh.querySelector(".ctArr.r").hidden=k>=np-1;sh.querySelector(".ctDots").outerHTML=MANU.dots(np,k)};
 if(REDUCE){swap();delete ct.dataset.busy;return}
 const a=sh.animate([{transform:"none",opacity:1},{transform:`translateX(${-o*60}px) rotate(${-o*3}deg)`,opacity:0}],{duration:190,easing:"ease-in",fill:"forwards"});
 a.onfinish=()=>{swap();const b=sh.animate([{transform:`translateX(${o*50}px) rotate(${o*2.5}deg)`,opacity:0},{transform:"none",opacity:1}],{duration:260,easing:"ease-out"});a.cancel();b.onfinish=()=>delete ct.dataset.busy}}
function idxHTML(){return `<p class="keb">La ruta hacia el norte</p>`+MIS.map((x,k)=>{const s=mst(k);return `<button type="button" class="s-${s}${k===M.sel?" on":""}" data-mi="${k}"><span class="n">${x.n}</span><span class="t">${x.t}<small>${SHORT[s]}${s==="live"?` · Ronda ${S.round}`:""}</small></span></button>`}).join("")}
function map(){const el=$("#home"),sts=MIS.map((_,i)=>mst(i)),n=sts.filter(s=>s!=="lock").length;
 el.classList.toggle("popoff",!M.open);
 el.innerHTML=`<div class="mwView"><div class="mwStage"><svg class="mwMap" viewBox="0 0 2752 1536" role="img" aria-label="Mapa a tinta y acuarela de las tierras al norte del Muro con las seis misiones">${mwSVG(sts)}</svg><div class="mwFogD">${mwDrifts(mwFar(sts))}</div><i class="mwLens" aria-hidden="true"></i><div class="mwMarks">${mwMarks(sts)}</div></div><div class="mwVig"></div><div class="mwGrain"></div><canvas class="mwMotes" aria-hidden="true"></canvas><i class="mwAg"></i><div class="mwLabs"><div class="mwLabStage">${mwLabels(sts)}</div></div></div><div class="mside"><header class="mvh"><button class="back" type="button" data-nav="camp" aria-label="Volver a las campañas">${BACKI}<span>Campañas</span></button><div class="mvt"><p class="keb">Érebo · Campaña I</p><h1>El Pueblo Sin Nombre</h1></div><div class="mprog"><span>${n} de 6 misiones</span><i>${sts.map(s=>`<b class="${s==="live"?"lv":s!=="lock"?"on":""}"></b>`).join("")}</i></div></header><button class="mlore" type="button" data-lore aria-haspopup="dialog"><i aria-hidden="true"></i><span><b>Lo que aún se recuerda</b><small>Crónica de la campaña</small></span></button><nav class="midx" id="midx" aria-label="Misiones">${idxHTML()}</nav><p class="mhint">Pulsa un estandarte del mapa o una misión de la lista para ver su ficha.</p></div><div class="mmapw"></div><div class="mscrim" id="mscrim"></div><aside class="mpop" id="mpop" aria-live="polite">${popHTML()}</aside>`;
 mwSize();mwCam(true);mwStart()}
/* Coloca la ficha centrada en el hueco libre del mapa y la reduce si no cabe. En móvil en vertical va debajo del mapa,
   reducida al ancho de la pantalla (el contrato mide 520×732). */
function placePop(){const v=$("#home"),pop=$("#mpop");if(!pop||v.hidden)return;
 if(STACK()){pop.style.left=pop.style.top=pop.style.transform="";const ct=pop.querySelector(".ct");if(!ct)return;
  const k=Math.min(1,pop.clientWidth/520);ct.style.transform=`scale(${k.toFixed(3)})`;ct.style.marginLeft=f((pop.clientWidth-520*k)/2)+"px";pop.style.height=f(762*k)+"px";return}
 pop.style.height="";const ct0=pop.querySelector(".ct");if(ct0){ct0.style.transform="";ct0.style.marginLeft=""}
 const mw=v.querySelector(".mmapw");if(!mw||!pop.offsetWidth)return;
 const vr=v.getBoundingClientRect(),lp=matchMedia("(orientation:landscape) and (max-height:500px)").matches,wr=lp?{left:0,top:0,width:innerWidth,height:innerHeight}:mw.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,pad=lp?8:24;
 /* En móvil apaisado la ficha se centra en toda la pantalla y se reduce hasta caber de alto. */
 const s=Math.min(1,(wr.width-pad*2)/w,(wr.height-pad*2)/h);
 pop.style.transform=`scale(${s.toFixed(3)})`;pop.style.left=f(wr.left-vr.left+wr.width/2-w*s/2)+"px";pop.style.top=f(wr.top-vr.top+wr.height/2-h*s/2)+"px"}
/* Tras pintar: la niebla se retira hasta la misión más lejana, se abren los círculos de las nuevas y se encienden sus estandartes. */
function mapAfter(){const sts=MIS.map((_,i)=>mst(i)),far=mwFar(sts),u=sts.map((s,i)=>s!=="lock"?i:-1).filter(i=>i>=0);
 mwSize();mwCam(true);mwStart();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{$$m(".fogr").forEach(r=>r.style.transform=`translateY(${mwFog(far)}px)`);$$m(".rv").forEach(c=>c.style.transform="scale(1)");
  $$m(".mwMk.ign").forEach((k,j)=>setTimeout(()=>k.classList.add("go"),REDUCE?0:1500+j*350))}));
 seen={far,u};try{localStorage.setItem(FKEY,JSON.stringify(seen))}catch(e){}
 placePop();
 const g=$("#mpop .ctFirma");if(g&&M.open)g.focus({preventScroll:true})}
const $$m=s=>document.querySelectorAll("#home "+s);
/* La lente sigue al ratón (no en táctil ni en vertical) y se apaga sobre la columna. */
{let lraf=0,lev=null;const lens=()=>$("#home .mwLens");
 $("#home").addEventListener("pointermove",e=>{if(e.pointerType==="touch"||STACK()||REDUCE)return;lev=e;if(lraf)return;lraf=requestAnimationFrame(()=>{lraf=0;const l=lens(),v=$("#home .mwView");if(!l||!v)return;
  if(lev.target.closest&&lev.target.closest(".mside")){l.classList.remove("on");return}
  const r=v.getBoundingClientRect(),x=(lev.clientX-r.left-MWC.tx)/MWC.s,y=(lev.clientY-r.top-MWC.ty)/MWC.s,D=190/MWC.s,h=D/2;
  if(l._d!==D){l._d=D;l.style.width=l.style.height=f(D)+"px"}
  l.style.transform=`translate(${f(x-h)}px,${f(y-h)}px)`;l.style.backgroundPosition=`${f(-(x-h))}px ${f(-(y-h))}px`;l.classList.add("on")})});
 $("#home").addEventListener("pointerleave",()=>{const l=lens();if(l)l.classList.remove("on")})}
function mselect(i){M.sel=i;M.open=true;$("#home").classList.remove("popoff");$$m(".mwMk,.mwLb").forEach(p=>p.classList.toggle("on",+p.dataset.k===i));
 $("#midx").innerHTML=idxHTML();const pop=$("#mpop");pop.innerHTML=popHTML();mwCam();placePop();
 const mv=$("#home .mwView");if(mv&&!REDUCE){mv.classList.remove("ctThud");void mv.offsetWidth;mv.classList.add("ctThud")}
 if(STACK())window.scrollTo({top:pop.getBoundingClientRect().top+scrollY-12,behavior:"smooth"})}

/* Panel de lore de la campaña: se abre desde el selector de misiones y se cierra con ✕, Escape o pulsando fuera. */
const LORE=[
 ["Cuando los Primordiales callaron",[
  "Se cuenta que, antes del Silencio, el mundo tenía siete voces y que cada una pertenecía a un <b>Primordial</b>. No se los veía: se los oía. Estaban en la cosecha que llegaba a su hora, en el pulso de las mareas, en las máquinas de los antiguos que nunca se detenían. Los pueblos levantaban altares donde la tierra respondía mejor, y los viejos aseguran que, si preguntabas con respeto, a veces te contestaban.",
  "Y una mañana dejaron de responder. No hubo fuego en el cielo ni estruendo, solo un silencio que fue creciendo, y todo lo que ellos sostenían empezó a ceder. Los ríos cambiaron de cauce, las máquinas se pararon o enloquecieron, y en ciertos lugares la realidad olvidó cómo funcionar. A esos lugares los llamaron <b>Rupturas</b>. En una crece la selva sin control, en otra las máquinas se mueven solas, y en la Ruptura del Muro, simplemente, se borra lo que había.",
  "Nadie sabe por qué callaron. Unos creen que se marcharon, otros que algo los hizo callar, y hay quien jura que uno de ellos sigue vivo y escuchando, y que por eso los sabios bajan la voz al nombrarlos. En Varek's Hold dicen que eran siete, pero solo se recuerdan seis nombres, y a quien pregunta por el séptimo le contestan que quizá nunca lo hubo."]],
 ["Varek's Hold",[
  "Nadie fundó Varek's Hold: la gente llegó y se quedó. Los primeros fueron pescadores y contrabandistas que buscaban abrigo del viento en una bahía donde ya estaba el muro, y dejaron de preguntar quién lo había levantado en cuanto vieron que las tormentas se rompían contra él y las olas no pasaban. Le dieron el nombre del Primordial al que, según los más viejos, perteneció aquella piedra.",
  "Detrás vinieron los mercaderes, que huelen una bahía segura a leguas; las compañías de espadas de alquiler, que siguen al dinero; y los primeros Custodios, porque alguien tenía que vigilar lo que el muro callaba. Durante años cada uno quiso la ciudad para sí, y estuvo a punto de partirse en tres.",
  "La salvó un pacto: ninguna mano gobernaría sola. Los que guardaban el muro, los dueños del dinero y los que hacían el trabajo que nadie quería firmar se repartieron el mando y juraron que nada se decidiría si los tres no estaban de acuerdo. Así nacieron las <b>tres Voces</b>, y con ellas la fama de la ciudad: un lugar donde enemigos que no se fían se sientan a negociar, porque entre sus murallas nadie puede quedarse con todo. Hoy tiene siete barrios, desde los almacenes del puerto hasta el arrabal más pobre, y todos viven bajo la misma sombra."]],
 ["Las tres Voces",[
  "<b>La Voz del Muro</b> habla en nombre de los Custodios, el cuerpo militar que guarda el muro y lo que hay tras él. Solo responden ante sí mismos, viven a los pies de la muralla y rara vez se los ve en el resto de la ciudad, salvo cuando alguien cruza una línea que no debía cruzar.",
  "<b>La Voz del Mercado</b> dirige el conglomerado que forman los nueve gremios mercantiles y bancarios, cuyos líderes controlan las caravanas, la aduana del puerto y casi todo el crédito de la ciudad. Es la Voz más a la vista: se negocia, se compra y se vende con las mismas manos que cuentan las monedas. Los pactos y las traiciones para sumar votos son tan públicos como los precios.",
  "<b>La Voz del Filo</b> manda sobre la guardia y las compañías de la ciudad, y se ocupa de lo que nadie más quiere ocuparse: los encargos que no pueden hacerse a la luz y las cuentas que no deben constar."]],
 ["El Muro",[
  "Es tan alto que, en invierno, su sombra llega a la bahía a mediodía. No tiene una junta ni una marca de cantero, la piedra está tibia al amanecer aunque haya escarcha y las gaviotas jamás se posan en ella. Casi no tiene puertas, y las pocas que hay llevan generaciones selladas. Quienes viven a su sombra aseguran que, con la oreja pegada a una pared del barrio, se nota algo parecido a un latido muy lento.",
  "Peregrinos de toda la comarca vienen a verlo y se detienen en la <b>Línea Blanca</b>, un trazo de piedras encaladas que los Custodios renuevan cada primavera. Allí dejan nombres escritos en trozos de cerámica, los de gente que quieren que el muro recuerde. Pasar de la línea está prohibido. A quien lo intenta y cae en manos de los Custodios lo espera un calabozo y, después, un juicio de la Voz del Muro y sus tres oficiales de más rango.",
  "Los Custodios dicen que lo que hay tras la muralla es peligroso y que abrirla traería males para la ciudad y para toda la tierra. De lo que ocurre más allá de la frontera afirman no saber nada. Y aun así fueron ellos los primeros en dar nombre a la Ruptura que borra, la que desde entonces se llama <b>del Muro</b>, y en llevar la cuenta de todo lo que se traga. Por eso extraña tanto que una patrulla suya volviera de allí sin recordar a qué había ido."]],
 ["Lo que se sabe del pueblo",[
  "Era una aldea pequeña, de unas cuarenta almas, en el punto donde el camino de la frontera se parte en dos y los viajeros paran a beber. Vendían lana, sal y queso, y sus cartas llegaban a Varek's Hold cada semana atadas con la misma cuerda azul. Los carreteros dicen que su nombre era corto y se pronunciaba de un tirón, pero ya nadie lo recuerda, y en los registros del Mercado, del Filo y hasta del Muro queda un hueco limpio donde debería estar.",
  "Hace tres semanas dejaron de llegar las cartas. Un mercader lo notó, y a los dos días ya no recordaba haberlas esperado. Quizá escribía alguien de su gremio, pero eso tampoco se sabe. Desde entonces el Mercado vigila sus rutas del norte con mala cara. Una patrulla con el emblema del Muro cruzó la frontera para ver qué pasaba y regresó con la mirada vacía; el Muro asegura que sus hombres nunca salen de sus dominios, y el Filo, que sospecha lo contrario, no ha esperado el permiso de nadie para actuar.",
  "Ahora el Filo paga bien por que alguien entre, busque lo que quede y salga antes de que el olvido lo alcance a él también. Se habla de cultistas que merodean, de caminos que se deshacen a mitad de trayecto y de huellas que no llevan a ninguna parte. Quien vaya, que lo anote todo y no se fíe de lo primero que recuerde."]]
];
let loreFrom=null;
function loreClose(){const o=document.getElementById("lorOv");if(!o)return;o.remove();if(loreFrom&&document.contains(loreFrom))loreFrom.focus({preventScroll:true});loreFrom=null}
function loreOpen(from){if(document.getElementById("lorOv"))return;loreFrom=from||null;
 const o=document.createElement("div");o.id="lorOv";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Lo que aún se recuerda");
 o.innerHTML=`<div class="lorc"><button class="lorx" type="button" aria-label="Cerrar">✕</button><p class="keb">Érebo · Campaña I</p><h2>Lo que aún se recuerda</h2><p class="lorlead">Lo que se cuenta en Varek's Hold, lo que queda de lo que se olvidó.</p>${LORE.map(s=>`<h3>${s[0]}</h3>${s[1].map(t=>`<p>${t}</p>`).join("")}`).join("")}</div>`;
 o.addEventListener("click",e=>{if(e.target===o||e.target.closest(".lorx"))loreClose()});
 document.body.appendChild(o);o.querySelector(".lorx").focus({preventScroll:true})}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.getElementById("lorOv")){e.preventDefault();e.stopPropagation();loreClose()}},true);
document.addEventListener("keydown",e=>{if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&VIEW==="home"&&M.open&&!document.getElementById("lorOv")&&!e.target.closest("input,textarea,select")){ctGo(e.key==="ArrowRight"?1:-1)}});
$("#home").addEventListener("click",e=>{const lb=e.target.closest("[data-lore]");if(lb){loreOpen(lb);return}
 const gg=e.target.closest("[data-ctgo]");if(gg){ctGo(+gg.dataset.ctgo);return}
 if(e.target.closest("[data-nav]"))return;
 if(e.target.closest("[data-mclose]")||e.target.id==="mscrim"){M.open=false;$("#home").classList.add("popoff");return}
 const m=e.target.closest("[data-mi]");if(m)mselect(+m.dataset.mi)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&VIEW==="home"&&M.open&&!document.getElementById("lorOv")){M.open=false;$("#home").classList.add("popoff")}});
let sig="";const sigNow=()=>[S.round,S.al,S.prim,S.end,S.defeat,S.dead,S.secDone,(S.mk||[]).join("")].join("|");
Object.assign(CSH,{f,rng,LOCK,MIS,won,mst,loreOpen});
Object.assign(HOME,{
 map,mapAfter,
 closePop(){M.open=false},
 build(){sig=sigNow();HOME.camp()},
 paint(){const s=sigNow();if(s===sig)return;sig=s;if(VIEW==="camp")HOME.camp();else if(VIEW==="home"){map();mapAfter()}}
});
})();
