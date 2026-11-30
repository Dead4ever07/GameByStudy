# Math Practice Lab & Windows 11 Gaming Credit Blocker

Turn studying into gaming time:
- **+15 minutes** of gaming time for each newly solved math problem.
- **2 hours/day (120 min / 8 problems) daily earning cap** to encourage a steady daily study habit.
- **Rollover wallet** — unused earned time carries over to future days.
- **Server-side anti-cheat** — answers & resolutions stay on your Linux VM; unsolved solutions are never sent to the browser, wrong answers in Quick Practice trigger a 60s cooldown, and Practice Tests award credits based on net score (`⌊score⌋ × 15 min`).
- **Windows 11 Blocker (`MathGuard`)** — runs silently as `SYSTEM` (zero external dependencies, pure PowerShell), detects active games & Steam/Epic/Riot/Xbox folders, deducts time via `POST /api/budget`, warns at 15/5/1 minutes left, and automatically closes games & launchers when credits hit `0`.

---

## Project Structure

```text
Eduardo/
├── MATH/                           # Deploy this folder on your local Linux VM
│   ├── server.py                   # Python 3 stdlib server (web app + credit API)
│   ├── .env.example                # Copy to .env and set ADMIN_PIN & API_TOKEN
│   ├── math-practice.service.example  # Optional systemd unit for auto-start on boot
│   ├── index.html, app.js, styles.css
│   ├── exercises.json              # Kept private on the VM (blocked from direct HTTP)
│   └── vendor/katex/               # Local KaTeX math rendering
└── WindowsBlocker/                 # Copy this folder to the Windows 11 gaming PC
    ├── .env.example                # Copy to .env and set VM IP & API_TOKEN
    ├── games.txt                   # Game process names (track time + block at 0)
    ├── launchers.txt               # Launchers (blocked at 0, don't drain time when idle)
    ├── MathGuard-Service.ps1       # Background SYSTEM enforcer (GET/POST /api/budget)
    ├── MathGuard-Tray.ps1          # User system tray timer & notification widget
    ├── Install-MathGuard.ps1       # Admin installer (Scheduled Tasks + NTFS lockdown)
    ├── Uninstall-MathGuard.ps1     # Admin uninstaller
    └── Test-Connection.ps1         # Tests GET & POST against your VM
```

---

## Step 1: Set Up the Linux VM (`MATH/`)

1. Copy the `MATH/` folder to your Linux VM (e.g., `/home/ubuntu/MATH`).
2. Create your `.env` file:
   ```bash
   cd /home/ubuntu/MATH
   cp .env.example .env
   nano .env
   ```
   Set a strong `ADMIN_PIN` (e.g., 6 digits) and a random `API_TOKEN` (save this exact token for the Windows 11 `.env`).
3. Allow port `8000` on your VM firewall (if using UFW):
   ```bash
   sudo ufw allow 8000/tcp
   ```
4. Test running the server:
   ```bash
   python3 server.py
   ```
   Open `http://<VM_IP>:8000` in a browser from another device on your LAN to verify.
5. *(Recommended)* Set it to auto-start on VM boot with `systemd`:
   ```bash
   sudo cp math-practice.service.example /etc/systemd/system/math-practice.service
   sudo nano /etc/systemd/system/math-practice.service   # verify User= and paths
   sudo systemctl daemon-reload
   sudo systemctl enable --now math-practice
   sudo systemctl status math-practice
   ```

---

## Step 2: Set Up the Windows 11 Gaming PC (`WindowsBlocker/`)

1. Copy the `WindowsBlocker/` folder to the Windows 11 PC (e.g. `C:\Temp\WindowsBlocker`).
2. Copy `.env.example` to `.env` and edit it:
   - Set `MATH_SERVER_URL=http://<YOUR_VM_IP>:8000`
   - Set `API_TOKEN=` to the **exact same token** you put in `MATH/.env`.
   - Check `GAME_DIRECTORIES` if your brother installs games on another drive (e.g. `E:\SteamLibrary\steamapps\common`).
3. *(Optional)* Review `games.txt` and `launchers.txt` to add any extra game `.exe` names your brother plays.
   - Note: **Any `.exe` inside `GAME_DIRECTORIES`** (Steam, Epic Games, Riot Games, XboxGames) is already detected automatically!
4. Open **PowerShell as Administrator** inside `WindowsBlocker\` and run:
   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\Install-MathGuard.ps1
   ```
   This will:
   - Test `GET` and `POST` connectivity & `API_TOKEN` against your VM.
   - Copy everything to `C:\Program Files\MathGuard\`.
   - Lock NTFS permissions so Standard Users **cannot read `.env` (cannot see `API_TOKEN`)** and cannot edit scripts or `games.txt`.
   - Register `MathGuardService` (runs at boot as `NT AUTHORITY\SYSTEM`, auto-restarts on failure) and `MathGuardTray` (shows a colored tray icon + remaining time + warnings).
5. **Delete your temporary copy** (`C:\Temp\WindowsBlocker`) after installation so `.env` isn't left sitting in a user-readable folder.
6. **CRITICAL — Make your brother's Windows 11 account a Standard User (non-Admin):**
   - Go to **Settings → Accounts → Other users** (or Family) and make sure your brother logs into a **Standard** account while you keep an **Administrator** account with a password he does not know.
   - With a Standard account, he **cannot** stop `MathGuardService` in Task Manager, cannot open `C:\Program Files\MathGuard\.env`, and cannot edit Task Scheduler.

---

## Budget HTTP API Reference

The VM exposes the budget endpoint at `/api/budget` (also aliased at `/budget` and configurable via `BUDGET_PATH` in `MATH/.env`).

### `GET /api/budget` — Check remaining hours/minutes
```bash
curl http://<VM_IP>:8000/api/budget
```
Response:
```json
{
  "hours_left": 1.25,
  "minutes_left": 75.0,
  "seconds_left": 4500,
  "earned_today_minutes": 45.0,
  "earned_today_hours": 0.75,
  "daily_cap_minutes": 120,
  "daily_cap_hours": 2.0,
  "remaining_daily_earn_minutes": 75.0,
  "minutes_per_correct": 15,
  "date": "2026-11-30",
  "server_time": "2026-11-30T20:25:00Z"
}
```

### `POST /api/budget` — Deduct gaming time
Include header `X-API-Token: <API_TOKEN>` (or `Authorization: Bearer <API_TOKEN>`).
Accepts `hours`, `minutes`, or `seconds` (or `reduce_hours`, `reduce_minutes`, `reduce_seconds`):
```bash
curl -X POST http://<VM_IP>:8000/api/budget \
  -H "Content-Type: application/json" \
  -H "X-API-Token: change-me-secret-token" \
  -d '{"minutes": 15, "source": "Gaming: VALORANT"}'
```

---

## Admin Controls in the Web UI

Click the **🔒** icon in the top-right corner of the Math Practice Lab web app and enter your `ADMIN_PIN` from `MATH/.env`:
- **Add / subtract / set** gaming minutes (e.g., bonus time for good grades).
- **Reset today's 2h cap** for special days/weekends.
- **View all solutions & toggle Solved checkboxes** in the Exercise Bank when helping him study.
- **Reset all 100 solved exercises** once he completes the bank.
- **Export a full JSON backup** of `progress.json`.
- Click **🔒 Lock Admin Mode** when you're done!



## Install

```bash
powershell -ExecutionPolicy Bypass -File .\Install-MathGuard.ps1
``` 