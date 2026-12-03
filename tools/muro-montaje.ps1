# Lámina final de El Muro (2026-12-03, elección de Nacho sobre la maqueta): lámina I (sala s11) + oficial «barbudo» +
# guardias «armadura negra» + emblema «La Cerradura» pintado en los dos escudos (multiplicado) y en los estandartes (silueta clara).
# Mismas posiciones y difuminados que la maqueta (assets/borradores/maqueta-muro/index.html).
# Uso (desde Erebo): powershell -ExecutionPolicy Bypass -File tools\muro-montaje.ps1  → src\img\muro\sala.jpg
# Cambio 2026-12-03 (petición de Nacho): escudos negros y simétricos SIN emblema y guantes en las dos manos → guardias repintados
# con `py tools/muro-retoques.py escizq|escder - <semillas>` (elegidos izq. s23, der. s37). El emblema queda solo en los estandartes.
param([string]$Oficial="barbudo",[string]$Guardia="negro",[string]$Emblema="candado",[string]$Out="src\img\muro\sala.jpg",
      [int[]]$Ei=@(288,359,68,-1),[int[]]$Ed=@(259,370,88,-10),
      [string]$Gizq="assets\pruebas\muro-escizq_flux.2-klein-4b_s23.jpg",[string]$Gder="assets\pruebas\muro-escder_flux.2-klein-4b_s37.jpg",
      [switch]$EmblemaEnEscudos)
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Drawing2D; using System.Drawing.Imaging; using System.Runtime.InteropServices;
public static class Muro {
  static int[] Px(Bitmap b){ var r=b.LockBits(new Rectangle(0,0,b.Width,b.Height),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb); int[] a=new int[b.Width*b.Height]; Marshal.Copy(r.Scan0,a,0,a.Length); b.UnlockBits(r); return a; }
  static void Set(Bitmap b,int[] a){ var r=b.LockBits(new Rectangle(0,0,b.Width,b.Height),ImageLockMode.WriteOnly,PixelFormat.Format32bppArgb); Marshal.Copy(a,0,r.Scan0,a.Length); b.UnlockBits(r); }
  static Bitmap Capa(Bitmap lam, Image img, float cx, float cy, float w, float h, float giro){
    Bitmap c=new Bitmap(lam.Width,lam.Height,PixelFormat.Format32bppArgb); using(Graphics g=Graphics.FromImage(c)){ g.InterpolationMode=InterpolationMode.HighQualityBicubic; g.PixelOffsetMode=PixelOffsetMode.HighQuality;
      g.TranslateTransform(cx,cy); g.RotateTransform(giro); g.DrawImage(img,-w/2,-h/2,w,h); } return c; }
  // Parche rectangular con borde difuminado lineal por cada lado (0 = sin difuminar)
  public static void Pega(Bitmap lam, string ruta, int x, int y, int w, int h, int fl, int ft, int fr, int fb){
    using(Image im=Image.FromFile(ruta)) using(Bitmap c=Capa(lam,im,x+w/2f,y+h/2f,w,h,0)){ int W=lam.Width; int[] a=Px(lam), p=Px(c);
      for(int yy=0;yy<h;yy++) for(int xx=0;xx<w;xx++){ double k=1;
        if(fl>0)k*=Math.Min(1.0,xx/(double)fl); if(fr>0)k*=Math.Min(1.0,(w-1-xx)/(double)fr); if(ft>0)k*=Math.Min(1.0,yy/(double)ft); if(fb>0)k*=Math.Min(1.0,(h-1-yy)/(double)fb);
        int i=(y+yy)*W+x+xx; int s=p[i], d=a[i];
        int r=(int)(((d>>16)&255)*(1-k)+((s>>16)&255)*k+.5), g=(int)(((d>>8)&255)*(1-k)+((s>>8)&255)*k+.5), b=(int)((d&255)*(1-k)+(s&255)*k+.5);
        a[i]=(255<<24)|(r<<16)|(g<<8)|b; }
      Set(lam,a); } }
  // Emblema dentro de una caja lado×lado (ajustado sin deformar). modo 0 = multiplicar (pintado sobre el escudo); 1 = silueta de color liso
  public static void Emblema(Bitmap lam, string ruta, float cx, float cy, float lado, float giro, int modo, double op, int cr, int cg, int cb){
    using(Image im=Image.FromFile(ruta)){ float e=Math.Min(lado/im.Width,lado/im.Height);
      using(Bitmap c=Capa(lam,im,cx,cy,im.Width*e,im.Height*e,giro)){ int[] a=Px(lam), p=Px(c);
        for(int i=0;i<a.Length;i++){ int s=p[i]; double al=((s>>24)&255)/255.0*op; if(al<=0)continue; int d=a[i];
          double dr=(d>>16)&255, dg=(d>>8)&255, db=d&255, r, g, b;
          if(modo==0){ r=dr*(1-al*(1-((s>>16)&255)/255.0)); g=dg*(1-al*(1-((s>>8)&255)/255.0)); b=db*(1-al*(1-(s&255)/255.0)); }
          else { r=dr*(1-al)+cr*al; g=dg*(1-al)+cg*al; b=db*(1-al)+cb*al; }
          a[i]=(255<<24)|((int)(r+.5)<<16)|((int)(g+.5)<<8)|(int)(b+.5); }
        Set(lam,a); } } }
}
"@
$p="$PWD\assets\pruebas\muro-"; $s="_flux.2-klein-4b_s11.jpg"; $e="$PWD\assets\borradores\maqueta-muro\img\e8.png"
if($Emblema -ne "candado"){ throw "Solo está preparado el PNG de «candado» (e8.png); para otro, pásalo antes por tinta-alfa.ps1" }
$src=[Drawing.Bitmap]::FromFile("${p}sala$s"); $lam=New-Object Drawing.Bitmap $src.Width,$src.Height,([Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g=[Drawing.Graphics]::FromImage($lam); $g.DrawImage($src,0,0,$src.Width,$src.Height); $g.Dispose(); $src.Dispose()
$gi=if($Gizq){"$PWD\$Gizq"}else{"${p}gizq-$Guardia$s"}; $gd=if($Gder){"$PWD\$Gder"}else{"${p}gder-$Guardia$s"}
[Muro]::Pega($lam,$gi,80,60,400,708,50,50,50,0)
[Muro]::Pega($lam,$gd,1312,60,400,708,50,50,50,0)
[Muro]::Pega($lam,"${p}oficial-$Oficial$s",616,96,560,420,50,50,50,40)
if($EmblemaEnEscudos){
[Muro]::Emblema($lam,$e,80+$Ei[0],60+$Ei[1],[math]::Round($Ei[2]*1.25),$Ei[3],0,0.9,0,0,0)
[Muro]::Emblema($lam,$e,1312+$Ed[0],60+$Ed[1],[math]::Round($Ed[2]*1.25),$Ed[3],0,0.9,0,0,0) }
[Muro]::Emblema($lam,$e,576,156,72,0,1,0.82,233,237,245)
[Muro]::Emblema($lam,$e,1176,156,72,0,1,0.82,233,237,245)
New-Item -ItemType Directory -Force (Split-Path "$PWD\$Out") | Out-Null
$enc=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}; $ep=New-Object Drawing.Imaging.EncoderParameters 1
$ep.Param[0]=New-Object Drawing.Imaging.EncoderParameter([Drawing.Imaging.Encoder]::Quality,[long]90)
$lam.Save("$PWD\$Out",$enc,$ep); $lam.Dispose(); "ok $Out $([math]::Round((Get-Item "$PWD\$Out").Length/1KB)) KB"
