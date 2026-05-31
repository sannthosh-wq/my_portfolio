Add-Type -AssemblyName System.Drawing

function New-Canvas($width, $height) {
  $bitmap = New-Object System.Drawing.Bitmap($width, $height)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  return @{ Bitmap = $bitmap; Graphics = $graphics }
}

function New-Brush($color) {
  return New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml($color))
}

function New-Pen($color, $width) {
  return New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml($color), $width)
}

function Save-Jpeg($bitmap, $path, $quality) {
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
  $params = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [int64]$quality)
  $bitmap.Save($path, $codec, $params)
}

$images = Join-Path $PSScriptRoot "..\assets\images"
New-Item -ItemType Directory -Force -Path $images | Out-Null

$hero = New-Canvas 1600 900
$g = $hero.Graphics
$rect = New-Object System.Drawing.Rectangle(0, 0, 1600, 900)
$grad = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.ColorTranslator]::FromHtml("#070B14"), [System.Drawing.ColorTranslator]::FromHtml("#23092C"), 35)
$g.FillRectangle($grad, $rect)
$cyan = New-Brush "#154E6B"
$pink = New-Brush "#5B1758"
$violet = New-Brush "#27205F"
$g.FillEllipse($cyan, 120, 40, 530, 530)
$g.FillEllipse($pink, 1020, 80, 470, 470)
$g.FillEllipse($violet, 690, 570, 520, 300)
$gridPen = New-Pen "#21314C" 1
for ($x = 0; $x -lt 1600; $x += 80) { $g.DrawLine($gridPen, $x, 0, $x, 900) }
for ($y = 0; $y -lt 900; $y += 80) { $g.DrawLine($gridPen, 0, $y, 1600, $y) }
Save-Jpeg $hero.Bitmap (Join-Path $images "hero-bg.jpg") 90
$hero.Graphics.Dispose(); $hero.Bitmap.Dispose()

$profile = New-Canvas 900 980
$g = $profile.Graphics
$rect = New-Object System.Drawing.Rectangle(0, 0, 900, 980)
$grad = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.ColorTranslator]::FromHtml("#07111D"), [System.Drawing.ColorTranslator]::FromHtml("#25092C"), 45)
$g.FillRectangle($grad, $rect)
$g.FillEllipse((New-Brush "#112D45"), 65, 105, 770, 620)
$g.DrawEllipse((New-Pen "#00D4FF" 8), 310, 180, 280, 280)
$g.FillEllipse((New-Brush "#D8E6FF"), 372, 242, 156, 156)
$g.FillPie((New-Brush "#07111D"), 342, 210, 220, 150, 180, 180)
$g.FillEllipse((New-Brush "#D8E6FF"), 285, 500, 330, 240)
$g.FillRectangle((New-Brush "#0E172A"), 210, 700, 480, 130)
$font = New-Object System.Drawing.Font("Arial", 32, [System.Drawing.FontStyle]::Bold)
$fmt = New-Object System.Drawing.StringFormat
$fmt.Alignment = [System.Drawing.StringAlignment]::Center
$g.DrawString("SANTHOSH B", $font, (New-Brush "#00D4FF"), (New-Object System.Drawing.RectangleF(0, 760, 900, 70)), $fmt)
Save-Jpeg $profile.Bitmap (Join-Path $images "profile.jpg") 92
$profile.Graphics.Dispose(); $profile.Bitmap.Dispose()

$project = New-Canvas 1280 820
$g = $project.Graphics
$rect = New-Object System.Drawing.Rectangle(0, 0, 1280, 820)
$g.FillRectangle((New-Brush "#070B14"), $rect)
$g.FillEllipse((New-Brush "#123852"), -80, -120, 560, 420)
$g.FillEllipse((New-Brush "#411852"), 890, -80, 500, 420)
$g.FillRectangle((New-Brush "#0D1424"), 92, 86, 1096, 648)
$g.DrawRectangle((New-Pen "#38445E" 2), 92, 86, 1096, 648)
$g.FillRectangle((New-Brush "#192238"), 92, 86, 1096, 70)
$g.FillRectangle((New-Brush "#162237"), 132, 202, 234, 474)
$g.FillRectangle((New-Brush "#17263E"), 404, 202, 704, 132)
$g.FillRectangle((New-Brush "#162237"), 404, 370, 330, 306)
$g.FillRectangle((New-Brush "#162237"), 778, 370, 330, 306)
$titleFont = New-Object System.Drawing.Font("Arial", 34, [System.Drawing.FontStyle]::Bold)
$bodyFont = New-Object System.Drawing.Font("Arial", 20, [System.Drawing.FontStyle]::Regular)
$g.DrawString("Management Overview", $titleFont, (New-Brush "#F7FBFF"), 432, 244)
$g.DrawString("Employee lifecycle dashboard", $bodyFont, (New-Brush "#AAB7D4"), 432, 294)
$barPen = New-Pen "#00D4FF" 13
$g.DrawLine($barPen, 448, 602, 448, 492)
$g.DrawLine($barPen, 518, 602, 518, 438)
$g.DrawLine($barPen, 588, 602, 588, 530)
$g.DrawLine($barPen, 658, 602, 658, 466)
$g.DrawEllipse((New-Pen "#26324A" 28), 851, 430, 184, 184)
$g.DrawArc((New-Pen "#FF00EA" 28), 851, 430, 184, 184, -90, 240)
$g.DrawString("92%", $titleFont, (New-Brush "#00D4FF"), 902, 500)
$project.Bitmap.Save((Join-Path $images "project-preview.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$project.Graphics.Dispose(); $project.Bitmap.Dispose()
