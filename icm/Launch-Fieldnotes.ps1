$ErrorActionPreference = "Stop"
$serverPath = Join-Path $PSScriptRoot "serve-fieldnotes.ps1"

function Test-FieldnotesServer {
  param([int]$Port)
  $healthUrl = "http://127.0.0.1:$Port/__fieldnotes_health"
  try {
    $response = Invoke-WebRequest -Uri $healthUrl -UseBasicParsing -TimeoutSec 2
    return $response.StatusCode -eq 200 -and $response.Content -eq "fieldnotes-local-server"
  } catch {
    return $false
  }
}

$port = $null
foreach ($candidatePort in 8765..8799) {
  if (Test-FieldnotesServer -Port $candidatePort) {
    $port = $candidatePort
    break
  }
}

if ($null -eq $port) {
  foreach ($candidatePort in 8765..8799) {
    $probe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $candidatePort)
    try {
      $probe.Start()
      $probe.Stop()
      $port = $candidatePort
      break
    } catch {
      continue
    }
  }
}

if ($null -eq $port) {
  throw "Fieldnotes could not find a free local port between 8765 and 8799."
}

if (-not (Test-FieldnotesServer -Port $port)) {
  $powershellPath = Join-Path $PSHOME "powershell.exe"
  $arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$serverPath`" -Port $port"
  Start-Process -FilePath $powershellPath -ArgumentList $arguments -WindowStyle Hidden | Out-Null

  $serverReady = $false
  for ($attempt = 0; $attempt -lt 40; $attempt++) {
    if (Test-FieldnotesServer -Port $port) {
      $serverReady = $true
      break
    }
    Start-Sleep -Milliseconds 250
  }
  if (-not $serverReady) {
    throw "Fieldnotes could not start its local server on port $port. Try launching it again."
  }
}

$url = "http://127.0.0.1:$port/"
$edgeCandidates = @()
if (${env:ProgramFiles(x86)}) {
  $edgeCandidates += Join-Path ${env:ProgramFiles(x86)} "Microsoft\Edge\Application\msedge.exe"
}
if ($env:ProgramFiles) {
  $edgeCandidates += Join-Path $env:ProgramFiles "Microsoft\Edge\Application\msedge.exe"
}
if ($env:LOCALAPPDATA) {
  $edgeCandidates += Join-Path $env:LOCALAPPDATA "Microsoft\Edge\Application\msedge.exe"
}
$edgePath = $edgeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1

if ($edgePath) {
  Start-Process -FilePath $edgePath -ArgumentList $url
} else {
  Start-Process -FilePath $url
}
