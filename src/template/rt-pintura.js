/* MOTOR EN TIEMPO REAL · PINTURA (fase 9a, 2026-12-04). Estado y decisiones: docs/motor-tiempo-real-estado.md.
   El juego visto con la CÁMARA INCLINADA y pintado con imágenes: nada de figuras ni decorado dibujados por código (decisión de Nacho).
   Todo sale de Pollinations, en tinta china, y está en src/img/rt/ (NO va incrustado en la página: se carga al entrar en la expedición).
   Si alguna imagen no carga, RTP.listo() nunca da verdadero y rt-dibujo.js sigue pintando como antes (cenital, por código).
   SOLO LEE el estado del juego; la lógica (movimiento, colisiones, alcances) no cambia: el suelo sigue siendo plano, solo se pinta aplastado.

   CÁMARA: el suelo se aplasta en vertical (KY). Lo que está en el suelo (baldosas, círculos, manchas) se pinta con esa deformación;
   lo que se levanta (figuras, muros, piezas) se pinta derecho, apoyado en su punto del suelo, y de atrás hacia delante.
   SOMBRAS: la luz viene de delante y de la izquierda; cada figura y cada pieza echa su silueta hacia atrás y a la derecha (LUZ).

   HOJAS DE FOTOGRAMAS (celdas de 150 x 264; filas: lado, frente, espalda, diagonal de frente, diagonal de espaldas; las que miran a la izquierda se reflejan):
     heroes/<id>.png  (2026-12-09) los doce héroes dibujados por Nacho, uno por clase y por hoja: 23 columnas x 2 filas de 390 x 264, apoyo en x=165 (el forjado, 500 y 205), solo de lado
                      (los monta tools/heroes-hojas.py; disposición, más abajo, en «LOS DIEZ HÉROES»). Con su proyectil (<id>-proy.png) y su impacto (<id>-imp.png).
                      Sustituyen al brujo de los Elfos oscuros (Pollinations) y al primer paladín: sus hojas se borraron el 2026-12-09 (están en el historial de git).
     borrado-hoja.png  8 columnas: 0 reposo · 1-4 avanzar · 5-7 zarpazo. Es el Errante; el Acechador y el Capataz usan la misma figura a otro tamaño.
     borrado-fin.png   8 celdas en una fila: el Borrado se ennegrece, se encoge en una bola y se funde en el suelo.
   mancha.png: 5 pasos de 300 x 300 de la mancha de tinta de los avisos del Heraldo. suelo-a…a4.jpg: las cuatro baldosas de papel frío.
   piezas/: decorado y objetos de misión, ya recortados y con su sombra de suelo.
   El Heraldo sigue con su figura por código (rt-dibujo.js) hasta que se pinte.
   API: RTP.listo() · RTP.pinta(est,alfa,X), con X = lo que le presta rt-dibujo.js (lienzo, medidas y sus funciones de marcas y números). */
