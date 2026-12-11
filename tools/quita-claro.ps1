# Quita lo claro que queda pegado por fuera de un dibujo ya recortado en PNG transparente (2026-12-11, Nacho: «que solo aparezca el libro»):
# el halo amarillo de una vela, una aguada pálida... Rellena desde lo transparente todo lo que tenga los tres canales por encima de -Min
# (o sea, claro, de cualquier color) y no pase la tinta. Lo de dentro del dibujo, rodeado de tinta, no se toca. Suaviza el borde 1 px.
# Uso: powershell -ExecutionPolicy Bypass -File tools\quita-claro.ps1 -In a.png -Out b.png [-Min 170]
param([string]$In,[string]$Out,[int]$Min=170)
Add-Type -AssemblyName System.Drawing
if (-not ("Claro" -as [type])) {
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Imaging; using System.Collections.Generic; using System.Runtime.InteropServices;
public static class Claro {
  public static void Run(string inp, string outp, int min) {
    Bitmap b = new Bitmap(inp); int w=b.Width,h=b.Height;
    BitmapData d=b.LockBits(new Rectangle(0,0,w,h),ImageLockMode.ReadWrite,PixelFormat.Format32bppArgb);
    int[] px=new int[w*h]; Marshal.Copy(d.Scan0,px,0,w*h);
    Func<int,bool> fuera=(i)=>{int c=px[i];int a=(c>>24)&255,r=(c>>16)&255,g=(c>>8)&255,bl=c&255;return a<16||(r>=min&&g>=min&&bl>=min);};
    bool[] q=new bool[w*h]; Queue<int> Q=new Queue<int>();
    for(int x=0;x<w;x++){Q.Enqueue(x);Q.Enqueue((h-1)*w+x);} for(int y=0;y<h;y++){Q.Enqueue(y*w);Q.Enqueue(y*w+w-1);}
    while(Q.Count>0){int p=Q.Dequeue();if(q[p]||!fuera(p))continue;q[p]=true;int x=p%w,y=p/w;
      if(x>0)Q.Enqueue(p-1);if(x<w-1)Q.Enqueue(p+1);if(y>0)Q.Enqueue(p-w);if(y<h-1)Q.Enqueue(p+w);}
    int[] o=(int[])px.Clone();
    for(int p=0;p<w*h;p++){ if(q[p]){o[p]=0;continue;} int x=p%w,y=p/w,n=0;
      if(x>0&&q[p-1])n++; if(x<w-1&&q[p+1])n++; if(y>0&&q[p-w])n++; if(y<h-1&&q[p+w])n++;
      if(n>0){int a=(px[p]>>24)&255; a=a*(4-n)/4; o[p]=(a<<24)|(px[p]&0xFFFFFF);} }
    Marshal.Copy(o,0,d.Scan0,w*h); b.UnlockBits(d); b.Save(outp,ImageFormat.Png); b.Dispose();
  }
}
"@
}
[Claro]::Run((Resolve-Path $In).Path,(Join-Path (Get-Location) $Out),$Min)
