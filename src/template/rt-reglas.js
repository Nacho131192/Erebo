/* MOTOR EN TIEMPO REAL · REGLAS Y CIFRAS (fases 1-4, 2026-12-03). Encargo: docs/motor-tiempo-real.md, apartado 4.
   TODAS las constantes del motor van aquí: es lo único que se toca para equilibrar. Todo es DE LA CASA y PROVISIONAL hasta probarlo jugando.
   Unidades: distancias en unidades de mundo (la pantalla enseña 720 de alto), tiempos en segundos.
   Más adelante: traducción de estadísticas, armas, runas y estados (fases 3 y 6). */
const RTR={
 HEROE:{
  vel:230,        /* unidades por segundo andando */
  radio:14,       /* radio con el que choca contra muros y obstáculos */
  arranque:14,    /* cuánto tarda en coger y perder velocidad (más alto = más seco) */
  giro:13,        /* rapidez con la que se vuelve hacia donde camina */
  zancada:.11,    /* ritmo del balanceo al andar, por unidad recorrida */
  huella:.3       /* cada cuántos segundos deja una huella de tinta al andar */
 },
 CAMARA:{
  suavidad:5,     /* retardo al seguir al héroe (más alto = más pegada) */
  adelanto:70     /* cuánto se adelanta la cámara hacia donde camina */
 },
 OBSTACULO:{ajuste:.92},   /* las rocas chocan un poco por dentro de su dibujo */
 /* BORRADOS (fase 3): tres unidades reales de docs/ejercito-borrados-es.md, con su perfil de las tablas.
    cal, def, vida, a (golpes por ataque), ap (Penetración): de la tabla. vel, radio, esc, peso y asp: de la casa.
    evita: de la casa (Nacho, 2026-12-03). Parte de los aciertos del héroe que ese tipo de Borrado EVITA. Hoy .2 en los tres: con el
    75 % de Acierto del héroe, el 60 % de sus ataques hace daño. Va por tipo de enemigo para poder hacerlos distintos; sin «evita», se usaría su Defensa.
    Sus reglas especiales (Guardia, Embestida, Impacto, Furioso, Etéreo, Espíritu empíreo) llegan en la fase 6; «Rápido» ya cuenta como velocidad. */
 BORRADOS:{
  errante:  {nombre:"Borrado Errante",        id:"B05",cal:5,def:5,evita:.2,vida:3,a:3, ap:0,vel:120,radio:15,esc:1,  peso:1, asp:"borrado:prueba"},  /* el blandito */
  acechador:{nombre:"Acechador de la Ruptura",id:"B11",cal:5,def:5,evita:.2,vida:3,a:3, ap:0,vel:185,radio:10,esc:.66,peso:.5,asp:"borrado:menor"},   /* intermedio, corre (Rápido) */
  capataz:  {nombre:"Capataz del Olvido",     id:"B03",cal:4,def:5,evita:.2,vida:9,a:12,ap:0,vel:74, radio:26,esc:1.7,peso:4, asp:"borrado:mayor"}    /* grandote y fuerte */
 },
 COMBATE:{
  /* AJUSTES DE EQUILIBRIO (Nacho, 2026-12-03, tras probar las cifras de la tabla tal cual). Solo afectan a lo que se indica. */
  /* ACIERTO: estadística propia del héroe en este motor (Nacho, 2026-12-03: «nos olvidamos de la Calidad»). Probabilidad de que acierte
     cada golpe o disparo, cuerpo a cuerpo y a distancia. Todos los héroes empiezan con este valor; subirá con los niveles y el equipo
     (igual que la velocidad de ataque), cuando se hagan los objetos. */
  aciertoHeroe:.75,   /* 75 % de acierto x 80 % que los Borrados no evitan = el 60 % de los ataques hace daño (lo que pidió Nacho) */
  /* ESQUIVA: la otra estadística propia del héroe. Probabilidad de librarse de cada impacto de un Borrado. De momento sale de su Defensa
     ((7 - Defensa) / 6: Morwen, bruja de armadura ligera, 17 %); más adelante dependerá de la clase, el nivel y el equipo.
     Lo que evitan los Borrados va en cada tipo (BORRADOS.x.evita). */
  punteria:2,     /* SIN USO mientras aciertoHeroe tenga valor: mejora de la Calidad del héroe al impactar: con 2, un 6+ pega como un 4+ (50 %). 0 = la tabla tal cual */
  danoEnemigo:5,  /* puntos de vida que quita al héroe cada herida de un Borrado (la tabla diría 10, lo mismo que «herida») */
  heridasEnemigo:1, /* como mucho, cuántas heridas le entran al héroe de un solo ataque de un Borrado. 99 = sin tope */
  herida:10,      /* puntos de vida por cada punto de Vida (y daño de cada herida) */
  arco:120,       /* grados del arco en el que pega el héroe CUERPO A CUERPO, centrado hacia donde mira. A distancia no hay arco */
  cuerpo:44,      /* alcance del cuerpo a cuerpo, desde el héroe hasta el borde del enemigo */
  pulgada:16,     /* unidades de mundo por pulgada de alcance */
  ciclo:.7,       /* segundos entre ataques cuerpo a cuerpo del héroe */
  cicloDist:.9,   /* segundos entre ataques a distancia del héroe */
  gesto:.28,      /* segundos que dura el gesto de golpear */
  proyVel:640,    /* velocidad de los proyectiles */
  dispersion:.09, /* cuánto se abren los proyectiles de una ráfaga (radianes) */
  empujon:9,      /* retroceso de un Borrado al recibir daño (dividido por su peso) */
  respiro:.5,     /* segundos sin poder ser herido después de recibir daño */
  cadEnemigo:1.8, /* segundos entre ataques de cada Borrado (era 1,3 antes del ajuste de equilibrio) */
  toque:8,        /* a esta distancia del héroe un Borrado ya puede pegarle */
  embDura:.2      /* segundos que dura la embestida de un Borrado al pegar */
 },
 OBJETIVOS:{
  pierdeTomar:2,     /* al salir de un objetivo de «tomar», la cuenta se deshace a este ritmo (segundos por segundo) */
  pierdeAguantar:.5, /* al salir de uno de «aguantar», se pierde más despacio */
  oleadasTras:.5     /* cumplida la misión principal, las oleadas del mapa se quedan en esta parte (Nacho: la mitad) */
 },
 /* HABILIDADES Y HECHIZOS (fase 5, 2026-12-03). Todo DE LA CASA y PROVISIONAL. Decisiones de Nacho: teclas 1 a 4; van solos al enemigo
    más cercano; nunca fallan (el límite es la recarga y el Poder); las que en el tablero cuestan una herida, aquí no quitan vida: tardan más en recargarse.
    Traducción: «hasta el final de la ronda» = HABIL.ronda segundos; «la próxima vez» = dura hasta usarse o HABIL.proxima segundos;
    +1 a impactar / a la Defensa / de Penetración = un sexto (17 puntos); «una unidad enemiga» = el blanco y los Borrados a HABIL.unidad pulgadas de él. */
 HABIL:{
  ranuras:4,       /* huecos de la barra (teclas 1 a 4) */
  ronda:8,         /* segundos que dura un efecto «hasta el final de la ronda» */
  proxima:12,      /* segundos que aguanta un efecto «la próxima vez que…» si no se gasta antes */
  rec:20,          /* recarga de una habilidad de clase */
  recVida:30,      /* recarga de las que en el tablero cuestan una herida (Nacho: no quitan vida, tardan más) */
  recHechizo:1.5,  /* tras lanzar un hechizo, segundos hasta poder lanzar otro (el límite de verdad es el Poder) */
  unidad:3         /* pulgadas alrededor del blanco que cuentan como «su unidad» */
 },
 /* PODER: lo gastan los hechizos. Tope = base + Poder de la ficha; se recupera 1 punto cada «cada» segundos por nivel de Lanzador. */
 PODER:{base:5,cada:8,inicio:1 /* parte del tope con la que se empieza (1 = lleno) */},
 /* Una habilidad por clase. ef: lo que hace (lo interpreta rt-habilidades.js). vida:1 = en el tablero cuesta una herida (recarga larga).
    alc: alcance en pulgadas; vista:1 = necesita línea de visión. En txt, {r} = HABIL.ronda y {p} = HABIL.proxima. */
 HABILIDADES:{
  "Furia":{clase:"Bárbaro",ico:"filo",tono:"#8a1c12",vida:1,ef:[{k:"mejora",acCuerpo:2}],txt:"Durante {r} s, +33 % de Acierto cuerpo a cuerpo."},
  "Melodía distractora":{clase:"Bardo",ico:"ojo",tono:"#a0782a",alc:9,ef:[{k:"marca",def:2,dura:"ronda"}],txt:"El Borrado más cercano (9″) y los que tenga a 3″ evitan mucho peor tus ataques durante {r} s (−2 a su Defensa)."},
  "Pacto de fuerza":{clase:"Brujo",ico:"aro",tono:"#4b3a6e",vida:1,ef:[{k:"proximo",hechAp:2}],txt:"Tu próximo hechizo (en {p} s) gana Penetración +2."},
  "Palabra sanadora":{clase:"Clérigo",ico:"gota",tono:"#3f6b4a",ef:[{k:"cura",n:1}],txt:"Recuperas 1 herida (10 puntos de vida)."},
  "Látigo de espinas":{clase:"Druida",ico:"zarza",tono:"#3f6b4a",alc:9,ef:[{k:"impactos",n:1},{k:"atrae",tira:6}],txt:"Un impacto al Borrado más cercano (9″), que además es arrastrado 6″ hacia ti."},
  "Bestia de caza":{clase:"Explorador",ico:"garra",tono:"#6b4d30",alc:6,ef:[{k:"impactos",n:2}],txt:"Dos impactos al Borrado más cercano (6″)."},
  "Superioridad en combate":{clase:"Guerrero",ico:"filo",tono:"#a0782a",ef:[{k:"proximo",extra:1}],txt:"Tu próximo ataque que acierte (en {p} s) causa un impacto más."},
  "Mareas del caos":{clase:"Hechicero",ico:"aro",tono:"#4b3a6e",ef:[{k:"proximo",hechPoder:1}],txt:"Tu próximo hechizo (en {p} s) te devuelve D3+2 de Poder."},
  "Conjuración":{clase:"Mago",ico:"aro",tono:"#4b3a6e",ef:[{k:"proximo",hechAlc:6}],txt:"Tu próximo hechizo (en {p} s) llega 6″ más lejos."},
  "Ráfaga de golpes":{clase:"Monje",ico:"filo",tono:"#a0782a",ef:[{k:"proximo",extra:1}],txt:"Tu próximo ataque que acierte (en {p} s) causa un impacto más."},
  "Protección devota":{clase:"Paladín",ico:"aro",tono:"#a0782a",ef:[{k:"mejora",esq:1}],txt:"Durante {r} s, +17 % de Esquiva."},
  "Golpe despiadado":{clase:"Pícaro",ico:"filo",tono:"#2a2018",ef:[{k:"mejora",ap:1}],txt:"Durante {r} s, tus armas ganan Penetración +1."}
 },
 /* Hechizos por lista (la clave «spk» del héroe). De momento solo la del héroe de serie (Morwen). El resto de listas: por tandas. */
 HECHIZOS:{
  "Acechadores de las sombras":[
   {n:"Acosador de sueños",coste:1,ico:"ojo",tono:"#4b3a6e",alc:18,vista:1,ef:[{k:"marca",li:1,dura:"proxima"}],txt:"Marca al Borrado más cercano (18″, a la vista) y a los que tenga a 3″. Durante {p} s, cada golpe tuyo cuerpo a cuerpo contra ellos gana +17 % de Acierto o Penetración +1."},
   {n:"Luz espectral",coste:1,ico:"rayo",tono:"#4b3a6e",alc:6,ef:[{k:"impactos",n:1,ap:2,letal:3}],txt:"Un impacto con Penetración 2 al Borrado más cercano (6″); si entra, causa 3 heridas."},
   {n:"Posesión de combate",coste:2,ico:"aro",tono:"#4b3a6e",ef:[{k:"mejora",vel:1.33}],txt:"Durante {r} s te mueves un tercio más deprisa."},
   {n:"Enredaderas laberínticas",coste:2,ico:"zarza",tono:"#3f6b4a",alc:18,vista:1,ef:[{k:"impactos",n:4,destructivo:1}],txt:"4 impactos al Borrado más cercano (18″, a la vista) y a los que tenga a 3″. Penetración +1 contra los que conservan más de media vida."},
   {n:"Destello laberíntico",coste:3,ico:"aro",tono:"#4b3a6e",ef:[{k:"mejora",esq:1}],txt:"Durante {r} s, +17 % de Esquiva."},
   {n:"Escalofrío de muerte",coste:3,ico:"rayo",tono:"#4b3a6e",alc:18,vista:1,ef:[{k:"impactos",n:9}],txt:"9 impactos al Borrado más cercano (18″, a la vista) y a los que tenga a 3″."}
  ]
 },
 /* Si la compañía está vacía, se juega con este (misma forma que un héroe de la Taberna). */
 HEROE_PRUEBA:{name:"Héroe de prueba",prof:"Guerrero",raza:"",nivel:1,cal:4,def:4,hp:9,hpMax:9,sk:[{g:"equipo",n:"Espada de prueba",k:"A3"}]},
 APARICION:{
  tope:200,       /* nunca hay más Borrados vivos que estos */
  dura:.9,        /* segundos que tarda en formarse la mancha antes de moverse */
  cerca:780,      /* las oleadas «alrededor» salen en un anillo entre cerca y lejos del héroe: justo fuera de la pantalla */
  lejos:1000
 },
 IA:{
  cadaRuta:6,     /* cada cuántos pasos se recalcula el mapa de rutas (6 pasos = 5 veces por segundo) */
  vista:900,      /* a menos de esta distancia, si no hay muros por medio, va derecho al héroe en vez de seguir el mapa de rutas */
  holgura:18,     /* margen con el que el mapa de rutas esquiva muros y rocas */
  giro:8,         /* rapidez con la que un Borrado cambia de rumbo */
  contacto:1.5,   /* a esta distancia del héroe deja de avanzar */
  cola:.12,       /* velocidad (parte de la suya) de un Borrado encajado detrás de otros parados */
  corro:520,      /* solo a menos de esta distancia del héroe se ordenan en corro; más lejos van a toda velocidad */
  rodeo:.7        /* velocidad (parte de la suya) con la que rodea a uno parado que le estorba por un lado */
 },
 SEPARACION:{
  fuerza:.7,      /* cuánto se corrige en cada pasada el solape entre dos Borrados (1 = de golpe, tiembla más) */
  pasadas:2,      /* pasadas de corrección por paso */
  delante:.4,     /* cuánto de «justo delante» tiene que estar el otro para hacerle cola (0 = de lado, 1 = exactamente delante) */
  heroeCede:.12   /* parte del empujón que se lleva el héroe por unidad de peso del Borrado (el resto se lo lleva el Borrado) */
 }
};
