param(
  [ValidateRange(1, 65535)]
  [int]$Port = 8765
)

$ErrorActionPreference = "Stop"
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$rootPrefix = $root.TrimEnd([System.IO.Path]::DirectorySeparatorChar) + [System.IO.Path]::DirectorySeparatorChar
$port = $Port
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
$encoding = [System.Text.Encoding]::ASCII
$lastRequest = Get-Date
$idleLimit = [TimeSpan]::FromHours(2)
$mimeTypes = @{
  ".css" = "text/css; charset=utf-8"
  ".html" = "text/html; charset=utf-8"
  ".ico" = "image/x-icon"
  ".js" = "text/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".png" = "image/png"
  ".svg" = "image/svg+xml"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
}

function Send-Response {
  param(
    [System.IO.Stream]$Stream,
    [int]$Status,
    [string]$StatusText,
    [string]$ContentType,
    [byte[]]$Body,
    [string]$ExtraHeaders = "",
    [bool]$IncludeBody = $true
  )

  $headers = "HTTP/1.1 $Status $StatusText`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nCache-Control: no-cache`r`nX-Content-Type-Options: nosniff`r`nConnection: close`r`n$ExtraHeaders`r`n"
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headers)
  $Stream.Write($headerBytes, 0, $headerBytes.Length)
  if ($IncludeBody -and $Body.Length -gt 0) {
    $Stream.Write($Body, 0, $Body.Length)
  }
}

try {
  $listener.Start()
} catch {
  Write-Error "Could not start the local Fieldnotes server on port $port. $_"
  exit 1
}

while ($true) {
  if (-not $listener.Pending()) {
    if ((Get-Date) - $lastRequest -gt $idleLimit) {
      break
    }
    Start-Sleep -Milliseconds 150
    continue
  }

  $client = $listener.AcceptTcpClient()
  $client.ReceiveTimeout = 5000
  $client.SendTimeout = 5000
  $stream = $client.GetStream()
  $reader = $null

  try {
    $reader = [System.IO.StreamReader]::new($stream, $encoding, $false, 1024, $true)
    $requestLine = $reader.ReadLine()
    if ([string]::IsNullOrWhiteSpace($requestLine)) {
      continue
    }
    while ($true) {
      $headerLine = $reader.ReadLine()
      if ([string]::IsNullOrEmpty($headerLine)) {
        break
      }
    }

    $lastRequest = Get-Date
    $requestParts = $requestLine.Split(" ")
    $method = $requestParts[0]
    if ($method -ne "GET" -and $method -ne "HEAD") {
      $body = $encoding.GetBytes("Method not allowed")
      Send-Response $stream 405 "Method Not Allowed" "text/plain; charset=utf-8" $body "" ($method -eq "GET")
      continue
    }

    $target = [System.Uri]::UnescapeDataString(($requestParts[1] -split "\?", 2)[0])
    if ($target -eq "/__fieldnotes_health") {
      $body = $encoding.GetBytes("fieldnotes-local-server")
      Send-Response $stream 200 "OK" "text/plain; charset=utf-8" $body "" ($method -eq "GET")
      continue
    }

    $relativePath = $target.TrimStart("/").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
    if ([string]::IsNullOrEmpty($relativePath)) {
      $relativePath = "index.html"
    }
    $filePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $relativePath))
    if (-not $filePath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
      $body = $encoding.GetBytes("Forbidden")
      Send-Response $stream 403 "Forbidden" "text/plain; charset=utf-8" $body "" ($method -eq "GET")
      continue
    }
    if (-not [System.IO.File]::Exists($filePath)) {
      $body = $encoding.GetBytes("Not found")
      Send-Response $stream 404 "Not Found" "text/plain; charset=utf-8" $body "" ($method -eq "GET")
      continue
    }

    $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
    $contentType = if ($mimeTypes.ContainsKey($extension)) { $mimeTypes[$extension] } else { "application/octet-stream" }
    $extraHeaders = if ($extension -eq ".js" -and [System.IO.Path]::GetFileName($filePath) -eq "service-worker.js") { "Service-Worker-Allowed: /`r`n" } else { "" }
    $body = [System.IO.File]::ReadAllBytes($filePath)
    Send-Response $stream 200 "OK" $contentType $body $extraHeaders ($method -eq "GET")
  } catch {
    Write-Warning "Local Fieldnotes request failed: $($_.Exception.Message)"
  } finally {
    if ($reader) {
      $reader.Dispose()
    }
    $stream.Dispose()
    $client.Dispose()
  }
}

$listener.Stop()
