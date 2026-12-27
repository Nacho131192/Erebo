from rig import *
import time
HA=Image.fromarray(papel(Image.open(L("hacha_s23.jpg"))))
def hacha(o,m,ang,k=.36):pon(o,HA,(405,700),m,ang,k,flip=True)
B={"acolito":dict(f="ac-cu_s47",fh=895,sue=962,cad=(505,540),Z=.24,tela=(480,770),vuelo=26,brazos=((590,620,70,120,20,0),(402,575,60,90,-18,0)),corta=[(300,752),(400,768),(430,755),(470,775),(505,760),(560,778),(600,762),(640,775),(655,1000),(800,1000)]),
"toribio":dict(f="toribio-cu_s23",fh=900,sue=960,cad=(515,560),Z=.17,tela=(520,820),vuelo=18,brazos=((530,540,70,110,22,0),(315,545,60,80,-18,0)),gorda=1.25,tono=(.95,.95,.95)),
"maela":dict(f="maela-and_s23",fh=820,sue=960,cad=(540,560),Z=.15,tela=(560,830),vuelo=18,brazos=((520,590,50,90,14,0),(385,575,50,60,-12,0)),corta=[(300,800),(405,802),(470,818),(560,826),(620,812),(670,782),(800,770)],tono=(.95,.95,.95)),
"anselmo":dict(f="anselmo-cu_s23",fh=905,sue=960,cad=(505,505),Z=.2,tela=(420,500),vuelo=4,brazos=((615,570,60,120,26,0),(385,560,55,80,-22,0)),pierna="a",empuja=False,largo=.436,tapa=False,gorda=.94,sombra=(.70,.67,.66)),
"costurera":dict(f="co-base_s23",fh=900,sue=965,cad=(515,540),Z=.13,alza=.6,sigue=66,corte=95,empuja=False,tela=(480,930),vuelo=14,brazos=((440,490,70,80,8,0),(400,470,50,60,-6,0)),corta=[(300,925),(400,928),(470,936),(560,940),(640,934),(720,912),(900,905)],tono=(.56,.52,.52)),
"iria":dict(f="iria-cu_s23",fh=915,sue=960,cad=(540,540),Z=.19,tela=(480,785),vuelo=20,brazos=((545,570,60,90,10,0),),tono=(.95,.95,.95)),
"bram":dict(f="bram-cu_s23",fh=905,sue=960,cad=(520,540),Z=.18,tela=(500,800),vuelo=18,brazos=((515,560,55,100,20,0),(385,550,50,70,-18,0)),gorda=1.1,tono=(.95,.95,.95)),
"vecino-1":dict(f="vecino-1-and_s23",fh=900,sue=960,cad=(520,540),Z=.16,tela=(480,860),vuelo=20,brazos=((535,580,45,100,18,0),(390,550,45,80,-16,0)),corta=[(300,838),(420,842),(470,858),(560,862),(640,846),(690,812),(800,800)],tono=(.95,.95,.95)),
"vecino-2":dict(f="vecino-2-cu_s23",fh=870,sue=960,cad=(500,530),Z=.19,tela=(470,752),vuelo=24,brazos=((510,555,50,90,16,0),(390,535,45,60,-14,0)),tono=(.95,.95,.95)),
"vecino-3":dict(f="vecino-3-cu_s23",fh=885,sue=960,cad=(510,540),Z=.18,tela=(480,812),vuelo=20,brazos=((510,550,50,100,20,0),(395,545,45,70,-18,0)),tono=(.95,.95,.95)),
"vecino-4":dict(f="vecino-4-cu_s23",fh=905,sue=960,cad=(530,540),Z=.18,tela=(480,810),vuelo=22,brazos=((545,570,55,100,18,0),(400,560,45,70,-16,0)),corta=[(300,806),(430,812),(560,815),(620,800),(670,775),(800,770)],tono=(.95,.95,.95)),
"oficiante":dict(f="of-base_s47",fh=820,sue=962,cad=(520,560),Z=.12,alza=.6,sigue=66,corte=95,empuja=False,tela=(520,900),vuelo=14,brazos=((345,478,60,60,0,0),),corta=[(300,882),(420,884),(500,898),(580,898),(650,884),(800,880)],tono=(.56,.52,.52))}
def silla(a):      # el aire entre los barrotes de la silla de Iria, y la mancha de su sombra
    a=a.copy();a[(X>600)&(Y>190)&(Y<610)&(a[...,:3].min(2)>226),3]=0;a[(X>650)&(Y>860),3]=0;return a
def cuerpo(n):
    F=B[n];a=lam(F["f"],hueco=0 if n in("acolito","costurera","toribio","oficiante","vecino-3") else 420,desde=600,suelo=2000 if "cu" in F["f"] else None);a=a.copy()
    if "cu" in F["f"]:a[Y>880,3]=0
    if n=="iria":a=silla(a)
    if n=="maela":a=carne(a,360,215,105)
    if n=="vecino-1":a=carne(a,440,170,95)
    if n=="vecino-3":a=carne(a,440,150,95,(1.08,.98,.9))
    return corta_abajo(a,F["corta"]) if "corta" in F else a
