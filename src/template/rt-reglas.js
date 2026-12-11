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
    cal, def, a (golpes por ataque), ap (Penetración): de la tabla. VIDA (Nacho, 2026-12-05, fase 9c): virotes que tienen que entrar de una
    ballesta A3 inicial: Errante 2, Acechador 1, Capataz 7 (antes 3, 3 y 9, los de la tabla).
    GOLPES Y DAÑO (Nacho, 2026-12-05): un golpe por ataque los tres (a:1; antes 3, 3 y 12) y daño propio por golpe que entra (dano):
    Errante 5, Acechador 3, Capataz 15. Sin «dano», se usa COMBATE.danoEnemigo.
    ACIERTO (Nacho, 2026-12-05): «acierta» = probabilidad de que cada golpe acierte antes de la Esquiva del héroe: Errante 40 %, Acechador 40 %,
    Capataz 45 % (antes salía de la Calidad: 33, 33 y 50 %). Sin «acierta», se usa la Calidad (cal). vel, radio, esc, peso y asp: de la casa.
    evita: de la casa. Parte de los aciertos del héroe que ese tipo de Borrado EVITA sin Penetración. evita5: lo que evita contra Penetración 5.
    PENETRACIÓN (Nacho, 2026-12-05): entre 0 y 5 baja en tramos iguales de «evita» a «evita5»; con 6 o más (Penetración 5 templada en la forja
    o con un «+1») ya no evita nada. Los «+1 de Penetración» de reglas, habilidades y runas son un punto más en esa escala (COMBATE.penTope).
    Borrados: 30 % → 24,6 → 19,2 → 13,8 → 8,4 → 3 % → 0. Va por tipo de enemigo para poder hacerlos distintos; sin «evita», se usaría su Defensa.
    rg: sus reglas especiales de la tabla (fase 6a): guardia (Guardia X), embestida, impacto (Impacto X), furioso, etereo, empireo (Espíritu empíreo).
    ETÉREO (Nacho, 2026-12-03): en la tabla lo tienen los tres, pero aquí SOLO lo usa el Acechador de la Ruptura («quítaselo a todos menos a uno»).
    Cómo se traducen: RTR.REGLAS y la cabecera de rt-combate.js. «Rápido» ya cuenta como velocidad. */
 BORRADOS:{
  /* VIDA (2026-12-09, Nacho): un tercio, como el daño de las armas iniciales (de 3 golpes a 1). Errante 2 → 1 y Acechador 1 (caen de un golpe);
     Capataz 7 → 5 (Nacho: cinco golpes). Antes, con A3, un Errante caía de un ataque y un Capataz de tres. */
  errante:  {nombre:"Borrado Errante",        id:"B05",cal:5,acierta:.4, def:5,evita:.3,evita5:.03,vida:1,a:1, ap:0,dano:5, vel:120,radio:15,esc:1,  peso:1, asp:"borrado:prueba",rg:{guardia:1,empireo:1}},  /* el blandito */
  acechador:{nombre:"Acechador de la Ruptura",id:"B11",cal:5,acierta:.4, def:5,evita:.3,evita5:.03,vida:1,a:1, ap:0,dano:3, vel:185,radio:10,esc:.66,peso:.5,asp:"borrado:menor",rg:{embestida:1,impacto:3,etereo:1,empireo:1}},   /* intermedio, corre (Rápido) */
  capataz:  {nombre:"Capataz del Olvido",     id:"B03",cal:4,acierta:.45,def:5,evita:.3,evita5:.03,vida:5,a:1, ap:0,dano:15,vel:74, radio:26,esc:1.7,peso:4, asp:"borrado:mayor",rg:{furioso:1,empireo:1}}    /* grandote y fuerte */
 },
 COMBATE:{
  /* AJUSTES DE EQUILIBRIO (Nacho, 2026-12-03, tras probar las cifras de la tabla tal cual). Solo afectan a lo que se indica. */
  /* ACIERTO: estadística propia del héroe en este motor (Nacho, 2026-12-03: «nos olvidamos de la Calidad»). Probabilidad de que acierte
     cada golpe o disparo, cuerpo a cuerpo y a distancia. Todos los héroes empiezan con este valor; subirá con los niveles y el equipo
     (igual que la velocidad de ataque), cuando se hagan los objetos. */
  aciertoHeroe:.75,   /* 75 % de acierto x 70 % que los Borrados no evitan sin Penetración = el 52,5 % de los ataques hace daño (con Penetración 2, el 60 %) */
  penTope:5,          /* Penetración con la que un enemigo evita «evita5»; con más, ya no evita nada (ver BORRADOS) */
  penHeroe:.18,       /* cada punto de Penetración de un enemigo (el Heraldo) quita esta parte de la Esquiva del héroe: con 5 le queda una décima; con 6, nada */
  /* ESQUIVA: la otra estadística propia del héroe. Probabilidad de librarse de cada impacto de un Borrado. De momento sale de su Defensa
     ((7 - Defensa) / 6: Morwen, bruja de armadura ligera, 17 %); más adelante dependerá de la clase, el nivel y el equipo.
     Lo que evitan los Borrados va en cada tipo (BORRADOS.x.evita). */
  punteria:2,     /* SIN USO mientras aciertoHeroe tenga valor: mejora de la Calidad del héroe al impactar: con 2, un 6+ pega como un 4+ (50 %). 0 = la tabla tal cual */
  danoEnemigo:5,  /* daño por herida de un Borrado que no tenga «dano» propio (BORRADOS.x.dano); también lo usan Enfermo y Peligroso */
  heridasEnemigo:99, /* como mucho, cuántas heridas le entran al héroe de un solo ataque de un Borrado. 99 = sin tope (Nacho, 2026-12-05: se quita el tope de 1; con un golpe por ataque solo frenaba las cargas) */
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
  cadEnemigo:1.5, /* segundos entre ataques de cada Borrado, de media: cada espera se elige al azar entre el 85 % y el 115 % (1,28 a 1,73 s). Nacho, 2026-12-05: de 1,8 a 1,5 */
  toque:8,        /* a esta distancia del héroe un Borrado ya puede pegarle */
  embDura:.2      /* segundos que dura la embestida de un Borrado al pegar */
 },
 /* FASE 6a (2026-12-03). Todo DE LA CASA y PROVISIONAL. */
 /* NIVEL (decisión de Nacho): con cada nivel sube el Acierto y, un poco, la velocidad de ataque. La Esquiva solo sube con el equipo. Nivel máximo: 30. */
 NIVEL:{
  vida:.02,   /* 2026-12-08 (Nacho): cada nivel que se sube da un 2 % más de la Vida base, sin elegir nada (h.nvA = niveles subidos así) */
  max:50,   /* subido de 30 a 50 el 2026-12-07 (Nacho) */
  acierto:.005,   /* Acierto que gana por nivel por encima del 1 (medio punto: 75 % en el nivel 1, 89,5 % en el 30) */
  ataque:.01      /* velocidad de ataque que gana por nivel por encima del 1 (un 1 %: en el nivel 30 ataca un 29 % más deprisa) */
 },
 /* EQUIPO: armaduras, escudos y armas del héroe (lo que devuelve EQ.mods y las reglas de cada arma). */
 EQUIPO:{
  esquivaTope:.75,   /* la Esquiva que da la Defensa (base + armadura + escudo) nunca pasa de aquí */
  /* DEFENSA (2026-12-09, Nacho): cada héroe tiene una Defensa base según su clase (el paladín, la más alta: 10); la de la armadura y el escudo
     se suma (y va al doble que antes). Cada punto de Defensa total da «esquivaPunto» de Esquiva. Antes la Esquiva salía de la Defensa de la
     ficha del tablero (4+, 5+…) y cada punto de equipo valía un sexto (17 %). */
  esquivaPunto:.025,
  defensaBase:{"Paladín":10,"Guerrero":9,"Clérigo":8,"Bárbaro":7,"Monje":7,"Explorador":6,"Druida":6,"Pícaro":6,"Bardo":5,"Brujo":4,"Hechicero":4,"Mago":3},
  defensaOtra:5,     /* la de una clase que no esté en la lista */
  pesado:.1,         /* Pesado: se mueve un 10 % más despacio; Muy pesado, el doble */
  muyPesadoAtq:.1,
  matagrandes:1.25,  /* Antirregeneración (2026-12-09, Nacho): +25 % de daño contra el Capataz del Olvido y el Heraldo */   /* Muy pesado también ataca un 10 % más despacio (2026-12-09, Nacho: la placa más fuerte defiende mucho, pero frena) */
  pieVeloz:.1,       /* Pie veloz / Escurridizo: un 10 % más deprisa */
  dosManosCiclo:1.2, /* arma cuerpo a cuerpo a dos manos: tarda un 20 % más entre golpes… */
  dosManosAlc:1.3,   /* …pero llega un 30 % más lejos… */
  dosManosEmp:2,     /* …y empuja el doble */
  dobleCiclo:.85,    /* armas dobles («2x …»): un 15 % menos entre golpes */
  dobles:["Dagas gemelas"],   /* armas iniciales que cuentan como dobles sin llevar «2x» en el nombre (2026-12-09, Nacho: la rata pega más rápido) */
  amplificador:1.17, /* Amplificador de hechizos / Canal de poder: el Poder se recupera un sexto más deprisa (aquí los hechizos no se tiran) */
  /* tanda 6b: runas y accesorios */
  quieto:.5,         /* Runa del Pulso / Anillo del pulso firme: segundos parado para que el disparo gane un sexto de Acierto */
  francotirador:12,  /* Anillo del francotirador: a más de estas pulgadas, +un sexto de Acierto al disparar */
  pulgadaVel:.1,     /* cada +1″ de movimiento de un accesorio = un 10 % más de velocidad (igual que Pesado, al revés) */
  vampiro:2,         /* Runa del Vampiro: heridas que puede curar como mucho en cada «ronda» (8 s): 20 puntos. Nacho, 2026-12-03: bajado de 3 a 2; COMPROBAR jugando */
  bloqueoVida:.5     /* Bloqueo total (una vez por partida): salta solo, la primera vez que iban a herirle con esta parte de la vida o menos */
 },
 /* REGLAS de carga y de los Borrados. «Cargar» en tiempo real = el primer golpe tras un rato sin pegar (héroe) o sin tocar al héroe (Borrado). */
 REGLAS:{
  cargaHeroe:2,      /* segundos sin golpear cuerpo a cuerpo para que el siguiente golpe del héroe cuente como carga (Embestida, Estocada, Impacto, Perforar) */
  cargaEnemigo:1.5,  /* segundos sin tocar al héroe para que el siguiente ataque de un Borrado cuente como carga (Embestida, Impacto, Furioso) */
  contra:.6,         /* Contraataque: el Borrado que carga tarda esto de más en pegar; el héroe golpea primero */
  empireo:9,         /* Espíritu empíreo: a más de estas pulgadas, los disparos del héroe pierden un sexto de Acierto */
  etereoCada:[10,16],/* Etéreo: cada cuántos segundos (entre uno y otro) puede desvanecerse un Borrado y reaparecer más cerca */
  etereoSalto:6,     /* pulgadas que avanza de golpe */
  etereoMin:5,       /* solo lo hace si está entre estas pulgadas del héroe… */
  etereoMax:16,      /* …y estas */
  etereoLento:.5,    /* después se mueve a esta parte de su velocidad… */
  etereoDura:1.5     /* …durante estos segundos */
 },
 /* FASE 6c (2026-12-03): ESTADOS con duración y CONSUMIBLES. Todo DE LA CASA y PROVISIONAL. Afligido y Afectado no existen (Nacho). */
 ESTADOS:{
  aturdido:2,         /* segundos que dura cada estado si quien lo causa no dice otra cosa */
  debilitado:6,
  enfermo:9,
  acobardado:4,
  aturdidoVel:.35,    /* el héroe Aturdido no ataca ni usa habilidades y se mueve a esta parte de su velocidad (un Borrado Aturdido se queda quieto) */
  debilitadoVel:.5,   /* Debilitado: se mueve a la mitad */
  enfermoCada:3,      /* héroe Enfermo: pierde una herida de Borrado (COMBATE.danoEnemigo) cada estos segundos */
  veneno:60,          /* Borrado envenenado (Mecha de bilis): como mucho dura esto… */
  venenoCada:2,       /* …y cada estos segundos tira: 4+ = 1 herida; si no, se le pasa */
  zona:3,             /* radio, en pulgadas, de la explosión de la bomba y de su charco de brea */
  breaCada:2,         /* Mecha de brea: cada estos segundos, cada Borrado del charco tira un dado por herida que le quede (cada 1 es una herida) */
  vinoVel:1.5,        /* Vino del vencedor: al deshacer un Borrado, corre así de rápido… */
  vinoDura:2,         /* …durante estos segundos */
  consRec:1           /* segundos entre un consumible y el siguiente */
 },
 /* Los 18 consumibles del catálogo (las bombas se quitaron el 2026-12-10: ahora es la bomba de la expedición, RTR.BOMBA). k: lo que hace (lo interpreta rt-estados.js); «nada» = aquí no tiene efecto y NO se gasta.
    alc: alcance en pulgadas (va solo al Borrado más cercano); rondas: cuántas «rondas» de RTR.HABIL.ronda segundos dura (1 si no se dice). */
 CONSUMIBLES:{
  "Trago del campeón":{k:"mejora",ac:1,tono:"#a0782a",txt:"+17 % de Acierto durante 8 s."},
  "Elixir de la liebre":{k:"mejora",vel:1.2,tono:"#3f6b4a",txt:"Un 20 % más rápido durante 8 s."},
  "Savia de roca":{k:"mejora",esq:1,tono:"#6b4d30",txt:"+17 % de Esquiva durante 8 s."},
  "Elixir del halcón":{k:"mejora",masAlc:6,tono:"#a0782a",txt:"+6″ de alcance durante 8 s."},
  "Vino del vencedor":{k:"vino",tono:"#8a1c12",txt:"El próximo Borrado que deshagas en 8 s te da un acelerón de 2 s."},
  "Café de centinela":{k:"nada",txt:"Aquí no hay fatiga: no tiene efecto en la expedición."},
  "Elixir del temple":{k:"nada",txt:"Aquí no hay tiradas de atributo: no tiene efecto en la expedición."},
  "Elixir de granito":{k:"mejora",esq:2,tono:"#6b4d30",txt:"+33 % de Esquiva durante 8 s."},
  "Elixir del vendaval":{k:"mejora",vel:1.4,tono:"#3f6b4a",txt:"Un 40 % más rápido durante 8 s."},
  "Poción curativa":{k:"limpia",tono:"#3f6b4a",txt:"Pierdes todos tus estados."},
  "Poción del umbral":{k:"salto",salto:6,tono:"#4b3a6e",txt:"Apareces 6″ más allá, hacia donde miras."},
  "Miel de medianoche":{k:"poder",n:3,txt:"Recuperas 3 de Poder."},
  "Poción de maná":{k:"poder",n:2,txt:"Recuperas 2 de Poder (en el tablero, una ficha de hechizo)."},
  "Poción de salud":{k:"cura",n:3,txt:"Recuperas 3 heridas (30 puntos de vida)."},
  "Aliento de vuelta":{k:"nada",txt:"No hay compañeros que reanimar: no tiene efecto en la expedición."},
  "Gran poción de maná":{k:"poder",n:4,txt:"Recuperas 4 de Poder (en el tablero, dos fichas de hechizo)."},
  "Néctar del largo reposo":{k:"poder",n:6,txt:"Recuperas 6 de Poder."},
  "Gran poción de salud":{k:"cura",n:6,txt:"Recuperas 6 heridas (60 puntos de vida)."}
 },
 /* LA BOMBA Y SUS MECHAS (Nacho, 2026-12-10). Sustituye a las trece bombas de la Tienda: ya no se compran. Todo DE LA CASA y PROVISIONAL.
    Tecla G. Empiezas cada expedición con «inicio» cargas; como mucho «max». Un cofre (la primera vez que se abre) da +1; un Borrado que
    no es Errante, «elite» de probabilidad de soltar +1. Las cargas pasan de una zona a otra de la ruta y se pierden al terminar.
    Va sola al Borrado más cercano a «alc″» o menos; nunca falla. Estalla en RTR.ESTADOS.zona pulgadas: un impacto con Penetración «ap» a
    los «explosion» más cercanos al blanco. Las MECHAS son dones (RTR.DONES.L, con «mecha»): cada una añade su efecto a TODOS los de la
    explosión y se acumulan entre sí. Lógica: rt-estados.js (RTS.lanza). */
 BOMBA:{inicio:1,max:3,elite:.2,alc:9,ap:1,explosion:3,rec:1,tono:"#8a1c12",
  base:"Un impacto con Penetración 1 a los tres Borrados más cercanos al blanco (9″, explosión de 3″).",
  MECHAS:{
   brea:{n:"brea",tono:"#8a1c12",seg:12,txt:"deja un charco de fuego 12 s"},
   zumbido:{n:"zumbido",tono:"#a0782a",seg:2,txt:"Aturde 2 s"},
   bilis:{n:"bilis",tono:"#3f6b4a",txt:"deja Enfermos (veneno)"},
   trueno:{n:"trueno",tono:"#4b3a6e",empuja:6,txt:"empuja 6″"}}},
 /* HABILIDADES DE ENEMIGO ARCHIVADAS (encargo de Nacho, 2026-12-03): inventadas por Claude, causan estados al héroe y NO LAS TIENE NADIE.
    Para dársela a un Borrado: añadir hab:["nombre"] a su rg (arriba, en BORRADOS). al: "herir" (cuando le hace daño), "carga" (cuando le hace daño
    cargando) o "cerca" (cada «cada» segundos, si el héroe está a «alc» pulgadas). prob: probabilidad; seg: duración (si falta, la de ESTADOS). */
 /* REGLAS APARTADAS (Nacho, 2026-12-05): reglas que NO se usan en el juego de momento. Se guardan aquí por si se recuperan más adelante.
    Peligroso: la tenía solo el Fusil sobrecargado («30", A3, PA(1), Peligroso»); se le quitó. En el tablero: «si sacas algún 1 al impactar, sufres
    1 herida (máximo 1 por ataque)». En tiempo real se aplicaba en cada ráfaga (el 42 % de las de 3 balas) y quitaba unos 2,3 de vida por segundo
    disparando sin parar: un héroe de 90 moría solo en unos 40 s. El código sigue en rt-combate.js (peligro()), pero ningún arma la lleva.
    Si se recupera, la propuesta era: como mucho una herida cada ronda (8 s). */
 REGLAS_APARTADAS:{
  "Peligroso":{arma:"Fusil sobrecargado",txt:"Si sacas algún 1 al impactar, sufres 1 herida (máximo 1 por ataque).",motivo:"Hacía demasiado daño al propio héroe en tiempo real."}
 },
 ARCHIVO_ENEMIGOS:{
  "Toque del Olvido":{al:"herir",prob:1/3,estado:"debilitado",txt:"Al herir al héroe, una de cada tres veces lo deja Debilitado 6 s."},
  "Mazazo sordo":{al:"carga",prob:1,estado:"aturdido",seg:1.5,txt:"Si hiere al héroe cargando, lo deja Aturdido 1,5 s."},
  "Aliento de moho":{al:"herir",prob:1/3,estado:"enfermo",txt:"Al herir al héroe, una de cada tres veces lo deja Enfermo 9 s."},
  "Grito hueco":{al:"cerca",cada:12,alc:4,estado:"aturdido",seg:1,txt:"Cada 12 s, si el héroe está a 4″ o menos, lo deja Aturdido 1 s."},
  "Lodo de ceniza":{al:"cerca",cada:10,alc:3,estado:"debilitado",seg:4,txt:"Cada 10 s, si el héroe está a 3″ o menos, lo deja Debilitado 4 s."}
 },
 /* FASE 7 (2026-12-03): JEFES. Todo DE LA CASA y PROVISIONAL. Cómo se usa: rt-jefe.js.
    El Heraldo del Umbral con la ficha de EXPERTO (la de la misión 1; docs/ejercito-borrados-es.md, tabla 3). Las otras dificultades van en «dificultades»,
    para cuando el motor tenga selector de dificultad: hoy NO se usan. */
 JEFES:{
  heraldo:{nombre:"Heraldo del Umbral",asp:"jefe:heraldo",
   cal:3,def:3,       /* de la tabla: acierta 4 de cada 6 */
   /* ÁREAS DE SUS ATAQUES al doble (Nacho, 2026-12-05: «demasiado pequeñas»): hoz r 120 → 240, Borrado r 2,6″ → 5,2″, Olvido ancho 44 → 88,
      Silencio r 9″ → 18″. AL APARECER (Nacho, mismo día): los demás Borrados se deshacen y las oleadas del mapa se paran mientras pelea;
      solo llegan los que llama él. Cuando desaparece, vuelven las oleadas normales (rt-jefe.js y rt-ia.js). */
   evita:.4,evita5:.05, /* de la casa (Nacho, 2026-12-05): evita el 40 % de los aciertos del héroe; baja 7 puntos por punto de Penetración hasta el 5 % con 5, y 0 con 6 */
   vida:6,            /* de la tabla (Experto, un héroe) */
   vidaK:5,           /* de la casa: su vida se multiplica por esto para que el combate dure (6 x 10 x 5 = 300 puntos). 2026-12-09: antes 15 (900); un tercio, como las armas iniciales */
   dano:10,           /* puntos de vida que quita cada herida suya (los Borrados quitan 5) */
   vel:95,radio:30,esc:2,peso:60,
   nace:1.6,          /* segundos que tarda en formarse al llamarlo */
   aparece:330,       /* a qué distancia del héroe aparece */
   entre:1.5,         /* segundos entre un ataque y el siguiente */
   prisa3:.7,         /* en la fase 3, sus esperas y avisos se multiplican por esto */
   villano:12,        /* Miedo y Villano (Nacho): los Borrados a estas pulgadas de él… */
   miedo:.75,         /* …esperan esta parte entre ataques (pegan un tercio más deprisa) */
   hoz:{a:4,ap:2,r:240,arco:110,aviso:.8,pausa:.5},      /* Hoz del vacío: A4, Penetración 2. r y arco: el cono; aviso: segundos que tarda en llenarse */
   borrado:{imp:3,ap:1,alc:12,r:5.2,aviso:1.1,cada:6,pegado:.4},   /* 3 impactos con Penetración 1 en un círculo de 2,6″ bajo el héroe. pegado: con el héroe al lado, parte de las veces que lo lanza en vez de la hoz */
   olvido:{alc:12,ancho:88,aviso:.9,cada:9,bloqueo:5,debil:4},   /* raya de 12″: bloquea las habilidades 5 s y deja Debilitado 4 s */
   silencio:{r:18,aviso:1.6,cada:13,aturde:1},            /* círculo de 9″ a su alrededor: −D3 de Poder y Aturdido 1 s */
   llama:{n:6,cada:14,mezcla:{errante:6,acechador:3,capataz:1}},   /* fase 2: Borrados que acuden */
   salto:{cada:9,dist:7},                                 /* fase 3: reaparece a 7″ del héroe */
   dificultades:{principiante:{vida:4,hoz:{a:3,ap:1},hechizos:["olvido","borrado"]},intermedio:{vida:5,hoz:{a:4,ap:1}},experto:{vida:6,hoz:{a:4,ap:2}},
    legendario:{vida:7,hoz:{a:6,ap:2}},abisal:{vida:10,hoz:{a:8,ap:3}}}}
 },
 /* FASE 8 (2026-12-04) · COFRES Y RECOMPENSAS. Todo DE LA CASA y PROVISIONAL: se ajusta jugando (fase 10 del plan). */
 COFRES:{
  radio:46,   /* a esta distancia del cofre (más el radio del héroe) se va abriendo */
  seg:2,      /* segundos seguidos al lado para abrirlo; sin tirada de Voluntad */
  /* COFRES QUE VUELVEN (DE LA CASA y PROVISIONAL, Nacho, 2026-12-07): un cofre abierto se cierra a los «vuelve» s, con probabilidad «mueve» en otro sitio
     (fuera de pantalla, sin muro y a más de «separa» de los demás cofres; si no hay sitio, en el mismo) */
  vuelve:60, mueve:.5, separa:900,
  /* 1d6 + los bonos de cofre del equipo (runas del Saqueador y del Tesoro, anillos). Vale la fila más alta que se alcance. */
  /* 2026-12-09 (Nacho, menos materiales): antes daban material con 3 o más (2 de cada 3 cofres). Ahora con 4 un lingote, con 6 una ascua y con 7 (solo con bonos) una esquirla */
  tabla:[{min:1,oro:10},{min:3,oro:15},{min:4,oro:10,m:{ling:1}},{min:5,oro:20},{min:6,oro:15,m:{ascua:1}},{min:7,oro:25,m:{esq:1}}]
 },
 /* Mismas fórmulas que el tablero (missionRewards): D = dificultad 1-5. Los materiales los da HERR.botin(h,D,jefe). */
