# MathGuard-Service.ps1
# Background gaming blocker & credit tracker for Windows 11 (PowerShell 5.1+ compatible)
# Designed to run as NT AUTHORITY\SYSTEM via Scheduled Task so standard users cannot terminate it.

Set-StrictMode -Version Latest
$ErrorActionPreference = "Continue"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$EnvFile = Join-Path $ScriptDir ".env"
$GamesFile = Join-Path $ScriptDir "games.txt"
$LaunchersFile = Join-Path $ScriptDir "launchers.txt"
$IgnoreFile = Join-Path $ScriptDir "ignore.txt"

$DataDir = "C:\ProgramData\MathGuard"
$StatusFile = Join-Path $DataDir "status.json"
$LogFile = Join-Path $DataDir "guard.log"

if (-not (Test-Path $DataDir)) {
    New-Item -ItemType Directory -Path $DataDir -Force | Out-Null
}

function Write-GuardLog {
    param([string]$Message)
    try {
        if ((Test-Path $LogFile) -and ((Get-Item $LogFile).Length -gt 2097152)) {
            $oldLog = $LogFile + ".old"
            if (Test-Path $oldLog) { Remove-Item $oldLog -Force -ErrorAction SilentlyContinue }
            Move-Item $LogFile $oldLog -Force -ErrorAction SilentlyContinue
        }
        $ts = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        Add-Content -Path $LogFile -Value "[$ts] $Message" -Encoding UTF8
    } catch {
        # Ignore logging failures
    }
}

function Load-DotEnv {
    param([string]$Path)
    $map = @{}
    if (-not (Test-Path $Path)) { return $map }
    foreach ($rawLine in (Get-Content -Path $Path -Encoding UTF8)) {
        $line = $rawLine.Trim()
        if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith("#")) { continue }
        $idx = $line.IndexOf("=")
        if ($idx -lt 1) { continue }
        $k = $line.Substring(0, $idx).Trim()
        $v = $line.Substring($idx + 1).Trim()
        if ($v.Length -ge 2) {
            if (($v.StartsWith('"') -and $v.EndsWith('"')) -or ($v.StartsWith("'") -and $v.EndsWith("'"))) {
                $v = $v.Substring(1, $v.Length - 2)
            }
        }
        $map[$k] = $v
    }
    return $map
}

function Load-ProcessNameList {
    param([string]$Path)
    $set = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
    if (-not (Test-Path $Path)) { return $set }
    foreach ($rawLine in (Get-Content -Path $Path -Encoding UTF8)) {
        $line = $rawLine.Trim()
        if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith("#")) { continue }
        if ($line.EndsWith(".exe", [System.StringComparison]::OrdinalIgnoreCase)) {
            $line = $line.Substring(0, $line.Length - 4)
        }
        if (-not [string]::IsNullOrWhiteSpace($line)) {
            [void]$set.Add($line)
        }
    }
    return $set
}

function Load-WildcardList {
    param([string]$Path)
    $list = @()
    if (-not (Test-Path $Path)) { return $list }
    foreach ($rawLine in (Get-Content -Path $Path -Encoding UTF8)) {
        $line = $rawLine.Trim()
        if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith("#")) { continue }
        if ($line.EndsWith(".exe", [System.StringComparison]::OrdinalIgnoreCase)) {
            $line = $line.Substring(0, $line.Length - 4)
        }
        if (-not [string]::IsNullOrWhiteSpace($line)) {
            $list += $line
        }
    }
    return $list
}

function Test-MatchesAnyPattern {
    param([string]$Value, [string[]]$Patterns)
    foreach ($pat in $Patterns) {
        if ($Value -like $pat) { return $true }
    }
    return $false
}

function Parse-Bool {
    param([string]$Val, [bool]$Default)
    if ([string]::IsNullOrWhiteSpace($Val)) { return $Default }
    $low = $Val.Trim().ToLowerInvariant()
    if ($low -in @("1", "true", "yes", "on")) { return $true }
    if ($low -in @("0", "false", "no", "off")) { return $false }
    return $Default
}

