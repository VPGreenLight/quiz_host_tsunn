# ==============================================================================
# QUIZ HOST TSUNN - DUNG SERVER & NGROK TUNNEL
# ==============================================================================
param(
    [int]$Port = 0,
    [switch]$KeepTunnel
)

$RootPath = $PSScriptRoot

# Doc PORT tu .env neu chua truyen -Port
if ($Port -le 0) {
    $envFile = Join-Path $RootPath ".env"
    if (Test-Path $envFile) {
        foreach ($line in Get-Content $envFile) {
            $trimmed = $line.Trim()
            if ($trimmed -match '^PORT\s*=\s*"?(\d+)"?$') {
                $Port = [int]$Matches[1]
                break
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

Write-Host "==============================================================================" -ForegroundColor Yellow
Write-Host "            QUIZ HOST TSUNN - DUNG DICH VU (PORT $Port)" -ForegroundColor Yellow
Write-Host "==============================================================================" -ForegroundColor Yellow

# 1. Dung Quiz Host Server dang lang nghe tren cong $Port
Write-Host "`n[1/2] Kiem tra va dung tien trinh dang chiem cong $Port..." -ForegroundColor Yellow
$listeningPids = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique

if ($listeningPids) {
    foreach ($procId in $listeningPids) {
        $proc = Get-Process -Id $procId -ErrorAction SilentlyContinue
        if ($proc) {
            try {
                Stop-Process -Id $procId -Force -ErrorAction Stop
                Write-Host "  [+] Da dung $($proc.ProcessName) (PID $procId) tren cong $Port." -ForegroundColor Green
            } catch {
                Write-Host "  [X] Khong the dung PID $procId ($($proc.ProcessName)): $($_.Exception.Message)" -ForegroundColor Red
            }
        }
    }
} else {
    Write-Host "  [-] Khong co dich vu nao dang chay tren cong $Port." -ForegroundColor Gray
}

# 2. Dung ngrok (tru khi truyen -KeepTunnel)
if (-not $KeepTunnel) {
    Write-Host "`n[2/2] Kiem tra va dung tien trinh ngrok..." -ForegroundColor Yellow
    $ngrokProcs = Get-Process -Name "ngrok" -ErrorAction SilentlyContinue
    if ($ngrokProcs) {
        foreach ($np in $ngrokProcs) {
            try {
                Stop-Process -Id $np.Id -Force -ErrorAction Stop
                Write-Host "  [+] Da dung ngrok (PID $($np.Id))." -ForegroundColor Green
            } catch {
                Write-Host "  [X] Khong the dung ngrok PID $($np.Id): $($_.Exception.Message)" -ForegroundColor Red
            }
        }
    } else {
        Write-Host "  [-] ngrok khong dang chay." -ForegroundColor Gray
    }
} else {
    Write-Host "`n[2/2] Giu nguyen tien trinh ngrok (-KeepTunnel)." -ForegroundColor DarkYellow
}

Write-Host "`n==============================================================================" -ForegroundColor Green
Write-Host "  HOAN TAT DUNG DICH VU!" -ForegroundColor Green
Write-Host "==============================================================================" -ForegroundColor Green
