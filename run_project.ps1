# ==============================================================================
# QUIZ HOST TSUNN - POWERSHELL RUNNER (SYNC, SERVER & NGROK TUNNEL)
# ==============================================================================
param(
    [int]$Port = 0,
    [switch]$NoTunnel,
    [switch]$RunTest,
    [switch]$Dev
)

$ErrorActionPreference = "Stop"
$RootPath = $PSScriptRoot

# 0. Nap bien moi truong tu file .env (neu co)
$envFile = Join-Path $RootPath ".env"
if (Test-Path $envFile) {
    foreach ($line in Get-Content $envFile) {
        $trimmed = $line.Trim()
        if (-not $trimmed -or $trimmed.StartsWith("#")) { continue }
        $idx = $trimmed.IndexOf("=")
        if ($idx -gt 0) {
            $key = $trimmed.Substring(0, $idx).Trim()
            $val = $trimmed.Substring($idx + 1).Trim().Trim('"').Trim("'")
            if ($key -and -not [Environment]::GetEnvironmentVariable($key, "Process")) {
                [Environment]::SetEnvironmentVariable($key, $val, "Process")
            }
        }
    }
}

if ($Port -le 0) {
    if ($env:PORT -and ($env:PORT -match '^\d+$')) {
        $Port = [int]$env:PORT
    } else {
        $Port = 3000
    }
}
$env:PORT = "$Port"

function Find-NgrokExecutable {
    $cmd = Get-Command ngrok -ErrorAction SilentlyContinue
    if ($cmd -and $cmd.Source -and (Test-Path $cmd.Source)) {
        return $cmd.Source
    }
    $wingetLink = Join-Path $env:LOCALAPPDATA "Microsoft\WinGet\Links\ngrok.exe"
    if (Test-Path $wingetLink) {
        return $wingetLink
    }
    $wingetPkgRoot = Join-Path $env:LOCALAPPDATA "Microsoft\WinGet\Packages"
    if (Test-Path $wingetPkgRoot) {
        $found = Get-ChildItem -Path $wingetPkgRoot -Filter "ngrok.exe" -Recurse -ErrorAction SilentlyContinue |
            Select-Object -First 1 -ExpandProperty FullName
        if ($found) { return $found }
    }
    return $null
}

Write-Host "==============================================================================" -ForegroundColor Green
Write-Host "            QUIZ HOST TSUNN - KHOI DONG DU AN (POWERSHELL)" -ForegroundColor Green
Write-Host "==============================================================================" -ForegroundColor Green
Write-Host "  Thu muc du an : $RootPath" -ForegroundColor Cyan
Write-Host "  Local Server  : http://localhost:$Port" -ForegroundColor Cyan
if ($NoTunnel) {
    Write-Host "  ngrok Tunnel  : Tat (-NoTunnel)" -ForegroundColor DarkYellow
} else {
    Write-Host "  ngrok Tunnel  : http://localhost:$Port -> *.ngrok-free.dev" -ForegroundColor Cyan
}
Write-Host "==============================================================================" -ForegroundColor Green

# 1. Kiem tra Node.js >= 24
Write-Host "`n[1/4] Kiem tra moi truong Node.js..." -ForegroundColor Yellow
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) {
    Write-Host "  [X] Khong tim thay Node.js trong PATH. Vui long cai Node.js >= 24.0.0." -ForegroundColor Red
    exit 1
}
$nodeVer = (& node -v).Trim()
$nodeMajor = [int](($nodeVer -replace '^v', '').Split('.')[0])
if ($nodeMajor -lt 24) {
    Write-Host "  [X] Phien ban Node.js hien tai ($nodeVer) < v24.0.0. Du an can Node.js >= 24." -ForegroundColor Red
    exit 1
}
Write-Host "  [+] Node.js $nodeVer san sang." -ForegroundColor Green