function Parse-Int {
    param([string]$Val, [int]$Default)
    $out = 0
    if ([int]::TryParse($Val, [ref]$out)) { return $out }
    return $Default
}

function Normalize-ProcName {
    param([string]$Name)
    if ([string]::IsNullOrWhiteSpace($Name)) { return "" }
    if ($Name.EndsWith(".exe", [System.StringComparison]::OrdinalIgnoreCase)) {
        return $Name.Substring(0, $Name.Length - 4)
    }
    return $Name
}

function Format-TimeSpanShort {
    param([int]$TotalSeconds)
    if ($TotalSeconds -le 0) { return "0m" }
    $hrs = [math]::Floor($TotalSeconds / 3600)
    $mins = [math]::Floor(($TotalSeconds % 3600) / 60)
    if ($hrs -gt 0) {
        if ($mins -gt 0) { return "${hrs}h ${mins}m" }
        return "${hrs}h"
    }
    if ($mins -gt 0) { return "${mins}m" }
    return "${TotalSeconds}s"
}

function Write-StatusJson {
    param([hashtable]$StatusObj)
    try {
        $json = $StatusObj | ConvertTo-Json -Depth 4
        $tmp = $StatusFile + ".tmp"
        [System.IO.File]::WriteAllText($tmp, $json, [System.Text.Encoding]::UTF8)
        Move-Item -Path $tmp -Destination $StatusFile -Force
    } catch {
        Write-GuardLog "Failed to write status.json: $($_.Exception.Message)"
    }
}

function Stop-MatchedProcess {
    param([int]$ProcId, [string]$ProcName)
    try {
        Stop-Process -Id $ProcId -Force -ErrorAction Stop
        Write-GuardLog "Terminated blocked process: $ProcName (PID $ProcId)"
    } catch {
        try {
            $null = & taskkill.exe /F /T /PID $ProcId 2>&1
            Write-GuardLog "Terminated blocked process via taskkill: $ProcName (PID $ProcId)"
        } catch {
            Write-GuardLog "Could not terminate $ProcName (PID $ProcId): $($_.Exception.Message)"
        }
    }
}

# Load configuration
$cfg = Load-DotEnv -Path $EnvFile
if ($cfg.Count -eq 0) {
    Write-GuardLog "ERROR: .env not found or empty at $EnvFile. Exiting."
    exit 1
}

$ServerUrl = ($cfg["MATH_SERVER_URL"] -replace "/+$", "")
$BudgetPath = if ($cfg.ContainsKey("BUDGET_PATH") -and -not [string]::IsNullOrWhiteSpace($cfg["BUDGET_PATH"])) {
    "/" + $cfg["BUDGET_PATH"].Trim("/")
} else {
    "/api/budget"
}
$ApiToken = if ($cfg.ContainsKey("API_TOKEN")) { $cfg["API_TOKEN"] } else { "" }
$PollSeconds = [math]::Max(5, (Parse-Int -Val ($cfg["POLL_INTERVAL_SECONDS"]) -Default 15))
$FailClosed = Parse-Bool -Val ($cfg["FAIL_CLOSED"]) -Default $true
$BlockLaunchersAtZero = Parse-Bool -Val ($cfg["BLOCK_LAUNCHERS_AT_ZERO"]) -Default $true
$UseGameDirectories = Parse-Bool -Val ($cfg["USE_GAME_DIRECTORIES"]) -Default $true

$ExcludedSubfolders = @(
    "\riot client\",
    "\launcher\",
    "\epic online services\",
    "\easyanticheat\",
    "\battleye\",
    "\vanguard\",
    "\redist\",
    "\_commonredist\",
    "\directx\",
    "\support\",
    "\crashreporter\",
    "\crashpad\"
)

$WarnThresholds = @()
$warnRaw = if ($cfg.ContainsKey("WARN_AT_MINUTES")) { $cfg["WARN_AT_MINUTES"] } else { "15,5,1" }
foreach ($part in ($warnRaw -split ",")) {
    $m = 0
    if ([int]::TryParse($part.Trim(), [ref]$m) -and $m -gt 0) {
        $WarnThresholds += $m
    }
}
$WarnThresholds = @($WarnThresholds | Sort-Object -Descending)

