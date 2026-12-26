/* MOTOR EN TIEMPO REAL · ORIENTACIÓN: MINIMAPA Y MAPA GRANDE (2026-12-06). Elección de Nacho sobre la maqueta
   (assets/borradores/maqueta-orientacion): «B y C juntas». Todo DE LA CASA.
   - PAPEL: el mapa de la zona dibujado una vez en un lienzo a 1/10: suelo de cada barrio en aguada (si el mapa trae mapa.suelo), caminos,
     muros, casas, piezas y árboles. Sirve para los dos mapas.
   - NIEBLA: una casilla de NB unidades por píxel en un lienzo pequeño; empieza cubierta de papel liso y se destapa en un radio de REV
     alrededor del héroe según anda. Al dibujarla ampliada con suavizado, los bordes salen difuminados. Guarda también el RASTRO recorrido.
   - MINIMAPA (B): círculo de pergamino abajo a la derecha con lo que hay a RADIO_MINI del héroe, norte arriba. Iconos de lo que importa;
     lo que queda fuera del círculo asoma como una muesca en el borde. Debajo, el barrio en el que se está. Pinchar en él abre el mapa grande.
     No sale en pantallas táctiles (chocaría con los botones; Nacho trabaja solo en PC).
   - MAPA GRANDE (C): tecla M (o pinchar el minimapa). La partida se pausa (motivo "mapa") y se despliega la zona entera en una hoja con
     borde irregular: nombres de los barrios que ya se conocen, rastro, niebla, iconos y leyenda. M, Esc o un clic la cierran.
   Los objetivos y encargos se ven aunque estén bajo la niebla (se sabe adónde hay que ir); los cofres, solo una vez descubiertos.
   API: RTMA.inicia(est,cvMini,cvGrande) · RTMA.cuadro(est) (cada fotograma) · RTMA.abre(est) · RTMA.cierra() · RTMA.abierto() · RTMA.oculta(). */
