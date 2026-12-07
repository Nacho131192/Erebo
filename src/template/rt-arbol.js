/* MOTOR EN TIEMPO REAL · ÁRBOL DE HABILIDADES (2026-12-07). Todo DE LA CASA y PROVISIONAL (nada de OPR). Decisiones de Nacho: nivel máximo 50,
   un punto por nivel, habilidades tipo roguelite hechas para este motor; forma A (tres estandartes). Las del paladín SUSTITUYEN a sus habilidades
   de clase y hechizos de antes; los demás héroes conservan los suyos y suman las del oficio común.
   DATOS: RAMAS (tres del Paladín: Baluarte, Juicio, Vigilia; tres comunes: Temple, Maña, Memoria) y la dote. Cada nudo:
     [id, nombre, tipo, rangos, glifo, fila, columna, pide, texto]. tipo: P pasiva · A de combate (va a la barra) · R remate. PEND = aún sin efecto.
   EL HÉROE guarda lo comprado en h.arbol = {p:{id:rango}, barra:[ids]} (lo edita arbol.js en la Taberna). RTC.ficha lo pasa como f.arbol y f.barra.
   EL MOTOR: est.arb = estado del árbol en la salida. NO conoce el canvas. Ganchos que llaman los demás módulos:
     rt-habilidades.js  RTB.activas(f) (qué va a la barra) · RTB.usa(est,d) · RTB.recarga(est,s)
     rt-mundo.js        RTB.inicia(est,f) · RTB.paso(est,dt)
     rt-combate.js      RTB.dano (multiplicador de cada golpe) · RTB.baja (al deshacer a un enemigo) · RTB.recibe (daño que entra) · RTB.para (parar con el escudo)
                        RTB.toca · RTB.alAtacar · RTB.amplio · RTB.seguro · RTB.disparo · RTB.trasProy · RTB.doble · RTB.cae
     rt-estados.js      RTB.estadoHeroe (estados que le entran al héroe) · e.aClavo / e.aLen (velocidad de los Borrados)
     rt-objetivos.js    RTB.cofre · RTB.don · RTB.masDon · RTB.raro        rt-jefe.js  RTB.recibe        expedicion.js  RTB.premio
   En los Borrados deja: aToc (ya golpeado), aSen (señalado), aNom (nombrado), aClavo (clavado), aLen/aLenK (frenado), aRate/aQt (ardiendo). */
