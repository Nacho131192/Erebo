/* MOTOR EN TIEMPO REAL · ÁRBOL DE HABILIDADES (2026-12-07). Todo DE LA CASA y PROVISIONAL (nada de OPR). Decisiones de Nacho: nivel máximo 50,
   un punto por nivel, habilidades tipo roguelite hechas para este motor; forma A (tres estandartes). Las del paladín SUSTITUYEN a sus habilidades
   de clase y hechizos de antes; los demás héroes conservan los suyos y suman las del oficio común.
   DATOS: RAMAS (tres del Paladín: Baluarte, Juicio, Vigilia; tres comunes: Temple, Maña, Memoria) y la dote. Cada nudo:
     [id, nombre, tipo, rangos, glifo, fila, columna, pide, texto]. tipo: P pasiva · A de combate (va a la barra) · R remate.
   EL HÉROE guarda lo comprado en h.arbol = {p:{id:rango}, barra:[ids]} (lo edita arbol.js en la Taberna). RTC.ficha lo pasa como f.arbol y f.barra.
   EL MOTOR: est.arb = estado del árbol en la salida. NO conoce el canvas. Ganchos que llaman los demás módulos:
     rt-habilidades.js  RTB.activas(f) (qué va a la barra) · RTB.usa(est,d) · RTB.recarga(est,s)
     rt-mundo.js        RTB.inicia(est,f) · RTB.paso(est,dt)
     rt-combate.js      RTB.dano (multiplicador de cada golpe) · RTB.baja (al deshacer a un enemigo) · RTB.recibe (daño que entra) · RTB.para (parar con el escudo)
                        RTB.toca · RTB.alAtacar · RTB.amplio · RTB.seguro · RTB.disparo · RTB.trasProy · RTB.doble · RTB.cae
     rt-estados.js      RTB.estadoHeroe (estados que le entran al héroe) · e.aClavo / e.aLen (velocidad de los Borrados)
     rt-objetivos.js    RTB.cofre · RTB.don · RTB.nitido · RTB.raro · RTB.dejarlo        rt-jefe.js  RTB.recibe        expedicion.js  RTB.premio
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
 ["j12","Hoja que no se mella","P",2,"espada",4,2,"","Uno de cada seis tajos ignora la Defensa del enemigo. Con el rango 2, uno de cada cuatro."],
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
 ["v21","Amanecer en el Muro","R",1,"sol",8,1,"v19","Una vez por salida: durante 10 s la Luz sagrada sale en abanico de tres, atraviesa y cada golpe te devuelve Poder. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== ORCO BÁRBARO (2026-12-09, aprobado por Nacho en el chat). Su recurso es la RABIA (h.rabia): ocupa el sitio del Poder, empieza vacía,
   se llena al golpear y al recibir golpes y se vacía si pasa un rato sin pelear. Las habilidades fuertes la gastan (coste). ===== */
{id:"s",arbol:"orco",n:"Sangre",lema:"Cuanto más le duele, más pega.",tono:"#8a1c12",N:[
 ["s1","Piel de cuero","P",3,"corazon",1,0,"","+5 % de Vida máxima por rango."],
 ["s2","Sangre caliente","P",3,"gota",1,1,"","+1 % de daño por rango por cada 10 % de Vida que te falta."],
 ["s3","Rabia honda","P",2,"llama",1,2,"","Rabia máxima +1 por rango."],
 ["s4","Furia","A",1,"llama",2,0,"","Pierdes un 5 % de Vida y durante 6 s haces un 30 % más de daño cuerpo a cuerpo y atacas un 15 % más deprisa. Gasta 2 de Rabia. Recarga: 12 s."],
 ["s5","Sed de pelea","P",3,"gota",2,1,"","Cada golpe cuerpo a cuerpo te cura un 0,5 % de la Vida por rango."],
 ["s6","Temerario","P",2,"espada",2,2,"","Haces un 10 % más de daño y recibes un 5 % más, por rango."],
 ["s7","Frenesí de sangre","P",2,"llama",3,0,"s4","Mientras dura la Furia, cada enemigo que deshaces la alarga 1 s por rango."],
 ["s8","Dolor que alimenta","P",2,"corazon",3,1,"","Los golpes que recibes dan el doble de Rabia; con el rango 2, el triple."],
 ["s9","Endurecerse","A",1,"escudo",3,2,"","Pierdes un 5 % de Vida y durante 5 s recibes un 40 % menos de daño. Gasta 1 de Rabia. Recarga: 14 s."],
 ["s10","Despiadado","P",2,"espada",4,0,"","10 % de probabilidad, por rango, de que un golpe cuerpo a cuerpo golpee dos veces."],
 ["s11","Herida abierta","P",3,"gota",4,1,"","El cuerpo a cuerpo deja al enemigo sangrando 3 s: un 8 % del daño del golpe por rango."],
 ["s12","Umbral del dolor","P",2,"reloj",4,2,"","Por debajo de un tercio de Vida, atacas y te mueves un 10 % más deprisa por rango."],
 ["s13","Berserker","A",1,"llama",5,0,"s4","Durante 8 s no pueden Aturdirte ni Debilitarte, y cada golpe que das te cura un 2 % de la Vida. Gasta 4 de Rabia. Recarga: 30 s."],
 ["s14","Cicatriz por cicatriz","P",2,"estrella",5,1,"","Cada élite o jefe que deshaces te da un 2 % más de daño hasta el final de la salida (hasta 10 veces), por rango."],
 ["s15","Sangre por sangre","P",2,"gota",5,2,"","Al recibir un golpe, el siguiente que das hace un 15 % más de daño por rango."],
 ["s16","Instinto salvaje","P",2,"ojo",6,0,"","Los enemigos te hacen un 6 % menos de daño por rango."],
 ["s17","Ira que no cesa","P",1,"llama",6,1,"","La Rabia ya no se vacía sola."],
 ["s18","Pacto de sangre","A",1,"gota",6,2,"","Pierdes un 15 % de Vida y llenas la Rabia de golpe. Recarga: 20 s."],
 ["s19","Masacre","P",2,"espada",7,0,"","Si deshaces 5 enemigos en 4 s, haces un 20 % más de daño durante 4 s, por rango."],
 ["s20","Al borde","P",1,"estrella",7,2,"","Con menos de un 10 % de Vida, todos tus golpes son críticos."],
 ["s21","No caigo","R",1,"llama",8,1,"s13","Una vez por salida, el golpe que te tumbaría te deja en furia 8 s sin bajar de 1 de Vida. Si deshaces 5 enemigos en ese tiempo, te levantas con un 40 % de Vida; si no, caes. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"h",arbol:"orco",n:"Hacha",lema:"Dos hachas y ninguna prisa.",tono:"#5e4a2c",N:[
 ["h1","Filo mellado","P",3,"espada",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["h2","Brazo de leñador","P",3,"mano",1,1,"","+4 % de daño del hacha arrojadiza por rango."],
 ["h3","Peso del hacha","P",2,"torre",1,2,"","Tus golpes empujan un 20 % más por rango."],
 ["h4","Tajo ancho","P",2,"viento",2,0,"h1","El tajo alcanza a 1 enemigo más por rango."],
 ["h5","Hacha que vuelve","A",1,"viento",2,1,"","Lanzas un hacha que vuelve a tu mano: golpea a todo lo que cruza, a la ida y a la vuelta. Recarga: 7 s."],
 ["h6","Golpe certero","P",3,"ojo",2,2,"","+3 % de probabilidad de golpe crítico por rango. Un crítico hace el doble de daño."],
 ["h7","Brutal","P",2,"espada",3,0,"","+1 de Penetración en todos tus golpes por rango."],
 ["h8","Hacha que rebota","P",2,"cadena",3,1,"","El hacha arrojadiza rebota a 1 enemigo más por rango, con la mitad de daño."],
 ["h9","Romper guardia","P",2,"estrella",3,2,"h6","Los críticos dejan al enemigo Debilitado 2 s por rango."],
 ["h10","Torbellino de hachas","A",1,"viento",4,0,"","Giras 2 s con las dos hachas y golpeas 4 veces a todos los que te rodean. Recarga: 14 s."],
 ["h11","Doble hacha","P",2,"espada",4,1,"","10 % de probabilidad, por rango, de que el tajo golpee dos veces."],
 ["h12","Lluvia de hachas","P",2,"estrella",4,2,"h5","El Hacha que vuelve lanza 1 hacha más por rango, en abanico."],
 ["h13","Ataque aturdidor","P",2,"estrella",5,0,"","El primer golpe tras 2 s sin atacar deja Aturdido 0,5 s por rango."],
 ["h14","Partir en dos","P",3,"espada",5,1,"","+8 % de daño por rango contra enemigos con más de media Vida."],
 ["h15","Salto del orco","A",1,"bota",5,2,"","Saltas hasta un enemigo a media pantalla y caes golpeando: daño y Aturdido 1 s a los de alrededor. Recarga: 10 s."],
 ["h16","Decapitar","A",1,"estrella",6,0,"h14","Rematas a un enemigo cercano con menos de un 20 % de Vida; a un jefe le quitas un 10 % de la suya. Recarga: 15 s, y se recarga sola si remata."],
 ["h17","Hachas sedientas","P",2,"llama",6,1,"","Cada enemigo que deshaces con el hacha arrojadiza te da 1 de Rabia por rango."],
 ["h18","Trofeos","P",1,"llave",6,2,"","Los élites y jefes sueltan 5 monedas al deshacerse y, una de cada cinco veces, un material."],
 ["h19","Tormenta de acero","P",2,"viento",7,0,"h10","El Torbellino arrastra a los enemigos hacia ti y dura 1 s más por rango."],
 ["h20","Mano pesada","P",1,"mano",7,2,"","Los críticos derriban: empujan lejos y dejan Aturdido 1 s."],
 ["h21","Carnicero del Muro","R",1,"espada",8,1,"h16","Una vez por salida, durante 10 s cada tajo lanza también un hacha, y los enemigos que deshaces estallan en esquirlas que dañan a los de alrededor. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"g",arbol:"orco",n:"Grito",lema:"Que te oigan desde el Muro.",tono:"#7a4a1e",N:[
 ["g1","Pulmones de toro","P",3,"circulo",1,0,"","Los gritos llegan un 10 % más lejos por rango."],
 ["g2","Intimidante","P",3,"ojo",1,1,"","5 % de probabilidad, por rango, de que quien te golpee quede Acobardado 2 s."],
 ["g3","Cuero de horda","P",3,"escudo",1,2,"","Recibes un 2 % menos de daño por rango."],
 ["g4","Grito de guerra","A",1,"circulo",2,0,"","Los enemigos cercanos quedan Acobardados 2 s y tú haces un 20 % más de daño durante 5 s. Gasta 2 de Rabia. Recarga: 12 s."],
 ["g5","Desafío","A",1,"cadena",2,1,"","Atraes hacia ti a los enemigos que están a media pantalla y quedan señalados 4 s. Recarga: 10 s."],
 ["g6","Eco del grito","P",2,"circulo",2,2,"","Cada grito te da 1 de Rabia por cada enemigo alcanzado (hasta 3), por rango."],
 ["g7","Grito furioso","A",1,"viento",3,0,"","Una onda que empuja lejos a los cercanos y los deja Debilitados 3 s. Gasta 1 de Rabia. Recarga: 9 s."],
 ["g8","Terror","P",2,"ojo",3,1,"g4","Los Acobardados reciben un 15 % más de daño por rango."],
 ["g9","Voz que no calla","P",2,"reloj",3,2,"","Las recargas de los gritos y del Desafío duran un 10 % menos por rango."],
 ["g10","Marca del caudillo","P",2,"escudo",4,0,"g5","Los señalados por el Desafío te hacen un 10 % menos de daño por rango."],
 ["g11","Tambores","P",3,"bota",4,1,"","Atacas un 3 % y te mueves un 2 % más deprisa por rango."],
 ["g12","Rugido sangriento","P",2,"gota",4,2,"","Después de un grito, tus 3 golpes siguientes te curan un 3 % de la Vida por rango."],
 ["g13","Estampida","A",1,"bota",5,0,"","Cargas en línea recta: empujas y dejas Aturdido 1 s a todo lo que atraviesas. Recarga: 9 s."],
 ["g14","Cazar al que huye","P",2,"bota",5,1,"","Golpear a un Acobardado le alarga el miedo 0,5 s por rango."],
 ["g15","Ley del más fuerte","P",2,"torre",5,2,"","+2 % de daño por rango por cada enemigo a tu alrededor (hasta 5)."],
 ["g16","Grito que rompe","P",2,"estrella",6,0,"g7","El Grito furioso deja además Aturdido 0,5 s por rango."],
 ["g17","Estandarte de la horda","A",1,"torre",6,1,"","Clavas un estandarte 10 s: a su lado recuperas Rabia y un 1 % de Vida por segundo, y los enemigos que se acercan quedan Debilitados. Gasta 3 de Rabia. Recarga: 30 s."],
 ["g18","Botín de guerra","P",2,"bolsa",6,2,"","El oro que traes de las salidas y expediciones sube un 5 % por rango."],
 ["g19","Horda de uno","P",2,"torre",7,0,"","Con 5 o más enemigos alrededor recibes un 10 % menos de daño y haces un 10 % más, por rango."],
 ["g20","Último grito","P",1,"circulo",7,2,"","Al bajar de un cuarto de Vida lanzas un Grito de guerra gratis (como mucho cada 30 s)."],
 ["g21","Rugido del Muro","R",1,"circulo",8,1,"g17","Una vez por salida: todos los enemigos de la pantalla quedan Acobardados 4 s y los élites Aturdidos 2 s; mientras dura, tus golpes a los Acobardados son críticos. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== ELFA EXPLORADORA (2026-12-09, aprobado por Nacho en el chat). Sin Poder: todo va por recarga. ===== */
{id:"a",arbol:"elfa",n:"Arco",lema:"Una flecha, un nombre menos.",tono:"#3f5b2e",N:[
 ["a1","Cuerda tensa","P",3,"sol",1,0,"","+4 % de daño con el arco por rango."],
 ["a2","Ojo de halcón","P",3,"ojo",1,1,"","+5 % de alcance del arco por rango."],
 ["a3","Pulso de cazadora","P",2,"mano",1,2,"","Si disparas tras 1 s quieta, haces un 8 % más de daño por rango."],
 ["a4","Flecha perforante","P",2,"sol",2,0,"a1","La flecha atraviesa a 1 enemigo más por rango y sigue su camino."],
 ["a5","Disparo de oleada","A",1,"estrella",2,1,"","Una ráfaga de tres flechas al instante contra el enemigo más cercano a la vista. Recarga: 6 s."],
 ["a6","Tiro a la cabeza","P",3,"ojo",2,2,"","+3 % de probabilidad de crítico con el arco por rango. Un crítico hace el doble de daño."],
 ["a7","Andanada","A",1,"estrella",3,0,"","Una lluvia de flechas cae 2 s en un círculo alrededor del enemigo más cercano y daña a todos los de dentro. Recarga: 12 s."],
 ["a8","Flecha que rebota","P",2,"cadena",3,1,"","La flecha salta a 1 enemigo cercano más por rango, con la mitad de daño."],
 ["a9","Francotiradora","P",3,"ojo",3,2,"","+4 % de daño por rango contra enemigos a más de medio alcance."],
 ["a10","Abanico","P",2,"viento",4,0,"a5","10 % de probabilidad, por rango, de que el disparo salga en abanico de tres."],
 ["a11","Marca del cazador","A",1,"ojo",4,1,"","Marcas 8 s al enemigo más fuerte a la vista: tus flechas le hacen un 30 % más de daño. Recarga: 10 s."],
 ["a12","Punta de obsidiana","P",2,"espada",4,2,"","+1 de Penetración del arco por rango."],
 ["a13","Disparo cargado","A",1,"sol",5,0,"","Tensas el arco un instante y sueltas una flecha que cruza la pantalla, lo atraviesa todo y hace el triple de daño. Recarga: 10 s."],
 ["a14","Cazadora paciente","P",2,"reloj",5,1,"","Cada segundo sin que te golpeen suma un 2 % de daño, hasta 10 s, por rango. Se pierde al recibir un golpe."],
 ["a15","Ráfaga del acechador","P",2,"viento",5,2,"","Al deshacer a un enemigo con una flecha, 15 % de probabilidad por rango de disparar otra al instante."],
 ["a16","Sin escapatoria","P",2,"cadena",6,0,"a11","El marcado queda también Debilitado 2 s por rango."],
 ["a17","Flechas de fuego","P",2,"llama",6,1,"","Las flechas dejan ardiendo 3 s: un 10 % del daño del golpe por rango."],
 ["a18","Precisión élfica","P",1,"ojo",6,2,"","Tus flechas hacen un 25 % más de daño contra el marcado."],
 ["a19","Lluvia eterna","P",2,"estrella",7,0,"a7","La Andanada dura 1 s más y es un 25 % más ancha, por rango."],
 ["a20","Sexta flecha","P",1,"estrella",7,2,"","Uno de cada seis disparos es un crítico seguro."],
 ["a21","Cien flechas","R",1,"sol",8,1,"a13","Una vez por salida, durante 8 s disparas el triple de rápido y cada flecha atraviesa. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"c",arbol:"elfa",n:"Acecho",lema:"No la ves. Ya es tarde.",tono:"#3a4566",N:[
 ["c1","Andarina","P",3,"bota",1,0,"","Te mueves un 3 % más deprisa por rango."],
 ["c2","Cuchillo rápido","P",3,"espada",1,1,"","+5 % de daño del cuchillo por rango."],
 ["c3","Sombra esquiva","P",3,"viento",1,2,"","+1 de Defensa por rango."],
 ["c4","Salto atrás","A",1,"bota",2,0,"","Saltas tres pasos hacia atrás y disparas al caer; mientras saltas no pueden golpearte. Recarga: 5 s."],
 ["c5","Golpe y fuga","P",2,"bota",2,1,"","Tras acuchillar, te mueves un 20 % más deprisa durante 1,5 s por rango."],
 ["c6","Manto umbrío","A",1,"ojo",2,2,"","Te ocultas 4 s: los enemigos te pierden y no te atacan hasta que ataques tú, y tu primer golpe al salir es crítico. Recarga: 16 s."],
 ["c7","Cuchillada en la sombra","P",2,"espada",3,0,"c6","El primer golpe al salir del Manto hace además un 50 % más de daño por rango."],
 ["c8","Pies alados","P",2,"bota",3,1,"c4","El Salto atrás guarda 2 cargas; con el rango 2, deja además una red donde estabas."],
 ["c9","Hoja envenenada","P",2,"gota",3,2,"","15 % de probabilidad, por rango, de que el cuchillo deje Enfermo 3 s."],
 ["c10","Trampa de lazo","A",1,"cadena",4,0,"","Dejas una red en el suelo: el primero que la pisa queda clavado 3 s y los de al lado, frenados. Hasta 3 redes a la vez. Recarga: 6 s."],
 ["c11","Nadie me toca","P",2,"viento",4,1,"","Al recibir un golpe, 15 % de probabilidad por rango de que tu siguiente disparo sea crítico."],
 ["c12","Desaparecer","P",1,"ojo",4,2,"","Con menos de un tercio de Vida, al recibir un golpe entras gratis en el Manto umbrío (como mucho cada 40 s)."],
 ["c13","Trampera","P",2,"cadena",5,0,"c10","Las redes además hacen daño y dejan Debilitado 2 s por rango."],
 ["c14","Acróbata","P",3,"viento",5,1,"","El Salto atrás y la Voltereta se recargan un 10 % antes por rango."],
 ["c15","Ataque pavoroso","P",2,"estrella",5,2,"","Tus críticos dejan Acobardado 1 s por rango."],
 ["c16","Danza de cuchillas","A",1,"espada",6,0,"","Tres cuchilladas rápidas a tu alrededor con doble daño; durante 1 s no pueden golpearte. Recarga: 10 s."],
 ["c17","Golpe sin aviso","P",2,"espada",6,1,"","El primer golpe a cada enemigo hace un 15 % más de daño por rango."],
 ["c18","Campo minado","P",1,"cadena",6,2,"c13","Hasta 6 redes a la vez, y la Trampa de lazo guarda 2 cargas."],
 ["c19","Fantasma del bosque","P",2,"ojo",7,0,"c6","El Manto umbrío dura 1 s más y dentro te curas un 2 % de la Vida por segundo, por rango."],
 ["c20","Paso libre","P",1,"bota",7,2,"","Nada puede Debilitarte."],
 ["c21","Mil sombras","R",1,"ojo",8,1,"c16","Una vez por salida desapareces 6 s; cada enemigo que deshaces en ese tiempo lo alarga 1 s y deja una red donde cae. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"q",arbol:"elfa",n:"Bosque",lema:"El bosque recuerda a quien lo cuida.",tono:"#5d6b2a",N:[
 ["q1","Ungüento curativo","A",1,"gota",1,0,"","Recuperas un 15 % de la Vida y te quitas un estado. Recarga: 18 s."],
 ["q2","Pájaro rastreador","P",2,"ojo",1,1,"","Una flecha te señala el cofre cerrado más cercano. Rango 2: además, los cofres cercanos salen en el mapa aunque estén bajo la niebla."],
 ["q3","Hija del bosque","P",3,"corazon",1,2,"","+4 % de Vida máxima por rango."],
 ["q4","Halcón","A",1,"pluma",2,0,"","Un halcón cae sobre el enemigo más cercano: tres picotazos, y queda señalado 4 s. Recarga: 8 s."],
 ["q5","Herbolaria","P",2,"gota",2,1,"","Todo lo que te cura cura un 8 % más por rango."],
 ["q6","Corteza","P",3,"escudo",2,2,"","Cada 10 s sin recibir daño ganas un escudo del 3 % de tu Vida por rango (no se acumula)."],
 ["q7","Zarzal","A",1,"circulo",3,0,"","Siembras un círculo de zarzas 6 s: los enemigos de dentro van a la mitad de velocidad y se hieren poco a poco. Recarga: 14 s."],
 ["q8","Velo salvaje","P",2,"viento",3,1,"","Las oleadas aparecen un 10 % más lejos de ti por rango."],
 ["q9","Recolectora","P",2,"bolsa",3,2,"","15 % de probabilidad, por rango, de que un cofre dé un material de más."],
 ["q10","Halcón cazador","P",2,"pluma",4,0,"q4","El halcón ataca solo al enemigo más cercano cada 6 s; con el rango 2, cada 4 s."],
 ["q11","Raíces","P",2,"cadena",4,1,"q7","Entrar en las zarzas deja clavado 1 s por rango."],
 ["q12","Sabia de la ciénaga","P",2,"gota",4,2,"","Los estados te duran un 25 % menos por rango."],
 ["q13","Refugio del bosque","P",2,"sol",5,0,"","En la expedición, los refugios curan un 10 % más y el buhonero cobra un 10 % menos, por rango."],
 ["q14","Ojo del halcón","P",2,"ojo",5,1,"q10","Los señalados por el halcón reciben un 10 % más de daño por rango."],
 ["q15","Savia","P",3,"gota",5,2,"","Cada enemigo que deshacen las zarzas o el halcón te cura un 1 % de la Vida por rango."],
 ["q16","Llamada de la manada","A",1,"pluma",6,0,"","Durante 8 s el halcón ataca cada segundo. Recarga: 30 s."],
 ["q17","Cazadora de trofeos","P",2,"llave",6,1,"","25 % de probabilidad, por rango, de que un élite suelte un material."],
 ["q18","Tierra conocida","P",2,"pluma",6,2,"","Repetir una zona ya jugada de la expedición da un 15 % más de experiencia por rango."],
 ["q19","Bosque que avanza","P",2,"circulo",7,0,"q7","Las zarzas te siguen y duran 2 s más por rango."],
 ["q20","Atajo","P",1,"bota",7,2,"","La salida de cada zona sale en el mapa desde el principio."],
 ["q21","El bosque despierta","R",1,"circulo",8,1,"q16","Una vez por salida: durante 10 s brotan zarzas a tu alrededor por toda la pantalla, y el halcón ataca cada medio segundo. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== ENANA CLÉRIGA (2026-12-09, aprobado por Nacho en el chat). Usa Poder, que se recupera solo, como el del paladín. ===== */
{id:"y",arbol:"enana",n:"Yunque",lema:"Golpe a golpe, como en la fragua.",tono:"#6b4a2e",N:[
 ["y1","Brazos de herrera","P",3,"mano",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["y2","Piel de forja","P",3,"escudo",1,1,"","Recibes un 2 % menos de daño por rango."],
 ["y3","Hombros anchos","P",2,"corazon",1,2,"","+5 % de Vida máxima por rango."],
 ["y4","Martillazo de fragua","A",1,"torre",2,0,"y1","Golpe en arco por delante: doble daño y empuja. Recarga: 6 s."],
 ["y5","Paso de enana","P",2,"bota",2,1,"","Los estados Aturdido y Debilitado te duran un 25 % menos por rango."],
 ["y6","Golpe divino","P",2,"sol",2,2,"","+1 de Penetración cuerpo a cuerpo por rango."],
 ["y7","Yunque firme","P",2,"estrella",3,0,"y4","El Martillazo de fragua deja Aturdido 0,5 s por rango."],
 ["y8","Rescoldo","P",3,"llama",3,1,"","El martillo deja ardiendo 3 s: un 6 % del daño del golpe por rango."],
 ["y9","Cabezota","A",1,"torre",3,2,"","Durante 5 s no pueden empujarte y recibes un 30 % menos de daño. Recarga: 15 s."],
 ["y10","Martillo que gira","A",1,"viento",4,0,"","Un barrido completo que golpea dos veces a todos los que te rodean. Recarga: 12 s."],
 ["y11","Temple de acero","P",2,"espada",4,1,"","Si recibes 3 golpes en 3 s, tu siguiente golpe hace un 30 % más de daño por rango."],
 ["y12","Chispas","P",2,"estrella",4,2,"","10 % de probabilidad, por rango, de que el golpe salte a otro enemigo cercano."],
 ["y13","Golpe de gracia","P",3,"espada",5,0,"","+8 % de daño por rango contra enemigos Aturdidos, Debilitados o clavados."],
 ["y14","Escudo de fe","A",1,"escudo",5,1,"","Un escudo del 20 % de tu Vida durante 6 s. Gasta 1 de Poder. Recarga: 12 s."],
 ["y15","Brasas en la barba","P",2,"llama",5,2,"","10 % de probabilidad, por rango, de que quien te golpee quede ardiendo."],
 ["y16","Martillo del juicio","A",1,"sol",6,0,"y10","Golpe al suelo: triple daño al de delante y una onda que empuja a los demás. Recarga: 14 s."],
 ["y17","Barba de hierro","P",2,"escudo",6,1,"","+1,5 de Defensa por rango."],
 ["y18","Lingotera","P",1,"llave",6,2,"","20 % de probabilidad de que un élite suelte un lingote."],
 ["y19","Imparable","P",2,"torre",7,0,"y9","Cabezota dura 2 s más por rango y te cura un 1 % de la Vida por segundo."],
 ["y20","Última forja","P",1,"llama",7,2,"","Por debajo de un cuarto de Vida, tus golpes dejan Aturdido 0,5 s."],
 ["y21","Corazón de la montaña","R",1,"torre",8,1,"y16","Una vez por salida, durante 8 s ningún golpe te quita más de un 5 % de la Vida, y cada golpe tuyo suelta una onda que Aturde. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"u",arbol:"enana",n:"Runa",lema:"La piedra recuerda lo que se le graba.",tono:"#5a4a7a",N:[
 ["u1","Onda honda","P",3,"circulo",1,0,"","+4 % de daño de la Onda de choque por rango."],
 ["u2","Pulso de la tierra","P",2,"viento",1,1,"","La onda llega un 10 % más lejos por rango."],
 ["u3","Runa del rencor","P",3,"cadena",1,2,"","Los alcanzados por la onda van un 10 % más lentos 2 s, por rango."],
 ["u4","Runa de rotura","A",1,"estrella",2,0,"","Grabas una runa en el suelo; el primer enemigo que la pisa la hace estallar. Hasta 3 a la vez. Recarga: 6 s."],
 ["u5","Onda doble","P",2,"circulo",2,1,"u1","10 % de probabilidad, por rango, de que salgan dos ondas."],
 ["u6","Grabadora","P",2,"pluma",2,2,"","Las runas se arman al instante y su estallido es un 25 % más ancho por rango."],
 ["u7","Runa de castigo","A",1,"estrella",3,0,"","Estallido sobre el enemigo más cercano y los tres de su alrededor. Gasta 1 de Poder. Recarga: 8 s."],
 ["u8","Terremoto","P",2,"torre",3,1,"u2","La onda deja Aturdido 0,4 s por rango a los que alcanza."],
 ["u9","Runa de protección","A",1,"escudo",3,2,"","Una runa de 8 s: dentro recibes un 25 % menos de daño. Gasta 2 de Poder. Recarga: 20 s."],
 ["u10","Grietas","P",2,"cadena",4,0,"","La onda deja una grieta 3 s que frena a la mitad; con el rango 2, 5 s."],
 ["u11","Runa de batalla","A",1,"espada",4,1,"","Una runa de 8 s: dentro atacas un 25 % y te mueves un 15 % más deprisa. Recarga: 20 s."],
 ["u12","Runas encadenadas","P",2,"cadena",4,2,"u4","Al estallar una runa, 25 % de probabilidad por rango de que estallen también las demás."],
 ["u13","Martillo rúnico","P",3,"llama",5,0,"","10 % de probabilidad, por rango, de que un golpe del martillo te devuelva 1 de Poder."],
 ["u14","Temblor","A",1,"circulo",5,1,"","Onda a tu alrededor que daña y deja Debilitado 3 s. Gasta 2 de Poder. Recarga: 12 s."],
 ["u15","Runa de tajo","P",2,"espada",5,2,"u7","La Runa de castigo alcanza a 1 enemigo más por rango."],
 ["u16","Runa viva","P",2,"reloj",6,0,"","Las runas duran el doble; con el rango 2, el triple."],
 ["u17","Tierra que traga","A",1,"cadena",6,1,"u14","Abres una grieta en línea durante 6 s: quien la cruza queda clavado 1,5 s. Recarga: 16 s."],
 ["u18","Lectora de runas","P",1,"llave",6,2,"","Grabar runas en la Herrería te cuesta un 25 % menos de oro."],
 ["u19","Onda que vuelve","P",2,"viento",7,0,"u8","La onda vuelve hacia ti y golpea otra vez: con la mitad del daño al primer rango y con el daño entero al segundo."],
 ["u20","Runas de sangre","P",1,"gota",7,2,"","Cada enemigo deshecho encima de una de tus runas te devuelve 1 de Poder."],
 ["u21","Runa del Muro","R",1,"circulo",8,1,"u17","Una vez por salida, un círculo enorme de 10 s: dentro los enemigos van a la mitad y reciben un 25 % más de daño, y cada 2 s una onda los empuja hacia fuera. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"e",arbol:"enana",n:"Plegaria",lema:"Que la forja te devuelva entera.",tono:"#b0832a",N:[
 ["e1","Palabra sanadora","A",1,"gota",1,0,"","Recuperas un 15 % de la Vida. Gasta 1 de Poder. Recarga: 8 s."],
 ["e2","Fe honda","P",3,"llama",1,1,"","Poder máximo +1 por rango."],
 ["e3","Devota","P",3,"reloj",1,2,"","Recuperas el Poder un 10 % más deprisa por rango."],
 ["e4","Bendecir","A",1,"sol",2,0,"","Durante 8 s haces un 30 % más de daño. Gasta 2 de Poder. Recarga: 16 s."],
 ["e5","Mano sanadora","P",2,"mano",2,1,"","Todo lo que te cura cura un 10 % más por rango."],
 ["e6","Guía","P",2,"estrella",2,2,"","Tras curarte, 25 % de probabilidad por rango de que tu siguiente golpe sea crítico."],
 ["e7","Curar heridas","A",1,"gota",3,0,"e1","Te quitas todos los estados y durante 3 s no te entra ninguno. Gasta 1 de Poder. Recarga: 14 s."],
 ["e8","Perdición","P",2,"ojo",3,1,"","Los enemigos te hacen un 5 % menos de daño por rango."],
 ["e9","Ofrenda","P",2,"llama",3,2,"","Cada élite que deshaces te devuelve 1 de Poder por rango."],
 ["e10","Espíritus guardianes","A",1,"circulo",4,0,"","Durante 8 s, tres espíritus giran a tu alrededor y dañan a lo que tocan. Gasta 2 de Poder. Recarga: 18 s."],
 ["e11","Bendición del yunque","P",2,"escudo",4,1,"e4","Bendecir dura 2 s más y da un escudo del 10 % de la Vida, por rango."],
 ["e12","Luz de la lámpara","P",2,"sol",4,2,"","La niebla del mapa se despeja un 20 % más lejos por rango."],
 ["e13","Protección sagrada","A",1,"escudo",5,0,"","Durante 3 s los enemigos no te atacan. Gasta 2 de Poder. Recarga: 30 s."],
 ["e14","Plegaria constante","P",3,"gota",5,1,"","Con el Poder lleno, recuperas un 0,5 % de la Vida por segundo, por rango."],
 ["e15","Proyectil guía","P",2,"ojo",5,2,"","La onda deja señalado a quien alcanza: recibe un 10 % más de daño por rango."],
 ["e16","Multiplicar","A",1,"ojo",6,0,"","Dejas un reflejo tuyo 6 s que atrae a los enemigos, como un señuelo. Recarga: 20 s."],
 ["e17","Fervor","P",2,"llama",6,1,"","Al gastar Poder haces un 5 % más de daño durante 4 s, por rango."],
 ["e18","Santuario de Varek","P",1,"torre",6,2,"","En los refugios de la expedición te curas un 15 % más y recuperas todo el Poder."],
 ["e19","Mártir","P",2,"corazon",7,0,"e13","Con menos de un tercio de Vida, al recibir un golpe tienes un 20 % de probabilidad por rango de curarte un 10 % (como mucho cada 10 s)."],
 ["e20","Limosna","P",1,"bolsa",7,2,"","Una vez por expedición, el ungüento del buhonero te sale gratis."],
 ["e21","Reanimación","R",1,"sol",8,1,"e16","Una vez por salida, al caer te levantas con un 60 % de Vida, sin estados, y una onda sagrada deja Aturdidos 2 s a los de alrededor. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== DEMONIO HECHICERO (2026-12-09, aprobado por Nacho en el chat). Lanzadora: Poder, con 2 más de base. ===== */
{id:"i",arbol:"demonio",n:"Fuego",lema:"El fuego del Cambio no da calor: transforma.",tono:"#6b2a7a",N:[
 ["i1","Llama violeta","P",3,"llama",1,0,"","+4 % de daño de la bola de fuego por rango."],
 ["i2","Fuego que prende","P",3,"llama",1,1,"","Las bolas dejan ardiendo 3 s: un 8 % del daño por rango."],
 ["i3","Chispa rápida","P",2,"reloj",1,2,"","Disparas un 4 % más deprisa por rango."],
 ["i4","Llamarada celeste","A",1,"llama",2,0,"","Un cono de fuego por delante: daña a todos y los deja ardiendo. Gasta 1 de Poder. Recarga: 5 s."],
 ["i5","Bola que estalla","P",2,"estrella",2,1,"i1","La bola estalla al dar en el blanco: un 30 % del daño por rango a los de alrededor."],
 ["i6","Combustión","P",2,"llama",2,2,"","Los que arden reciben un 10 % más de daño por rango."],
 ["i7","Proyectil de poder","A",1,"sol",3,0,"","Una bola enorme y lenta que lo atraviesa todo y hace el cuádruple de daño. Gasta 2 de Poder. Recarga: 8 s."],
 ["i8","Avivar","P",2,"llama",3,1,"","Al deshacer a un enemigo que arde, el fuego salta a 1 enemigo cercano más por rango."],
 ["i9","Doble chispa","P",2,"estrella",3,2,"","10 % de probabilidad, por rango, de lanzar dos bolas."],
 ["i10","Infierno mutante","A",1,"estrella",4,0,"i7","Estallidos sobre los dos enemigos más fuertes a la vista. Gasta 3 de Poder. Recarga: 12 s."],
 ["i11","Fuego frío","P",2,"gota",4,1,"","Los que arden van además un 15 % más lentos por rango."],
 ["i12","Brasas eternas","P",2,"reloj",4,2,"i2","El fuego dura 2 s más por rango."],
 ["i13","Muro de llamas","A",1,"torre",5,0,"","Una línea de fuego de 6 s que quema a quien la cruza. Gasta 2 de Poder. Recarga: 16 s."],
 ["i14","Corazón de horno","P",3,"corazon",5,1,"","+3 % de crítico con el fuego por rango."],
 ["i15","Ceniza","P",2,"gota",5,2,"","Los deshechos por el fuego dejan una mancha que quema 2 s; con el rango 2, 4 s."],
 ["i16","Lluvia de fuego","A",1,"estrella",6,0,"","Cinco bolas caen sobre enemigos cercanos al azar. Gasta 3 de Poder. Recarga: 18 s."],
 ["i17","Piromante","P",2,"llama",6,1,"","Cada enemigo deshecho por el fuego te devuelve 0,5 de Poder por rango."],
 ["i18","Fuego de forja","P",1,"llave",6,2,"","Fundir en la Herrería te da una ascua más."],
 ["i19","Incendio","P",2,"estrella",7,0,"i16","La Lluvia de fuego lanza 2 bolas más por rango."],
 ["i20","Fuego que no se apaga","P",1,"llama",7,2,"","Tus quemaduras hacen un 25 % más de daño (en el motor las quemaduras ya se acumulan unas con otras)."],
 ["i21","Infierno del Cambio","R",1,"llama",8,1,"i19","Una vez por salida, durante 10 s cada bola deja un círculo de fuego y las habilidades no gastan Poder. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"k",arbol:"demonio",n:"Cambio",lema:"Nada se queda como estaba.",tono:"#3a5a7a",N:[
 ["k1","Mareas del caos","P",2,"viento",1,0,"","Al lanzar una habilidad que gasta Poder, 20 % de probabilidad por rango de recuperar 1."],
 ["k2","Piel mudable","P",3,"escudo",1,1,"","Recibes un 2 % menos de daño por rango."],
 ["k3","Forma cambiante","P",3,"viento",1,2,"","+1 de Defensa por rango."],
 ["k4","Alas artesanas","A",1,"pluma",2,0,"","Te teletransportas cuatro pasos hacia donde miras. Recarga: 6 s."],
 ["k5","Afinidad metódica","P",2,"llama",2,1,"","+2 % de daño por cada punto de Poder que tengas, por rango."],
 ["k6","Hechizo lejano","P",2,"ojo",2,2,"","La bola y las habilidades llegan un 10 % más lejos por rango."],
 ["k7","Mutar","A",1,"estrella",3,0,"","El enemigo más cercano queda Aturdido y Debilitado 3 s, como si le cambiaras la forma. Gasta 1 de Poder. Recarga: 10 s."],
 ["k8","Suerte apañada","P",2,"estrella",3,1,"","10 % de probabilidad, por rango, de que una habilidad no gaste Poder."],
 ["k9","Caos impredecible","P",3,"viento",3,2,"","Cada golpe tiene un 5 % de probabilidad, por rango, de un efecto al azar: arder, Aturdir 0,5 s o Debilitar."],
 ["k10","Resiliencia práctica","A",1,"escudo",4,0,"","Gastas hasta 3 de Poder y ganas un escudo del 10 % de tu Vida por cada punto. Recarga: 15 s."],
 ["k11","Hechizo gemelo","P",2,"cadena",4,1,"k7","Mutar alcanza a 1 enemigo más por rango."],
 ["k12","Paso del Cambio","P",2,"llama",4,2,"k4","Las Alas artesanas dejan un estallido de fuego donde estabas, más fuerte por rango."],
 ["k13","Don del Cambio","A",1,"sol",5,0,"","Durante 8 s, al azar, +30 % de daño, de ritmo o de velocidad; con un 10 % de probabilidad, las tres. Gasta 2 de Poder. Recarga: 20 s."],
 ["k14","Cambio de suerte","P",2,"estrella",5,1,"","La probabilidad de que salga un don raro sube 3 puntos por rango."],
 ["k15","Hechizo potenciado","P",2,"llama",5,2,"","Las habilidades que gastan Poder hacen un 10 % más de daño por rango."],
 ["k16","Mutación forzada","A",1,"estrella",6,0,"","Un élite cercano se vuelve como un Errante: le quedan dos tercios menos de Vida. Gasta 3 de Poder. Recarga: 25 s."],
 ["k17","Cuerpo inestable","P",2,"viento",6,1,"","Al recibir un golpe, 10 % de probabilidad por rango de teletransportarte unos pasos atrás."],
 ["k18","Transmutar","P",1,"bolsa",6,2,"","Los cofres te dan un 10 % más de oro."],
 ["k19","Ruptura de forma","P",2,"cadena",7,0,"k16","La Mutación forzada deja además Debilitado 3 s por rango."],
 ["k20","Eterno cambio","P",1,"reloj",7,2,"","Cada don que eliges te da 1 de Poder máximo hasta el final de la salida."],
 ["k21","Forma del Cambio","R",1,"sol",8,1,"k19","Una vez por salida, 10 s de forma demoníaca: +40 % de daño, las bolas atraviesan y no te entran estados. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"w",arbol:"demonio",n:"Pacto",lema:"Todo poder se paga.",tono:"#7a1c2a",N:[
 ["w1","Garra infernal","P",3,"espada",1,0,"","+5 % de daño del zarpazo por rango."],
 ["w2","Sangre de demonio","P",3,"corazon",1,1,"","+4 % de Vida máxima por rango."],
 ["w3","Pacto menor","P",2,"llama",1,2,"","Poder máximo +1 por rango."],
 ["w4","Precio de sangre","A",1,"gota",2,0,"","Pierdes un 10 % de Vida y recuperas 3 de Poder. Recarga: 10 s."],
 ["w5","Zarpazo ardiente","P",2,"llama",2,1,"w1","El zarpazo deja ardiendo 3 s: un 10 % del daño por rango."],
 ["w6","Sed del abismo","P",2,"gota",2,2,"","Deshacer a un enemigo cuerpo a cuerpo te cura un 1 % por rango."],
 ["w7","Garras gemelas","P",2,"espada",3,0,"w1","10 % de probabilidad, por rango, de que el zarpazo golpee dos veces."],
 ["w8","Pacto de hierro","A",1,"escudo",3,1,"","Durante 8 s recibes un 30 % menos de daño, pero no recuperas Poder. Recarga: 20 s."],
 ["w9","Resistencia infernal","P",2,"escudo",3,2,"","El estado Enfermo te dura un 50 % menos por rango."],
 ["w10","Cola de demonio","P",2,"viento",4,0,"","Cada 4 s, un coletazo empuja a los que tienes pegados; con el rango 2, los deja además Aturdidos 0,5 s."],
 ["w11","Salto abisal","A",1,"bota",4,1,"","Saltas sobre un enemigo y lo desgarras: doble daño, y queda ardiendo. Recarga: 9 s."],
 ["w12","Deuda infernal","P",2,"gota",4,2,"","Por debajo de media Vida haces un 15 % más de daño por rango."],
 ["w13","Sangre por poder","P",3,"gota",5,0,"","Cada golpe que recibes te devuelve 0,3 de Poder por rango."],
 ["w14","Garra que drena","P",2,"gota",5,1,"","Cada zarpazo te cura un 1 % de la Vida por rango."],
 ["w15","Abrazo del abismo","A",1,"circulo",5,2,"","Atraes hacia ti a los cercanos y estallas en fuego: daño, y quedan ardiendo. Gasta 2 de Poder. Recarga: 14 s."],
 ["w16","Pacto mayor","P",2,"llama",6,0,"w4","Precio de sangre devuelve 1 de Poder más y cuesta un 2 % menos de Vida, por rango."],
 ["w17","Contrato infernal","P",1,"pluma",6,1,"","Los encargos del Filo te pagan un 15 % más."],
 ["w18","Demonio despierto","P",2,"reloj",6,2,"","Al quedarte sin Poder atacas un 20 % más deprisa durante 4 s, por rango."],
 ["w19","Alma por alma","P",2,"estrella",7,0,"w15","Cada enemigo que deshace el Abrazo te devuelve 1 de Poder por rango."],
 ["w20","Sin precio","P",1,"estrella",7,2,"","Una vez cada 30 s, una habilidad no gasta Poder."],
 ["w21","Pacto eterno","R",1,"llama",8,1,"w19","Una vez por salida, al caer te levantas con un 30 % de Vida y el Poder lleno, y durante 6 s tus habilidades no gastan Poder. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== SAURIO MONJE (2026-12-09, aprobado por Nacho en el chat). Su recurso es el KI (h.ki): ocupa el sitio del Poder, empieza con 2,
   se llena peleando (cada golpe que da, cuerpo a cuerpo o a distancia, da 0,25) y recibiendo golpes (0,1 por golpe) y no se vacía con el tiempo ===== */
{id:"n",arbol:"saurio",n:"Bastón",lema:"Su bastón no deja de girar.",tono:"#6b5a2e",N:[
 ["n1","Bastón que gira","P",3,"espada",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["n2","Escamas duras","P",2,"escudo",1,1,"","+5 % de Vida por rango."],
 ["n3","Ráfaga de golpes","P",3,"estrella",1,2,"","10 % de probabilidad, por rango, de que un golpe se repita."],
 ["n4","Golpe marcial","A",1,"mano",2,0,"","Un golpe que empuja 6 pasos al enemigo y lo deja Aturdido 0,5 s. Si choca con otro, los dos quedan Aturdidos. Recarga: 7 s."],
 ["n5","Molinete","P",2,"viento",2,1,"","Cada golpe alcanza también a otro enemigo pegado, con un 25 % del daño por rango."],
 ["n6","Cola de saurio","P",2,"viento",2,2,"","Cada 5 s un coletazo empuja a los que tienes pegados. Con el rango 2, además los Aturde 0,5 s."],
 ["n7","Atletismo","P",2,"bota",3,0,"","+3 % de velocidad por rango, y +20 % durante 2 s tras usar una habilidad."],
 ["n8","Golpe que retumba","P",1,"torre",3,1,"n4","El Golpe marcial hace el doble de daño si estampa al enemigo contra un muro."],
 ["n9","Barrido del bastón","A",1,"circulo",3,2,"","Un barrido en círculo que deja Aturdidos 1 s a todos los que tienes pegados. Recarga: 10 s."],
 ["n10","Cadena de golpes","P",3,"cadena",4,0,"","Cada golpe seguido sin recibir daño suma +1 % de daño por rango, hasta 10 veces."],
 ["n11","Derribar","P",2,"estrella",4,1,"","10 % de probabilidad, por rango, de dejar Debilitado 3 s al enemigo."],
 ["n12","Mandíbula","P",2,"espada",4,2,"","+10 % de daño por rango contra enemigos Aturdidos o Debilitados."],
 ["n13","Salto de la garza","A",1,"bota",5,0,"","Saltas sobre un enemigo a 12 pasos o menos y, al caer, golpeas a todos los de alrededor. Recarga: 9 s."],
 ["n14","Dientes de saurio","P",2,"corazon",5,1,"","Te curas un 1 % de la Vida por rango al deshacer a un enemigo cuerpo a cuerpo."],
 ["n15","Rueda","P",1,"viento",5,2,"n9","El Barrido del bastón además lanza hacia fuera a los enemigos."],
 ["n16","Cien golpes","A",1,"estrella",6,0,"","Durante 2 s golpeas al triple de velocidad. Recarga: 14 s."],
 ["n17","Paciencia","P",2,"reloj",6,1,"","Tras 1 s sin atacar, el siguiente golpe hace un 25 % más de daño por rango."],
 ["n18","Palma rompehuesos","P",2,"mano",6,2,"","+1 de Penetración cuerpo a cuerpo por rango."],
 ["n19","Último de los cien","P",1,"circulo",7,0,"n16","Al acabar los Cien golpes, todos los de alrededor quedan Aturdidos 1 s."],
 ["n20","Golpe que no falla","P",1,"estrella",7,2,"","Contra enemigos Aturdidos, todos tus golpes cuerpo a cuerpo son críticos."],
 ["n21","Tormenta del bastón","R",1,"viento",8,1,"n19","Una vez por salida: durante 6 s cada golpe es un barrido en círculo y nada puede Aturdirte. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"z",arbol:"saurio",n:"Ki",lema:"La palma empuja; el ki llega más lejos.",tono:"#b5641e",N:[
 ["z1","Onda de ki","P",3,"sol",1,0,"","+4 % de daño a distancia por rango."],
 ["z2","Ki profundo","P",2,"gota",1,1,"","+1 de Ki máximo por rango."],
 ["z3","Flujo","P",2,"reloj",1,2,"","Disparas un 5 % más deprisa por rango."],
 ["z4","Golpe elemental","A",1,"llama",2,0,"","Gasta hasta 3 de Ki: una onda grande sobre un enemigo a 12 pasos o menos que hace un golpe más por cada Ki gastado y alcanza a los de su lado. Recarga: 6 s."],
 ["z5","Onda que atraviesa","P",2,"estrella",2,1,"z1","La onda atraviesa 1 enemigo más por rango."],
 ["z6","Respiración","P",2,"viento",2,2,"","Cada crítico te da 0,5 de Ki por rango."],
 ["z7","Descanso elemental","A",1,"corazon",3,0,"","Gasta hasta 3 de Ki: te curas un 5 % de la Vida por cada Ki gastado más 2. Recarga: 12 s."],
 ["z8","Palma de fuego","P",2,"llama",3,1,"","Las ondas dejan ardiendo 3 s: un 8 % del daño por rango."],
 ["z9","Palma de agua","P",2,"gota",3,2,"","Las ondas frenan un 15 % por rango durante 2 s."],
 ["z10","Puño del dragón","P",1,"llama",4,0,"z4","El Golpe elemental deja el suelo ardiendo 3 s."],
 ["z11","Visión mental","P",1,"ojo",4,1,"","Ves en el mapa los cofres cercanos, y cada cofre tiene un 15 % de darte un material más."],
 ["z12","Suprimir","A",1,"mano",4,2,"","Los enemigos a 9 pasos o menos quedan Debilitados 4 s. Gasta 1 de Ki. Recarga: 14 s."],
 ["z13","Eco del ki","P",2,"estrella",5,0,"","10 % de probabilidad, por rango, de que la onda salga doble."],
 ["z14","Ki que vuelve","P",2,"gota",5,1,"","Al deshacer a un enemigo con una onda, recuperas 0,5 de Ki por rango."],
 ["z15","Descanso hondo","P",1,"corazon",5,2,"z7","El Descanso elemental además te quita los estados."],
 ["z16","Rayo de ki","A",1,"sol",6,0,"","Un rayo en línea recta que quema a todo lo que cruza durante 2 s. Gasta 1 de Ki. Recarga: 12 s."],
 ["z17","Armonía","P",2,"circulo",6,1,"","Con el Ki lleno, +10 % de daño por rango."],
 ["z18","Meditación en el refugio","P",1,"torre",6,2,"","En el refugio de la expedición te curas un 15 % más y sales con el Ki lleno."],
 ["z19","Rayo que empuja","P",1,"viento",7,0,"z16","El Rayo de ki además empuja a todos los que cruza."],
 ["z20","Corazón del ki","P",2,"corazon",7,2,"","10 % de probabilidad, por rango, de que una habilidad no te gaste el Ki."],
 ["z21","Los cinco elementos","R",1,"llama",8,1,"z19","Una vez por salida: durante 8 s cada onda cambia de elemento por turnos: fuego (quema), agua (frena), tierra (Aturde), aire (empuja) y rayo (salta a otro enemigo). Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"l",arbol:"saurio",n:"Ciénaga",lema:"Paciente como la ciénaga.",tono:"#4a5d3a",N:[
 ["l1","Reflejos relámpago","P",3,"bota",1,0,"","+1 de Defensa por rango."],
 ["l2","Piel de ciénaga","P",2,"escudo",1,1,"","Recibes un 2 % menos de daño por rango."],
 ["l3","Paso firme","P",2,"bota",1,2,"","Aturdido y Debilitado te duran un 25 % menos por rango."],
 ["l4","Paso sombrío","A",1,"viento",2,0,"","Apareces unas 5 pasos más adelante y dejas atrás una sombra que distrae 2 s. Recarga: 7 s."],
 ["l5","Contraataque","P",2,"espada",2,1,"","Al recibir un golpe, 10 % de probabilidad por rango de devolver uno."],
 ["l6","Sangre de lagarto","P",2,"corazon",2,2,"","Si llevas 3 s sin que te den, recuperas un 0,5 % de la Vida por segundo por rango."],
 ["l7","Manto de sombra","A",1,"ojo",3,0,"","Durante 4 s no te atacan mientras tú no ataques. Recarga: 16 s."],
 ["l8","Protección elemental","A",1,"escudo",3,1,"","Gasta hasta 3 de Ki: un escudo del 8 % de tu Vida por cada Ki gastado más 1. Recarga: 12 s."],
 ["l9","Golpe que da Ki","P",2,"gota",3,2,"","Cada golpe que recibes te da 0,05 de Ki más por rango."],
 ["l10","Llegada sombría","P",1,"estrella",4,0,"l4","Al aparecer con el Paso sombrío, Aturdes 0,5 s a los que estén cerca."],
 ["l11","Calma de la ciénaga","P",2,"gota",4,1,"","Con menos de un tercio de la Vida, +3 de Defensa por rango."],
 ["l12","Salir de la sombra","P",1,"ojo",4,2,"l7","El primer golpe al salir del Manto de sombra deja Aturdido 1 s al enemigo."],
 ["l13","Agua quieta","P",2,"gota",5,0,"","Si llevas 1 s sin moverte, recibes un 10 % menos de daño por rango."],
 ["l14","Desvío de flechas","P",2,"escudo",5,1,"","Los golpes que te llegan de lejos te hacen un 10 % menos de daño por rango, y esa parte se la lleva quien te golpea."],
 ["l15","Huevo de la ciénaga","P",1,"corazon",5,2,"","Una vez por salida, si caes, vuelves con el 40 % de la Vida."],
 ["l16","Niebla del pantano","A",1,"viento",6,0,"","Una niebla de 6 s: dentro, los enemigos van lentos y te hacen un 25 % menos de daño. Recarga: 18 s."],
 ["l17","Escudo que estalla","P",1,"escudo",6,1,"l8","La Protección elemental, al romperse, empuja y Aturde 1 s a los de alrededor."],
 ["l18","Cazador paciente","P",1,"bolsa",6,2,"","+10 % de oro de los Borrados de élite en las expediciones."],
 ["l19","Escamas espejo","P",2,"escudo",7,0,"","10 % de probabilidad, por rango, de que el atacante reciba el golpe que te ha dado."],
 ["l20","Mente vacía","P",1,"sol",7,2,"","Con el Ki lleno, nada te pone estados."],
 ["l21","El ojo de la tormenta","R",1,"ojo",8,1,"l19","Una vez por salida: durante 6 s ningún golpe te hace daño, y cada uno que recibes te da 1 de Ki y devuelve un golpe. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== RATA PÍCARO (2026-12-09, aprobado por Nacho en el chat). Sin recurso: sus habilidades solo dependen de la recarga ===== */
{id:"d",arbol:"rata",n:"Dagas",lema:"Siempre tiene otra daga.",tono:"#6b2e2e",N:[
 ["d1","Dagas gemelas","P",3,"espada",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["d2","Golpe despiadado","P",2,"espada",1,1,"","+1 de Penetración cuerpo a cuerpo por rango."],
 ["d3","Puñalada certera","P",3,"estrella",1,2,"","+3 % de crítico por rango."],
 ["d4","Ataque furtivo","A",1,"bota",2,0,"","Te lanzas sobre un enemigo a 9 pasos o menos y le haces el triple de daño. Si estabas oculto, además es crítico. Recarga: 8 s."],
 ["d5","Aspa","P",2,"espada",2,1,"","10 % de probabilidad, por rango, de golpe doble."],
 ["d6","Sangría","P",2,"gota",2,2,"","Tus críticos hacen sangrar 3 s: un 20 % del golpe por rango."],
 ["d7","Velocidad de rata","P",2,"reloj",3,0,"","Atacas un 4 % más deprisa por rango."],
 ["d8","Golpe y huida","P",1,"bota",3,1,"d4","Tras el Ataque furtivo saltas 6 pasos hacia atrás."],
 ["d9","Abanico de cuchillas","A",1,"circulo",3,2,"","Das dos golpes a cada enemigo que tienes pegado. Recarga: 9 s."],
 ["d10","Por la espalda","P",2,"ojo",4,0,"","+15 % de daño por rango contra enemigos distraídos: los que persiguen a tu muñeco, los Aturdidos o mientras estás oculto."],
 ["d11","Rematar","P",2,"espada",4,1,"","+10 % de daño por rango contra enemigos con menos de un tercio de la Vida."],
 ["d12","Asesinato","P",1,"estrella",4,2,"","Tu primer golpe a un enemigo, si estás oculto, hace el triple de daño."],
 ["d13","Danza de dagas","A",1,"viento",5,0,"","Durante 3 s, tras cada golpe saltas al siguiente enemigo cercano. Recarga: 14 s."],
 ["d14","Veneno en la hoja","P",2,"gota",5,1,"","10 % de probabilidad, por rango, de dejar Enfermo 3 s al enemigo."],
 ["d15","Cuchillas que sangran","P",1,"gota",5,2,"d9","El Abanico de cuchillas hace sangrar 3 s."],
 ["d16","Ejecución","A",1,"espada",6,0,"","Deshaces a un enemigo pegado con menos del 25 % de la Vida (a los jefes les haces cinco veces el daño). Recarga: 16 s."],
 ["d17","Racha de la rata","P",2,"reloj",6,1,"","Cada enemigo deshecho te da +5 % de velocidad de ataque por rango durante 3 s; se acumula hasta 5 veces."],
 ["d18","Hoja envenenada","P",2,"gota",6,2,"","+10 % de daño por rango contra enemigos Enfermos."],
 ["d19","Danza mortal","P",1,"estrella",7,0,"d13","Cada salto de la Danza de dagas es crítico."],
 ["d20","Mil cortes","P",1,"reloj",7,2,"","Cada crítico quita 0,5 s a la recarga de tus habilidades."],
 ["d21","Noche de cuchillos","R",1,"espada",8,1,"d19","Una vez por salida: durante 6 s te haces sombra y, cada 0,4 s, apareces junto a un enemigo y lo apuñalas con un crítico. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"r",arbol:"rata",n:"Sombras",lema:"Nadie sabe dónde la guarda.",tono:"#3e3a4a",N:[
 ["r1","Escurridizo","P",3,"bota",1,0,"","+1 de Defensa por rango."],
 ["r2","Pies ligeros","P",2,"bota",1,1,"","+3 % de velocidad por rango."],
 ["r3","Eludir","P",2,"viento",1,2,"","Los enemigos te hacen un 4 % menos de daño por rango."],
 ["r4","Ocultarse","A",1,"ojo",2,0,"","Durante 4 s no te atacan mientras tú no ataques, y el primer golpe al salir es crítico. Recarga: 14 s."],
 ["r5","Embaucador","A",1,"circulo",2,1,"","Dejas un muñeco que atrae a los enemigos durante 6 s. Recarga: 16 s."],
 ["r6","Rodar","P",2,"viento",2,2,"","Al recibir un golpe, 1 de cada 4 veces: +15 % de velocidad por rango durante 1 s."],
 ["r7","Arrancada","A",1,"bota",3,0,"","Una carrera rápida de 9 pasos hacia delante que atraviesa a los enemigos. Recarga: 6 s."],
 ["r8","Muñeco con sorpresa","P",1,"estrella",3,1,"r5","El muñeco, al acabar, suelta humo que Aturde 1 s a los de alrededor."],
 ["r9","Paso difuso","A",1,"viento",3,2,"","Apareces 5 pasos más adelante. Tiene 2 cargas. Recarga: 8 s."],
 ["r10","Sombra larga","P",2,"reloj",4,0,"r4","Ocultarse dura 1 s más por rango."],
 ["r11","Bomba de humo","A",1,"viento",4,1,"","Una nube de 5 s: dentro, los enemigos van lentos y te hacen la mitad de daño. Recarga: 18 s."],
 ["r12","Daga en el sitio","P",1,"espada",4,2,"r9","El Paso difuso deja donde estabas una daga que estalla al momento."],
 ["r13","Esquivar objetivo","A",1,"ojo",5,0,"","El enemigo más cercano a 12 pasos o menos te hace la mitad de daño durante 5 s. Recarga: 12 s."],
 ["r14","Instinto de alcantarilla","P",2,"corazon",5,1,"","10 % de probabilidad, por rango, de quedarte con 1 de Vida en vez de caer (como mucho, una vez cada 30 s)."],
 ["r15","Muñeco duradero","P",1,"circulo",5,2,"r5","El muñeco del Embaucador dura el doble."],
 ["r16","Infiltrarse","A",1,"bota",6,0,"","Durante 6 s vas un 60 % más rápido y no te atacan mientras tú no ataques. Recarga: 20 s."],
 ["r17","Ratas de la cloaca","P",2,"gota",6,1,"","Al ocultarte salen ratas que muerden durante 4 s a los enemigos cercanos (más fuertes con el rango 2)."],
 ["r18","Humo que enferma","P",1,"gota",6,2,"r11","La Bomba de humo deja Enfermos a los de dentro."],
 ["r19","Sombra que golpea","P",2,"espada",7,0,"","Al salir de las sombras, +20 % de daño por rango durante 2 s."],
 ["r20","Nadie me ve","P",1,"ojo",7,2,"","Al deshacer a un enemigo quedas oculto 1 s (como mucho, una vez cada 8 s)."],
 ["r21","Rey de las ratas","R",1,"gota",8,1,"r19","Una vez por salida: durante 8 s una marea de ratas sale de ti, muerde y frena todo lo que hay cerca, y no te atacan. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"x",arbol:"rata",n:"Tretas",lema:"Una daga en la mano y otra en la manga.",tono:"#5e5a2a",N:[
 ["x1","Daga arrojadiza","P",3,"espada",1,0,"","+4 % de daño a distancia por rango."],
 ["x2","Muñeca rápida","P",2,"reloj",1,1,"","Disparas un 5 % más deprisa por rango."],
 ["x3","Brazo largo","P",2,"ojo",1,2,"","+5 % de alcance por rango."],
 ["x4","Abanico de dagas","A",1,"estrella",2,0,"","Lanzas 7 dagas en abanico. Recarga: 7 s."],
 ["x5","Daga que rebota","P",2,"estrella",2,1,"","Cada daga rebota a 1 enemigo más por rango."],
 ["x6","Juego de manos","P",2,"bolsa",2,2,"","15 % de probabilidad, por rango, de que un cofre te dé un 25 % más de oro."],
 ["x7","Abrojos","A",1,"cadena",3,0,"","Siembras abrojos por delante durante 4 s: frenan y hieren a quien los pisa. Recarga: 10 s."],
 ["x8","Dagas envenenadas","P",1,"gota",3,1,"x4","Las dagas del Abanico dejan Enfermo 3 s."],
 ["x9","Trampa de cepo","A",1,"cadena",3,2,"","Dejas un cepo: el primero que lo pisa queda atrapado 3 s y sangra. Recarga: 8 s."],
 ["x10","Ganzúa","P",1,"llave",4,0,"","Cada cofre tiene un 25 % de darte un material más."],
 ["x11","Dedos largos","P",2,"bolsa",4,1,"","5 % de probabilidad, por rango, de robar 3 de oro al deshacer a un Borrado."],
 ["x12","Abrojos duraderos","P",1,"cadena",4,2,"x7","Los Abrojos duran el doble."],
 ["x13","Bomba de brea","A",1,"llama",5,0,"","Un frasco que deja el suelo pegajoso (frena un 50 %) y, al acabar, arde. Recarga: 14 s."],
 ["x14","Contrabandista","P",2,"bolsa",5,1,"","Un 5 % menos de precio por rango en el Mercado y en el buhonero de las expediciones."],
 ["x15","Trampas de más","P",1,"cadena",5,2,"x9","Puedes tener 2 cepos puestos a la vez."],
 ["x16","Lluvia de dagas","A",1,"estrella",6,0,"","Durante 3 s caen dagas sobre una zona alrededor del enemigo más cercano. Recarga: 16 s."],
 ["x17","Ojo de tasador","P",2,"bolsa",6,1,"","+5 % de oro por rango al volver de cada salida."],
 ["x18","Dos dagas","P",2,"estrella",6,2,"","10 % de probabilidad, por rango, de que la daga salga doble."],
 ["x19","Lluvia con pinchos","P",1,"cadena",7,0,"x16","La Lluvia de dagas deja Abrojos al acabar."],
 ["x20","Siempre otra daga","P",1,"espada",7,2,"","Cada 6 s, tu siguiente disparo sale en abanico de 3 dagas."],
 ["x21","El gran golpe","R",1,"bolsa",8,1,"x19","Una vez por salida: durante 8 s tus dagas persiguen a los enemigos, y cada uno que deshaces suelta 3 de oro. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== BESTIA DRUIDA (2026-12-09, aprobada por Nacho en el chat). Usa Poder. Sus formas (lobo, pantera, oso) se ven como un aura de color hasta que haya láminas ===== */
{id:"es",arbol:"druida",n:"Espina",lema:"El bosque contesta con espinas.",tono:"#3f5b2e",N:[
 ["es1","Bola de espinas","P",3,"estrella",1,0,"","+4 % de daño a distancia por rango."],
 ["es2","Raíces hondas","P",2,"escudo",1,1,"","+5 % de Vida por rango."],
 ["es3","Espinas que se clavan","P",2,"cadena",1,2,"","Tus disparos frenan un 10 % por rango durante 2 s."],
 ["es4","Látigo de espinas","A",1,"cadena",2,0,"","Azotas a un enemigo a 9 pasos o menos y lo arrastras hasta ti; queda Aturdido 0,5 s. Gasta 1 de Poder. Recarga: 7 s."],
 ["es5","Espino","P",2,"estrella",2,1,"es1","Las bolas atraviesan 1 enemigo más por rango."],
 ["es6","Savia amarga","P",2,"gota",2,2,"","10 % de probabilidad, por rango, de dejar Enfermo 3 s."],
 ["es7","Crecimiento de pinchos","A",1,"cadena",3,0,"","Una mata de pinchos a 9 pasos o menos, durante 6 s, que frena y hiere. Recarga: 10 s."],
 ["es8","Látigo doble","P",1,"cadena",3,1,"es4","El Látigo de espinas arrastra a 2 enemigos."],
 ["es9","Zarza que muerde","P",2,"espada",3,2,"es7","+10 % de daño por rango a los enemigos que están en tus pinchos."],
 ["es10","Muro de espinas","A",1,"torre",4,0,"","Una línea de espinas de 6 s que hiere y frena a quien la cruza. Gasta 2 de Poder. Recarga: 14 s."],
 ["es11","Semillas","P",2,"gota",4,1,"","Al deshacer a un enemigo, 10 % de probabilidad por rango de que brote una mata pequeña."],
 ["es12","Pinchos que duran","P",1,"reloj",4,2,"es7","El Crecimiento de pinchos y el Muro de espinas duran el doble."],
 ["es13","Enredadera","A",1,"cadena",5,0,"","Las raíces atrapan 2 s a los enemigos a 6 pasos o menos (a los jefes no). Recarga: 14 s."],
 ["es14","Corteza afilada","P",2,"escudo",5,1,"","Quien te golpea cuerpo a cuerpo recibe un 15 % de ese daño por rango."],
 ["es15","Raíces que aprietan","P",1,"cadena",5,2,"es13","Los atrapados por la Enredadera reciben el doble de daño."],
 ["es16","Cosecha de espinas","A",1,"estrella",6,0,"","9 bolas de espinas en un abanico ancho. Gasta 3 de Poder. Recarga: 16 s."],
 ["es17","Herbolario del Muro","P",1,"bolsa",6,1,"","El refugio de la expedición te cura un 10 % más y el buhonero te cobra un 20 % menos."],
 ["es18","Espinas venenosas","P",2,"gota",6,2,"","+10 % de daño por rango contra enemigos Enfermos."],
 ["es19","Bosque que avanza","P",1,"cadena",7,0,"es16","La Cosecha de espinas deja matas de pinchos sobre los enemigos que alcanza."],
 ["es20","Ciclo de la vida","P",1,"corazon",7,2,"","Cada enemigo que muere en tus pinchos te devuelve 0,5 de Poder."],
 ["es21","Despertar del bosque","R",1,"estrella",8,1,"es19","Una vez por salida: durante 10 s, cada segundo brotan pinchos bajo los enemigos cercanos. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"fo",arbol:"druida",n:"Forma",lema:"Lobo, pantera u oso: el bosque elige.",tono:"#6b4a2e",N:[
 ["fo1","Bastón de asta","P",3,"espada",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["fo2","Pelaje grueso","P",2,"escudo",1,1,"","Recibes un 2 % menos de daño por rango."],
 ["fo3","Instinto animal","P",2,"ojo",1,2,"","+1 de Defensa por rango."],
 ["fo4","Forma de lobo","A",1,"bota",2,0,"","Durante 8 s vas un 30 % más rápido y atacas un 20 % más deprisa. Solo una forma a la vez. Recarga: 12 s."],
 ["fo5","Mordisco","P",2,"gota",2,1,"","En cualquier forma, 10 % de probabilidad por rango de que el golpe haga sangrar 3 s."],
 ["fo6","Aullido","P",2,"viento",2,2,"","Al entrar en una forma, los enemigos cercanos quedan Acobardados 1 s por rango."],
 ["fo7","Forma de pantera","A",1,"ojo",3,0,"","Durante 8 s, +25 % de crítico, y cada 3 s saltas sobre el enemigo más cercano a 9 pasos o menos y lo golpeas. Recarga: 12 s."],
 ["fo8","Lobo que no para","P",1,"reloj",3,1,"fo4","La Forma de lobo dura 4 s más."],
 ["fo9","Forma de oso","A",1,"escudo",3,2,"","Durante 8 s tienes un escudo del 30 % de la Vida, recibes un 20 % menos de daño y tus golpes empujan. Recarga: 14 s."],
 ["fo10","Garras","P",2,"espada",4,0,"","En forma animal, +8 % de daño por rango."],
 ["fo11","Salvaje","P",2,"corazon",4,1,"","En forma animal, te curas un 1 % de la Vida por rango con cada enemigo deshecho."],
 ["fo12","Zarpazo de pantera","P",1,"estrella",4,2,"fo7","El salto de la pantera Aturde 0,5 s."],
 ["fo13","Embestida del oso","A",1,"bota",5,0,"","Cargas 9 pasos en línea recta; empujas y Aturdes 1 s a los que arrollas. Recarga: 9 s."],
 ["fo14","Sentidos agudos","P",2,"bota",5,1,"","+3 % de velocidad por rango."],
 ["fo15","Oso pardo","P",1,"escudo",5,2,"fo9","En Forma de oso, tus golpes Aturden 0,3 s."],
 ["fo16","Rugido de la bestia","A",1,"viento",6,0,"","Acobarda 3 s a los enemigos a 9 pasos o menos y te da +20 % de daño durante 4 s. Recarga: 16 s."],
 ["fo17","Cambiaformas","P",2,"corazon",6,1,"","Al entrar en una forma te curas un 5 % de la Vida por rango."],
 ["fo18","Piel de bestia","P",2,"espada",6,2,"","+1 de Penetración cuerpo a cuerpo por rango."],
 ["fo19","Bestia sin freno","P",1,"sol",7,0,"fo16","En cualquier forma no te afectan Aturdido ni Debilitado."],
 ["fo20","Sangre de bestia","P",1,"corazon",7,2,"","En forma animal recuperas un 1 % de la Vida por segundo."],
 ["fo21","Señor de las bestias","R",1,"sol",8,1,"fo19","Una vez por salida: durante 10 s tienes a la vez las tres formas. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"sv",arbol:"druida",n:"Savia",lema:"Lo que crece, cura.",tono:"#5d7a3a",N:[
 ["sv1","Savia viva","P",3,"gota",1,0,"","Tus curas curan un 10 % más por rango."],
 ["sv2","Poder del bosque","P",2,"gota",1,1,"","+1 de Poder máximo por rango."],
 ["sv3","Musgo","P",2,"reloj",1,2,"","Recuperas el Poder un 10 % más deprisa por rango."],
 ["sv4","Baya de poder","A",1,"corazon",2,0,"","Te curas un 15 % de la Vida y te quitas los estados. Gasta 1 de Poder. Recarga: 8 s."],
 ["sv5","Armadura de corteza","A",1,"escudo",2,1,"","Un escudo del 20 % de tu Vida que dura 6 s. Recarga: 14 s."],
 ["sv6","Plaga de insectos","A",1,"estrella",2,2,"","Un enjambre sobre 2 enemigos a 9 pasos o menos: 3 s de daño, y quedan Enfermos. Gasta 1 de Poder. Recarga: 9 s."],
 ["sv7","Esporas","P",2,"gota",3,0,"","Al curarte, 25 % de probabilidad por rango de dejar Enfermos 2 s a los enemigos cercanos."],
 ["sv8","Baya doble","P",1,"corazon",3,1,"sv4","La Baya de poder además te da 1 de Poder."],
 ["sv9","Nube de niebla","A",1,"viento",3,2,"","Una niebla de 6 s donde estás; dentro, los enemigos te hacen un 25 % menos de daño. Recarga: 16 s."],
 ["sv10","Enjambre","P",2,"estrella",4,0,"sv6","La Plaga de insectos alcanza a 1 enemigo más por rango."],
 ["sv11","Raíz que bebe","P",2,"corazon",4,1,"","Al deshacer a un enemigo Enfermo recuperas un 1 % de la Vida por rango."],
 ["sv12","Recuperación natural","A",1,"gota",4,2,"","Recuperas 3 de Poder. Recarga: 20 s."],
 ["sv13","Círculo de esporas","A",1,"circulo",5,0,"","Marca a 3 enemigos: durante 6 s, cada segundo tienen un 50 % de recibir un golpe. Gasta 2 de Poder. Recarga: 14 s."],
 ["sv14","Floración","P",2,"corazon",5,1,"","Al abrir un cofre te curas un 5 % de la Vida por rango."],
 ["sv15","Niebla espesa","P",1,"viento",5,2,"sv9","La Nube de niebla además frena a los enemigos."],
 ["sv16","Árbol sanador","A",1,"torre",6,0,"","Un círculo de 8 s en el que te curas un 2 % de la Vida por segundo. Gasta 2 de Poder. Recarga: 20 s."],
 ["sv17","Hongo de la suerte","P",2,"bolsa",6,1,"","10 % de probabilidad, por rango, de que un cofre te dé un material más."],
 ["sv18","Raíces profundas","P",1,"torre",6,2,"sv16","El Árbol sanador dura el doble y frena a los enemigos que entran."],
 ["sv19","Polen","P",1,"viento",7,0,"","Al curarte, +10 % de velocidad durante 3 s."],
 ["sv20","Ciclo eterno","P",1,"corazon",7,2,"","Una vez por salida, si caes, vuelves con el 50 % de la Vida en un estallido de esporas."],
 ["sv21","Corazón del bosque","R",1,"corazon",8,1,"sv19","Una vez por salida: durante 10 s te curas un 3 % de la Vida por segundo, las habilidades no gastan Poder y las esporas enferman a todo lo cercano. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== MAGO DEL GREMIO (2026-12-09, aprobado por Nacho en el chat). Usa Poder. Sin torretas ni autómatas (serían figuras nuevas) ===== */
{id:"al",arbol:"mago",n:"Alquimia",lema:"Un frasco para cada problema.",tono:"#3f6b3a",N:[
 ["al1","Frasco alquímico","P",3,"gota",1,0,"","+4 % de daño a distancia por rango."],
 ["al2","Mezcla potente","P",2,"estrella",1,1,"","+3 % de crítico con los frascos por rango."],
 ["al3","Pulso firme","P",2,"reloj",1,2,"","Lanzas un 5 % más deprisa por rango."],
 ["al4","Frasco de fuego","A",1,"llama",2,0,"","Estalla en llamas: daña a los de alrededor y los deja ardiendo 3 s. Gasta 1 de Poder. Recarga: 6 s."],
 ["al5","Ácido corrosivo","P",2,"gota",2,1,"","10 % de probabilidad, por rango, de dejar Debilitado 2 s."],
 ["al6","Salpicadura","P",2,"estrella",2,2,"al1","Cada frasco salpica un 20 % de su daño por rango a los de alrededor."],
 ["al7","Frasco de escarcha","A",1,"gota",3,0,"","Congela la zona: los enemigos van un 60 % más lentos durante 3 s. Gasta 1 de Poder. Recarga: 9 s."],
 ["al8","Napalm","P",1,"llama",3,1,"al4","El Frasco de fuego deja el suelo ardiendo 4 s."],
 ["al9","Charco de ácido","A",1,"gota",3,2,"","Un charco de 6 s que hiere y debilita. Gasta 2 de Poder. Recarga: 14 s."],
 ["al10","Destilado","P",2,"llama",4,0,"","Tus quemaduras y tu ácido hacen un 10 % más de daño por rango."],
 ["al11","Frasco doble","P",2,"estrella",4,1,"","10 % de probabilidad, por rango, de lanzar dos frascos."],
 ["al12","Hielo que quiebra","P",1,"gota",4,2,"al7","Los enemigos congelados reciben un 25 % más de daño."],
 ["al13","Gran redoma","A",1,"sol",5,0,"","Un frasco enorme que estalla en un área grande y hace el triple de daño. Gasta 3 de Poder. Recarga: 16 s."],
 ["al14","Vapores","P",2,"viento",5,1,"","Los frascos dejan una nube que enferma 1 s por rango."],
 ["al15","Reacción en cadena","P",1,"estrella",5,2,"","Los que mueren por tus frascos estallan y dañan a los de al lado."],
 ["al16","Elixir del gremio","A",1,"corazon",6,0,"","Te curas un 20 % de la Vida y atacas un 20 % más deprisa durante 5 s. Recarga: 18 s."],
 ["al17","Grabadora del gremio","P",1,"llave",6,1,"","Las runas de la Herrería te cuestan un 25 % menos."],
 ["al18","Redoma que rebota","P",2,"estrella",6,2,"","El frasco rebota a 1 enemigo más por rango."],
 ["al19","Lluvia de redomas","P",1,"llama",7,0,"al13","La Gran redoma deja 3 charcos de fuego alrededor al estallar."],
 ["al20","Catalizador","P",1,"reloj",7,2,"","Cada 5 frascos, el siguiente es crítico."],
 ["al21","La Gran Obra","R",1,"sol",8,1,"al19","Una vez por salida: durante 10 s cada frasco quema, congela y debilita a la vez, y las habilidades no gastan Poder. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"ng",arbol:"mago",n:"Engranaje",lema:"Si no funciona, más vapor.",tono:"#5a5a4a",N:[
 ["ng1","Guantelete mecánico","P",3,"mano",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["ng2","Delantal de cuero","P",2,"escudo",1,1,"","+5 % de Vida por rango."],
 ["ng3","Muelles","P",2,"bota",1,2,"","+3 % de velocidad por rango."],
 ["ng4","Puño propulsado","A",1,"mano",2,0,"","Un puñetazo de vapor que empuja 6 pasos y Aturde 0,5 s. Recarga: 7 s."],
 ["ng5","Engranajes afilados","P",2,"espada",2,1,"","+1 de Penetración cuerpo a cuerpo por rango."],
 ["ng6","Blindaje","P",2,"escudo",2,2,"","Recibes un 2 % menos de daño por rango."],
 ["ng7","Escudo de vapor","A",1,"escudo",3,0,"","Un escudo del 20 % de tu Vida durante 6 s; al romperse suelta vapor que frena. Recarga: 14 s."],
 ["ng8","Doble pistón","P",1,"mano",3,1,"ng4","El Puño propulsado golpea a todo lo que hay en línea."],
 ["ng9","Mina de engranajes","A",1,"circulo",3,2,"","Una mina que estalla al pisarla. Puedes tener 2. Recarga: 6 s."],
 ["ng10","Bobina de rayos","A",1,"sol",4,0,"","Un rayo que salta entre 4 enemigos. Gasta 2 de Poder. Recarga: 9 s."],
 ["ng11","Sobrecarga","P",2,"llama",4,1,"","+10 % de daño por rango durante 3 s tras usar una habilidad."],
 ["ng12","Minas en serie","P",1,"circulo",4,2,"ng9","Puedes tener 3 minas, y estallan en cadena."],
 ["ng13","Salto de muelle","A",1,"bota",5,0,"","Saltas 9 pasos hacia delante y al caer empujas a los de alrededor. Recarga: 8 s."],
 ["ng14","Remaches","P",2,"escudo",5,1,"","Al recibir un golpe cuerpo a cuerpo, 10 % de probabilidad por rango de Aturdir 0,5 s al atacante."],
 ["ng15","Bobina doble","P",1,"sol",5,2,"ng10","La Bobina de rayos salta a 3 enemigos más."],
 ["ng16","Campo de estática","A",1,"circulo",6,0,"","Una zona de 6 s a tu alrededor que hiere cada medio segundo y frena. Gasta 2 de Poder. Recarga: 16 s."],
 ["ng17","Manitas del gremio","P",1,"llave",6,1,"","Mejorar en la Herrería te cuesta un 15 % menos."],
 ["ng18","Recarga rápida","P",2,"reloj",6,2,"","Todas tus recargas son un 5 % más cortas por rango."],
 ["ng19","Tormenta de chispas","P",1,"sol",7,0,"ng16","El Campo de estática te sigue."],
 ["ng20","Autorreparación","P",1,"llave",7,2,"","Con escudo puesto recuperas un 1 % de la Vida por segundo."],
 ["ng21","Armadura del Engranaje","R",1,"escudo",8,1,"ng19","Una vez por salida: durante 10 s tienes un escudo del 40 % de la Vida, tus golpes empujan y cada golpe cuerpo a cuerpo suelta un rayo a un enemigo cercano. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"ar",arbol:"mago",n:"Arcanos",lema:"Siete escuelas y un solo gremio.",tono:"#4a4a7a",N:[
 ["ar1","Conjuración","P",2,"ojo",1,0,"","+10 % de alcance por rango."],
 ["ar2","Reserva arcana","P",2,"gota",1,1,"","+1 de Poder máximo por rango."],
 ["ar3","Recuperación","P",2,"reloj",1,2,"","Recuperas el Poder un 10 % más deprisa por rango."],
 ["ar4","Evocación","A",1,"estrella",2,0,"","Tus 3 siguientes ataques hacen un 50 % más de daño. Gasta 1 de Poder. Recarga: 8 s."],
 ["ar5","Adivinación","P",2,"ojo",2,1,"","Ves en el mapa los cofres cercanos; con el rango 2, también la salida."],
 ["ar6","Abjuración","A",1,"corazon",2,2,"","Te curas un 15 % de la Vida y te quitas los estados. Gasta 1 de Poder. Recarga: 12 s."],
 ["ar7","Ilusión","A",1,"circulo",3,0,"","Un doble ilusorio atrae a los enemigos 6 s, y los que están cerca te hacen un 25 % menos de daño durante 4 s. Gasta 1 de Poder. Recarga: 16 s."],
 ["ar8","Encantamiento","P",2,"viento",3,1,"","Tus habilidades de daño tienen un 10 % de probabilidad por rango de Acobardar 2 s."],
 ["ar9","Nigromancia","A",1,"estrella",3,2,"","El enemigo más fuerte a la vista recibe 3 golpes; si cae, te devuelve 2 de Poder. Gasta 2 de Poder. Recarga: 12 s."],
 ["ar10","Transmutación","P",2,"bolsa",4,0,"","Al deshacer a un enemigo, 5 % de probabilidad por rango de que suelte 3 de oro."],
 ["ar11","Arcanos","A",1,"sol",4,1,"","Durante 6 s tus habilidades cuestan 1 de Poder menos. Recarga: 20 s."],
 ["ar12","Duplicación","P",1,"circulo",4,2,"ar7","La Ilusión dura el doble y al acabar estalla."],
 ["ar13","Preparación","P",1,"reloj",5,0,"","En cada sala, tu primera habilidad no gasta Poder."],
 ["ar14","Sabio del gremio","P",2,"pluma",5,1,"","+5 % de experiencia por rango al volver de cada salida."],
 ["ar15","Contraconjuro","P",2,"escudo",5,2,"","Los golpes que te llegan de lejos te hacen un 10 % menos de daño por rango."],
 ["ar16","Rayo arcano","A",1,"sol",6,0,"","Un rayo en línea recta que lo atraviesa todo. Gasta 2 de Poder. Recarga: 12 s."],
 ["ar17","Biblioteca del gremio","P",1,"pluma",6,1,"","Los encargos del Filo te pagan un 10 % más."],
 ["ar18","Foco perfecto","P",2,"sol",6,2,"","Con el Poder lleno, +10 % de daño por rango."],
 ["ar19","Rayo que encadena","P",1,"sol",7,0,"ar16","Al final, el Rayo arcano salta a 3 enemigos."],
 ["ar20","Mente brillante","P",1,"reloj",7,2,"","Cada habilidad que usas quita 0,5 s a la recarga de las demás."],
 ["ar21","Tormenta arcana","R",1,"sol",8,1,"ar19","Una vez por salida: durante 8 s caen rayos arcanos sobre los enemigos cercanos cada medio segundo, y recuperas Poder sin parar. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== NO MUERTO BRUJO (2026-12-09, diseñado por Claude por encargo de Nacho; lo probará y dirá). Usa Poder; sus pactos se pagan con Vida ===== */
{id:"pc",arbol:"brujo",n:"Pacto",lema:"Todo tiene precio. Él ya pagó con la vida.",tono:"#5a2a4a",N:[
 ["pc1","Fuego fatuo","P",3,"llama",1,0,"","+4 % de daño a distancia por rango."],
 ["pc2","Huesos duros","P",2,"escudo",1,1,"","+5 % de Vida por rango."],
 ["pc3","Ritmo oscuro","P",2,"reloj",1,2,"","Disparas un 5 % más deprisa por rango."],
 ["pc4","Sacrificio oscuro","A",1,"corazon",2,0,"","Pierdes un 5 % de la Vida y golpeas con fuerza a un enemigo a 6 pasos o menos. Recarga: 6 s."],
 ["pc5","Pacto de fuerza","P",2,"espada",2,1,"","Tras pagar Vida en un pacto, tu siguiente ataque hace un 25 % más de daño por rango."],
 ["pc6","Respiro diabólico","P",2,"gota",2,2,"","Al deshacer a un enemigo, 10 % de probabilidad por rango de recuperar 1 de Poder."],
 ["pc7","Pacto de sabiduría","A",1,"gota",3,0,"","Pierdes un 5 % de la Vida y recuperas 3 de Poder. Recarga: 12 s."],
 ["pc8","Sacrificio mayor","P",1,"estrella",3,1,"pc4","El Sacrificio oscuro alcanza también a los de alrededor."],
 ["pc9","Protección oscura","A",1,"escudo",3,2,"","Pierdes un 5 % de la Vida y ganas un escudo del 25 % durante 6 s. Recarga: 14 s."],
 ["pc10","Sangre por fuego","P",2,"llama",4,0,"","Con menos de la mitad de la Vida, +8 % de daño por rango."],
 ["pc11","Bendición diabólica","P",2,"corazon",4,1,"","Al deshacer a un enemigo te curas un 1 % de la Vida por rango."],
 ["pc12","Coraza de huesos","P",1,"escudo",4,2,"pc9","Con la Protección oscura puesta, quien te golpea cuerpo a cuerpo recibe un 20 % del daño."],
 ["pc13","Transferencia oscura","A",1,"mano",5,0,"","Drenas a un enemigo a 9 pasos o menos: le golpeas y te curas un 10 % de la Vida. Gasta 2 de Poder. Recarga: 10 s."],
 ["pc14","Pacto sin dolor","P",2,"corazon",5,1,"","Tus pactos te quitan un 1 % menos de Vida por rango."],
 ["pc15","Drenaje doble","P",1,"mano",5,2,"pc13","La Transferencia oscura drena a 2 enemigos."],
 ["pc16","Pacto de habilidad","A",1,"estrella",6,0,"","Pierdes un 10 % de la Vida; durante 6 s tus disparos salen dobles. Recarga: 18 s."],
 ["pc17","Deudas de sangre","P",1,"bolsa",6,1,"","Los encargos del Filo te pagan un 10 % más."],
 ["pc18","Truco diabólico","P",2,"llave",6,2,"","10 % de probabilidad, por rango, de que una habilidad no gaste Poder."],
 ["pc19","Pacto que atraviesa","P",1,"estrella",7,0,"pc16","Durante el Pacto de habilidad, tus disparos atraviesan."],
 ["pc20","Sed de almas","P",1,"gota",7,2,"","Al deshacer a un enemigo con el Poder vacío, recuperas 2 de Poder."],
 ["pc21","Gran pacto","R",1,"llama",8,1,"pc19","Una vez por salida: durante 10 s las habilidades no gastan Poder pero cada una te quita un 3 % de la Vida, y haces un 40 % más de daño. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"md",arbol:"brujo",n:"Maldición",lema:"Los feéricos no olvidan una deuda.",tono:"#3a4a6b",N:[
 ["md1","Mal de ojo","P",3,"ojo",1,0,"","+3 % de crítico por rango."],
 ["md2","Mirada vacía","P",2,"ojo",1,1,"","+1 de Defensa por rango."],
 ["md3","Susurro","P",2,"viento",1,2,"","Los enemigos te hacen un 4 % menos de daño por rango."],
 ["md4","Maldición feérica","A",1,"ojo",2,0,"","Maldices a un enemigo a 12 pasos o menos: durante 6 s recibe un 25 % más de daño. Gasta 1 de Poder. Recarga: 6 s."],
 ["md5","Maldición contagiosa","P",2,"cadena",2,1,"md4","Al deshacer a un maldito, la maldición salta a 1 enemigo cercano más por rango."],
 ["md6","Debilidad","P",2,"gota",2,2,"","10 % de probabilidad, por rango, de dejar Debilitado 2 s."],
 ["md7","Susurros feéricos","A",1,"viento",3,0,"","Los 2 enemigos más cercanos a 9 pasos o menos quedan Acobardados 3 s. Gasta 1 de Poder. Recarga: 9 s."],
 ["md8","Maldición larga","P",1,"reloj",3,1,"md4","La Maldición feérica dura el doble."],
 ["md9","Dominación feérica","A",1,"mano",3,2,"","Un enemigo a 6 pasos o menos queda Aturdido 3 s (a los jefes, 1 s). Gasta 2 de Poder. Recarga: 14 s."],
 ["md10","Pesadilla","P",2,"estrella",4,0,"","Los enemigos Acobardados reciben un 10 % más de daño por rango."],
 ["md11","Ojo del abismo","P",2,"ojo",4,1,"","+10 % de daño por rango contra los malditos."],
 ["md12","Susurros que se extienden","P",1,"viento",4,2,"md7","Los Susurros feéricos alcanzan a 4 enemigos."],
 ["md13","Hechizo de sueño","A",1,"circulo",5,0,"","Los enemigos a 6 pasos o menos quedan Aturdidos 2 s. Gasta 2 de Poder. Recarga: 18 s."],
 ["md14","Pagar en sombras","P",2,"bolsa",5,1,"","Un 5 % menos de precio por rango en el Mercado."],
 ["md15","Sueño profundo","P",1,"reloj",5,2,"md13","El Hechizo de sueño dura el doble."],
 ["md16","Marca del brujo","A",1,"estrella",6,0,"","Maldices a todos los enemigos a la vista durante 4 s. Gasta 2 de Poder. Recarga: 16 s."],
 ["md17","Lazos feéricos","P",2,"cadena",6,1,"","Los malditos van un 10 % más lentos por rango."],
 ["md18","Maldición de la corona","P",2,"llama",6,2,"","Al maldecir, el enemigo pierde de golpe un 5 % de su Vida por rango."],
 ["md19","Marca que consume","P",1,"estrella",7,0,"md16","Los malditos que mueren estallan y dañan a los de al lado."],
 ["md20","Invisible para ellos","P",1,"ojo",7,2,"","Los enemigos malditos te hacen un 25 % menos de daño."],
 ["md21","Reino olvidado","R",1,"ojo",8,1,"md19","Una vez por salida: durante 8 s todos los enemigos cercanos quedan malditos y Acobardados. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"se",arbol:"brujo",n:"Sepulcro",lema:"Lleva la corona de un reino que nadie recuerda.",tono:"#3a5a5a",N:[
 ["se1","Bastón de calavera","P",3,"espada",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["se2","Osificado","P",2,"escudo",1,1,"","Recibes un 2 % menos de daño por rango."],
 ["se3","Frío de la tumba","P",2,"gota",1,2,"","Tus golpes cuerpo a cuerpo frenan un 10 % por rango durante 2 s."],
 ["se4","Lanza de hueso","A",1,"espada",2,0,"","Una lanza de hueso que lo atraviesa todo. Recarga: 6 s."],
 ["se5","Hueso que se suelda","P",2,"corazon",2,1,"","Recuperas un 0,3 % de la Vida por segundo por rango."],
 ["se6","Hambre","P",2,"corazon",2,2,"","Cada golpe cuerpo a cuerpo te cura un 0,5 % de la Vida por rango."],
 ["se7","Muro de huesos","A",1,"torre",3,0,"","Una línea de huesos de 6 s que frena mucho a quien la cruza. Recarga: 14 s."],
 ["se8","Lanza afilada","P",1,"gota",3,1,"se4","La Lanza de hueso hace sangrar 3 s."],
 ["se9","Corona de calaveras","A",1,"circulo",3,2,"","Tres calaveras giran a tu alrededor durante 8 s y muerden a los que se acercan. Recarga: 16 s."],
 ["se10","Toque helado","P",2,"gota",4,0,"","+10 % de daño por rango contra enemigos frenados."],
 ["se11","Polvo y hueso","P",2,"escudo",4,1,"","Aturdido y Debilitado te duran un 25 % menos por rango."],
 ["se12","Calaveras que muerden","P",1,"circulo",4,2,"se9","La Corona de calaveras dura el doble."],
 ["se13","Despertar a los muertos","A",1,"estrella",5,0,"","Durante 8 s, los enemigos que deshaces estallan en huesos y dañan a los de alrededor. Gasta 2 de Poder. Recarga: 18 s."],
 ["se14","Sin sangre","P",1,"gota",5,1,"","No te afecta Enfermo."],
 ["se15","Muro alto","P",1,"torre",5,2,"se7","El Muro de huesos dura el doble y hiere a quien lo cruza."],
 ["se16","Aliento de la tumba","A",1,"viento",6,0,"","Un cono de frío por delante: daña y frena un 50 % durante 3 s. Gasta 2 de Poder. Recarga: 9 s."],
 ["se17","Saqueador de tumbas","P",1,"bolsa",6,1,"","Cada cofre tiene un 15 % de darte un material más."],
 ["se18","Huesos de hierro","P",2,"espada",6,2,"","+1 de Penetración cuerpo a cuerpo por rango."],
 ["se19","Tumba helada","P",1,"gota",7,0,"se16","El Aliento de la tumba deja el suelo helado 4 s."],
 ["se20","Ya estuve muerto","P",1,"corazon",7,2,"","Una vez por salida, si caes, vuelves con el 30 % de la Vida."],
 ["se21","Rey de la cripta","R",1,"torre",8,1,"se19","Una vez por salida: durante 10 s recibes un 40 % menos de daño, tus golpes cuerpo a cuerpo estallan alrededor y recuperas un 2 % de la Vida por segundo. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== CUERVO BARDO (2026-12-09, diseñado por Claude por encargo de Nacho; lo probará y dirá). Usa Poder ===== */
{id:"ca",arbol:"cuervo",n:"Canción",lema:"Canta lo que vio volar.",tono:"#6b3a7a",N:[
 ["ca1","Voz clara","P",3,"pluma",1,0,"","+4 % de daño a distancia por rango."],
 ["ca2","Pulmones","P",2,"gota",1,1,"","+1 de Poder máximo por rango."],
 ["ca3","Compás","P",2,"reloj",1,2,"","Disparas un 5 % más deprisa por rango."],
 ["ca4","Canción de salud","A",1,"corazon",2,0,"","Te curas un 20 % de la Vida a lo largo de 4 s. Gasta 1 de Poder. Recarga: 12 s."],
 ["ca5","Inspirar","P",2,"sol",2,1,"","Tras cantar (usar una habilidad), +10 % de daño por rango durante 4 s."],
 ["ca6","Melodía curativa","A",1,"gota",2,2,"","Te quitas los estados y durante 3 s no te entran. Recarga: 14 s."],
 ["ca7","Canción repulsora","A",1,"viento",3,0,"","Empujas lejos a todos los enemigos a 9 pasos o menos. Gasta 1 de Poder. Recarga: 10 s."],
 ["ca8","Estribillo","P",1,"corazon",3,1,"ca4","La Canción de salud cura un 10 % más."],
 ["ca9","Canción del miedo","A",1,"estrella",3,2,"","Los enemigos a 9 pasos o menos quedan Acobardados 3 s. Gasta 2 de Poder. Recarga: 14 s."],
 ["ca10","Persuadir","P",2,"pluma",4,0,"","Los enemigos Acobardados reciben un 10 % más de daño por rango."],
 ["ca11","Canción protectora","A",1,"escudo",4,1,"","Un escudo del 25 % de tu Vida durante 6 s. Gasta 1 de Poder. Recarga: 14 s."],
 ["ca12","Eco del miedo","P",1,"reloj",4,2,"ca9","La Canción del miedo dura 2 s más."],
 ["ca13","Canción del descanso","A",1,"gota",5,0,"","Recuperas 3 de Poder. Recarga: 20 s."],
 ["ca14","Melodía distractora","P",2,"viento",5,1,"","10 % de probabilidad, por rango, de que tus disparos dejen Debilitado 2 s."],
 ["ca15","Coro","P",1,"viento",5,2,"ca7","La Canción repulsora además Aturde 1 s."],
 ["ca16","Balada de guerra","A",1,"sol",6,0,"","Durante 8 s atacas un 25 % más deprisa y vas un 15 % más rápido. Gasta 2 de Poder. Recarga: 18 s."],
 ["ca17","Juglar de Varek's Hold","P",1,"bolsa",6,1,"","+10 % de experiencia al volver de cada salida."],
 ["ca18","Armonía","P",2,"corazon",6,2,"","Tus curas curan un 10 % más por rango."],
 ["ca19","Himno","P",1,"sol",7,0,"ca16","La Balada de guerra dura el doble."],
 ["ca20","Última nota","P",1,"corazon",7,2,"","Al bajar de un cuarto de la Vida te curas un 20 % (como mucho, una vez cada 40 s)."],
 ["ca21","Canción del Muro","R",1,"sol",8,1,"ca19","Una vez por salida: durante 10 s te curas un 2 % de la Vida por segundo, haces un 30 % más de daño y los enemigos cercanos quedan Acobardados. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"la",arbol:"cuervo",n:"Laúd",lema:"Si la canción no basta, el laúd pesa.",tono:"#7a4a2a",N:[
 ["la1","Laúd de guerra","P",3,"espada",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["la2","Caja de resonancia","P",2,"escudo",1,1,"","+5 % de Vida por rango."],
 ["la3","Cuerdas tensas","P",2,"reloj",1,2,"","Atacas un 4 % más deprisa por rango."],
 ["la4","Acorde roto","A",1,"circulo",2,0,"","Un golpe en círculo que empuja y Aturde 0,5 s a los que tienes cerca. Recarga: 8 s."],
 ["la5","Golpe con eco","P",2,"viento",2,1,"","10 % de probabilidad, por rango, de que el golpe dañe también a los de al lado."],
 ["la6","Ritmo","P",2,"reloj",2,2,"","Cada tercer golpe seguido hace un 20 % más de daño por rango."],
 ["la7","Solo de laúd","A",1,"estrella",3,0,"","Durante 2 s golpeas a una velocidad endiablada. Recarga: 14 s."],
 ["la8","Acorde que retumba","P",1,"circulo",3,1,"la4","El Acorde roto hace el doble de daño."],
 ["la9","Nota grave","A",1,"viento",3,2,"","Una onda en cono por delante que daña y deja Debilitado 3 s. Recarga: 9 s."],
 ["la10","Cuerdas de acero","P",2,"espada",4,0,"","+1 de Penetración cuerpo a cuerpo por rango."],
 ["la11","Público","P",2,"ojo",4,1,"","+2 % de daño por rango por cada enemigo que tienes pegado (hasta 5)."],
 ["la12","Solo eterno","P",1,"reloj",4,2,"la7","El Solo de laúd dura 2 s más."],
 ["la13","Gira de despedida","A",1,"bota",5,0,"","Cruzas 9 pasos en línea recta golpeando a todo lo que pillas. Recarga: 10 s."],
 ["la14","Contrapunto","P",2,"escudo",5,1,"","Al recibir un golpe cuerpo a cuerpo, 10 % de probabilidad por rango de Aturdir 0,5 s al atacante."],
 ["la15","Nota sostenida","P",1,"viento",5,2,"la9","La Nota grave deja el suelo vibrando 4 s: frena a quien lo pisa."],
 ["la16","Gran final","A",1,"sol",6,0,"","Un golpe enorme a un enemigo pegado que Aturde 2 s a los de alrededor. Gasta 2 de Poder. Recarga: 16 s."],
 ["la17","Afinador","P",1,"llave",6,1,"","Mejorar en la Herrería te cuesta un 15 % menos."],
 ["la18","Ovación","P",2,"gota",6,2,"","Al deshacer a un enemigo cuerpo a cuerpo recuperas 0,5 de Poder por rango."],
 ["la19","Bis","P",1,"estrella",7,0,"la16","Tras el Gran final, tu siguiente golpe es crítico."],
 ["la20","Tempo","P",1,"reloj",7,2,"","Tras usar una habilidad atacas un 20 % más deprisa durante 3 s."],
 ["la21","Concierto salvaje","R",1,"circulo",8,1,"la19","Una vez por salida: durante 8 s cada golpe cuerpo a cuerpo es un acorde en círculo que empuja y Aturde 0,3 s. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"vu",arbol:"cuervo",n:"Vuelo",lema:"Nadie atrapa a un cuervo.",tono:"#2e2e3e",N:[
 ["vu1","Pie veloz","P",3,"bota",1,0,"","+3 % de velocidad por rango."],
 ["vu2","Plumas negras","P",2,"pluma",1,1,"","+1 de Defensa por rango."],
 ["vu3","Ojo de cuervo","P",2,"ojo",1,2,"","+5 % de alcance por rango."],
 ["vu4","Aleteo","A",1,"pluma",2,0,"","Saltas 6 pasos hacia atrás, lejos del enemigo más cercano. Recarga: 6 s."],
 ["vu5","Graznido","P",2,"viento",2,1,"","Al recibir un golpe, 10 % de probabilidad por rango de Acobardar 1 s al atacante."],
 ["vu6","Pluma afilada","P",2,"pluma",2,2,"","10 % de probabilidad, por rango, de que el disparo salga doble."],
 ["vu7","Bandada","A",1,"pluma",3,0,"","Una bandada de cuervos picotea durante 3 s a los enemigos alrededor de tu blanco. Gasta 1 de Poder. Recarga: 10 s."],
 ["vu8","Alas fuertes","P",1,"pluma",3,1,"vu4","El Aleteo tiene 2 cargas."],
 ["vu9","Lluvia de plumas","A",1,"estrella",3,2,"","Lanzas 7 disparos en abanico. Gasta 2 de Poder. Recarga: 9 s."],
 ["vu10","Vuelo rasante","P",2,"bota",4,0,"","Tras el Aleteo, +20 % de daño por rango durante 2 s."],
 ["vu11","Mensajero","P",2,"ojo",4,1,"","Ves en el mapa los cofres cercanos; con el rango 2, también la salida."],
 ["vu12","Bandada grande","P",1,"pluma",4,2,"vu7","La Bandada dura el doble y cubre más."],
 ["vu13","Plumaje","A",1,"ojo",5,0,"","Durante 4 s no te atacan mientras tú no ataques. Recarga: 16 s."],
 ["vu14","Carroñero","P",2,"bolsa",5,1,"","Los cofres te dan un 8 % más de oro por rango."],
 ["vu15","Plumas que cortan","P",1,"pluma",5,2,"vu9","La Lluvia de plumas atraviesa."],
 ["vu16","Asesino del cielo","A",1,"bota",6,0,"","Te lanzas sobre un enemigo a 12 pasos o menos y lo golpeas con fuerza. Gasta 2 de Poder. Recarga: 12 s."],
 ["vu17","Cuervo del Muro","P",1,"bolsa",6,1,"","El buhonero de las expediciones te cobra un 15 % menos."],
 ["vu18","Viento de cola","P",2,"viento",6,2,"","Al recibir un golpe, 1 de cada 4 veces: +15 % de velocidad por rango durante 1 s."],
 ["vu19","Picotazo","P",1,"bota",7,0,"vu16","Tras el Asesino del cielo vuelves volando a donde estabas."],
 ["vu20","Augurio","P",1,"ojo",7,2,"","En cada sala, tu primer golpe es crítico."],
 ["vu21","Noche de cuervos","R",1,"pluma",8,1,"vu19","Una vez por salida: durante 10 s una bandada te sigue y picotea a todos los enemigos cercanos, y vas un 30 % más rápido. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
/* ===== FORJADO GUERRERO (2026-12-09, diseñado por Claude por encargo de Nacho; lo probará y dirá). Sin recurso ===== */
{id:"ep",arbol:"forjado",n:"Espadón",lema:"Un tajo, una puerta cerrada.",tono:"#5a3a2a",N:[
 ["ep1","Espadón forjado","P",3,"espada",1,0,"","+4 % de daño cuerpo a cuerpo por rango."],
 ["ep2","Brazos de acero","P",2,"escudo",1,1,"","+5 % de Vida por rango."],
 ["ep3","Tajo largo","P",2,"espada",1,2,"","Tus tajos alcanzan a un enemigo más por rango."],
 ["ep4","Superioridad en combate","A",1,"estrella",2,0,"","Durante 6 s, cada golpe que entra golpea dos veces. Recarga: 14 s."],
 ["ep5","Ataque desarmante","P",2,"mano",2,1,"","10 % de probabilidad, por rango, de dejar Debilitado 3 s."],
 ["ep6","Partir","P",2,"espada",2,2,"","+8 % de daño por rango contra enemigos con más de la mitad de la Vida."],
 ["ep7","Ataque de barrido","A",1,"circulo",3,0,"","Un barrido en círculo que golpea a todos los que tienes cerca. Recarga: 7 s."],
 ["ep8","Superioridad sostenida","P",1,"reloj",3,1,"ep4","La Superioridad en combate dura 3 s más."],
 ["ep9","Ataque de empuje","A",1,"mano",3,2,"","Un tajo de frente que empuja 6 pasos a los que alcanza. Recarga: 8 s."],
 ["ep10","Ataque implacable","P",2,"reloj",4,0,"","Al deshacer a un enemigo cuerpo a cuerpo, 10 % de probabilidad por rango de reponer el Ataque de barrido."],
 ["ep11","Filo pesado","P",2,"espada",4,1,"","+1 de Penetración cuerpo a cuerpo por rango."],
 ["ep12","Barrido doble","P",1,"circulo",4,2,"ep7","El Ataque de barrido golpea dos veces."],
 ["ep13","Carga de oleada","A",1,"bota",5,0,"","Cargas contra un enemigo a 6 pasos o menos, lo golpeas y queda Aturdido 0,5 s. Recarga: 8 s."],
 ["ep14","Ataque amenazador","P",2,"viento",5,1,"","10 % de probabilidad, por rango, de Acobardar 2 s."],
 ["ep15","Oleada que sigue","P",1,"bota",5,2,"ep13","Si la Carga de oleada deshace al enemigo, se recarga al momento."],
 ["ep16","Tajo del Celador","A",1,"espada",6,0,"","Un tajo enorme en arco que golpea con fuerza a todo lo que tienes delante. Recarga: 14 s."],
 ["ep17","Maestro de armas","P",1,"llave",6,1,"","Mejorar en la Herrería te cuesta un 15 % menos."],
 ["ep18","Remate del Celador","P",2,"espada",6,2,"","+10 % de daño por rango contra enemigos con menos de un tercio de la Vida."],
 ["ep19","Tajo que parte la tierra","P",1,"torre",7,0,"ep16","El Tajo del Celador deja una grieta que frena 4 s."],
 ["ep20","Poderío","P",1,"estrella",7,2,"","Cada 10 golpes, el siguiente es crítico."],
 ["ep21","Furia del Celador","R",1,"espada",8,1,"ep19","Una vez por salida: durante 10 s haces un 40 % más de daño, atacas un 30 % más deprisa y cada golpe es un barrido. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"gu",arbol:"forjado",n:"Guardia",lema:"La puerta ya no existe; él sigue de guardia.",tono:"#4a5a6b",N:[
 ["gu1","Piel de guardián","P",3,"escudo",1,0,"","Recibes un 2 % menos de daño por rango."],
 ["gu2","Evasivo","P",2,"bota",1,1,"","+1 de Defensa por rango."],
 ["gu3","Firme","P",2,"torre",1,2,"","Aturdido y Debilitado te duran un 25 % menos por rango."],
 ["gu4","Provocar","A",1,"viento",2,0,"","Atraes hacia ti a los enemigos a 9 pasos o menos. Recarga: 10 s."],
 ["gu5","Indomable","P",2,"escudo",2,1,"","Con más de la mitad de la Vida, recibes un 5 % menos de daño por rango."],
 ["gu6","Segundo aliento","A",1,"corazon",2,2,"","Te curas un 25 % de la Vida. Recarga: 18 s."],
 ["gu7","Muro de acero","A",1,"escudo",3,0,"","Durante 4 s recibes la mitad de daño. Recarga: 16 s."],
 ["gu8","Provocación dura","P",1,"viento",3,1,"gu4","Los que atraes con Provocar quedan Debilitados 3 s."],
 ["gu9","Guardia alta","A",1,"escudo",3,2,"","Durante 3 s paras todos los golpes que te llegan de frente. Recarga: 12 s."],
 ["gu10","Represalia","P",2,"espada",4,0,"","Al recibir un golpe cuerpo a cuerpo, devuelves un 15 % del daño por rango."],
 ["gu11","Aliento largo","P",2,"corazon",4,1,"gu6","El Segundo aliento cura un 10 % más por rango."],
 ["gu12","Contraataque de la guardia","P",1,"estrella",4,2,"gu9","Tras la Guardia alta, tu siguiente golpe es crítico."],
 ["gu13","Grito del celador","A",1,"viento",5,0,"","Los enemigos a 9 pasos o menos quedan Acobardados 2 s y ganas un escudo del 15 % de tu Vida. Recarga: 14 s."],
 ["gu14","Celador incansable","P",2,"corazon",5,1,"","Si llevas 3 s sin que te den, recuperas un 0,5 % de la Vida por segundo por rango."],
 ["gu15","Muro que empuja","P",1,"escudo",5,2,"gu7","Al acabar el Muro de acero empujas a los de alrededor."],
 ["gu16","Guardián de la puerta","A",1,"torre",6,0,"","Durante 8 s, los enemigos a tu alrededor van lentos y tú recibes un 20 % menos de daño. Recarga: 20 s."],
 ["gu17","Veterano del Muro","P",1,"pluma",6,1,"","+10 % de experiencia al volver de cada salida."],
 ["gu18","Último en caer","P",2,"escudo",6,2,"","Con menos de un cuarto de la Vida, recibes un 10 % menos de daño por rango."],
 ["gu19","Puerta cerrada","P",1,"torre",7,0,"gu16","El Guardián de la puerta dura el doble."],
 ["gu20","Sigo de guardia","P",1,"corazon",7,2,"","Una vez por salida, si caes, vuelves con el 50 % de la Vida."],
 ["gu21","La puerta no cae","R",1,"torre",8,1,"gu19","Una vez por salida: durante 8 s no bajas de 1 de Vida, recibes la mitad de daño y empujas a quien te golpea. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
{id:"fj",arbol:"forjado",n:"Forja",lema:"Lo hicieron con runas, no con carne.",tono:"#5a4a7a",N:[
 ["fj1","Onda arcana","P",3,"sol",1,0,"","+4 % de daño a distancia por rango."],
 ["fj2","Núcleo arcano","P",2,"reloj",1,1,"","Disparas un 4 % más deprisa por rango."],
 ["fj3","Alcance de la onda","P",2,"ojo",1,2,"","+5 % de alcance por rango."],
 ["fj4","Media luna","A",1,"sol",2,0,"","Lanzas 3 ondas en abanico. Recarga: 6 s."],
 ["fj5","Onda que corta","P",2,"estrella",2,1,"fj1","Las ondas atraviesan 1 enemigo más por rango."],
 ["fj6","Runas del cuerpo","P",2,"escudo",2,2,"","Al recibir daño, 10 % de probabilidad por rango de ganar un escudo del 5 % de tu Vida."],
 ["fj7","Estallido arcano","A",1,"circulo",3,0,"","Una onda a tu alrededor que golpea y empuja. Recarga: 9 s."],
 ["fj8","Luna llena","P",1,"sol",3,1,"fj4","La Media luna lanza 5 ondas."],
 ["fj9","Sobrecarga del núcleo","A",1,"llama",3,2,"","Durante 6 s disparas un 30 % más deprisa y tus ondas lo atraviesan todo. Recarga: 16 s."],
 ["fj10","Metal vivo","P",2,"corazon",4,0,"","Te curas un 1 % de la Vida por rango con cada enemigo deshecho."],
 ["fj11","Eco arcano","P",2,"estrella",4,1,"","10 % de probabilidad, por rango, de que la onda salga doble."],
 ["fj12","Estallido mayor","P",1,"circulo",4,2,"fj7","El Estallido arcano Aturde 1 s."],
 ["fj13","Puerta arcana","A",1,"viento",5,0,"","Apareces 6 pasos más adelante y dejas una onda donde estabas. Recarga: 8 s."],
 ["fj14","Forjado en la forja","P",2,"llave",5,1,"","Fundir en la Herrería te da 1 lingote más por rango."],
 ["fj15","Puerta doble","P",1,"viento",5,2,"fj13","La Puerta arcana tiene 2 cargas."],
 ["fj16","Rayo del Celador","A",1,"sol",6,0,"","Un rayo en línea recta durante 2 s. Recarga: 12 s."],
 ["fj17","Coraza rúnica","P",1,"escudo",6,1,"","Empiezas cada sala con un escudo del 10 % de tu Vida."],
 ["fj18","Núcleo estable","P",2,"estrella",6,2,"","+3 % de crítico por rango."],
 ["fj19","Rayo ancho","P",1,"sol",7,0,"fj16","El Rayo del Celador es más largo y empuja."],
 ["fj20","Corazón de la forja","P",1,"llama",7,2,"","Con escudo puesto, +15 % de daño."],
 ["fj21","Despertar del Celador","R",1,"sol",8,1,"fj19","Una vez por salida: durante 10 s tienes un escudo del 30 % de la Vida y cada segundo sueltas una onda arcana a tu alrededor. Se recarga al vencer a un jefe o cada 3 dones que elijas."]]},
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
 ["o5","Contener el Olvido","P",3,"reloj",3,2,"","Cada don hace crecer las oleadas un 8 %: con esto crecen 0,8 puntos menos por rango."],
 ["o6","Dejarlo pasar","P",2,"estrella",4,1,"","Cuando no coges ningún don, te curas un 10 % de la Vida por rango."],   /* 2026-12-10 (Nacho): antes «Don repetido» (Otras opciones) */
 ["o7","Veterano del Filo","P",2,"llave",5,0,"","Los encargos del Filo pagan un 10 % más por rango."],
 ["o8","Concentración","P",2,"llama",5,2,"","Tras usar una habilidad, la siguiente se recarga un 10 % antes por rango."],
 ["o9","Buen ojo para los dones","P",2,"sol",6,1,"o6","La probabilidad de que salga un don raro sube 3 puntos por rango."],
 ["o10","Lección aprendida","P",1,"pluma",7,0,"","Si caes, cobras la mitad de la experiencia de lo que llevabas cumplido (sin oro ni materiales)."],
 ["o11","Recuerdo nítido","P",1,"estrella",7,2,"","Tus dones suman más: los normales un 12 % en vez de un 10 %, y los raros un 18 % en vez de un 15 %."],   /* 2026-12-10 (Nacho): antes «Cuarta opción» */
 ["o12","Lo que no se olvida","R",1,"estrella",8,1,"o9","Al ganar una salida eliges uno de tus dones para empezar con él la siguiente. No se acumulan."]]},
/* ===== OFICIO (2026-12-09, aprobado por Nacho): la cuarta rama común. Lo de Varek's Hold y las expediciones: Herrería, Tienda, Filo y carta de ruta.
   Lo leen herreria.js, equipo.js (precios), tienda.js, expedicion.js y rt-ruta.js con RTB.oficio(h,id) (el rango de ese héroe) o
   RTB.compania(id) (el mejor rango de la compañía, para lo que no es de un héroe: el surtido de la Tienda). ===== */
{id:"f",arbol:"com",n:"Oficio",lema:"Lo de casa. Que el oro rinda y el acero mejore.",tono:"#7a5a2a",N:[
 ["f1","Mano de herrero","P",3,"llave",1,0,"","La Herrería te cobra un 5 % menos de oro por rango."],
 ["f2","Fundidor","P",2,"llama",1,2,"","Al fundir una pieza recuperas un 25 % más de oro y un lingote más, por rango."],
 ["f3","Botín de expedición","P",3,"bolsa",2,1,"","El oro que traes de las salidas y expediciones sube un 5 % por rango."],
 ["f4","Temple afortunado","P",2,"estrella",3,0,"f1","Al templar, 10 % de probabilidad por rango de que la pieza salga con un grado más (si le cabe)."],
 ["f5","Encargo urgente","P",1,"reloj",3,2,"","Los encargos de la Herrería quedan listos al momento, sin esperar a la siguiente salida."],
 ["f6","Contactos en el Filo","P",2,"pluma",4,1,"","10 % de probabilidad, por rango, de que un encargo del Filo cumplido pague el doble."],
 ["f7","Runa sin coste","P",2,"llave",5,0,"","15 % de probabilidad, por rango, de que grabar una runa no gaste materiales."],
 ["f8","Cliente de la casa","P",2,"bolsa",5,2,"","Los puestos del Mercado ponen a la venta 1 objeto más en cada sección, por rango (cuenta el mejor de la compañía)."],
 ["f9","Recompensa de élite","P",2,"estrella",6,1,"","En la expedición, los nodos de élite y de cofre pagan un 15 % más de oro por rango."],
 ["f10","Buhonero amigo","P",2,"bolsa",7,0,"","En la expedición, el buhonero te cobra un 15 % menos por rango."],
 ["f11","Precio de amigo","P",1,"llave",7,2,"","La primera compra en el Mercado tras cada salida o expedición te cuesta un 25 % menos."],
 ["f12","Maestro de Varek's Hold","R",1,"torre",8,1,"f9","El Mercado y la Herrería te cobran un 10 % menos y los encargos del Filo te pagan un 10 % más."]]}];
const DOTE={id:"p0",n:"Grito del paladín",t:"D",r:1,g:"sol",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: un grito que empuja a los enemigos cercanos, los deja Aturdidos 2 s y te devuelve un cuarto de la Vida. Se recarga al vencer a un jefe o cada 3 dones que elijas."};
/* la dote de cada árbol de clase (la del paladín es DOTE, p0) */
const DOTES={pal:DOTE,
 orco:{id:"or0",n:"Frenesí bárbaro",t:"D",r:1,g:"llama",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: durante 8 s tienes la Rabia al máximo y no se gasta, atacas un 25 % más deprisa y no pueden Aturdirte. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 enana:{id:"en0",n:"Bendición del clérigo",t:"D",r:1,g:"sol",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: recuperas un 30 % de la Vida, te quitas todos los estados y ganas un escudo del 20 % de tu Vida. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 demonio:{id:"de0",n:"Proyectiles hechiceros",t:"D",r:1,g:"llama",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: gastas todo tu Poder y sueltas en abanico una bola de fuego por cada punto gastado, más una. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 saurio:{id:"sa0",n:"Meditación del monje",t:"D",r:1,g:"circulo",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: recuperas un 30 % de la Vida, llenas el Ki y te quitas todos los estados. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 rata:{id:"ra0",n:"Paso del pícaro",t:"D",r:1,g:"ojo",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: durante 4 s no te atacan, y tu siguiente golpe es un crítico de daño triple. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 druida:{id:"dr0",n:"Trampa druídica",t:"D",r:1,g:"cadena",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: durante 8 s, el suelo a 3 pasos a tu alrededor se llena de espinas que hieren y frenan. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 mago:{id:"ma0",n:"Foco del mago",t:"D",r:1,g:"sol",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: llenas el Poder, y tus 3 siguientes habilidades no lo gastan. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 brujo:{id:"br0",n:"Pacto del brujo",t:"D",r:1,g:"llama",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: pierdes un 10 % de la Vida, golpeas con mucha fuerza a un enemigo a 6 pasos o menos y recuperas todo el Poder. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 cuervo:{id:"ba0",n:"Restauración bárdica",t:"D",r:1,g:"pluma",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: recuperas todo el Poder y te curas un 25 % de la Vida. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 forjado:{id:"fg0",n:"Poderío combativo",t:"D",r:1,g:"espada",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: durante 6 s todos tus golpes son críticos. Se recarga al vencer a un jefe o cada 3 dones que elijas."},
 elfa:{id:"el0",n:"Precisión del explorador",t:"D",r:1,g:"ojo",f:0,c:1,req:[],d:"Dote de clase, tuya desde el nivel 1. Una vez por salida: durante 6 s todas tus flechas son críticos y atraviesan. Se recarga al vencer a un jefe o cada 3 dones que elijas."}};
/* el árbol de clase de cada héroe: por su figura (h.fig) o, si no la tiene, por su clase. Los que aún no tienen árbol propio usan su habilidad de clase y sus hechizos. */
const ARB_FIG={paladin:"pal",orco:"orco",elfa:"elfa",enana:"enana",demonio:"demonio",saurio:"saurio",rata:"rata",druida:"druida",mago:"mago",brujo:"brujo",cuervo:"cuervo",forjado:"forjado"},ARB_CLASE={"Paladín":"pal","Bárbaro":"orco","Explorador":"elfa","Clérigo":"enana","Hechicero":"demonio","Monje":"saurio","Pícaro":"rata","Druida":"druida","Mago":"mago","Brujo":"brujo","Bardo":"cuervo","Guerrero":"forjado"},
 NOM_ARB={pal:"Paladín",orco:"Orco bárbaro",elfa:"Elfa exploradora",enana:"Enana clériga",demonio:"Demonio hechicero",saurio:"Saurio monje",rata:"Rata pícaro",druida:"Bestia druida",mago:"Mago del gremio",brujo:"No muerto brujo",cuervo:"Cuervo bardo",forjado:"Forjado guerrero"};
const CON_PODER=["pal","enana","demonio","druida","mago","brujo","cuervo"];   /* árboles cuyas habilidades gastan Poder (el orco usa Rabia; la elfa, nada) */
const arbolDe=f=>{if(!f)return null;const fg=f.fig||(f.src&&f.src.fig);return ARB_FIG[fg]||ARB_CLASE[f.clase||f.prof||""]||null};
const ID={};for(const k in DOTES)ID[DOTES[k].id]=DOTES[k];
for(const R of RAMAS){R.N=R.N.map(a=>({id:a[0],n:a[1],t:a[2],r:a[3],g:a[4],f:a[5],c:a[6],req:a[7]?a[7].split(","):[],d:a[8],rama:R}));for(const n of R.N)ID[n.id]=n}
const PASO=r=>r.arbol!=="com"?3:2;   /* puntos que pide cada fila en su rama: 3 en las de clase, 2 en las comunes */
/* las que se lanzan: recarga (s), coste de Poder, luz (cuenta como habilidad de luz), una (una vez por salida; un jefe vencido la recarga) */
const ACT={p0:{rec:9999,una:1},b4:{rec:8},b10:{rec:16},b7:{rec:12},b16:{rec:60},j5:{rec:6},j7:{rec:9},j13:{rec:14},j16:{rec:20},
 v5:{rec:8,coste:2,luz:1},v8:{rec:8,coste:1,luz:1},v13:{rec:1.5,coste:3,luz:1},v10:{rec:1.5,coste:2,luz:1},v16:{rec:1.5,coste:2,luz:1},v21:{rec:9999,una:1,luz:1},
 t3:{rec:25},m3:{rec:5},o3:{rec:12},
 /* orco (coste = Rabia) */ or0:{rec:9999,una:1},s4:{rec:12,coste:2},s9:{rec:14,coste:1},s13:{rec:30,coste:4},s18:{rec:20},h5:{rec:7},h10:{rec:14},h15:{rec:10},h16:{rec:15},h21:{rec:9999,una:1},
 g4:{rec:12,coste:2,grito:1},g5:{rec:10,grito:1},g7:{rec:9,coste:1,grito:1},g13:{rec:9},g17:{rec:30,coste:3},g21:{rec:9999,una:1,grito:1},
 /* elfa */ el0:{rec:9999,una:1},a5:{rec:6},a7:{rec:12},a11:{rec:10},a13:{rec:10},a21:{rec:9999,una:1},c4:{rec:5},c6:{rec:16},c10:{rec:6},c16:{rec:10},c21:{rec:9999,una:1},
 q1:{rec:18},q4:{rec:8},q7:{rec:14},q16:{rec:30},q21:{rec:9999,una:1},
 /* enana */ en0:{rec:9999,una:1},y4:{rec:6},y9:{rec:15},y10:{rec:12},y14:{rec:12,coste:1},y16:{rec:14},y21:{rec:9999,una:1},
 u4:{rec:6},u7:{rec:8,coste:1},u9:{rec:20,coste:2},u11:{rec:20},u14:{rec:12,coste:2},u17:{rec:16},u21:{rec:9999,una:1},
 e1:{rec:8,coste:1},e4:{rec:16,coste:2},e7:{rec:14,coste:1},e10:{rec:18,coste:2},e13:{rec:30,coste:2},e16:{rec:20},
 /* demonio */ de0:{rec:9999,una:1},i4:{rec:5,coste:1},i7:{rec:8,coste:2},i10:{rec:12,coste:3},i13:{rec:16,coste:2},i16:{rec:18,coste:3},i21:{rec:9999,una:1},
 k4:{rec:6},k7:{rec:10,coste:1},k10:{rec:15},k13:{rec:20,coste:2},k16:{rec:25,coste:3},k21:{rec:9999,una:1},w4:{rec:10},w8:{rec:20},w11:{rec:9},w15:{rec:14,coste:2},
 /* saurio (coste = Ki; las de «hasta 3» cobran 1 y el resto lo toman en usa()) */ sa0:{rec:9999,una:1},n4:{rec:7},n9:{rec:10},n13:{rec:9},n16:{rec:14},n21:{rec:9999,una:1},
 z4:{rec:6,coste:1,ki:1},z7:{rec:12,coste:1,ki:1},z12:{rec:14,coste:1},z16:{rec:12,coste:1},z21:{rec:9999,una:1},l4:{rec:7},l7:{rec:16},l8:{rec:12,coste:1,ki:1},l16:{rec:18},l21:{rec:9999,una:1},
 /* rata */ ra0:{rec:9999,una:1},d4:{rec:8},d9:{rec:9},d13:{rec:14},d16:{rec:16},d21:{rec:9999,una:1},r4:{rec:14},r5:{rec:16},r7:{rec:6},r9:{rec:8},r11:{rec:18},r13:{rec:12},r16:{rec:20},r21:{rec:9999,una:1},
 x4:{rec:7},x7:{rec:10},x9:{rec:8},x13:{rec:14},x16:{rec:16},x21:{rec:9999,una:1},
 /* druida, mago, brujo, cuervo y forjado */ dr0:{rec:9999,una:1},ma0:{rec:9999,una:1},br0:{rec:9999,una:1},ba0:{rec:9999,una:1},fg0:{rec:9999,una:1},
 es4:{rec: 7, coste: 1},es7:{rec: 10},es10:{rec: 14, coste: 2},es13:{rec: 14},es16:{rec: 16, coste: 3},es21:{rec: 9999, una: 1},fo4:{rec: 12},fo7:{rec: 12},fo9:{rec: 14},fo13:{rec: 9},fo16:{rec: 16},fo21:{rec: 9999, una: 1},sv4:{rec: 8, coste: 1},sv5:{rec: 14},sv6:{rec: 9, coste: 1},sv9:{rec: 16},sv12:{rec: 20},sv13:{rec: 14, coste: 2},sv16:{rec: 20, coste: 2},sv21:{rec: 9999, una: 1},al4:{rec: 6, coste: 1},al7:{rec: 9, coste: 1},al9:{rec: 14, coste: 2},al13:{rec: 16, coste: 3},al16:{rec: 18},al21:{rec: 9999, una: 1},ng4:{rec: 7},ng7:{rec: 14},ng9:{rec: 6},ng10:{rec: 9, coste: 2},ng13:{rec: 8},ng16:{rec: 16, coste: 2},ng21:{rec: 9999, una: 1},ar4:{rec: 8, coste: 1},ar6:{rec: 12, coste: 1},ar7:{rec: 16, coste: 1},ar9:{rec: 12, coste: 2},ar11:{rec: 20},ar16:{rec: 12, coste: 2},ar21:{rec: 9999, una: 1},pc4:{rec: 6},pc7:{rec: 12},pc9:{rec: 14},pc13:{rec: 10, coste: 2},pc16:{rec: 18},pc21:{rec: 9999, una: 1},md4:{rec: 6, coste: 1},md7:{rec: 9, coste: 1},md9:{rec: 14, coste: 2},md13:{rec: 18, coste: 2},md16:{rec: 16, coste: 2},md21:{rec: 9999, una: 1},se4:{rec: 6},se7:{rec: 14},se9:{rec: 16},se13:{rec: 18, coste: 2},se16:{rec: 9, coste: 2},se21:{rec: 9999, una: 1},ca4:{rec: 12, coste: 1},ca6:{rec: 14},ca7:{rec: 10, coste: 1},ca9:{rec: 14, coste: 2},ca11:{rec: 14, coste: 1},ca13:{rec: 20},ca16:{rec: 18, coste: 2},ca21:{rec: 9999, una: 1},la4:{rec: 8},la7:{rec: 14},la9:{rec: 9},la13:{rec: 10},la16:{rec: 16, coste: 2},la21:{rec: 9999, una: 1},vu4:{rec: 6},vu7:{rec: 10, coste: 1},vu9:{rec: 9, coste: 2},vu13:{rec: 16},vu16:{rec: 12, coste: 2},vu21:{rec: 9999, una: 1},ep4:{rec: 14},ep7:{rec: 7},ep9:{rec: 8},ep13:{rec: 8},ep16:{rec: 14},ep21:{rec: 9999, una: 1},gu4:{rec: 10},gu6:{rec: 18},gu7:{rec: 16},gu9:{rec: 12},gu13:{rec: 14},gu16:{rec: 20},gu21:{rec: 9999, una: 1},fj4:{rec: 6},fj7:{rec: 9},fj9:{rec: 16},fj13:{rec: 8},fj16:{rec: 12},fj21:{rec: 9999, una: 1}};
const ICO={escudo:"aro",espada:"filo",sol:"rayo",mano:"gota",ojo:"ojo",viento:"aro",cadena:"zarza",torre:"aro",estrella:"filo",circulo:"aro",bota:"garra",gota:"gota",pluma:"ojo",llama:"rayo"};
const esPal=f=>/palad/i.test(String(f&&(f.clase||f.prof)||""));
const esDote=k=>!!(ID[k]&&ID[k].t==="D");
/* ---------- cuentas de puntos (las usa también la Taberna) ---------- */
const gastados=P=>Object.keys(P||{}).reduce((s,k)=>s+(ID[k]&&!esDote(k)?P[k]|0:0),0);
const enRama=(P,R)=>R.N.reduce((s,n)=>s+(P[n.id]|0),0);
const abre=(P,n)=>enRama(P,n.rama)>=PASO(n.rama)*(n.f-1)&&n.req.every(q=>P[q]>0);
function valido(P){for(const R of RAMAS)for(const n of R.N){if(!(P[n.id]>0))continue;if(P[n.id]>n.r||!n.req.every(q=>P[q]>0))return false;
  if(R.N.filter(m=>m.f<n.f).reduce((s,m)=>s+(P[m.id]|0),0)<PASO(R)*(n.f-1))return false}return true}
/* ---------- lo que va a la barra ---------- */
function def(n){const a=ACT[n.id];return{n:n.n,tipo:"habilidad",arb:n.id,coste:a.coste||0,rec:a.rec,ico:ICO[n.g]||"aro",tono:n.rama?n.rama.tono:"#b0832a",txt:n.d,ef:[]}}
function activas(f){const P=f.arbol||{},mio=arbolDe(f),L=[];if(mio)L.push(def(DOTES[mio]));
 for(const R of RAMAS){if(R.arbol!=="com"&&R.arbol!==mio)continue;for(const n of R.N)if(ACT[n.id]&&P[n.id]>0)L.push(def(n))}
 const B=f.barra||[],o=x=>{const i=B.indexOf(x.arb);return i<0?99:i};return L.map((x,i)=>[o(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])}
/* ---------- arranque ---------- */
function inicia(est,f){const h=est.heroe,r=Object.assign({},(f&&f.arbol)||{}),pal=esPal(f),mio=arbolDe(f);
 for(const id in r)if(!ID[id]||(ID[id].rama&&ID[id].rama.arbol!=="com"&&ID[id].rama.arbol!==mio))delete r[id];   /* solo las comunes y las de su propio árbol */
 const g=id=>r[id]|0,A=est.arb={r,g,pal,bloq:.04*g("b1"),crit:.03*g("j9")+.02*g("m6"),escudo:0,escMax:0,costra:0,costraT:0,sed:0,sedT:0,racha:0,cad:0,cadT:0,cad3:0,seg:0,
  sinDano:0,sinAtq:9,sombra:0,rep:0,zonas:[],faros:[],lluvia:0,amanecer:0,alto:0,invT:0,usUlt:0,usHoy:0,rutaCd:0,sangre:g("t4"),alT:0,alR:0,volt:0,conc:0,luz:0,expl:0,cic:0,tic:0,hp0:0,xp:.03*g("o1"),filo:.1*g("o7"),sfCd:0,donN:0,luzB:0,bot:g("t11"),don0:null,
  /* orco y elfa (2026-12-09) */mio,furia:0,endu:0,bers:0,masT:[],masacre:0,sxs:0,cicD:0,nc:0,ncN:0,ncUso:0,boom:[],torb:0,torbT:0,atAt:0,carn:0,gdg:0,rug:0,estand:null,ugCd:0,rugido:0,frenesi:0,rabT:0,
  n6:0,sexta:0,prec:0,cien:0,carga:0,cargaA:0,manto:0,mantoX:0,mantoY:0,salMan:0,redes:[],desCd:0,ntm:0,halT:0,manada:0,despierta:0,cort:0,mil:0,andan:[],srcB:0,salto:0,trampa:0,zarzas:[],danza:0,danzaT:0,
  /* enana y demonio (2026-12-09) */giro:0,giroT:0,cabe:0,tempL:[],temple:0,escFe:0,escAntes:0,corazon:0,corT:0,runas:[],zr:[],lineas:[],bend:0,inmune:0,esp:0,espT:0,prot:0,fervor:0,marT:0,reaUso:0,
  infierno:0,forma:0,don:null,hierro:0,pwH:0,colaT:0,despT:0,despCd:0,spCd:0,gratisT:0,abrazo:0,enUsa:0,
  /* saurio y rata (2026-12-09) */cadG:0,paci:0,cienG:0,colaS:0,tormenta:0,cinco:0,cincoI:0,pelem:0,ojo:0,esqD:0,alcCd:0,danzaD:0,rataR:0,rataT:0,noche:0,nocheT:0,ratas:0,ratasT:0,rey:0,somG:0,nmCd:0,mun:0,munX:0,munY:0,venT:0,granG:0,siempreT:0,triple:0,difu:0,
  /* druida, mago, brujo, cuervo y forjado (2026-12-09) */lobo:0,pant:0,pantT:0,oso:0,rugB:0,despB:0,despBT:0,corB:0,corBT:0,elix:0,obra:0,sobre:0,armE:0,evo:0,arcT:0,torA:0,torAT:0,ilu:0,iluX:0,iluY:0,gratisN:0,prep:1,cat:0,vapor:0,
  pFuerza:0,pactoH:0,granP:0,pOsc:0,muertos:0,cripta:0,espTono:null,insp:0,balada:0,canM:0,canMT:0,solo:0,concierto:0,rasante:0,nocheC:0,nocheCT:0,ultCd:0,ritmo:0,lluviaP:0,alet:0,
  sup:0,furiaC:0,todoCr:0,muroA:0,guarda:0,puerta:0,nucleo:0,despC:0,despCT:0,tempo:0,pod:0,olRep:0,pue:0};
 /* Lo que no se olvida: el don guardado al ganar la salida anterior se gasta ahora (lo aplica rt-objetivos.js al arrancar) */
 const src=f&&f.src;if(src&&src.arbol&&src.arbol.don&&!(est.mapa&&est.mapa.brecha)){   /* en la Brecha no se gasta: espera a la próxima expedición */if(g("o12"))A.don0=src.arbol.don;delete src.arbol.don;try{if(typeof hfSave==="function"&&typeof HS!=="undefined"&&HS.includes(src))hfSave()}catch(e){}}
 const falta=h.hpMax-h.hp;h.hpMax=Math.round(h.hpMax*(1+.05*g("b2")+.04*g("t1")+.05*g("s1")+.04*g("q3")+.05*g("y3")+.04*g("w2")+.05*g("n2")+.05*(g("es2")+g("ng2")+g("pc2")+g("la2")+g("ep2"))));h.hp=Math.max(1,h.hpMax-falta);A.hp0=h.hpMax;
 h.kAtq=(h.kAtq||1)*(1+.03*g("j2")+.04*g("d7")+.04*g("la3"));h.kEq=(h.kEq||1)*(1+.02*g("m1")+.03*g("c1")+.03*g("n7")+.03*g("r2")+.03*(g("fo14")+g("ng3")+g("vu1")));   /* + Velocidad de rata · Atletismo · Pies ligeros */h.kPiel=Math.min(.5,(h.kPiel||0)+.02*g("t2"));h.kRec=Math.min(.5,(h.kRec||0)+.03*g("m2"));if(g("m5"))h.kSaq=99;
 if(CON_PODER.includes(mio)&&!(h.pwMax>0))h.pwMax=RTR.PODER.base+((f&&f.poder)||0);   /* el paladín (2026-12-07), la enana y el demonio (2026-12-09) siempre tienen Poder */
 if(mio==="demonio")h.pwMax+=2;   /* la lanzadora: 2 de Poder más */
 if(mio==="orco"){   /* RABIA (2026-12-09): ocupa el sitio del Poder; empieza vacía y no se recupera con el tiempo (h.lanz=0), sino peleando (rabia()) */
  h.rabia=1;h.pwMax=RTR.PODER.base+g("s3")+g("o2");h.pw=0;h.lanz=0}
 else if(mio==="saurio"){   /* KI (2026-12-09): como la Rabia, pero empieza con 2, se llena con los golpes que da (también a distancia) y los que recibe, y no se vacía */
  h.ki=1;h.pwMax=RTR.PODER.base+g("z2")+g("o2");h.pw=2;h.lanz=0}
 else{if(!(h.pwMax>0))h.kRec=Math.min(.5,(h.kRec||0)+.02*g("o2"));   /* Reserva, para quien no usa Poder */
  if(h.pwMax>0){h.pwMax+=g("v2")+g("o2")+g("e2")+g("w3")+g("sv2")+g("ar2")+g("ca2");h.pw=h.pwMax;h.kPod=(h.kPod||1)*(1+.1*g("v6")+.1*g("e3")+.1*g("sv3")+.1*g("ar3"));if(!h.lanz)h.lanz=1}}
 A.crit+=.03*g("h6")+.03*g("d3");h.defensa=(h.defensa||0)+g("c3")+1.5*g("y17")+g("k3")+g("l1")+g("r1")+g("fo3")+g("md2")+g("vu2")+g("gu2");   /* 2026-12-11: lo que daba Esquiva da Defensa (1 por rango; Barba de hierro, 1,5) */h.kEmp=1+.2*g("h3");
 /* Brutal (todas las armas), Punta de obsidiana y Ojo de halcón (el arma a distancia): copias, para no tocar la ficha */
 {const ap=g("h7")+g("y6")+g("n18")+g("d2")+g("fo18")+g("ng5")+g("se18")+g("la10")+g("ep11");if(h.cuerpo&&ap)h.cuerpo=Object.assign({},h.cuerpo,{ap:(h.cuerpo.ap||0)+ap})}   /* Penetración cuerpo a cuerpo de todos los árboles */   /* + Palma rompehuesos · Golpe despiadado */   /* Brutal · Golpe divino */
 if(h.dist&&(g("h7")||g("a12")||g("a2")||g("u2")||g("k6")||g("x3")||g("ar1")||g("vu3")||g("fj3")))h.dist=Object.assign({},h.dist,{ap:(h.dist.ap||0)+g("h7")+g("a12"),alc:h.dist.alc*(1+.05*g("a2")+.1*g("u2")+.1*g("k6")+.05*g("x3")+.1*g("ar1")+.05*g("vu3")+.05*g("fj3"))});   /* + Brazo largo */   /* + Pulso de la tierra, Hechizo lejano */
 A.escMax=A.escudo=Math.round(h.hpMax*(.06*g("b14")+.1*g("fj17")));A.xp+=.05*g("ar14")+.1*g("ca17")+.1*g("gu17");if(g("vu20"))A.sombra=1;   /* + Coraza rúnica · Sabio del gremio, Juglar, Veterano · Augurio */h.tAtq=1;h.egida=0;h.kArb=1;h.aEsc=A.escudo}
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
function cura(est,pts,callado){const h=est.heroe,A=est.arb,g=A.g;pts*=1+.1*g("v3")+.08*g("q5")+.1*g("e5")+.1*g("sv1")+.1*g("ca18");   /* + Savia viva · Armonía */const v=Math.min(h.hpMax-h.hp,pts);h.hp+=v;
 const s=pts-v;if(s>0&&g("v15"))A.escudo=Math.min(Math.round(h.hpMax*.5),A.escudo+s*(g("v15")>=2?1:.5));
 if(v>=1&&!callado){RTC.texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(Math.round(v)),"cura");if(g("e6")&&est.azar()<.25*g("e6"))A.sombra=1;
  if(g("sv7")&&est.azar()<.25*g("sv7"))for(const e of cerca(est,h.x,h.y,120))RTS.pone(est,e,"enfermo",2);   /* Esporas */
  if(g("sv19")&&h.buffs){h.buffs=h.buffs.filter(b=>b.n!=="Polen");h.buffs.push({n:"Polen",t:3,tono:"#5d7a3a",vel:1.1})}}}   /* Polen */   /* Guía: tras curarse, crítico */
/* daño suelto en puntos (ondas, quemaduras, espinas): sin tirada */
function puntos(est,e,p,luz){if(!vivo(e)||!(p>0))return;const h=est.heroe,dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;est.arb.luz=luz?1:0;RTC.hiere(est,e,p/C().herida,dx/d,dy/d,.01)}
/* un golpe de habilidad: «her» heridas con los multiplicadores del árbol (cu: cuenta como tajo; si no, como luz) */
function golpe(est,e,her,cu){if(!vivo(e))return;const h=est.heroe,dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;est.atq={};RTC.hiere(est,e,her,dx/d,dy/d,1,dano(est,h,{alc:cu?0:1},e,her))}   /* est.atq: cada golpe de habilidad es un ataque (ver dano) */
function arde(e,total,seg){e.aRate=(e.aQt>0?e.aRate||0:0)+total/seg;e.aQt=seg}
/* ---------- combate: lo que hace el héroe ---------- */
/* 2026-12-12 · POR ATAQUE, NO POR ENEMIGO: con el barrido, dano() se llama una vez por cada enemigo del tajo. «Tu siguiente ataque» (o tus N siguientes)
   gasta UN uso por ataque y vale para todos los enemigos de ese ataque; las curas y los contadores de «cada golpe» suman una vez por ataque.
   est.atq es la cuenta del ataque en curso (la abren RTC.resuelve y golpe()): pri = primer enemigo de este ataque; T = lo que el ataque ya cobró. */
function dano(est,h,w,e,her){const A=est.arb;if(!A)return 1;const g=A.g,cu=!w.alc,p=est.arbP;let m=1,cr=A.crit;
 const T=est.atq||{},pri=!T.ya,una=k=>{if(pri){T[k]=A[k]?1:0;A[k]=0}return T[k]};T.ya=1;
 const sal=una("salMan"),oc=sal||A.manto>0||A.rey>0,nuevo=!e.aToc;   /* para el saurio y la rata: ¿sale de las sombras?, ¿primer golpe a este enemigo? */
 if(cu){m*=1+.04*g("j1")+.04*g("h1")+.05*g("c2");if(una("rep"))m*=1+.2*g("b9");if(A.cad3)m*=1+.25*g("j10");if(A.furia>0)m*=1.3;
  if(una("atAt"))RTS.pone(est,e,"aturdido",.5*g("h13"));   /* Ataque aturdidor */
  if(g("c9")&&est.azar()<.15*g("c9"))RTS.pone(est,e,"enfermo",3)}   /* Hoja envenenada */
 else{m*=1+.04*g("v1")+.04*g("h2")+.04*g("a1");if(h.pwMax>0&&h.pw>=h.pwMax&&!h.rabia)m*=1+.15*g("v18");if(p&&p.mitad)m*=.5;
  cr+=.03*g("a6");if(e.aCaza>0)m*=1.3;   /* Tiro a la cabeza · Marca del cazador */
  if(g("a9")&&h.dist&&Math.hypot(e.x-h.x,e.y-h.y)>h.dist.alc*C().pulgada/2)m*=1+.04*g("a9");   /* Francotiradora */
  if(una("sexta"))cr=1;if(una("ntm"))cr=1;if(A.prec>0)cr=1}   /* Sexta flecha · Nadie me toca · Precisión del explorador */
 if(!e.aToc){e.aToc=1;m*=1+.15*g("j3")+.15*g("c17")}   /* Primera sangre · Golpe sin aviso */
 if(e.hp<e.hpMax/2)m*=1+.08*g("j8");else m*=1+.08*g("h14");   /* Verdugo · Partir en dos */
 if(e.aSen>0)m*=1+.1*g("j11");
 if(e.aNom>0)m*=1.25;
 if(e.aClavo>0||RTS.tiene(e,"aturdido"))m*=1+.15*g("b17");
 if(A.escudo>0)m*=1+.08*g("b19");
 m*=1+.01*g("j14")*Math.min(20,A.racha);
 /* orco */
 m*=1+.1*g("s6");if(g("s2"))m*=1+.01*g("s2")*Math.floor(Math.max(0,1-h.hp/h.hpMax)*10);   /* Temerario · Sangre caliente */
 if(una("sxs"))m*=1+.15*g("s15");m*=1+.02*g("s14")*A.cicD;if(A.masacre>0)m*=1+.2*g("s19");if(A.gdg>0)m*=1.2;
 if(RTS.tiene(e,"acobardado")){m*=1+.15*g("g8");if(g("g14"))e.st.acobardado=Math.min(6,e.st.acobardado+.5*g("g14"));if(A.rugido>0)cr=1}   /* Terror · Cazar al que huye · Rugido del Muro */
 if(g("g15")||g("g19")){const n=pegados(est,5);m*=1+.02*g("g15")*n;if(n>=5)m*=1+.1*g("g19")}   /* Ley del más fuerte · Horda de uno */
 if(g("s20")&&h.hp<h.hpMax*.1)cr=1;   /* Al borde */
 /* elfa */
 if(g("a14"))m*=1+.02*g("a14")*Math.min(10,A.sinDano);if(e.aHal>0)m*=1+.1*g("q14");   /* Cazadora paciente · Ojo del halcón */
 if(sal){m*=1+.5*g("c7");cr=1}   /* al salir del Manto umbrío (Cuchillada en la sombra) */
 /* enana */
 const mio=A.mio;
 if(cu){m*=1+.04*g("y1");if(g("y8"))arde(e,her*C().herida*.06*g("y8"),3);   /* Brazos de herrera · Rescoldo */
  if(g("y12")&&est.azar()<.1*g("y12")){const o=est.borrados.find(x=>x!==e&&vivo(x)&&Math.hypot(x.x-e.x,x.y-e.y)<90);if(o)puntos(est,o,her*C().herida,0)}   /* Chispas */
  if(g("u13")&&h.pwMax>0&&est.azar()<.1*g("u13"))h.pw=Math.min(h.pwMax,h.pw+1);if(g("y20")&&h.hp<h.hpMax/4)RTS.pone(est,e,"aturdido",.5)}   /* Martillo rúnico · Última forja */
 if(RTS.tiene(e,"aturdido")||RTS.tiene(e,"debilitado")||e.aClavo>0)m*=1+.08*g("y13");   /* Golpe de gracia */
 if(una("temple"))m*=1+.3*g("y11");if(A.bend>0)m*=1.15;if(A.fervor>0)m*=1+.05*g("e17");if(e.aGuia>0)m*=1+.1*g("e15");   /* Temple de acero · Bendecir · Fervor · Proyectil guía */
 if(!cu&&mio==="enana"){m*=1+.04*g("u1");if(g("u3")){e.aLen=2;e.aLenK=1-.1*g("u3")}if(g("u8"))RTS.pone(est,e,"aturdido",.4*g("u8"));if(g("e15"))e.aGuia=4;   /* la Onda de choque */
  if(g("u10")&&A.zr.filter(z=>z.tipo==="grieta").length<4)A.zr.push({x:e.x,y:e.y,r:50,t:g("u10")>=2?5:3,tipo:"grieta",tic:0})}
 for(const z of A.zr)if(z.tipo==="muro"&&Math.hypot(e.x-z.x,e.y-z.y)<=z.r){m*=1.25;break}   /* Runa del Muro */
 if(A.corazon>0&&A.corT<=0){A.corT=.5;onda(est,e.x,e.y,60,"#6b4a2e");aturde(est,e.x,e.y,60,.5)}   /* Corazón de la montaña */
 /* demonio */
 if(!cu&&mio==="demonio"){m*=1+.04*g("i1");cr+=.03*g("i14");if(g("i2"))arde(e,her*C().herida*.08*g("i2")*(1+.25*g("i20")),3+2*g("i12"));   /* Llama violeta · Corazón de horno · Fuego que prende */
  if(A.infierno>0&&A.zr.length<14)A.zr.push({x:e.x,y:e.y,r:60,t:3,tipo:"fuego",tic:0})}   /* Infierno del Cambio */
 if(cu&&mio==="demonio"){m*=1+.05*g("w1");if(g("w5"))arde(e,her*C().herida*.1*g("w5"),3);if(pri&&g("w14"))cura(est,.01*g("w14")*h.hpMax,1)}   /* el zarpazo */
 if(e.aQt>0)m*=1+.1*g("i6");if(g("k5")&&h.pwMax>0)m*=1+.02*g("k5")*Math.floor(h.pw||0);if(A.enUsa||(p&&p.hab))m*=1+.1*g("k15");if(p&&p.grande)m*=4;   /* Combustión · Afinidad · Hechizo potenciado · Proyectil de poder */
 if(g("k9")&&est.azar()<.05*g("k9")){const r=est.azar();if(r<1/3)arde(e,her*C().herida*.3,3);else if(r<2/3)RTS.pone(est,e,"aturdido",.5);else RTS.pone(est,e,"debilitado",2)}   /* Caos impredecible */
 if(A.forma>0)m*=1.4;if(A.don&&A.don.dano)m*=1.3;if(g("w12")&&h.hp<h.hpMax/2)m*=1+.15*g("w12");   /* Forma del Cambio · Don del Cambio · Deuda infernal */
 /* saurio */
 if(cu&&mio==="saurio"){if(pri){T.cadG=A.cadG;A.cadG=Math.min(10,A.cadG+1)}m*=1+.04*g("n1")+.01*g("n10")*(T.cadG||0);   /* Bastón que gira · Cadena de golpes */
  if(g("n5")){const o=est.borrados.find(x=>x!==e&&vivo(x)&&Math.hypot(x.x-h.x,x.y-h.y)<=x.r+h.r+C().toque+14);if(o)puntos(est,o,her*C().herida*.25*g("n5"),0)}   /* Molinete */
  if(g("n11")&&est.azar()<.1*g("n11"))RTS.pone(est,e,"debilitado",3);if(una("paci"))m*=1+.25*g("n17");if(g("n20")&&RTS.tiene(e,"aturdido"))cr=1;   /* Derribar · Paciencia · Golpe que no falla */
  if(A.tormenta>0)for(const o of cerca(est,h.x,h.y,C().cuerpo*1.6))if(o!==e)puntos(est,o,her*C().herida*.6,0)}   /* Tormenta del bastón */
 if(RTS.tiene(e,"aturdido")||RTS.tiene(e,"debilitado"))m*=1+.1*g("n12");   /* Mandíbula */
 if(!cu&&mio==="saurio"){m*=1+.04*g("z1");if(g("z8"))arde(e,her*C().herida*.08*g("z8"),3);if(g("z9")){e.aLen=2;e.aLenK=1-.15*g("z9")}   /* Onda de ki · Palma de fuego · Palma de agua */
  if(A.cinco>0){if(pri)T.cinco=A.cincoI++%5;const t=T.cinco;if(t===0)arde(e,her*C().herida*.4,3);else if(t===1){e.aLen=2;e.aLenK=.5}else if(t===2)RTS.pone(est,e,"aturdido",.6);   /* Los cinco elementos */
   else if(t===3){const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,60)}else{const o=est.borrados.find(x=>x!==e&&vivo(x)&&Math.hypot(x.x-e.x,x.y-e.y)<200);if(o)puntos(est,o,her*C().herida,0)}}}
 if(h.ki&&h.pw>=h.pwMax-1e-6)m*=1+.1*g("z17");if(sal&&g("l12"))RTS.pone(est,e,"aturdido",1);   /* Armonía · Salir de la sombra */
 /* rata */
 if(cu&&mio==="rata"){m*=1+.04*g("d1");if(g("d14")&&est.azar()<.1*g("d14"))RTS.pone(est,e,"enfermo",3);   /* Dagas gemelas · Veneno en la hoja */
  if(A.danzaD>0){if(g("d19"))cr=1;const o=est.borrados.filter(x=>x!==e&&vivo(x)&&Math.hypot(x.x-h.x,x.y-h.y)<260).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0];   /* Danza de dagas */
   if(o){const dx=h.x-o.x,dy=h.y-o.y,q=Math.hypot(dx,dy)||1;h.x=o.x+dx/q*(o.r+h.r+4);h.y=o.y+dy/q*(o.r+h.r+4);RTM.choca(est,h);h.px=h.x;h.py=h.y;h.ang=Math.atan2(o.y-h.y,o.x-h.x)}}}
 if(!cu&&mio==="rata"){m*=1+.04*g("x1");if(A.venT>0)RTS.pone(est,e,"enfermo",3)}   /* Daga arrojadiza · Dagas envenenadas */
 if((est.cons&&est.cons.sen&&est.cons.sen.t>0)||RTS.tiene(e,"aturdido")||oc)m*=1+.15*g("d10");if(e.hp<e.hpMax/3)m*=1+.1*g("d11");   /* Por la espalda · Rematar */
 if(g("d12")&&nuevo&&oc)m*=3;if(RTS.tiene(e,"enfermo"))m*=1+.1*g("d18");if(A.somG>0)m*=1+.2*g("r19");if(una("triple")){m*=1.5;cr=1}   /* Asesinato · Hoja envenenada · Sombra que golpea · Paso del pícaro */
 /* druida, mago, brujo, cuervo y forjado */
 const lento=e.aLen>0;
 if(cu)m*=1+.04*(g("fo1")+g("ng1")+g("se1")+g("la1")+g("ep1"));else m*=1+.04*(g("es1")+g("al1")+g("pc1")+g("ca1")+g("fj1"));
 if(!cu){if(g("es3")){e.aLen=2;e.aLenK=1-.1*g("es3")}if(g("es6")&&est.azar()<.1*g("es6"))RTS.pone(est,e,"enfermo",3)}   /* Espinas que se clavan · Savia amarga */
 if(g("es9")&&A.zr.some(z=>z.tipo==="abrojo"&&Math.hypot(e.x-z.x,e.y-z.y)<=z.r))m*=1+.1*g("es9");if(e.aEnr>0)m*=1+g("es15");if(RTS.tiene(e,"enfermo"))m*=1+.1*g("es18");   /* Zarza que muerde · Raíces que aprietan · Espinas venenosas */
 if(enForma(A)){m*=1+.08*g("fo10");if(cu&&g("fo5")&&est.azar()<.1*g("fo5"))arde(e,her*C().herida*.4,3)}if(A.pant>0)cr+=.25;if(A.rugB>0)m*=1.2;   /* Garras · Mordisco · Pantera · Rugido */
 if(cu&&A.oso>0){aparta(est,e,h.x,h.y,30);if(g("fo15"))RTS.pone(est,e,"aturdido",.3)}   /* Forma de oso · Oso pardo */
 if(!cu){cr+=.03*g("al2");if(g("al5")&&est.azar()<.1*g("al5"))RTS.pone(est,e,"debilitado",2);if(g("al14"))for(const o of cerca(est,e.x,e.y,50))RTS.pone(est,o,"enfermo",g("al14"));   /* Mezcla potente · Ácido · Vapores */
  if(A.obra>0){arde(e,her*C().herida*.4,3);e.aLen=2;e.aLenK=.4;e.aHielo=2;RTS.pone(est,e,"debilitado",2)}}   /* La Gran Obra */
 if(e.aHielo>0)m*=1+.25*g("al12");if(A.sobre>0)m*=1+.1*g("ng11");if(pri&&A.evo>0){A.evo--;T.evo=1}if(T.evo)m*=1.5;   /* Hielo que quiebra · Sobrecarga · Evocación */
 if(cu&&A.armE>0){aparta(est,e,h.x,h.y,40);const o=est.borrados.find(x=>x!==e&&vivo(x)&&Math.hypot(x.x-h.x,x.y-h.y)<220);if(o){puntos(est,o,her*C().herida*.6,0);RTC.fx(est,{tipo:"onda",x:o.x,y:o.y,r:24,tono:"#7a8ab0",m:60,v:1,dura:.3})}}   /* Armadura del Engranaje */
 if((A.enUsa||(p&&p.hab))&&g("ar8")&&est.azar()<.1*g("ar8"))RTS.pone(est,e,"acobardado",2);if(h.pwMax>0&&!h.rabia&&!h.ki&&h.pw>=h.pwMax-1e-6)m*=1+.1*g("ar18");   /* Encantamiento · Foco perfecto */
 if(una("pFuerza"))m*=1+.25*g("pc5");if(h.hp<h.hpMax/2)m*=1+.08*g("pc10");if(A.granP>0)m*=1.4;   /* Pacto de fuerza · Sangre por fuego · Gran pacto */
 cr+=.03*(g("md1")+g("fj18"));if(!cu&&g("md6")&&est.azar()<.1*g("md6"))RTS.pone(est,e,"debilitado",2);if(e.aMald>0)m*=1.25*(1+.1*g("md11"));   /* Mal de ojo · Núcleo estable · Debilidad · maldición · Ojo del abismo */
 if(RTS.tiene(e,"acobardado"))m*=1+.1*(g("md10")+g("ca10"));if(lento)m*=1+.1*g("se10");   /* Pesadilla · Persuadir · Toque helado */
 if(cu){if(g("se3")){e.aLen=2;e.aLenK=1-.1*g("se3")}if(pri&&g("se6"))cura(est,.005*g("se6")*h.hpMax,1);if(A.cripta>0)for(const o of cerca(est,e.x,e.y,70))if(o!==e)puntos(est,o,her*C().herida*.5,0)}   /* Frío de la tumba · Hambre · Rey de la cripta */
 if(A.insp>0)m*=1+.1*g("ca5");if(!cu&&g("ca14")&&est.azar()<.1*g("ca14"))RTS.pone(est,e,"debilitado",2);if(A.canM>0)m*=1.3;if(A.rasante>0)m*=1+.2*g("vu10");   /* Inspirar · Melodía distractora · Canción del Muro · Vuelo rasante */
 if(cu){if(pri)T.ritmo=++A.ritmo%3===0?1:0;if(T.ritmo)m*=1+.2*g("la6");if(g("la5")&&est.azar()<.1*g("la5"))for(const o of cerca(est,e.x,e.y,60))if(o!==e)puntos(est,o,her*C().herida*.5,0);if(g("la11"))m*=1+.02*g("la11")*pegados(est,5);   /* Ritmo · Golpe con eco · Público */
  if(A.concierto>0)for(const o of cerca(est,h.x,h.y,C().cuerpo*1.6))if(o!==e){puntos(est,o,her*C().herida*.5,0);aparta(est,o,h.x,h.y,40);RTS.pone(est,o,"aturdido",.3)}   /* Concierto salvaje */
  if(g("ep5")&&est.azar()<.1*g("ep5"))RTS.pone(est,e,"debilitado",3);if(g("ep14")&&est.azar()<.1*g("ep14"))RTS.pone(est,e,"acobardado",2);if(pri&&g("ep20")&&++A.pod>=10){A.pod=0;T.pod=1}if(T.pod)cr=1;   /* Ataque desarmante · amenazador · Poderío */
  if(A.furiaC>0)for(const o of cerca(est,h.x,h.y,C().cuerpo*1.6))if(o!==e)puntos(est,o,her*C().herida*.6,0)}   /* Furia del Celador */
 if(e.hp>e.hpMax/2)m*=1+.08*g("ep6");if(e.hp<e.hpMax/3)m*=1+.1*g("ep18");if(A.furiaC>0)m*=1.4;if(A.escudo>0)m*=1+.15*g("fj20");if(A.todoCr>0)cr=1;   /* Partir · Remate · Furia · Corazón de la forja · Poderío combativo */
 if(una("sombra"))cr=1;
 if(cr>0&&est.azar()<cr){m*=g("j20")&&A.racha>=20?3:2;RTC.texto(est,e.x,e.y-e.r-16,"crítico","hab");
  if(g("d6"))arde(e,her*C().herida*m*.2*g("d6"),3);if(g("z6"))ki(est,.5*g("z6"));if(g("d20")&&h.todas)for(const s of h.todas)if(s.cd>0&&s.cd<900)s.cd=Math.max(0,s.cd-.5);   /* Sangría · Respiración · Mil cortes */if(g("j17"))arde(e,her*C().herida*m*.2*g("j17"),3);
  if(g("h9"))RTS.pone(est,e,"debilitado",2*g("h9"));if(g("c15"))RTS.pone(est,e,"acobardado",g("c15"));   /* Romper guardia · Ataque pavoroso */
  if(g("h20")&&!e.jefe){const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,70);RTS.pone(est,e,"aturdido",1)}}   /* Mano pesada */
 if(!cu&&g("v12"))arde(e,her*C().herida*m*.1*g("v12"),3);
 if(!cu&&g("a17"))arde(e,her*C().herida*m*.1*g("a17"),3);   /* Flechas de fuego */
 if(cu&&g("s11"))arde(e,her*C().herida*m*.08*g("s11"),3);   /* Herida abierta: sangra (el mismo daño lento que el fuego) */
 /* lo que da cada golpe que entra: Sed de pelea, Berserker, Rugido sangriento y Rabia */
 if(pri){if(cu&&g("s5"))cura(est,.005*g("s5")*h.hpMax,1);if(A.bers>0)cura(est,.02*h.hpMax,1);if(A.rug>0){A.rug--;cura(est,.03*g("g12")*h.hpMax)}}   /* una vez por ataque */
 rabia(est,.34);ki(est,.25);   /* el Ki del saurio: cada golpe que entra, cuerpo a cuerpo o a distancia */
 A.luz=cu?0:1;return m}
/* enemigos pegados al héroe (hasta «max») */
function pegados(est,max){const h=est.heroe;let n=0;for(const o of est.borrados)if(vivo(o)&&Math.hypot(o.x-h.x,o.y-h.y)<=o.r+h.r+C().toque+14&&++n>=max)break;return n}
/* RABIA del orco: se llena peleando; rabT cuenta el rato sin pelear (paso() la vacía si pasa de 3 s) */
/* KI del saurio: lo dan los golpes que da y los que recibe; no se vacía */
function ki(est,n){const h=est.heroe;if(!h.ki||!(n>0))return;h.pw=Math.min(h.pwMax,(h.pw||0)+n)}
function rabia(est,n){const h=est.heroe;if(!h.rabia||!(n>0))return;h.pw=Math.min(h.pwMax,(h.pw||0)+n);est.arb.rabT=0}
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
 if(e.aSen>0&&g("j21")&&A.expl<12){A.expl++;onda(est,e.x,e.y,70,"#8a2a35");for(const o of cerca(est,e.x,e.y,70))if(o!==e)puntos(est,o,2*C().herida,0);A.expl--}
 /* orco */
 if(A.furia>0&&g("s7"))A.furia+=g("s7");   /* Frenesí de sangre */
 if(elite&&g("s14"))A.cicD=Math.min(10,A.cicD+1);   /* Cicatriz por cicatriz */
 if(g("s19")){A.masT.push(est.t);A.masT=A.masT.filter(x=>x>est.t-4);if(A.masT.length>=5){A.masacre=4;A.masT=[];letrero(est,"Masacre")}}
 if(A.luz&&g("h17"))rabia(est,g("h17"));   /* Hachas sedientas */
 if(elite&&g("h18")&&est.botin){est.botin.oro+=5;if(est.azar()<.2)material(est)}   /* Trofeos */
 if(A.nc>0)A.ncN++;   /* No caigo */
 if(A.carn>0&&A.expl<12){A.expl++;onda(est,e.x,e.y,70,"#5e4a2c");for(const o of cerca(est,e.x,e.y,70))if(o!==e)puntos(est,o,C().herida,0);A.expl--}   /* Carnicero del Muro */
 /* elfa */
 if(A.luz&&g("a15")&&est.azar()<.15*g("a15"))tira(est,1);   /* Ráfaga del acechador */
 if(A.srcB&&g("q15"))cura(est,.01*g("q15")*h.hpMax);   /* Savia */
 if(elite&&g("q17")&&est.azar()<.25*g("q17"))material(est);   /* Cazadora de trofeos */
 if(A.mil&&A.manto>0){A.manto+=1;A.redes.push({x:e.x,y:e.y,arm:.3})}   /* Mil sombras */
 /* enana */
 if(elite&&g("y18")&&est.botin&&est.azar()<.2){(est.botin.m||(est.botin.m={ling:0,ascua:0,esq:0})).ling++;nota(est,"+1 lingote")}   /* Lingotera */
 if(elite&&g("e9")&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+g("e9"));   /* Ofrenda */
 if(g("u20")&&h.pwMax>0&&A.runas.some(r=>Math.hypot(r.x-e.x,r.y-e.y)<=60))h.pw=Math.min(h.pwMax,h.pw+1);   /* Runas de sangre */
 /* demonio */
 const ardia=e.aQt>0;
 if(ardia&&g("i8")){let n=g("i8");for(const o of est.borrados){if(n<=0)break;if(o!==e&&vivo(o)&&!(o.aQt>0)&&Math.hypot(o.x-e.x,o.y-e.y)<130){arde(o,C().herida*1.5,3);n--}}}   /* Avivar */
 if((A.luz||ardia)&&A.mio==="demonio"){if(g("i17")&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+.5*g("i17"));if(g("i15")&&A.zr.length<14)A.zr.push({x:e.x,y:e.y,r:45,t:g("i15")>=2?4:2,tipo:"fuego",tic:0})}   /* Piromante · Ceniza */
 if(!A.luz&&g("w6"))cura(est,.01*g("w6")*h.hpMax);   /* Sed del abismo */
 if(A.abrazo&&g("w19")&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+g("w19"));
 /* saurio y rata */
 if(!A.luz&&g("n14"))cura(est,.01*g("n14")*h.hpMax);if(A.luz&&g("z14"))ki(est,.5*g("z14"));   /* Dientes de saurio · Ki que vuelve */
 if(g("d17")){A.rataR=Math.min(5,A.rataR+1);A.rataT=3}if(g("r20")&&A.nmCd<=0){A.nmCd=8;manto(est,1)}   /* Racha de la rata · Nadie me ve */
 if(est.botin&&((g("x11")&&est.azar()<.05*g("x11"))||A.granG>0||(g("ar10")&&est.azar()<.05*g("ar10")))){est.botin.oro+=3;nota(est,"+3 de oro")}   /* + Transmutación */
 /* druida, mago, brujo, cuervo y forjado */
 if(g("es11")&&est.azar()<.1*g("es11"))zona(A,e.x,e.y,50,4,"abrojo");   /* Semillas */
 if(g("es20")&&h.pwMax>0&&A.zr.some(z=>z.tipo==="abrojo"&&Math.hypot(e.x-z.x,e.y-z.y)<=z.r))h.pw=Math.min(h.pwMax,h.pw+.5);   /* Ciclo de la vida */
 if(enForma(A)&&g("fo11"))cura(est,.01*g("fo11")*h.hpMax);if(g("sv11")&&RTS.tiene(e,"enfermo"))cura(est,.01*g("sv11")*h.hpMax);   /* Salvaje · Raíz que bebe */
 if(A.luz&&g("al15")){onda(est,e.x,e.y,70,"#3f6b3a");for(const o of cerca(est,e.x,e.y,70))puntos(est,o,C().herida,0)}   /* Reacción en cadena */
 if(g("pc6")&&h.pwMax>0&&est.azar()<.1*g("pc6"))h.pw=Math.min(h.pwMax,h.pw+1);if(g("pc11"))cura(est,.01*g("pc11")*h.hpMax);if(g("pc20")&&h.pwMax>0&&h.pw<1)h.pw=Math.min(h.pwMax,h.pw+2);   /* Respiro · Bendición · Sed de almas */
 if(e.aMald>0){if(g("md5")){let n=g("md5");for(const o of est.borrados){if(n<=0)break;if(o!==e&&vivo(o)&&!(o.aMald>0)&&Math.hypot(o.x-e.x,o.y-e.y)<160){maldice(est,o,4);n--}}}   /* Maldición contagiosa */
  if(g("md19")){onda(est,e.x,e.y,70,"#3a4a6b");for(const o of cerca(est,e.x,e.y,70))if(o!==e)puntos(est,o,C().herida,0)}}   /* Marca que consume */
 if(A.muertos>0){onda(est,e.x,e.y,80,"#c8c0a8");for(const o of cerca(est,e.x,e.y,80))if(o!==e)puntos(est,o,1.5*C().herida,0)}   /* Despertar a los muertos */
 if(!A.luz&&g("la18")&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+.5*g("la18"));   /* Ovación */
 if(!A.luz&&g("ep10")&&est.azar()<.1*g("ep10")&&h.todas)for(const s of h.todas)if(s.d.arb==="ep7")s.cd=0;   /* Ataque implacable */
 if(g("fj10"))cura(est,.01*g("fj10")*h.hpMax)}   /* Metal vivo */   /* Dedos largos · El gran golpe */   /* Alma por alma */
/* un material al azar para el botín de la salida (los que ya cuenta est.botin.m) */
function material(est){const B=est.botin;if(!B)return;const M=B.m||(B.m={ling:0,ascua:0,esq:0}),K=Object.keys(M);if(!K.length)return;M[K[Math.floor(est.azar()*K.length)]]++;nota(est,"+1 material")}
function alAtacar(est,w){const A=est.arb;if(!A)return;const g=A.g,h=est.heroe;
 if(!w.alc){A.cad=(A.cadT>0?A.cad:0)+1;A.cadT=1.6;A.cad3=g("j10")&&A.cad%3===0?1:0;A.seg=g("j12")&&est.azar()<(g("j12")>=2?.25:1/6)?1:0;
  if(g("h13")&&A.sinAtq>=2)A.atAt=1;   /* Ataque aturdidor */
  if(g("c5")&&h.buffs){h.buffs=h.buffs.filter(b=>b.n!=="Golpe y fuga");h.buffs.push({n:"Golpe y fuga",t:1.5,tono:"#3a4566",vel:1+.2*g("c5")})}
  if(A.carn>0&&h.dist)tira(est,1)}   /* Carnicero del Muro: cada tajo lanza también un hacha */
 else{A.cad3=0;A.seg=0;A.n6++;if(g("a20")&&A.n6%6===0)A.sexta=1}   /* Sexta flecha */
 if(g("n17")&&A.sinAtq>=1)A.paci=1;   /* Paciencia */
 if(w.alc&&g("al20")&&++A.cat%5===0)A.sexta=1;   /* Catalizador */
 if(A.manto>0){A.manto=0;A.salMan=1;if(g("r19"))A.somG=2}   /* atacar descubre a la elfa (y a la rata o al saurio): su primer golpe es crítico · Sombra que golpea */
 if(g("m8")&&A.sinAtq>=4)A.sombra=1;A.sinAtq=0}
const amplio=est=>est.arb?est.arb.g("j4")+est.arb.g("h4")+est.arb.g("ep3"):0;   /* + Tajo largo */   /* Tajo amplio · Tajo ancho */
const seguro=est=>!!(est.arb&&est.arb.seg);
const doble=est=>{const A=est.arb;if(!A)return false;if(A.sup>0)return true;   /* Superioridad en combate */const p=.1*(A.g("j19")+A.g("s10")+A.g("h11")+A.g("w7")+A.g("n3")+A.g("d5"));   /* + Ráfaga de golpes · Aspa */   /* + Garras gemelas */return p>0&&est.azar()<p};   /* Filo doble · Despiadado · Doble hacha */
/* cuántos proyectiles salen y cómo: {n, abre (abanico, en radianes; 0 = ráfaga normal), pasa (atraviesa), reb (rebotes), dev (devuelve Poder)} */
function disparo(est,n){const A=est.arb,D={n,abre:0,pasa:0,reb:0,dev:0};if(!A)return D;const g=A.g;D.pasa=g("v7")+g("a4")+g("z5")+g("es5")+g("fj5");D.reb=g("v9")+g("h8")+g("a8")+g("x5")+g("al18");   /* + Espino, Onda que corta · Redoma que rebota */
 if(A.lluviaP||A.nucleo>0||(A.pactoH>0&&g("pc19")))D.pasa=9;   /* Plumas que cortan · Sobrecarga del núcleo · Pacto que atraviesa */   /* + Onda que atraviesa · Daga que rebota */
 if(g("a10")&&n>0&&est.azar()<.1*g("a10")){D.n=Math.max(3,D.n);D.abre=.22}   /* Abanico */
 if(A.cien>0||A.prec>0||A.forma>0)D.pasa=9;   /* Cien flechas · Precisión del explorador · Forma del Cambio */
 if(n>0&&((g("u5")&&est.azar()<.1*g("u5"))||(g("i9")&&est.azar()<.1*g("i9"))||(g("z13")&&est.azar()<.1*g("z13"))||(g("x18")&&est.azar()<.1*g("x18"))||(g("al11")&&est.azar()<.1*g("al11"))||(g("vu6")&&est.azar()<.1*g("vu6"))||(g("fj11")&&est.azar()<.1*g("fj11"))||A.pactoH>0))D.n*=2;   /* + Frasco doble, Pluma afilada, Eco arcano, Pacto de habilidad */   /* + Eco del ki · Dos dagas */
 if(n>0&&g("x20")&&A.siempreT<=0){A.siempreT=6;D.n=Math.max(3,D.n);D.abre=.2}   /* Siempre otra daga */   /* Onda doble · Doble chispa */
 if(g("v4")&&est.azar()<.1*g("v4"))D.n++;
 if(A.lluvia>0){A.lluvia--;D.n+=g("v19")}
 if(A.amanecer>0){D.n=Math.max(3,D.n);D.abre=.22;D.pasa=9;D.dev=1}
 return D}
/* tras acertar un proyectil a «e»: ¿sigue volando? (atraviesa). Si no, puede rebotar hacia otro */
function trasProy(est,p,e){const A=est.arb;if(!A)return false;const h=est.heroe;
 if(p.dev&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+.5);
 (p.dio||(p.dio=[])).push(e);
 const g=A.g;
 if(g("al6"))for(const o of cerca(est,e.x,e.y,60))if(o!==e)puntos(est,o,C().herida*.2*g("al6"),0);   /* Salpicadura */
 if(p.hueso&&g("se8"))arde(e,C().herida*1.5,3);   /* Lanza afilada */
 if(A.mio==="demonio"&&g("i5")&&!p.grande)for(const o of cerca(est,e.x,e.y,70))if(o!==e)puntos(est,o,C().herida*.3*g("i5"),0);   /* Bola que estalla */
 if(A.mio==="enana"&&g("u19")&&!p.vuelve){const dx=h.x-e.x,dy=h.y-e.y,q=Math.hypot(dx,dy)||1,v=C().proyVel,a=Math.atan2(dy,dx);   /* Onda que vuelve */
  est.proy.push({x:e.x,y:e.y,px:e.x,py:e.y,vx:dx/q*v,vy:dy/q*v,ang:a,vida:q/v,w:p.w,ox:e.x,oy:e.y,pulso:0,vuelve:1,mitad:g("u19")<2?1:0,dio:[e]})}
 if(p.pasa>0){p.pasa--;return true}
 if(p.reb>0){let m=null,md=240;for(const o of est.borrados){if(!vivo(o)||p.dio.includes(o))continue;const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<md){m=o;md=d}}
  if(m){const a=Math.atan2(m.y-e.y,m.x-e.x),v=C().proyVel;est.proy.push({x:e.x,y:e.y,px:e.x,py:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ang:a,vida:.5,w:p.w,ox:e.x,oy:e.y,pulso:0,reb:p.reb-1,mitad:1,dio:p.dio.slice()})}}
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
 /* Desvío de flechas (2026-12-12: ya no anula el golpe por azar): de lejos, un 10 % menos por rango, y esa parte se la lleva quien pega */
 if(e&&g("l14")&&Math.hypot(e.x-h.x,e.y-h.y)>e.r+h.r+C().toque+40){const parte=Math.round(dn*.1*g("l14")*10)/10;if(parte>0){puntos(est,e,parte,0);dn-=parte}}
 m*=1-.02*g("l2");if(g("l13")&&h.quieto>=1)m*=1-.1*g("l13");   /* Piel de ciénaga · Agua quieta */
 const lejos=e&&Math.hypot(e.x-h.x,e.y-h.y)>e.r+h.r+C().toque+40,pega=e&&!lejos;
 if(lejos&&g("ar15"))m*=1-.1*g("ar15");   /* Contraconjuro (2026-12-12: rebaja, ya no anula por azar) */
 m*=1-.02*(g("fo2")+g("ng6")+g("se2")+g("gu1"));if(A.oso>0)m*=.8;if(A.cripta>0)m*=.6;if(A.muroA>0)m*=.5;if(A.puerta>0)m*=.5;if(A.guarda>0)m*=.8;   /* Pelaje, Blindaje, Osificado, Piel de guardián · formas y muros */
 if(h.hp>h.hpMax/2)m*=1-.05*g("gu5");if(h.hp<h.hpMax/4)m*=1-.1*g("gu18");   /* Indomable · Último en caer */
 if(pega){if(g("es14"))puntos(est,e,dn*.15*g("es14"),0);if(g("gu10"))puntos(est,e,dn*.15*g("gu10"),0);if(A.pOsc>0&&g("pc12"))puntos(est,e,dn*.2,0);   /* Corteza afilada · Represalia · Coraza de huesos */
  if((g("ng14")&&est.azar()<.1*g("ng14"))||(g("la14")&&est.azar()<.1*g("la14")))RTS.pone(est,e,"aturdido",.5)}   /* Remaches · Contrapunto */
 if(e&&A.puerta>0)aparta(est,e,h.x,h.y,50);   /* La puerta no cae */
 m*=1-.02*g("b6")*A.costra;
 if(g("b8")){let n=0;for(const o of est.borrados)if(vivo(o)&&Math.hypot(o.x-h.x,o.y-h.y)<=o.r+h.r+C().toque+12&&++n>=5)break;m*=1-.02*g("b8")*n}
 if(g("b11")&&h.quieto>=2)m*=.8;
 if(h.hp<h.hpMax/3)m*=1-.1*g("t9");
 if(g("t4")&&A.sfCd<=0){m*=.5;A.sfCd=g("t4")>=2?20:30;letrero(est,"Sangre fría")}
 /* orco: Temerario, Cuero de horda, Endurecerse, Marca del caudillo y Horda de uno */
 m*=(1+.05*g("s6"))*(1-.02*g("g3"))*(1-.02*g("y2")-.02*g("k2"));if(A.endu>0)m*=.6;if(A.cabe>0)m*=.7;if(A.hierro>0)m*=.7;   /* Piel de forja · Piel mudable · Cabezota · Pacto de hierro */
 for(const z of A.zr)if(z.tipo==="prot"&&Math.hypot(h.x-z.x,h.y-z.y)<=z.r){m*=.75;break}   /* Runa de protección */if(e&&e.aDes>0)m*=1-.1*g("g10");if(g("g19")&&pegados(est,5)>=5)m*=1-.1*g("g19");
 dn=Math.round(dn*Math.max(.2,m)*10)/10;
 if(A.escudo>0){const a=Math.min(A.escudo,dn);A.escudo-=a;dn=Math.round((dn-a)*10)/10;if(a>0)RTC.texto(est,h.x,h.y-h.r-22,"escudo","gris")}
 if(A.vapor&&A.escudo<=0){A.vapor=0;zona(A,h.x,h.y,110,3,"vapor");onda(est,h.x,h.y,110,"#9aa0a6")}   /* Escudo de vapor */
 if(A.pelem&&A.escudo<=0){A.pelem=0;if(g("l17")){onda(est,h.x,h.y,110,"#b5641e");for(const o of cerca(est,h.x,h.y,110)){const dx=o.x-h.x,dy=o.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,o,dx/q,dy/q,60);RTS.pone(est,o,"aturdido",1)}}}   /* Escudo que estalla */
 if(dn>=h.hp&&g("t12")&&!A.usHoy){A.usHoy=1;dn=Math.max(0,Math.round((h.hp-h.hpMax*.1)*10)/10);A.invT=2;letrero(est,"Hoy no")}
 if(A.nc>0)dn=Math.max(0,Math.min(dn,h.hp-1));   /* No caigo: no baja de 1 de Vida */
 if(A.puerta>0)dn=Math.max(0,Math.min(dn,h.hp-1));   /* La puerta no cae */
 if(dn>=h.hp&&g("r14")&&A.alcCd<=0&&est.azar()<.1*g("r14")){A.alcCd=30;dn=Math.max(0,Math.round((h.hp-1)*10)/10);letrero(est,"Instinto de alcantarilla")}
 if(A.corazon>0)dn=Math.min(dn,Math.round(h.hpMax*.05*10)/10);   /* Corazón de la montaña */
 if(dn>0){A.sxs=g("s15")?1:0;rabia(est,1+g("s8"));A.cort=0;   /* Sangre por sangre · Rabia (Dolor que alimenta) · Corteza */
  if(e&&g("g2")&&est.azar()<.05*g("g2"))RTS.pone(est,e,"acobardado",2);   /* Intimidante */
  if(g("c12")&&A.desCd<=0&&h.hp-dn<h.hpMax/3&&h.hp-dn>0){A.desCd=40;manto(est,4+g("c19"));letrero(est,"Desaparecer")}   /* Desaparecer */
  if(g("y11")){A.tempL.push(est.t);A.tempL=A.tempL.filter(x=>x>est.t-3);if(A.tempL.length>=3){A.temple=1;A.tempL=[]}}   /* Temple de acero */
  if(e&&g("y15")&&est.azar()<.1*g("y15"))arde(e,C().herida*1.5,3);   /* Brasas en la barba */
  if(g("e19")&&A.marT<=0&&h.hp-dn<h.hpMax/3&&h.hp-dn>0&&est.azar()<.2*g("e19")){A.marT=10;cura(est,.1*h.hpMax);letrero(est,"Mártir")}   /* Mártir */
  if(g("w13")&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+.3*g("w13"));   /* Sangre por poder */
  if(g("fj6")&&est.azar()<.1*g("fj6"))escTemp(est,.05,6);   /* Runas del cuerpo */
  A.cadG=0;if(e&&g("l19")&&est.azar()<.1*g("l19"))puntos(est,e,dn,0);   /* Cadena de golpes se corta · Escamas espejo */
  if(e&&g("k17")&&est.azar()<.1*g("k17")){const dx=h.x-e.x,dy=h.y-e.y,q=Math.hypot(dx,dy)||1;for(let i=0;i<5;i++){h.x+=dx/q*16;h.y+=dy/q*16;RTM.choca(est,h)}h.px=h.x;h.py=h.y;onda(est,h.x,h.y,40,"#3a5a7a")}}   /* Cuerpo inestable */
 if(dn>0){A.racha=0;A.sinDano=0;if(g("b5"))A.invT=Math.max(A.invT,C().respiro*(1+.25*g("b5")));if(g("b6")){A.costra=Math.min(5,A.costra+1);A.costraT=4}
  if(e&&g("b12")&&Math.hypot(e.x-h.x,e.y-h.y)<=e.r+h.r+C().toque+20)puntos(est,e,dn*.15*g("b12"),0)}
 return dn}
/* un estado que le va a entrar al héroe: devuelve cuánto dura (0 = no entra) */
function estadoHeroe(est,n,seg){const A=est.arb;if(!A)return seg;if(est.heroe.egida>0)return 0;
 if(A.sangre>0){A.sangre--;letrero(est,"Sangre fría");return 0}
 if((A.bers>0&&(n==="aturdido"||n==="debilitado"))||(A.frenesi>0&&n==="aturdido")||(A.g("c20")&&n==="debilitado"))return 0;   /* Berserker · Frenesí bárbaro · Paso libre */
 if(A.inmune>0||A.forma>0)return 0;   /* Curar heridas · Forma del Cambio */
 if((A.tormenta>0&&n==="aturdido")||(A.g("l20")&&est.heroe.ki&&est.heroe.pw>=est.heroe.pwMax-1e-6))return 0;   /* Tormenta del bastón · Mente vacía */
 if(n==="aturdido"||n==="debilitado")seg*=1-.25*A.g("l3");   /* Paso firme */
 if(A.g("fo19")&&enForma(A)&&(n==="aturdido"||n==="debilitado"))return 0;if(A.g("se14")&&n==="enfermo")return 0;   /* Bestia sin freno · Sin sangre */
 if(n==="aturdido"||n==="debilitado")seg*=(1-.25*A.g("se11"))*(1-.25*A.g("gu3"));   /* Polvo y hueso · Firme */
 if(n==="aturdido")seg*=1-.25*A.g("b5");seg*=1-.25*A.g("q12");   /* Sabia de la ciénaga */
 if(n==="aturdido"||n==="debilitado")seg*=1-.25*A.g("y5");if(n==="enfermo")seg*=Math.max(0,1-.5*A.g("w9"));return seg}   /* Paso de enana · Resistencia infernal */
/* al quedarse sin vida: Último en pie */
function cae(est){const A=est.arb,h=est.heroe;if(!A)return;
 /* No caigo (orco): 8 s de furia sin bajar de 1 de Vida; con 5 bajas se levanta (paso()) */
 if(A.g("s21")&&!A.ncUso&&!(A.nc>0)){A.ncUso=1;A.nc=8;A.ncN=0;h.hp=1;A.invT=.5;h.inv=.5;onda(est,h.x,h.y,120,"#8a1c12");RTC.texto(est,h.x,h.y-h.r-22,"No caigo","hab",1);return}
 /* Reanimación (enana) y Pacto eterno (demonio) */
 if(A.g("e21")&&!A.reaUso){A.reaUso=1;h.hp=Math.round(h.hpMax*.6);if(h.st)for(const k in h.st)h.st[k]=0;A.invT=1.5;h.inv=1.5;onda(est,h.x,h.y,150,"#b0832a");aturde(est,h.x,h.y,150,2);RTC.texto(est,h.x,h.y-h.r-22,"Reanimación","hab",1);return}
 for(const[k,f,t]of[["sv20",.5,"Ciclo eterno"],["se20",.3,"Ya estuve muerto"],["gu20",.5,"Sigo de guardia"]])if(A.g(k)&&!A.reaUso){A.reaUso=1;h.hp=Math.round(h.hpMax*f);A.invT=1.5;h.inv=1.5;onda(est,h.x,h.y,130,"#4a5d3a");
  if(k==="sv20")for(const e of cerca(est,h.x,h.y,150))RTS.pone(est,e,"enfermo",3);RTC.texto(est,h.x,h.y-h.r-22,t,"hab",1);return}
 if(A.g("l15")&&!A.reaUso){A.reaUso=1;h.hp=Math.round(h.hpMax*.4);A.invT=1.5;h.inv=1.5;onda(est,h.x,h.y,120,"#4a5d3a");RTC.texto(est,h.x,h.y-h.r-22,"Huevo de la ciénaga","hab",1);return}
 if(A.g("w21")&&!A.reaUso){A.reaUso=1;h.hp=Math.round(h.hpMax*.3);h.pw=h.pwMax;A.gratisT=6;A.invT=1.5;h.inv=1.5;onda(est,h.x,h.y,150,"#7a1c2a");RTC.texto(est,h.x,h.y-h.r-22,"Pacto eterno","hab",1);return}
 if(!A.g("b21")||A.usUlt)return;A.usUlt=1;h.hp=Math.round(h.hpMax/2);A.invT=1.5;h.inv=1.5;
 onda(est,h.x,h.y,150,"#4a6279");aturde(est,h.x,h.y,150,3);RTC.texto(est,h.x,h.y-h.r-22,"Último en pie","hab",1)}
/* ---------- cofres, dones y recompensa ---------- */
function cofre(est,c,f){const A=est.arb;if(!A)return;const g=A.g,h=est.heroe;if(g("t6"))cura(est,.05*g("t6")*h.hpMax);if(A.escMax)A.escudo=A.escMax;
 if(g("q9")&&est.azar()<.15*g("q9"))material(est);   /* Recolectora */
 if(f&&f.oro&&g("k18")&&est.botin)est.botin.oro+=Math.round(f.oro*.1);   /* Transmutar */
 if((g("z11")&&est.azar()<.15)||(g("x10")&&est.azar()<.25)||(g("sv17")&&est.azar()<.1*g("sv17"))||(g("se17")&&est.azar()<.15))material(est);   /* Visión mental · Ganzúa · Hongo de la suerte · Saqueador de tumbas */
 if(g("sv14"))cura(est,.05*g("sv14")*h.hpMax);if(f&&f.oro&&g("vu14")&&est.botin)est.botin.oro+=Math.round(f.oro*.08*g("vu14"));   /* Floración · Carroñero */
 if(f&&f.oro&&g("x6")&&est.botin&&est.azar()<.15*g("x6"))est.botin.oro+=Math.round(f.oro*.25);   /* Juego de manos */
 if(f&&f.oro&&g("m4")&&est.botin)est.botin.oro+=Math.round(f.oro*.08*g("m4"));
 if(f&&g("m9")&&est.botin&&est.azar()<.05*g("m9")){const K=Object.keys(est.botin.m||{});if(K.length)est.botin.m[K[Math.floor(est.azar()*K.length)]]++}}
function reponUna(est){const A=est.arb,h=est.heroe;A.usUlt=0;A.ncUso=0;A.reaUso=0;if(h.todas)for(const s of h.todas)if(ACT[s.d.arb]&&ACT[s.d.arb].una)s.cd=0}
function don(est){const A=est.arb;if(!A)return;if(A.g("b18"))cura(est,.15*est.heroe.hpMax);if(A.g("k20")&&est.heroe.pwMax>0){est.heroe.pwMax++;est.heroe.pw++}   /* Eterno cambio */if(++A.donN%3===0){reponUna(est);if(est.hab)est.hab.ver++}}
/* Mano tendida: por cuánto se multiplica cualquier cura que no pase por cura() */
const kCura=est=>est.arb?1+.1*est.arb.g("v3")+.08*est.arb.g("q5")+.1*est.arb.g("e5")+.1*est.arb.g("sv1")+.1*est.arb.g("ca18"):1;   /* Mano tendida · Herbolaria · Mano sanadora */
/* Recuerdo nítido: por cuánto se multiplica lo que suma cada don (10 % → 12 %, 15 % → 18 %) */
const nitido=est=>est.arb&&est.arb.g("o11")?1.2:1;
const raro=est=>est.arb?est.arb.g("o9")+est.arb.g("k14"):0;   /* + Cambio de suerte */
/* Nombre recordado: cuántos Borrados trae de verdad una oleada de n */
function oleada(est,n){const A=est.arb;if(!A||!A.g("v17")||n<2)return n;const cada=A.g("v17")>=2?3:5,q=Math.min(Math.floor(A.luzB/cada),Math.floor(n/2));A.luzB-=q*cada;return n-q}
/* Contener el Olvido: cuánto menos crecen las oleadas por cada don */
const olvido=est=>est.arb?.008*est.arb.g("o5"):0;   /* 2026-12-12: 0,8 puntos por rango de un 8 % (antes 1,5 de un 15 %: la misma parte) */
/* consumibles: Reserva de boticario (el primero de la salida) y Morral hondo (a suertes) no lo gastan; Estómago de hierro cura y dura más */
function noGasta(est){const A=est.arb;if(!A)return false;if(A.bot>0){A.bot=0;letrero(est,"Reserva de boticario");return true}
 if(A.g("t5")&&est.azar()<.15*A.g("t5")){letrero(est,"Morral hondo");return true}return false}
const pocion=est=>est.arb?est.arb.g("t7"):0,duraCons=est=>est.arb?1+.2*est.arb.g("t7"):1;
/* Descanso del guerrero: al cumplir la misión principal */
function principal(est){const A=est.arb;if(A&&A.g("t10"))cura(est,.25*est.heroe.hpMax)}
/* Farol del vigía: cuánto más lejos se despeja la niebla y si un cofre cercano se ve bajo ella */
const farol=est=>est.arb?(est.arb.g("v11")?1.4:1)*(1+.2*est.arb.g("e12")):1;   /* Farol del vigía · Luz de la lámpara */
const farolVe=(est,x,y)=>!!(est.arb&&(est.arb.g("v11")>=2||est.arb.g("q2")>=2)&&Math.hypot(x-est.heroe.x,y-est.heroe.y)<=1400);   /* Farol del vigía · Pájaro rastreador */
/* Rastreador: el cofre cerrado más cercano, [x,y] o null */
function rastro(est){const A=est.arb;if(!A||!(A.g("o4")||A.g("q2")||A.g("z11")||A.g("ar5")||A.g("vu11")))return null;const h=est.heroe;let m=null,md=1e9;for(const c of est.cofres||[]){if(c.abierto)continue;const d=Math.hypot(c.x-h.x,c.y-h.y);if(d<md){m=c;md=d}}return m?[m.x,m.y]:null}
/* Dejarlo pasar: al pulsar «No coger ninguno», cura un 10 % de la Vida por rango */
function dejarlo(est){const A=est.arb;if(!A||!A.g("o6"))return;cura(est,.1*A.g("o6")*est.heroe.hpMax);letrero(est,"Dejarlo pasar")}
const donInicial=est=>est.arb?est.arb.don0:null;
/* para expedicion.js: lo que suben la XP y la paga de los encargos del Filo (en tanto por uno) */
const premio=est=>{const A=est.arb,g=A?A.g:()=>0;return{xp:A?A.xp:0,filo:(A?A.filo:0)+.1*g("f12")+.15*g("w17")+.1*g("ar17")+.1*g("pc17"),leccion:!!g("o10"),guarda:!!g("o12"),
 oro:.05*(g("f3")+g("g18")+g("x17")),dobleFilo:.1*g("f6"),amigo:!!g("f11")}};   /* Oficio: Botín de expedición, Botín de guerra (orco), Contactos en el Filo, Maestro de Varek's Hold, Precio de amigo */
/* ---------- orco y elfa: ayudas de las habilidades (2026-12-09) ---------- */
/* pierde una parte de la Vida (Furia, Endurecerse, Pacto de sangre); nunca por debajo de 1 */
function pierde(est,f){const h=est.heroe,v=Math.min(h.hp-1,h.hpMax*f);if(v>0){h.hp-=v;RTC.texto(est,h.x,h.y-h.r-6,"-"+RTR.fmt(Math.round(v)),"sangre")}}
/* salta junto a «t» (Salto del orco) */
function salta(est,t){const h=est.heroe,dx=t.x-h.x,dy=t.y-h.y,q=Math.hypot(dx,dy)||1,ux=dx/q,uy=dy/q,av=Math.max(0,q-t.r-h.r-6);
 h.x+=ux*av;h.y+=uy*av;RTM.choca(est,h);h.px=h.x;h.py=h.y;h.ang=Math.atan2(uy,ux);h.anim={q:"tajo",t:est.t,ang:h.ang};h.inv=Math.max(h.inv,.3)}
/* los gritos del orco: Grito de guerra (g4), Desafío (g5), Grito furioso (g7) y Rugido del Muro (g21). Pulmones de toro los agranda;
   Eco del grito da Rabia por cada alcanzado (hasta 3) y Rugido sangriento cura con los 3 golpes siguientes */
function grito(est,id){const A=est.arb,h=est.heroe,g=A.g,k=1+.1*g("g1");let L=[];
 if(id==="g4"){const R=150*k;L=cerca(est,h.x,h.y,R);onda(est,h.x,h.y,R,"#7a4a1e");for(const e of L)RTS.pone(est,e,"acobardado",2);A.gdg=5}
 else if(id==="g5"){L=est.borrados.filter(e=>vivo(e)&&!e.jefe&&Math.hypot(e.x-h.x,e.y-h.y)<=460*k&&RTC.aLaVista(est,e.x,e.y));onda(est,h.x,h.y,90,"#7a4a1e");
  for(const e of L){const dx=h.x-e.x,dy=h.y-e.y,q=Math.hypot(dx,dy)||1,d=Math.max(0,q-e.r-h.r-30)*.7;empuja(est,e,dx/q,dy/q,d);e.aDes=4;e.aSen=4;RTC.texto(est,e.x,e.y-e.r,"señalado","hab")}}
 else if(id==="g7"){const R=130*k;L=cerca(est,h.x,h.y,R);onda(est,h.x,h.y,R,"#7a4a1e");
  for(const e of L){const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,80);RTS.pone(est,e,"debilitado",3);if(g("g16"))RTS.pone(est,e,"aturdido",.5*g("g16"))}}
 else if(id==="g21"){L=est.borrados.filter(e=>vivo(e)&&Math.hypot(e.x-h.x,e.y-h.y)<=950);onda(est,h.x,h.y,400,"#7a4a1e");
  for(const e of L){RTS.pone(est,e,"acobardado",4);if(e.tipo&&e.tipo!=="errante")RTS.pone(est,e,"aturdido",2)}A.rugido=4}
 if(g("g6"))rabia(est,Math.min(3,L.length)*g("g6"));if(g("g12"))A.rug=3}
/* dispara «n» flechas (o hachas) con el arma a distancia del héroe al Borrado más cercano a la vista; 0 si no hay a quién */
function tira(est,n,t,abre){const h=est.heroe,K=C(),w=h.dist;if(!w)return 0;const al=(w.alc+(h.cAlc||0))*K.pulgada;
 t=t||masCerca(est,al,e=>RTC.aLaVista(est,e.x,e.y));if(!t)return 0;const a=Math.atan2(t.y-h.y,t.x-h.x),vida=al*1.12/K.proyVel,D=disparo(est,0);
 for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*(abre||.09);est.proy.push({x:h.x,y:h.y,px:h.x,py:h.y,vx:Math.cos(b)*K.proyVel,vy:Math.sin(b)*K.proyVel,ang:b,vida,w,ox:h.x,oy:h.y,at:{six:0},pulso:0,pasa:D.pasa,reb:D.reb})}
 h.anim={q:"arco",t:est.t,ang:a};RTC.son(est,"disparo",h.x,h.y);return 1}
/* el halcón: tres picotazos al Borrado más cercano a la vista, que queda señalado por el halcón 4 s (Ojo del halcón) */
function halcon(est){const h=est.heroe,A=est.arb,t=masCerca(est,700,e=>RTC.aLaVista(est,e.x,e.y));if(!t)return 0;
 A.srcB=1;for(let i=0;i<3&&vivo(t);i++)golpe(est,t,.5,0);A.srcB=0;t.aHal=4;
 RTC.fx(est,{tipo:"tajo",x:t.x,y:t.y,ang:-Math.PI/2,r:44,v:1,dura:.3});RTC.texto(est,t.x,t.y-t.r-26,"halcón","hab");return 1}
/* el Manto umbrío: la elfa se oculta «seg» s; los Borrados van a donde la vieron por última vez y no la atacan hasta que ataque ella */
function manto(est,seg){const A=est.arb,h=est.heroe;A.manto=Math.max(A.manto,seg);A.mantoX=h.x;A.mantoY=h.y;onda(est,h.x,h.y,60,"#3a4566")}
/* el Poder que cuesta de verdad una habilidad (lo resta rt-habilidades.js): Infierno del Cambio y Pacto eterno la dejan gratis, Suerte apañada
   y Sin precio a veces; al pagar, Fervor y Mareas del caos */
const gratisYa=est=>!!(est.arb&&(est.arb.infierno>0||est.arb.gratisT>0||est.arb.gratisN>0||est.arb.corB>0||est.arb.obra>0||est.arb.granP>0));   /* + Foco del mago, Corazón del bosque, La Gran Obra, Gran pacto */
function pago(est,d){const A=est.arb,h=est.heroe;if(!A||!d.coste)return d.coste||0;const g=A.g;let c=d.coste;
 if(A.gratisN>0){A.gratisN--;c=0}else if(gratisYa(est))c=0;else if(g("k8")&&est.azar()<.1*g("k8"))c=0;else if(g("z20")&&est.azar()<.1*g("z20"))c=0;else if(g("pc18")&&est.azar()<.1*g("pc18"))c=0;
 if(c&&A.arcT>0)c=Math.max(0,c-1);if(c&&A.prep&&g("ar13")){A.prep=0;c=0}if(A.granP>0)pierde(est,.03);   /* Arcanos · Preparación · Gran pacto */else if(g("w20")&&A.spCd<=0){A.spCd=30;c=0}
 if(g("e17"))A.fervor=4;if(g("k1")&&est.azar()<.2*g("k1"))h.pw=Math.min(h.pwMax,h.pw+1);if(!c)nota(est,"sin gastar "+(h.ki?"Ki":"Poder"));return c}
/* en arco por delante del héroe (Martillazo de fragua, Llamarada celeste) */
function enArco(est,R,medio){const h=est.heroe;return cerca(est,h.x,h.y,R).filter(e=>{let a=Math.atan2(e.y-h.y,e.x-h.x)-h.ang;a=Math.atan2(Math.sin(a),Math.cos(a));return Math.abs(a)<=medio})}
/* distancia de (x,y) al tramo (x0,y0)-(x1,y1) (grietas y muros de llamas) */
function aTramo(x,y,L){const sx=L.x1-L.x0,sy=L.y1-L.y0,l2=sx*sx+sy*sy||1,u=Math.max(0,Math.min(1,((x-L.x0)*sx+(y-L.y0)*sy)/l2));return Math.hypot(L.x0+sx*u-x,L.y0+sy*u-y)}
/* ---- ayudas de los cinco últimos árboles (2026-12-09) ---- */
const zona=(A,x,y,r,t,tipo,o)=>{const z=Object.assign({x,y,r,t,tipo,tic:0},o||{});A.zr.push(z);return z};
function corre(est,ux,uy,d,n,cb){const h=est.heroe;n=n||10;for(let i=0;i<n;i++){h.x+=ux*d/n;h.y+=uy*d/n;RTM.choca(est,h);if(cb)cb()}h.px=h.x;h.py=h.y}
function aparta(est,e,x,y,d){const dx=e.x-x,dy=e.y-y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,d)}
function arrastra(est,e,x,y,max){if(e.jefe)return;const dx=x-e.x,dy=y-e.y,q=Math.hypot(dx,dy)||1,d=Math.min(max,Math.max(0,q-e.r-est.heroe.r-8));for(let i=0;i<6;i++){e.x+=dx/q*d/6;e.y+=dy/q*d/6;RTM.choca(est,e)}}
const vista=(est,R)=>masCerca(est,R,e=>RTC.aLaVista(est,e.x,e.y));
const masCercanos=(est,R,n,cond)=>{const h=est.heroe;return est.borrados.filter(e=>vivo(e)&&Math.hypot(e.x-h.x,e.y-h.y)<=R&&(!cond||cond(e))).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y)).slice(0,n)};
/* escudo que se va a los «seg» segundos (como el Escudo de fe de la enana) */
function escTemp(est,f,seg){const A=est.arb,h=est.heroe;if(!(A.escFe>0))A.escAntes=A.escudo;A.escudo+=Math.round(h.hpMax*f);A.escMax=Math.max(A.escMax,A.escudo);A.escFe=Math.max(A.escFe||0,seg)}
/* rayo que salta de enemigo en enemigo */
function cadena(est,x,y,n,R0,her){const ya=[];for(let i=0;i<n;i++){let m=null,md=i?220:R0;for(const e of est.borrados){if(!vivo(e)||ya.includes(e))continue;const d=Math.hypot(e.x-x,e.y-y);if(d<md){m=e;md=d}}
  if(!m)break;ya.push(m);RTC.fx(est,{tipo:"onda",x:m.x,y:m.y,r:26,tono:"#7a8ab0",m:80,v:1,dura:.35});golpe(est,m,her,0);x=m.x;y=m.y}return ya.length}
const sinEstados=h=>{if(h.st)for(const k in h.st)h.st[k]=0};
/* druida: las formas (una cada vez, o las tres con Señor de las bestias) */
const enForma=A=>A.lobo>0||A.pant>0||A.oso>0;
function forma(est,k,seg){const A=est.arb,h=est.heroe,g=A.g;if(k!=="todas")A.lobo=A.pant=A.oso=0;
 if(k==="lobo"||k==="todas")A.lobo=seg;if(k==="pant"||k==="todas"){A.pant=seg;A.pantT=0}if(k==="oso"||k==="todas"){A.oso=seg;escTemp(est,.3,seg)}
 if(g("fo6"))for(const e of cerca(est,h.x,h.y,200))RTS.pone(est,e,"acobardado",g("fo6"));if(g("fo17"))cura(est,.05*g("fo17")*h.hpMax);onda(est,h.x,h.y,70,"#6b4a2e")}
/* brujo: maldecir a un enemigo */
function maldice(est,e,seg){const g=est.arb.g;e.aMald=Math.max(e.aMald||0,seg);if(g("md18")&&!e.jefe)puntos(est,e,e.hp*.05*g("md18"),0);if(g("md17")){e.aLen=seg;e.aLenK=1-.1*g("md17")}}
/* ---------- habilidades que se lanzan ---------- */
function usa(est,d){const A=est.arb,h=est.heroe,g=A.g,id=d.arb,K=C(),cu=K.cuerpo;A.enUsa=ACT[id]&&ACT[id].coste?1:0;   /* Hechizo potenciado */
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
  A.luz=0;const dx=t.x-h.x,dy=t.y-h.y,q=Math.hypot(dx,dy)||1;RTC.hiere(est,t,(t.jefe?t.hpMax*.25:t.hp+1)/K.herida/(h.kDan||1),dx/q,dy/q,1,1,Infinity);A.ejec=t.muerto?1:0}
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
 /* ---- orco ---- */
 else if(id==="or0"){A.frenesi=8;h.pw=h.pwMax;onda(est,h.x,h.y,120,"#8a1c12")}
 else if(id==="s4"){pierde(est,.05);A.furia=6;onda(est,h.x,h.y,60,"#8a1c12")}
 else if(id==="s9"){pierde(est,.05);A.endu=5;onda(est,h.x,h.y,50,"#8a1c12")}
 else if(id==="s13"){A.bers=8;onda(est,h.x,h.y,80,"#8a1c12")}
 else if(id==="s18"){pierde(est,.15);h.pw=h.pwMax;onda(est,h.x,h.y,50,"#8a1c12")}
 else if(id==="h5"){const t=masCerca(est,520,e=>RTC.aLaVista(est,e.x,e.y)),a=t?Math.atan2(t.y-h.y,t.x-h.x):h.ang,n=1+g("h12");h.anim={q:"arco",t:est.t,ang:a};
  for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*.32;A.boom.push({x:h.x,y:h.y,ang:b,d:0,ida:1,dio:new Set()})}}
 else if(id==="h10"){A.torb=2+g("h19");A.torbT=0;h.anim={q:"tajo",t:est.t,ang:h.ang}}
 else if(id==="h15"){const t=masCerca(est,420,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}salta(est,t);
  onda(est,t.x,t.y,90,"#5e4a2c");for(const e of cerca(est,t.x,t.y,90)){golpe(est,e,e===t?2:1,1);RTS.pone(est,e,"aturdido",1)}}
 else if(id==="h16"){const t=masCerca(est,130,e=>e.jefe||e.hp<e.hpMax*.2);if(!t){nota(est,"sin blanco");return 0}h.anim={q:"tajo",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};
  A.luz=0;const dx=t.x-h.x,dy=t.y-h.y,q=Math.hypot(dx,dy)||1;RTC.hiere(est,t,(t.jefe?t.hpMax*.1:t.hp+1)/K.herida/(h.kDan||1),dx/q,dy/q,1,1,Infinity);A.ejec=t.muerto?1:0}
 else if(id==="h21"){A.carn=10;onda(est,h.x,h.y,90,"#5e4a2c")}
 else if(id==="g4"||id==="g5"||id==="g7"||id==="g21")grito(est,id);
 else if(id==="g13"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),T=new Set();
  for(let i=0;i<11;i++){h.x+=ux*16;h.y+=uy*16;RTM.choca(est,h);for(const e of cerca(est,h.x,h.y,h.r+14))if(!T.has(e)){T.add(e);empuja(est,e,ux,uy,40);RTS.pone(est,e,"aturdido",1)}}h.inv=Math.max(h.inv,.3)}
 else if(id==="g17"){A.estand={x:h.x,y:h.y,t:10,tic:0};onda(est,h.x,h.y,150,"#7a4a1e")}
 /* ---- elfa ---- */
 else if(id==="el0"){A.prec=6;onda(est,h.x,h.y,70,"#3f5b2e")}
 else if(id==="a5"){if(!tira(est,3)){nota(est,"sin blanco");return 0}}
 else if(id==="a7"){const al=h.dist?h.dist.alc*K.pulgada:500,t=masCerca(est,al,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}
  h.anim={q:"arco",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};A.andan.push({x:t.x,y:t.y,r:90*(1+.25*g("a19")),t:2+g("a19"),tic:0})}
 else if(id==="a11"){let t=null;for(const e of est.borrados)if(vivo(e)&&Math.hypot(e.x-h.x,e.y-h.y)<900&&RTC.aLaVista(est,e.x,e.y)&&(!t||e.hpMax>t.hpMax))t=e;if(!t){nota(est,"sin blanco");return 0}
  t.aCaza=8;RTC.texto(est,t.x,t.y-t.r,"marcado","hab");onda(est,t.x,t.y,40,"#3f5b2e");if(g("a16"))RTS.pone(est,t,"debilitado",2*g("a16"))}
 else if(id==="a13"){const t=masCerca(est,900,e=>RTC.aLaVista(est,e.x,e.y));A.cargaA=t?Math.atan2(t.y-h.y,t.x-h.x):h.ang;A.carga=.6;h.anim={q:"arco",t:est.t,ang:A.cargaA}}
 else if(id==="a21"){A.cien=8;onda(est,h.x,h.y,90,"#3f5b2e")}
 else if(id==="c4"){const t=masCerca(est,400);let ux=-Math.cos(h.ang),uy=-Math.sin(h.ang);if(t){const dx=h.x-t.x,dy=h.y-t.y,q=Math.hypot(dx,dy)||1;ux=dx/q;uy=dy/q}
  if(g("c8")>=2)A.redes.push({x:h.x,y:h.y,arm:.4});for(let i=0;i<6;i++){h.x+=ux*16;h.y+=uy*16;RTM.choca(est,h)}h.inv=Math.max(h.inv,.35);tira(est,1)}
 else if(id==="c6")manto(est,4+g("c19"));
 else if(id==="c10"){A.redes.push({x:h.x,y:h.y,arm:.5});const max=g("c18")?6:3;while(A.redes.length>max)A.redes.shift();onda(est,h.x,h.y,30,"#3a4566")}
 else if(id==="c16"){A.danza=3;A.danzaT=0;h.inv=Math.max(h.inv,1);A.invT=Math.max(A.invT,1)}
 else if(id==="c21"){manto(est,6);A.mil=1}
 else if(id==="q1"){cura(est,.15*h.hpMax);if(h.st)for(const n of["aturdido","debilitado","enfermo"])if(h.st[n]>0){h.st[n]=0;break}}
 else if(id==="q4"){if(!halcon(est)){nota(est,"sin blanco");return 0}}
 else if(id==="q7")A.zarzas.push({x:h.x,y:h.y,r:120,t:6+2*g("q19"),tic:0,sigue:g("q19")>0,dentro:new Set()});
 else if(id==="q16"){A.manada=8;A.halT=0}
 else if(id==="q21"){A.despierta=10;A.halT=0;onda(est,h.x,h.y,300,"#5d6b2a")}
 /* ---- enana ---- */
 else if(id==="en0"){cura(est,.3*h.hpMax);if(h.st)for(const k in h.st)h.st[k]=0;const v=Math.round(h.hpMax*.2);A.escudo+=v;A.escMax=Math.max(A.escMax,A.escudo);onda(est,h.x,h.y,90,"#b0832a")}
 else if(id==="y4"){const R=K.cuerpo*1.5;h.anim={q:"tajo",t:est.t,ang:h.ang};RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:h.ang,r:R+16,v:1,dura:.3});
  for(const e of enArco(est,R,1.2)){golpe(est,e,2,1);const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,50);if(g("y7"))RTS.pone(est,e,"aturdido",.5*g("y7"))}}
 else if(id==="y9"){A.cabe=5+2*g("y19");onda(est,h.x,h.y,50,"#6b4a2e")}
 else if(id==="y10"){A.giro=2;A.giroT=0}
 else if(id==="y14"){A.escAntes=A.escudo;const v=Math.round(h.hpMax*.2);A.escudo+=v;A.escMax=Math.max(A.escMax,A.escudo);A.escFe=6;onda(est,h.x,h.y,45,"#b0832a")}
 else if(id==="y16"){const t=masCerca(est,K.cuerpo*1.6);if(!t){nota(est,"sin blanco");return 0}h.anim={q:"tajo",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};golpe(est,t,3,1);onda(est,t.x,t.y,110,"#6b4a2e");
  for(const e of cerca(est,t.x,t.y,110))if(e!==t){const dx=e.x-t.x,dy=e.y-t.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,60)}}
 else if(id==="y21"){A.corazon=8;onda(est,h.x,h.y,90,"#6b4a2e")}
 else if(id==="u4"){A.runas.push({x:h.x,y:h.y,arm:g("u6")?0:.6,t:20*(1+g("u16"))});while(A.runas.length>3)A.runas.shift();onda(est,h.x,h.y,30,"#5a4a7a")}
 else if(id==="u7"){const t=masCerca(est,520,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}onda(est,t.x,t.y,100,"#5a4a7a");golpe(est,t,2,0);
  const L=est.borrados.filter(e=>e!==t&&vivo(e)&&Math.hypot(e.x-t.x,e.y-t.y)<150).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y)).slice(0,3+g("u15"));for(const e of L)golpe(est,e,1.5,0)}
 else if(id==="u9")A.zr.push({x:h.x,y:h.y,r:110,t:8*(1+g("u16")),tipo:"prot",tic:0});
 else if(id==="u11")A.zr.push({x:h.x,y:h.y,r:110,t:8*(1+g("u16")),tipo:"bat",tic:0});
 else if(id==="u14"){onda(est,h.x,h.y,140,"#5a4a7a");for(const e of cerca(est,h.x,h.y,140)){golpe(est,e,1.5,1);RTS.pone(est,e,"debilitado",3)}}
 else if(id==="u17"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang);A.lineas.push({x0:h.x+ux*20,y0:h.y+uy*20,x1:h.x+ux*380,y1:h.y+uy*380,t:6,tipo:"traga",ya:new Set(),tic:0})}
 else if(id==="u21"){A.zr.push({x:h.x,y:h.y,r:380,t:10,tipo:"muro",tic:2});onda(est,h.x,h.y,380,"#5a4a7a")}
 else if(id==="e1")cura(est,.15*h.hpMax);
 else if(id==="e4"){A.bend=8+2*g("e11");if(g("e11")){A.escudo+=Math.round(h.hpMax*.1*g("e11"));A.escMax=Math.max(A.escMax,A.escudo)}onda(est,h.x,h.y,60,"#b0832a")}
 else if(id==="e7"){if(h.st)for(const k in h.st)h.st[k]=0;A.inmune=3;onda(est,h.x,h.y,50,"#b0832a")}
 else if(id==="e10"){A.esp=8;A.espT=0}
 else if(id==="e13"){A.prot=3;onda(est,h.x,h.y,80,"#b0832a")}
 else if(id==="e16"){if(!est.cons)return 0;est.cons.sen={x:h.x,y:h.y,r:12,t:6,tono:"#b0832a",pulso:0};letrero(est,"Multiplicar")}   /* el reflejo es un señuelo, como el de los consumibles */
 /* ---- demonio ---- */
 else if(id==="de0"){const n=Math.floor(h.pw||0)+1;h.pw=0;if(!tira(est,n,null,.16)){nota(est,"sin blanco");return 0}}
 else if(id==="i4"){const R=230;h.anim={q:"arco",t:est.t,ang:h.ang};onda(est,h.x+Math.cos(h.ang)*120,h.y+Math.sin(h.ang)*120,110,"#6b2a7a");
  for(const e of enArco(est,R,.6)){golpe(est,e,1.2,0);arde(e,K.herida*1.5*(1+.25*g("i20")),3+2*g("i12"))}}
 else if(id==="i7"){const t=masCerca(est,900,e=>RTC.aLaVista(est,e.x,e.y)),a=t?Math.atan2(t.y-h.y,t.x-h.x):h.ang,v=K.proyVel*.45,al=(h.dist?h.dist.alc:18)*K.pulgada*1.6;h.anim={q:"arco",t:est.t,ang:a};
  est.proy.push({x:h.x,y:h.y,px:h.x,py:h.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ang:a,vida:al/v,w:Object.assign({},h.dist||LUZ,{a:1}),ox:h.x,oy:h.y,at:{six:0},pulso:0,pasa:99,reb:0,grande:1,hab:1})}
 else if(id==="i10"){const L=est.borrados.filter(e=>vivo(e)&&Math.hypot(e.x-h.x,e.y-h.y)<900&&RTC.aLaVista(est,e.x,e.y)).sort((a,b)=>b.hpMax-a.hpMax).slice(0,2);if(!L.length){nota(est,"sin blanco");return 0}
  for(const t of L){onda(est,t.x,t.y,80,"#6b2a7a");golpe(est,t,3,0);for(const o of cerca(est,t.x,t.y,70))if(o!==t)golpe(est,o,1,0)}}
 else if(id==="i13"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),px=-uy,py=ux,cx=h.x+ux*120,cy=h.y+uy*120;A.lineas.push({x0:cx-px*150,y0:cy-py*150,x1:cx+px*150,y1:cy+py*150,t:6,tipo:"fuego",ya:new Set(),tic:0})}
 else if(id==="i16"){const L=cerca(est,h.x,h.y,520);if(!L.length){nota(est,"sin blanco");return 0}for(let i=0;i<5+2*g("i19");i++){const e=L[Math.floor(est.azar()*L.length)];if(!vivo(e))continue;onda(est,e.x,e.y,50,"#6b2a7a");golpe(est,e,1.5,0);arde(e,K.herida*(1+.25*g("i20")),3+2*g("i12"))}}
 else if(id==="i21"){A.infierno=10;onda(est,h.x,h.y,120,"#6b2a7a")}
 else if(id==="k4"){const ox=h.x,oy=h.y,ux=Math.cos(h.ang),uy=Math.sin(h.ang);for(let i=0;i<10;i++){h.x+=ux*16;h.y+=uy*16;RTM.choca(est,h)}h.px=h.x;h.py=h.y;h.inv=Math.max(h.inv,.25);onda(est,h.x,h.y,40,"#3a5a7a");
  if(g("k12")){onda(est,ox,oy,80,"#6b2a7a");for(const e of cerca(est,ox,oy,80))puntos(est,e,K.herida*(1+g("k12")),0)}}
 else if(id==="k7"){const L=est.borrados.filter(e=>vivo(e)&&!e.jefe&&Math.hypot(e.x-h.x,e.y-h.y)<320).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y)).slice(0,1+g("k11"));if(!L.length){nota(est,"sin blanco");return 0}
  for(const e of L){RTS.pone(est,e,"aturdido",3);RTS.pone(est,e,"debilitado",3);onda(est,e.x,e.y,40,"#3a5a7a")}}
 else if(id==="k10"){const n=Math.min(3,Math.floor(h.pw||0));if(!n){nota(est,"sin Poder");return 0}h.pw-=n;A.escudo+=Math.round(h.hpMax*.1*n);A.escMax=Math.max(A.escMax,A.escudo);onda(est,h.x,h.y,50,"#3a5a7a")}
 else if(id==="k13"){const r=est.azar();A.don={t:8,dano:0,ritmo:0,vel:0};if(r<.1)A.don.dano=A.don.ritmo=A.don.vel=1;else if(r<.4)A.don.dano=1;else if(r<.7)A.don.ritmo=1;else A.don.vel=1;
  letrero(est,r<.1?"Don del Cambio: todo":A.don.dano?"Don del Cambio: daño":A.don.ritmo?"Don del Cambio: ritmo":"Don del Cambio: velocidad")}
 else if(id==="k16"){const t=masCerca(est,420,e=>!e.jefe&&e.tipo&&e.tipo!=="errante");if(!t){nota(est,"sin blanco");return 0}t.hp=t.hp/3;RTC.texto(est,t.x,t.y-t.r,"mutado","hab");onda(est,t.x,t.y,50,"#3a5a7a");if(g("k19"))RTS.pone(est,t,"debilitado",3*g("k19"))}
 else if(id==="k21"){A.forma=10;onda(est,h.x,h.y,120,"#3a5a7a")}
 else if(id==="w4"){pierde(est,Math.max(.02,.1-.02*g("w16")));h.pw=Math.min(h.pwMax,h.pw+3+g("w16"))}
 else if(id==="w8"){A.hierro=8;A.pwH=h.pw;onda(est,h.x,h.y,50,"#7a1c2a")}
 else if(id==="w11"){const t=masCerca(est,420,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}salta(est,t);golpe(est,t,2,1);arde(t,K.herida*2,3)}
 else if(id==="w15"){A.abrazo=1;for(const e of cerca(est,h.x,h.y,220)){const dx=h.x-e.x,dy=h.y-e.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,Math.max(0,q-h.r-e.r-20)*.8)}
  onda(est,h.x,h.y,110,"#7a1c2a");for(const e of cerca(est,h.x,h.y,110)){golpe(est,e,1.5,0);arde(e,K.herida*1.5,3)}A.abrazo=0}
 /* ---- saurio ---- */
 else if(id==="sa0"){cura(est,.3*h.hpMax);h.pw=h.pwMax;if(h.st)for(const k in h.st)h.st[k]=0;onda(est,h.x,h.y,90,"#b5641e")}
 else if(id==="n4"){const t=masCerca(est,cu*1.6);if(!t){nota(est,"sin blanco");return 0}const dx=t.x-h.x,dy=t.y-h.y,q=Math.hypot(dx,dy)||1,ux=dx/q,uy=dy/q,D=6*K.pulgada,x0=t.x,y0=t.y;
  h.anim={q:"tajo",t:est.t,ang:Math.atan2(dy,dx)};golpe(est,t,1.5,1);if(!t.jefe)for(let i=0;i<8;i++){t.x+=ux*D/8;t.y+=uy*D/8;RTM.choca(est,t)}RTS.pone(est,t,"aturdido",.5);
  if(g("n8")&&!t.jefe&&Math.hypot(t.x-x0,t.y-y0)<D*.8){puntos(est,t,1.5*K.herida,0);onda(est,t.x,t.y,40,"#6b5a2e")}   /* Golpe que retumba: contra el muro */
  const o=est.borrados.find(x=>x!==t&&vivo(x)&&Math.hypot(x.x-t.x,x.y-t.y)<=x.r+t.r+10);if(o){RTS.pone(est,o,"aturdido",.5);RTS.pone(est,t,"aturdido",.5)}}
 else if(id==="n9"){const R=cu*1.5;h.anim={q:"tajo",t:est.t,ang:h.ang};RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:est.t*8,r:R+16,v:1,dura:.3});
  for(const e of cerca(est,h.x,h.y,R)){golpe(est,e,1,1);RTS.pone(est,e,"aturdido",1);if(g("n15")){const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,60)}}}
 else if(id==="n13"){const t=masCerca(est,12*K.pulgada,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}salta(est,t);onda(est,h.x,h.y,90,"#6b5a2e");for(const e of cerca(est,h.x,h.y,90))golpe(est,e,1.5,1)}
 else if(id==="n16")A.cienG=2;
 else if(id==="n21"){A.tormenta=6;onda(est,h.x,h.y,90,"#6b5a2e")}
 else if(id==="z4"){const t=masCerca(est,12*K.pulgada,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}const n=1+Math.min(2,Math.floor(Math.max(0,h.pw-1)));h.pw-=n-1;   /* hasta 3 de Ki: 1 lo cobra el pago */
  h.anim={q:"arco",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};onda(est,t.x,t.y,80,"#b5641e");golpe(est,t,1+n,0);for(const o of cerca(est,t.x,t.y,70))if(o!==t)golpe(est,o,1,0);
  if(g("z10"))A.zr.push({x:t.x,y:t.y,r:70,t:3,tipo:"fuego",tic:0})}   /* Puño del dragón */
 else if(id==="z7"){const n=1+Math.min(2,Math.floor(Math.max(0,h.pw-1)));h.pw-=n-1;cura(est,.05*(n+2)*h.hpMax);if(g("z15")&&h.st)for(const k in h.st)h.st[k]=0;onda(est,h.x,h.y,50,"#b5641e")}
 else if(id==="z12"){const R=9*K.pulgada;onda(est,h.x,h.y,R,"#b5641e");for(const e of cerca(est,h.x,h.y,R))RTS.pone(est,e,"debilitado",4)}
 else if(id==="z16"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),L=(h.dist?h.dist.alc:18)*K.pulgada;A.lineas.push({x0:h.x+ux*20,y0:h.y+uy*20,x1:h.x+ux*L,y1:h.y+uy*L,t:2,tipo:"rayo",ya:new Set(),tic:0})}
 else if(id==="z21"){A.cinco=8;A.cincoI=0;onda(est,h.x,h.y,110,"#b5641e")}
 else if(id==="l4"){const ox=h.x,oy=h.y,ux=Math.cos(h.ang),uy=Math.sin(h.ang),st=5*K.pulgada/10;for(let i=0;i<10;i++){h.x+=ux*st;h.y+=uy*st;RTM.choca(est,h)}h.px=h.x;h.py=h.y;h.inv=Math.max(h.inv,.25);
  if(est.cons)est.cons.sen={x:ox,y:oy,r:12,t:2,tono:"#4a5d3a",pulso:0};onda(est,h.x,h.y,40,"#4a5d3a");if(g("l10"))aturde(est,h.x,h.y,80,.5)}   /* la sombra es un señuelo · Llegada sombría */
 else if(id==="l7")manto(est,4);
 else if(id==="l8"){const n=1+Math.min(2,Math.floor(Math.max(0,h.pw-1)));h.pw-=n-1;A.escudo+=Math.round(h.hpMax*.08*(n+1));A.escMax=Math.max(A.escMax,A.escudo);A.pelem=1;onda(est,h.x,h.y,50,"#b5641e")}
 else if(id==="l16"){A.zr.push({x:h.x,y:h.y,r:150,t:6,tipo:"niebla",tic:0});onda(est,h.x,h.y,150,"#8a8f86")}
 else if(id==="l21"){A.ojo=6;onda(est,h.x,h.y,90,"#4a5d3a")}
 /* ---- rata ---- */
 else if(id==="ra0"){manto(est,4);A.triple=1}
 else if(id==="d4"){const t=masCerca(est,9*K.pulgada,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}if(A.manto>0){A.manto=0;A.salMan=1;if(g("r19"))A.somG=2}salta(est,t);golpe(est,t,3,1);
  if(g("d8")){const dx=h.x-t.x,dy=h.y-t.y,q=Math.hypot(dx,dy)||1,st=6*K.pulgada/8;for(let i=0;i<8;i++){h.x+=dx/q*st;h.y+=dy/q*st;RTM.choca(est,h)}h.px=h.x;h.py=h.y}}   /* Golpe y huida */
 else if(id==="d9"){const R=cu*1.4,L=cerca(est,h.x,h.y,R);if(!L.length){nota(est,"sin blanco");return 0}RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:est.t*8,r:R+16,v:1,dura:.3});
  for(const e of L){golpe(est,e,1,1);golpe(est,e,1,1);if(g("d15"))arde(e,K.herida*1.2,3)}}
 else if(id==="d13")A.danzaD=3;
 else if(id==="d16"){const t=masCerca(est,cu*1.6,e=>e.jefe||e.hp<e.hpMax*.25);if(!t){nota(est,"nadie tan herido");return 0}h.anim={q:"tajo",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};
  if(t.jefe)golpe(est,t,5,1);else{puntos(est,t,t.hp+1,0);RTC.texto(est,t.x,t.y-t.r,"ejecutado","hab")}}
 else if(id==="d21"){A.noche=6;A.nocheT=0;onda(est,h.x,h.y,80,"#6b2e2e")}
 else if(id==="r4"){manto(est,4+g("r10"));if(g("r17")){A.ratas=4;A.ratasT=0}}
 else if(id==="r5"){if(!est.cons)return 0;est.cons.sen={x:h.x,y:h.y,r:12,t:g("r15")?12:6,tono:"#3e3a4a",pulso:0};A.mun=g("r8")?1:0;A.munX=h.x;A.munY=h.y;letrero(est,"Embaucador")}
 else if(id==="r7"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),st=9*K.pulgada/12;for(let i=0;i<12;i++){h.x+=ux*st;h.y+=uy*st;RTM.choca(est,h)}h.px=h.x;h.py=h.y;A.invT=Math.max(A.invT,.4)}
 else if(id==="r9"){const ox=h.x,oy=h.y,ux=Math.cos(h.ang),uy=Math.sin(h.ang),st=5*K.pulgada/10;for(let i=0;i<10;i++){h.x+=ux*st;h.y+=uy*st;RTM.choca(est,h)}h.px=h.x;h.py=h.y;h.inv=Math.max(h.inv,.25);onda(est,h.x,h.y,40,"#3e3a4a");
  if(g("r12")){onda(est,ox,oy,70,"#6b2e2e");for(const e of cerca(est,ox,oy,70))puntos(est,e,2*K.herida,0)}}   /* Daga en el sitio */
 else if(id==="r11"){A.zr.push({x:h.x,y:h.y,r:140,t:5,tipo:"humo",tic:0});onda(est,h.x,h.y,140,"#6a6a6a")}
 else if(id==="r13"){const t=masCerca(est,12*K.pulgada);if(!t){nota(est,"sin blanco");return 0}t.aMis=5;RTC.texto(est,t.x,t.y-t.r,"despistado","hab")}
 else if(id==="r16"){manto(est,6);if(h.buffs){h.buffs=h.buffs.filter(b=>b.n!=="Infiltrarse");h.buffs.push({n:"Infiltrarse",t:6,tono:"#3e3a4a",vel:1.6})}if(g("r17")){A.ratas=4;A.ratasT=0}}
 else if(id==="r21"){A.rey=8;A.ratasT=0;onda(est,h.x,h.y,170,"#3e3a4a")}
 else if(id==="x4"){if(!tira(est,7,null,.12)){nota(est,"sin blanco");return 0}if(g("x8"))A.venT=1.2}
 else if(id==="x7"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang);A.zr.push({x:h.x+ux*100,y:h.y+uy*100,r:90,t:g("x12")?8:4,tipo:"abrojo",tic:0})}
 else if(id==="x9"){A.zr.push({x:h.x,y:h.y,r:26,t:60,tipo:"cepo",tic:0});const L=A.zr.filter(z=>z.tipo==="cepo"&&z.t>0);if(L.length>(g("x15")?2:1))L[0].t=0;onda(est,h.x,h.y,30,"#5e5a2a")}
 else if(id==="x13"){const t=masCerca(est,12*K.pulgada,e=>RTC.aLaVista(est,e.x,e.y)),x=t?t.x:h.x+Math.cos(h.ang)*150,y=t?t.y:h.y+Math.sin(h.ang)*150;A.zr.push({x,y,r:100,t:5,tipo:"brea",tic:0});onda(est,x,y,100,"#2a2420")}
 else if(id==="x16"){const t=masCerca(est,15*K.pulgada,e=>RTC.aLaVista(est,e.x,e.y));if(!t){nota(est,"sin blanco");return 0}A.zr.push({x:t.x,y:t.y,r:110,t:3,tipo:"lluvia",tic:0,pinchos:g("x19")?1:0})}
 else if(id==="x21"){A.granG=8;onda(est,h.x,h.y,90,"#5e5a2a")}
 /* ---- bestia druida ---- */
 else if(id==="dr0"){zona(A,h.x,h.y,3*K.pulgada,8,"abrojo");onda(est,h.x,h.y,3*K.pulgada,"#3f5b2e")}
 else if(id==="es4"){const L=masCercanos(est,9*K.pulgada,g("es8")?2:1,e=>RTC.aLaVista(est,e.x,e.y));if(!L.length){nota(est,"sin blanco");return 0}
  for(const e of L){golpe(est,e,1,0);arrastra(est,e,h.x,h.y,9*K.pulgada);RTS.pone(est,e,"aturdido",.5)}}
 else if(id==="es7"){const t=vista(est,9*K.pulgada),x=t?t.x:h.x+Math.cos(h.ang)*120,y=t?t.y:h.y+Math.sin(h.ang)*120;zona(A,x,y,90,g("es12")?12:6,"abrojo")}
 else if(id==="es10"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),px=-uy,py=ux,cx=h.x+ux*110,cy=h.y+uy*110;A.lineas.push({x0:cx-px*150,y0:cy-py*150,x1:cx+px*150,y1:cy+py*150,t:g("es12")?12:6,tipo:"espinas",ya:new Set(),tic:0})}
 else if(id==="es13"){const L=cerca(est,h.x,h.y,6*K.pulgada).filter(e=>!e.jefe);if(!L.length){nota(est,"sin blanco");return 0}for(const e of L){e.aClavo=2;e.aEnr=2}onda(est,h.x,h.y,6*K.pulgada,"#3f5b2e")}
 else if(id==="es16"){if(!tira(est,9,null,.14)){nota(est,"sin blanco");return 0}if(g("es19"))for(const e of masCercanos(est,(h.dist?h.dist.alc:18)*K.pulgada,4))zona(A,e.x,e.y,60,4,"abrojo")}
 else if(id==="es21"){A.despB=10;A.despBT=0}
 else if(id==="fo4")forma(est,"lobo",8+4*g("fo8"));
 else if(id==="fo7")forma(est,"pant",8);
 else if(id==="fo9")forma(est,"oso",8);
 else if(id==="fo13"){const ya=new Set();corre(est,Math.cos(h.ang),Math.sin(h.ang),9*K.pulgada,12,()=>{for(const e of cerca(est,h.x,h.y,h.r+20))if(!ya.has(e)){ya.add(e);golpe(est,e,1,1);aparta(est,e,h.x,h.y,50);RTS.pone(est,e,"aturdido",1)}});A.invT=Math.max(A.invT,.4)}
 else if(id==="fo16"){const R=9*K.pulgada;onda(est,h.x,h.y,R,"#6b4a2e");for(const e of cerca(est,h.x,h.y,R))RTS.pone(est,e,"acobardado",3);A.rugB=4}
 else if(id==="fo21")forma(est,"todas",10);
 else if(id==="sv4"){cura(est,.15*h.hpMax);sinEstados(h);if(g("sv8")&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+1)}
 else if(id==="sv5"){escTemp(est,.2,6);onda(est,h.x,h.y,50,"#6b4a2e")}
 else if(id==="sv6"){const L=masCercanos(est,9*K.pulgada,2+g("sv10"));if(!L.length){nota(est,"sin blanco");return 0}for(const e of L){arde(e,K.herida*2,3);RTS.pone(est,e,"enfermo",3);onda(est,e.x,e.y,40,"#5d7a3a")}}
 else if(id==="sv9")zona(A,h.x,h.y,150,6,"niebla",{sinLen:g("sv15")?0:1});
 else if(id==="sv12")h.pw=Math.min(h.pwMax,h.pw+3);
 else if(id==="sv13"){const L=masCercanos(est,12*K.pulgada,3);if(!L.length){nota(est,"sin blanco");return 0}for(const e of L){e.aEsp=6;e.aEspT=1;onda(est,e.x,e.y,36,"#5d7a3a")}}
 else if(id==="sv16")zona(A,h.x,h.y,120,g("sv18")?16:8,"arbol",{lento:g("sv18")?1:0});
 else if(id==="sv21"){A.corB=10;A.corBT=0;onda(est,h.x,h.y,160,"#5d7a3a")}
 /* ---- mago del gremio ---- */
 else if(id==="ma0"){h.pw=h.pwMax;A.gratisN=3;onda(est,h.x,h.y,80,"#4a4a7a")}
 else if(id==="al4"||id==="al7"||id==="al9"||id==="al13"){const t=vista(est,(h.dist?h.dist.alc:18)*K.pulgada*1.1);if(!t){nota(est,"sin blanco");return 0}h.anim={q:"arco",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};
  if(id==="al4"){onda(est,t.x,t.y,80,"#b5441e");for(const e of cerca(est,t.x,t.y,80)){golpe(est,e,1,0);arde(e,K.herida*1.5*(1+.1*g("al10")),3)}if(g("al8"))zona(A,t.x,t.y,80,4,"fuego")}
  else if(id==="al7"){onda(est,t.x,t.y,90,"#7aa0c0");for(const e of cerca(est,t.x,t.y,90)){golpe(est,e,.5,0);e.aLen=3;e.aLenK=.4;e.aHielo=3}}
  else if(id==="al9")zona(A,t.x,t.y,90,6,"acido");
  else{onda(est,t.x,t.y,160,"#3f6b3a");for(const e of cerca(est,t.x,t.y,160))golpe(est,e,3,0);if(g("al19"))for(let i=0;i<3;i++){const a=i*2.1;zona(A,t.x+Math.cos(a)*90,t.y+Math.sin(a)*90,60,4,"fuego")}}}
 else if(id==="al16"){cura(est,.2*h.hpMax);A.elix=5}
 else if(id==="al21"){A.obra=10;onda(est,h.x,h.y,100,"#3f6b3a")}
 else if(id==="ng4"){const t=masCerca(est,cu*1.6);if(!t){nota(est,"sin blanco");return 0}const dx=t.x-h.x,dy=t.y-h.y,q=Math.hypot(dx,dy)||1;h.anim={q:"tajo",t:est.t,ang:Math.atan2(dy,dx)};
  const L=g("ng8")?enArco(est,6*K.pulgada,.3):[t];if(!L.includes(t))L.push(t);for(const e of L){golpe(est,e,1.5,1);if(!e.jefe)for(let i=0;i<8;i++){e.x+=dx/q*6*K.pulgada/8;e.y+=dy/q*6*K.pulgada/8;RTM.choca(est,e)}RTS.pone(est,e,"aturdido",.5)}onda(est,t.x,t.y,40,"#9aa0a6")}
 else if(id==="ng7"){escTemp(est,.2,6);A.vapor=1;onda(est,h.x,h.y,50,"#9aa0a6")}
 else if(id==="ng9"){A.runas.push({x:h.x,y:h.y,arm:.6,t:30,cad:g("ng12")?1:0});const L=A.runas.filter(r=>r.t>0);while(L.length>(g("ng12")?3:2))L.shift().t=0;onda(est,h.x,h.y,30,"#5a5a4a")}
 else if(id==="ng10"){if(!cadena(est,h.x,h.y,4+3*g("ng15"),400,1.2)){nota(est,"sin blanco");return 0}}
 else if(id==="ng13"){corre(est,Math.cos(h.ang),Math.sin(h.ang),9*K.pulgada,12);A.invT=Math.max(A.invT,.3);onda(est,h.x,h.y,90,"#5a5a4a");for(const e of cerca(est,h.x,h.y,90))aparta(est,e,h.x,h.y,60)}
 else if(id==="ng16")zona(A,h.x,h.y,130,6,"estatica",{sigue:g("ng19")?1:0});
 else if(id==="ng21"){A.armE=10;escTemp(est,.4,10);onda(est,h.x,h.y,80,"#7a8ab0")}
 else if(id==="ar4")A.evo=3;
 else if(id==="ar6"){cura(est,.15*h.hpMax);sinEstados(h)}
 else if(id==="ar7"){if(!est.cons)return 0;est.cons.sen={x:h.x,y:h.y,r:12,t:g("ar12")?12:6,tono:"#4a4a7a",pulso:0};for(const e of cerca(est,h.x,h.y,200))e.aIlu=4;if(g("ar12")){A.ilu=1;A.iluX=h.x;A.iluY=h.y}letrero(est,"Ilusión")}
 else if(id==="ar9"){const t=est.borrados.filter(e=>vivo(e)&&Math.hypot(e.x-h.x,e.y-h.y)<900&&RTC.aLaVista(est,e.x,e.y)).sort((a,b)=>b.hp-a.hp)[0];if(!t){nota(est,"sin blanco");return 0}
  onda(est,t.x,t.y,60,"#3a3a4a");golpe(est,t,3,0);if(!vivo(t)&&h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+2)}
 else if(id==="ar11")A.arcT=6;
 else if(id==="ar16"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),L=(h.dist?h.dist.alc:18)*K.pulgada*1.2;A.lineas.push({x0:h.x+ux*20,y0:h.y+uy*20,x1:h.x+ux*L,y1:h.y+uy*L,t:1.5,tipo:"rayo",ya:new Set(),tic:0});if(g("ar19"))cadena(est,h.x+ux*L,h.y+uy*L,3,300,1)}
 else if(id==="ar21"){A.torA=8;A.torAT=0}
 /* ---- no muerto brujo ---- */
 else if(id==="br0"||id==="pc4"){const t=vista(est,6*K.pulgada);if(!t){nota(est,"sin blanco");return 0}
  if(id==="br0"){pierde(est,.1);golpe(est,t,4,0);onda(est,t.x,t.y,60,"#5a2a4a");h.pw=h.pwMax}
  else{pierde(est,Math.max(.01,.05-.01*g("pc14")));if(g("pc5"))A.pFuerza=1;golpe(est,t,2.5,0);onda(est,t.x,t.y,50,"#5a2a4a");if(g("pc8"))for(const o of cerca(est,t.x,t.y,80))if(o!==t)golpe(est,o,1,0)}}
 else if(id==="pc7"||id==="pc9"||id==="pc16"){pierde(est,Math.max(.01,(id==="pc16"?.1:.05)-.01*g("pc14")));if(g("pc5"))A.pFuerza=1;   /* los pactos se pagan con Vida */
  if(id==="pc7")h.pw=Math.min(h.pwMax,h.pw+3);else if(id==="pc9"){escTemp(est,.25,6);A.pOsc=6;onda(est,h.x,h.y,50,"#5a2a4a")}else A.pactoH=6}
 else if(id==="pc13"){const L=masCercanos(est,9*K.pulgada,g("pc15")?2:1,e=>RTC.aLaVista(est,e.x,e.y));if(!L.length){nota(est,"sin blanco");return 0}for(const e of L){golpe(est,e,1.5,0);onda(est,e.x,e.y,36,"#5a2a4a")}cura(est,.1*h.hpMax*L.length)}
 else if(id==="pc21"){A.granP=10;onda(est,h.x,h.y,110,"#5a2a4a")}
 else if(id==="md4"){const t=vista(est,12*K.pulgada);if(!t){nota(est,"sin blanco");return 0}maldice(est,t,g("md8")?12:6);onda(est,t.x,t.y,40,"#3a4a6b")}
 else if(id==="md7"){const L=masCercanos(est,9*K.pulgada,g("md12")?4:2);if(!L.length){nota(est,"sin blanco");return 0}for(const e of L){RTS.pone(est,e,"acobardado",3);onda(est,e.x,e.y,36,"#3a4a6b")}}
 else if(id==="md9"){const t=masCerca(est,6*K.pulgada);if(!t){nota(est,"sin blanco");return 0}RTS.pone(est,t,"aturdido",t.jefe?1:3);onda(est,t.x,t.y,40,"#3a4a6b")}
 else if(id==="md13"){const R=6*K.pulgada;onda(est,h.x,h.y,R,"#3a4a6b");aturde(est,h.x,h.y,R,g("md15")?4:2)}
 else if(id==="md16"){const L=est.borrados.filter(e=>vivo(e)&&Math.hypot(e.x-h.x,e.y-h.y)<900&&RTC.aLaVista(est,e.x,e.y));if(!L.length){nota(est,"sin blanco");return 0}for(const e of L)maldice(est,e,4)}
 else if(id==="md21"){for(const e of cerca(est,h.x,h.y,400)){maldice(est,e,8);RTS.pone(est,e,"acobardado",8)}onda(est,h.x,h.y,400,"#3a4a6b")}
 else if(id==="se4"){const t=vista(est,900),a=t?Math.atan2(t.y-h.y,t.x-h.x):h.ang,v=K.proyVel,al=(h.dist?h.dist.alc:18)*K.pulgada;h.anim={q:"arco",t:est.t,ang:a};
  est.proy.push({x:h.x,y:h.y,px:h.x,py:h.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ang:a,vida:al/v,w:Object.assign({},h.dist||LUZ,{a:2}),ox:h.x,oy:h.y,at:{six:0},pulso:0,pasa:99,reb:0,hab:1,hueso:1})}
 else if(id==="se7"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),px=-uy,py=ux,cx=h.x+ux*110,cy=h.y+uy*110;A.lineas.push({x0:cx-px*150,y0:cy-py*150,x1:cx+px*150,y1:cy+py*150,t:g("se15")?12:6,tipo:"huesos",hiere:g("se15"),ya:new Set(),tic:0})}
 else if(id==="se9"){A.esp=g("se12")?16:8;A.espT=0;A.espTono="#c8c0a8"}
 else if(id==="se13"){A.muertos=8;onda(est,h.x,h.y,90,"#c8c0a8")}
 else if(id==="se16"){const fx=h.x+Math.cos(h.ang)*110,fy=h.y+Math.sin(h.ang)*110;onda(est,fx,fy,100,"#7aa0c0");for(const e of enArco(est,220,.6)){golpe(est,e,1.5,0);e.aLen=3;e.aLenK=.5}if(g("se19"))zona(A,fx,fy,100,4,"vapor",{hielo:1})}
 else if(id==="se21"){A.cripta=10;onda(est,h.x,h.y,110,"#3a5a5a")}
 /* ---- cuervo bardo ---- */
 else if(id==="ba0"){h.pw=h.pwMax;cura(est,.25*h.hpMax);onda(est,h.x,h.y,90,"#6b3a7a")}
 else if(id==="ca4"){A.alT=4;A.alR=h.hpMax*(.2+.1*g("ca8"))*kCura(est)/4;onda(est,h.x,h.y,60,"#6b3a7a")}
 else if(id==="ca6"){sinEstados(h);A.inmune=3}
 else if(id==="ca7"){const R=9*K.pulgada;onda(est,h.x,h.y,R,"#6b3a7a");for(const e of cerca(est,h.x,h.y,R)){aparta(est,e,h.x,h.y,90);if(g("ca15"))RTS.pone(est,e,"aturdido",1)}}
 else if(id==="ca9"){const R=9*K.pulgada;onda(est,h.x,h.y,R,"#6b3a7a");for(const e of cerca(est,h.x,h.y,R))RTS.pone(est,e,"acobardado",3+2*g("ca12"))}
 else if(id==="ca11")escTemp(est,.25,6);
 else if(id==="ca13")h.pw=Math.min(h.pwMax,h.pw+3);
 else if(id==="ca16")A.balada=8*(g("ca19")?2:1);
 else if(id==="ca21"){A.canM=10;A.canMT=0;onda(est,h.x,h.y,150,"#6b3a7a")}
 else if(id==="la4"){const R=cu*1.5,L=cerca(est,h.x,h.y,R);RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:est.t*8,r:R+16,v:1,dura:.3});onda(est,h.x,h.y,R,"#7a4a2a");for(const e of L){golpe(est,e,g("la8")?2:1,1);aparta(est,e,h.x,h.y,50);RTS.pone(est,e,"aturdido",.5)}}
 else if(id==="la7")A.solo=2+2*g("la12");
 else if(id==="la9"){const fx=h.x+Math.cos(h.ang)*110,fy=h.y+Math.sin(h.ang)*110;onda(est,fx,fy,100,"#6b3a7a");for(const e of enArco(est,220,.6)){golpe(est,e,1,0);RTS.pone(est,e,"debilitado",3)}if(g("la15"))zona(A,fx,fy,100,4,"vapor")}
 else if(id==="la13"){const ya=new Set();corre(est,Math.cos(h.ang),Math.sin(h.ang),9*K.pulgada,12,()=>{for(const e of cerca(est,h.x,h.y,h.r+20))if(!ya.has(e)){ya.add(e);golpe(est,e,1,1)}});A.invT=Math.max(A.invT,.4)}
 else if(id==="la16"){const t=masCerca(est,cu*1.6);if(!t){nota(est,"sin blanco");return 0}h.anim={q:"tajo",t:est.t,ang:Math.atan2(t.y-h.y,t.x-h.x)};golpe(est,t,4,1);onda(est,t.x,t.y,110,"#7a4a2a");aturde(est,t.x,t.y,110,2);if(g("la19"))A.sombra=1}
 else if(id==="la21")A.concierto=8;
 else if(id==="vu4"){const t=masCerca(est,400);let ux=-Math.cos(h.ang),uy=-Math.sin(h.ang);if(t){const dx=h.x-t.x,dy=h.y-t.y,q=Math.hypot(dx,dy)||1;ux=dx/q;uy=dy/q}corre(est,ux,uy,6*K.pulgada,10);h.inv=Math.max(h.inv,.3);if(g("vu10"))A.rasante=2}
 else if(id==="vu7"){const t=vista(est,15*K.pulgada);if(!t){nota(est,"sin blanco");return 0}zona(A,t.x,t.y,g("vu12")?140:90,g("vu12")?6:3,"bandada")}
 else if(id==="vu9"){A.lluviaP=g("vu15");const ok=tira(est,7,null,.12);A.lluviaP=0;if(!ok){nota(est,"sin blanco");return 0}}
 else if(id==="vu13")manto(est,4);
 else if(id==="vu16"){const t=vista(est,12*K.pulgada);if(!t){nota(est,"sin blanco");return 0}const ox=h.x,oy=h.y;salta(est,t);golpe(est,t,3,1);if(g("vu19")){h.x=h.px=ox;h.y=h.py=oy}}
 else if(id==="vu21"){A.nocheC=10;A.nocheCT=0;onda(est,h.x,h.y,4*K.pulgada,"#2e2e3e")}
 /* ---- forjado guerrero ---- */
 else if(id==="fg0")A.todoCr=6;
 else if(id==="ep4")A.sup=6+3*g("ep8");
 else if(id==="ep7"){const R=cu*1.6,L=cerca(est,h.x,h.y,R);if(!L.length){nota(est,"sin blanco");return 0}RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:est.t*8,r:R+16,v:1,dura:.3});for(const e of L){golpe(est,e,1.5,1);if(g("ep12"))golpe(est,e,1,1)}}
 else if(id==="ep9"){const L=enArco(est,cu*1.8,.9);if(!L.length){nota(est,"sin blanco");return 0}h.anim={q:"tajo",t:est.t,ang:h.ang};const ux=Math.cos(h.ang),uy=Math.sin(h.ang);
  for(const e of L){golpe(est,e,1.2,1);if(!e.jefe)for(let i=0;i<6;i++){e.x+=ux*K.pulgada;e.y+=uy*K.pulgada;RTM.choca(est,e)}}}
 else if(id==="ep13"){const t=vista(est,6*K.pulgada);if(!t){nota(est,"sin blanco");return 0}salta(est,t);golpe(est,t,2,1);RTS.pone(est,t,"aturdido",.5);if(!vivo(t)&&g("ep15"))A.olRep=1}
 else if(id==="ep16"){const R=cu*2.2,L=enArco(est,R,1.1);RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:h.ang,r:R+16,v:1,dura:.35});h.anim={q:"tajo",t:est.t,ang:h.ang};for(const e of L)golpe(est,e,3,1);
  if(g("ep19"))zona(A,h.x+Math.cos(h.ang)*R*.6,h.y+Math.sin(h.ang)*R*.6,90,4,"grieta")}
 else if(id==="ep21"){A.furiaC=10;onda(est,h.x,h.y,90,"#5a3a2a")}
 else if(id==="gu4"){const L=cerca(est,h.x,h.y,9*K.pulgada);if(!L.length){nota(est,"sin blanco");return 0}onda(est,h.x,h.y,9*K.pulgada,"#4a5a6b");for(const e of L){arrastra(est,e,h.x,h.y,6*K.pulgada);if(g("gu8"))RTS.pone(est,e,"debilitado",3)}}
 else if(id==="gu6")cura(est,(.25+.1*g("gu11"))*h.hpMax);
 else if(id==="gu7"){A.muroA=4;onda(est,h.x,h.y,50,"#4a5a6b")}
 else if(id==="gu9"){A.alto=3;if(g("gu12"))A.sombra=1}
 else if(id==="gu13"){const R=9*K.pulgada;onda(est,h.x,h.y,R,"#4a5a6b");for(const e of cerca(est,h.x,h.y,R))RTS.pone(est,e,"acobardado",2);escTemp(est,.15,8)}
 else if(id==="gu16"){A.guarda=8*(g("gu19")?2:1);zona(A,h.x,h.y,150,A.guarda,"guarda",{sigue:1})}
 else if(id==="gu21"){A.puerta=8;onda(est,h.x,h.y,90,"#4a5a6b")}
 else if(id==="fj4"){if(!tira(est,g("fj8")?5:3,null,.25)){nota(est,"sin blanco");return 0}}
 else if(id==="fj7"){onda(est,h.x,h.y,120,"#5a4a7a");for(const e of cerca(est,h.x,h.y,120)){golpe(est,e,1.5,0);aparta(est,e,h.x,h.y,60);if(g("fj12"))RTS.pone(est,e,"aturdido",1)}}
 else if(id==="fj9")A.nucleo=6;
 else if(id==="fj13"){const ox=h.x,oy=h.y;corre(est,Math.cos(h.ang),Math.sin(h.ang),6*K.pulgada,10);h.inv=Math.max(h.inv,.25);onda(est,ox,oy,80,"#5a4a7a");for(const e of cerca(est,ox,oy,80))golpe(est,e,1,0)}
 else if(id==="fj16"){const ux=Math.cos(h.ang),uy=Math.sin(h.ang),L=(h.dist?h.dist.alc:18)*K.pulgada*(g("fj19")?1.4:1);A.lineas.push({x0:h.x+ux*20,y0:h.y+uy*20,x1:h.x+ux*L,y1:h.y+uy*L,t:2,tipo:"rayo",emp:g("fj19"),ya:new Set(),tic:0})}
 else if(id==="fj21"){A.despC=10;A.despCT=0;escTemp(est,.3,10)}
 else return 0;
 if(g("ng11"))A.sobre=3;if(g("ca5"))A.insp=4;if(g("la20"))A.tempo=3;   /* Sobrecarga · Inspirar · Tempo: tras usar una habilidad */
 if(g("ar20")&&h.todas)for(const q of h.todas)if(q.d.arb!==id&&q.cd>0&&q.cd<900)q.cd=Math.max(0,q.cd-.5);   /* Mente brillante */
 if(g("n7")&&h.buffs){h.buffs=h.buffs.filter(b=>b.n!=="Atletismo");h.buffs.push({n:"Atletismo",t:2,tono:"#6b5a2e",vel:1.2})}   /* Atletismo: tras usar una habilidad */
 if(ACT[id].luz&&g("v19"))A.lluvia=3;
 return 1}
/* la recarga que le toca tras usarla */
function recarga(est,s){const A=est.arb,h=est.heroe,g=A.g,id=s.d.arb;let r=ACT[id].rec;
 if(id==="j16"&&A.ejec){A.ejec=0;r=0}
 if(id==="m3"&&g("m7")){if(!A.volt){A.volt=1;r=.3}else A.volt=0}
 if(id==="h16"&&A.ejec){A.ejec=0;r=0}
 if(id==="c4"&&g("c8")){if(!A.salto){A.salto=1;r=.3}else A.salto=0}   /* Pies alados: dos cargas */
 if(id==="c10"&&g("c18")){if(!A.trampa){A.trampa=1;r=.3}else A.trampa=0}   /* Campo minado: dos cargas */
 if(id==="c4"||id==="m3")r*=1-.1*g("c14");   /* Acróbata */
 if(id==="r9"){if(!A.difu){A.difu=1;r=.3}else A.difu=0}   /* Paso difuso: dos cargas */
 if(id==="vu4"&&g("vu8")){if(!A.alet){A.alet=1;r=.3}else A.alet=0}if(id==="fj13"&&g("fj15")){if(!A.pue){A.pue=1;r=.3}else A.pue=0}   /* Alas fuertes · Puerta doble */
 if(id==="ep13"&&A.olRep){A.olRep=0;r=0}r*=1-.05*g("ng18");   /* Oleada que sigue · Recarga rápida */
 if(ACT[id].grito)r*=1-.1*g("g9");   /* Voz que no calla */
 r*=1-(h.kRec||0);if(A.conc&&g("o8")&&r<9000)r*=1-.1*g("o8");A.conc=1;return r}
/* ---------- cada paso ---------- */
function paso(est,dt){const A=est.arb;if(!A||est.fin)return;const h=est.heroe,g=A.g,K=C();
 A.sinDano+=dt;A.sinAtq+=dt;
 if(A.costraT>0&&(A.costraT-=dt)<=0)A.costra=0;
 if(A.sedT>0&&(A.sedT-=dt)<=0)A.sed=0;
 if(A.cadT>0)A.cadT-=dt;if(A.alto>0)A.alto-=dt;if(A.amanecer>0)A.amanecer-=dt;if(A.rutaCd>0)A.rutaCd-=dt;if(h.egida>0)h.egida-=dt;
 if(A.invT>0){A.invT-=dt;h.inv=Math.max(h.inv,A.invT)}
 const bajo=h.hp<h.hpMax/3?1+.1*g("s12"):1;   /* Umbral del dolor */
 h.tAtq=(1+.03*g("j6")*A.sed)*(A.furia>0?1.15:1)*(A.frenesi>0?1.25:1)*(1+.03*g("g11"))*bajo*(A.cien>0?3:1);
 if(A.alT>0){A.alT-=dt;h.hp=Math.min(h.hpMax,h.hp+A.alR*dt)}
 if(g("v20")&&A.sinDano>=10){h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.01*dt);if(h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+dt/6)}
 if(g("m12")&&A.rutaCd<=0&&h.hp>0&&h.hp<h.hpMax*.25&&h.buffs){A.rutaCd=45;h.buffs=h.buffs.filter(b=>b.n!=="Ruta de escape");h.buffs.push({n:"Ruta de escape",t:4,tono:"#3f6b66",vel:1.3});letrero(est,"Ruta de escape")}
 h.kArb=(A.escudo>0?1+.05*g("b19"):1)*(1+.02*g("g11"))*bajo;h.aEsc=A.escudo;if(A.sfCd>0)A.sfCd-=dt;
 /* ---- orco y elfa: temporizadores ---- */
 for(const k of["furia","endu","bers","masacre","gdg","frenesi","carn","rugido","prec","cien","desCd","ugCd","manada","despierta"])if(A[k]>0)A[k]-=dt;
 if(h.rabia){A.rabT+=dt;if(A.frenesi>0)h.pw=h.pwMax;else if(!g("s17")&&A.rabT>3)h.pw=Math.max(0,h.pw-.5*dt)}   /* la Rabia se vacía sin pelear (Ira que no cesa lo evita) */
 if(A.nc>0){if(A.ncN>=5){A.nc=0;h.hp=Math.max(h.hp,Math.round(h.hpMax*.4));letrero(est,"En pie")}else if((A.nc-=dt)<=0){A.nc=0;h.hp=0}}   /* No caigo */
 if(g("g20")&&A.ugCd<=0&&h.hp>0&&h.hp<h.hpMax/4){A.ugCd=30;grito(est,"g4");letrero(est,"Último grito")}
 if(A.manto>0){A.manto-=dt;if(g("c19"))h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.02*g("c19")*dt);if(A.manto<=0)A.mil=0}
 if(g("q6")){A.cort+=dt;if(A.cort>=10){A.cort=0;const v=Math.round(h.hpMax*.03*g("q6"));if(A.escudo<v){A.escudo=v;A.escMax=Math.max(A.escMax,v)}}}   /* Corteza */
 /* lo que llevan encima los Borrados: frenados, clavados, señalados, nombrados y ardiendo (un golpe de fuego cada medio segundo) */
 const tic=(A.tic+=dt)>=.5;if(tic)A.tic=0;
 for(const e of est.borrados){if(e.aLen>0)e.aLen-=dt;if(e.aClavo>0)e.aClavo-=dt;if(e.aSen>0)e.aSen-=dt;if(e.aNom>0)e.aNom-=dt;if(e.aCaza>0)e.aCaza-=dt;if(e.aHal>0)e.aHal-=dt;if(e.aDes>0)e.aDes-=dt;if(e.aGuia>0)e.aGuia-=dt;if(e.aQt>0&&g("i11")){e.aLen=.3;e.aLenK=1-.15*g("i11")}   /* Fuego frío */
  if(e.aQt>0){e.aQt-=dt;if(tic&&vivo(e))puntos(est,e,e.aRate*.5*(1+.1*g("al10")),1);   /* + Destilado */if(e.aQt<=0)e.aRate=0}}
 /* Suelo consagrado */
 for(let i=A.zonas.length-1;i>=0;i--){const z=A.zonas[i];z.t-=dt;if((z.tic-=dt)<=0){z.tic=1;onda(est,z.x,z.y,z.r);for(const e of cerca(est,z.x,z.y,z.r))puntos(est,e,K.herida,1)}
  if(Math.hypot(h.x-z.x,h.y-z.y)<=z.r)cura(est,h.hpMax*.02*dt,1);if(z.t<=0)A.zonas.splice(i,1)}
 /* Guardián de luz: dispara con el arma a distancia del héroe (o con una Luz sagrada de serie) al Borrado más cercano */
 for(let i=A.faros.length-1;i>=0;i--){const f=A.faros[i];f.t-=dt;if((f.cd-=dt)<=0){f.cd=.9;const w=h.dist||LUZ,al=w.alc*K.pulgada;let m=null,md=al;
   for(const e of est.borrados){if(!vivo(e))continue;const d=Math.hypot(e.x-f.x,e.y-f.y)-e.r;if(d<md){m=e;md=d}}
   if(m){const a=Math.atan2(m.y-f.y,m.x-f.x),v=K.proyVel;est.proy.push({x:f.x,y:f.y,px:f.x,py:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ang:a,vida:al*1.12/v,w,ox:f.x,oy:f.y,at:{six:0},pulso:0});RTC.son(est,"disparo",f.x,f.y)}
   onda(est,f.x,f.y,26)}
  if(f.t<=0)A.faros.splice(i,1)}
 /* ---- orco: hachas que vuelven, torbellino y estandarte ---- */
 for(let i=A.boom.length-1;i>=0;i--){const b=A.boom[i],v=900*dt;
  if(b.ida){b.x+=Math.cos(b.ang)*v;b.y+=Math.sin(b.ang)*v;b.d+=v;if(b.d>=420||tapadoH(est,b.x,b.y)){b.ida=0;b.dio.clear()}}
  else{const dx=h.x-b.x,dy=h.y-b.y,q=Math.hypot(dx,dy);if(q<30){A.boom.splice(i,1);continue}b.x+=dx/q*v;b.y+=dy/q*v;b.ang=Math.atan2(dy,dx)}
  b.giro=(b.giro||0)+dt*14;
  for(const e of est.borrados)if(vivo(e)&&!b.dio.has(e)&&Math.hypot(e.x-b.x,e.y-b.y)<=e.r+20){b.dio.add(e);golpe(est,e,1.5,0)}}
 if(A.torb>0){A.torb-=dt;if((A.torbT-=dt)<=0){A.torbT=.5;const R=K.cuerpo*1.7;h.anim={q:"tajo",t:est.t,ang:h.ang+Math.PI};RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:est.t*9,r:R+16,v:1,dura:.25});
  for(const e of cerca(est,h.x,h.y,R+(g("h19")?60:0))){if(g("h19")&&!e.jefe){const dx=h.x-e.x,dy=h.y-e.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,Math.min(26,Math.max(0,q-h.r-e.r)))}
   if(Math.hypot(e.x-h.x,e.y-h.y)-e.r<=R)golpe(est,e,1,1)}}}
 if(A.estand){const E=A.estand;E.t-=dt;if(Math.hypot(h.x-E.x,h.y-E.y)<=150){rabia(est,.5*dt);h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.01*dt)}
  if((E.tic-=dt)<=0){E.tic=.5;for(const e of cerca(est,E.x,E.y,150))RTS.pone(est,e,"debilitado",1)}if(E.t<=0)A.estand=null}
 /* ---- elfa: danza de cuchillas, andanada, disparo cargado, zarzas, redes y halcón ---- */
 if(A.danza>0&&(A.danzaT-=dt)<=0){A.danza--;A.danzaT=.12;const R=K.cuerpo*1.6;h.anim={q:"tajo",t:est.t,ang:h.ang+A.danza*2.1};RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:A.danza*2.1,r:R+12,v:1,dura:.2});for(const e of cerca(est,h.x,h.y,R))golpe(est,e,2,1)}
 for(let i=A.andan.length-1;i>=0;i--){const z=A.andan[i];z.t-=dt;if((z.tic-=dt)<=0){z.tic=.4;onda(est,z.x,z.y,z.r,"#3f5b2e");for(const e of cerca(est,z.x,z.y,z.r))golpe(est,e,.6,0)}if(z.t<=0)A.andan.splice(i,1)}
 if(A.carga>0&&(A.carga-=dt)<=0){const a=A.cargaA,ux=Math.cos(a),uy=Math.sin(a),L=1100;h.anim={q:"arco",t:est.t,ang:a};
  RTC.fx(est,{tipo:"rayo",x:h.x+ux*L,y:h.y+uy*L,x0:h.x,y0:h.y,tono:"#3f5b2e",sem:est.n,m:L+60,v:1,dura:.4});RTC.son(est,"disparo",h.x,h.y);
  for(const e of est.borrados.slice()){if(!vivo(e))continue;const s2=(e.x-h.x)*ux+(e.y-h.y)*uy;if(s2<0||s2>L)continue;if(Math.abs((e.x-h.x)*uy-(e.y-h.y)*ux)<=e.r+20)golpe(est,e,3,0)}}
 const Z=A.zarzas.slice();if(A.despierta>0)Z.push({x:h.x,y:h.y,r:420,t:1,tic:A.desTic||0,dentro:A.desD||(A.desD=new Set()),grande:1});
 for(const z of Z){if(z.sigue||z.grande){z.x=h.x;z.y=h.y}z.t-=dt;const dentro=cerca(est,z.x,z.y,z.r);
  for(const e of dentro){e.aLen=.3;e.aLenK=.5;if(g("q11")&&!z.dentro.has(e)&&!e.jefe){e.aClavo=Math.max(e.aClavo||0,g("q11"));RTC.texto(est,e.x,e.y-e.r,"clavado","hab")}z.dentro.add(e)}
  if((z.tic-=dt)<=0){z.tic=1;onda(est,z.x,z.y,z.r,"#5d6b2a");A.srcB=1;for(const e of dentro)puntos(est,e,K.herida*.6,0);A.srcB=0}
  if(z.grande)A.desTic=z.tic}
 for(let i=A.zarzas.length-1;i>=0;i--)if(A.zarzas[i].t<=0)A.zarzas.splice(i,1);
 for(let i=A.redes.length-1;i>=0;i--){const r=A.redes[i];if(r.arm>0){r.arm-=dt;continue}
  const t=est.borrados.find(e=>vivo(e)&&!e.jefe&&Math.hypot(e.x-r.x,e.y-r.y)<=e.r+26);if(!t)continue;
  t.aClavo=3;RTC.texto(est,t.x,t.y-t.r,"atrapado","hab");onda(est,r.x,r.y,90,"#3a4566");
  for(const e of cerca(est,r.x,r.y,90)){if(e!==t){e.aLen=2;e.aLenK=.5}if(g("c13")){puntos(est,e,K.herida,0);RTS.pone(est,e,"debilitado",2*g("c13"))}}
  A.redes.splice(i,1)}
 const cada=A.despierta>0?.5:A.manada>0?1:g("q10")?(g("q10")>=2?4:6):0;   /* Halcón cazador · Llamada de la manada · El bosque despierta */
 if(cada>0&&(A.halT-=dt)<=0){A.halT=cada;halcon(est)}
 /* ---- enana y demonio ---- */
 A.enUsa=0;
 for(const k of["cabe","corazon","corT","bend","inmune","prot","fervor","marT","infierno","forma","hierro","despT","despCd","spCd","gratisT"])if(A[k]>0)A[k]-=dt;
 if(A.escFe>0&&(A.escFe-=dt)<=0)A.escudo=Math.min(A.escudo,A.escAntes);   /* Escudo de fe: se va a los 6 s */
 if(A.don&&(A.don.t-=dt)<=0)A.don=null;
 if(A.cabe>0&&g("y19"))h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.01*dt);   /* Imparable */
 if(g("e14")&&h.pwMax>0&&h.pw>=h.pwMax-1e-6)h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.005*g("e14")*dt);   /* Plegaria constante */
 if(A.hierro>0){h.pw=Math.min(h.pw,A.pwH);A.pwH=h.pw}   /* Pacto de hierro: no recupera Poder */
 if(g("w18")&&h.pwMax>0&&h.pw<1&&A.despCd<=0){A.despT=4;A.despCd=10}   /* Demonio despierto */
 h.tDi=1+.04*g("i3");   /* Chispa rápida: solo el disparo */
 const zona=t=>A.zr.some(z=>z.tipo===t&&Math.hypot(h.x-z.x,h.y-z.y)<=z.r);
 h.tAtq*=(zona("bat")?1.25:1)*(A.don&&A.don.ritmo?1.3:1)*(A.despT>0?1+.2*g("w18"):1);h.kArb*=(zona("bat")?1.15:1)*(A.don&&A.don.vel?1.3:1);   /* Runa de batalla · Don del Cambio · Demonio despierto */
 if(A.giro>0&&(A.giroT-=dt)<=0){A.giro--;A.giroT=.25;const R=K.cuerpo*1.7;h.anim={q:"tajo",t:est.t,ang:h.ang+Math.PI*A.giro};RTC.fx(est,{tipo:"tajo",x:h.x,y:h.y,ang:est.t*8,r:R+16,v:1,dura:.25});for(const e of cerca(est,h.x,h.y,R))golpe(est,e,1,1)}   /* Martillo que gira */
 if(A.esp>0){A.esp-=dt;if((A.espT-=dt)<=0){A.espT=.5;for(const e of cerca(est,h.x,h.y,90))puntos(est,e,K.herida*.8,1)}}   /* Espíritus guardianes */
 if(g("w10")&&(A.colaT+=dt)>=4){A.colaT=0;for(const e of cerca(est,h.x,h.y,h.r+40)){const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,50);if(g("w10")>=2)RTS.pone(est,e,"aturdido",.5)}}   /* Cola de demonio */
 /* runas de rotura: se arman y estallan al pisarlas (Grabadora, Runas encadenadas, Runa viva) */
 const estalla=r=>{const R=70*(1+.25*g("u6"));onda(est,r.x,r.y,R,"#5a4a7a");for(const e of cerca(est,r.x,r.y,R))puntos(est,e,2*K.herida,0);r.t=0;
  if(r.cad)for(const o of A.runas)if(o.t>0&&o.cad&&Math.hypot(o.x-r.x,o.y-r.y)<220)estalla(o)};   /* Minas en serie: estallan en cadena */
 for(const r of A.runas){if(r.t<=0)continue;r.t-=dt;if(r.arm>0){r.arm-=dt;continue}
  if(est.borrados.some(e=>vivo(e)&&Math.hypot(e.x-r.x,e.y-r.y)<=e.r+24)){estalla(r);if(g("u12")&&est.azar()<.25*g("u12"))for(const o of A.runas)if(o.t>0)estalla(o)}}
 A.runas=A.runas.filter(r=>r.t>0);
 /* zonas en el suelo: grietas (frenan), Runa del Muro (frena y empuja hacia fuera) y fuego (quema); protección y batalla, arriba */
 for(const z of A.zr){z.t-=dt;const tic=(z.tic-=dt)<=0;
  if(z.tipo==="grieta"||z.tipo==="muro")for(const e of cerca(est,z.x,z.y,z.r)){e.aLen=.3;e.aLenK=.5}
  if(z.tipo==="muro"&&tic){z.tic=2;onda(est,z.x,z.y,z.r,"#5a4a7a");for(const e of cerca(est,z.x,z.y,z.r)){const dx=e.x-z.x,dy=e.y-z.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,70)}}
  if(z.tipo==="fuego"&&tic){z.tic=.5;for(const e of cerca(est,z.x,z.y,z.r))puntos(est,e,K.herida*.5,0)}
  /* saurio y rata: niebla, humo, abrojos, brea, lluvia de dagas y cepos */
  if(((z.tipo==="niebla"&&!z.sinLen)||z.tipo==="humo"||z.tipo==="abrojo"||z.tipo==="brea"||z.tipo==="vapor"||z.tipo==="estatica"||(z.tipo==="arbol"&&z.lento)))for(const e of cerca(est,z.x,z.y,z.r)){e.aLen=.3;e.aLenK=z.tipo==="brea"||z.hielo?.5:.6}
  /* druida, mago y cuervo: ácido, estática, árbol sanador y bandada */
  if(z.tipo==="acido"&&tic){z.tic=.5;for(const e of cerca(est,z.x,z.y,z.r)){puntos(est,e,K.herida*.5*(1+.1*g("al10")),0);RTS.pone(est,e,"debilitado",1)}}
  if((z.tipo==="estatica"||z.tipo==="bandada")&&tic){z.tic=.5;for(const e of cerca(est,z.x,z.y,z.r))puntos(est,e,K.herida*.5,0)}
  if(z.tipo==="arbol"&&Math.hypot(h.x-z.x,h.y-z.y)<=z.r)h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.02*kCura(est)*dt);
  if(z.tipo==="humo"&&tic){z.tic=.5;if(g("r18"))for(const e of cerca(est,z.x,z.y,z.r))RTS.pone(est,e,"enfermo",2)}   /* Humo que enferma */
  if(z.tipo==="abrojo"&&tic){z.tic=.5;for(const e of cerca(est,z.x,z.y,z.r))puntos(est,e,K.herida*.4,0)}
  if(z.tipo==="lluvia"&&tic){z.tic=.3;for(const e of cerca(est,z.x,z.y,z.r))puntos(est,e,K.herida*.5,0)}
  if(z.tipo==="lluvia"&&z.t<=0&&z.pinchos){z.pinchos=0;A.zr.push({x:z.x,y:z.y,r:90,t:4,tipo:"abrojo",tic:0})}   /* Lluvia con pinchos */
  if(z.tipo==="brea"&&z.t<=0&&!z.ya){z.ya=1;A.zr.push({x:z.x,y:z.y,r:z.r,t:3,tipo:"fuego",tic:0})}   /* la brea arde al acabar */
  if(z.tipo==="cepo"&&z.t>0){const e=est.borrados.find(o=>vivo(o)&&Math.hypot(o.x-z.x,o.y-z.y)<=o.r+z.r);if(e){z.t=0;if(!e.jefe)e.aClavo=3;arde(e,K.herida*1.5,3);RTC.texto(est,e.x,e.y-e.r,"atrapado","hab")}}}
 A.zr=A.zr.filter(z=>z.t>0);
 /* líneas: Tierra que traga (clava 1,5 s a quien la cruza, una vez) y Muro de llamas (quema) */
 for(const L of A.lineas){L.t-=dt;const tic=(L.tic-=dt)<=0;if(tic)L.tic=.5;
  for(const e of est.borrados){if(!vivo(e)||aTramo(e.x,e.y,L)>e.r+16)continue;
   if(L.tipo==="traga"&&!L.ya.has(e)&&!e.jefe){L.ya.add(e);e.aClavo=1.5;RTC.texto(est,e.x,e.y-e.r,"atrapado","hab")}
   if(L.tipo==="espinas"){e.aLen=.3;e.aLenK=.55;if(tic)puntos(est,e,K.herida*.4,0)}   /* Muro de espinas */
   if(L.tipo==="huesos"){e.aLen=.3;e.aLenK=.3;if(tic&&L.hiere)puntos(est,e,K.herida*.4,0)}   /* Muro de huesos */
   if(L.tipo==="rayo"&&tic){puntos(est,e,K.herida*.8,0);if(g("z19")||L.emp){const sx=L.x1-L.x0,sy=L.y1-L.y0,q=Math.hypot(sx,sy)||1;empuja(est,e,sx/q,sy/q,30)}}   /* Rayo de ki · Rayo que empuja */
   if(L.tipo==="fuego"&&tic){puntos(est,e,K.herida*.6,0);arde(e,K.herida*(1+.25*g("i20")),3+2*g("i12"))}}}
 A.lineas=A.lineas.filter(L=>L.t>0);
 /* ---- saurio y rata ---- */
 for(const k of["tormenta","cinco","ojo","danzaD","rataT","somG","nmCd","alcCd","venT","granG","siempreT"])if(A[k]>0)A[k]-=dt;
 if(A.rataT<=0)A.rataR=0;
 if(A.cienG>0&&(A.cienG-=dt)<=0&&g("n19")){onda(est,h.x,h.y,110,"#6b5a2e");aturde(est,h.x,h.y,110,1)}   /* Último de los cien */
 h.tAtq*=(A.cienG>0?3:1)*(1+.05*g("d17")*A.rataR);h.tDi*=1+.05*g("z3")+.05*g("x2");   /* Cien golpes · Racha de la rata · Flujo · Muñeca rápida */
 if(g("n6")&&(A.colaS+=dt)>=5){A.colaS=0;for(const e of cerca(est,h.x,h.y,h.r+40)){const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;empuja(est,e,dx/q,dy/q,50);if(g("n6")>=2)RTS.pone(est,e,"aturdido",.5)}}   /* Cola de saurio */
 if(g("l6")&&A.sinDano>=3)h.hp=Math.min(h.hpMax,h.hp+h.hpMax*.005*g("l6")*dt);   /* Sangre de lagarto */
 {const q=h.hp<h.hpMax/3?3*g("l11"):0;if(q!==A.esqD){h.defensa=(h.defensa||0)+q-A.esqD;A.esqD=q}}   /* Calma de la ciénaga (solo lo que suma, para no pisar los dones) */
 if(A.ratas>0||A.rey>0){if(A.ratas>0)A.ratas-=dt;if(A.rey>0)A.rey-=dt;if((A.ratasT-=dt)<=0){A.ratasT=.5;const R=A.rey>0?170:100,d=A.rey>0?.8:.25*(1+g("r17"));   /* Ratas de la cloaca · Rey de las ratas */
  for(const e of cerca(est,h.x,h.y,R)){puntos(est,e,K.herida*d,0);e.aLen=.6;e.aLenK=.6}}}
 if(A.noche>0){A.noche-=dt;h.inv=Math.max(h.inv,.2);if((A.nocheT-=dt)<=0){A.nocheT=.4;const L=cerca(est,h.x,h.y,420);   /* Noche de cuchillos */
  if(L.length){const t=L[Math.floor(est.azar()*L.length)],a=est.azar()*Math.PI*2;h.x=t.x+Math.cos(a)*(t.r+h.r+4);h.y=t.y+Math.sin(a)*(t.r+h.r+4);RTM.choca(est,h);h.px=h.x;h.py=h.y;h.ang=Math.atan2(t.y-h.y,t.x-h.x);
   h.anim={q:"tajo",t:est.t,ang:h.ang};A.sombra=1;golpe(est,t,1,1)}}}
 if(A.mun&&!(est.cons&&est.cons.sen&&est.cons.sen.t>0)){A.mun=0;onda(est,A.munX,A.munY,110,"#6a6a6a");aturde(est,A.munX,A.munY,110,1)}   /* Muñeco con sorpresa */
 if(A.granG>0)for(const q of est.proy){if(q.grande)continue;let m=null,md=320;for(const e of est.borrados){if(!vivo(e)||(q.dio&&q.dio.includes(e)))continue;const d=Math.hypot(e.x-q.x,e.y-q.y);if(d<md){m=e;md=d}}   /* El gran golpe: las dagas persiguen */
  if(m){const v=Math.hypot(q.vx,q.vy)||1,a=Math.atan2(m.y-q.y,m.x-q.x);q.vx=Math.cos(a)*v;q.vy=Math.sin(a)*v;q.ang=a;q.vida=Math.max(q.vida,.3)}}
 for(const e of est.borrados)if(e.aMis>0)e.aMis-=dt;
 /* ---- druida, mago, brujo, cuervo y forjado ---- */
 const muroFin=A.muroA>0&&A.muroA-dt<=0;
 for(const k of["lobo","pant","oso","rugB","despB","corB","elix","obra","sobre","armE","arcT","torA","pactoH","granP","pOsc","muertos","cripta","insp","balada","canM","solo","concierto","rasante","nocheC","sup","furiaC","todoCr","muroA","guarda","puerta","nucleo","despC","tempo","ultCd"])if(A[k]>0)A[k]-=dt;
 if(muroFin&&g("gu15")){onda(est,h.x,h.y,110,"#4a5a6b");for(const e of cerca(est,h.x,h.y,110))aparta(est,e,h.x,h.y,70)}   /* Muro que empuja */
 h.tAtq*=(A.lobo>0?1.2:1)*(A.elix>0?1.2:1)*(A.balada>0?1.25:1)*(A.solo>0?2.5:1)*(A.tempo>0?1.2:1)*(A.furiaC>0?1.3:1);h.kArb*=(A.lobo>0?1.3:1)*(A.balada>0?1.15:1)*(A.nocheC>0?1.3:1);
 h.tDi*=(1+.05*(g("al3")+g("pc3")+g("ca3"))+.04*g("fj2"))*(A.nucleo>0?1.3:1);   /* Pulso firme · Ritmo oscuro · Compás · Núcleo arcano · Sobrecarga del núcleo */
 const vida=f=>{h.hp=Math.min(h.hpMax,h.hp+h.hpMax*f*dt)};
 if(enForma(A)&&g("fo20"))vida(.01);if(A.cripta>0)vida(.02);if(g("se5"))vida(.003*g("se5"));if(A.escudo>0&&g("ng20"))vida(.01);if(g("gu14")&&A.sinDano>=3)vida(.005*g("gu14"));   /* regeneraciones */
 if(A.pant>0&&(A.pantT-=dt)<=0){A.pantT=3;const t=vista(est,9*K.pulgada);if(t){salta(est,t);golpe(est,t,1.5,1);if(g("fo12"))RTS.pone(est,t,"aturdido",.5)}}   /* Forma de pantera */
 if(A.despB>0&&(A.despBT-=dt)<=0){A.despBT=1;for(const e of masCercanos(est,400,4))if(A.zr.length<30)zona(A,e.x,e.y,60,3,"abrojo")}   /* Despertar del bosque */
 if(A.corB>0){vida(.03);if((A.corBT-=dt)<=0){A.corBT=1;for(const e of cerca(est,h.x,h.y,160))RTS.pone(est,e,"enfermo",2)}}   /* Corazón del bosque */
 if(A.torA>0){if(h.pwMax>0)h.pw=Math.min(h.pwMax,h.pw+dt);if((A.torAT-=dt)<=0){A.torAT=.5;const L=cerca(est,h.x,h.y,420);if(L.length){const e=L[Math.floor(est.azar()*L.length)];onda(est,e.x,e.y,40,"#4a4a7a");golpe(est,e,1,0)}}}   /* Tormenta arcana */
 if(A.canM>0){vida(.02);if((A.canMT-=dt)<=0){A.canMT=1;for(const e of cerca(est,h.x,h.y,200))RTS.pone(est,e,"acobardado",1.5)}}   /* Canción del Muro */
 if(g("ca20")&&A.ultCd<=0&&h.hp>0&&h.hp<h.hpMax/4){A.ultCd=40;cura(est,.2*h.hpMax);letrero(est,"Última nota")}
 if(A.nocheC>0&&(A.nocheCT-=dt)<=0){A.nocheCT=.5;for(const e of cerca(est,h.x,h.y,4*K.pulgada))puntos(est,e,K.herida*.6,0)}   /* Noche de cuervos */
 if(A.guarda>0)for(const e of cerca(est,h.x,h.y,150)){e.aLen=.3;e.aLenK=.6}   /* Guardián de la puerta */
 if(A.despC>0&&(A.despCT-=dt)<=0){A.despCT=1;onda(est,h.x,h.y,150,"#5a4a7a");for(const e of cerca(est,h.x,h.y,150))golpe(est,e,1,0)}   /* Despertar del Celador */
 if(A.ilu&&!(est.cons&&est.cons.sen&&est.cons.sen.t>0)){A.ilu=0;onda(est,A.iluX,A.iluY,110,"#4a4a7a");for(const e of cerca(est,A.iluX,A.iluY,110))puntos(est,e,2*K.herida,0)}   /* Duplicación */
 if(!(A.esp>0))A.espTono=null;
 for(const e of est.borrados){if(e.aEnr>0)e.aEnr-=dt;if(e.aHielo>0)e.aHielo-=dt;if(e.aIlu>0)e.aIlu-=dt;if(e.aMald>0)e.aMald-=dt;
  if(e.aEsp>0){e.aEsp-=dt;if((e.aEspT-=dt)<=0){e.aEspT=1;if(est.azar()<.5&&vivo(e))puntos(est,e,K.herida,0)}}}   /* Círculo de esporas */
 for(const z of A.zr)if(z.sigue){z.x=h.x;z.y=h.y}}
/* ¿choca el hacha con un muro? (rt-combate decide qué tapa) */
const tapadoH=(est,x,y)=>{try{return RTC.tapado(est,x,y)}catch(e){return false}};
const LUZ={n:"Luz sagrada",alc:12,ap:0,r:{},manos:1};   /* el disparo de serie del paladín que no lleva arma a distancia */
/* ---------- ganchos nuevos (2026-12-09) ---------- */
/* rt-combate.js, tirada(): daño de más del héroe, en tanto por uno (2026-12-11: antes era Acierto) · Pulso de cazadora, Precisión élfica */
function acierto(est,w,e){const A=est.arb;if(!A)return 0;const g=A.g,b=A.bend>0?.15:0;if(!w.alc)return b;return(g("a18")&&e&&e.aCaza>0?.25:0)+b+(g("a3")&&est.heroe.quieto>=1?.08*g("a3"):0)}   /* + Bendecir */
/* rt-combate.js, danoHeroe(): parte del daño que los enemigos le hacen de menos al héroe (2026-12-11: antes, cuánto más fallaban) · Instinto salvaje */
const falla=(est,e)=>{const A=est.arb;if(!A)return 0;const zE=t=>e&&A.zr.some(q=>q.tipo===t&&Math.hypot(e.x-q.x,e.y-q.y)<=q.r);
 return .06*A.g("s16")+.05*A.g("e8")+.04*A.g("r3")+.04*A.g("md3")+(e&&e.aMis>0?.5:0)+(e&&e.aIlu>0?.25:0)+(e&&e.aMald>0?.25*A.g("md20"):0)+(zE("humo")?.5:0)+(zE("niebla")?.25:0)};   /* + Susurro, Ilusión, Invisible para ellos */   /* + Eludir, Esquivar objetivo, Bomba de humo y Niebla del pantano */
/* rt-combate.js: El ojo de la tormenta (saurio): ningún golpe le hace daño */
const ojo=est=>!!(est.arb&&est.arb.ojo>0);   /* Instinto salvaje · Perdición */
/* rt-combate.js: ¿no le atacan los Borrados? (Manto umbrío de la elfa, Protección sagrada de la enana) */
const noAtacan=est=>!!(est.arb&&(est.arb.manto>0||est.arb.prot>0||est.arb.rey>0));   /* + Rey de las ratas */
/* ¿está oculta la elfa? (Manto umbrío) Devuelve el punto donde la vieron por última vez, o null. Lo usan rt-combate.js (no la atacan) y rt-estados.js (la IA va allí) */
const oculto=est=>est.arb&&est.arb.manto>0?{x:est.arb.mantoX,y:est.arb.mantoY}:null;
/* rt-combate.js: el héroe acaba de RECIBIR un golpe (2026-12-11: antes saltaba al esquivarlo, que pasaba mucho menos: por eso las probabilidades bajan) · Nadie me toca */
function evitado(est,e){const A=est.arb;if(!A)return;const g=A.g,h=est.heroe;if(g("c11")&&est.azar()<.15*g("c11"))A.ntm=1;
 ki(est,A.ojo>0?1:.1+.05*g("l9"));if(e&&((g("l5")&&est.azar()<.1*g("l5"))||A.ojo>0))puntos(est,e,C().herida*1.5,0);   /* Ki por golpe recibido · Contraataque · El ojo de la tormenta */
 if(e&&g("vu5")&&est.azar()<.1*g("vu5"))RTS.pone(est,e,"acobardado",1);   /* Graznido */
 if(g("vu18")&&h.buffs&&est.azar()<.25){h.buffs=h.buffs.filter(b=>b.n!=="Viento de cola");h.buffs.push({n:"Viento de cola",t:1,tono:"#2e2e3e",vel:1+.15*g("vu18")})}
 if(g("r6")&&h.buffs&&est.azar()<.25){h.buffs=h.buffs.filter(b=>b.n!=="Rodar");h.buffs.push({n:"Rodar",t:1,tono:"#3e3a4a",vel:1+.15*g("r6")})}}   /* Rodar */
/* rt-ia.js: cuánto más lejos aparecen las oleadas · Velo salvaje */
const velo=est=>est.arb?1+.1*est.arb.g("q8"):1;
/* rt-mapa.js: la salida se ve desde el principio · Atajo */
const atajo=est=>!!(est.arb&&(est.arb.g("q20")||est.arb.g("ar5")>=2||est.arb.g("vu11")>=2));   /* + Adivinación, Mensajero */
/* lo que lleva comprado un héroe de la Taberna (fuera de la salida): rango de una habilidad */
const rango=(h,id)=>(h&&h.arbol&&h.arbol.p&&h.arbol.p[id])|0;
/* OFICIO fuera de la salida: rango del héroe (Herrería, precios) o el mejor de la compañía (surtido de la Tienda) */
const oficio=(h,id)=>rango(h,id);
function compania(id){let m=0;try{for(const h of HS.slice(0,HF_MAX))m=Math.max(m,rango(h,id))}catch(e){}return m}
/* la carta de la expedición (rt-ruta.js): descuentos y extras del héroe que la hace. Los pone expedicion.js en X.of al cruzar la Puerta */
function ruta(h){const r=id=>rango(h,id);return{buh:Math.min(.6,.15*r("f10")+.1*r("q13")+.05*r("x14")+.2*r("es17")+.15*r("vu17")),ref:.1*r("q13")+.15*r("e18")+.15*r("z18")+.1*r("es17"),refPw:r("e18")>0||r("z18")>0,limosna:r("e20")>0,elite:.15*r("f9")+.1*r("l18"),tierra:.15*r("q18")}}   /* + Santuario de Varek y Limosna (enana) */
/* para la ficha de la Taberna (2026-12-09, Nacho: «el árbol suma directamente a los atributos»): lo que las pasivas FIJAS del árbol le suman
   a un héroe guardado. Solo cuenta sus ramas propias y las comunes. hp, vel y atq en tanto por uno; def en puntos de Defensa; apCu/apDi y alc. */
function fijos(h){const mio=arbolDe(h),r=id=>{const n=ID[id];return n&&n.rama&&n.rama.arbol!=="com"&&n.rama.arbol!==mio?0:rango(h,id)};
 return{hp:.05*r("b2")+.04*r("t1")+.05*r("s1")+.04*r("q3")+.05*r("y3")+.04*r("w2")+.05*r("n2")+.05*(r("es2")+r("ng2")+r("pc2")+r("la2")+r("ep2")),def:r("c3")+1.5*r("y17")+r("k3")+r("l1")+r("r1")+r("fo3")+r("md2")+r("vu2")+r("gu2"),
  vel:.02*r("m1")+.03*r("c1")+.02*r("g11")+.03*r("n7")+.03*r("r2")+.03*(r("fo14")+r("ng3")+r("vu1")),atq:.03*r("j2")+.03*r("g11")+.04*r("d7")+.04*r("la3"),atqDi:.04*r("i3")+.05*r("z3")+.05*r("x2")+.05*(r("al3")+r("pc3")+r("ca3"))+.04*r("fj2"),
  apCu:r("h7")+r("y6")+r("n18")+r("d2")+r("fo18")+r("ng5")+r("se18")+r("la10")+r("ep11"),apDi:r("h7")+r("a12"),alc:.05*r("a2")+.1*r("u2")+.1*r("k6")+.05*r("x3")+.1*r("ar1")+.05*r("vu3")+.05*r("fj3")}}
/* ---------- para la vista de la salida (rt-pintura.js): lo que el árbol pone en el suelo ---------- */
const suelo=est=>{const A=est.arb;return A?{boom:A.boom,redes:A.redes,estand:A.estand,zarzas:A.zarzas,andan:A.andan,despierta:A.despierta>0,manto:A.manto>0||A.rey>0,
 runas:A.runas,zr:A.zr,lineas:A.lineas,esp:A.esp>0,forma:A.forma>0,ratas:A.ratas>0||A.rey>0?(A.rey>0?170:100):0,
 espTono:A.espTono,fz:[A.lobo>0&&"#8a8f96",A.pant>0&&"#2e2a3a",A.oso>0&&"#6b4a2e",A.cripta>0&&"#3a5a5a",A.armE>0&&"#7a8ab0",A.furiaC>0&&"#8a2a1e",A.puerta>0&&"#4a5a6b"].filter(Boolean)}:null};   /* + auras de formas y estados largos */   /* + saurio y rata */   /* + enana y demonio */
return{RAMAS,DOTES,NOM_ARB,arbolDe,fijos,noAtacan,ojo,pago,gratisYa,esDote,acierto,falla,oculto,evitado,velo,atajo,oficio,compania,ruta,suelo,ID,ACT,PASO,LUZ,esPal,gastados,enRama,abre,valido,activas,inicia,paso,usa,recarga,dano,baja,alAtacar,amplio,seguro,doble,disparo,trasProy,toca,para,recibe,estadoHeroe,cae,cofre,don,nitido,raro,premio,kCura,oleada,olvido,noGasta,pocion,duraCons,principal,farol,farolVe,rastro,dejarlo,donInicial};
})();
