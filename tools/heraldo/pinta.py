"""EL HERALDO, DESDE CERO (2026-12-26): pinta con Pollinations las 18 láminas de las que sale su hoja. Encargos y semillas elegidas: encargos.json.
Son bocetos: van a assets/pruebas/heraldo/ y NO se suben. Orden: pinta.py (esto) → monta.py → tools/optimiza-imagenes.py.

Modelo: flux.2-klein-4b (0,005 pollen por imagen: unos 0,1). Clave en POLLINATIONS_API_KEY. Antes hay que tener las láminas viejas del Heraldo que sirven
de referencia (a-reposo_s11, h-conjura_s29, i-silencio_s11, m-roto1_s11):  py tools/pinta-combate.py heraldo,  y copiarlas a la misma carpeta.
Uso:  py tools/heraldo/pinta.py

LO APRENDIDO
  · Para que un arma no cambie de tamaño entre dibujos: pintar al personaje con un PALO VERDE liso y cambiarlo después por una sola pintura del arma (hoz.py).
    Las manos lo agarran de verdad y el verde dice dónde está y qué lo tapa.
  · Para una postura: un maniquí gris (guia.py) como primera referencia y el personaje como segunda. Con brazos funciona muy bien; con las PIERNAS de andar
    no: copia las del personaje quieto. Por eso el andar se monta (anda.py) con el cuerpo pintado sin piernas (cu-a) y una pierna suelta (pierna).
  · Ciclo de andar: apoyo, carga, cruce e impulso con cada pierna. Postura estudiada en «Platformer animations», de Clint Bellanger (OpenGameArt, CC-BY 3.0);
    de ahí no se ha copiado ningún dibujo. El pie apoyado retrocede siempre lo mismo (0,095 de su altura): el motor avanza un dibujo cada esa distancia.
  · at-a1, at-s2 y at-s3 se pintaron con una versión anterior del maniquí (cabeza más pequeña): si se repiten, no saldrán clavados."""
import importlib.util, json, os, sys
from hoz import D, RAIZ
s = importlib.util.spec_from_file_location("pc", os.path.join(RAIZ, "tools", "pinta-combate.py")); pc = importlib.util.module_from_spec(s); s.loader.exec_module(pc); pc.D = D
if __name__ == "__main__":
    if not pc.CLAVE: sys.exit("Falta la clave de Pollinations en POLLINATIONS_API_KEY")
    os.makedirs(D, exist_ok=True); os.system(f'"{sys.executable}" "{os.path.join(os.path.dirname(os.path.abspath(__file__)), "guia.py")}"')
    E = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "encargos.json"), encoding="utf-8"))
    for n, e in E.items():   # de uno en uno y en este orden: unos son referencia de otros
        nom, sem = n.rsplit("_s", 1); pc.pinta(nom, e["texto"], int(sem), [os.path.join(D, r) for r in e["refs"]], e["tam"])