const RTB=(()=>{
const RAMAS=[
{id:"b",arbol:"pal",n:"Baluarte",lema:"El escudo. Aguantar donde otros ceden.",tono:"#4a6279",N:[
 ["b1","Guardia alta","P",3,"escudo",1,0,"","Paras un 4 % más de los golpes que te llegan de frente, por rango."],
 ["b2","Curtido en el Muro","P",3,"corazon",1,1,"","+5 % de Vida máxima por rango."],
 ["b3","Peso del acero","P",2,"torre",1,2,"","Los enemigos que te tocan se mueven un 10 % más despacio durante 2 s, por rango."],
 ["b4","Embestida de escudo","A",1,"escudo",2,0,"b1","Cargas tres pasos con el escudo por delante: empujas a todo lo que encuentres y lo dejas Aturdido 1 s. Recarga: 8 s."],
 ["b5","Pie firme","P",2,"bota",2,1,"","Tras recibir un golpe, el tiempo en que no pueden volver a herirte dura un 25 % más por rango. Además, el estado Aturdido te dura un 25 % menos por rango."],
 ["b6","Costra de batalla","P",3,"gota",2,2,"","Cada golpe que recibes te da un 2 % de reducción de daño durante 4 s, por rango. Se acumula hasta 5 veces."],
 ["b13","Onda de choque","P",2,"circulo",3,0,"b4","La Embestida de escudo acaba en una onda que daña a los enemigos cercanos. Rango 2: la onda es el doble de ancha."],
 ["b8","Muro de uno","P",3,"torre",3,1,"","Por cada enemigo pegado a ti (hasta 5) recibes un 2 % menos de daño, por rango."],
 ["b9","Represalia","P",2,"espada",3,2,"b5","Después de parar un golpe, tu siguiente tajo hace un 20 % más de daño por rango."],
 ["b10","Clavar la línea","A",1,"cadena",4,0,"","Golpeas el suelo con el escudo: los enemigos que te rodean quedan clavados en el sitio 2,5 s. Recarga: 16 s."],
 ["b11","Juramento del centinela","P",1,"torre",4,1,"b8","Si llevas 2 s sin moverte: un 20 % menos de daño y paras también los golpes por la espalda, hasta que des un paso."],
 ["b12","Espinas de hierro","P",3,"estrella",4,2,"","Quien te golpea cuerpo a cuerpo recibe un 15 % de ese daño, por rango."],
 ["b7","Escudo en alto","A",1,"escudo",5,0,"","Mantienes el escudo levantado 3 s: paras todos los golpes de frente y cada golpe parado recorta 1 s la recarga de tus otras habilidades. Recarga: 12 s."],
 ["b14","Hierro viejo","P",3,"escudo",5,1,"","Empiezas cada salida con un escudo que absorbe un 6 % de tu Vida por rango. Se rehace al abrir un cofre."],
 ["b15","Deuda de sangre","P",2,"gota",5,2,"","Por debajo de media Vida, recuperas un 1 % de Vida por cada enemigo que deshaces, por rango."],
 ["b16","Égida","A",1,"escudo",6,0,"b7","Te cubres 4 s: no recibes daño ni estados, pero tampoco atacas. Recarga: 60 s."],
 ["b17","Ancla","P",2,"cadena",6,1,"","Los enemigos clavados o Aturdidos reciben un 15 % más de daño por rango."],
 ["b18","Relevo","P",1,"sol",6,2,"","Cada don que eliges durante la salida te devuelve un 15 % de la Vida."],
 ["b19","Bastión andante","P",2,"torre",7,0,"b14","Mientras te quede escudo, haces un 8 % más de daño y te mueves un 5 % más deprisa, por rango."],
 ["b20","Eco del escudo","P",1,"circulo",7,2,"","Uno de cada cuatro golpes parados devuelve una onda que Aturde 0,5 s a los de alrededor."],
 ["b21","Último en pie","R",1,"torre",8,1,"b16","Una vez por salida, al caer te levantas con media Vida y dejas Aturdidos 3 s a todos los que te rodean. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"j",arbol:"pal",n:"Juicio",lema:"La espada. Que ningún golpe quede sin respuesta.",tono:"#8a2a35",N:[
 ["j1","Filo consagrado","P",3,"espada",1,0,"","+4 % de daño con el tajo por rango."],
 ["j2","Pulso firme","P",3,"mano",1,1,"","+3 % de ritmo de ataque por rango."],
 ["j3","Primera sangre","P",2,"gota",1,2,"","El primer golpe contra cada enemigo hace un 15 % más de daño por rango."],
 ["j4","Tajo amplio","P",2,"viento",2,0,"j1","El tajo alcanza a 1 enemigo más por rango."],
 ["j5","Sentencia","A",1,"espada",2,1,"","Golpe de arriba abajo que hace el triple de daño al enemigo de delante y lo deja señalado 5 s. Recarga: 6 s."],
 ["j6","Sed de justicia","P",3,"llama",2,2,"","Cada enemigo que deshaces te da un 3 % más de ritmo de ataque durante 4 s, por rango. Se acumula 5 veces."],
 ["j10","Cadena de tajos","P",2,"cadena",3,0,"j4","El tercer tajo seguido hace un 25 % más de daño por rango."],
 ["j11","Marca del reo","P",2,"ojo",3,1,"j5","Los enemigos señalados reciben un 10 % más de daño de todo, por rango."],
 ["j9","Golpe certero","P",3,"ojo",3,2,"","+3 % de probabilidad de golpe crítico por rango. Un crítico hace el doble de daño."],
 ["j7","Carga justiciera","A",1,"bota",4,0,"","Saltas hasta un enemigo a media pantalla y lo golpeas; los de alrededor salen empujados. Recarga: 9 s."],
 ["j8","Verdugo","P",3,"estrella",4,1,"","+8 % de daño por rango contra enemigos con menos de media Vida."],
 ["j12","Hoja que no se mella","P",2,"espada",4,2,"","Uno de cada seis tajos no se puede evitar. Con el rango 2, uno de cada cuatro."],
 ["j13","Torbellino de acero","A",1,"viento",5,0,"","Giras con la espada tendida y golpeas dos veces a todos los que te rodean. Recarga: 14 s."],
 ["j14","Racha","P",3,"llama",5,1,"","Cada enemigo deshecho sin que te toquen suma un 1 % de daño por rango, hasta 20 enemigos. Se pierde cuando te golpean."],
 ["j15","Sin cuartel","P",2,"bota",5,2,"","Deshacer a un enemigo recorta 0,5 s la recarga de la Sentencia y de la Carga justiciera, por rango."],
 ["j16","Ejecución","A",1,"estrella",6,0,"j8","Rematas al instante a un enemigo cercano con menos de un cuarto de Vida; a un jefe le quitas un cuarto de la suya. Recarga: 20 s, y se recarga sola si remata."],
 ["j17","Críticos que arden","P",2,"llama",6,1,"j9","Los críticos dejan al enemigo ardiendo en luz 3 s: un 20 % del daño del golpe por rango."],
 ["j18","Botín del vencedor","P",1,"llave",6,2,"","Los enemigos que no son Errantes sueltan 5 monedas al deshacerse."],
 ["j19","Filo doble","P",2,"espada",7,0,"","10 % de probabilidad, por rango, de que el tajo golpee dos veces."],
 ["j20","Furia fría","P",1,"reloj",7,2,"j14","Con la Racha al máximo, tus críticos hacen el triple de daño en vez del doble."],
 ["j21","Veredicto","R",1,"sol",8,1,"j16","Los enemigos señalados estallan en luz al deshacerse y dañan a los de alrededor; si la explosión deshace a otro señalado, estalla también."]]},
{id:"v",arbol:"pal",n:"Vigilia",lema:"La luz. Recordar lo que el Olvido quiere borrar.",tono:"#b0832a",N:[
 ["v1","Luz certera","P",3,"sol",1,0,"","+4 % de daño con la Luz sagrada por rango."],
 ["v2","Llama pequeña","P",3,"llama",1,1,"","Poder máximo +1 por rango."],
 ["v3","Mano tendida","P",2,"mano",1,2,"","Toda la Vida que recuperas, venga de donde venga (habilidades, pociones, dones o equipo), aumenta un 10 % por rango."],
 ["v4","Segunda centella","P",3,"estrella",2,0,"v1","10 % de probabilidad, por rango, de que la Luz sagrada dispare un segundo proyectil."],
 ["v5","Imposición de manos","A",1,"mano",2,1,"","Recuperas un 20 % de tu Vida. Gasta 2 de Poder. Recarga: 8 s."],
 ["v6","Vela encendida","P",3,"llama",2,2,"v2","Recuperas Poder un 10 % más deprisa por rango."],
 ["v7","Luz que atraviesa","P",2,"sol",3,0,"v4","El proyectil atraviesa a 1 enemigo por rango y sigue su camino."],
 ["v8","Destello","A",1,"ojo",3,1,"","Fogonazo: los enemigos cercanos quedan Aturdidos 1,5 s. Gasta 1 de Poder. Recarga: 8 s."],
 ["v9","Centella que rebota","P",2,"cadena",3,2,"","El proyectil salta a 1 enemigo cercano más por rango, con la mitad de daño."],
 ["v13","Lanza de luz","A",1,"sol",4,0,"v7","Un rayo que cruza la pantalla y daña a todo lo que toca. Gasta 3 de Poder."],
 ["v11","Farol del vigía","P",2,"ojo",4,1,"","La niebla del mapa se despeja un 40 % más lejos. Rango 2: los cofres cercanos salen en el mapa aunque estén bajo la niebla."],
 ["v12","Quemadura de luz","P",3,"llama",4,2,"","La Luz sagrada deja al enemigo ardiendo 3 s: un 10 % del daño del golpe por rango."],
 ["v10","Suelo consagrado","A",1,"circulo",5,0,"","Marcas un círculo 6 s: los enemigos de dentro arden en luz y tú recuperas Vida poco a poco. Gasta 2 de Poder."],
 ["v14","Luz que cura","P",2,"gota",5,1,"","Cada enemigo deshecho con luz te devuelve un 1 % de Vida por rango."],
 ["v15","Luz sobrante","P",2,"estrella",5,2,"","Curarte con la Vida llena te da un escudo por la mitad de lo que sobra. Rango 2: por todo."],
 ["v16","Guardián de luz","A",1,"torre",6,0,"","Dejas un farol en el suelo 10 s que dispara Luz sagrada al enemigo más cercano. Gasta 2 de Poder."],
 ["v17","Nombre recordado","P",2,"pluma",6,1,"","Por cada 5 Borrados que deshaces con luz, la siguiente oleada trae uno menos (como mucho, la mitad). Rango 2: por cada 3."],
 ["v18","Poder desbordado","P",2,"llama",6,2,"","Con el Poder lleno, la Luz sagrada hace un 15 % más de daño por rango."],
 ["v19","Lluvia de centellas","P",2,"estrella",7,0,"","Al usar cualquier habilidad de luz, tus 3 siguientes Luz sagrada salen de dos en dos. Rango 2: de tres en tres."],
 ["v20","Vigilia eterna","P",1,"reloj",7,2,"","Si pasas 10 s sin recibir daño, recuperas Vida y Poder despacio."],
 ["v21","Amanecer en el Muro","R",1,"sol",8,1,"v19","Una vez por salida: durante 10 s la Luz sagrada sale en abanico de tres, atraviesa y cada acierto te devuelve Poder. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"t",arbol:"com",n:"Temple",lema:"El cuerpo. Volver entero a Varek's Hold.",tono:"#5d6b3a",N:[
 ["t1","Curtido","P",3,"corazon",1,0,"","+4 % de Vida máxima por rango."],
 ["t2","Piel dura","P",3,"escudo",1,2,"","Recibes un 2 % menos de daño por rango."],
 ["t3","Segundo aliento","A",1,"gota",2,1,"","Recuperas un 15 % de la Vida ahora y otro 15 % a lo largo de 5 s. Recarga: 25 s."],
 ["t4","Sangre fría","P",2,"mano",3,0,"t1","Cada 30 s, el primer golpe que recibes te hace la mitad de daño (cada 20 s con el rango 2). Además, el primer estado que te pongan en cada salida no te afecta (los dos primeros con el rango 2)."],
 ["t5","Morral hondo","P",2,"bolsa",3,2,"","15 % de probabilidad, por rango, de no gastar el consumible al usarlo."],
 ["t6","Costurón","P",2,"corazon",4,1,"","Al abrir un cofre recuperas un 5 % de la Vida por rango."],
 ["t7","Estómago de hierro","P",2,"gota",5,0,"","Las pociones curan 10 de vida más por rango y los consumibles con duración duran un 20 % más por rango."],
 ["t8","Cicatrices","P",3,"estrella",5,2,"","Cada jefe o enemigo que no sea un Errante que deshaces te da un 1 % de Vida máxima por rango (hasta 10 veces) hasta el final de esa salida."],
 ["t9","Tozudo","P",2,"torre",6,1,"","Por debajo de un tercio de Vida recibes un 10 % menos de daño por rango."],
 ["t10","Descanso del guerrero","P",1,"reloj",7,0,"","Al cumplir la misión principal recuperas un 25 % de la Vida."],
 ["t11","Reserva de boticario","P",1,"bolsa",7,2,"","El primer consumible que usas en cada salida no se gasta."],
 ["t12","Hoy no","R",1,"reloj",8,1,"t9","Una vez por salida, el golpe que te tumbaría te deja con un 10 % de Vida y 2 s sin poder recibir daño."]]},
{id:"m",arbol:"com",n:"Maña",lema:"Pies y manos. Llegar antes, salir antes.",tono:"#3f6b66",N:[
 ["m1","Pies ligeros","P",3,"bota",1,0,"","+2 % de velocidad por rango."],
 ["m2","Manos rápidas","P",3,"mano",1,2,"","Las recargas duran un 3 % menos por rango."],
 ["m3","Voltereta","A",1,"viento",2,1,"","Ruedas dos pasos; mientras ruedas no pueden golpearte. Recarga: 5 s."],
 ["m4","Ojo para el botín","P",3,"ojo",3,0,"","Los cofres dan un 8 % más de monedas por rango."],
 ["m5","Cerrajero","P",1,"llave",3,2,"","Abres los cofres al instante."],
 ["m6","Golpe de suerte","P",3,"estrella",4,1,"","+2 % de probabilidad de golpe crítico por rango."],
 ["m7","Doble voltereta","P",1,"viento",5,0,"m3","La Voltereta guarda dos cargas."],
 ["m8","Sombra entre ruinas","P",1,"ojo",5,2,"","Si llevas 4 s sin atacar, tu siguiente golpe es crítico."],
 ["m9","Buena estrella","P",2,"estrella",6,1,"","5 % de probabilidad, por rango, de que un cofre suelte un objeto de más."],
 ["m10","Regateo","P",2,"llave",7,0,"","Los precios de Varek's Hold bajan un 5 % por rango."],
 ["m11","Impulso","P",2,"bota",7,2,"","Deshacer a un enemigo te da un 10 % de velocidad durante 2 s, por rango."],
 ["m12","Ruta de escape","R",1,"bota",8,1,"m9","Al bajar de un cuarto de Vida: +30 % de velocidad y nadie te frena durante 4 s. Recarga: 45 s."]]},
{id:"o",arbol:"com",n:"Memoria",lema:"La cabeza. Lo que se recuerda no se borra.",tono:"#5b4a7a",N:[
 ["o1","Buena memoria","P",3,"pluma",1,0,"","+3 % de XP por rango."],
 ["o2","Reserva","P",3,"llama",1,2,"","Poder máximo +1 por rango. Si tu héroe no usa Poder, en su lugar las recargas duran un 2 % menos por rango."],
 ["o3","Nombrar al Borrado","A",1,"pluma",2,1,"","Le devuelves el nombre un instante: el enemigo señalado recibe un 25 % más de daño durante 6 s. Recarga: 12 s."],
 ["o4","Rastreador","P",1,"ojo",3,0,"","Una flecha violeta en el borde de la pantalla te señala el cofre cerrado más cercano."],
 ["o5","Contener el Olvido","P",3,"reloj",3,2,"","Cada don hace crecer las oleadas un 15 %: con esto crecen 1,5 puntos menos por rango."],
 ["o6","Don repetido","P",2,"estrella",4,1,"","Al elegir un don puedes pedir otras tres opciones una vez por salida. Rango 2: dos veces."],
 ["o7","Veterano del Filo","P",2,"llave",5,0,"","Los encargos del Filo pagan un 10 % más por rango."],
 ["o8","Concentración","P",2,"llama",5,2,"","Tras usar una habilidad, la siguiente se recarga un 10 % antes por rango."],
 ["o9","Buen ojo para los dones","P",2,"sol",6,1,"o6","La probabilidad de que salga un don raro sube 3 puntos por rango."],
 ["o10","Lección aprendida","P",1,"pluma",7,0,"","Si caes, cobras la mitad de la experiencia de lo que llevabas cumplido (sin oro ni materiales)."],
 ["o11","Cuarta opción","P",1,"estrella",7,2,"","Al elegir un don se te ofrece una opción más."],
 ["o12","Lo que no se olvida","R",1,"estrella",8,1,"o9","Al ganar una salida eliges uno de tus dones para empezar con él la siguiente. No se acumulan."]]}];
const DOTE={id:"p0",n:"Grito del paladín",t:"D",r:1,g:"sol",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: un grito que empuja a los enemigos cercanos, los deja Aturdidos 2 s y te devuelve un cuarto de la Vida. Se recarga al vencer a un jefe o cada 3 dones que elijas."};
/* nudos que todavía no hacen nada en el motor (se compran, pero la Taberna avisa) */
const PEND=new Set([]);   /* las doce que faltaban se aplicaron el 2026-12-07 */
const ID={p0:DOTE};
for(const R of RAMAS){R.N=R.N.map(a=>({id:a[0],n:a[1],t:a[2],r:a[3],g:a[4],f:a[5],c:a[6],req:a[7]?a[7].split(","):[],d:a[8],rama:R,pend:PEND.has(a[0])}));for(const n of R.N)ID[n.id]=n}
const PASO=r=>r.arbol==="pal"?3:2;   /* puntos que pide cada fila en su rama */
/* las que se lanzan: recarga (s), coste de Poder, luz (cuenta como habilidad de luz), una (una vez por salida; un jefe vencido la recarga) */
const ACT={p0:{rec:9999,una:1},b4:{rec:8},b10:{rec:16},b7:{rec:12},b16:{rec:60},j5:{rec:6},j7:{rec:9},j13:{rec:14},j16:{rec:20},
 v5:{rec:8,coste:2,luz:1},v8:{rec:8,coste:1,luz:1},v13:{rec:1.5,coste:3,luz:1},v10:{rec:1.5,coste:2,luz:1},v16:{rec:1.5,coste:2,luz:1},v21:{rec:9999,una:1,luz:1},
 t3:{rec:25},m3:{rec:5},o3:{rec:12}};
const ICO={escudo:"aro",espada:"filo",sol:"rayo",mano:"gota",ojo:"ojo",viento:"aro",cadena:"zarza",torre:"aro",estrella:"filo",circulo:"aro",bota:"garra",gota:"gota",pluma:"ojo",llama:"rayo"};
const esPal=f=>/palad/i.test(String(f&&(f.clase||f.prof)||""));
/* ---------- cuentas de puntos (las usa también la Taberna) ---------- */
const gastados=P=>Object.keys(P||{}).reduce((s,k)=>s+(ID[k]&&k!=="p0"?P[k]|0:0),0);
const enRama=(P,R)=>R.N.reduce((s,n)=>s+(P[n.id]|0),0);
const abre=(P,n)=>enRama(P,n.rama)>=PASO(n.rama)*(n.f-1)&&n.req.every(q=>P[q]>0);
function valido(P){for(const R of RAMAS)for(const n of R.N){if(!(P[n.id]>0))continue;if(P[n.id]>n.r||!n.req.every(q=>P[q]>0))return false;
  if(R.N.filter(m=>m.f<n.f).reduce((s,m)=>s+(P[m.id]|0),0)<PASO(R)*(n.f-1))return false}return true}
/* ---------- lo que va a la barra ---------- */
function def(n){const a=ACT[n.id];return{n:n.n,tipo:"habilidad",arb:n.id,coste:a.coste||0,rec:a.rec,ico:ICO[n.g]||"aro",tono:n.rama?n.rama.tono:"#b0832a",txt:n.d,ef:[]}}
function activas(f){const P=f.arbol||{},pal=esPal(f),L=[];if(pal)L.push(def(DOTE));
 for(const R of RAMAS){if(R.arbol==="pal"&&!pal)continue;for(const n of R.N)if(ACT[n.id]&&P[n.id]>0)L.push(def(n))}
 const B=f.barra||[],o=x=>{const i=B.indexOf(x.arb);return i<0?99:i};return L.map((x,i)=>[o(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])}
/* ---------- arranque ---------- */
function inicia(est,f){const h=est.heroe,r=Object.assign({},(f&&f.arbol)||{}),pal=esPal(f);
 for(const id in r)if(!ID[id]||(!pal&&ID[id].rama&&ID[id].rama.arbol==="pal"))delete r[id];
 const g=id=>r[id]|0,A=est.arb={r,g,pal,bloq:.04*g("b1"),crit:.03*g("j9")+.02*g("m6"),escudo:0,escMax:0,costra:0,costraT:0,sed:0,sedT:0,racha:0,cad:0,cadT:0,cad3:0,seg:0,
  sinDano:0,sinAtq:9,sombra:0,rep:0,zonas:[],faros:[],lluvia:0,amanecer:0,alto:0,invT:0,usUlt:0,usHoy:0,rutaCd:0,sangre:g("t4"),alT:0,alR:0,volt:0,conc:0,luz:0,expl:0,cic:0,tic:0,hp0:0,xp:.03*g("o1"),filo:.1*g("o7"),sfCd:0,donN:0,luzB:0,bot:g("t11"),otras:g("o6"),don0:null};
 /* Lo que no se olvida: el don guardado al ganar la salida anterior se gasta ahora (lo aplica rt-objetivos.js al arrancar) */
 const src=f&&f.src;if(src&&src.arbol&&src.arbol.don){if(g("o12"))A.don0=src.arbol.don;delete src.arbol.don;try{if(typeof hfSave==="function"&&typeof HS!=="undefined"&&HS.includes(src))hfSave()}catch(e){}}
 const falta=h.hpMax-h.hp;h.hpMax=Math.round(h.hpMax*(1+.05*g("b2")+.04*g("t1")));h.hp=Math.max(1,h.hpMax-falta);A.hp0=h.hpMax;
 h.kAtq=(h.kAtq||1)*(1+.03*g("j2"));h.kEq=(h.kEq||1)*(1+.02*g("m1"));h.kPiel=Math.min(.5,(h.kPiel||0)+.02*g("t2"));h.kRec=Math.min(.5,(h.kRec||0)+.03*g("m2"));if(g("m5"))h.kSaq=99;
 if(pal&&!(h.pwMax>0))h.pwMax=RTR.PODER.base+((f&&f.poder)||0);   /* el paladín siempre tiene Poder (2026-12-07) */
 if(!(h.pwMax>0))h.kRec=Math.min(.5,(h.kRec||0)+.02*g("o2"));   /* Reserva, para quien no usa Poder */
 if(h.pwMax>0){h.pwMax+=g("v2")+g("o2");h.pw=h.pwMax;h.kPod=(h.kPod||1)*(1+.1*g("v6"));if(!h.lanz)h.lanz=1}
 A.escMax=A.escudo=Math.round(h.hpMax*.06*g("b14"));h.tAtq=1;h.egida=0;h.kArb=1;h.aEsc=A.escudo}
/* ---------- utilidades ---------- */
const C=()=>RTR.COMBATE,vivo=e=>!(e.nace>0||e.muerto);
const cerca=(est,x,y,R)=>est.borrados.filter(e=>vivo(e)&&Math.hypot(e.x-x,e.y-y)-e.r<=R);
function masCerca(est,R,cond){const h=est.heroe;let m=null,md=1e9;for(const e of est.borrados){if(!vivo(e)||(cond&&!cond(e)))continue;const d=Math.hypot(e.x-h.x,e.y-h.y)-e.r;if(d<=R&&d<md){m=e;md=d}}return m}
const nota=(est,t)=>{const h=est.heroe;RTC.texto(est,h.x,h.y-h.r-22,t,"gris")};
const letrero=(est,t)=>{const h=est.heroe;RTC.texto(est,h.x,h.y-h.r-40,t,"hab")};
const onda=(est,x,y,r,tono)=>RTC.fx(est,{tipo:"onda",x,y,r,tono:tono||"#b0832a",m:r+90,v:1,dura:.6});
function aturde(est,x,y,R,seg){for(const e of cerca(est,x,y,R))RTS.pone(est,e,"aturdido",seg)}
function empuja(est,e,ux,uy,d){if(e.jefe)return;e.x+=ux*d;e.y+=uy*d;RTM.choca(est,e)}
/* recupera vida (Mano tendida la aumenta; Luz sobrante convierte lo que sobra en escudo) */
function cura(est,pts,callado){const h=est.heroe,A=est.arb,g=A.g;pts*=1+.1*g("v3");const v=Math.min(h.hpMax-h.hp,pts);h.hp+=v;
 const s=pts-v;if(s>0&&g("v15"))A.escudo=Math.min(Math.round(h.hpMax*.5),A.escudo+s*(g("v15")>=2?1:.5));
 if(v>=1&&!callado)RTC.texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(Math.round(v)),"cura")}
/* daño suelto en puntos (ondas, quemaduras, espinas): sin tirada */
function puntos(est,e,p,luz){if(!vivo(e)||!(p>0))return;const h=est.heroe,dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;est.arb.luz=luz?1:0;RTC.hiere(est,e,p/C().herida,dx/d,dy/d,.01)}
/* un golpe de habilidad: «her» heridas con los multiplicadores del árbol (cu: cuenta como tajo; si no, como luz) */
function golpe(est,e,her,cu){if(!vivo(e))return;const h=est.heroe,dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;RTC.hiere(est,e,her,dx/d,dy/d,1,dano(est,h,{alc:cu?0:1},e,her))}
function arde(e,total,seg){e.aRate=(e.aQt>0?e.aRate||0:0)+total/seg;e.aQt=seg}
/* ---------- combate: lo que hace el héroe ---------- */
function dano(est,h,w,e,her){const A=est.arb;if(!A)return 1;const g=A.g,cu=!w.alc,p=est.arbP;let m=1,cr=A.crit;
 if(cu){m*=1+.04*g("j1");if(A.rep){m*=1+.2*g("b9");A.rep=0}if(A.cad3)m*=1+.25*g("j10")}
 else{m*=1+.04*g("v1");if(h.pwMax>0&&h.pw>=h.pwMax)m*=1+.15*g("v18");if(p&&p.mitad)m*=.5}
 if(!e.aToc){e.aToc=1;m*=1+.15*g("j3")}
 if(e.hp<e.hpMax/2)m*=1+.08*g("j8");
 if(e.aSen>0)m*=1+.1*g("j11");
 if(e.aNom>0)m*=1.25;
 if(e.aClavo>0||RTS.tiene(e,"aturdido"))m*=1+.15*g("b17");
 if(A.escudo>0)m*=1+.08*g("b19");
 m*=1+.01*g("j14")*Math.min(20,A.racha);
 if(A.sombra){cr=1;A.sombra=0}
 if(cr>0&&est.azar()<cr){m*=g("j20")&&A.racha>=20?3:2;RTC.texto(est,e.x,e.y-e.r-16,"crítico","hab");if(g("j17"))arde(e,her*C().herida*m*.2*g("j17"),3)}
 if(!cu&&g("v12"))arde(e,her*C().herida*m*.1*g("v12"),3);
 A.luz=cu?0:1;return m}
function baja(est,e,ux,uy){const A=est.arb;if(!A)return;const h=est.heroe,g=A.g,elite=e.jefe||(e.tipo&&e.tipo!=="errante");
 A.racha++;if(g("j6")){A.sed=Math.min(5,A.sed+1);A.sedT=4}
 if(g("b15")&&h.hp<h.hpMax/2)cura(est,.01*g("b15")*h.hpMax);
 if(A.luz&&g("v14"))cura(est,.01*g("v14")*h.hpMax);
 if(A.luz&&g("v17"))A.luzB++;
 if(g("j15")&&h.todas)for(const s of h.todas)if(s.d.arb==="j5"||s.d.arb==="j7")s.cd=Math.max(0,s.cd-.5*g("j15"));
 if(g("m11")&&h.buffs){h.buffs=h.buffs.filter(b=>b.n!=="Impulso");h.buffs.push({n:"Impulso",t:2,tono:"#3f6b66",vel:1+.1*g("m11")})}
 if(elite&&!e.jefe&&g("j18")&&est.botin)est.botin.oro+=5;
 if(elite&&g("t8")&&(A.cic||0)<10){A.cic=(A.cic||0)+1;const m=Math.round(A.hp0*.01*g("t8"));h.hpMax+=m;h.hp+=m}
 if(e.jefe)reponUna(est);
 /* Veredicto: el señalado estalla; si la explosión deshace a otro señalado, estalla también (con tope, por si acaso) */
 if(e.aSen>0&&g("j21")&&A.expl<12){A.expl++;onda(est,e.x,e.y,70,"#8a2a35");for(const o of cerca(est,e.x,e.y,70))if(o!==e)puntos(est,o,2*C().herida,0);A.expl--}}
function alAtacar(est,w){const A=est.arb;if(!A)return;const g=A.g;
 if(!w.alc){A.cad=(A.cadT>0?A.cad:0)+1;A.cadT=1.6;A.cad3=g("j10")&&A.cad%3===0?1:0;A.seg=g("j12")&&est.azar()<(g("j12")>=2?.25:1/6)?1:0}else{A.cad3=0;A.seg=0}
 if(g("m8")&&A.sinAtq>=4)A.sombra=1;A.sinAtq=0}
const amplio=est=>est.arb?est.arb.g("j4"):0;
const seguro=est=>!!(est.arb&&est.arb.seg);
const doble=est=>!!(est.arb&&est.arb.g("j19")&&est.azar()<.1*est.arb.g("j19"));
/* cuántos proyectiles salen y cómo: {n, abre (abanico, en radianes; 0 = ráfaga normal), pasa (atraviesa), reb (rebotes), dev (devuelve Poder)} */
function disparo(est,n){const A=est.arb,D={n,abre:0,pasa:0,reb:0,dev:0};if(!A)return D;const g=A.g;D.pasa=g("v7");D.reb=g("v9");
 if(g("v4")&&est.azar()<.1*g("v4"))D.n++;
 if(A.lluvia>0){A.lluvia--;D.n+=g("v19")}
 if(A.amanecer>0){D.n=Math.max(3,D.n);D.abre=.22;D.pasa=9;D.dev=1}
 return D}
/* tras acertar un proyectil a «e»: ¿sigue volando? (atraviesa). Si no, puede rebotar hacia otro */
function trasProy(est,p,e){const A=est.arb;if(!A)return false;const h=est.heroe;
 if(p.dev&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+.5);
 (p.dio||(p.dio=[])).push(e);
 if(p.pasa>0){p.pasa--;return true}
 if(p.reb>0){let m=null,md=240;for(const o of est.borrados){if(!vivo(o)||p.dio.includes(o))continue;const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<md){m=o;md=d}}
  if(m){const a=Math.atan2(m.y-e.y,m.x-e.x),v=C().proyVel;est.proy.push({x:e.x,y:e.y,px:e.x,py:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ang:a,vida:.5,w:p.w,ox:e.x,oy:e.y,at:p.at,pulso:0,reb:p.reb-1,mitad:1,dio:p.dio.slice()})}}
 return false}
/* ---------- combate: lo que le hacen al héroe ---------- */
function toca(est,e){const A=est.arb;if(A&&A.g("b3")){e.aLen=2;e.aLenK=1-.1*A.g("b3")}}
/* ¿para el golpe con el escudo? De frente (o por todos lados con el Juramento del centinela) */
function para(est,e){const A=est.arb;if(!A)return false;const h=est.heroe,g=A.g;let a=Math.atan2(e.y-h.y,e.x-h.x)-h.ang;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));
 const frente=a<=Math.PI/2,todo=g("b11")&&h.quieto>=2;let p=A.bloq;if(A.alto>0&&frente)p=1;
 if(!(frente||todo)||!(p>0&&est.azar()<p))return false;
 RTC.texto(est,h.x,h.y-h.r-6,"parado","gris");if(g("b9"))A.rep=1;
 if(A.alto>0&&h.todas)for(const s of h.todas)if(s.cd>0&&s.d.arb!=="b7")s.cd=Math.max(0,s.cd-1);
 if(g("b20")&&est.azar()<.25){onda(est,h.x,h.y,90,"#4a6279");aturde(est,h.x,h.y,90,.5)}
 return true}
/* el daño que va a entrar (ya con la Piel de corteza): reducciones del árbol, escudo, «Hoy no» y lo que salta al ser herido */
function recibe(est,e,dn){const A=est.arb;if(!A||!(dn>0))return dn;const h=est.heroe,g=A.g;let m=1;
 m*=1-.02*g("b6")*A.costra;
 if(g("b8")){let n=0;for(const o of est.borrados)if(vivo(o)&&Math.hypot(o.x-h.x,o.y-h.y)<=o.r+h.r+C().toque+12&&++n>=5)break;m*=1-.02*g("b8")*n}
 if(g("b11")&&h.quieto>=2)m*=.8;
 if(h.hp<h.hpMax/3)m*=1-.1*g("t9");
 if(g("t4")&&A.sfCd<=0){m*=.5;A.sfCd=g("t4")>=2?20:30;letrero(est,"Sangre fría")}
 dn=Math.round(dn*Math.max(.2,m)*10)/10;
 if(A.escudo>0){const a=Math.min(A.escudo,dn);A.escudo-=a;dn=Math.round((dn-a)*10)/10;if(a>0)RTC.texto(est,h.x,h.y-h.r-22,"escudo","gris")}
 if(dn>=h.hp&&g("t12")&&!A.usHoy){A.usHoy=1;dn=Math.max(0,Math.round((h.hp-h.hpMax*.1)*10)/10);A.invT=2;letrero(est,"Hoy no")}
 if(dn>0){A.racha=0;A.sinDano=0;if(g("b5"))A.invT=Math.max(A.invT,C().respiro*(1+.25*g("b5")));if(g("b6")){A.costra=Math.min(5,A.costra+1);A.costraT=4}
  if(e&&g("b12")&&Math.hypot(e.x-h.x,e.y-h.y)<=e.r+h.r+C().toque+20)puntos(est,e,dn*.15*g("b12"),0)}
 return dn}
/* un estado que le va a entrar al héroe: devuelve cuánto dura (0 = no entra) */
function estadoHeroe(est,n,seg){const A=est.arb;if(!A)return seg;if(est.heroe.egida>0)return 0;
 if(A.sangre>0){A.sangre--;letrero(est,"Sangre fría");return 0}
 if(n==="aturdido")seg*=1-.25*A.g("b5");return seg}
/* al quedarse sin vida: Último en pie */
function cae(est){const A=est.arb,h=est.heroe;if(!A||!A.g("b21")||A.usUlt)return;A.usUlt=1;h.hp=Math.round(h.hpMax/2);A.invT=1.5;h.inv=1.5;
 onda(est,h.x,h.y,150,"#4a6279");aturde(est,h.x,h.y,150,3);RTC.texto(est,h.x,h.y-h.r-22,"Último en pie","hab",1)}
/* ---------- cofres, dones y recompensa ---------- */
function cofre(est,c,f){const A=est.arb;if(!A)return;const g=A.g,h=est.heroe;if(g("t6"))cura(est,.05*g("t6")*h.hpMax);if(A.escMax)A.escudo=A.escMax;
 if(f&&f.oro&&g("m4")&&est.botin)est.botin.oro+=Math.round(f.oro*.08*g("m4"));
 if(f&&g("m9")&&est.botin&&est.azar()<.05*g("m9")){const K=Object.keys(est.botin.m||{});if(K.length)est.botin.m[K[Math.floor(est.azar()*K.length)]]++}}
function reponUna(est){const A=est.arb,h=est.heroe;A.usUlt=0;if(h.todas)for(const s of h.todas)if(ACT[s.d.arb]&&ACT[s.d.arb].una)s.cd=0}
function don(est){const A=est.arb;if(!A)return;if(A.g("b18"))cura(est,.15*est.heroe.hpMax);if(++A.donN%3===0){reponUna(est);if(est.hab)est.hab.ver++}}
/* Mano tendida: por cuánto se multiplica cualquier cura que no pase por cura() */
const kCura=est=>est.arb?1+.1*est.arb.g("v3"):1;
const masDon=est=>est.arb?est.arb.g("o11"):0;
const raro=est=>est.arb?est.arb.g("o9"):0;
/* Nombre recordado: cuántos Borrados trae de verdad una oleada de n */
function oleada(est,n){const A=est.arb;if(!A||!A.g("v17")||n<2)return n;const cada=A.g("v17")>=2?3:5,q=Math.min(Math.floor(A.luzB/cada),Math.floor(n/2));A.luzB-=q*cada;return n-q}
/* Contener el Olvido: cuánto menos crecen las oleadas por cada don */
const olvido=est=>est.arb?.015*est.arb.g("o5"):0;
/* consumibles: Reserva de boticario (el primero de la salida) y Morral hondo (a suertes) no lo gastan; Estómago de hierro cura y dura más */
function noGasta(est){const A=est.arb;if(!A)return false;if(A.bot>0){A.bot=0;letrero(est,"Reserva de boticario");return true}
 if(A.g("t5")&&est.azar()<.15*A.g("t5")){letrero(est,"Morral hondo");return true}return false}
const pocion=est=>est.arb?est.arb.g("t7"):0,duraCons=est=>est.arb?1+.2*est.arb.g("t7"):1;
/* Descanso del guerrero: al cumplir la misión principal */
function principal(est){const A=est.arb;if(A&&A.g("t10"))cura(est,.25*est.heroe.hpMax)}
/* Farol del vigía: cuánto más lejos se despeja la niebla y si un cofre cercano se ve bajo ella */
const farol=est=>est.arb&&est.arb.g("v11")?1.4:1;
const farolVe=(est,x,y)=>!!(est.arb&&est.arb.g("v11")>=2&&Math.hypot(x-est.heroe.x,y-est.heroe.y)<=1400);
/* Rastreador: el cofre cerrado más cercano, [x,y] o null */
function rastro(est){const A=est.arb;if(!A||!A.g("o4"))return null;const h=est.heroe;let m=null,md=1e9;for(const c of est.cofres||[]){if(c.abierto)continue;const d=Math.hypot(c.x-h.x,c.y-h.y);if(d<md){m=c;md=d}}return m?[m.x,m.y]:null}
/* Don repetido: usos que quedan de «Otras opciones» (gasta uno si se pide) */
function otras(est,gasta){const A=est.arb;if(!A||!(A.otras>0))return 0;if(gasta)A.otras--;return A.otras+(gasta?1:0)}
const donInicial=est=>est.arb?est.arb.don0:null;
/* para expedicion.js: lo que suben la XP y la paga de los encargos del Filo (en tanto por uno) */
const premio=est=>({xp:est.arb?est.arb.xp:0,filo:est.arb?est.arb.filo:0,leccion:!!(est.arb&&est.arb.g("o10")),guarda:!!(est.arb&&est.arb.g("o12"))});
/* ---------- habilidades que se lanzan ---------- */
function usa(est,d){const A=est.arb,h=est.heroe,g=A.g,id=d.arb,K=C(),cu=K.cuerpo;
 if(id==="p0"){onda(est,h.x,h.y,150);for(const e of cerca(est,h.x,h.y,150)){const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,60);RTS.pone(est,e,"aturdido",2)}cura(est,.25*h.hpMax)}
 else if(id==="b4"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),T=new Set();
  for(let i=0;i<8;i++){h.x+=ux*14;h.y+=uy*14;RTM.choca(est,h);for(const e of cerca(est,h.x,h.y,h.r+12))if(!T.has(e)){T.add(e);empuja(est,e,ux,uy,34);RTS.pone(est,e,"aturdido",1)}}
  h.inv=Math.max(h.inv,.25);if(g("b13")){const R=80*(g("b13")>=2?2:1);onda(est,h.x,h.y,R,"#4a6279");for(const e of cerca(est,h.x,h.y,R))golpe(est,e,1,1)}}
 else if(id==="b10"){onda(est,h.x,h.y,120,"#4a6279");for(const e of cerca(est,h.x,h.y,120))if(!e.jefe){e.aClavo=2.5;RTC.texto(est,e.x,e.y-e.r,"clavado","hab")}}
 else if(id==="b7"){A.alto=3;onda(est,h.x,h.y,50,"#4a6279")}
 else if(id==="b16"){h.inv=4;A.invT=4;h.egida=4;onda(est,h.x,h.y,60,"#4a6279")}
 else if(id==="j5"){const t=masCerca(est,cu*1.5);if(!t){nota(est,"sin blanco");return 0}h.anim={q:"tajo",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};t.aSen=5;golpe(est,t,3,1)}
 else if(id==="j7"){const t=masCerca(est,420,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}
  const dx=t.x-h.x,dy=t.y-h.y,q=Math.hypot(dx,dy)||1,ux=dx/q,uy=dy/q,av=Math.max(0,q-t.r-h.r-6);h.x+=ux*av;h.y+=uy*av;RTM.choca(est,h);h.px=h.x;h.py=h.y;h.ang=Math.atan2(uy,ux);
  h.anim={q:"tajo",t:est.t,ang:h.ang};onda(est,t.x,t.y,90,"#8a2a35");golpe(est,t,2,1);
  for(const e of cerca(est,t.x,t.y,90))if(e!==t){const ex=e.x-t.x,ey=e.y-t.y,w=Math.hypot(ex,ey)||1;empuja(est,e,ex/w,ey/w,40)}}
 else if(id==="j13"){const R=cu*1.7;h.anim={q:"tajo",t:est.t,ang:h.ang};RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:h.ang,r:R+16,v:1,dura:.3});onda(est,h.x,h.y,R,"#8a2a35");for(const e of cerca(est,h.x,h.y,R))golpe(est,e,2,1)}
 else if(id==="j16"){const t=masCerca(est,130,e=>e.jefe||e.hp<e.hpMax*.25);if(!t){nota(est,"sin blanco");return 0}h.anim={q:"tajo",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};
  A.luz=0;const dx=t.x-h.x,dy=t.y-h.y,q=Math.hypot(dx,dy)||1;RTC.hiere(est,t,(t.jefe?t.hpMax*.25:t.hp+1)/K.herida/(h.kDan||1),dx/q,dy/q);A.ejec=t.muerto?1:0}
 else if(id==="v5")cura(est,.2*h.hpMax);
 else if(id==="v8"){onda(est,h.x,h.y,130);aturde(est,h.x,h.y,130,1.5)}
 else if(id==="v13"){const t=masCerca(est,700,e=>RTC.aLaVista(est,e.x,e.y)),a=t?Math.atan2(t.y-h.y,t.x-h.x):h.ang,ux=Math.cos(a),uy=Math.sin(a),L=900;h.anim={q:"arco",t:est.t,ang:a};
  RTC.fx(est,{tipo:"rayo",x:h.x+ux*L,y:h.y+uy*L,x0:h.x,y0:h.y,tono:"#b0832a",sem:est.n,m:L+60,v:1,dura:.45});
  for(const e of est.borrados.slice()){if(!vivo(e))continue;const s=(e.x-h.x)*ux+(e.y-h.y)*uy;if(s<0||s>L)continue;if(Math.abs((e.x-h.x)*uy-(e.y-h.y)*ux)<=e.r+22)golpe(est,e,3,0)}}
 else if(id==="v10")A.zonas.push({x:h.x,y:h.y,r:110,t:6,tic:0});
 else if(id==="v16")A.faros.push({x:h.x,y:h.y,t:10,cd:.3});
 else if(id==="v21"){A.amanecer=10;onda(est,h.x,h.y,160)}
 else if(id==="t3"){cura(est,.15*h.hpMax);A.alT=5;A.alR=.03*h.hpMax}
 else if(id==="m3"){let ux=h.vx,uy=h.vy;const q=Math.hypot(ux,uy);if(q>20){ux/=q;uy/=q}else{ux=Math.cos(h.ang);uy=Math.sin(h.ang)}
  for(let i=0;i<6;i++){h.x+=ux*16;h.y+=uy*16;RTM.choca(est,h)}h.inv=Math.max(h.inv,.4)}
 else if(id==="o3"){const t=masCerca(est,170);if(!t){nota(est,"sin blanco");return 0}t.aNom=6;RTC.texto(est,t.x,t.y-t.r,"nombrado","hab");onda(est,t.x,t.y,40,"#5b4a7a")}
 else return 0;
 if(ACT[id].luz&&g("v19"))A.lluvia=3;
 return 1}
