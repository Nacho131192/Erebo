# Lámina final de El Filo (2026-12-03, elección de Nacho sobre la maqueta): lámina I (escalera s11) + la Voz «ogro» (s23),
# y RECORTE del borde blanco del papel (Nacho: «abajo se ve un poquito de blanco»): se queda [56,24,1640,703] y se lleva a 1792×768.
# También copia el tablón elegido («en el muro, con farol») a src\img\filo\tablon.jpg.
# Uso (desde Erebo): powershell -ExecutionPolicy Bypass -File tools\filo-montaje.ps1
# OJO: las zonas de filo.js están medidas sobre la lámina ya recortada (x' = (x-56)·1,0927 ; y' = (y-24)·1,0927).
param([string]$Voz="assets\pruebas\filo-voz-ogro_flux.2-klein-4b_s23.jpg",[string]$Out="src\img\filo\sala.jpg",
      [int[]]$Rec=@(56,24,1640,703),[int]$F=50)
Add-Type -AssemblyName System.Drawing
$src=[Drawing.Bitmap]::FromFile("$PWD\assets\pruebas\filo-escalera_flux.2-klein-4b_s11.jpg")
$lam=New-Object Drawing.Bitmap $src.Width,$src.Height,([Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g=[Drawing.Graphics]::FromImage($lam); $g.DrawImage($src,0,0,$src.Width,$src.Height); $src.Dispose()
# parche de la Voz en [770,100,500,667], difuminado a izquierda, arriba y derecha (abajo no: llega al borde)
$X=770;$Y=100;$W=500;$H=667
$gi=[Drawing.Bitmap]::FromFile("$PWD\$Voz")
$p=New-Object Drawing.Bitmap $W,$H,([Drawing.Imaging.PixelFormat]::Format32bppArgb); $gp=[Drawing.Graphics]::FromImage($p); $gp.InterpolationMode='HighQualityBicubic'
$gp.DrawImage($gi,[Drawing.Rectangle]::new(0,0,$W,$H)); $gp.Dispose(); $gi.Dispose()
$r=$p.LockBits([Drawing.Rectangle]::new(0,0,$W,$H),'ReadWrite','Format32bppArgb'); $n=$W*$H; $a=New-Object int[] $n
[Runtime.InteropServices.Marshal]::Copy($r.Scan0,$a,0,$n)
for($yy=0;$yy -lt $H;$yy++){ for($xx=0;$xx -lt $W;$xx++){ $d=[math]::Min([math]::Min($xx,$W-1-$xx),$yy)
  $al=[math]::Min(1.0,$d/[double]$F); $i=$yy*$W+$xx; $a[$i]=($a[$i] -band 0x00FFFFFF) -bor ([int]([math]::Round($al*255)) -shl 24) } }
[Runtime.InteropServices.Marshal]::Copy($a,0,$r.Scan0,$n); $p.UnlockBits($r)
$g.DrawImage($p,$X,$Y,$W,$H); $g.Dispose(); $p.Dispose()
# recorte del borde blanco y vuelta a 1792×768
$o=New-Object Drawing.Bitmap 1792,768; $g=[Drawing.Graphics]::FromImage($o); $g.InterpolationMode='HighQualityBicubic'; $g.PixelOffsetMode='HighQuality'
$g.DrawImage($lam,[Drawing.Rectangle]::new(0,0,1792,768),$Rec[0],$Rec[1],$Rec[2],$Rec[3],[Drawing.GraphicsUnit]::Pixel); $g.Dispose(); $lam.Dispose()
$enc=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}; $ep=New-Object Drawing.Imaging.EncoderParameters 1; $ep.Param[0]=New-Object Drawing.Imaging.EncoderParameter([Drawing.Imaging.Encoder]::Quality,[long]86)
New-Item -ItemType Directory -Force (Split-Path "$PWD\$Out") | Out-Null
$o.Save("$PWD\$Out",$enc,$ep); $o.Dispose(); "ok $Out"
# tablón (1536×960): se recorta 12 px por lado por si asoma papel
$t=[Drawing.Bitmap]::FromFile("$PWD\assets\pruebas\filo-tablon-piedra_flux.2-klein-4b_s11.jpg")
$o=New-Object Drawing.Bitmap 1536,960; $g=[Drawing.Graphics]::FromImage($o); $g.InterpolationMode='HighQualityBicubic'
$g.DrawImage($t,[Drawing.Rectangle]::new(0,0,1536,960),16,10,$t.Width-32,$t.Height-20,[Drawing.GraphicsUnit]::Pixel); $g.Dispose(); $t.Dispose()
$o.Save("$PWD\src\img\filo\tablon.jpg",$enc,$ep); $o.Dispose(); "ok src\img\filo\tablon.jpg"
