# Pega capas (PNG con alfa, a escala 1:1) sobre la lámina y la guarda en JPEG. Uso: -Sala in.jpg -Out out.jpg -Spec "ruta.png,x,y;ruta2.png,x,y"
param($Sala,$Out,[string]$Spec)
Add-Type -AssemblyName System.Drawing
$b=[Drawing.Bitmap]::FromFile($Sala); $o=New-Object Drawing.Bitmap $b.Width,$b.Height; $g=[Drawing.Graphics]::FromImage($o); $g.DrawImage($b,0,0,$b.Width,$b.Height); $b.Dispose()
foreach($it in $Spec.Split(';')){ $p=$it.Split(','); $im=[Drawing.Bitmap]::FromFile($p[0]); $g.DrawImage($im,[int]$p[1],[int]$p[2],$im.Width,$im.Height); $im.Dispose() }
$enc=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|Where-Object{$_.MimeType -eq 'image/jpeg'}|Select-Object -First 1
$ep=New-Object Drawing.Imaging.EncoderParameters 1; $ep.Param[0]=New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality),([long]92)
$o.Save($Out,$enc,$ep)