# 2. Dong bo du lieu quiz_doc/ (& chay test neu co -RunTest)
Write-Host "`n[2/4] Dong bo du lieu quiz_doc/ vao SQLite..." -ForegroundColor Yellow
Push-Location $RootPath
try {
    & node --no-warnings server/src/cli/sync.ts
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  [X] Dong bo du lieu that bai (exit code $LASTEXITCODE)." -ForegroundColor Red
        exit $LASTEXITCODE
    }
    if ($RunTest) {
        Write-Host "`n  [*] Dang chay kiem thu (npm test)..." -ForegroundColor Yellow
        & node --no-warnings --test server/tests/app.test.ts
        if ($LASTEXITCODE -ne 0) {
            Write-Host "  [X] Kiem thu that bai (exit code $LASTEXITCODE)." -ForegroundColor Red
            exit $LASTEXITCODE
        }
    }
} finally {
    Pop-Location
}

# 3. Kiem tra / Khoi chay Quiz Host Server
Write-Host "`n[3/4] Kiem tra / Khoi chay Quiz Host Server (Port $Port)..." -ForegroundColor Yellow
$serverListening = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
if ($serverListening) {
    Write-Host "  [+] Cong $Port dang co dich vu chay san." -ForegroundColor Green
} else {
    $nodeArgs = if ($Dev) { "--no-warnings --watch server/src/index.ts" } else { "--no-warnings server/src/index.ts" }
    $modeLabel = if ($Dev) { "DEV --watch" } else { "PROD" }
    $escapedRoot = $RootPath.Replace("'", "''")
    $serverCmd = "`$Host.UI.RawUI.WindowTitle='Quiz Host Server ($modeLabel - Port $Port)'; `$env:PORT='$Port'; Set-Location -LiteralPath '$escapedRoot'; node $nodeArgs"
    Start-Process powershell -ArgumentList "-NoExit", "-Command", $serverCmd
    Write-Host "  [+] Da mo cua so Quiz Host Server ($modeLabel) tai cong $Port." -ForegroundColor Green
}

# Cho /api/health san sang (dung 127.0.0.1 de tranh delay IPv6 ::1 tren Windows)
$healthOk = $false
$healthData = $null
for ($i = 0; $i -lt 20; $i++) {
    try {
        $healthData = Invoke-RestMethod -Uri "http://127.0.0.1:$Port/api/health" -TimeoutSec 2 -ErrorAction Stop
        if ($healthData.ok) {
            $healthOk = $true
            break
        }
    } catch {
        Start-Sleep -Milliseconds 500
    }
}

if ($healthOk) {
    Write-Host "  [+] Health OK: $($healthData.counts.subjects) mon hoc | $($healthData.counts.quizzes) bo de | $($healthData.counts.questions) cau hoi." -ForegroundColor Green
} else {
    Write-Host "  [!] Chua nhan duoc phan hoi /api/health tai http://127.0.0.1:$Port. Hay kiem tra cua so Server." -ForegroundColor DarkYellow
}

