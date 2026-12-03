# Recorta un objeto pintado sobre fondo NEGRO liso (2026-12-03, papeles del tablón del Filo) y lo guarda como PNG transparente.
# A diferencia de tinta-alfa.ps1 -Modo negro, no vuelve translúcidas las manchas oscuras de dentro: rellena desde el borde de la
# imagen todo lo que sea casi negro (máx. canal < -Umbral) y solo eso queda transparente. Después come -Come px del contorno
# (quita el halo oscuro) y suaviza el borde 1 px. Recorta al contenido y limita el lado mayor a -Max.
# Uso: powershell -ExecutionPolicy Bypass -File tools\papel-recorte.ps1 -In a.jpg -Out b.png [-Umbral 46] [-Come 2] [-Max 760]
param([string]$In,[string]$Out,[int]$Umbral=46,[int]$Come=2,[int]$Max=760,[switch]$Entero)   # -Entero: no recorta al contenido (para superponer 1:1 sobre otra imagen)
Add-Type -AssemblyName System.Drawing
if (-not ("PapelRec" -as [type])) {
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Collections.Generic; using System.Drawing; using System.Drawing.Imaging; using System.Runtime.InteropServices;
public static class PapelRec {
  public static Bitmap Run(Bitmap src,int um,int come,out Rectangle box){ int w=src.Width,h=src.Height;
    var r=src.LockBits(new Rectangle(0,0,w,h),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb); int[] a=new int[w*h]; Marshal.Copy(r.Scan0,a,0,a.Length); src.UnlockBits(r);
    bool[] f=new bool[w*h]; var q=new Queue<int>();
    Action<int> push=i=>{ if(f[i])return; int p=a[i]; int m=Math.Max((p>>16)&255,Math.Max((p>>8)&255,p&255)); if(m<um){f[i]=true;q.Enqueue(i);} };
    for(int x=0;x<w;x++){push(x);push((h-1)*w+x);} for(int y=0;y<h;y++){push(y*w);push(y*w+w-1);}
    while(q.Count>0){ int i=q.Dequeue(); int x=i%w,y=i/w; if(x>0)push(i-1); if(x<w-1)push(i+1); if(y>0)push(i-w); if(y<h-1)push(i+w); }
    for(int k=0;k<come;k++){ bool[] n=(bool[])f.Clone(); for(int y=1;y<h-1;y++)for(int x=1;x<w-1;x++){int i=y*w+x; if(!f[i]&&(f[i-1]||f[i+1]||f[i-w]||f[i+w]))n[i]=true;} f=n; }
    int x0=w,y0=h,x1=-1,y1=-1;
    for(int y=0;y<h;y++)for(int x=0;x<w;x++){ int i=y*w+x; int al=255;
      if(f[i])al=0; else { int c=0; if(x>0&&f[i-1])c++; if(x<w-1&&f[i+1])c++; if(y>0&&f[i-w])c++; if(y<h-1&&f[i+w])c++; if(c>0)al=c>1?90:170; }
      if(al>0){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
      a[i]=(al<<24)|(al==0?0:(a[i]&0x00FFFFFF)); }
    Bitmap o=new Bitmap(w,h,PixelFormat.Format32bppArgb); var r2=o.LockBits(new Rectangle(0,0,w,h),ImageLockMode.WriteOnly,PixelFormat.Format32bppArgb); Marshal.Copy(a,0,r2.Scan0,a.Length); o.UnlockBits(r2);
    box=x1<0?new Rectangle(0,0,w,h):new Rectangle(x0,y0,x1-x0+1,y1-y0+1); return o; }
}
"@
}
$raw=[Drawing.Bitmap]::FromFile((Resolve-Path $In)); $src=New-Object Drawing.Bitmap $raw.Width,$raw.Height,([Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g=[Drawing.Graphics]::FromImage($src); $g.DrawImage($raw,0,0,$raw.Width,$raw.Height); $g.Dispose(); $raw.Dispose()
$box=New-Object Drawing.Rectangle; $o=[PapelRec]::Run($src,$Umbral,$Come,[ref]$box); if($Entero){$box=[Drawing.Rectangle]::new(0,0,$src.Width,$src.Height)}
$s=[math]::Min([double]1,[double]$Max/[math]::Max($box.Width,$box.Height)); $W=[int]($box.Width*$s); $H=[int]($box.Height*$s)
$fin=New-Object Drawing.Bitmap $W,$H,([Drawing.Imaging.PixelFormat]::Format32bppArgb); $g=[Drawing.Graphics]::FromImage($fin); $g.InterpolationMode='HighQualityBicubic'; $g.PixelOffsetMode='HighQuality'
$g.DrawImage($o,[Drawing.Rectangle]::new(0,0,$W,$H),$box,[Drawing.GraphicsUnit]::Pixel); $g.Dispose()
$dst=if([IO.Path]::IsPathRooted($Out)){$Out}else{Join-Path (Get-Location) $Out}; $fin.Save($dst,[Drawing.Imaging.ImageFormat]::Png)
"ok $Out ${W}x${H} $([math]::Round((Get-Item $dst).Length/1KB)) KB"
