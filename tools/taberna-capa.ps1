# Uso (ejemplo, ogro): powershell -ExecutionPolicy Bypass -File tools/taberna-capa.ps1 -Sala src\img\taberna\sala.jpg -Gen assets\pruebas\tab2-wak_flux.2-klein-4b_s11.jpg -Out src\img\taberna\banco-ogro.png -X 420 -Y 300 -S 448 -RX0 250 -RY0 180 -RX1 780 -RY1 860
# Rectángulos de búsqueda (en px del 1024): wak 250,180,780,860 · leg 380,320,700,840 · sau 180,180,760,900 · elfo 170,80,600,800 · orco 480,70,960,1000
# Imprime x y ancho alto de la capa en px de la lámina (van a SEATS de taberna.js). La capa sale al doble de resolución (-K 2).
# Extrae la figura que el modelo añadió a un recorte de la lámina: diferencia con el original, cierre, relleno de huecos y borde suave.
param($Sala,$Gen,$Out,[int]$X,[int]$Y,[int]$S,[int]$RX0,[int]$RY0,[int]$RX1,[int]$RY1,[int]$Thr=38,[int]$Dil=10,[int]$Ero=6,[int]$Fea=6,[int]$K=2)
Add-Type -AssemblyName System.Drawing
if (-not ("Capa" -as [type])) {
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Imaging; using System.Runtime.InteropServices; using System.Collections.Generic;
public static class Capa {
  static int[] Px(Bitmap b){ var r=b.LockBits(new Rectangle(0,0,b.Width,b.Height),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb); int[] a=new int[b.Width*b.Height]; Marshal.Copy(r.Scan0,a,0,a.Length); b.UnlockBits(r); return a; }
  static float[] Blur(float[] m,int w,int h,int r){ if(r<=0) return m; float[] t=new float[w*h], o=new float[w*h];
    for(int y=0;y<h;y++){ float s=0; int n=0; for(int x=-r;x<w+r;x++){ if(x+r<w&&x+r>=0){s+=m[y*w+x+r];n++;} if(x-r-1>=0){s-=m[y*w+x-r-1];n--;} if(x>=0&&x<w) t[y*w+x]=s/Math.Max(1,n);} }
    for(int x=0;x<w;x++){ float s=0; int n=0; for(int y=-r;y<h+r;y++){ if(y+r<h&&y+r>=0){s+=t[(y+r)*w+x];n++;} if(y-r-1>=0){s-=t[(y-r-1)*w+x];n--;} if(y>=0&&y<h) o[y*w+x]=s/Math.Max(1,n);} }
    return o; }
  static bool[] Morph(bool[] m,int w,int h,int r,bool dil){ float[] f=new float[w*h]; for(int i=0;i<f.Length;i++) f[i]=m[i]?1:0; f=Blur(f,w,h,r); bool[] o=new bool[w*h]; for(int i=0;i<o.Length;i++) o[i]=dil? f[i]>0.001f : f[i]>0.999f; return o; }
  public static string Run(Bitmap a, Bitmap b, string outp, int rx0,int ry0,int rx1,int ry1,int thr,int dil,int ero,int fea){
    int w=a.Width,h=a.Height; int[] A=Px(a),B=Px(b); float[] d=new float[w*h];
    float[][] ca=new float[3][], cb=new float[3][];
    for(int c=0;c<3;c++){ ca[c]=new float[w*h]; cb[c]=new float[w*h]; for(int i=0;i<w*h;i++){ ca[c][i]=(A[i]>>(8*c))&255; cb[c][i]=(B[i]>>(8*c))&255; } ca[c]=Blur(ca[c],w,h,2); cb[c]=Blur(cb[c],w,h,2); }
    double tot=0; for(int i=0;i<w*h;i++){ float m=0; for(int c=0;c<3;c++) m=Math.Max(m,Math.Abs(ca[c][i]-cb[c][i])); d[i]=m; tot+=m; }
    bool[] k=new bool[w*h]; for(int y=0;y<h;y++) for(int x=0;x<w;x++){ int i=y*w+x; k[i]= x>=rx0&&x<rx1&&y>=ry0&&y<ry1 && d[i]>thr; }
    k=Morph(k,w,h,dil,true); k=Morph(k,w,h,ero,false);
    // quedarse con la mancha mayor
    int[] lab=new int[w*h]; int best=0,bestN=0,cur=0; var q=new Queue<int>();
    for(int i=0;i<w*h;i++) if(k[i]&&lab[i]==0){ cur++; int n=0; lab[i]=cur; q.Enqueue(i); while(q.Count>0){ int p=q.Dequeue(); n++; int px=p%w,py=p/w; int[] nb={p-1,p+1,p-w,p+w}; for(int j=0;j<4;j++){ int z=nb[j]; if(z<0||z>=w*h) continue; if(j<2 && z/w!=py) continue; if(k[z]&&lab[z]==0){lab[z]=cur;q.Enqueue(z);} } } if(n>bestN){bestN=n;best=cur;} }
    var sz=new int[cur+1]; for(int i=0;i<w*h;i++) sz[lab[i]]++; for(int i=0;i<w*h;i++) k[i]= lab[i]>0 && sz[lab[i]]>bestN*0.04;
    // rellenar huecos
    bool[] ext=new bool[w*h]; for(int i=0;i<w*h;i++){ int x=i%w,y=i/w; if((x==0||y==0||x==w-1||y==h-1)&&!k[i]){ext[i]=true;q.Enqueue(i);} }
    while(q.Count>0){ int p=q.Dequeue(); int py=p/w; int[] nb={p-1,p+1,p-w,p+w}; for(int j=0;j<4;j++){ int z=nb[j]; if(z<0||z>=w*h) continue; if(j<2&&z/w!=py) continue; if(!k[z]&&!ext[z]){ext[z]=true;q.Enqueue(z);} } }
    float[] al=new float[w*h]; for(int i=0;i<w*h;i++) al[i]=ext[i]?0:1; al=Blur(al,w,h,fea);
    int x0=w,y0=h,x1=-1,y1=-1; for(int i=0;i<w*h;i++) if(al[i]>0.02f){int x=i%w,y=i/w; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y;}
    int W=x1-x0+1,H=y1-y0+1; var o=new Bitmap(W,H,PixelFormat.Format32bppArgb); var r2=o.LockBits(new Rectangle(0,0,W,H),ImageLockMode.WriteOnly,PixelFormat.Format32bppArgb); int[] O=new int[W*H];
    for(int y=0;y<H;y++) for(int x=0;x<W;x++){ int i=(y+y0)*w+x+x0; int aa=(int)Math.Round(Math.Min(1,al[i])*255); O[y*W+x]=(aa<<24)|(B[i]&0xFFFFFF); }
    Marshal.Copy(O,0,r2.Scan0,O.Length); o.UnlockBits(r2); o.Save(outp,ImageFormat.Png);
    return x0+" "+y0+" "+W+" "+H+" meanDiff="+(tot/(w*h)).ToString("F1"); }
}
"@
}
$sala=[Drawing.Bitmap]::FromFile($Sala); $SS=$S*$K; $a=New-Object Drawing.Bitmap $SS,$SS,([Drawing.Imaging.PixelFormat]::Format32bppArgb); $g=[Drawing.Graphics]::FromImage($a); $g.InterpolationMode='HighQualityBicubic'; $g.PixelOffsetMode='HighQuality'; $g.DrawImage($sala,[Drawing.Rectangle]::new(0,0,$SS,$SS),[Drawing.Rectangle]::new($X,$Y,$S,$S),[Drawing.GraphicsUnit]::Pixel); $g.Dispose()
$gen=[Drawing.Bitmap]::FromFile($Gen); $b=New-Object Drawing.Bitmap $SS,$SS,([Drawing.Imaging.PixelFormat]::Format32bppArgb); $g=[Drawing.Graphics]::FromImage($b); $g.InterpolationMode='HighQualityBicubic'; $g.PixelOffsetMode='HighQuality'; $g.DrawImage($gen,0,0,$SS,$SS); $g.Dispose()
$fr=$SS/1024.0
$r=[Capa]::Run($a,$b,$Out,[int]($RX0*$fr),[int]($RY0*$fr),[int]($RX1*$fr),[int]($RY1*$fr),$Thr,$Dil,$Ero,$Fea)
$p=$r.Split(' '); "{0} {1} {2} {3} {4}" -f [math]::Round($X+[int]$p[0]/$K,1),[math]::Round($Y+[int]$p[1]/$K,1),([int]$p[2]/$K),([int]$p[3]/$K),$p[4]
