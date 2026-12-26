/* SONIDO DE FONDO · QUÉ SUENA (2026-12-12). Diseño: docs/superpowers/specs/2026-12-12-musica-ambiente-sonidos-design.md
   Plan: docs/superpowers/plans/2026-12-12-musica-ambiente-sonidos.md. Solo LÓGICA, sin audio (el audio, en sonido.js · SON). Prueba: node tools/prueba-sonido.mjs
   - Todo el pueblo (hub y sus lugares) comparte la música «pueblo»; cada lugar tiene su ambiente.
   - En una partida: misión 1 → calma + pueblo vacío; misión 2 → bosque + bosque; otra → calma sin ambiente; en combate, «combate».
     La Brecha → «brecha» (y «brecha2» desde la oleada 6 si existe), con el viento del Muro; el combate no la cambia.
   - Ceniza Mansa (misión 3) → tapa: 0 = silencio total; de 0 a 1, «calma» + pueblo cada vez más limpios.
   - La vista «exped» sin partida (el pergamino de la Puerta sobre el hub) no cambia nada: {mus:null, amb:null}.
   - Combate con margen: entra con un Borrado a ≤ 520; sale tras 6 s sin ninguno a ≤ 780.
   - Olvido: 1 a ≤ 200 de su orilla, 0,15 a ≥ 1700, lineal entre medias.
   - Opciones en psn-rt-v1: son (silencio general), mus, amb, vol (efectos), 0-100.
   API: SONE.elige(ctx) · SONE.combate(m,est,dt) · SONE.olvido(est,borde?) · SONE.opciones(o) · SONE.AMB_VISTA */
const SONE=(()=>{
const AMB_VISTA={hub:"hub",tab:"posada",bar:"taberna",tienda:"mercado",herreria:"herreria",puerto:"puerto",muro:"muro",filo:"filo"};
const MIS={1:["calma","pueblo"],2:["bosque","bosque"]};
const ENTRA=520,SALE=780,ESPERA=6,OLV_CERCA=200,OLV_LEJOS=1700,OLV_MIN=.15;
const DEF={son:true,mus:45,amb:60,vol:70};

function elige(c){c=c||{};const P=c.partida;
 if(P){if(P.brecha){const h=c.hay,dos=(c.oleada||0)>=6&&(!h||h.has("musica/brecha2"));return{mus:dos?"brecha2":"brecha",amb:"muro"}}
  /* misión 3, Ceniza Mansa: callada hasta el primer tótem; después, siempre la misma música, que se va destapando (SON.tapa). Combate, solo cuando ya se oye todo */
 if(c.tapa!=null)return c.tapa<=0?{mus:null,amb:null}:{mus:c.combate&&c.tapa>.97?"combate":"calma",amb:"pueblo"};
  const M=MIS[P.mision]||["calma",null];return{mus:c.combate?"combate":M[0],amb:M[1]}}
 const a=AMB_VISTA[c.vista];return a?{mus:"pueblo",amb:a}:{mus:null,amb:null}}

/* ¿algún Borrado vivo y ya nacido a ≤ d del héroe? */
function cerca(est,d){const h=est&&est.heroe,L=est&&est.borrados;if(!h||!L)return false;
 for(const e of L){if(!e||e.muerto||e.nace>0)continue;if(Math.hypot(e.x-h.x,e.y-h.y)-(e.r||0)<=d)return true}return false}
function combate(m,est,dt){
 if(!m.on){if(cerca(est,ENTRA)){m.on=true;m.t=0}return m.on}
 if(cerca(est,SALE))m.t=0;else if((m.t+=dt||0)>=ESPERA-1e-9){m.on=false;m.t=0}
 return m.on}

function olvido(est,borde){if(!est||!est.olvido||!est.heroe)return 0;
 const B=borde||(typeof RTOL!=="undefined"?(e,y)=>RTOL.borde(e,y):null);if(!B)return 0;const h=est.heroe,d=B(est,h.y)-h.x;
 if(d<=OLV_CERCA)return 1;if(d>=OLV_LEJOS)return OLV_MIN;return 1-(1-OLV_MIN)*(d-OLV_CERCA)/(OLV_LEJOS-OLV_CERCA)}

function opciones(o){o=o&&typeof o==="object"?o:{};const r={son:o.son!==false};
 for(const k of["mus","amb","vol"]){const v=o[k]==null||o[k]===""?NaN:+o[k];r[k]=isNaN(v)?DEF[k]:Math.max(0,Math.min(100,v))}
 return r}

return{elige,combate,olvido,opciones,AMB_VISTA}})();