/* la recarga que le toca tras usarla */
function recarga(est,s){const A=est.arb,h=est.heroe,g=A.g,id=s.d.arb;let r=ACT[id].rec;
 if(id==="j16"&&A.ejec){A.ejec=0;r=0}
 if(id==="m3"&&g("m7")){if(!A.volt){A.volt=1;r=.3}else A.volt=0}
 r*=1-(h.kRec||0);if(A.conc&&g("o8")&&r<9000)r*=1-.1*g("o8");A.conc=1;return r}
/* ---------- cada paso ---------- */
function paso(est,dt){const A=est.arb;if(!A||est.fin)return;const h=est.heroe,g=A.g,K=C();
 A.sinDano+=dt;A.sinAtq+=dt;
 if(A.costraT>0&&(A.costraT-=dt)<=0)A.costra=0;
 if(A.sedT>0&&(A.sedT-=dt)<=0)A.sed=0;
 if(A.cadT>0)A.cadT-=dt;if(A.alto>0)A.alto-=dt;if(A.amanecer>0)A.amanecer-=dt;if(A.rutaCd>0)A.rutaCd-=dt;if(h.egida>0)h.egida-=dt;
 if(A.invT>0){A.invT-=dt;h.inv=Math.max(h.inv,A.invT)}
 h.tAtq=1+.03*g("j6")*A.sed;
 if(A.alT>0){A.alT-=dt;h.hp=Math.min(h.hpMax,h.hp+A.alR*dt)}
 if(g("v20")&&A.sinDano>=10){h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.01*dt);if(h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+dt/6)}
 if(g("m12")&&A.rutaCd<=0&&h.hp>0&&h.hp<h.hpMax*.25&&h.buffs){A.rutaCd=45;h.buffs=h.buffs.filter(b=>b.n!=="Ruta de escape");h.buffs.push({n:"Ruta de escape",t:4,tono:"#3f6b66",vel:1.3});letrero(est,"Ruta de escape")}
 h.kArb=A.escudo>0?1+.05*g("b19"):1;h.aEsc=A.escudo;if(A.sfCd>0)A.sfCd-=dt;
 /* lo que llevan encima los Borrados: frenados, clavados, señalados, nombrados y ardiendo (un golpe de fuego cada medio segundo) */
 const tic=(A.tic+=dt)>=.5;if(tic)A.tic=0;
 for(const e of est.borrados){if(e.aLen>0)e.aLen-=dt;if(e.aClavo>0)e.aClavo-=dt;if(e.aSen>0)e.aSen-=dt;if(e.aNom>0)e.aNom-=dt;
  if(e.aQt>0){e.aQt-=dt;if(tic&&vivo(e))puntos(est,e,e.aRate*.5,1);if(e.aQt<=0)e.aRate=0}}
 /* Suelo consagrado */
 for(let i=A.zonas.length-1;i>=0;i--){const z=A.zonas[i];z.t-=dt;if((z.tic-=dt)<=0){z.tic=1;onda(est,z.x,z.y,z.r);for(const e of cerca(est,z.x,z.y,z.r))puntos(est,e,K.herida,1)}
  if(Math.hypot(h.x-z.x,h.y-z.y)<=z.r)cura(est,h.hpMax*.02*dt,1);if(z.t<=0)A.zonas.splice(i,1)}
 /* Guardián de luz: dispara con el arma a distancia del héroe (o con una Luz sagrada de serie) al Borrado más cercano */
 for(let i=A.faros.length-1;i>=0;i--){const f=A.faros[i];f.t-=dt;if((f.cd-=dt)<=0){f.cd=.9;const w=h.dist||LUZ,al=w.alc*K.pulgada;let m=null,md=al;
   for(const e of est.borrados){if(!vivo(e))continue;const d=Math.hypot(e.x-f.x,e.y-f.y)-e.r;if(d<md){m=e;md=d}}
   if(m){const a=Math.atan2(m.y-f.y,m.x-f.x),v=K.proyVel;est.proy.push({x:f.x,y:f.y,px:f.x,py:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ang:a,vida:al*1.12/v,w,ox:f.x,oy:f.y,at:{six:0},pulso:0});RTC.son(est,"disparo",f.x,f.y)}
   onda(est,f.x,f.y,26)}
  if(f.t<=0)A.faros.splice(i,1)}}
const LUZ={n:"Luz sagrada",alc:12,a:1,ap:0,reglas:[],r:{},manos:1};   /* el disparo de serie del paladín que no lleva arma a distancia */
/* para la interfaz de la salida: escudo que le queda */
const modelo=est=>est.arb?{escudo:est.arb.escudo,escMax:est.arb.escMax}:null;
return{RAMAS,DOTE,ID,ACT,PASO,LUZ,esPal,gastados,enRama,abre,valido,activas,inicia,paso,usa,recarga,dano,baja,alAtacar,amplio,seguro,doble,disparo,trasProy,toca,para,recibe,estadoHeroe,cae,cofre,don,masDon,raro,premio,modelo,kCura,oleada,olvido,noGasta,pocion,duraCons,principal,farol,farolVe,rastro,otras,donInicial};
})();
