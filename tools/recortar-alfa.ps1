# Recorta un PNG con transparencia a la caja de sus píxeles visibles (alfa > 8), con un margen. Uso: -In a.png -Out b.png [-M 6]
param($In,$Out,[int]$M=6)
Add-Type -AssemblyName System.Drawing
$b=[Drawing.Bitmap]::FromFile((Resolve-Path $In)); $r=$b.LockBits([Drawing.Rectangle]::new(0,0,$b.Width,$b.Height),'ReadOnly','Format32bppArgb')
$n=$b.Width*$b.Height; $a=New-Object int[] $n; [Runtime.InteropServices.Marshal]::Copy([IntPtr]$r.Scan0,[int[]]$a,[int]0,[int]$n); $b.UnlockBits($r)
$x0=$b.Width;$y0=$b.Height;$x1=0;$y1=0
for($y=0;$y -lt $b.Height;$y+=2){ $o=$y*$b.Width; for($x=0;$x -lt $b.Width;$x+=2){ if((($a[$o+$x] -shr 24) -band 255) -gt 8){ if($x -lt $x0){$x0=$x}; if($x -gt $x1){$x1=$x}; if($y -lt $y0){$y0=$y}; if($y -gt $y1){$y1=$y} } } }
$x0=[math]::Max(0,$x0-$M);$y0=[math]::Max(0,$y0-$M);$x1=[math]::Min($b.Width-1,$x1+$M);$y1=[math]::Min($b.Height-1,$y1+$M)
$c=$b.Clone([Drawing.Rectangle]::new($x0,$y0,$x1-$x0+1,$y1-$y0+1),'Format32bppArgb'); $b.Dispose()
$c.Save((Join-Path (Get-Location) $Out),[Drawing.Imaging.ImageFormat]::Png); "$Out $($c.Width)x$($c.Height)"; $c.Dispose()