# 4. Kiem tra / Khoi chay Tunnel ngrok
$publicUrl = $null
if (-not $NoTunnel) {
    Write-Host "`n[4/4] Kiem tra / Mo Tunnel ngrok cho cong $Port..." -ForegroundColor Yellow
    $ngrokApiUp = $false
    try {
        $tunnelsResp = Invoke-RestMethod -Uri "http://127.0.0.1:4040/api/tunnels" -TimeoutSec 2 -ErrorAction Stop
        if ($tunnelsResp.tunnels) {
            $ngrokApiUp = $true
            $matching = $tunnelsResp.tunnels | Where-Object { $_.config.addr -match ":$Port$" } | Select-Object -First 1
            if ($matching) {
                $publicUrl = $matching.public_url
                Write-Host "  [+] ngrok Tunnel cho cong $Port dang chay san: $publicUrl" -ForegroundColor Green
            } else {
                $firstTunnel = $tunnelsResp.tunnels | Select-Object -First 1
                Write-Host "  [!] ngrok dang chay san tren cong 4040 nhung tro toi $($firstTunnel.config.addr) ($($firstTunnel.public_url))." -ForegroundColor DarkYellow
                Write-Host "      Hay chay .\stop_project.ps1 neu ban muon mo tunnel moi cho cong $Port." -ForegroundColor DarkYellow
            }
        }
    } catch {
        $ngrokApiUp = $false
    }

    if (-not $ngrokApiUp) {
        $ngrokExe = Find-NgrokExecutable
        if (-not $ngrokExe) {
            Write-Host "  [X] Khong tim thay 'ngrok'. Cai dat bang: winget install --id Ngrok.Ngrok -e" -ForegroundColor Red
        } else {
            $cfgLocal = Join-Path $env:LOCALAPPDATA "ngrok\ngrok.yml"
            $cfgLegacy = Join-Path $env:USERPROFILE ".ngrok2\ngrok.yml"
            if (-not (Test-Path $cfgLocal) -and -not (Test-Path $cfgLegacy) -and -not $env:NGROK_AUTHTOKEN) {
                Write-Host "  [!] Chua phat hien authtoken ngrok ($cfgLocal)." -ForegroundColor DarkYellow
                Write-Host "      Neu tunnel bao loi ERR_NGROK_4018, chay: ngrok config add-authtoken <TOKEN>" -ForegroundColor DarkYellow
            }
            $escapedNgrok = $ngrokExe.Replace("'", "''")
            $ngrokCmd = "`$Host.UI.RawUI.WindowTitle='Quiz Host ngrok Tunnel (Port $Port)'; & '$escapedNgrok' http $Port"
            Start-Process powershell -ArgumentList "-NoExit", "-Command", $ngrokCmd
            Write-Host "  [+] Da mo cua so ngrok Tunnel cho cong $Port. Dang cho Public URL..." -ForegroundColor Green

            for ($i = 0; $i -lt 20; $i++) {
                Start-Sleep -Milliseconds 500
                try {
                    $tunnelsResp = Invoke-RestMethod -Uri "http://127.0.0.1:4040/api/tunnels" -TimeoutSec 2 -ErrorAction Stop
                    $matching = $tunnelsResp.tunnels | Where-Object { $_.proto -eq "https" } | Select-Object -First 1
                    if (-not $matching) { $matching = $tunnelsResp.tunnels | Select-Object -First 1 }
                    if ($matching -and $matching.public_url) {
                        $publicUrl = $matching.public_url
                        break
                    }
                } catch {
                    # Tiep tuc doi ngrok san sang
                }
            }

            if ($publicUrl) {
                Write-Host "  [+] Public URL san sang: $publicUrl" -ForegroundColor Green
            } else {
                Write-Host "  [!] Chua lay duoc Public URL tu 127.0.0.1:4040. Vui long xem cua so ngrok (co the can 'ngrok update' hoac 'add-authtoken')." -ForegroundColor DarkYellow
            }
        }
    }
} else {
    Write-Host "`n[4/4] Bo qua buoc mo Tunnel ngrok (-NoTunnel)." -ForegroundColor DarkYellow
}

Write-Host "`n==============================================================================" -ForegroundColor Green
Write-Host "  HE THONG QUIZ HOST TSUNN DA SAN SANG!" -ForegroundColor Green
Write-Host "  - Local Web UI       : http://localhost:$Port" -ForegroundColor White
Write-Host "  - Health Check API   : http://localhost:$Port/api/health" -ForegroundColor White
if ($publicUrl) {
    Write-Host "  - Public URL (ngrok) : $publicUrl" -ForegroundColor Cyan
    Write-Host "  - ngrok Inspector    : http://127.0.0.1:4040" -ForegroundColor White
}
Write-Host "  - Dung toan bo       : .\stop_project.bat (hoac .\stop_project.ps1)" -ForegroundColor Gray
Write-Host "==============================================================================" -ForegroundColor Green
