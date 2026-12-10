# فحص موقع سكن قبل الرفع
# بيتأكد إن:
#  1) كل لينك درايف في الموقع بيفتح لأي حد (مش محتاج تسجيل دخول)
#  2) مفيش لينك كان موجود في النسخة المرفوعة واختفى من غير قصد
# التشغيل:  powershell -ExecutionPolicy Bypass -File tools\check-site.ps1
param([switch]$SkipOnline)

$ErrorActionPreference = 'Continue'
$root = Split-Path $PSScriptRoot -Parent
Set-Location $root
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
$enc = New-Object System.Text.UTF8Encoding($false)
$files = @('site-data.js','index.html','sales.html','catalog.html','handover-steps.html')
$rx = "(?:drive\.google\.com/(?:file/d/|drive/folders/|open\?id=)|D\+')([A-Za-z0-9_-]{20,})"

function Get-DriveIds([string]$text) { [regex]::Matches($text, $rx) | ForEach-Object { $_.Groups[1].Value } }

# --- links now
$now = @{}; $folders = @{}
foreach ($f in $files) {
  if (-not (Test-Path $f)) { continue }
  $txt = [IO.File]::ReadAllText((Resolve-Path $f), $enc)
  foreach ($id in Get-DriveIds $txt) { $now[$id] = $f }
  foreach ($m in [regex]::Matches($txt, 'drive/folders/([A-Za-z0-9_-]{20,})')) { $folders[$m.Groups[1].Value] = $true }
}

# --- links in the version that is live on GitHub
git fetch --quiet origin 2>$null
$before = @{}
foreach ($f in $files) {
  $old = git show "origin/main:$f" 2>$null
  if ($LASTEXITCODE -eq 0 -and $old) { foreach ($id in Get-DriveIds ($old -join "`n")) { $before[$id] = $f } }
}

$problems = 0
"=== لينكات اتشالت مقارنة بالنسخة المرفوعة ==="
$removed = $before.Keys | Where-Object { -not $now.ContainsKey($_) }
if ($removed) { foreach ($id in $removed) { "  [اتشال] $id  (كان في $($before[$id]))"; $problems++ } } else { "  مفيش ✓" }

"=== لينكات جديدة ==="
$added = $now.Keys | Where-Object { -not $before.ContainsKey($_) }
if ($added) { foreach ($id in $added) { "  [جديد] $id  (في $($now[$id]))" } } else { "  مفيش" }

# --- required data present
"=== بيانات site-data.js ==="
$data = [IO.File]::ReadAllText((Resolve-Path 'site-data.js'), $enc)
foreach ($size in '30','60','82','90') {
  if ($data -notmatch "'$size'\s*:\s*\{") { "  [ناقص] مساحة $size"; $problems++ }
}
$priceCount = ([regex]::Matches($data, 'price:\s*\{\s*fin:\s*\d+,\s*fur:\s*\d+,\s*app:\s*\d+\s*\}')).Count
if ($priceCount -lt 4) { "  [مشكلة] لقيت $priceCount أسعار بس (المفروض 4 على الأقل)"; $problems++ } else { "  الأسعار موجودة ($priceCount) ✓" }
$broCount = ([regex]::Matches($data, '(fin|fur|full|app):\s*''https://drive\.google\.com/file/d/[A-Za-z0-9_-]{20,}/view''')).Count
if ($broCount -lt 16) { "  [مشكلة] لقيت $broCount بروشور بس (المفروض 16 على الأقل)"; $problems++ } else { "  البروشورات موجودة ($broCount) ✓" }

# --- every Drive link opens publicly
if (-not $SkipOnline) {
  "=== كل لينك بيفتح لأي حد؟ ==="
  foreach ($id in ($now.Keys | Sort-Object)) {
    $url = if ($folders.ContainsKey($id)) { "https://drive.google.com/drive/folders/$id" } else { "https://drive.google.com/file/d/$id/view" }
    try {
      $r = Invoke-WebRequest $url -UseBasicParsing -MaximumRedirection 5 -TimeoutSec 30
      $final = $r.BaseResponse.ResponseUri.AbsoluteUri
      if ($final -match 'accounts\.google\.com|ServiceLogin') { "  [مقفول] $url"; $problems++ }
      else { "  ✓ $id" }
    } catch {
      $code = $_.Exception.Response.StatusCode.value__
      "  [مش بيفتح $code] $url"; $problems++
    }
  }
}

""
if ($problems -eq 0) { "النتيجة: كله تمام ✓ — آمن للرفع"; exit 0 }
else { "النتيجة: فيه $problems مشكلة ✗ — متترفعش قبل ما تتحل"; exit 1 }
