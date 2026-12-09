# Quita el halo o la sombra clara (gris o blanca, sin color) que queda alrededor de un dibujo ya recortado en PNG transparente
# (2026-12-09, Nacho: la sombra blanca de abajo de img/tienda/hoja.png). Rellena desde lo transparente todo lo que sea claro y gris
# (brillo >= -Brillo y diferencia entre canales <= -Gris) o casi transparente; el papel, con su color cálido, para el relleno.
# -Salva x0,y0,x1,y1: zona que no se toca (el clavo de la hoja, que es gris). Después suaviza el borde 1 px.
# Uso: powershell -ExecutionPolicy Bypass -File tools\quita-halo.ps1 -In a.png -Out b.png [-Gris 24] [-Brillo 120] [-Salva "280,0,380,110"]
param([string]$In,[string]$Out,[int]$Gris=24,[int]$Brillo=120,[string]$Salva="")
Add-Type -AssemblyName System.Drawing
if (-not ("QuitaHalo" -as [type])) {
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Collections.Generic; using System.Drawing; using System.Drawing.Imaging; using System.Runtime.InteropServices;
public static class QuitaHalo {
  public static int Run(Bitmap b,int gris,int bri,int sx0,int sy0,int sx1,int sy1){ int w=b.Width,h=b.Height;
    var r=b.LockBits(new Rectangle(0,0,w,h),ImageLockMode.ReadWrite,PixelFormat.Format32bppArgb); int[] a=new int[w*h]; Marshal.Copy(r.Scan0,a,0,a.Length);
    bool[] f=new bool[w*h]; var q=new Queue<int>(); int n=0;
    Func<int,bool> halo=i=>{ int p=a[i],al=(p>>24)&255; if(al<40)return true; int R=(p>>16)&255,G=(p>>8)&255,B=p&255;
      int mx=Math.Max(R,Math.Max(G,B)),mn=Math.Min(R,Math.Min(G,B)); return mx>=bri&&mx-mn<=gris; };
    Func<int,bool> salva=i=>{ int x=i%w,y=i/w; return x>=sx0&&x<=sx1&&y>=sy0&&y<=sy1; };
    for(int i=0;i<w*h;i++) if(((a[i]>>24)&255)<40){f[i]=true;q.Enqueue(i);}
    while(q.Count>0){ int i=q.Dequeue(); int x=i%w,y=i/w;
      foreach(int j in new int[]{x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1}){ if(j<0||f[j]||salva(j))continue; if(halo(j)){f[j]=true;q.Enqueue(j);n++;} } }
    for(int i=0;i<w*h;i++){ if(f[i]){a[i]=0;continue;} int x=i%w,y=i/w,c=0;
      if(x>0&&f[i-1])c++; if(x<w-1&&f[i+1])c++; if(y>0&&f[i-w])c++; if(y<h-1&&f[i+w])c++;
      if(c>0){ int al=(a[i]>>24)&255; al=Math.Min(al,c>1?110:190); a[i]=(al<<24)|(a[i]&0x00FFFFFF); } }
    Marshal.Copy(a,0,r.Scan0,a.Length); b.UnlockBits(r); return n; }
}
"@
}
$raw=[Drawing.Bitmap]::FromFile((Resolve-Path $In)); $b=New-Object Drawing.Bitmap $raw.Width,$raw.Height,([Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g=[Drawing.Graphics]::FromImage($b); $g.DrawImage($raw,0,0,$raw.Width,$raw.Height); $g.Dispose(); $raw.Dispose()
$s=@(-1,-1,-2,-2); if($Salva){ $s=$Salva.Split(",")|ForEach-Object{[int]$_} }
$n=[QuitaHalo]::Run($b,$Gris,$Brillo,$s[0],$s[1],$s[2],$s[3])
$b.Save($Out,[Drawing.Imaging.ImageFormat]::Png); $b.Dispose()
"Quitados $n px de halo -> $Out"
