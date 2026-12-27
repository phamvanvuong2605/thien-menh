# May chu cuc bo cho Thien Menh. Chi nghe tren may nay (127.0.0.1), khong can cai dat them gi.
param([int]$Port = 4427, [switch]$NoOpen)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = [IO.Path]::GetFullPath((Join-Path $here 'dist'))
$mime = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'
  '.webp'='image/webp'; '.png'='image/png'; '.svg'='image/svg+xml'; '.woff2'='font/woff2' }
$url = "http://localhost:$Port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
try { $listener.Start() }
catch {
  # Cong da co: rat co the cua so truoc van dang mo. Giu nguyen cong vi ban luu gan voi dia chi nay.
  Write-Host "Cong $Port dang duoc dung. Neu Thien Menh da mo san, chi can vao $url"
  if (-not $NoOpen) { Start-Process $url }
  exit 2
}
Write-Host "Thien Menh dang chay tai $url"
Write-Host 'Dong cua so nay de tat.'
if (-not $NoOpen) { try { Start-Process $url } catch { Write-Host "Hay tu mo trinh duyet va vao $url" } }
while ($listener.IsListening) {
  $context = $listener.GetContext()
  $response = $context.Response
  try {
    $path = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath)
    if ($path -eq '/') { $path = '/index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path.TrimStart('/')))
    $type = $mime[[IO.Path]::GetExtension($file).ToLowerInvariant()]
    if ($file.StartsWith($root + [IO.Path]::DirectorySeparatorChar) -and $type -and (Test-Path -LiteralPath $file -PathType Leaf)) {
      $bytes = [IO.File]::ReadAllBytes($file)
      $response.ContentType = $type
      $response.Headers['Cache-Control'] = 'no-cache'
      $response.ContentLength64 = $bytes.Length
      if ($context.Request.HttpMethod -ne 'HEAD') { $response.OutputStream.Write($bytes, 0, $bytes.Length) }
    } else { $response.StatusCode = 404 }
  } catch { }
  finally { try { $response.Close() } catch { } }
}