$GameDirs = @()
$dirsRaw = if ($cfg.ContainsKey("GAME_DIRECTORIES")) { $cfg["GAME_DIRECTORIES"] } else { "" }
foreach ($d in ($dirsRaw -split ";")) {
    $trimmed = $d.Trim().TrimEnd("\")
    if (-not [string]::IsNullOrWhiteSpace($trimmed)) {
        $GameDirs += ($trimmed + "\").ToLowerInvariant()
    }
}

$BudgetEndpoint = "${ServerUrl}${BudgetPath}"
$Headers = @{}
if (-not [string]::IsNullOrWhiteSpace($ApiToken)) {
    $Headers["X-API-Token"] = $ApiToken
}

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

Write-GuardLog "MathGuard Service started. Server: $BudgetEndpoint | Poll: ${PollSeconds}s | FailClosed: $FailClosed | BlockLaunchersAtZero: $BlockLaunchersAtZero"

$AlertId = 0
$LastAlertTitle = ""
$LastAlertMessage = ""
$LastAlertLevel = "info"
$LastBlockNotifyAt = [datetime]::MinValue
$WarnedThresholds = New-Object 'System.Collections.Generic.HashSet[int]'
$WasGaming = $false
$GameStopwatch = [System.Diagnostics.Stopwatch]::new()

# Reload lists every 10 polls so admin edits to games.txt / launchers.txt / ignore.txt take effect without restarting
$PollCount = 0
$GameNames = Load-ProcessNameList -Path $GamesFile
$LauncherNames = Load-ProcessNameList -Path $LaunchersFile
$IgnorePatterns = @(Load-WildcardList -Path $IgnoreFile)

while ($true) {
    $loopStart = [System.Diagnostics.Stopwatch]::StartNew()
    $PollCount++
    if (($PollCount % 10) -eq 0) {
        $GameNames = Load-ProcessNameList -Path $GamesFile
        $LauncherNames = Load-ProcessNameList -Path $LaunchersFile
        $IgnorePatterns = @(Load-WildcardList -Path $IgnoreFile)
    }

    # 1. Inspect running interactive user-session processes (skip Session 0 background services!)
    $runningGames = @()
    $runningLaunchers = @()
    try {
        $allProcs = Get-CimInstance -ClassName Win32_Process -ErrorAction Stop
        foreach ($p in $allProcs) {
            # Games played by a user always run in an interactive session (SessionId > 0), never Session 0
            if ($null -eq $p.SessionId -or [int]$p.SessionId -eq 0) { continue }

            $baseName = Normalize-ProcName -Name $p.Name
            if ([string]::IsNullOrWhiteSpace($baseName)) { continue }

            # Precedence: games.txt -> launchers.txt -> ignore.txt -> GAME_DIRECTORIES (excluding helper subfolders)
            if ($GameNames.Contains($baseName)) {
                $runningGames += $p
                continue
            }
            if ($LauncherNames.Contains($baseName)) {
                $runningLaunchers += $p
                continue
            }
            if ($IgnorePatterns.Count -gt 0 -and (Test-MatchesAnyPattern -Value $baseName -Patterns $IgnorePatterns)) {
                continue
            }
            if ($UseGameDirectories -and (-not [string]::IsNullOrWhiteSpace($p.ExecutablePath)) -and $GameDirs.Count -gt 0) {
                $exeLow = $p.ExecutablePath.ToLowerInvariant()
                $inGameDir = $false
                foreach ($gdir in $GameDirs) {
                    if ($exeLow.StartsWith($gdir)) {
                        $inGameDir = $true
                        break
                    }
                }
                if ($inGameDir) {
                    $isHelperPath = $false
                    foreach ($sub in $ExcludedSubfolders) {
                        if ($exeLow.Contains($sub)) {
                            $isHelperPath = $true
                            break
                        }
                    }
                    if (-not $isHelperPath) {
                        $runningGames += $p
                    }
                }
            }
        }
    } catch {
        Write-GuardLog "Process scan failed: $($_.Exception.Message)"
    }

    $isGamingNow = ($runningGames.Count -gt 0)
    $gameListText = ($runningGames | ForEach-Object { Normalize-ProcName -Name $_.Name } | Select-Object -Unique) -join ", "

    # 2. Query current budget from VM via GET
    $serverOnline = $false
    $budgetData = $null
    try {
        $budgetData = Invoke-RestMethod -Uri $BudgetEndpoint -Method Get -Headers $Headers -TimeoutSec 6 -UseBasicParsing -ErrorAction Stop
        $serverOnline = $true
    } catch {
        $serverOnline = $false
        Write-GuardLog "GET $BudgetEndpoint failed: $($_.Exception.Message)"
    }

    $secondsLeft = 0
    $hoursLeft = 0.0
    $earnedTodayMin = 0.0
    $dailyCapMin = 120.0

    if ($serverOnline -and $null -ne $budgetData) {
        $secondsLeft = [int]$budgetData.seconds_left
        $hoursLeft = [double]$budgetData.hours_left
        $earnedTodayMin = [double]$budgetData.earned_today_minutes
        $dailyCapMin = [double]$budgetData.daily_cap_minutes

        # Reset warning flags if credits were refilled above a threshold
        foreach ($t in $WarnThresholds) {
            if ($secondsLeft -gt ($t * 60 + 30)) {
                [void]$WarnedThresholds.Remove($t)
            }
        }
    }

    # 3. Deduct time if gaming & credits available, or block if 0 / offline fail-closed
    $stateLabel = "Idle"

    if ($isGamingNow) {
        if ($serverOnline -and $secondsLeft -gt 0) {
            if (-not $WasGaming) {
                $GameStopwatch.Restart()
                $WasGaming = $true
                $pathsText = ($runningGames | ForEach-Object { if ($_.ExecutablePath) { $_.ExecutablePath } else { $_.Name } } | Select-Object -Unique) -join " | "
                Write-GuardLog "Gaming session started: $gameListText [$pathsText] (balance: $(Format-TimeSpanShort $secondsLeft))"
                # Small initial tick isn't deducted until next poll so elapsed time is exact
            } else {
                $elapsedSec = [int][math]::Round($GameStopwatch.Elapsed.TotalSeconds)
                $GameStopwatch.Restart()
                if ($elapsedSec -gt 0) {
                    # Cap single deduction jump (e.g. if PC woke from sleep) to 3x poll interval
                    $maxTick = $PollSeconds * 3
                    if ($elapsedSec -gt $maxTick) { $elapsedSec = $PollSeconds }

                    $postBody = @{
                        seconds = $elapsedSec
                        source  = "Gaming: $gameListText"
                    } | ConvertTo-Json -Compress

                    try {
                        $postResp = Invoke-RestMethod -Uri $BudgetEndpoint -Method Post -Headers $Headers -ContentType "application/json" -Body $postBody -TimeoutSec 6 -UseBasicParsing -ErrorAction Stop
                        $secondsLeft = [int]$postResp.seconds_left
                        $hoursLeft = [double]$postResp.hours_left
                        $earnedTodayMin = [double]$postResp.earned_today_minutes
                        $dailyCapMin = [double]$postResp.daily_cap_minutes
                    } catch {
                        Write-GuardLog "POST $BudgetEndpoint failed: $($_.Exception.Message)"
                        $serverOnline = $false
                    }
                }
            }

            if ($serverOnline -and $secondsLeft -gt 0) {
                $stateLabel = "Gaming ($gameListText)"
                # Check warning thresholds
                foreach ($threshMin in $WarnThresholds) {
                    if ($secondsLeft -le ($threshMin * 60) -and (-not $WarnedThresholds.Contains($threshMin))) {
                        [void]$WarnedThresholds.Add($threshMin)
                        $AlertId++
                        $LastAlertLevel = "warning"
                        $LastAlertTitle = "MathGuard: $threshMin minute(s) left!"
                        $LastAlertMessage = "Save your game soon or solve a math problem at $ServerUrl to earn +15 min."
                        Write-GuardLog "Issued ${threshMin}m warning (balance: ${secondsLeft}s)"
                        break
                    }
                }
            }
        }

        # Enforce block if out of credits OR server unreachable with FAIL_CLOSED=true
        $shouldBlock = ($serverOnline -and $secondsLeft -le 0) -or ((-not $serverOnline) -and $FailClosed)
        if ($shouldBlock) {
            $WasGaming = $false
            $GameStopwatch.Reset()
            $stateLabel = if ($serverOnline) { "Blocked (0m left)" } else { "Blocked (Server offline)" }

            foreach ($g in $runningGames) {
                Stop-MatchedProcess -ProcId ([int]$g.ProcessId) -ProcName $g.Name
            }
            if ($BlockLaunchersAtZero) {
                foreach ($l in $runningLaunchers) {
                    Stop-MatchedProcess -ProcId ([int]$l.ProcessId) -ProcName $l.Name
                }
            }

            if (((Get-Date) - $LastBlockNotifyAt).TotalSeconds -ge 30) {
                $LastBlockNotifyAt = Get-Date
                $AlertId++
                $LastAlertLevel = "error"
                if ($serverOnline) {
                    $LastAlertTitle = "Gaming Blocked - 0 Minutes Left"
                    $LastAlertMessage = "Closed $gameListText. Solve math problems at $ServerUrl (+15 min each) to unlock more gaming time!"
                } else {
                    $LastAlertTitle = "Gaming Blocked - Math Server Unreachable"
                    $LastAlertMessage = "Cannot reach $ServerUrl. Make sure the home VM is online."
                }
            }
        }
    } else {
        if ($WasGaming) {
            Write-GuardLog "Gaming session ended. Remaining balance: $(Format-TimeSpanShort $secondsLeft)"
            $WasGaming = $false
            $GameStopwatch.Reset()
        }

        # Also block launchers when at 0 credits if configured
        $shouldBlockLaunchers = $BlockLaunchersAtZero -and ($runningLaunchers.Count -gt 0) -and (
            ($serverOnline -and $secondsLeft -le 0) -or ((-not $serverOnline) -and $FailClosed)
        )
        if ($shouldBlockLaunchers) {
            $launcherListText = ($runningLaunchers | ForEach-Object { Normalize-ProcName -Name $_.Name } | Select-Object -Unique) -join ", "
            foreach ($l in $runningLaunchers) {
                Stop-MatchedProcess -ProcId ([int]$l.ProcessId) -ProcName $l.Name
            }
            $stateLabel = "Blocked (0m left)"
            if (((Get-Date) - $LastBlockNotifyAt).TotalSeconds -ge 30) {
                $LastBlockNotifyAt = Get-Date
                $AlertId++
                $LastAlertLevel = "error"
                $LastAlertTitle = "Game Launcher Blocked - 0 Minutes Left"
                $LastAlertMessage = "Closed $launcherListText. Solve math problems at $ServerUrl to earn gaming time!"
            }
        } elseif (-not $serverOnline) {
            $stateLabel = "Server Offline"
        } elseif ($secondsLeft -le 0) {
            $stateLabel = "No Credits (Games Blocked)"
        } else {
            $stateLabel = "Ready"
        }
    }

    # 4. Write public status.json (contains NO secrets) for the user-session tray widget
    Write-StatusJson @{
        updatedAt          = (Get-Date).ToString("o")
        serverOnline       = $serverOnline
        mathWebUrl         = $ServerUrl
        secondsLeft        = $secondsLeft
        hoursLeft          = [math]::Round($hoursLeft, 4)
        formattedLeft      = (Format-TimeSpanShort $secondsLeft)
        earnedTodayMinutes = $earnedTodayMin
        dailyCapMinutes    = $dailyCapMin
        status             = $stateLabel
        activeGames        = $gameListText
        alertId            = $AlertId
        alertLevel         = $LastAlertLevel
        alertTitle         = $LastAlertTitle
        alertMessage       = $LastAlertMessage
    }

    $loopStart.Stop()
    $sleepMs = [math]::Max(1000, ($PollSeconds * 1000) - [int]$loopStart.ElapsedMilliseconds)
    Start-Sleep -Milliseconds $sleepMs
}
