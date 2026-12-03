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
