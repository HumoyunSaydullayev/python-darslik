# Saytni yangilaş: özgarişlarni GitHub'ga yuboradi, GitHub Pages avtomatik qayta joylaydi.
param([string]$Xabar = "Sayt yangilandi")

Set-Location $PSScriptRoot

# Brauzer eski fayllarni keşdan olmasligi uçun versiya belgisini yangilaymiz
$v = Get-Date -Format "yyyyMMddHHmm"
$html = Get-Content index.html -Raw -Encoding UTF8
$html = [regex]::Replace($html, '\?v=[0-9A-Za-z]+', "?v=$v")
[IO.File]::WriteAllText("$PSScriptRoot\index.html", $html, (New-Object Text.UTF8Encoding $false))

git add -A
git commit -m $Xabar
if ($?) { git push } else { Write-Host "Özgariş yöq — yuboriladigan narsa topilmadi." }