const RTP=(()=>{
const KY=.62,FPS=8,   /* fotogramas por segundo de todas las animaciones (Nacho, 2026-12-07: 8, que es como dibujó al paladín; antes 12 y después 6) */TAU=Math.PI*2,DIR="img/rt/",CW=150,CH=264,TINTA="#1d150e";
const LUZ={dx:.62,dy:.4,tono:"#161c27",alfa:.34}
/* 9d · ACCESIBILIDAD (2026-12-05). dalt: el rojo de las marcas importantes pasa a azul intenso y llevan doble cerco.
   contraste: cercos más gruesos y opacos. quieto: sin latidos ni destello de daño. Lo pone expedicion.js con RTP.opciones(). */
const OPC={dalt:0,contraste:0,quieto:0,figura:"paladin"};   /* figura: cuál de los diez héroes se pinta (FIG, más abajo); lo pone expedicion.js con RTP.figura(héroe) */
const ROJO=()=>OPC.dalt?"#1f5fa8":"#8a1c12";
/* tamaños, en unidades de mundo */
const MARGEN=[60,150];   /* cuánto se asoma la cámara por arriba y por abajo del mapa, en unidades de mundo */
const TAM={heroe:84,borrado:88,heraldo:196,cofre:58,estandarte:92,salida:176,fragmento:36,casa:1.5};
const ENC={cajon:["cajon",56],gato:["gato",42],sinfirma:["marca",52],hongos:["hongos",46],faroles:["farol",70],pesas:["pesa",42],
 /* 2026-12-06: encargos rehechos y nuevos (piezas de assets/pruebas/de3, en ENCARGO). Si alguna no carga se ve «fragmento» o «marca». */
 red:["red",60],huesped:["llave",36],carga:["caja",54],aceite:["brasero",58],nombres:["lapida-nombre",56],banderines:["banderin",62],rastro:["pisada",44],
 bodega:["trampilla",86],campana:["campana",80],desertor:["desertor",70],paga:["arcon",72],cobro:["baul",64],pozo:["saco-sal",50],vigia:["senal",90],mensajero:["mojon",56]};   /* encargo -> pieza y ancho */
const ENCARGO=["trampilla","red","llave","campana","caja","desertor","arcon","brasero","baul","lapida-nombre","saco-sal","banderin","senal","mojon","pisada"];
const hay=(k,res)=>I[k]?k:res;   /* la pieza, o la de reserva si aún no está pintada */
/* DECORADO QUE EL MAPA PIDE POR SU NOMBRE (2026-12-04): un obstáculo con "pieza":"pozo" se pinta con esa imagen. Cada una: [ancho en radios del obstáculo, pie].
   «pie» = a qué altura de la imagen cae el punto de apoyo (las piezas tumbadas, como la losa, se apoyan más cerca de su centro). Las casas nuevas
   (casa-teja, casa-entramado, cobertizo) van como las otras: un muro con el nombre de la pieza de quinto dato. */
const DECO={"columna-estriada":[2.7,.88],"columna-hiedra":[2.8,.88],"columna-tumbada":[3.7,.7],pedestal:[3,.8],"muro-derruido":[4.2,.75],empalizada:[3.5,.82],verja:[3.9,.82],
 penasco:[2.7,.88],losa:[3.6,.62],escombros:[3.5,.7],"roca-musgo":[3.1,.8],menhir:[2.6,.9],torreon:[3.4,.86],pozo:[3.2,.8],carro:[3.7,.75],altar:[3.4,.75],estatua:[2.9,.9],
 hoguera:[3.4,.62],barriles:[3.5,.8],lapidas:[3.3,.82],
 /* 2026-12-06: entorno con color para los barrios (Nacho). Los árboles chocan solo por el tronco: la copa se pinta mucho más ancha que su radio */
 "arbol-seco":[8.5,.9],"arbol-otono":[8.5,.92],pino:[8,.95],arbusto:[3.6,.8],matorral:[3.8,.78],tocon:[3.4,.75],juncos:[4.2,.85],
 puesto:[4.2,.82],heno:[3.4,.8],lena:[3.8,.72],tinajas:[3.6,.78],abrevadero:[3.8,.75],espantapajaros:[4.6,.93],tienda:[4.4,.85],armero:[3.4,.9],
 catapulta:[4.2,.82],cripta:[4,.85],fuente:[3.4,.75],"farol-piedra":[3.4,.92],cristales:[3.8,.78],carreta:[4.2,.8],
 /* 2026-12-07: piezas grandes, cada una casi un bloque entero (Nacho las aprobó todas en la maqueta assets/borradores/maqueta-terreno/) */
 molino:[3.5,.9],herreria:[4.4,.86],capilla:[3.5,.9],"carro-volcado":[4.2,.84],"arbol-retorcido":[9.3,.93],sauce:[5.8,.9],mausoleo:[3.9,.9],
 atalaya:[4.3,.95],obelisco:[5,.93],"arco-hiedra":[4.6,.9],santuario:[4.4,.88],alquimista:[4.4,.9],barricada:[4.3,.86],noria:[3.9,.88],
 "cabeza-gigante":[4.3,.84],sarcofago:[4.4,.86],granero:[3.8,.88],campamento:[4,.84],
 /* 2026-12-11, la Brecha: piezas que ya existían y que su patio pide por su nombre (antes solo salían como objeto de encargo o al azar) */
 brasero:[2.25,.88],campana:[2.85,.88],estandarte:[4.6,.88],rocas:[2.9,.88],"columna-rota":[4.2,.88],
 /* 2026-12-12, la campaña: el pueblo sin nombre y lo verde (Nacho las eligió en assets/borradores/maqueta-campana/). Las de tres versiones, abajo (VARIAS) */
 "pozo-pueblo":[3.4,.85],cerca:[4.6,.8]};
const VARIAS={pajar:[4.4,.88],taller:[4.6,.86],"huerto-pueblo":[4.6,.8],tendedero:[4.6,.86],"arbol-frondoso":[8.5,.92],"roble-verde":[9,.93],seto:[3.8,.8],flores:[4.4,.75],"roca-musgo-verde":[3.2,.8],
 /* misión 2, el bosque de Eryn (las eligió Nacho; las tres versiones de cada una). El tótem, como columna: choca por su pie */
 "arbol-grande":[9.5,.93],"arbol-grande-musgo":[9.5,.93],raices:[4.4,.82],helechos:[4.2,.8],"tronco-caido":[4.6,.78],"totem-culto":[3.4,.95],"estandarte-culto":[4,.9],
 "campamento-cartografos":[5.4,.84],"corazon-raiz":[2.4,.8],"raices-brotan":[4.4,.7]};   /* las dos últimas no son decorado: las pinta el portador (abajo) */
for(const k in VARIAS)for(const n of[1,2,3])DECO[k+"-"+n]=VARIAS[k];
const CASAS_PUEBLO=["casa-adobe","casa-paja","casa-dos-plantas"].flatMap(k=>[1,2,3].map(n=>k+"-"+n)).concat("casa-abierta");
const PIEZAS=["muro-h","muro-v","columna","columna-rota","roca","rocas","cofre-cerrado","cofre-abierto","estandarte","mastil","salida","fragmento","casa-madera","casa-piedra","cajon","hongos","farol","pesa","gato","marca","circulo",
 "casa-teja","casa-entramado","cobertizo"].concat(Object.keys(DECO),ENCARGO,CASAS_PUEBLO).filter((p,i,A)=>A.indexOf(p)===i);   /* sin repetidos */
/* LA CAMPAÑA (2026-12-12): piezas de los objetivos nuevos y del pueblo. Se piden aparte y, si aún no están pintadas (Tarea 2 del plan: Nacho las elige
   antes), no pasa nada: se pinta la de reserva (hay). OBJ_P: ancho de cada una y su reserva. */
const HOJAS_E=["portador-hoja","cartografo-hoja","bestia-raiz-hoja"],
 /* hojas con su propia rejilla (tools/monta-combate.py), mirando a la izquierda: celda, punto de apoyo y cuánto mide la figura en la hoja */
 HOJA_M={"tirador-hoja":{cw:400,ch:528,x:235,y:514,alto:418},"heraldo-hoja":{cw:560,ch:500,x:310,y:484,alto:393,fila:9},...RTPE.HOJAS,...RTPA.HOJAS,...RTPPT.HOJAS},   /* las de los tres nuevos: rt-pintura-especiales.js */
 ESQ_FIG=["paladin","orco","enana","saurio","elfa","rata","druida","mago","demonio","brujo","cuervo","forjado"];   /* hojas de enemigo de la misión 2: si faltan, la del Borrado */
const OPCIONALES=["muneca","zapato","carta-perdida","hoguera-aviso","hoguera-viva","carro-supervivientes","diario","diario-campo","relicario"];
const OBJ_P={"diario-campo":[48,"diario"],campamento:[150,"campamento"],muneca:[44,"fragmento"],zapato:[38,"fragmento"],"carta-perdida":[40,"fragmento"],farol:[70,"fragmento"],diario:[46,"cajon"],
 "hoguera-aviso":[72,"hoguera"],"hoguera-viva":[78,"hoguera"],atalaya:[170,"marca"],"carro-supervivientes":[180,"carro-volcado"]};
const I={},SIL={};let error="",estado=0,faltan=0,sup=null,claro=null,c=null,ojo=null,F=0;   /* estado: 0 sin pedir, 1 cargando, 2 listo, 3 falló */
const lienzo=(w,h)=>{const o=document.createElement("canvas");o.width=w;o.height=h;return o};
/* MEMORIA EN LOS TELÉFONOS (2026-12-27, a petición de Nacho: «en teléfonos me está dando problemas»). Medido: a los 14 s de abrir el juego, sin salir del
   mapa, había en memoria 247 láminas (319 MB descomprimidas) y 190 copias teñidas de sombra del mismo tamaño (252 MB): 571 MB. Un teléfono no lo aguanta
   (Safari corta los lienzos al pasar de unos 250-400 MB; en Android el sistema cierra la pestaña o la recarga). Tres cambios:
   1 · la copia teñida de una lámina (su sombra, su destello) se guarda a la mitad de tamaño, ESC_S: es una mancha de un solo color y a la vista da igual,
       y ocupa la cuarta parte. di() ajusta el recorte. Los muros, enteros (se pintan a trozos y son pequeños);
   2 · ya no se trae todo «sin prisa» por detrás: solo lo que usa el mapa (prepara) y lo que se pida al ir a pintarlo (esta). Al abrir el juego solo se
       adelanta la descarga, no la memoria (adelanta);
   3 · al preparar otro mapa se suelta lo que ese mapa no usa (suelta). */
const ESC_S=.5,escS=k=>/^muro-[hv]$/.test(k)?1:ESC_S;
function tenida(im,color,s){s=s||1;const o=lienzo(Math.max(1,Math.round(im.naturalWidth*s)),Math.max(1,Math.round(im.naturalHeight*s))),g=o.getContext("2d");g.drawImage(im,0,0,o.width,o.height);g.globalCompositeOperation="source-in";g.fillStyle=color;g.fillRect(0,0,o.width,o.height);o.esc=s;return o}
/* un recorte de una lámina o de una de sus copias teñidas, que van a otra escala (o.esc) */
function di(o,sx,sy,sw,sh,dx,dy,dw,dh){const s=o.esc||1;c.drawImage(o,sx*s,sy*s,sw*s,sh*s,dx,dy,dw,dh)}
/* CARGA (rehecha el 2026-12-26). Antes se pedían las 180 láminas (50 MB) antes de pintar la primera y, mientras tanto, se jugaba con los dibujos de reserva.
   Ahora: (a) cada lámina se pide en su copia ligera .webp y, si falta, en el original (tools/optimiza-imagenes.py); (b) solo se espera a las que usa el
   mapa (prepara); el resto se trae después, sin prisa; (c) expedicion.js no deja empezar hasta que listo() es verdad y enseña cuánto falta (carga).
   PED[k]: 1 pidiéndose · 2 lista · 3 no hay. NEC = las que hacen falta ahora mismo. */
const PED={},COLA=[];let NEC=[],volando=0,sinPrisa=[];
const RUTA_DE={"fig-paladin":"heroes/paladin.png","figp-paladin":"heroes/paladin-proy.png","figi-paladin":"heroes/paladin-imp.png",borrado:"borrado-hoja.png",fin:"borrado-fin.png",mancha:"mancha.png",
 s0:"suelo-a.jpg",s1:"suelo-a2.jpg",s2:"suelo-a3.jpg",s3:"suelo-a4.jpg",olvido:"olvido.jpg",esquiva:"heroes/esquiva.png",tajo:"ef-tajo.png",estallido:"ef-estallido.png",bruma:"ef-bruma.png"};
const CLAVES=Object.keys(RUTA_DE).filter(k=>k!=="olvido"),IMPRES=["fig-paladin","borrado","fin","mancha","s0","s1","s2","s3"];   /* sin estas no se puede pintar: se cae a los dibujos de reserva */
const rutaDe=k=>{const f=/^fig([pi]?)-(.+)$/.exec(k);return RUTA_DE[k]||(f?"heroes/"+f[2]+({p:"-proy",i:"-imp"}[f[1]]||"")+".png":k.startsWith("su-")?"suelos/"+k.slice(3)+".jpg":k.endsWith("-hoja")?k+".png":"piezas/"+k+".png")};
const conSombraDe=k=>!/^(su-|s\d$|fig[pi]-|fin$|mancha$|olvido$|tajo$|estallido$|bruma$|circulo$)/.test(k);
function trae(k,prisa){if(PED[k]){const i=prisa&&PED[k]===1?COLA.indexOf(k):-1;if(i>0){COLA.splice(i,1);COLA.unshift(k)}return}   /* si ya esperaba turno y ahora corre prisa, pasa delante */
 PED[k]=1;prisa?COLA.unshift(k):COLA.push(k);bombea()}
function bombea(){while(volando<6&&COLA.length){const k=COLA.shift(),base=DIR+rutaDe(k),L=[base.replace(/\.(png|jpg)$/,".webp"),base,base+"?r=1",base+"?r=2"];volando++;let n=0,reloj=0,ya=false;
  const acaba=im=>{if(ya)return;ya=true;clearTimeout(reloj);volando--;if(im){I[k]=im;NV++;try{if(conSombraDe(k))SIL[k]=tenida(im,LUZ.tono,escS(k));PED[k]=2}catch(e){delete I[k];PED[k]=3}}else{PED[k]=3;if(IMPRES.includes(k)){estado=3;error="no carga "+base}}mira();bombea()};
  const va=()=>{const im=new Image();clearTimeout(reloj);reloj=setTimeout(otra,9000);function otra(){im.onload=im.onerror=null;if(ya)return;if(++n<L.length)setTimeout(va,120*n);else acaba(null)}im.onload=()=>acaba(im);im.onerror=otra;im.src=L[n]};va()}}
/* ¿están ya las que hacen falta? Entonces se monta el suelo y se puede pintar; después, a por el resto */
function mira(){if(estado!==1||NEC.some(k=>PED[k]===1))return;try{if(!claro)claro=tenida(I.borrado,"#e6e9ec",ESC_S);if(!sup)sup=hazSuelo();estado=2}catch(e){estado=3;error=String(e);return}
 const L=sinPrisa;sinPrisa=[];L.forEach(k=>trae(k))}
/* ¿está la lámina k, con su sombra? Si no, se pide ahora (llegará en un momento) y mientras tanto no se pinta */
const esta=k=>I[k]&&SIL[k]?true:(trae(k,true),false);
/* se suelta lo que el mapa que se prepara no usa: las láminas, sus sombras y sus destellos. Lo de siempre (CLAVES) y la figura del héroe van en NEC */
function suelta(){const S=new Set(NEC);for(const k of Object.keys(I))if(!S.has(k)){delete I[k];delete SIL[k];delete CLARO[k];delete PED[k]}
 for(const n of Object.keys(BLQ))if(!S.has("su-"+n+"-1"))delete BLQ[n];NV++;for(const k of Object.keys(PED))if(PED[k]===3&&!S.has(k))delete PED[k]}
/* las que usa un mapa: casas, decorado, suelos, objetivos, cofres, enemigos y jefe. Sin mapa, solo las de siempre */
function deMapa(m,op){const S=new Set(CLAVES),pon=k=>k&&k!=="-"&&S.add(k);["muro-h","muro-v","columna","columna-rota","roca","rocas","cofre-cerrado","cofre-abierto","salida","fragmento","marca"].forEach(pon);
 if(m){for(const w of m.muros||[])pon(w[4]);for(const o of m.obstaculos||[])pon(o.pieza);const Z=m.suelo;if(Z)Z.tipos.forEach((n,i)=>{if(Z.c.includes(i)){pon("su-"+n+"-1");pon("su-"+n+"-2")}});
  for(const o of m.objetivos||[]){if(o.asp==="estandarte"){pon(o.piezaE||"estandarte");pon("mastil")}for(const p of[o.pieza,o.piezaHecha].concat(o.piezas||[]))if(p){pon(OBJ_P[p]?p:null);pon(OBJ_P[p]&&OBJ_P[p][1])}}
  for(const k in m.encargos||{})if(ENC[k])pon(ENC[k][0]);const t=JSON.stringify([m.oleadas,m.guardias,m.objetivos,m.apariciones,m.portador]);
  for(const h of HOJAS_E)if(t.includes('"'+h.slice(0,-5)+'"'))pon(h);if(m.portador){pon("portador-hoja");pon("relicario")}if(m.olvido)pon("olvido");if(m.aldea)RTPA.PIEZAS.forEach(pon);if(m.patrulla)RTPPT.PIEZAS.forEach(pon);
  if(m.jefe||m.brecha){if(RTR.HERALDO_PINTADO)pon("heraldo-hoja");pon("circulo")}if(op&&op.nuevo)pon("tirador-hoja");for(const k of op&&op.trio||[])pon(k+"-hoja")}
 return[...S]}
/* op.aliado: la figura de quien acompaña (Orwen), para que no se suelte entre zona y zona */
function prepara(m,op){NEC=deMapa(m,op);if(m){for(const id of[OPC.figura].concat(op&&op.aliado?["orwen"]:[]))for(const q of["fig-","figp-","figi-"])if(!NEC.includes(q+id))NEC.push(q+id);suelta()}
 sinPrisa=[];if(estado!==3)estado=1;for(const k of NEC.slice().reverse())trae(k,true);mira();return estado===2}
/* al entrar en el pueblo se adelanta LA DESCARGA de lo de siempre y de las figuras de la compañía, para que la primera salida espere menos; no se
   descomprime ni se guarda nada (antes se cargaban aquí las 247 láminas con sus sombras). Con «ahorro de datos» en el navegador, ni eso */
let calentado=false;
function adelanta(heroes){if(calentado)return;calentado=true;const poco=navigator.connection&&navigator.connection.saveData;if(poco||typeof fetch!=="function")return;
 const L=deMapa(null).concat([...new Set((heroes||[]).map(figDe))].flatMap(f=>["fig-","figp-","figi-"].map(q=>q+f)));let i=0;
 const sig=()=>{while(i<L.length&&PED[L[i]])i++;if(i>=L.length)return;const k=L[i++];fetch((DIR+rutaDe(k)).replace(/\.(png|jpg)$/,".webp")).then(r=>r.ok?r.arrayBuffer():null).catch(()=>{}).then(()=>setTimeout(sig,40))};sig();sig()}
const carga=()=>{const n=NEC.length;return estado===2?1:n?NEC.filter(k=>PED[k]>1).length/n:0};
function listo(){if(estado===0)prepara(null);return estado===2}

/* ---------- suelo: cuatro baldosas de papel frío, mezcladas ---------- */
/* En cada bloque de 2 x 2 entran las cuatro, en un orden distinto; cada una va girada 0, 90, 180 o 270 grados y a veces volteada, y se pinta un poco más
   grande que su casilla con el borde difuminado, para que se funda con las vecinas. El resultado es un bloque de N x N baldosas que se repite sin costura. */
const hz=n=>{n=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);n^=n>>>13;n=Math.imul(n,0xc2b2ae35);n^=n>>>16;return(n>>>0)/4294967296};
const ORD=[[0,1,2,3],[1,3,0,2],[2,0,3,1],[3,2,1,0],[0,2,1,3],[3,1,2,0]],SN=6,ST=256,SW=340;   /* SW: lado de una baldosa en el mundo */
function hazSuelo(){const m=Math.round(ST*.22),S=ST+m*2,o=lienzo(ST*SN,ST*SN),g=o.getContext("2d");g.fillStyle="#c9d3d9";g.fillRect(0,0,o.width,o.height);
 const B=[I.s0,I.s1,I.s2,I.s3].map(im=>{const b=lienzo(S,S),q=b.getContext("2d");q.drawImage(im,0,0,S,S);q.globalCompositeOperation="destination-in";
  for(const[x0,y0,x1,y1]of[[0,0,m,0],[S,0,S-m,0],[0,0,0,m],[0,S,0,S-m]]){const gr=q.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,1)");q.fillStyle=gr;q.fillRect(0,0,S,S)}return b});
 for(let pas=0;pas<2;pas++)for(let j=-1;j<=SN;j++)for(let i=-1;i<=SN;i++){if(((i+j)&1)!==pas)continue;const a=((i%SN)+SN)%SN,b=((j%SN)+SN)%SN;
  const k=ORD[Math.floor(hz((a>>1)*31+(b>>1)*57+7)*6)][(a&1)+(b&1)*2],r=Math.floor(hz(a*13+b*29+3)*4),v=hz(a*7+b*11+5)<.5;
  g.save();g.translate(i*ST+ST/2,j*ST+ST/2);g.rotate(r*Math.PI/2);if(v)g.scale(-1,1);g.drawImage(B[k],-ST/2-m,-ST/2-m);g.restore()}
 return o}

/* ---------- lo que se levanta del suelo ---------- */
const seVe=(x,y,m)=>x>ojo.x0-m&&x<ojo.x0+ojo.vw+m&&y>ojo.y0-m&&y<ojo.y0+ojo.vh+m;
/* una imagen con su sombra: primero la silueta tumbada hacia atrás y a la derecha, después la imagen. (x,y) = punto del suelo, ya en pantalla */
function conSombra(x,y,pinta,alfa){c.save();c.translate(x,y);c.transform(1,0,-LUZ.dx,LUZ.dy,0,0);c.translate(-x,-y);c.globalAlpha=LUZ.alfa*(alfa==null?1:alfa);pinta(SIL);c.restore();
 if(alfa!=null&&alfa<1){c.save();c.globalAlpha=alfa;pinta(I);c.restore()}else pinta(I)}
/* esp: reflejada · alfa: medio transparente */
function pieza(k,x,y,ancho,pie,esp,alfa){const im=I[k];if(!im||!SIL[k]){trae(k,true);return}const w=ancho,h=w*im.naturalHeight/im.naturalWidth;conSombra(x,y,D=>{if(esp){c.save();c.translate(x,0);c.scale(-1,1);c.drawImage(D[k],-w/2,y-h*(pie||.88),w,h);c.restore()}else c.drawImage(D[k],x-w/2,y-h*(pie||.88),w,h)},alfa)}
/* una celda de una hoja de fotogramas; «esp» = reflejada */
function celda(hoja,col,fila,x,y,alto,esp,alfa,destello){const k=alto/(CH*.8),w=CW*k,al=CH*k,pon=D=>{c.save();c.translate(x,y);if(esp)c.scale(-1,1);di(D[hoja],col*CW,fila*CH,CW,CH,-w/2,-al*.93,w,al);c.restore()};
 conSombra(x,y,pon,alfa);if(destello>0){c.save();c.globalAlpha=Math.min(.6,destello*4);c.translate(x,y);if(esp)c.scale(-1,1);di(claro,col*CW,fila*CH,CW,CH,-w/2,-al*.93,w,al);c.restore()}}
/* una celda de una hoja con rejilla propia (el tirador y el Heraldo). «claro»: la silueta clara del destello al recibir un golpe, hecha la primera vez */
const CLARO={};
function celdaM(hoja,col,x,y,alto,esp,alfa,destello,plana){const M=HOJA_M[hoja],k=alto/M.alto,pon=D=>{c.save();c.translate(x,y);if(esp)c.scale(-1,1);di(D[hoja],(M.fila?col%M.fila:col)*M.cw,M.fila?Math.floor(col/M.fila)*M.ch:0,M.cw,M.ch,-M.x*k,-M.y*k,M.cw*k,M.ch*k);c.restore()};
 if(plana){c.save();if(alfa!=null)c.globalAlpha=alfa;pon(I);c.restore()}else conSombra(x,y,pon,alfa);if(destello>0){if(!CLARO[hoja])CLARO[hoja]=tenida(I[hoja],"#e6e9ec",ESC_S);c.save();c.globalAlpha=Math.min(.6,destello*4);pon(CLARO);c.restore()}}
/* ocho direcciones (0 este, 1 sureste, 2 sur… en el sentido de las agujas) -> fila de la hoja y si va reflejada */
const FILA=[0,3,1,3,0,4,2,4],ESP=[1,1,0,0,0,0,0,1],dir8=a=>((Math.round(a/(Math.PI/4))%8)+8)%8;
/* LOS DOCE HÉROES DE NACHO (2026-12-09: diez y, el mismo día, el bardo y el guerrero; antes solo el paladín, 2026-12-07, y el brujo de los Elfos oscuros, 2026-12-04).
   Hojas en img/rt/heroes/<id>.png, las monta tools/heroes-hojas.py (allí está la disposición). Solo vista de lado: mira a la derecha o a la izquierda
   según hacia dónde apunte (recto arriba o abajo conserva el lado que traía). Todos a la misma escala que el paladín (k), así que el orco sale más
   grande y la enana más baja, como están dibujados. A 8 por segundo:
   · quieto: los 4 de respiración, sostenidos 4, 3, 4 y 3 tiempos (como pide cada LEEME);   · andando: los 4 de la carrera;
   · cuerpo a cuerpo: del golpe se salta la guardia (es como el reposo) para que caiga antes y quepa en el ritmo de ataque (5 dibujos, 0,62 s);
   · a distancia parado: carga, salida, retroceso y recuperación (4 dibujos); corriendo: sus 4 dibujos de disparo en carrera, sin frenar.
   Las capas de efecto (fila 1) van encima y sin sombra. FIG = copia de img/rt/heroes/figuras.json: dist/car = [fotograma de salida, x desde el
   apoyo, y desde arriba de la celda]; proy e imp = [fotogramas, ancho, alto]; ef = qué animaciones llevan capa (c cuerpo, d distancia, r carrera). */
const FIG={
 paladin:{dist:[3,156,117],car:[2,61,105],ef:"dr",proy:[4,112,48],imp:[5,112,112]},
 orco:{dist:[3,142,100],car:[2,107,102],ef:"",proy:[8,80,80],imp:[4,80,80]},
 enana:{dist:[4,129,240],car:[2,29,240],ef:"dr",proy:[4,112,64],imp:[5,112,112],suelo:1},
 saurio:{dist:[3,141,97],car:[2,59,84],ef:"dr",proy:[4,112,48],imp:[5,112,112]},
 elfa:{dist:[3,68,106],car:[1,114,70],ef:"d",proy:[4,94,20],imp:[4,80,80]},
 rata:{dist:[3,130,109],car:[2,47,113],ef:"dr",proy:[8,56,56],imp:[4,80,80]},
 druida:{dist:[3,176,107],car:[2,112,56],ef:"dr",proy:[4,112,48],imp:[5,112,112]},
 mago:{dist:[3,91,101],car:[2,43,124],ef:"dr",proy:[8,48,48],imp:[5,112,112]},
 demonio:{dist:[3,110,106],car:[2,59,131],ef:"cdr",proy:[4,112,48],imp:[5,112,112]},
 brujo:{dist:[3,177,104],car:[2,90,72],ef:"dr",proy:[4,112,48],imp:[5,112,112]},
 /* 2026-12-09, «sprites ultimos.zip»: el bardo (hombre cuervo) y el guerrero (forjado). El forjado va en celdas más anchas (cw, ax): su espadón llega lejos */
 cuervo:{dist:[3,138,110],car:[2,70,78],ef:"dr",proy:[4,112,64],imp:[5,112,112]},
 forjado:{dist:[3,235,120],car:[2,84,117],ef:"dr",proy:[4,112,96],imp:[5,112,112],cw:500,ax:205},
 /* 2026-12-12: Orwen, la aliada de la misión 2 (tools/campana-hojas.py; solo cuerpo a cuerpo: lo de disparar copia a la elfa y no se usa) */
 orwen:{dist:[3,68,106],car:[1,114,70],ef:"",proy:[4,94,20],imp:[4,80,80]}};
/* qué figura lleva cada clase (los héroes guardan la suya en h.fig; esto vale para los que no la tienen) */
const FIG_CLASE={"Paladín":"paladin","Bárbaro":"orco","Clérigo":"enana","Monje":"saurio","Explorador":"elfa","Pícaro":"rata","Druida":"druida","Mago":"mago","Hechicero":"demonio","Brujo":"brujo","Bardo":"cuervo","Guerrero":"forjado"};
const figDe=h=>h&&FIG[h.fig]?h.fig:FIG_CLASE[h&&h.prof]||"paladin";
const HC_={cw:390,ax:165,k:1.16,cuerpo:[9,10,11,12,13],dist:[15,16,17,18],car:[19,20,21,22],rep:[0,0,0,0,1,1,1,2,2,2,2,3,3,3]};   /* rep: 4, 3, 4 y 3 tiempos */
/* la hoja de un héroe se pide al elegirlo (no todas al entrar: son casi 1 MB cada una); mientras llega, se pinta la del paladín, que siempre se carga */
function pideFig(id){for(const q of["fig-","figp-","figi-"])trae(q+id,true)}
const figLista=id=>I["fig-"+id]&&SIL["fig-"+id]&&I["figp-"+id]&&I["figi-"+id]?id:"paladin";
/* LA ZANCADA DE CADA HÉROE (2026-12-28, Nacho: «parece que patinan»). Cuántos píxeles de su hoja avanza el cuerpo de un dibujo del correr al
   siguiente para que el pie que acaba de pisar se quede donde pisó. Está MEDIDO en las hojas (dónde toca el suelo el pie en el dibujo de contacto
   y dónde en el siguiente). Antes todos llevaban el ritmo del paladín (62 px): a él le va bien, pero la clériga, el saurio o el bardo dan pasos
   la mitad de largos y recorrían el doble de lo que sus piernas decían. CAD_MAX: con el paso muy corto las piernas irían a más de 15 dibujos por
   segundo a toda carrera, que con cuatro dibujos es un parpadeo; ahí se queda en 15 y patina un poco (un quinto de lo de antes). */
const ZAN={paladin:64,demonio:65,forjado:70,rata:59,orco:47.5,mago:48,elfa:47,druida:43,brujo:43,cuervo:35,enana:32,saurio:32,orwen:50},CAD_MAX=15;
const zancadaDe=(id,esc)=>Math.max((ZAN[id]||62)*TAM.heroe*HC_.k/(CH*.8)*(esc||1),RTR.HEROE.vel/CAD_MAX);   /* unidades que avanza por cada dibujo */
/* idA: otra hoja (Orwen, la aliada); esc: su escala (pequeña) */
function figura(h,x,y,t,idA,esc){const id=idA||figLista(OPC.figura),an=h.anim,da=an?t-an.t:9,cx=Math.cos(an&&da<.6?an.ang:h.ang);if(cx>.25)h.dEsp=0;else if(cx<-.25)h.dEsp=1;
 if(!idA&&h.rueda>0&&I.esquiva){const j=ESQ_FIG.indexOf(id);if(j>=0){const k=TAM.heroe*HC_.k/(CH*.8),iz=h.rx<0,pon=D=>{c.save();c.translate(x,y);if(iz)c.scale(-1,1);di(D.esquiva,j*390,0,390,CH,-190*k,-247*k,390*k,CH*k);c.restore()};conSombra(x,y,pon,null);return}}
 const esp=h.dEsp||0,anda=h.mov>.25,RH=RTR.HEROE,zu=zancadaDe(id,esc),paso=Math.floor(h.fase/(RH.zancada*zu)),F=FIG[id],ef=F.ef;let col,capa=0;   /* zu: unidades por dibujo. h.fase crece RH.zancada por unidad recorrida */
 if(an&&an.q==="tajo"&&da<HC_.cuerpo.length/FPS){col=HC_.cuerpo[Math.floor(da*FPS)];capa=ef.includes("c")}
 else if(an&&an.q==="arco"&&anda&&da<HC_.car.length/FPS){col=HC_.car[Math.floor(da*FPS)];capa=ef.includes("r");h.dCorre=1}
 else if(an&&an.q==="arco"&&!anda&&da<HC_.dist.length/FPS){col=HC_.dist[Math.floor(da*FPS)];capa=ef.includes("d");h.dCorre=0}
 else if(anda)col=4+((paso%4)+4)%4;
 else col=HC_.rep[Math.floor(t*FPS)%HC_.rep.length];
 const cw=F.cw||HC_.cw,ax=F.ax||HC_.ax,k=TAM.heroe*HC_.k/(CH*.8)*(esc||1),w=cw*k,al=CH*k,hoja="fig-"+id,pon=(D,f)=>{c.save();c.translate(x,y);if(esp)c.scale(-1,1);di(D[hoja],col*cw,(f||0)*CH,cw,CH,-ax*k,-al*.93,w,al);c.restore()};
 conSombra(x,y,pon,h.dOculto?.4:null);if(capa)pon(I,1)}   /* dOculto: la elfa con el Manto umbrío, medio transparente */
/* los disparos del héroe: el proyectil de su hoja, en bucle; no se ve hasta que sale de la mano (o del arma). Donde acierta (desaparece con vida
   por delante) estalla el impacto. La altura de salida depende de si disparó parado o corriendo (se apunta al verlo la primera vez).
   Solo de pintura: los que se van se apuntan aquí, sin tocar el estado del juego. */
const PRO_V=new Map(),PRO_I=[];let proEst=null;
function disparos(est,alfa,t,py){const id=figLista(OPC.figura),F=FIG[id],k=TAM.heroe*HC_.k/(CH*.8),P=est.proy||[],[pn,pw,ph]=F.proy,[mn,mw,mh]=F.imp;
 if(proEst!==est){proEst=est;PRO_V.clear();PRO_I.length=0}
 for(const[q,o]of PRO_V)if(P.indexOf(q)<0){PRO_V.delete(q);if(q.vida>0)PRO_I.push({x:q.x,y:q.y,t,alto:o.alto})}
 for(const q of P){let o=PRO_V.get(q);if(!o){const b=est.heroe&&est.heroe.dCorre?F.car:F.dist;o={alto:(240-b[2])*k,boca:Math.max(20,b[1])*k*.7};PRO_V.set(q,o)}
  const x=q.px+(q.x-q.px)*alfa,y=q.py+(q.y-q.py)*alfa;if(!seVe(x,y,80)||Math.hypot(x-q.ox,y-q.oy)<o.boca)continue;
  const a=Math.atan2(Math.sin(q.ang)*KY,Math.cos(q.ang)),f=Math.floor(t*(pn>4?FPS*1.75:FPS))%pn,cx=pn>4?pw/2:pw*.79,cy=F.suelo?ph*.9:ph/2;
  c.save();c.translate(x,py(y)-o.alto);c.rotate(a);if(Math.cos(a)<0)c.scale(1,-1);
  const gr=q.grande?2.2:1;c.drawImage(I["figp-"+id],f*pw,0,pw,ph,-cx*k*gr,-cy*k*gr,pw*k*gr,ph*k*gr);c.restore()}   /* grande: el Proyectil de poder (demonio) */
 for(let i=PRO_I.length-1;i>=0;i--){const o=PRO_I[i],f=Math.floor((t-o.t)*FPS*1.5);if(f>=mn||f<0){PRO_I.splice(i,1);continue}   /* el estallido va vez y media más deprisa */
  if(seVe(o.x,o.y,90)){const s=mw*k*1.15;c.drawImage(I["figi-"+id],f*mw,0,mw,mh,o.x-s/2,py(o.y)-o.alto-(F.suelo?s*.3:s/2),s,s)}}}
/* BORRADOS (2026-12-05: «parecen convulsionar»). Tres arreglos, solo de dibujo (no cambian la lógica):
   1) andar o estar quieto con margen: la velocidad se suaviza y hace falta pasar de 30 para echar a andar y bajar de 12 para pararse;
      antes bastaba un empujón del corro para alternar quieto/andando cada paso;
   2) la dirección (y el reflejo) solo cambia si el giro pasa 12° del límite entre dos direcciones;
   3) las piernas avanzan con la distancia recorrida (como el héroe): un dibujo cada 20 unidades por su tamaño, unos 6 por segundo para el Errante. */
const PE={celda:celdaM,hay:esta,pieza,im:k=>I[k]};   /* lo que se le presta a rt-pintura-especiales.js */
function borrado(b,x,y,t,est){const EMB=RTR.COMBATE.embDura,al=TAM.borrado*(b.esc||1);let col=0;
 if(est&&est.nuevo&&RTES.es(b.tipo)&&RTPE.figura(est,b,x,y,t,al,PE))return;
 /* por tiempo de juego (t), no por cada vez que se pinta: igual en una pantalla de 60 que de 144 Hz */
 const v=Math.hypot(b.x-b.px,b.y-b.py)*30,dt=b.dT==null?0:Math.max(0,Math.min(.2,t-b.dT));b.dT=t;
 if(b.dV==null){b.dV=v;b.dPaso=b.sem*7}else if(dt>0){b.dV+=(v-b.dV)*(1-Math.exp(-dt*8));b.dPaso+=v*dt/(20*(b.esc||1))}
 if(b.dAnda){if(b.dV<12)b.dAnda=0}else if(b.dV>30)b.dAnda=1;
 if(b.dDir==null)b.dDir=dir8(b.ang);else{let q=b.ang-b.dDir*Math.PI/4;q=Math.atan2(Math.sin(q),Math.cos(q));if(Math.abs(q)>Math.PI/8+.21)b.dDir=dir8(b.ang)}
 const d=b.dDir;
 if(b.tipo==="tirador"&&esta("tirador-hoja")){const mr=b.dDir;if(b.dEsp==null)b.dEsp=0;const cx=Math.cos(b.prep>0||b.emb>0?b.ang:mr*Math.PI/4);if(cx>.3)b.dEsp=1;else if(cx<-.3)b.dEsp=0;
  const cT=b.prep>0?5:b.emb>0?6:b.cd>1.9?7:b.dAnda?1+((Math.floor(b.dPaso)%4)+4)%4:0;celdaM("tirador-hoja",cT,x,y,al,b.dEsp,b.brote>0?Math.max(.05,1-b.brote):null,b.gol);return}
 if(b.emb>0)col=5+Math.min(2,Math.floor((1-b.emb/EMB)*3));
 else if(b.prep>0)col=5;   /* combate asistido: coge impulso mientras avisa */
 else if(b.dAnda)col=1+((Math.floor(b.dPaso)%4)+4)%4;
 celda(HOJAS_E.includes(b.tipo+"-hoja")&&esta(b.tipo+"-hoja")?b.tipo+"-hoja":"borrado",col,FILA[d],x,y,al,ESP[d],b.brote>0?Math.max(.05,1-b.brote):null,b.gol)}   /* misión 2: los enemigos nuevos, con su hoja si ya está pintada (rejilla del Errante) */
/* EL HERALDO (2026-12-26, segunda hoja: la que Nacho dio por buena). 27 celdas en filas de 9: 0-5 reposo · 6-13 anda · 14 prepara · 15 alza · 16 tensa · 17 baja ·
   18 siega · 19 remata · 20 recupera · 21-22 conjuro · 23-24 Silencio · 25-26 quebrado. La monta tools/heraldo/monta.py. Qué hace lo dicen sus avisos (rt-jefe.js)
   y cuánto les queda; si la hoja no está, se pinta el de reserva (rt-dibujo.js).
   PASO_H: lo que avanza en cada dibujo del andar (0,095 de su altura). Va por distancia y no por tiempo: así el pie apoyado no patina, vaya a la velocidad que vaya */
const PASO_H=.095*TAM.heraldo;
function colHeraldo(est,e,t){const B=est.jefe,A=B&&B.accion,av=A?(est.avisos||[]).find(a=>!a.de):null;if(av)e.dQue=av.que;
 if(e.roto>0)return(e.rotoDe||3)-e.roto<.22||e.roto<.2?25:26;
 if(av){const u=1-av.t/(av.dura||1);if(av.que==="hoz")return av.t<.07?17:u<.17?14:u<.34?15:16;if(av.que==="silencio")return u<.15?23:24;return u<.16?21:22}
 if(e.golpe>.5)return 18;
 if(A&&e.dQue==="hoz")return A.t>.15?19:20;if(e.golpe>0)return 19;
 if(A)return e.dQue==="silencio"?(A.t>.14?24:23):A.t>.1?22:21;
 return e.dV>14?6+Math.floor(e.dPaso/PASO_H)%8:Math.floor(t*4.5)%6}
function heraldoFig(est,e,x,y,t){const v=Math.hypot(e.x-e.px,e.y-e.py)*30,dt=e.dT==null?0:Math.max(0,Math.min(.2,t-e.dT));e.dT=t;e.dV=(e.dV||0)+(v-(e.dV||0))*(1-Math.exp(-dt*8));e.dPaso=(e.dPaso||0)+v*dt;
 const cx=Math.cos(e.ang);if(cx>.2)e.dEsp=1;else if(cx<-.2)e.dEsp=0;const col=e.dCol=colHeraldo(est,e,t);
 celdaM("heraldo-hoja",col,x,y,TAM.heraldo,e.dEsp||0,e.brote>0?Math.max(.05,1-e.brote):null,e.gol)}
/* MUROS. Tienen altura: se les ve la cara (dos hiladas) y, encima, el lomo. E = escala de muro-h (256 px de alto): con 0,49 un muro de 40 de grueso
   enseña el lomo justo de ese fondo. De muro-h: «cara» = lo que ocupa la cara de frente; «lomo» = la franja de arriba. */
const MU={e:.49,cara:.42,lomo:.2,ci:150,cd:618,margen:26};
/* muro de frente entre x0 y x1, con la base en «y» (ya en pantalla): punta izquierda, centro repetido (una vez del derecho y otra reflejado) y punta derecha */
function muroH(D,x0,x1,y){const im=D["muro-h"],e=MU.e,ph=256*e,top=y-ph*.88,L=x1-x0;let wl=MU.ci*e,wr=(768-MU.cd)*e;x0-=MU.margen*e;x1+=MU.margen*e;
 if(wl+wr>x1-x0){const w=(x1-x0)/2;c.drawImage(im,0,0,w/e,256,x0,top,w,ph);c.drawImage(im,768-w/e,0,w/e,256,x0+w,top,w,ph);return}
 c.drawImage(im,0,0,MU.ci,256,x0,top,wl,ph);let x=x0+wl,k=0;const fin=x1-wr,wm=(MU.cd-MU.ci)*e;
 while(x<fin-.5){const w=Math.min(wm,fin-x),sw=w/e;if(k%2){c.save();c.translate(x+w,top);c.scale(-1,1);c.drawImage(im,MU.cd-sw,0,sw,256,0,0,w,ph);c.restore()}else c.drawImage(im,MU.ci,0,sw,256,x,top,w,ph);x+=w;k++}
 c.drawImage(im,MU.cd,0,768-MU.cd,256,fin,top,wr,ph)}
/* muro de lado, de grueso «g», entre y0 e y1 (ya en pantalla): el lomo (muro-v) va levantado lo que mide la cara, y en la punta de abajo va la cara
   del muro de frente, estrechada (su punta izquierda y su punta derecha juntas) */
function muroV(D,x,y0,y1,g){const iv=D["muro-v"],ih=D["muro-h"],ph=256*MU.e,sube=ph*MU.cara,fondo=ph*MU.lomo,e=g/110,pw=206*e,ca=70,cb=400,ha=ca*e,hm=(cb-ca)*e,izq=x-pw/2,arr=y0-sube-fondo,fin=y1-sube-fondo*.4;
 c.drawImage(iv,0,0,206,ca,izq,arr,pw,ha);let y=arr+ha,k=0;
 while(y<fin-.5){const h=Math.min(hm,fin-y),sh=h/e;if(k%2){c.save();c.translate(izq,y+h);c.scale(1,-1);c.drawImage(iv,0,cb-sh,206,sh,0,0,pw,h);c.restore()}else c.drawImage(iv,0,ca,206,sh,izq,y,pw,h);y+=h;k++}
 const med=(g+8)/(2*MU.e),mw=med*MU.e,top=y1-ph*.88;c.drawImage(ih,MU.margen,0,med,256,x-mw,top,mw,ph);c.drawImage(ih,768-MU.margen-med,0,med,256,x,top,mw,ph)}

/* ---------- pinceladas (2026-12-26): efectos con tinta de verdad, de tools/monta-combate.py ---------- */
let TINTE=null;
/* devuelve true si la ha pintado; si la lámina no está, se queda el trazo de siempre (rt-dibujo.js) */
function pincelada(f){const p=1-Math.max(0,f.v);
 if(f.tipo==="tajo"&&I.tajo){if(f.fuerte&&!TINTE)TINTE=tenida(I.tajo,"#3c2a66");const r=f.r*(f.fuerte?1.34:1.12)*(.86+.2*Math.sqrt(p));c.save();c.translate(f.x,f.y);c.rotate(f.ang-(OPC.quieto?0:.75*(1-Math.min(1,p*2.6))));c.globalAlpha=Math.min(1,f.v*1.7)*(f.fuerte?.92:.68);
  c.drawImage(f.fuerte?TINTE:I.tajo,-r*1.02,-r,r*2,r*2);c.restore();return true}
 if(f.tipo==="estallido"&&I.estallido){const r=f.r*(.45+.75*Math.sqrt(p));c.save();c.translate(f.x,f.y);c.rotate((f.sem||0)*1.7);c.globalAlpha=Math.min(1,f.v*1.5)*.9;c.drawImage(I.estallido,-r,-r,r*2,r*2);c.restore();return true}
 return f.tipo==="estallido"}
/* el polvo que levanta la esquiva */
function polvo(f,py){if(!I.bruma)return;const p=1-Math.max(0,f.v),w=70+90*p,h=w*I.bruma.naturalHeight/I.bruma.naturalWidth;c.save();c.globalAlpha=f.v*.55;c.drawImage(I.bruma,f.x-w/2-(f.ux||0)*26*p,py(f.y)-h*.8,w,h);c.restore()}

/* ---------- lo que va pintado en el suelo ---------- */
const FR=[.15,.27,.78,.8,.85];   /* cuánto ocupa la tinta en cada uno de los cinco pasos de mancha.png */
/* aviso de un golpe del jefe: la mancha de tinta crece hasta llenar la forma (círculo, cono o raya). Coordenadas de mundo, con el suelo ya aplastado */
function aviso(a){const p=Math.min(.999,1-Math.max(0,a.t)/a.dura),n=Math.min(4,Math.floor(p*5)),q=Math.floor((p*5-n)*3)/3,v=n<4?FR[n]+(FR[n+1]-FR[n])*q:FR[4];
 const R=a.forma==="raya"?a.largo:a.r,r=R/FR[4]*(v/FR[n]);c.save();c.translate(a.x,a.y);
 c.beginPath();if(a.forma==="circulo")c.arc(0,0,R,0,TAU);else if(a.forma==="cono"){c.moveTo(0,0);c.arc(0,0,R,(a.ang||0)-a.medio,(a.ang||0)+a.medio);c.closePath()}
 else{c.rotate(a.ang||0);c.rect(0,-a.ancho/2,a.largo,a.ancho);c.rotate(-(a.ang||0))}
 c.save();c.strokeStyle=TINTA;c.globalAlpha=.45;c.lineWidth=2;c.setLineDash([7,8]);c.stroke();c.restore();c.clip();c.globalAlpha=.82;c.drawImage(I.mancha,n*300,0,300,300,-r,-r,r*2,r*2);c.restore()}
function elipse(x,y,r,color,alfa,g,raya){c.save();c.strokeStyle=color;c.globalAlpha=OPC.contraste?Math.max(alfa,.95):alfa;c.lineWidth=OPC.contraste?g*1.6:g;if(raya)c.setLineDash(raya);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.restore()}

/* flechas en el borde de la pantalla: una grande hacia el objetivo principal (o la salida) y otras pequeñas, rojas, hacia lo que se puede recoger */
function flechas(est,X){const O=est.obj;if(!O)return;const T=[];
 const pr=O.L.find(o=>o.mis==="principal"&&o.estado==="activo"&&o.d.x!=null);if(pr)T.push([pr.d.x,pr.d.y,1]);else if(O.salida&&O.salida.activa)T.push([O.salida.x,O.salida.y,1]);
 for(const o of O.L){if(o.estado!=="activo")continue;if(o.d.tipo==="recoger")o.d.puntos.forEach((p,i)=>{if(!o.cog[i])T.push([p[0],p[1],0])});
  else if(o.d.tipo==="marcados")for(const b of est.borrados)if(b.enc===o.id&&!b.muerto)T.push([b.x,b.y,0]);
  else if(o.mis==="encargo"&&o.d.x!=null)T.push([o.d.x,o.d.y,0])}
 if(est.jefe&&est.jefe.estado==="llamada")T.push([est.jefe.d.x,est.jefe.d.y,0]);
 if(est.corazon&&(est.corazon.estado==="portador"||est.corazon.estado==="suelo"))T.push([est.corazon.x,est.corazon.y,0]);   /* misión 2: el portador o el corazón en el suelo */
 if(est.aldea)T.push(...RTCM.flechas(est));if(est.patrulla)T.push(...RTPT.flechas(est));
 {const r=RTB.rastro(est);if(r)T.push([r[0],r[1],2])}   /* árbol · Rastreador: el cofre cerrado más cercano, en violeta */
 const k=X.esc*X.dpr,m=58*X.dpr,w=X.cv.width,h=X.cv.height;
 for(const q of T){if(seVe(q[0],q[1],-30))continue;
  const sx=(q[0]-ojo.x)*k,sy=(q[1]-ojo.y)*k*KY,f=Math.min((w/2-m)/Math.abs(sx||1e-6),(h/2-m)/Math.abs(sy||1e-6)),z=X.dpr*(q[2]===1?1.15:.7);
  c.save();c.translate(w/2+sx*f,h/2+sy*f);c.rotate(Math.atan2(sy,sx));c.scale(z,z);c.globalAlpha=q[2]===1?.9:.6;c.fillStyle=q[2]===2?"#5d3f8e":q[2]?TINTA:ROJO();
  c.beginPath();c.moveTo(20,0);c.quadraticCurveTo(2,-4,-12,-14);c.quadraticCurveTo(-5,0,-12,14);c.quadraticCurveTo(2,4,20,0);c.fill();
  c.strokeStyle="rgba(232,236,240,.85)";c.lineWidth=1.5;c.stroke();c.restore()}}

/* ---------- suelos por barrio de las zonas generadas (2026-12-06; Nacho: «que no sea todo tan gris») ----------
   Cada suelo tiene dos baldosas (img/rt/suelos/<suelo>-1.jpg y -2.jpg) que se mezclan como las del papel frío, giradas y con el borde difuminado,
   en un bloque de SN2 × SN2 que se repite. El mapa trae qué suelo lleva cada celda (mapa.suelo, de rt-generador.js); de cada suelo se hace una
   MÁSCARA a 24 px por celda, difuminada 10 px, para que los barrios se fundan unos con otros. Desde la versión 8 del generador cada zona tiene una sola ambientación (pocos suelos de claridad parecida). En cada fotograma solo se pintan los suelos que se ven. */
const SUELOS=["tierra","hierba","musgo","losas","adoquin","barro","ruptura",   /* 2026-12-07: diez más */
 "hojarasca","nieve","grava","tablas","ceniza","rastrojo","mosaico","cienaga","sillar-runas","charcos",
 "prado","prado-flores","trebol","mantillo"],SN2=4   /* 2026-12-12, la campaña: los prados de las zonas verdes (los eligió Nacho) */,ST2=192,BLQ={},MSK=new WeakMap();let CAPA=null;
function bloqueDe(n){if(BLQ[n])return BLQ[n];const L=[I["su-"+n+"-1"],I["su-"+n+"-2"]];if(!L[0]||!L[1])return null;
 const m=Math.round(ST2*.22),S=ST2+m*2,o=lienzo(ST2*SN2,ST2*SN2),g=o.getContext("2d");
 const B=L.map(im=>{const b=lienzo(S,S),q=b.getContext("2d");q.drawImage(im,0,0,S,S);q.globalCompositeOperation="destination-in";
  for(const[x0,y0,x1,y1]of[[0,0,m,0],[S,0,S-m,0],[0,0,0,m],[0,S,0,S-m]]){const gr=q.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,1)");q.fillStyle=gr;q.fillRect(0,0,S,S)}return b});
 /* primero una pasada lisa de la primera baldosa, para que no quede ningún hueco transparente entre las fundidas */
 for(let j=0;j<SN2;j++)for(let i=0;i<SN2;i++)g.drawImage(L[0],i*ST2,j*ST2,ST2,ST2);
 for(let pas=0;pas<2;pas++)for(let j=-1;j<=SN2;j++)for(let i=-1;i<=SN2;i++){if(((i+j)&1)!==pas)continue;const a=((i%SN2)+SN2)%SN2,b=((j%SN2)+SN2)%SN2;
  const k=Math.floor(hz(a*31+b*57+n.length*7)*2),r=Math.floor(hz(a*13+b*29+3)*4),v=hz(a*7+b*11+5)<.5;
  g.save();g.translate(i*ST2+ST2/2,j*ST2+ST2/2);g.rotate(r*Math.PI/2);if(v)g.scale(-1,1);g.drawImage(B[k],-ST2/2-m,-ST2/2-m);g.restore()}
 return BLQ[n]=o}
function mascaras(m){let R=MSK.get(m);if(R)return R;const S=m.suelo,px=24,w=S.cols*px,h=S.filas*px;R={};
 S.tipos.forEach((n,t)=>{if(!S.c.includes(t))return;const a=lienzo(w,h),g=a.getContext("2d");g.fillStyle="#fff";
  S.c.forEach((v,q)=>{if(v===t)g.fillRect((q%S.cols)*px-1,((q/S.cols)|0)*px-1,px+2,px+2)});
  const b=lienzo(w,h),q=b.getContext("2d");q.filter="blur(10px)";   /* 10 (antes 6, 2026-12-09): fronteras entre barrios más suaves */q.drawImage(a,0,0);R[n]=b});
 MSK.set(m,R);return R}
/* T: dónde se pinta (un contexto) · (W,H): su tamaño · (ox,oy): dónde cae en él el origen del mundo · [rx,ry,rw,rh]: el trozo (en sus píxeles) que se compone */
function suelos(T,m,k,ox,oy,W,H,rx,ry,rw,rh){const S=m.suelo,M=mascaras(m),vis=new Set(),C=S.celda,x0=(rx-ox)/k,y0=(ry-oy)/(k*KY),x1=(rx+rw-ox)/k,y1=(ry+rh-oy)/(k*KY);
 const c0=Math.max(0,Math.floor(x0/C)-1),c1=Math.min(S.cols-1,Math.floor(x1/C)+1),f0=Math.max(0,Math.floor(y0/C)-1),f1=Math.min(S.filas-1,Math.floor(y1/C)+1);
 for(let f=f0;f<=f1;f++)for(let q=c0;q<=c1;q++){const v=S.c[f*S.cols+q];if(v>=0)vis.add(S.tipos[v])}
 if(!vis.size)return;if(!CAPA||CAPA.width!==W||CAPA.height!==H)CAPA=lienzo(W,H);const g=CAPA.getContext("2d"),PW=SW*SN2;
 /* siempre en el mismo orden (el de la lista de suelos del mapa): donde dos barrios se funden, manda el mismo, se componga el trozo que se componga */
 for(const n of S.tipos){if(!vis.has(n))continue;const B=bloqueDe(n);if(!B||!M[n])continue;
  g.save();g.setTransform(1,0,0,1,0,0);g.beginPath();g.rect(rx,ry,rw,rh);g.clip();g.globalCompositeOperation="source-over";g.clearRect(rx,ry,rw,rh);g.setTransform(k,0,0,k*KY,ox,oy);
  for(let bx=Math.floor(x0/PW)*PW;bx<x1;bx+=PW)for(let by=Math.floor(y0/PW)*PW;by<y1;by+=PW)g.drawImage(B,bx,by,PW+.6,PW+.6);
  g.globalCompositeOperation="destination-in";g.drawImage(M[n],0,0,m.tam[0],m.tam[1]);g.restore();
  T.setTransform(1,0,0,1,0,0);T.drawImage(CAPA,rx,ry,rw,rh,rx,ry,rw,rh)}}
/* EL SUELO, GUARDADO (2026-12-27, rendimiento en teléfonos). El suelo no cambia: la baldosa de papel frío, los suelos de cada barrio con su máscara y
   los caminos. Antes se componía entero en cada fotograma: por cada suelo a la vista, llenar un lienzo del tamaño de la pantalla, recortarlo con su
   máscara y copiarlo (medido en una zona de la misión 1: unas diez pantallas de píxeles por fotograma solo en el suelo). Ahora vive compuesto en un
   lienzo algo mayor que la pantalla (MG de margen por cada lado) y en cada fotograma se copia el trozo que toca. Cuando la cámara se sale del
   margen, lo guardado se desliza y solo se compone la franja nueva (compon con su recorte); se rehace entero si cambian el mapa, el tamaño, la escala
   o las láminas cargadas (NV), o si la cámara salta. RTP.opciones({sueloEntero:true}) lo compone entero en cada fotograma, para comparar. */
const MG=192;let GS=null,NV=0;
function compon(g,m,k,OX,OY,W,H,rx,ry,rw,rh){if(rw<=0||rh<=0)return;const x0=(rx-OX)/k,y0=(ry-OY)/(k*KY),x1=(rx+rw-OX)/k,y1=(ry+rh-OY)/(k*KY),PW=SW*SN,tam=m.tam;
 g.save();g.setTransform(1,0,0,1,0,0);g.beginPath();g.rect(rx,ry,rw,rh);g.clip();g.globalCompositeOperation="source-over";g.fillStyle="#20242b";g.fillRect(rx,ry,rw,rh);
 g.setTransform(k,0,0,k*KY,OX,OY);for(let bx=Math.floor(x0/PW)*PW;bx<x1;bx+=PW)for(let by=Math.floor(y0/PW)*PW;by<y1;by+=PW)g.drawImage(sup,bx,by,PW+.6,PW+.6);
 if(m.suelo)suelos(g,m,k,OX,OY,W,H,rx,ry,rw,rh);
 if(m.caminos&&m.caminos.length){const R=caminos(m),q=R.s,a=Math.max(0,x0),b=Math.max(0,y0),d=Math.min(tam[0],x1),e=Math.min(tam[1],y1);g.setTransform(k,0,0,k*KY,OX,OY);
  if(d>a&&e>b)g.drawImage(R.cv,a*q,b*q,(d-a)*q,(e-b)*q,a,b,d-a,e-b)}
 g.restore()}
const GN={entero:0,franjas:0};   /* cuántas veces se ha compuesto el suelo entero y cuántas solo una franja (lo mira la prueba «movil») */
function sueloGuardado(m,k,ox,oy,cv){const W=cv.width+2*MG,H=cv.height+2*MG,OX=ox+MG,OY=oy+MG;
 if(!GS||OPC.sueloEntero||GS.m!==m||GS.k!==k||GS.nv!==NV||GS.cv.width!==W||GS.cv.height!==H||Math.abs(ox-GS.ox)>=W-MG||Math.abs(oy-GS.oy)>=H-MG){
  GN.entero++;const o=GS&&GS.cv.width===W&&GS.cv.height===H?GS.cv:lienzo(W,H);compon(o.getContext("2d"),m,k,OX,OY,W,H,0,0,W,H);GS={cv:o,m,k,ox,oy,nv:NV}}
 else if(Math.abs(ox-GS.ox)>MG||Math.abs(oy-GS.oy)>MG){
  /* se desliza lo guardado y se compone solo lo que asoma: una franja de lado y otra de arriba o de abajo */
  GN.franjas++;const g=GS.cv.getContext("2d"),sx=ox-GS.ox,sy=oy-GS.oy;g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="copy";g.drawImage(GS.cv,sx,sy);g.restore();
  if(sx>0)compon(g,m,k,OX,OY,W,H,0,0,sx,H);else if(sx<0)compon(g,m,k,OX,OY,W,H,W+sx,0,-sx,H);
  if(sy>0)compon(g,m,k,OX,OY,W,H,0,0,W,sy);else if(sy<0)compon(g,m,k,OX,OY,W,H,0,H+sy,W,-sy);
  GS.ox=ox;GS.oy=oy}
 c.setTransform(1,0,0,1,0,0);c.drawImage(GS.cv,ox-GS.ox-MG,oy-GS.oy-MG)}

/* ---------- caminos de las zonas generadas (2026-12-06) ----------
   Se pintan una vez por mapa en un lienzo a un cuarto de tamaño: aguada de tierra gris con el borde más oscuro, una pasada más clara por
   el centro (lo pisado) y motas de grava. Después se copia en cada fotograma solo el trozo que se ve. */
const CAM=new WeakMap();
function caminos(m){let R=CAM.get(m);if(R)return R;const s=Math.min(.25,3000/Math.max(m.tam[0],m.tam[1])),cv=   /* 1/4, o menos en mapas muy grandes (30 × 20: 1/4,8) */lienzo(Math.ceil(m.tam[0]*s),Math.ceil(m.tam[1]*s)),g=cv.getContext("2d");
 g.scale(s,s);g.lineCap=g.lineJoin="round";
 const traza=(p,dx,dy)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0]+dx,q[1]+dy):g.moveTo(q[0]+dx,q[1]+dy))};
 for(const cm of m.caminos){const w=cm.w||150;
  g.filter="blur(8px)";g.strokeStyle="rgba(96,90,82,.22)";g.lineWidth=w*1.12;traza(cm.p,0,0);g.stroke();
  g.filter="blur(3px)";g.strokeStyle="rgba(128,118,104,.22)";g.lineWidth=w*.86;traza(cm.p,5,-3);g.stroke();
  g.strokeStyle="rgba(226,222,212,.20)";g.lineWidth=w*.36;traza(cm.p,-4,2);g.stroke();g.filter="none";
  /* las dos orillas a plumilla, con cortes, para que se lea como camino dibujado */
  g.strokeStyle="rgba(40,36,32,.38)";g.lineWidth=2.6;g.setLineDash([46,18,22,30]);
  for(const lado of[-1,1]){g.beginPath();cm.p.forEach((q,i)=>{const a=cm.p[Math.max(0,i-1)],b=cm.p[Math.min(cm.p.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,o=w*.47*lado+(hz(i*53+(lado>0?7:3))-.5)*10;
   const x=q[0]-dy/l*o,y=q[1]+dx/l*o;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()}g.setLineDash([]);
  /* motas de grava a lo largo del camino */
  g.fillStyle="rgba(52,46,40,.26)";for(let i=1;i<cm.p.length;i++){const a=cm.p[i-1],b=cm.p[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/26);
   for(let k=0;k<n;k++){const t=k/n,h=hz(i*977+k*131),u=hz(i*313+k*719)-.5,x=a[0]+(b[0]-a[0])*t+(h-.5)*w*.8,y=a[1]+(b[1]-a[1])*t+u*w*.8;g.beginPath();g.arc(x,y,2+hz(k*17+i)*3.5,0,TAU);g.fill()}}}
 R={cv,s};CAM.set(m,R);return R}

/* ---------- una imagen ---------- */
/* EL OLVIDO NEGRO (misión 2): lo que queda más allá de la orilla, con su textura (o la ceniza muy oscura) y la orilla fundida.
   Por código solo el avance y la fusión (Nacho: la textura sale de Pollinations). Se pinta en el plano del suelo */
let patOlv=null,patSrc=null;
function olvido(est,t,vw,vh){const y0=Math.max(0,ojo.y0-80),y1=Math.min(est.mapa.tam[1],ojo.y0+vh+80),W=est.mapa.tam[0],paso=40,L=[];
 for(let y=y0;y<=y1+paso;y+=paso)L.push([RTOL.borde(est,Math.min(y,y1)),Math.min(y,y1)]);
 if(Math.min(...L.map(p=>p[0]))>ojo.x0+vw+60)return;
 const src=I.olvido||I["su-ceniza-1"];if(src&&src!==patSrc){patOlv=c.createPattern(src,"repeat");patSrc=src}
 const zona=()=>{c.beginPath();c.moveTo(W+40,y0);for(const p of L)c.lineTo(p[0],p[1]);c.lineTo(W+40,y1);c.closePath()};
 c.save();zona();c.fillStyle="#0b0a0e";c.fill();if(patOlv){c.globalAlpha=I.olvido?.9:.55;c.fillStyle=patOlv;c.fill()}c.restore();
 /* la orilla: varias pasadas anchas y transparentes que la funden con el suelo, con un leve latido */
 const lat=OPC.quieto?0:Math.sin(t*1.7)*6;c.save();c.lineJoin="round";c.strokeStyle="#0b0a0e";
 for(const[w,a]of[[90,.16],[54,.24],[26,.4]]){c.lineWidth=w+lat;c.globalAlpha=a;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
 c.restore()}
/* un bocadillo: tinta sobre papel, con la punta en (x,y) ya en pantalla. Lo usan Orwen y los vecinos de Ceniza Mansa */
function globo(txt,x,y,alfa){const f=22;c.save();c.font="italic "+f+"px Georgia,serif";
  const L2=[],pal=txt.split(" ");let lin="";for(const p of pal){const q=lin?lin+" "+p:p;if(c.measureText(q).width>320&&lin){L2.push(lin);lin=p}else lin=q}L2.push(lin);
  const w=Math.max(...L2.map(l=>c.measureText(l).width))+28,hh=L2.length*(f+6)+18,x0=x-w/2,y0=y-hh;c.globalAlpha=alfa;
  c.fillStyle="#f2e6cf";c.strokeStyle=TINTA;c.lineWidth=2;c.beginPath();c.moveTo(x0+10,y0);c.lineTo(x0+w-10,y0);c.quadraticCurveTo(x0+w,y0,x0+w,y0+10);c.lineTo(x0+w,y0+hh-10);c.quadraticCurveTo(x0+w,y0+hh,x0+w-10,y0+hh);
  c.lineTo(x+10,y0+hh);c.lineTo(x,y0+hh+14);c.lineTo(x-4,y0+hh);c.lineTo(x0+10,y0+hh);c.quadraticCurveTo(x0,y0+hh,x0,y0+hh-10);c.lineTo(x0,y0+10);c.quadraticCurveTo(x0,y0,x0+10,y0);c.closePath();c.fill();c.stroke();
  c.fillStyle=TINTA;c.textAlign="center";L2.forEach((l,i)=>c.fillText(l,x,y0+14+f+i*(f+6)-4));c.restore()}
function pinta(est,alfa,X){c=X.c;const t=est.t,k=X.esc*X.dpr,vw=X.W/X.esc,vh=X.ALTO/KY,m=est.mapa,tam=m.tam,cam=est.cam,h=est.heroe,O=est.obj,cv=X.cv;
 F=Math.floor(t*FPS);
 let cx=cam.px!=null?cam.px+(cam.x-cam.px)*alfa:cam.x,cy=cam.py!=null?cam.py+(cam.y-cam.py)*alfa:cam.y;
 cx=tam[0]<=vw?tam[0]/2:Math.max(vw/2,Math.min(tam[0]-vw/2,cx));cy=tam[1]<=vh?tam[1]/2:Math.max(vh/2-MARGEN[0],Math.min(tam[1]-vh/2+MARGEN[1],cy));   /* en el borde de abajo se ve un poco más allá, para que la barra de habilidades no tape al héroe */
 ojo={x:cx,y:cy,x0:cx-vw/2,y0:cy-vh/2,vw,vh};X.ojo(ojo);
 const ox=Math.round(-ojo.x0*k),oy=Math.round(-ojo.y0*k*KY);
 const SUELO=()=>c.setTransform(k,0,0,k*KY,ox,oy),DERECHO=()=>c.setTransform(k,0,0,k,ox,oy),py=y=>y*KY;
 const ix=e=>e.px!=null?e.px+(e.x-e.px)*alfa:e.x,iy=e=>e.py!=null?e.py+(e.y-e.py)*alfa:e.y;
 /* 1 · el suelo: la baldosa, los suelos de cada barrio y los caminos, ya compuestos (sueloGuardado) */
 sueloGuardado(m,k,ox,oy,cv);SUELO();
 /* la Brecha (2026-12-11): bruma tras la muralla y mancha de la Ruptura (rt-pintura-brecha.js), solo en su patio y con sus láminas ya cargadas */
 const BP=m.brecha&&typeof RTPB!=="undefined"&&RTPB.listo()?RTPB:null,BX=BP&&{c,py,t,ojo,vw,vh,SUELO,DERECHO,bloque:bloqueDe,quieto:OPC.quieto};
 if(BP){BP.suelo(est,BX);SUELO()}
 if(est.olvido&&typeof RTOL!=="undefined")olvido(est,t,vw,vh);
 c.save();c.fillStyle="rgba(24,28,36,.86)";c.beginPath();c.rect(ojo.x0-9,ojo.y0-9,vw+18,vh+18);c.rect(0,0,tam[0],tam[1]);c.fill("evenodd");c.strokeStyle=TINTA;c.lineWidth=5;c.globalAlpha=.7;c.strokeRect(0,0,tam[0],tam[1]);c.restore();
 /* 2 · las marcas del suelo */
 for(const o of O.L){const d=o.d;if(o.estado!=="activo"||d.x==null||d.tipo==="marcados"||!seVe(d.x,d.y,d.r+20))continue;X.zona(d.x,d.y,d.r,d.seg?o.prog/d.seg:0,d.tipo==="aguantar"?"rgba(138,28,18,.1)":"rgba(60,80,104,.13)")}
 if(O.salida&&O.salida.activa&&seVe(O.salida.x,O.salida.y,O.salida.r+20))X.zona(O.salida.x,O.salida.y,O.salida.r,0,"rgba(58,104,76,.16)");
 if(est.jefe&&est.jefe.estado==="llamada"){const d=est.jefe.d;if(seVe(d.x,d.y,d.r+20)){c.save();c.globalAlpha=.92;c.drawImage(I.circulo,d.x-d.r,d.y-d.r,d.r*2,d.r*2);c.restore()}}
 if(est.avisos)for(const a of est.avisos)aviso(a);if(est.aldea)RTPP.suelo(est,{c,ix,iy});
 for(const q of est.cofres||[])if(!q.abierto&&q.prog>0){c.save();c.strokeStyle=ROJO();c.globalAlpha=.85;c.lineWidth=5;c.lineCap="round";c.beginPath();c.arc(q.x,q.y,44,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,q.prog/RTR.COFRES.seg));c.stroke();c.restore()}
 const FX=est.fx||[];for(const f of FX)if((f.tipo==="onda"||f.tipo==="tajo"||f.tipo==="estallido")&&seVe(f.x,f.y,f.m||f.r||120))pincelada(f)||X.efecto(f);
 /* cercos bajo el héroe (daño, respiro, mejora) y bajo los Borrados señalados */
 const hx=ix(h),hy=iy(h);
 if(h.dol>0&&!OPC.quieto){c.save();c.fillStyle=ROJO();c.globalAlpha=Math.min(.4,h.dol*1.5);c.beginPath();c.arc(hx,hy,30,0,TAU);c.fill();c.restore()}
 if(h.inv>0&&!(h.rueda>0))elipse(hx,hy,30,ROJO(),Math.min(.65,h.inv*1.5),2.6,[7,5]);
 if(h.aura)elipse(hx,hy,35,h.aura,.6,2.4);
 for(const b of est.borrados){if(b.muerto||!(b.enc||b.estC))continue;const bx=ix(b),by=iy(b);if(!seVe(bx,by,60))continue;
  if(b.estC)elipse(bx,by,b.r+7,b.estC,.8,2.6);if(b.enc){elipse(bx,by,b.r+14,ROJO(),.85,2.6,[4,5]);if(OPC.dalt)elipse(bx,by,b.r+20,ROJO(),.85,2.6)}}
 /* 3 · lo que se levanta, de atrás hacia delante */
 DERECHO();const L=[];
 for(const w of m.muros){if(w[0]>ojo.x0+vw+260||w[0]+w[2]<ojo.x0-260||w[1]>ojo.y0+vh+260||w[1]+w[3]<ojo.y0-260)continue;if(w[4]==="-")continue;   /* muro que no se pinta (la franja de la muralla de la Brecha) */const base=w[1]+w[3];
  if(w[4])L.push({y:base-8,f:()=>pieza(w[4],w[0]+w[2]/2,py(base)+14,w[2]*TAM.casa,.84)});
  else if(w[2]>=w[3])L.push({y:base,f:()=>conSombra(w[0]+w[2]/2,py(base),D=>muroH(D,w[0],w[0]+w[2],py(base)))});
  else L.push({y:base,f:()=>conSombra(w[0]+w[2]/2,py(base),D=>muroV(D,w[0]+w[2]/2,py(w[1]),py(base),w[2]))})}
 if(BP)BP.alzado(est,L,BX);
 const OLV=est.olvido&&typeof RTOL!=="undefined";   /* misión 2: lo que el Olvido ya ha tragado no se pinta (el negro va por encima del suelo, no de lo alzado) */
 est.deco.forEach((o,i)=>{if(!o.r||o.pieza==="-"||!seVe(o.x,o.y,160)||OLV&&RTOL.dentro(est,o.x,o.y))return;const col=o.asp==="decorado:columna",P=DECO[o.pieza];
  if(P)L.push({y:o.y+o.r*.6,f:()=>pieza(o.pieza,o.x,py(o.y)+o.r*.45,o.r*P[0],P[1])});
  else L.push({y:o.y+o.r*.6,f:()=>col?pieza(i%3===2?"columna-rota":"columna",o.x,py(o.y)+o.r*.5,o.r*(i%3===2?4.2:3.1)):pieza(o.r<27?"rocas":"roca",o.x,py(o.y)+o.r*.45,o.r*2.9)})});
 for(const q of est.cofres||[])if(seVe(q.x,q.y,90))L.push({y:q.y,f:()=>pieza(q.abierto?"cofre-abierto":"cofre-cerrado",q.x,py(q.y)+10,TAM.cofre)});
 for(const o of O.L){const d=o.d;if(d.asp==="estandarte"&&seVe(d.x,d.y,160))L.push({y:d.y,f:()=>pieza(o.estado==="hecho"?"mastil":d.piezaE&&I[d.piezaE]?d.piezaE:"estandarte",d.x,py(d.y)+6,TAM.estandarte)});   /* piezaE: el del Culto (misión 2) */
  /* campaña: la pieza de cada punto (el rastro, el diario, las hogueras) o la del objetivo de zona (la atalaya, el carro) */
  const pz=k=>OBJ_P[k]?[hay(k,OBJ_P[k][1]),OBJ_P[k][0]]:["fragmento",TAM.fragmento];
  if(d.tipo==="recoger"&&o.estado==="activo"){const P=ENC[d.enc]?[hay(ENC[d.enc][0],"fragmento"),ENC[d.enc][1]]:d.pieza?pz(d.pieza):["fragmento",TAM.fragmento];d.puntos.forEach((p,i)=>{if(!o.cog[i]&&seVe(p[0],p[1],80))L.push({y:p[1],f:()=>{
    const Q=d.piezas&&d.piezas[i]?pz(d.piezas[i]):P;
    /* lo que se puede recoger late dentro de un cerco rojo, para que se vea de lejos */
    SUELO();elipse(p[0],p[1],24+(OPC.quieto?0:Math.sin(t*3+i*2)*3),ROJO(),.5,1.8);if(OPC.dalt)elipse(p[0],p[1],31,ROJO(),.6,1.8);DERECHO();pieza(Q[0],p[0],py(p[1])+6,Q[1])}})})}
  if(d.piezaHecha&&o.cog)d.puntos.forEach((p,i)=>{if(o.cog[i]&&seVe(p[0],p[1],100)){const Q=pz(d.piezaHecha);L.push({y:p[1],f:()=>pieza(Q[0],p[0],py(p[1])+6,Q[1])})}});
  if(d.tipo==="aguantar"&&d.pieza&&seVe(d.x,d.y,260)){const Q=pz(d.pieza),yy=d.y-d.r*.55;L.push({y:yy,f:()=>pieza(Q[0],d.x,py(yy)+6,Q[1])})}}
 /* lo que marca la zona de un encargo (la campana, el arcón, el mojón…), mientras está activo */
 for(const o of O.L){const d=o.d,P=d.enc&&ENC[d.enc];if(!P||o.estado!=="activo"||d.x==null||!seVe(d.x,d.y,160))continue;L.push({y:d.y,f:()=>pieza(hay(P[0],"marca"),d.x,py(d.y)+6,P[1])})}
 if(O.salida&&O.salida.activa&&seVe(O.salida.x,O.salida.y,200))L.push({y:O.salida.y-20,f:()=>pieza("salida",O.salida.x,py(O.salida.y-20),TAM.salida)});
 for(const b of est.borrados){if(b.muerto)continue;const bx=ix(b),by=iy(b);if(!seVe(bx,by,170))continue;
  const fP=b.jefe&&est.aldea?RTPA.figura(est,b,bx,py(by),t,PE):null;if(fP){L.push({y:by,f:fP});continue}   /* el Pregonero (misión 3) */
  if(b.jefe&&RTR.HERALDO_PINTADO&&esta("heraldo-hoja"))L.push({y:by,f:()=>heraldoFig(est,b,bx,py(by),t)});else if(b.jefe)L.push({y:by,f:()=>X.figura(Object.assign({},b,{x:b.x,y:py(b.y),px:b.px,py:py(b.py)}),alfa,t,true)});else{const fA=est.aldea&&RTPA.figura(est,b,bx,py(by),t,PE);L.push({y:RTPE.mancha(b)?-1e9:by,f:fA||(()=>borrado(b,bx,py(by),t,est))})}}
 if(est.aldea)RTPA.alzado(est,L,{P:PE,py,t,seVe,c,I,ix,iy,alfa});
 /* la estela de la esquiva: su propia figura, desvaneciéndose */
 for(const g of h.estela||[])L.push({y:g.y-1,f:()=>{c.save();c.globalAlpha=g.a;const r0=h.rueda;h.rueda=r0||.01;figura(h,g.x,py(g.y),t);h.rueda=r0;c.restore()}});
 if(est.patrulla)RTPPT.alzado(est,L,{P:PE,py,t,seVe,hx,hy,alfa});   /* el arranque: Ilmar Roca y su patrulla en vez del héroe (rt-pintura-patrulla.js) */
 else L.push({y:hy,f:()=>figura(h,hx,py(hy),t)});
 /* la campaña · Orwen (rt-aliado.js): su hoja si ya está pintada; mientras, la de la elfa. Más pequeña que el héroe. De rodillas, hundida y gris */
 const AL=est.aliado&&!est.aliado.tragada?est.aliado:null;if(AL){const id=FIG.orwen&&(pideFig("orwen"),I["fig-orwen"]&&SIL["fig-orwen"])?"orwen":(pideFig("elfa"),I["fig-elfa"]&&SIL["fig-elfa"]?"elfa":"paladin"),ax=ix(AL),ay=iy(AL);
  if(seVe(ax,ay,170))L.push({y:ay,f:()=>{if(AL.rodillas){c.save();c.globalAlpha=.55;c.filter="grayscale(1)";figura(Object.assign({},AL,{anim:null,mov:0}),ax,py(ay)+18,0,id,.72);c.restore();
    SUELO();elipse(ax,ay,AL.r+16,"#2f5d34",.35,2.4);if(AL.tLevanta>0){c.save();c.strokeStyle="#2f5d34";c.lineWidth=4;c.globalAlpha=.9;c.beginPath();c.arc(ax,ay,AL.r+16,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,AL.tLevanta/RTR.ALIADO[AL.id].levanta));c.stroke();c.restore()}DERECHO()}
   else figura(AL,ax,py(ay),t,id,.8)}})}
 /* misión 2 · el portador (rt-portador.js): el corazón de raíz en el suelo, con su relicario abierto al lado, latiendo en su cerco rojo;
    y las raíces que brotan a su alrededor cada vez que sujeta (se desvanecen en un segundo y medio) */
 const CZ=est.corazon;if(CZ&&CZ.estado==="suelo"&&seVe(CZ.x,CZ.y,120))L.push({y:CZ.y,f:()=>{const v="corazon-raiz-"+(1+(Math.abs(CZ.x|0)%3)),lat=OPC.quieto?0:Math.sin(t*3);
  SUELO();elipse(CZ.x,CZ.y,30+lat*3,ROJO(),.5,1.8);if(OPC.dalt)elipse(CZ.x,CZ.y,37,ROJO(),.6,1.8);DERECHO();
  if(I.relicario)pieza("relicario",CZ.x+38,py(CZ.y)+16,44);pieza(v,CZ.x,py(CZ.y)+8,56+lat*2)}});
 const RZ=est.raices;if(RZ&&est.t-RZ.t<1.6&&seVe(RZ.x,RZ.y,300)){const k=1-(est.t-RZ.t)/1.6,v="raices-brotan-"+(1+(Math.floor(RZ.t*10)%3)),w=RTR.PORTADOR.raices.r*2.1;
  L.push({y:RZ.y-RTR.PORTADOR.raices.r,f:()=>{c.save();c.globalAlpha=Math.min(.85,k*1.6);pieza(v,RZ.x,py(RZ.y),w*(.85+.15*(1-k)),.5);c.restore()}})}
 /* lo que el árbol deja en el suelo (2026-12-09): redes de la elfa y estandarte del orco, con las piezas ya pintadas; zarzas y Andanada, cercos de tinta */
 const AS=typeof RTB!=="undefined"&&RTB.suelo?RTB.suelo(est):null;h.dOculto=!!(AS&&AS.manto);
 if(AS){for(const r of AS.redes)if(seVe(r.x,r.y,60))L.push({y:r.y-30,f:()=>pieza(hay("red","marca"),r.x,py(r.y)+8,50,.6)});
  if(AS.estand&&seVe(AS.estand.x,AS.estand.y,160))L.push({y:AS.estand.y,f:()=>pieza("estandarte",AS.estand.x,py(AS.estand.y)+6,TAM.estandarte*.85)});
  SUELO();for(const z of AS.zarzas){elipse(z.x,z.y,z.r,"#3d4a1c",.55,3,[10,7]);elipse(z.x,z.y,z.r*.7,"#5d6b2a",.3,2)}
  if(AS.despierta)elipse(h.x,h.y,420,"#3d4a1c",.45,3,[14,9]);
  for(const z of AS.andan)elipse(z.x,z.y,z.r,"#3f5b2e",.5,2.4,[4,6]);
  if(AS.estand)elipse(AS.estand.x,AS.estand.y,150,"#7a4a1e",.35,2,[8,8]);
  /* enana y demonio: zonas (protección, batalla, Runa del Muro, grietas, fuego), líneas (Tierra que traga, Muro de llamas) y espíritus */
  const ZT={prot:["#b0832a",.5,[6,6]],bat:["#8a2a35",.5,[6,6]],muro:["#5a4a7a",.55,[16,10]],grieta:["#4a3a28",.5,[3,5]],fuego:["#6b2a7a",.55,[5,4]],
   niebla:["#8a8f86",.45,[20,8]],humo:["#5a5a5a",.55,[14,6]],abrojo:["#5e5a2a",.6,[2,6]],brea:["#2a2420",.6,[4,3]],lluvia:["#6b6f78",.55,[8,6]],cepo:["#5e5a2a",.8,[]],
   acido:["#6b8a2a",.6,[4,4]],estatica:["#7a8ab0",.6,[3,5]],arbol:["#3f6b3a",.55,[10,6]],bandada:["#2e2e3e",.6,[2,5]],vapor:["#9aa0a6",.5,[12,6]],guarda:["#4a5a6b",.45,[16,8]]};   /* + druida, mago, brujo, cuervo y forjado */   /* + saurio y rata */
  for(const z of AS.zr){const T=ZT[z.tipo]||ZT.fuego;elipse(z.x,z.y,z.r,T[0],T[1],z.tipo==="muro"?3.5:2.4,T[2]);if(z.tipo==="fuego")elipse(z.x,z.y,z.r*.55,T[0],.35,2)}
  for(const L of AS.lineas){c.save();c.strokeStyle=L.tipo==="fuego"?"#6b2a7a":L.tipo==="rayo"?"#c26a1a":L.tipo==="espinas"?"#3f5b2e":L.tipo==="huesos"?"#c8c0a8":"#3a2c1c";c.globalAlpha=.6;c.lineWidth=L.tipo==="traga"?6:9;c.lineCap="round";if(L.tipo==="traga")c.setLineDash([18,8]);
   c.beginPath();c.moveTo(L.x0,L.y0);c.lineTo(L.x1,L.y1);c.stroke();c.restore()}
  if(AS.ratas){elipse(h.x,h.y,AS.ratas,"#5a4632",.5,2.4,[3,7]);elipse(h.x,h.y,AS.ratas*.7,"#5a4632",.35,2,[2,9])}   /* Ratas de la cloaca · Rey de las ratas */
  if(AS.esp)for(let i=0;i<3;i++){const a=t*3+i*TAU/3;elipse(h.x+Math.cos(a)*70,h.y+Math.sin(a)*70,12,AS.espTono||"#b0832a",.7,2.4)}
  if(AS.fz)AS.fz.forEach((tn,i)=>elipse(h.x,h.y,h.r+22+i*7,tn,.65,3));   /* auras: formas del druida y estados largos */
  DERECHO()
  /* runas de rotura: la pieza de marca, en pequeño */
  for(const r of AS.runas)if(seVe(r.x,r.y,60))L.push({y:r.y-30,f:()=>pieza(hay("marca","fragmento"),r.x,py(r.y)+6,34,.7)})}
 for(const f of FX)if(f.tipo==="muerte"&&f.de!=="pregonero"&&seVe(f.x,f.y,170)){if(RTPA.CULTO[f.de]&&PE.hay(f.de+"-hoja")){L.push({y:f.y-8,f:()=>RTPA.cae(f,f.x,py(f.y),PE)});continue}const p=1-Math.max(0,f.v),col=Math.floor(p*8.6);if(col<8||f.de==="lamento")L.push({y:f.y,f:()=>{const al=TAM.borrado*(f.esc||1);if(f.de==="totem"||est.nuevo&&RTES.es(f.de)&&RTPE.muerte(f,f.x,py(f.y),PE,al)||col>7)return;const kk=al/(CH*.8),w=CW*kk,hh=CH*kk;c.drawImage(I.fin,col*CW,0,CW,CH,f.x-w/2,py(f.y)-hh*.93,w,hh)}})}
 L.sort((a,b)=>a.y-b.y);for(const o of L)o.f();
 /* el bocadillo de Orwen: tinta sobre papel, encima de su cabeza */
 if(AL&&AL.bocadillo&&seVe(ix(AL),iy(AL),400)){const b=AL.bocadillo;globo(b.txt,ix(AL),py(iy(AL))-118,Math.min(1,(b.dura-(t-b.t))*2,1))}
 /* 4 · proyectiles (a la altura del pecho), números y salpicaduras */
 disparos(est,alfa,t,py);
 /* el Hacha que vuelve (orco): el hacha arrojadiza de su hoja, girando */
 if(AS&&AS.boom.length&&I["figp-orco"]){const k=TAM.heroe*HC_.k/(CH*.8),al=(240-100)*k;for(const b of AS.boom){if(!seVe(b.x,b.y,60))continue;
  c.save();c.translate(b.x,py(b.y)-al);c.rotate(b.giro||0);c.drawImage(I["figp-orco"],(Math.floor((b.giro||0)*1.3)%8)*80,0,80,80,-40*k*1.2,-40*k*1.2,80*k*1.2,80*k*1.2);c.restore()}}
 for(const f of FX)if(f.tipo==="polvo"&&seVe(f.x,f.y,120))polvo(f,py);
 for(const f of FX){if(f.tipo==="muerte"||f.tipo==="onda"||f.tipo==="tajo"||f.tipo==="estallido"||f.tipo==="polvo"||!seVe(f.x,f.y,f.m||90))continue;
  X.efecto(f.tipo==="rayo"?Object.assign({},f,{y:py(f.y)-36,y0:py(f.y0)-40}):Object.assign({},f,{y:py(f.y)-(f.tipo==="num"?52:20)}))}
 /* 5 · el borde oscuro y las flechas, anclados a la pantalla */
 const PX={c,cv,k,KY,ox,oy,ojo,vw,vh,t,py,ix,iy,SUELO,DERECHO,OPC,ROJO,I,esc:X.esc,dpr:X.dpr,seVe,globo};
 if(typeof RTL!=="undefined")RTL.pinta(est,PX);        /* luces y ambiente (rt-luz.js) */
 if(est.aldea)RTPA.gris(est,PX);                       /* misión 3: el color que le falta a la aldea (rt-pintura-aldea.js) */
 if(typeof RTPN!=="undefined")RTPN.marcas(est,PX);if(typeof RTPE!=="undefined")RTPE.marcas(est,PX);if(est.aldea)RTPA.encima(est,PX);if(est.patrulla)RTPPT.encima(est,PX);     /* ritmo, avisos y quiebre (rt-pintura-nuevo.js) */
 c.setTransform(1,0,0,1,0,0);c.drawImage(X.velo(),0,0);flechas(est,X)}
/* memoria(): cuántas imágenes de la partida hay abiertas y lo que ocupan (ancho × alto × 4, con sus sombras y destellos): una cuenta aproximada,
   para que una prueba avise si alguien vuelve a cargarlo todo de golpe (2026-12-27: en un teléfono eran 571 MB antes de salir del pueblo) */
function memoria(){let n=0,px=0;for(const k in I){const im=I[k];if(im){n++;px+=(im.naturalWidth||im.width||0)*(im.naturalHeight||im.height||0)}}
 for(const T of [SIL,CLARO])for(const k in T){const o=T[k];if(o&&o.width)px+=o.width*o.height}
 return{imagenes:n,mb:Math.round(px*4/1048576),suelo:Object.assign({},GN)}}
return{opciones:o=>Object.assign(OPC,o),listo,pinta,prepara,adelanta,carga,memoria,ZAN,zancadaDe,estado:()=>({estado,error,faltan:NEC.filter(k=>PED[k]===1).length}),
 /* figura(héroe de la Taberna o su id): qué figura se pinta, y pide su hoja si aún no está */
 figura:h=>{const id=typeof h==="string"&&FIG[h]?h:figDe(h);OPC.figura=id;pideFig(id);return id},FIG};
})();