/* FASE 4 (2026-12-08) · EXPEDICIÓN POR ZONAS Y MAPA DE RUTA. Todo DE LA CASA y PROVISIONAL. Decisiones de Nacho (5 y 8-12-2026):
    entrada + «pasos» columnas + final (tres finales); por cualquier camino, 3 o 4 zonas que se juegan (contando la entrada) y el resto paradas.
    Todo el mapa a la vista. AMENAZA: cada zona jugada (nueva o repetida) sube un grado; cada grado da «vida» más de Vida a los Borrados y «oleada»
    más de Borrados por oleada. PENDIENTE (Nacho): cuando haya Borrados nuevos, la amenaza los irá metiendo en vez de solo subir cifras.
    REPETIR: solo zonas jugadas del propio camino; dan experiencia y nada más (ni oro, ni materiales, ni cofres, ni dones).
    COBRO: volver o terminar = 1; caer con la principal de la zona cumplida, o en una repetición = «caePrincipal»; caer sin cumplirla = 0. */
 RUTA:{
  pasos:4, zona:{cols:18,filas:10}, bajas:80,
  amenaza:{vida:.15,oleada:.12},
  difCada:2,       /* la D de las recompensas (1-5) sube uno cada «difCada» grados de amenaza */
  cobro:{vuelve:1,caePrincipal:.5,cae:0},
  elite:{n:2,vida:2.5,oro:15,dones:1}, mayor:{n:3,vida:3},
  cofre:{seg:25,oro:40,m:{ling:1,ascua:1}},   /* 2026-12-09: un lingote menos (antes 2) */
  oleada:{seg:45,n:9,cada:7},
  refugio:{cura:.4,escudo:.25},
  buhonero:{cura:[30,.3],don:80,poder:20}
 },
 RECOMPENSA:{
  dif:3,           /* Experto, la ficha del Heraldo: todavía no hay selector de dificultad */
  xpPrincipal:2,   /* × D por la misión principal */
  xpSecundaria:1,  /* × D por la secundaria completa; a medias, la parte proporcional */
  xpJefe:2,        /* × D + 1 si el Heraldo desaparece */
  xpTope:5,        /* × D como máximo */
  oro:5,           /* × D por volver con la principal cumplida */
  oroJefe:5        /* fijo, si el Heraldo desaparece */
 },
 /* DONES DE PRUEBA (Nacho, 2026-12-05). PROVISIONALES: inventados para probar la idea; los definitivos se diseñan en la fase 3 de la hoja de ruta.
    Regla de Nacho: al cumplir un objetivo y al abrir un cofre se ofrecen «n» dones al azar (3, desde el 2026-12-10; sin repetir los que ya tienes) y se elige 1.
    Cada uno suma «pct» de la estadística BASE del héroe (la que tenía al empezar la expedición), nunca de lo ya sumado. Se pierden al terminar.
    «oleadas» (Nacho, 2026-12-05): cada don elegido hace que las oleadas traigan esa parte más de Borrados (0,15 = un 15 % más por don).
    Se puede no coger ninguno (botón «No coger ninguno»); entonces no crecen. Esto NO se le dice al jugador.
    Decidido por Nacho (2026-12-05): los dones normales suman «pct» (10 %) y los RAROS «pctRaro» (15 %). Un don es raro si lleva raro:1;
    los cinco de prueba son normales: los raros llegan con la lista definitiva (fase 3).
    2026-12-07 (Nacho): los dones se REPITEN hasta «maxVeces» y suman cada vez. Ocho nuevos: dan (+10 % daño), piel (−10 % daño recibido, tope 50 %),
    regen (10 % de la vida base por minuto), rec (−10 % recarga, tope 50 %), pozo (+10 % Poder base), saqueo (+10 % de velocidad al abrir cofres),
    hambre (2 de vida por baja, 20 por ronda y por vez; raro) y eco (15 % de repetir el ataque, tope 60 %; raro). «sirve»: poder / habil = solo se ofrece
    a quien tiene Poder / habilidades. Cifras DE LA CASA y PROVISIONALES (Nacho, 2026-12-07).
    Lógica: rt-objetivos.js (RTO.elige); hoja: rt-ui.js (RTU.dones). Simulados al 10 y al 15 %: docs/informe-pruebas-y-simulacion.md. */
 /* cómo se escribe un número que ve el jugador: un decimal como mucho y con coma (4,5; 5) */
 fmt:n=>String(Math.round(n*10)/10).replace(".",","),
 /* 2026-12-10 (Nacho): siempre se ofrecen «n» dones (antes, entre 2 y 5 al azar) */
 DONES:{prueba:1,pct:.10,pctRaro:.15,n:3,oleadas:.15,maxVeces:5,L:[
  {id:"vida",n:"Piel de ceniza",desc:"La ceniza del Olvido se te pega y se endurece.",txt:"+10 % de tu vida máxima base, y te cura esa cantidad."},
  {id:"esq",n:"Velo del Olvido",desc:"Por un instante, el mundo duda de dónde estás.",txt:"+10 % de tu Esquiva base."},
  {id:"atq",n:"Mano presta",desc:"Recuerdas cómo se movía tu mano antes del miedo.",txt:"+10 % de tu velocidad de ataque base."},
  {id:"ac",n:"Pulso firme",desc:"Un recuerdo claro que te quita el temblor.",txt:"+10 % de tu Acierto base."},
  {id:"vel",n:"Paso ligero",desc:"El suelo pesa menos cuando no miras atrás.",txt:"+10 % de tu velocidad de movimiento base."},
  {id:"dan",n:"Filo del recuerdo",desc:"Cada golpe trae algo de lo que fuiste.",txt:"+10 % de daño en cada golpe."},
  {id:"piel",n:"Piel de corteza",desc:"El Olvido te roza y no encuentra por dónde entrar.",txt:"−10 % del daño que te hacen los Borrados y el Heraldo (hasta −50 %)."},
  {id:"regen",n:"Sangre lenta",desc:"Tu cuerpo recuerda cómo cerrarse.",txt:"Recuperas cada minuto un 10 % de tu vida base."},
  {id:"rec",n:"Memoria viva",desc:"Lo aprendido vuelve antes a la mano.",txt:"−10 % de recarga en tus habilidades y hechizos (hasta −50 %).",sirve:"habil"},
  {id:"pozo",n:"Pozo hondo",desc:"Bajo el miedo, un pozo que no sabías que tenías.",txt:"+10 % de tu Poder máximo base.",sirve:"poder"},
  {id:"saqueo",n:"Manos de saqueador",desc:"Tus dedos ya saben dónde está el cierre.",txt:"Abres los cofres un 10 % más deprisa."},
  {id:"hambre",n:"Hambre de ceniza",desc:"Lo que deshaces te devuelve un poco de ti.",txt:"Cada Borrado que deshaces te cura 2 de vida (hasta 20 cada 8 s).",raro:1},
  {id:"eco",n:"Eco del golpe",desc:"A veces el mundo repite tu golpe por si no lo vio.",txt:"15 % de probabilidad de que tu ataque se repita al instante (hasta 60 %).",raro:1},
  /* MECHAS (2026-12-10): cambian la bomba (tecla G, RTR.BOMBA). Una vez cada una (max:1); se acumulan entre sí */
  {id:"mBrea",n:"Mecha de brea",desc:"Resina del Muro que sigue ardiendo cuando ya no queda nada.",txt:"Tu bomba deja un charco de fuego (3″) durante 12 s: cada 2 s hiere a los que estén dentro.",mecha:"brea",max:1},
  {id:"mZumbido",n:"Mecha de zumbido",desc:"Zumba en los oídos mucho después de estallar.",txt:"Tu bomba deja Aturdidos 2 s a todos los que alcanza.",mecha:"zumbido",max:1},
  {id:"mBilis",n:"Mecha de bilis",desc:"Cera verde que no conviene oler.",txt:"Tu bomba deja Enfermos a todos los que alcanza: cada 2 s, 4+ es una herida; si no, se les pasa.",mecha:"bilis",max:1},
  {id:"mTrueno",n:"Mecha de trueno",desc:"Un estampido que empuja como una mano abierta.",txt:"Tu bomba empuja 6″ a todos los que alcanza.",mecha:"trueno",max:1}]},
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
  unidad:3         /* pulgadas alrededor del blanco que cuentan como «su unidad» */
 },
 /* PODER: lo gastan los hechizos. Tope = base + Poder de la ficha; se recupera 1 punto cada «cada» segundos por nivel de Lanzador. */
 PODER:{base:5,cada:8,inicio:1 /* parte del tope con la que se empieza (1 = lleno) */},
 /* 2026-12-09 (Nacho, limpieza): fuera HABILIDADES (una por clase) y HECHIZOS (los de Morwen). Todo héroe usa ya su árbol (rt-arbol.js).
    Lo anterior está en la rama motor-tablero-por-turnos. */
 /* Si la compañía está vacía, se juega con este (misma forma que un héroe de la Taberna). */
 HEROE_PRUEBA:{name:"Héroe de prueba",prof:"Guerrero",raza:"",nivel:1,cal:4,def:4,hp:9,hpMax:9,sk:[{g:"equipo",n:"Espada de prueba",k:"A3"}]},
 APARICION:{
  tope:150,       /* nunca hay más Borrados vivos que estos. DE LA CASA y PROVISIONAL (Nacho, 2026-12-07: 400; 2026-12-09: 150, con menos daño, menos Borrados) */
  dura:.9,        /* segundos que tarda en formarse la mancha antes de moverse */
  margen:60,      /* las oleadas «alrededor» salen a media diagonal de pantalla + este margen del héroe (fuera de la vista). DE LA CASA y PROVISIONAL (Nacho, 2026-12-07) */
  pantallas:2,    /* …y hasta esa distancia más una pantalla (media diagonal) más: el anillo llega a 2 pantallas. DE LA CASA y PROVISIONAL (Nacho, 2026-12-07) */
  figura:120,     /* holgura alrededor de la vista: a menos de esto del borde un Borrado o un cofre ya asoma. DE LA CASA y PROVISIONAL (Nacho, 2026-12-07) */
  retira:{        /* REZAGADOS: se retiran y sale otro del mismo tipo en el anillo. DE LA CASA y PROVISIONAL (Nacho, 2026-12-07) */
   quieto:8,      /* segundos fuera de pantalla sin avanzar… */
   avance:60,     /* …se cuenta como avanzar si se aleja al menos esto (unidades) del punto de referencia */
   pantallas:3,   /* a más de estas pantallas (media diagonal) del héroe se retira sin esperar */
   cada:1         /* se comprueba una vez cada tantos segundos */
  },
  guardias:{      /* GUARDIAS dormidos desde el principio: solo persiguen si ven al héroe (IA.vista, sin muros) o les golpean. DE LA CASA y PROVISIONAL (Nacho, 2026-12-07) */
   quietos:4,     /* grupos quietos por zona: estandarte, templo y dos centros de barrio */
   patrullas:3,   /* grupos que van y vienen entre 2-3 centros de barrio por los caminos */
   n:[3,5],       /* Borrados por grupo, entre estos dos */
   velPatrulla:.5 /* la patrulla anda a esta parte de su velocidad */
  }
 },
 IA:{
  cadaRuta:6,     /* cada cuántos pasos se recalcula el mapa de rutas (6 pasos = 5 veces por segundo) */
  alcance:75,     /* hasta cuántas casillas de camino (de 40) desde el héroe llega el mapa de rutas: 3000 unidades. Más lejos van derechos (2026-12-06) */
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
 },
 /* LA BRECHA (2026-12-11): oleadas sin fin al pie del Muro. Todo DE LA CASA y PROVISIONAL. Diseño: docs/superpowers/specs/2026-12-11-la-brecha-design.md.
    Cómo se usa: rt-brecha.js. Decisiones de Nacho: 20 Borrados en la I y +12 % por oleada; vida +15 % y daño +8 % por oleada hasta la X y, desde ahí,
    × 1,15 y × 1,08 por oleada (simulado para que el héroe medio, nivel 25-30, dure unos 35 minutos); 70 % por la muralla; furia del 15 %. */
 BRECHA:{
  n0:20, crece:.12,           /* Borrados de la oleada I y cuánto crece cada oleada (recto) */
  vida:.15, dano:.08,         /* por oleada, hasta la oleada «lx» */
  lx:10, vidaK:1.15, danoK:1.08,   /* desde «lx», cada oleada multiplica la vida y el daño de la anterior */
  entra:[18,.5],              /* una oleada tarda 18 + 0,5 × N segundos en entrar */
  grupo:3,                    /* cada tantos Borrados se elige otra entrada */
  muralla:.7,                 /* parte que entra por las brechas de la muralla (a partes iguales entre las abiertas) */
  lados:[.35,.35,.3],         /* del resto: callejón del oeste, callejón del este y portón del sur */
  acechador:[2,.04,.3],       /* [oleada desde la que se cuenta, parte por oleada, tope]: Acechadores desde la III, 4 % más por oleada, hasta el 30 % */
  capataz:[4,.02,.12],        /* Capataces desde la V, 2 % más por oleada, hasta el 12 % */
  retraso:45,                 /* segundos desde el último que entró: si aún quedan, entra la siguiente y sube la furia */
  furia:.15,                  /* cada grado de furia hace correr esto más (se multiplica) a todos, hasta que el patio se limpie */
  respiro:[4,6,12],           /* segundos: antes de la I, tras una oleada, tras una mayor o tras el Heraldo */
  mayor:{cada:5,n:1.5,elites:2,elitesCada:10,vida:2.5},   /* oleada mayor: la mitad más y dos Capataces mayores (uno más por cada diez oleadas) con la vida × 2,5 */
  heraldo:{cada:10,vida:.5},  /* el Heraldo cada diez oleadas; cada vez que vuelve, esta parte más de vida */
  boquete:10,                 /* oleada en la que cae el tramo central de la muralla */
  hambre:20,                  /* «Hambre de ceniza» solo se ofrece desde esta oleada */
  sinDon:["saqueo"],          /* dones que aquí no se ofrecen nunca (no hay cofres que abrir deprisa) */
  suministro:{cada:[3,5],oro:20,lejos:600},   /* un cofre cada 3 a 5 oleadas limpias, a más de «lejos» del héroe: una carga de bomba (si cabe) y oro */
  hoguera:{r:150,cura:.08},   /* en el respiro, junto a la hoguera: hasta esta parte de la vida máxima */
  mancha:{r0:150,crece:26,tope:30},   /* solo se ve: radio de la tierra de la Ruptura ante cada brecha, por oleada, hasta la «tope» */
  premio:{oro:5,oroMayor:15,xpCada:2,cae:.5}   /* por oleada limpia; más por una mayor; 1 de experiencia cada dos limpias; caer o abandonar = la mitad */
 }
};
