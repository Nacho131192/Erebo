# Regenera pueblo-sin-nombre.html desde la plantilla.
# data.js trae textos y eventos (extraídos de docs/mision-1.md).
import os
H=os.path.dirname(os.path.abspath(__file__))
def rd(n): return open(os.path.join(H,n),encoding="utf-8").read()
s=rd("final-tpl.html").replace("%%EQ_JS%%",rd("equipo.js").replace("%%EQ_DATA%%",rd("equipo-data.json").strip()))
out=s.replace("%%HC_CSS%%",rd("creador.css")).replace("%%HC_JS%%",rd("creador.js")).replace("%%TV_CSS%%",rd("tablero.css")).replace("%%TV_JS%%",rd("tablero.js").replace("%%SK_DATA%%",rd("habilidades-base.json").strip()).replace("%%GLOS%%",rd("reglas-ghostly.json").strip()).replace("%%SPELLS%%",rd("hechizos.json").strip())).replace("%%HCDATA%%",rd("heroes-data.json").strip()).replace("%%TRAD%%",rd("traducciones.json").strip()).replace("%%DATA%%",rd("data.js")).replace("%%CAMPANAS_CSS%%",rd("campanas.css")).replace("%%MISIONES_CSS%%",rd("misiones.css")).replace("%%MISION_CSS%%",rd("mision.css")).replace("%%CAMPANAS_COLUMNA_CSS%%",rd("campanas-columna.css")).replace("%%MISION_JS%%",rd("mision.js")).replace("%%MANU_JS%%",rd("manuscrito.js")).replace("%%MANU_CSS%%",rd("manuscrito.css")).replace("%%MISIONES_JS%%",rd("misiones.js")).replace("%%CAMPANAS_JS%%",rd("campanas.js")).replace("%%HUB_CSS%%",rd("hub.css")).replace("%%HUB_JS%%",rd("hub.js")).replace("%%TAB_CSS%%",rd("taberna.css")).replace("%%TAB_JS%%",rd("taberna.js")).replace("%%ARBOL_CSS%%",rd("arbol.css")).replace("%%ARBOL_JS%%",rd("arbol.js")).replace("%%RT_ARBOL_JS%%",rd("rt-arbol.js")).replace("%%NUBE_JS%%",rd("nube.js")).replace("%%TIENDA_CSS%%",rd("tienda.css")).replace("%%TIENDA_JS%%",rd("tienda.js")).replace("%%HERR_CSS%%",rd("herreria.css")).replace("%%PUERTO_CSS%%",rd("puerto.css")).replace("%%HERR_JS%%",rd("herreria.js")).replace("%%PUERTO_JS%%",rd("puerto.js")).replace("%%MURO_CSS%%",rd("muro.css")).replace("%%MURO_JS%%",rd("muro.js")).replace("%%FILO_CSS%%",rd("filo.css")).replace("%%FILO_JS%%",rd("filo.js"))
# Motor en tiempo real (expediciones, docs/motor-tiempo-real.md): núcleo, dibujo, interfaz y la vista #exped.
out=out.replace("%%EXPED_CSS%%",rd("expedicion.css")).replace("%%RT_UI_CSS%%",rd("rt-ui.css")).replace("%%RT_NUCLEO_JS%%",rd("rt-nucleo.js")).replace("%%RT_REGLAS_JS%%",rd("rt-reglas.js")).replace("%%RT_GENERADOR_JS%%",rd("rt-generador.js")).replace("%%RT_MUNDO_JS%%",rd("rt-mundo.js").replace("%%RT_MAPAS%%",rd("rt-mapas.json").strip())).replace("%%RT_IA_JS%%",rd("rt-ia.js")).replace("%%RT_COMBATE_JS%%",rd("rt-combate.js")).replace("%%RT_HABIL_JS%%",rd("rt-habilidades.js")).replace("%%RT_ESTADOS_JS%%",rd("rt-estados.js")).replace("%%RT_JEFE_JS%%",rd("rt-jefe.js")).replace("%%RT_OBJETIVOS_JS%%",rd("rt-objetivos.js")).replace("%%RT_DIBUJO_JS%%",rd("rt-dibujo.js")).replace("%%RT_PINTURA_JS%%",rd("rt-pintura.js")).replace("%%RT_MAPA_JS%%",rd("rt-mapa.js")).replace("%%RT_UI_JS%%",rd("rt-ui.js")).replace("%%RT_SONIDO_JS%%",rd("rt-sonido.js")).replace("%%RT_RUTA_JS%%",rd("rt-ruta.js")).replace("%%RUTA_JS%%",rd("ruta.js")).replace("%%RUTA_CSS%%",rd("ruta.css")).replace("%%EXPED_JS%%",rd("expedicion.js"))
# Láminas (assets/web/, ya optimizadas): se incrustan como data URI porque el artefacto no puede cargar archivos sueltos.
import base64
def img(n): return "data:image/jpeg;base64,"+base64.b64encode(open(os.path.join(H,"..","..","assets","web",n),"rb").read()).decode()
out=out.replace("%%IMG_RETRATO%%",img("heraldo.jpg")).replace("%%IMG_JEFE%%",img("heraldo-jefe.jpg"))
# Ilustraciones de héroes y emblemas de raza: ARCHIVOS APARTE en src/img/ (el HTML solo lleva la lista de lo que existe y las pide al elegir).
#   src/img/heroes/<raza>-<clase>.webp (completa) y <raza>-<clase>-busto.webp; src/img/razas/<slug>.webp.
import json,glob
IMG=os.path.join(H,"..","img")
hs=set(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(IMG,"heroes","*.webp")))
art={k:1 for k in sorted(hs) if not k.endswith("-busto") and k+"-busto" in hs}
out=out.replace("%%HC_ART%%",json.dumps(art,separators=(",",":")))
import importlib.util
_sp=importlib.util.spec_from_file_location("razas_laminas",os.path.join(H,"..","..","tools","razas-laminas.py"))
_m=importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_m)
emb={nom:slug for slug,(nom,_) in _m.RAZAS.items() if os.path.exists(os.path.join(IMG,"razas",slug+".webp"))}
out=out.replace("%%HC_EMB%%",json.dumps(emb,ensure_ascii=False,separators=(",",":")))
# Fondo del tablero táctico (boceto MX-CRUZ2-A, 900 px). Sus obstáculos están calcados a mano en BOBS de la plantilla.
out=out.replace("%%IMG_TABLERO%%",img("tablero.jpg")).replace("%%IMG_PANORAMA%%",img("panorama.jpg")).replace("%%IMG_SAEL%%",img("panorama-sael.jpg")).replace("%%IMG_SETUP_BG%%",img("setup-fondo.jpg")).replace("%%IMG_SETUP_PAPER%%",img("setup-papel.jpg"))
# Narraciones (assets/audio/, MP3): también como data URI. Clave = texto de la mesa (start = Antes de empezar, r1 = Ronda 1…).
def aud(n): return "data:audio/mpeg;base64,"+base64.b64encode(open(os.path.join(H,"..","..","assets","audio",n),"rb").read()).decode()
out=out.replace("%%AUD_START%%",aud("antes-de-empezar.mp3"))
open(os.path.join(H,"..","pueblo-sin-nombre.html"),"w",encoding="utf-8",newline="\n").write(out)
print("ok",len(out))
