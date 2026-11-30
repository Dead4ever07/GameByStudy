# Test-Connection.ps1
# Verifies GET (and optionally a 0-second POST) against your Linux VM Math Credit Server.

param(
    [switch]$NoDeduct
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$EnvFile = Join-Path $ScriptDir ".env"

if (-not (Test-Path $EnvFile)) {
    Write-Host "ERROR: .env file not found at $EnvFile" -ForegroundColor Red
    exit 1
}

$cfg = @{}
foreach ($rawLine in (Get-Content -Path $EnvFile -Encoding UTF8)) {
    $line = $rawLine.Trim()
    if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith("#")) { continue }
    $idx = $line.IndexOf("=")
    if ($idx -lt 1) { continue }
    $k = $line.Substring(0, $idx).Trim()
    $v = $line.Substring($idx + 1).Trim().Trim('"').Trim("'")
    $cfg[$k] = $v
}

$ServerUrl = ($cfg["MATH_SERVER_URL"] -replace "/+$", "")
$BudgetPath = if ($cfg.ContainsKey("BUDGET_PATH") -and -not [string]::IsNullOrWhiteSpace($cfg["BUDGET_PATH"])) {
    "/" + $cfg["BUDGET_PATH"].Trim("/")
} else {
    "/api/budget"
}
$ApiToken = if ($cfg.ContainsKey("API_TOKEN")) { $cfg["API_TOKEN"] } else { "" }
$Endpoint = "${ServerUrl}${BudgetPath}"

$Headers = @{}
if (-not [string]::IsNullOrWhiteSpace($ApiToken)) {
    $Headers["X-API-Token"] = $ApiToken
}

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

try {
    Write-Host "GET $Endpoint ..." -ForegroundColor Cyan
    $res = Invoke-RestMethod -Uri $Endpoint -Method Get -Headers $Headers -TimeoutSec 6 -UseBasicParsing
    Write-Host "SUCCESS! Server responded:" -ForegroundColor Green
    Write-Host ("  Hours Left   : {0}h ({1} min / {2} sec)" -f $res.hours_left, $res.minutes_left, $res.seconds_left)
    Write-Host ("  Earned Today : {0} / {1} min" -f $res.earned_today_minutes, $res.daily_cap_minutes)

    if (-not $NoDeduct) {
        Write-Host "Testing authenticated POST (0 seconds test deduction)..." -ForegroundColor Cyan
        $body = '{"seconds":0,"source":"Connection Test"}'
        $postRes = Invoke-RestMethod -Uri $Endpoint -Method Post -Headers $Headers -ContentType "application/json" -Body $body -TimeoutSec 6 -UseBasicParsing
        Write-Host "POST SUCCESS! API_TOKEN is valid. Remaining: $($postRes.hours_left)h" -ForegroundColor Green
    }
    exit 0
} catch {
    Write-Host "FAILED: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Check that:" -ForegroundColor Yellow
    Write-Host "  1) server.py is running on your Linux VM"
    Write-Host "  2) MATH_SERVER_URL in .env has the right VM IP and port (e.g. http://192.168.1.50:8000)"
    Write-Host "  3) Port 8000 is open in the VM firewall (e.g. sudo ufw allow 8000/tcp)"
    Write-Host "  4) API_TOKEN matches MATH/.env on the VM"
    exit 1
}
