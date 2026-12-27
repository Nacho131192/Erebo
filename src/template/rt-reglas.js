/* MOTOR EN TIEMPO REAL · REGLAS Y CIFRAS (fases 1-4, 2026-12-03). Encargo: docs/motor-tiempo-real.md, apartado 4.
   TODAS las constantes del motor van aquí: es lo único que se toca para equilibrar. Todo es DE LA CASA y PROVISIONAL hasta probarlo jugando.
   Unidades: distancias en unidades de mundo (la pantalla enseña 720 de alto), tiempos en segundos.
   Más adelante: traducción de estadísticas, armas, runas y estados (fases 3 y 6). */
const RTR={
 /* EL HÉROE (2026-12-11, Nacho): siete atributos, los mismos que los enemigos. Vida (la de su ficha × 10) y Defensa (la de su clase, EQUIPO.defensaBase)
    salen del héroe; los otros cinco valen lo mismo para los doce al empezar y los cambian el nivel, el equipo, el árbol y los dones. */
 HEROE:{
  ataque:10,      /* daño de cada golpe antes de la Defensa del enemigo */
  velAtq:1.4,     /* golpes por segundo cuerpo a cuerpo */
  velAtqDist:1.1, /* disparos por segundo */
  vel:276,        /* unidades por segundo andando. 2026-12-11 (Nacho): un 20 % más (antes 230) */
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
 /* BORRADOS (rehechos el 2026-12-11, Nacho). Los mismos siete atributos que el héroe y ninguno más:
      vida · ataque · defensa · velAtq (golpes por segundo) · cuerpo (alcance cuerpo a cuerpo) · dist (alcance a distancia; 0 = no dispara) · vel (movimiento).
    GOLPES PARA CAER con el arma inicial (Ataque 10), igual cuerpo a cuerpo que a distancia (decisión de Nacho):
      Acechador 1 (recibe 10 de 8) · Errante 2 (recibe 9,1 de 15) · Capataz 5 (recibe 7,9 de 38). Mejores armas, niveles y dones los bajan;
      la amenaza de la ruta y las oleadas de la Brecha (est.kVida) los suben.
    ATAQUE: como ahora pegan siempre, es la media de lo que hacían antes (acierto × daño): Errante 0,4 × 5 = 2, Acechador 0,4 × 3 ≈ 1, Capataz 0,45 × 15 ≈ 6.
    rg, lo único que queda de sus reglas: carga (cargando, su golpe hace × eso: el Acechador × 5, por su Embestida e Impacto(3) de antes; el Capataz
      × 1,25, por Furioso) y etereo (solo el Acechador: se desvanece y reaparece más cerca, rt-ia.js). Fuera Guardia (paraba golpes) y Espíritu
      empíreo (hacía fallar de lejos). radio, esc, peso y asp: de la casa, como siempre. PROVISIONAL hasta jugarlo. */
 BORRADOS:{
  errante:  {nombre:"Borrado Errante",        id:"B05",vida:15,ataque:2,defensa:3,velAtq:.67,cuerpo:8,dist:0,vel:120,radio:15,esc:1,  peso:1, asp:"borrado:prueba",rg:{}},
  /* 2026-12-12 (Nacho, docs/propuesta-equilibrio-equipo.md): fórmula con 20. El Acechador cargando hace × 3 (antes × 5: hacía tanto daño como un Capataz).
     El Capataz es «el acorazado»: Defensa 12 y vida 30 (antes 8 y 38), para que la Penetración sirva contra él. Siguen siendo 1, 2 y 5 golpes
     del arma inicial: Acechador recibe 10 de 8 · Errante 8,7 de 15 · Capataz 6,25 de 30. */
  acechador:{nombre:"Acechador de la Ruptura",id:"B11",vida:8, ataque:1,defensa:0,velAtq:.67,cuerpo:8,dist:0,vel:185,radio:10,esc:.66,peso:.5,asp:"borrado:menor",rg:{carga:3,etereo:1}},
  capataz:  {nombre:"Capataz del Olvido",     id:"B03",vida:30,ataque:6,defensa:12,velAtq:.67,cuerpo:8,dist:0,vel:74, radio:26,esc:1.7,peso:4, asp:"borrado:mayor",rg:{carga:1.25}},
  /* LA CAMPAÑA · misión 2 (2026-12-12, diseño §8.4; rt-portador.js): el cultista con el corazón. Vida y media de Capataz, la Defensa del Capataz,
     NO ataca, el 60 % de la velocidad del héroe (276) */
  /* LOS ENEMIGOS DEL BOSQUE (misión 2; Nacho, 2026-12-12: los que pedía la misión de mesa). PROPUESTA de Claude hasta jugarlos.
     cartógrafo: un Errante con otra cara; al deshacerse, «mapa.prob» de soltar un mapa que vale «mapa.oro» (al botín, como un cofre).
     (el animal deformado se QUITÓ el 2026-12-12: Nacho, «es más complicado sacar una lámina buena, mejor la quitamos»; la jauría de rt-ia.js queda sin usar.) bestia de raíz: lenta y muy dura; su golpe
     enraíza al héroe «rg.enraiza» segundos (velocidad × RTR.PORTADOR.raices.k) */
  cartografo:{nombre:"Cartógrafo borrado",    id:"B21",vida:15,ataque:2,defensa:3,velAtq:.67,cuerpo:8,dist:0,vel:120,radio:15,esc:1,  peso:1, asp:"borrado:prueba",rg:{},mapa:{oro:3,prob:.35}},
  "bestia-raiz":{nombre:"Bestia de raíz",     id:"B23",vida:45,ataque:5,defensa:10,velAtq:.5,cuerpo:10,dist:0,vel:60,radio:24,esc:1.4,peso:5,asp:"borrado:mayor",rg:{enraiza:1}},
  /* combate asistido (rt-nuevo.js): un Errante que guarda la distancia y dispara. Con el combate clásico no aparece */
  tirador:  {nombre:"Tirador borrado",        id:"B24",vida:14,ataque:2,defensa:0,velAtq:.4,cuerpo:8,dist:0,vel:140,radio:14,esc:1,  peso:1, asp:"borrado:prueba",rg:{}},
  /* LOS TRES QUE OBLIGAN A PENSAR (2026-12-26, rt-especiales.js; solo con el combate asistido). Lamento: no ataca, protege. Jinete: carga en línea recta.
     Espectro: va bajo tierra (vel no se usa en la superficie: no anda) */
  lamento:  {nombre:"Lamento de Varek",       id:"B15",vida:20,ataque:0,defensa:0,velAtq:.3,cuerpo:8,dist:0,vel:125,radio:14,esc:1.15,peso:1.4,asp:"borrado:prueba",rg:{}},
  jinete:   {nombre:"Jinete del Vacío",       id:"B12",vida:44,ataque:6,defensa:8,velAtq:.3,cuerpo:8,dist:0,vel:128,radio:24,esc:1.55,peso:7, asp:"borrado:mayor",rg:{}},
  espectro: {nombre:"Espectro del Pozo",      id:"B13",vida:18,ataque:4,defensa:0,velAtq:.4,cuerpo:8,dist:0,vel:60, radio:18,esc:1.2, peso:9, asp:"borrado:prueba",rg:{}},
  /* MISIÓN 3 · CENIZA MANSA (2026-12-26, rt-aldea.js; docs/mision-3.md). El tótem es un blanco que ni se mueve ni pega. Acólito: dos golpes seguidos.
     Oficiante: no ataca, borra vecinos */
  totem:    {nombre:"Tótem del Culto",        id:"CU0",vida:150,ataque:0,defensa:5,velAtq:.1,cuerpo:0,dist:0,vel:0,  radio:30,esc:1,  peso:1e6,asp:"borrado:mayor",rg:{}},
  acolito:  {nombre:"Acólito del Umbral",     id:"CU2",vida:18, ataque:2,defensa:3,velAtq:.5,cuerpo:8,dist:0,vel:150,radio:15,esc:1.02,peso:1.2,asp:"borrado:prueba",rg:{}},
  costurera:{nombre:"Costurera del Umbral",   id:"CU4",vida:16, ataque:2,defensa:0,velAtq:.4,cuerpo:8,dist:0,vel:138,radio:14,esc:1.02,peso:1,asp:"borrado:prueba",rg:{}},
  oficiante:{nombre:"Oficiante del Umbral",   id:"CU3",vida:30, ataque:0,defensa:3,velAtq:.1,cuerpo:0,dist:0,vel:112,radio:16,esc:1.12,peso:2,asp:"borrado:prueba",rg:{}},
  portador: {nombre:"Portador del corazón",   id:"CU1",vida:45,ataque:0,defensa:12,velAtq:.67,cuerpo:8,dist:0,vel:166,radio:16,esc:1.05,peso:3,asp:"borrado:prueba",rg:{}}
 },
 /* el portador del corazón (misión 2): escolta al salir · Errantes que llama al perder un tercio y dos tercios · raíces: cada cuántos segundos, cuánto
    enraízan, a qué distancia y cuánto frenan (velocidad × k) · coger: a qué distancia se coge el corazón del suelo */
 PORTADOR:{escolta:4,llama:3,raices:{cada:8,frena:1.5,r:220,k:.3},coger:40},
 COMBATE:{
  /* LA FÓRMULA (Nacho, 2026-12-11). Todo golpe impacta siempre, de héroe o de enemigo, cuerpo a cuerpo o a distancia: no hay Acierto ni Esquiva.
     Daño = Ataque × defK / (defK + Defensa del que lo recibe). Con Defensa 0 entra entero; con Defensa 3, un 9 % menos; con 10, un 25 %; con 30, la mitad.
     La Defensa nunca anula un golpe. Cada punto de Penetración ignora «penDef» de Defensa. */
  defK:20,        /* 2026-12-12 (Nacho): de 30 a 20, para que la Defensa pese más. Con Defensa 3, un 13 % menos; con 10, un 33 %; con 20, la mitad */
  penDef:2,       /* 2026-12-12: de 1,5 a 2. Penetración 3 ignora la mitad de la Defensa de un Capataz (12) */
  /* BARRIDO (2026-12-12): cada golpe CUERPO A CUERPO alcanza a todos los enemigos del arco, hasta estos (arma a una mano / a dos manos), con el
     Ataque entero a cada uno. A distancia, un proyectil a un blanco. Sustituye a los A(n) golpes repartidos. */
  barrido:[3,5],
  tambaleo:.3,    /* un Borrado golpeado cuerpo a cuerpo retrasa esto su siguiente golpe (no el Capataz ni el Heraldo) */
  herida:10,      /* «un golpe base»: el Ataque de un héroe de nivel 1. Las habilidades del árbol, la bomba y las curas se miden en golpes de estos (10 puntos) */
  ataqueEnemigo:2,/* Ataque de un enemigo que no diga el suyo */
  velAtqEnemigo:.67, /* golpes por segundo de un enemigo que no diga los suyos (uno cada 1,5 s); cada espera se elige al azar entre el 85 % y el 115 % */
  arco:120,       /* grados del arco en el que pega el héroe CUERPO A CUERPO, centrado hacia donde mira. A distancia no hay arco */
  cuerpo:44,      /* atributo «Cuerpo a cuerpo» del héroe: su alcance, desde él hasta el borde del enemigo (las armas a dos manos lo alargan) */
  pulgada:16,     /* unidades de mundo por pulgada de alcance (atributo «A distancia»: las pulgadas del arma) */
  gesto:.28,      /* segundos que dura el gesto de golpear */
  proyVel:640,    /* velocidad de los proyectiles */
  dispersion:.09, /* cuánto se abren los proyectiles de una ráfaga (radianes) */
  empujon:9,      /* retroceso de un Borrado al recibir daño (dividido por su peso) */
  respiro:.3,     /* segundos sin poder ser herido después de recibir daño. 2026-12-11: de 0,5 a 0,2; 2026-12-12: 0,3 (un corro grande pega como
                     mucho 3,3 veces por segundo) */
  toque:8,        /* atributo «Cuerpo a cuerpo» de un enemigo que no diga el suyo: a esta distancia del héroe ya puede pegarle */
  embDura:.2      /* segundos que dura la embestida de un Borrado al pegar */
 },
 /* FASE 6a (2026-12-03). Todo DE LA CASA y PROVISIONAL. */
 /* NIVEL (2026-12-11, Nacho): con cada nivel sube el Ataque (antes, el Acierto) y, un poco, la velocidad de ataque. La Defensa solo sube con el equipo y el árbol. */
 NIVEL:{
  vida:.02,   /* 2026-12-08 (Nacho): cada nivel que se sube da un 2 % más de la Vida base, sin elegir nada (h.nvA = niveles subidos así) */
  max:50,   /* subido de 30 a 50 el 2026-12-07 (Nacho) */
  golpe:.01,      /* Ataque que gana por nivel por encima del 1 (un 1 %: Ataque 10 en el nivel 1, 12,9 en el 30) */
  ataque:.01      /* velocidad de ataque que gana por nivel por encima del 1 (un 1 %: en el nivel 30 ataca un 29 % más deprisa) */
 },
 /* EQUIPO: armaduras, escudos y armas del héroe (lo que devuelve EQ.mods y las reglas de cada arma). */
 EQUIPO:{
  /* DEFENSA (2026-12-09, Nacho): cada héroe tiene una Defensa base según su clase (el paladín, la más alta: 10); la de la armadura y el escudo
     se suma. Desde el 2026-12-11 NO da Esquiva (ya no existe): entra en la fórmula del daño (RTR.COMBATE.defK). */
  defensaBase:{"Paladín":10,"Guerrero":9,"Clérigo":8,"Bárbaro":7,"Monje":7,"Explorador":6,"Druida":6,"Pícaro":6,"Bardo":5,"Brujo":4,"Hechicero":4,"Mago":3},
  defensaOtra:5,     /* la de una clase que no esté en la lista */
  /* REGLAS QUE ERAN DADOS (2026-12-11, Nacho: «modifícalas a tu criterio»). Todo golpe impacta: lo que antes subía el Acierto ahora sube el daño,
     y lo que antes hacía fallar al enemigo ahora le quita daño. Lista completa en la cabecera de rt-combate.js. */
  preciso:.1,        /* Preciso, Certero, Pacto, pulso firme, francotirador: +10 % de daño (Impreciso: −10 %) */
  cargaDano:.2,      /* Estocada y Embestida: al cargar, +20 % de daño (y Penetración +1) */
  /* ATAQUE DEL ARMA (2026-12-12, Nacho): «A16» en la ficha de un arma es su Ataque (16), no un número de golpes. Un arma guardada con la forma
     antigua (A1 a A9) se lee por esta escalera: A1 = 10, A2 = 13… */
  ataqueLegado:[10,13,16,20,25,30,30,30,30],
  lacerar:.15,       /* Lacerar: +15 % de daño (2026-12-12; antes, medio golpe más) */
  letal:.1,          /* Letal(X): +10 % de daño por punto contra Capataces, élites y el Heraldo (antes × X) */
  azote:.25,         /* Azote: +25 % de daño si hay 3 o más enemigos juntos (antes, un golpe más) */
  rabia:.25,         /* Anillos de la rabia y de la última sangre: +25 % de daño con poca vida (antes, un golpe más) */
  hambriento:.2,     /* Colgante hambriento: +20 % de daño cuerpo a cuerpo por punto (antes, un golpe más) */
  seises:[0,1/6,1/4],/* Anillo del colmillo / del depredador: parte de los golpes que dan un golpe más */
  desviar:2,         /* Desviar(X) y Fortificado: Defensa +2 por punto contra Capataces, élites y el Heraldo */
  regen:.5,          /* Regeneración (armadura): vida que recupera por segundo (1 cada 2 s). Ya no rebaja el daño */
  parpadeo:.15,      /* Colgante del parpadeo: segundos de más de respiro tras recibir daño */
  niebla:.15,        /* Colgante de la niebla: −15 % del daño de los golpes cargados */
  ausencia:[4,3],    /* Colgante de la ausencia: Defensa de más (+4, sobre su +2) durante estos segundos tras deshacer a un Borrado */
  segar:.25,         /* Segar: +25 % de daño contra Aturdidos */
  atrincherado:4,    /* Atrincherado: quieto 1 s, Defensa +4 */
  esquivaRegla:.1,   /* «Esquiva» (escudo): −10 % del daño que recibe */
  velo:.05,          /* Velo: −5 % por pieza */
  espanto:.1,        /* mirada (el primer golpe de cada ronda) y espanto (todos): −10 % */
  parada:.04,        /* Parada(X) y Guardia(X) del héroe: −4 % por punto… */
  paradaTope:.2,     /* …hasta −20 % */
  guardian:.25,      /* Colgante del guardián: el primer golpe de cada ronda, −25 % */
  bastion:.08,       /* Colgante del bastión: todos los golpes, −8 % */
  menosTope:.75,     /* todo eso junto (con Resguardo, Regeneración y el árbol) nunca quita más del 75 % */
  afianzado:.2,      /* Afianzado(X): cada punto quita un 20 % del daño de más de un Borrado que carga */
  represalia:.15,    /* Represalia y Reflejar: al recibir un golpe, 15 % de devolver uno */
  destino:.25,       /* Destino Roto / dado torcido: el golpe que le dejaría por debajo de esta parte de la vida hace la mitad (3 / 1 veces por partida) */
  defPocion:4,       /* Savia de roca: Defensa +4; Elixir de granito, el doble */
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
  quieto:.5,         /* Runa del Pulso / Anillo del pulso firme: segundos parado para que el disparo haga un 10 % más de daño */
  francotirador:12,  /* Anillo del francotirador: a más de estas pulgadas, +10 % de daño al disparar */
  pulgadaVel:.1,     /* cada +1″ de movimiento de un accesorio = un 10 % más de velocidad (igual que Pesado, al revés) */
  vampiro:2,         /* Runa del Vampiro: golpes base (10 de vida cada uno) que puede curar como mucho en cada «ronda» (8 s): 20 puntos. Nacho, 2026-12-03: bajado de 3 a 2; COMPROBAR jugando */
  bloqueoVida:.5     /* Bloqueo total (una vez por partida): salta solo, la primera vez que iban a herirle con esta parte de la vida o menos */
 },
/* REGLAS de carga y de los Borrados. «Cargar» en tiempo real = el primer golpe tras un rato sin pegar (héroe) o sin tocar al héroe (Borrado). */
 REGLAS:{
  cargaHeroe:2,      /* segundos sin golpear cuerpo a cuerpo para que el siguiente golpe del héroe cuente como carga (Embestida, Estocada, Impacto, Perforar) */
  cargaEnemigo:1.5,  /* segundos sin tocar al héroe para que el siguiente ataque de un Borrado cuente como carga (BORRADOS.x.rg.carga) */
  contra:.6,         /* Contraataque: el Borrado que carga tarda esto de más en pegar; el héroe golpea primero */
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
  enfermoCada:3,      /* héroe Enfermo: pierde «enfermoDano» de vida cada estos segundos */
  enfermoDano:5,
  veneno:6,           /* Borrado envenenado (Mecha de bilis): dura esto… */
  venenoCada:2,       /* …y cada estos segundos pierde «venenoDano» de vida (no cuenta su Defensa) */
  venenoDano:4,
  zona:3,             /* radio, en pulgadas, de la explosión de la bomba y de su charco de brea */
  breaCada:2,         /* Mecha de brea: cada estos segundos, cada Borrado del charco pierde «breaDano» de vida (no cuenta su Defensa) */
  breaDano:3,
  vinoVel:1.5,        /* Vino del vencedor: al deshacer un Borrado, corre así de rápido… */
  vinoDura:2,         /* …durante estos segundos */
  consRec:1           /* segundos entre un consumible y el siguiente */
 },
 /* Los 15 consumibles del catálogo (las bombas se quitaron el 2026-12-10: ahora es la bomba de la expedición, RTR.BOMBA). k: lo que hace (lo interpreta rt-estados.js).
    2026-12-12 (Nacho): fuera los tres que aquí no hacían nada (Café de centinela, Elixir del temple, Aliento de vuelta). Un consumible que no esté en esta tabla
    (un héroe guardado que aún lleve uno de esos) se ignora: avisa «aquí no hace nada» y NO se gasta.
    alc: alcance en pulgadas (va solo al Borrado más cercano); rondas: cuántas «rondas» de RTR.HABIL.ronda segundos dura (1 si no se dice). */
 CONSUMIBLES:{
  "Trago del campeón":{k:"mejora",ac:1,tono:"#a0782a",txt:"+17 % de daño durante 8 s."},
  "Elixir de la liebre":{k:"mejora",vel:1.2,tono:"#3f6b4a",txt:"Un 20 % más rápido durante 8 s."},
  "Savia de roca":{k:"mejora",esq:1,tono:"#6b4d30",txt:"Defensa +4 durante 8 s."},
  "Elixir del halcón":{k:"mejora",masAlc:6,tono:"#a0782a",txt:"+6 pasos de alcance durante 8 s."},
  "Vino del vencedor":{k:"vino",tono:"#8a1c12",txt:"El próximo Borrado que deshagas en 8 s te da un acelerón de 2 s."},
  "Elixir de granito":{k:"mejora",esq:2,tono:"#6b4d30",txt:"Defensa +8 durante 8 s."},
  "Elixir del vendaval":{k:"mejora",vel:1.4,tono:"#3f6b4a",txt:"Un 40 % más rápido durante 8 s."},
  "Poción curativa":{k:"limpia",tono:"#3f6b4a",txt:"Pierdes todos tus estados."},
  "Poción del umbral":{k:"salto",salto:6,tono:"#4b3a6e",txt:"Apareces 6 pasos más allá, hacia donde miras."},
  "Miel de medianoche":{k:"poder",n:3,txt:"Recuperas 3 de Poder."},
  "Poción de maná":{k:"poder",n:2,txt:"Recuperas 2 de Poder."},
  "Poción de salud":{k:"cura",n:3,txt:"Recuperas 30 puntos de vida."},
  "Gran poción de maná":{k:"poder",n:4,txt:"Recuperas 4 de Poder."},
  "Néctar del largo reposo":{k:"poder",n:6,txt:"Recuperas 6 de Poder."},
  "Gran poción de salud":{k:"cura",n:6,txt:"Recuperas 60 puntos de vida."}
 },
 /* LA BOMBA Y SUS MECHAS (Nacho, 2026-12-10). Sustituye a las trece bombas de la Tienda: ya no se compran. Todo DE LA CASA y PROVISIONAL.
    Tecla G. Empiezas cada expedición con «inicio» cargas; como mucho «max». Un cofre (la primera vez que se abre) da +1; un Borrado que
    no es Errante, «elite» de probabilidad de soltar +1. Las cargas pasan de una zona a otra de la ruta y se pierden al terminar.
    Va sola al Borrado más cercano a «alc″» o menos. Estalla en RTR.ESTADOS.zona pulgadas: un golpe base (10 de daño) con Penetración «ap» a
    los «explosion» más cercanos al blanco. Las MECHAS son dones (RTR.DONES.L, con «mecha»): cada una añade su efecto a TODOS los de la
    explosión y se acumulan entre sí. Lógica: rt-estados.js (RTS.lanza). */
 BOMBA:{inicio:1,max:3,elite:.2,alc:9,ap:1,explosion:3,rec:1,tono:"#8a1c12",
  base:"Un golpe de 10 con Penetración 1 (lo rebaja la Defensa que le quede al enemigo) a los tres Borrados más cercanos al blanco (9″, explosión de 3″).",
  MECHAS:{
   brea:{n:"brea",tono:"#8a1c12",seg:12,txt:"deja un charco de fuego 12 s"},
   zumbido:{n:"zumbido",tono:"#a0782a",seg:2,txt:"Aturde 2 s"},
   bilis:{n:"bilis",tono:"#3f6b4a",txt:"deja Enfermos 6 s (veneno)"},
   trueno:{n:"trueno",tono:"#4b3a6e",empuja:6,txt:"empuja 6 pasos"}}},
 /* FASE 7 (2026-12-03): JEFES. Todo DE LA CASA y PROVISIONAL. Cómo se usa: rt-jefe.js.
    El Heraldo del Umbral con la ficha de EXPERTO (la de la misión 1; docs/ejercito-borrados-es.md, tabla 3). */
 JEFES:{
  heraldo:{nombre:"Heraldo del Umbral",asp:"jefe:heraldo",
   /* ATRIBUTOS (2026-12-11, Nacho): los mismos siete que el héroe y los Borrados. Con el arma inicial (Ataque 10) cada golpe le quita 7,7:
      unos 65 golpes, lo que duraba antes (300 de vida y el 45 % de los ataques haciendo 10). */
   /* ÁREAS DE SUS ATAQUES al doble (Nacho, 2026-12-05: «demasiado pequeñas»): hoz r 120 → 240, Borrado r 2,6″ → 5,2″, Olvido ancho 44 → 88,
      Silencio r 9″ → 18″. AL APARECER (Nacho, mismo día): los demás Borrados se deshacen y las oleadas del mapa se paran mientras pelea;
      solo llegan los que llama él. Cuando desaparece, vuelven las oleadas normales (rt-jefe.js y rt-ia.js). */
   vida:360,          /* puntos de vida. 2026-12-12: 360 con Defensa 16 (antes 500 y 9): los mismos 65 golpes del arma inicial (5,6 cada uno) */
   ataque:24,         /* daño de su hoz antes de la Defensa del héroe (antes: 4 impactos al 67 % de 10 = 27 de media, menos la Esquiva) */
   defensa:16,
   velAtq:.67,        /* un ataque cada 1,5 s («entre») */
   cuerpo:240,        /* alcance de la hoz (hoz.r) */
   dist:12,           /* pulgadas a las que llegan Borrado y Olvido */
   vel:95,radio:30,esc:2,peso:60,
   nace:1.6,          /* segundos que tarda en formarse al llamarlo */
   aparece:330,       /* a qué distancia del héroe aparece */
   entre:1.5,         /* segundos entre un ataque y el siguiente */
   prisa3:.7,         /* en la fase 3, sus esperas y avisos se multiplican por esto */
   villano:12,        /* Miedo y Villano (Nacho): los Borrados a estas pulgadas de él… */
   miedo:.75,         /* …esperan esta parte entre ataques (pegan un tercio más deprisa) */
   hoz:{k:1,pen:2,r:240,arco:110,aviso:.8,pausa:.5},      /* Hoz del vacío: su Ataque entero, Penetración 2. r y arco: el cono; aviso: segundos que tarda en llenarse */
   borrado:{k:.85,pen:1,alc:12,r:5.2,aviso:1.1,cada:6,pegado:.4},   /* Borrado: el 85 % de su Ataque con Penetración 1, en un círculo bajo el héroe. pegado: con el héroe al lado, parte de las veces que lo lanza en vez de la hoz */
   olvido:{alc:12,ancho:88,aviso:.9,cada:9,bloqueo:5,debil:4},   /* raya de 12″: bloquea las habilidades 5 s y deja Debilitado 4 s */
   silencio:{r:18,aviso:1.6,cada:13,aturde:1},            /* círculo de 9″ a su alrededor: −D3 de Poder y Aturdido 1 s */
   llama:{n:6,cada:14,mezcla:{errante:6,acechador:3,capataz:1}},   /* fase 2: Borrados que acuden */
   salto:{cada:9,dist:7}},                                /* fase 3: reaparece a 7″ del héroe */
  /* EL PREGONERO (2026-12-27, misión 3; cómo funciona: rt-pregonero.js). k: parte de su Ataque · pen: Penetración · aviso, dura, cada: segundos · r: unidades de mundo */
  pregonero:{nombre:"El Pregonero",vida:1100,ataque:12,defensa:14,vel:84,radio:34,peso:60,entre:1.15,prisa2:.75,fase2:.5,despierta:430,cadena:118,alto:176,anselmo:900,villano:0,miedo:1,
   pregon:{k:1,pen:1,r:330,arco:62,aviso:.95,empuja:150},
   rodillas:{k:1.1,pen:1,r:135,anillo:.8,clasico:.5,aviso:1.2,cada:9,desde:430,vel:430,hasta:640,entre:.62,margen:80},   /* anillo: lo que quita el aro · clasico: sin esquiva no se puede cruzar, así que quita menos */
   campanazo:{k:.9,pen:1,r:250,z:36,aviso:1.05,dura:1.5,vueltas:2,cada:8},
   venid:{n:4,tope:3,dura:1.1,cada:19},
   silencio:{desde:.45,dura:2.3,cada:13,deja:.5,quita:.06},     /* desde: con la nana por encima de esto lo intenta · deja: lo que queda si lo termina */
   nana:{lleno:11,falta:4.5,dura:6,k:3}}                        /* con los diez se llena en «lleno» segundos; por cada uno que falte, «falta» más · dura: sin voz · k: el daño que recibe */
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
  oleada:{seg:45,n:6,cada:8},   /* 2026-12-12: 6 cada 8 s (antes 9 cada 7 s: entraban 58 Borrados en 45 s; ahora unos 36) */
  refugio:{cura:.4,escudo:.25},
  buhonero:{cura:[30,.3],don:80,poder:20},
  /* LA CAMPAÑA (2026-12-12): los ocho objetivos de combate de las cartas de misión (rt-ruta.js, objetivo). DE LA CASA y PROVISIONAL.
     vigias.huye: huyen si el héroe está a menos de eso · hogueras.oleada: la que llama cada hoguera al encenderse ·
     carro: con un Borrado dentro del círculo el tiempo se para, pero no vuelve a cero (Nacho) */
  campana:{
   templo:{seg:30}, limpia:{n:40},
   rastro:{n:4,piezas:["muneca","zapato","carta-perdida","farol"]},
   vigias:{n:3,huye:520},
   hogueras:{n:4,oleada:{n:3,mezcla:{errante:4,acechador:1}}},
   atalaya:{seg:20,r:150,oleada:{n:4,cada:8,mezcla:{errante:6,acechador:3,capataz:1}}},
   carro:{seg:25,r:140,oleada:{n:4,cada:9,mezcla:{errante:6,acechador:3,capataz:1}}}
  }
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
 /* 2026-12-12 (Nacho): «oleadas» de 0,15 a 0,08. Con 0,15, coger un don que no fuera de daño era perder */
 /* 2026-12-27 (Nacho: «tiene mucho texto y no se entiende»): lo que se ve en la carta es t (qué hace, claro), g (grupo: ata, def, agi, mag, bom) y, o bien el
    antes y el después con las cifras del héroe (RTO.claro), o bien una frase corta (f; f2 si ya lo tiene). n queda en pequeño. desc y txt ya no salen ahí */
 DONES:{prueba:1,pct:.10,pctRaro:.15,n:3,oleadas:.08,maxVeces:5,L:[
  {id:"vida",g:"def",t:"Más vida",n:"Piel de ceniza",desc:"La ceniza del Olvido se te pega y se endurece.",txt:"+10 % de tu vida máxima base, y te cura esa cantidad."},
  {id:"esq",g:"def",t:"Más defensa",n:"Velo del Olvido",desc:"Por un instante, el mundo duda de dónde estás.",txt:"+2 de Defensa."},
  {id:"atq",g:"ata",t:"Golpeas más deprisa",n:"Mano presta",desc:"Recuerdas cómo se movía tu mano antes del miedo.",txt:"+10 % de tu velocidad de ataque base."},
  {id:"ac",g:"ata",t:"Atraviesas armaduras",n:"Pulso firme",desc:"Un recuerdo claro que te quita el temblor.",txt:"+1 de Penetración en todos tus golpes."},
  {id:"vel",g:"agi",t:"Corres más",n:"Paso ligero",desc:"El suelo pesa menos cuando no miras atrás.",txt:"+10 % de tu velocidad de movimiento base."},
  {id:"dan",g:"ata",t:"Pegas más fuerte",n:"Filo del recuerdo",desc:"Cada golpe trae algo de lo que fuiste.",txt:"+10 % de daño en cada golpe."},
  {id:"piel",g:"def",t:"Te hacen menos daño",n:"Piel de corteza",desc:"El Olvido te roza y no encuentra por dónde entrar.",txt:"−10 % del daño que te hacen los Borrados y el Heraldo (hasta −50 %)."},
  {id:"regen",g:"def",t:"Te curas solo",n:"Sangre lenta",desc:"Tu cuerpo recuerda cómo cerrarse.",txt:"Recuperas cada minuto un 10 % de tu vida base."},
  {id:"rec",g:"mag",t:"Habilidades antes",n:"Memoria viva",desc:"Lo aprendido vuelve antes a la mano.",txt:"−10 % de recarga en tus habilidades y hechizos (hasta −50 %).",sirve:"habil"},
  {id:"pozo",g:"mag",t:"Más Poder",n:"Pozo hondo",desc:"Bajo el miedo, un pozo que no sabías que tenías.",txt:"+10 % de tu Poder máximo base.",sirve:"poder"},
  {id:"saqueo",g:"agi",t:"Cofres más rápidos",n:"Manos de saqueador",desc:"Tus dedos ya saben dónde está el cierre.",txt:"Abres los cofres un 10 % más deprisa."},
  {id:"hambre",g:"def",t:"Cada baja te cura",n:"Hambre de ceniza",desc:"Lo que deshaces te devuelve un poco de ti.",txt:"Cada Borrado que deshaces te cura 2 de vida (hasta 20 cada 8 s).",raro:1},
  {id:"eco",g:"ata",t:"Golpe doble",n:"Eco del golpe",desc:"A veces el mundo repite tu golpe por si no lo vio.",txt:"15 % de probabilidad de que tu ataque se repita al instante (hasta 60 %).",raro:1},
  /* MECHAS (2026-12-10): cambian la bomba (tecla G, RTR.BOMBA). Una vez cada una (max:1); se acumulan entre sí */
  {id:"mBrea",g:"bom",t:"Bomba de fuego",f:"Deja un charco que quema durante 12 segundos.",n:"Mecha de brea",desc:"Resina del Muro que sigue ardiendo cuando ya no queda nada.",txt:"Tu bomba deja un charco de fuego (3 pasos) durante 12 s: cada 2 s quita 3 de vida a los que estén dentro.",mecha:"brea",max:1},
  {id:"mZumbido",g:"bom",t:"Bomba que aturde",f:"Deja quietos a todos durante 2 segundos.",n:"Mecha de zumbido",desc:"Zumba en los oídos mucho después de estallar.",txt:"Tu bomba deja Aturdidos 2 s a todos los que alcanza.",mecha:"zumbido",max:1},
  {id:"mBilis",g:"bom",t:"Bomba venenosa",f:"Envenena a todos durante 6 segundos.",n:"Mecha de bilis",desc:"Cera verde que no conviene oler.",txt:"Tu bomba deja Enfermos 6 s a todos los que alcanza: pierden 4 de vida cada 2 s.",mecha:"bilis",max:1},
  {id:"mTrueno",g:"bom",t:"Bomba que empuja",f:"Lanza lejos a todos los que alcanza.",n:"Mecha de trueno",desc:"Un estampido que empuja como una mano abierta.",txt:"Tu bomba empuja 6 pasos a todos los que alcanza.",mecha:"trueno",max:1},
  /* DONES DEL COMBATE ASISTIDO (2026-12-26): en vez de subir una cifra, cambian cómo se juega y se combinan entre sí. nuevo:1 = solo se ofrecen con ese
     combate. Los aplica rt-nuevo.js mirando est.dones.tiene. PROVISIONALES */
  {id:"doble",g:"agi",t:"Otra esquiva",n:"Paso de ceniza",desc:"El segundo paso lo da quien ya no estás.",txt:"Una carga más de esquiva.",nuevo:1,max:2},
  {id:"estela",g:"agi",t:"Esquiva de fuego",f:"Dejas un rastro que quema a quien lo pisa.",f2:"Tu rastro de fuego quema más.",n:"Estela ardiente",desc:"Por donde huyes, algo sigue ardiendo.",txt:"Tu esquiva deja un rastro de ceniza que quema 2 s a quien lo pisa.",nuevo:1,max:3},
  {id:"compas",g:"ata",t:"Más golpes fuertes",n:"Compás roto",desc:"Tu mano se adelanta a lo que recuerda.",txt:"El golpe fuerte llega un golpe antes: uno de cada dos.",nuevo:1,max:1,raro:1},
  {id:"onda",g:"ata",t:"Golpe en onda",f:"Tu golpe fuerte alcanza también a los de al lado.",f2:"La onda de tu golpe fuerte llega más lejos.",n:"Onda del recuerdo",desc:"El golpe sigue después de dar.",txt:"Tus golpes fuertes estallan en una onda que alcanza a los que están al lado.",nuevo:1,max:3},
  {id:"siega",g:"def",t:"Quebrar te cura",f:"Al quebrar a un enemigo recuperas vida y esquivas.",n:"Siega",desc:"Lo que se quiebra delante de ti te devuelve el aliento.",txt:"Al quebrar a un enemigo recuperas un 10 % de tu vida y todas tus esquivas.",nuevo:1,max:1},
  {id:"espejo",g:"agi",t:"Devuelves el golpe",f:"La esquiva justa golpea al que te atacaba.",f2:"La esquiva justa le golpea más veces.",n:"Espejo del Olvido",desc:"Te apartas y el golpe se encuentra a sí mismo.",txt:"Una esquiva justa devuelve dos golpes a quien te atacaba.",nuevo:1,max:3},
  {id:"cadena",g:"ata",t:"Golpes en cadena",f:"Si un golpe fuerte acaba con uno, el siguiente también es fuerte.",n:"Cadena de nombres",desc:"Un nombre borrado tira del siguiente.",txt:"Si un golpe fuerte deshace a un Borrado, el siguiente golpe también es fuerte.",nuevo:1,max:1,raro:1}]},
 /* COMBATE ASISTIDO (2026-12-26; decidido por Nacho el 2026-12-25 en dos pruebas jugables). Solo cuenta con la opción «Combate: asistido»: lo lee
    rt-nuevo.js (RTN). Con el clásico nada de esto se usa. DE LA CASA. */
/* EL HERALDO PINTADO (2026-12-26). La hoja que Nacho dio por buena ese día (tools/heraldo/), no la que rechazó el 12-12-2026.
   Con false vuelve el Heraldo dibujado por código y no cambia nada más */
HERALDO_PINTADO:true,
 NUEVO:{
  esquiva:{cargas:1,rec:1.2,dist:150,dura:.18,gracia:.07,guarda:.15},   /* rec: segundos por carga · dist: lo que avanza · gracia: intocable un poco más de lo que dura · guarda: la pulsación hecha un poco antes de tiempo no se pierde */
  justa:{t:.14,k:2},              /* al golpe le queda esto o menos para caer · el siguiente golpe del héroe hace × k */
  fuerte:{cada:3,k:2,arco:210,mas:5,emp:3,atraviesa:4,poder:1,recarga:1.5},   /* mas: enemigos de más que barre · poder: lo que devuelve · recarga: lo que quita a quien no usa Poder */
  quiebre:{capataz:[2,2.6],"bestia-raiz":[2,2.6],jinete:[3,2.6],mayor:[3,2.6],heraldo:[4,3],pregonero:[5,2.6],k:1.5},   /* [marcas, segundos vendido] · k: daño que recibe vendido */
  vida:{capataz:2.2,"bestia-raiz":1.6,mayor:1.5,jinete:1.4,lamento:1.3,espectro:1.4},   /* aguantan más, para que dé tiempo a quebrarlos */
  aviso:{acolito:{t:.46,r:80,arco:100,cerca:14,dos:[.14,.34]},   /* dos: pausa y aviso del segundo golpe */
   errante:{t:.42,r:74,arco:100,cerca:12},cartografo:{t:.42,r:74,arco:100,cerca:12},acechador:{t:.32,r:62,arco:70,cerca:12},
   capataz:{t:.75,r:132,arco:140,cerca:44},"bestia-raiz":{t:.8,r:126,arco:150,cerca:40}},   /* t: segundos de aviso · cerca: a qué distancia del héroe empieza a prepararlo */
  fuerza:{acolito:3,costurera:3,errante:4,cartografo:4,acechador:4,tirador:4,capataz:2.5,"bestia-raiz":2.5,jinete:3,espectro:3.5},   /* con aviso pegan más fuerte: se pueden evitar */
  fuerzaBrecha:.55,               /* en la Brecha el daño ya crece con cada oleada: medido con tools/sim-brecha.mjs --asistido, para que dure lo mismo que con el clásico */
  aLaVez:4,cerca:6,               /* cuántos preparan golpe a la vez · cuántos se acercan del todo (el resto espera alrededor) */
  tirador:{t:.85,largo:560,ancho:38,alcance:470,lejos:430,corta:330,juntos:2,parte:.12,masParte:.03,tope:5,desde:45,oleada:3},
  /* la Costurera (misión 3): t, el aviso · cose: segundos sin habilidades · recoge: lo que tarda en tirar del hilo, quieta */
  costurera:{t:.95,largo:540,ancho:34,alcance:460,lejos:420,corta:300,juntos:2,cose:3,recoge:.95},
  /* los tres nuevos (rt-especiales.js). amenaza / oleada: desde cuándo salen · primero, cada: segundos hasta el primero de la zona y entre uno y otro
     lamento · r: círculo del canto · protege: parte del daño que les entra · dura, descansa, mudo (si la callan) · corta, lejos: distancia que guarda
     jinete · aviso, largo, ancho, vel de la carga · alcance, minimo: desde qué distancia carga · espera entre cargas · vendido: si se estrella
     espectro · hunde, vel y minimo bajo tierra · cerca: a qué distancia sale · aviso, r del golpe · fuera: lo que se queda después */
  trio:{
   lamento:{amenaza:1,oleada:4,primero:18,cada:38,r:340,protege:.4,dura:5,descansa:3.2,mudo:4.5,entra:1.2,alcance:560,corta:190,lejos:290},
   espectro:{amenaza:2,oleada:6,primero:16,cada:36,entra:1.3,hunde:.45,vel:330,minimo:.8,tope:2.6,cerca:58,aviso:.85,r:92,fuera:2.1},
   jinete:{amenaza:3,oleada:8,primero:20,cada:45,aviso:1.15,largo:640,ancho:76,vel:620,alcance:560,minimo:150,corta:250,lejos:480,morro:62,roce:8,empuja:46,frena:.55,espera:3.4,vendido:3}},
  camino:{mas:.35,lejos:650,tras:1},   /* paso de camino: cuánto más deprisa, a qué distancia tiene que estar todo el mundo y cuánto tarda en arrancar */
  dones:{estela:[.35,26,2.2],onda:[110,.6],siega:.1,espejo:2}
 },
 OBJETIVOS:{
  pierdeTomar:2,     /* al salir de un objetivo de «tomar», la cuenta se deshace a este ritmo (segundos por segundo) */
  pierdeAguantar:.5, /* al salir de uno de «aguantar», se pierde más despacio */
  oleadasTras:.5,    /* cumplida la misión principal, las oleadas del mapa se quedan en esta parte (Nacho: la mitad) */
  salida:{max:700,dist:[460,560,380,660]}   /* arranque (2026-12-27): en las zonas de camino la salida se abre cerca. max: si ya está a menos, no se mueve · dist: a cuánto del héroe se prueba */
 },
 /* HABILIDADES Y HECHIZOS (fase 5, 2026-12-03). Todo DE LA CASA y PROVISIONAL. Decisiones de Nacho: teclas 1 a 4; van solos al enemigo
    más cercano; las que en el tablero cuestan una herida, aquí no quitan vida: tardan más en recargarse.
    Traducción: «hasta el final de la ronda» = HABIL.ronda segundos; «la próxima vez» = dura hasta usarse o HABIL.proxima segundos;
    «una unidad enemiga» = el blanco y los Borrados a HABIL.unidad pulgadas de él. */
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
 HEROE_PRUEBA:{name:"Héroe de prueba",prof:"Guerrero",raza:"",nivel:1,hp:9,hpMax:9,sk:[{g:"equipo",n:"Espada de prueba",k:"A10"}]},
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
 /* LA CAMPAÑA · EL OLVIDO NEGRO (misión 2, 2026-12-12, Nacho; rt-olvido.js). DE LA CASA y PROVISIONAL.
    seg: segundos hasta llegar delante de la salida · dano: parte de la vida máxima por segundo dentro · margen: lo que siempre queda libre delante
    de la salida · onda: cuánto se ondula la orilla */
 OLVIDO:{seg:480,dano:.04,margen:500,onda:70},
 /* LA CAMPAÑA · EL ALIADO (misión 2, Nacho; rt-aliado.js). k: parte de la vida, el daño y la defensa del héroe · levanta: segundos al lado para
    levantarla · radioLevanta: «al lado» · sigue: [a qué distancia se para, cuánto detrás del héroe va] · alcance: el bastón · lejos: no persigue
    al blanco del héroe si está más lejos que esto de él */
 ALIADO:{orwen:{nombre:"Orwen Savia",k:.7,levanta:3,radioLevanta:90,sigue:[70,120],alcance:60,lejos:700,arma:"Bastón de caminante"}},
 IA:{
  huye:1,         /* la campaña (2026-12-12): parte de su velocidad con la que huyen los vigías del camino (el Acechador va a 185; el héroe, a 276) */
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
  /* 2026-12-12: vida .15 → .12 y vidaK 1.15 → 1.13. Con las armas nuevas (el tier V hace × 3, no × 8) la curva de antes dejaba a todos dos o tres
     oleadas más atrás. Medido con tools/sim-brecha.mjs (8 partidas, mismo piloto) contra el motor con el que se ajustó la curva:
     marcas de antes II · VIII · IX · XIV · XIX (niveles 1, 8, 15, 27 y 50); ahora II · IV · VIII · XIII · XIX. */
  vida:.12, dano:.08,         /* por oleada, hasta la oleada «lx» */
  lx:10, vidaK:1.13, danoK:1.08,   /* desde «lx», cada oleada multiplica la vida y el daño de la anterior */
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
