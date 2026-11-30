# MathGuard-Tray.ps1
# Lightweight Windows 11 System Tray status & notification widget for the user session.
# Reads C:\ProgramData\MathGuard\status.json (read-only) and shows remaining gaming time & alerts.
# Note: Closing this tray icon does NOT stop the SYSTEM background blocker!

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$StatusFile = "C:\ProgramData\MathGuard\status.json"
$LastAlertId = 0
$HasInitialized = $false
$CurrentMathUrl = "http://localhost:8000"

function New-StatusIcon {
    param([System.Drawing.Color]$BgColor)
    $bmp = New-Object System.Drawing.Bitmap(32, 32)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.Clear([System.Drawing.Color]::Transparent)
    $brush = New-Object System.Drawing.SolidBrush($BgColor)
    $g.FillEllipse($brush, 2, 2, 28, 28)
    $font = New-Object System.Drawing.Font("Segoe UI", 14, [System.Drawing.FontStyle]::Bold)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString("M", $font, [System.Drawing.Brushes]::White, (New-Object System.Drawing.RectangleF(0, 1, 32, 32)), $sf)
    $g.Dispose()
    $brush.Dispose()
    $font.Dispose()
    $hIcon = $bmp.GetHicon()
    $icon = [System.Drawing.Icon]::FromHandle($hIcon)
    return $icon
}

$IconGreen = New-StatusIcon -BgColor ([System.Drawing.Color]::FromArgb(16, 185, 129))
$IconAmber = New-StatusIcon -BgColor ([System.Drawing.Color]::FromArgb(245, 158, 11))
$IconRed   = New-StatusIcon -BgColor ([System.Drawing.Color]::FromArgb(220, 38, 38))
$IconGray  = New-StatusIcon -BgColor ([System.Drawing.Color]::FromArgb(100, 116, 139))

$NotifyIcon = New-Object System.Windows.Forms.NotifyIcon
$NotifyIcon.Icon = $IconGray
$NotifyIcon.Text = "MathGuard: Starting..."
$NotifyIcon.Visible = $true

# Context Menu
$Menu = New-Object System.Windows.Forms.ContextMenuStrip
$ItemTime   = $Menu.Items.Add("Gaming Time: --")
$ItemTime.Enabled = $false
$ItemDaily  = $Menu.Items.Add("Earned Today: -- / -- min")
$ItemDaily.Enabled = $false
$ItemState  = $Menu.Items.Add("Status: Starting...")
$ItemState.Enabled = $false
[void]$Menu.Items.Add("-")
$ItemOpenMath = $Menu.Items.Add("Open Math Practice Lab")
$ItemOpenMath.Add_Click({
    if (-not [string]::IsNullOrWhiteSpace($script:CurrentMathUrl)) {
        Start-Process $script:CurrentMathUrl
    }
})
$ItemHide = $Menu.Items.Add("Hide Tray Icon")
$ItemHide.Add_Click({
    $Timer.Stop()
    $NotifyIcon.Visible = $false
    $NotifyIcon.Dispose()
    [System.Windows.Forms.Application]::Exit()
})
$NotifyIcon.ContextMenuStrip = $Menu

# Left-click opens Math Practice Lab or shows current status balloon
$NotifyIcon.Add_MouseClick({
    param($sender, $e)
    if ($e.Button -eq [System.Windows.Forms.MouseButtons]::Left) {
        $NotifyIcon.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::Info
        $NotifyIcon.BalloonTipTitle = $ItemTime.Text
        $NotifyIcon.BalloonTipText = "$($ItemDaily.Text)`n$($ItemState.Text)`nRight-click to open Math Practice Lab."
        $NotifyIcon.ShowBalloonTip(5000)
    }
})

function Update-FromStatusFile {
    if (-not (Test-Path $StatusFile)) {
        $NotifyIcon.Icon = $IconGray
        $NotifyIcon.Text = "MathGuard: Waiting for service..."
        return
    }
    try {
        $raw = [System.IO.File]::ReadAllText($StatusFile, [System.Text.Encoding]::UTF8)
        if ([string]::IsNullOrWhiteSpace($raw)) { return }
        $st = $raw | ConvertFrom-Json

        if ($st.mathWebUrl) { $script:CurrentMathUrl = [string]$st.mathWebUrl }

        $sec = [int]$st.secondsLeft
        $fmt = [string]$st.formattedLeft
        $online = [bool]$st.serverOnline
        $earned = [math]::Round([double]$st.earnedTodayMinutes, 0)
        $cap = [math]::Round([double]$st.dailyCapMinutes, 0)
        $statusText = [string]$st.status

        $ItemTime.Text = "Gaming Time Left: $fmt"
        $ItemDaily.Text = "Earned Today: $earned / $cap min"
        $ItemState.Text = "Status: $statusText"

        if (-not $online) {
            $NotifyIcon.Icon = $IconGray
        } elseif ($sec -le 0) {
            $NotifyIcon.Icon = $IconRed
        } elseif ($sec -le 900) {
            $NotifyIcon.Icon = $IconAmber
        } else {
            $NotifyIcon.Icon = $IconGreen
        }

        # NotifyIcon.Text max length is 63 chars in Windows Forms
        $tip = "MathGuard: $fmt left ($statusText)"
        if ($tip.Length -gt 63) { $tip = $tip.Substring(0, 63) }
        $NotifyIcon.Text = $tip

        $aid = [int]$st.alertId
        if ($script:HasInitialized -and $aid -gt $script:LastAlertId) {
            $lvl = [string]$st.alertLevel
            if ($lvl -eq "error") {
                $NotifyIcon.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::Error
            } elseif ($lvl -eq "warning") {
                $NotifyIcon.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::Warning
            } else {
                $NotifyIcon.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::Info
            }
            $NotifyIcon.BalloonTipTitle = [string]$st.alertTitle
            $NotifyIcon.BalloonTipText = [string]$st.alertMessage
            $NotifyIcon.ShowBalloonTip(8000)
        }
        $script:LastAlertId = $aid
        $script:HasInitialized = $true
    } catch {
        # Ignore transient read collisions
    }
}

$Timer = New-Object System.Windows.Forms.Timer
$Timer.Interval = 3000
$Timer.Add_Tick({ Update-FromStatusFile })
$Timer.Start()

Update-FromStatusFile
[System.Windows.Forms.Application]::Run()