const RTMA=(()=>{
const S=.1,NB=120,REV=760,RADIO_MINI=2600,TINTA="#1d150e",ROJO="#8a1c12",VIOLETA="#5d3f8e",ORO="#a8781e",PAPEL="#e6dabd";
const COLOR_SUELO={tierra:"#d8b27b",hierba:"#a8b98d",musgo:"#727c55",losas:"#c7bca4",adoquin:"#b9b09f",barro:"#8f6f4f",ruptura:"#b5a3cc",
 hojarasca:"#c98a52",nieve:"#e6e8ea",grava:"#c9bfa8",tablas:"#9c9384",ceniza:"#5e5650",rastrojo:"#b79a6c",mosaico:"#c99a6e",cienaga:"#6f7458",
 "sillar-runas":"#a9a8ab",charcos:"#6e737a",prado:"#8fae6a","prado-flores":"#9db574",trebol:"#7fa363",mantillo:"#6f5c43"};   /* prados: la campaña (2026-12-12) */
const NOMBRE={aldea:"La aldea",camposanto:"El camposanto",murallas:"Las murallas",templos:"Los templos",campamento:"El campamento",campo:"Campo abierto",ruinas:"Las ruinas",pueblo:"El pueblo sin nombre",bosque:"El bosque de Eryn","cm-horno":"El horno","cm-pozo":"El pozo","cm-camposanto":"El camposanto","cm-viejas":"Las casas viejas","cm-plaza":"La plaza","cm-entrada":"Ceniza Mansa"};   /* pueblo: la campaña (2026-12-12) */
const SUELO_DE={tierra:"Tierra",hierba:"Hierba",musgo:"Musgo",losas:"Losas",adoquin:"Empedrado",barro:"Barro",ruptura:"Tierra de la Ruptura",
 hojarasca:"Hojarasca",nieve:"Nieve",grava:"Grava",tablas:"Tablas",ceniza:"Tierra quemada",rastrojo:"Rastrojo",mosaico:"Mosaico",cienaga:"Ciénaga",
 "sillar-runas":"Sillares con runas",charcos:"Empedrado mojado",prado:"Prado","prado-flores":"Prado con flores",trebol:"Trébol",mantillo:"Mantillo"};
const lienzo=(w,h)=>{const o=document.createElement("canvas");o.width=Math.max(1,Math.round(w));o.height=Math.max(1,Math.round(h));return o};
const hz=n=>{n=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);n^=n>>>13;n=Math.imul(n,0xc2b2ae35);n^=n>>>16;return(n>>>0)/4294967296};
let mini=null,grande=null,abierto=false,cuenta=0,ultimo=null;
const PAP=new WeakMap();

/* ---------- el papel de la zona ---------- */
function papel(m){let P=PAP.get(m);if(P)return P;const w=m.tam[0]*S,h=m.tam[1]*S,o=lienzo(w,h),q=o.getContext("2d");
 q.fillStyle=PAPEL;q.fillRect(0,0,w,h);
 if(m.suelo){const U=m.suelo,cw=U.celda*S,t=lienzo(w,h),tq=t.getContext("2d");
  U.c.forEach((v,k)=>{if(v<0)return;tq.fillStyle=COLOR_SUELO[U.tipos[v]]||PAPEL;tq.fillRect((k%U.cols)*cw-2,((k/U.cols)|0)*cw-2,cw+4,cw+4)});
  q.globalAlpha=.55;q.filter="blur(9px)";q.drawImage(t,0,0);q.filter="none";q.globalAlpha=1}
 q.lineCap=q.lineJoin="round";
 for(const cm of m.caminos||[]){q.beginPath();cm.p.forEach((p,i)=>i?q.lineTo(p[0]*S,p[1]*S):q.moveTo(p[0]*S,p[1]*S));q.strokeStyle="rgba(120,90,55,.45)";q.lineWidth=(cm.w||150)*S;q.stroke();
  q.setLineDash([5,4]);q.strokeStyle="rgba(60,40,22,.7)";q.lineWidth=1.3;q.stroke();q.setLineDash([])}
 for(const w of m.muros){q.fillStyle=w[4]?"rgba(110,70,40,.85)":"rgba(29,21,14,.82)";q.fillRect(w[0]*S,w[1]*S,Math.max(1.6,w[2]*S),Math.max(1.6,w[3]*S))}
 for(const b of m.obstaculos||[]){const arbol=/arbol|pino|arbusto|matorral|sauce/.test(b.pieza||"");q.beginPath();q.arc(b.x*S,b.y*S,Math.max(1.3,b.r*S*(arbol?1.6:.9)),0,7);
  q.fillStyle=arbol?"rgba(70,95,55,.55)":"rgba(29,21,14,.42)";q.fill()}
 for(let i=0;i<70;i++){const a=hz(i*7+3),b=hz(i*13+5);q.fillStyle=i%3?"rgba(120,90,50,.05)":"rgba(255,250,235,.12)";q.beginPath();q.ellipse(a*w,b*h,20+hz(i)*40,12+hz(i+9)*25,i,0,7);q.fill()}
 PAP.set(m,P=o);return P}

/* ---------- niebla y rastro ---------- */
function inicia(est,cm,cg){mini=cm;grande=cg;abierto=false;cuenta=0;const m=est.mapa,cols=Math.ceil(m.tam[0]/NB),fil=Math.ceil(m.tam[1]/NB),cv=lienzo(cols,fil),g=cv.getContext("2d");
 g.fillStyle="rgba(230,218,189,.93)";g.fillRect(0,0,cols,fil);est.niebla={cols,fil,v:new Uint8Array(cols*fil),cv,rastro:[[est.heroe.x,est.heroe.y]]};descubre(est);
 if(mini)mini.hidden=false;if(grande)grande.hidden=true}
function descubre(est){const N=est.niebla,h=est.heroe,g=N.cv.getContext("2d"),r=REV*RTB.farol(est)/NB,ci=h.x/NB,cj=h.y/NB;
 for(let j=Math.max(0,Math.floor(cj-r));j<=Math.min(N.fil-1,Math.ceil(cj+r));j++)for(let i=Math.max(0,Math.floor(ci-r));i<=Math.min(N.cols-1,Math.ceil(ci+r));i++){
  const k=j*N.cols+i;if(N.v[k])continue;if((i+.5-ci)**2+(j+.5-cj)**2>r*r)continue;N.v[k]=1;g.clearRect(i,j,1,1)}
 const u=N.rastro[N.rastro.length-1];if(Math.hypot(h.x-u[0],h.y-u[1])>160)N.rastro.push([h.x,h.y])}
const visto=(est,x,y)=>{const N=est.niebla,i=Math.floor(x/NB),j=Math.floor(y/NB);return i>=0&&j>=0&&i<N.cols&&j<N.fil&&N.v[j*N.cols+i]===1};

/* ---------- qué se marca ---------- */
function marcas(est){const L=[],O=est.obj;
 for(const o of O.L){const d=o.d,enc=o.mis==="encargo";if(o.estado==="hecho")continue;const tenue=o.estado==="espera";
  if(d.puntos){if(!tenue)d.puntos.forEach((p,i)=>{if(!o.cog[i])L.push([p[0],p[1],enc?"encargo":"punto"])})}
  else if(d.tipo==="marcados"){if(!tenue)for(const b of est.borrados)if(b.enc===o.id&&!b.muerto)L.push([b.x,b.y,"encargo"])}
  else if(d.x!=null)L.push([d.x,d.y,enc?"encargo":d.asp==="estandarte"?"estandarte":d.tipo==="aguantar"?"templo":"punto",tenue])}
 for(const c of est.cofres||[])if(!c.abierto&&(visto(est,c.x,c.y)||RTB.farolVe(est,c.x,c.y)))L.push([c.x,c.y,"cofre"]);   /* árbol: Farol del vigía */
 if(O.salida&&(O.salida.activa||RTB.atajo(est)))L.push([O.salida.x,O.salida.y,"salida"]);   /* árbol · Atajo: se ve desde el principio */
 if(est.jefe&&est.jefe.estado==="llamada")L.push([est.jefe.d.x,est.jefe.d.y,"heraldo"]);
 if(est.aldea)L.push(...RTCM.marcas(est));   /* misión 3: tótems, vecinos en apuros y quien quiere contar algo */
 if(est.corazon&&(est.corazon.estado==="portador"||est.corazon.estado==="suelo"))L.push([est.corazon.x,est.corazon.y,"encargo"]);   /* misión 2: el corazón */
 return L}
function icono(q,tipo,x,y,k,tenue){q.save();q.translate(x,y);q.scale(k,k);q.lineCap=q.lineJoin="round";if(tenue)q.globalAlpha=.45;
 if(tipo==="estandarte"){q.strokeStyle=TINTA;q.lineWidth=2;q.beginPath();q.moveTo(0,8);q.lineTo(0,-12);q.stroke();q.fillStyle=TINTA;q.beginPath();q.moveTo(0,-12);q.lineTo(11,-8);q.lineTo(0,-3);q.fill()}
 else if(tipo==="templo"){q.fillStyle=TINTA;q.beginPath();q.moveTo(-10,-3);q.lineTo(0,-11);q.lineTo(10,-3);q.fill();for(const dx of[-7,-2.5,2.5,7])q.fillRect(dx-1,-2,2,8);q.fillRect(-10,6,20,2)}
 else if(tipo==="punto"){q.fillStyle=TINTA;q.strokeStyle="#f2e6cf";q.lineWidth=1.4;q.beginPath();q.arc(0,0,6,0,7);q.fill();q.stroke()}
 else if(tipo==="salida"){q.strokeStyle="#2f5d34";q.lineWidth=2.6;q.beginPath();q.moveTo(-7,8);q.lineTo(-7,-2);q.arc(0,-2,7,Math.PI,0);q.lineTo(7,8);q.stroke()}
 else if(tipo==="cofre"){q.fillStyle=ORO;q.strokeStyle=TINTA;q.lineWidth=1.2;q.fillRect(-6,-4,12,9);q.strokeRect(-6,-4,12,9);q.beginPath();q.moveTo(-6,0);q.lineTo(6,0);q.stroke()}
 else if(tipo==="encargo"){q.fillStyle=ROJO;q.strokeStyle="#f2e6cf";q.lineWidth=1.2;q.beginPath();q.moveTo(0,-7);q.lineTo(6,0);q.lineTo(0,7);q.lineTo(-6,0);q.closePath();q.fill();q.stroke()}
 else if(tipo==="heraldo"){q.strokeStyle=VIOLETA;q.lineWidth=2.2;q.beginPath();q.arc(0,0,8,0,7);q.stroke();q.beginPath();q.arc(2,0,4.5,Math.PI*.6,Math.PI*1.6);q.stroke()}
 else if(tipo==="heroe"){q.fillStyle="#f4ecd8";q.strokeStyle=TINTA;q.lineWidth=1.8;q.beginPath();q.moveTo(0,-9);q.lineTo(7,8);q.lineTo(0,4);q.lineTo(-7,8);q.closePath();q.fill();q.stroke()}
 q.restore()}
/* en qué barrio está el héroe (solo zonas generadas) */
function lugar(est){const m=est.mapa,U=m.suelo;if(!m.barrios||!U)return m.nombre||"";const h=est.heroe;let mj=1e9,b=null;
 for(const z of m.barrios){const d=Math.hypot((z.celda[0]+.5)*U.celda-h.x,(z.celda[1]+.5)*U.celda-h.y);if(d<mj){mj=d;b=z}}
 const v=U.c[Math.min(U.filas-1,h.y/U.celda|0)*U.cols+Math.min(U.cols-1,h.x/U.celda|0)];
 return(b?NOMBRE[b.tema]:"")+(v>=0?" · "+SUELO_DE[U.tipos[v]]:"")}

/* el Olvido negro (misión 2) en los mapas: lo tragado, en tinta */
function negro(g,est,toW){if(!est.olvido||typeof RTOL==="undefined")return;const H=est.mapa.tam[1],W=est.mapa.tam[0];g.save();g.fillStyle="rgba(11,10,14,.85)";g.beginPath();
 let[a,b]=toW(W,0);g.moveTo(a,b);for(let y=0;y<=H;y+=150){[a,b]=toW(RTOL.borde(est,y),y);g.lineTo(a,b)}[a,b]=toW(W,H);g.lineTo(a,b);g.closePath();g.fill();g.restore()}
/* ---------- minimapa ---------- */
function dibujaMini(est){const cv=mini,dpr=Math.min(2,window.devicePixelRatio||1),lado=cv.clientWidth*dpr;if(!lado)return;
 if(cv.width!==Math.round(lado)){cv.width=cv.height=Math.round(lado)}const g=cv.getContext("2d"),W=cv.width,R=W*.43,cx=W/2,cy=W*.46,k=R/RADIO_MINI,h=est.heroe,m=est.mapa;
 g.clearRect(0,0,W,W);g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();g.fillStyle=PAPEL;g.fillRect(0,0,W,W);
 const P=papel(m);g.drawImage(P,(h.x-RADIO_MINI)*S,(h.y-RADIO_MINI)*S,RADIO_MINI*2*S,RADIO_MINI*2*S,cx-R,cy-R,R*2,R*2);
 const N=est.niebla;g.imageSmoothingEnabled=true;g.drawImage(N.cv,(h.x-RADIO_MINI)/NB,(h.y-RADIO_MINI)/NB,RADIO_MINI*2/NB,RADIO_MINI*2/NB,cx-R,cy-R,R*2,R*2);
 /* fuera del mapa, oscuro */
 g.fillStyle="rgba(40,32,24,.55)";const ox=cx-h.x*k,oy=cy-h.y*k;g.beginPath();g.rect(0,0,W,W);g.rect(ox,oy,m.tam[0]*k,m.tam[1]*k);g.fill("evenodd");
 const toW=(x,y)=>[cx+(x-h.x)*k,cy+(y-h.y)*k],fuera=[];negro(g,est,toW);
 for(const[x,y,t,tenue]of marcas(est)){if(Math.hypot(x-h.x,y-h.y)>RADIO_MINI*.96){if(t!=="cofre")fuera.push([x,y,t]);continue}const[a,b]=toW(x,y);icono(g,t,a,b,W/300,tenue)}
 icono(g,"heroe",cx,cy,W/260);
 const gr=g.createRadialGradient(cx,cy,R*.72,cx,cy,R);gr.addColorStop(0,"rgba(60,40,20,0)");gr.addColorStop(1,"rgba(60,40,20,.45)");g.fillStyle=gr;g.fillRect(0,0,W,W);g.restore();
 g.strokeStyle=TINTA;g.lineWidth=W/55;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();g.strokeStyle="#c9b48a";g.lineWidth=W/200;g.beginPath();g.arc(cx,cy,R-W/45,0,7);g.stroke();
 /* muescas hacia lo que queda fuera */
 for(const[x,y,t]of fuera){const a=Math.atan2(y-h.y,x-h.x),px=cx+Math.cos(a)*(R-W/120),py=cy+Math.sin(a)*(R-W/120),z=W/300;
  g.save();g.translate(px,py);g.rotate(a);g.scale(z,z);g.fillStyle=t==="encargo"?ROJO:t==="heraldo"?VIOLETA:t==="salida"?"#2f5d34":TINTA;g.strokeStyle="#f4ecd8";g.lineWidth=1.4;
  g.beginPath();g.moveTo(9,0);g.lineTo(-6,-7);g.lineTo(-6,7);g.closePath();g.fill();g.stroke();g.restore()}
 const f=Math.round(W/17);g.font="600 "+f+"px Georgia,serif";g.textAlign="center";g.fillStyle="#f4ecd8";g.strokeStyle=TINTA;g.lineWidth=W/70;g.strokeText("N",cx,cy-R+f*.35);g.fillText("N",cx,cy-R+f*.35);
 const t=lugar(est);g.font="italic "+Math.round(W/20)+"px Georgia,serif";g.lineWidth=W/80;g.strokeStyle="rgba(20,15,10,.85)";g.strokeText(t,cx,W*.975);g.fillText(t,cx,W*.975)}

/* ---------- mapa grande ---------- */
function dibujaGrande(est){const cv=grande,dpr=Math.min(2,window.devicePixelRatio||1),Wc=Math.round(cv.clientWidth*dpr),Hc=Math.round(cv.clientHeight*dpr);if(!Wc||!Hc)return;
 cv.width=Wc;cv.height=Hc;const g=cv.getContext("2d"),m=est.mapa,u=Math.min(Wc/1600,Hc/900);
 g.fillStyle="rgba(10,12,16,.74)";g.fillRect(0,0,Wc,Hc);
 const W=Math.min(Wc*.7,(Hc*.74)*m.tam[0]/m.tam[1]),Hh=W*m.tam[1]/m.tam[0],x0=(Wc-W)/2-110*u,y0=(Hc-Hh)/2+22*u,k=W/m.tam[0],toW=(x,y)=>[x0+x*k,y0+y*k];
 /* hoja con borde irregular */
 const bd=24*u,j=v=>(hz(v)-.5)*9*u;g.save();g.shadowColor="rgba(0,0,0,.6)";g.shadowBlur=30*u;g.fillStyle=PAPEL;g.beginPath();
 for(let i=0;i<=40;i++)g.lineTo(x0-bd+(W+bd*2)*i/40,y0-bd+j(i));for(let i=0;i<=24;i++)g.lineTo(x0+W+bd+j(i+50),y0-bd+(Hh+bd*2)*i/24);
 for(let i=40;i>=0;i--)g.lineTo(x0-bd+(W+bd*2)*i/40,y0+Hh+bd+j(i+90));for(let i=24;i>=0;i--)g.lineTo(x0-bd+j(i+130),y0-bd+(Hh+bd*2)*i/24);g.closePath();g.fill();g.restore();
 g.drawImage(papel(m),x0,y0,W,Hh);g.imageSmoothingEnabled=true;g.drawImage(est.niebla.cv,x0,y0,est.niebla.cols*NB*k,est.niebla.fil*NB*k);
 g.strokeStyle=TINTA;g.lineWidth=2*u;g.strokeRect(x0,y0,W,Hh);g.lineWidth=.8*u;g.strokeRect(x0-8*u,y0-8*u,W+16*u,Hh+16*u);
 /* barrios: el nombre de los que ya se han pisado */
 if(m.barrios&&m.suelo){g.textAlign="center";g.font="italic 600 "+Math.round(17*Math.max(u,.9))+"px Georgia,serif";
  for(const z of m.barrios){const x=(z.celda[0]+.5)*m.suelo.celda,y=(z.celda[1]+.5)*m.suelo.celda,[a,b]=toW(x,y),ok=est.niebla.v.some((v,q)=>v&&Math.hypot((q%est.niebla.cols+.5)*NB-x,(((q/est.niebla.cols)|0)+.5)*NB-y)<900);
   g.globalAlpha=ok?.85:.3;g.fillStyle=TINTA;g.fillText(ok?NOMBRE[z.tema]:"?",a,b);g.globalAlpha=1}}
 /* rastro */
 negro(g,est,toW);
 const Rr=est.niebla.rastro.concat([[est.heroe.x,est.heroe.y]]);g.setLineDash([2*u,5*u]);g.strokeStyle="rgba(29,21,14,.7)";g.lineWidth=2*u;g.beginPath();Rr.forEach((p,i)=>{const[a,b]=toW(p[0],p[1]);i?g.lineTo(a,b):g.moveTo(a,b)});g.stroke();g.setLineDash([]);
 for(const[x,y,t,tenue]of marcas(est)){const[a,b]=toW(x,y);icono(g,t,a,b,1.15*u,tenue)}
 const[hx,hy]=toW(est.heroe.x,est.heroe.y);icono(g,"heroe",hx,hy,1.5*u);
 /* título y leyenda (t: los textos no bajan de un tamaño legible en pantallas pequeñas) */
 const t=Math.max(u,.95);
 g.textAlign="left";g.font="600 "+Math.round(26*t)+"px Georgia,serif";g.fillStyle="#f4ecd8";g.fillText(m.nombre||"Mapa",x0-bd,y0-58*t);
 g.font="italic "+Math.round(14*t)+"px Georgia,serif";g.fillStyle="#bdb5a3";g.fillText(m.gen?"Semilla "+m.gen.semilla+" · lo que no habéis pisado sigue en blanco":"Lo que no habéis pisado sigue en blanco",x0-bd,y0-36*t);
 const lx=x0+W+50*t;let ly=y0+10*t;g.font="600 "+Math.round(13*t)+"px Georgia,serif";g.fillStyle="#bdb5a3";g.fillText("LEYENDA",lx,ly);ly+=26*t;
 for(const[ic,n]of[["heroe","Vosotros"],["estandarte","Misión principal"],["templo","Lo que viene después"],["encargo","Encargos del Filo"],["cofre","Cofres descubiertos"],["heraldo","Llamada del Heraldo"],["salida","Salida"]]){
  g.fillStyle=PAPEL;g.beginPath();g.arc(lx+10*t,ly-5*t,13*t,0,7);g.fill();icono(g,ic,lx+10*t,ly-4*t,.9*t);g.font=Math.round(14*t)+"px Georgia,serif";g.fillStyle="#e9e3d3";g.fillText(n,lx+32*t,ly);ly+=34*t}
 g.font="italic "+Math.round(13*t)+"px Georgia,serif";g.fillStyle="#bdb5a3";g.fillText("M, Esc o un clic para volver",lx,ly+14*t)}

/* cada fotograma: se destapa la niebla y, uno de cada dos, se repinta el minimapa */
function cuadro(est){if(!est||!est.niebla||!mini)return;ultimo=est;if(est.fin){mini.hidden=true;return}descubre(est);if(!abierto&&(++cuenta&1))dibujaMini(est)}
function abre(est){if(!grande||!est||!est.niebla)return;ultimo=est;abierto=true;grande.hidden=false;dibujaGrande(est)}
function cierra(){abierto=false;if(grande)grande.hidden=true}
function ajusta(){if(abierto&&ultimo)dibujaGrande(ultimo)}
function oculta(){cierra();if(mini)mini.hidden=true}
return{inicia,cuadro,abre,cierra,ajusta,oculta,abierto:()=>abierto};
})();
