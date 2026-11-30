#!/usr/bin/env python3
"""Math Practice Lab server with server-side grading, anti-cheat, and gaming credit API."""

from __future__ import annotations

import datetime
import hmac
import http.server
import json
import math
import os
import posixpath
import random
import threading
import time
import urllib.parse
from typing import Any

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
EXERCISES_FILE = os.path.join(BASE_DIR, "exercises.json")
STATE_FILE = os.path.join(BASE_DIR, "progress.json")
ENV_FILE = os.path.join(BASE_DIR, ".env")


def load_dotenv(path: str) -> dict[str, str]:
    values: dict[str, str] = {}
    if not os.path.exists(path):
        return values
    with open(path, "r", encoding="utf-8") as f:
        for raw_line in f:
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            val = val.strip()
            if len(val) >= 2 and ((val[0] == val[-1] == '"') or (val[0] == val[-1] == "'")):
                val = val[1:-1]
            values[key] = val
    return values


_DOTENV = load_dotenv(ENV_FILE)


def get_cfg(key: str, default: str = "") -> str:
    return os.environ.get(key, _DOTENV.get(key, default))


def get_cfg_int(key: str, default: int) -> int:
    raw = get_cfg(key, str(default)).strip()
    try:
        return int(raw)
    except ValueError:
        return default


def get_cfg_bool(key: str, default: bool) -> bool:
    raw = get_cfg(key, "true" if default else "false").strip().lower()
    return raw in ("1", "true", "yes", "on")


HOST = get_cfg("HOST", "0.0.0.0")
PORT = get_cfg_int("PORT", 8000)
ADMIN_PIN = get_cfg("ADMIN_PIN", "1234")
API_TOKEN = get_cfg("API_TOKEN", "")
REQUIRE_TOKEN_FOR_GET = get_cfg_bool("REQUIRE_TOKEN_FOR_GET", False)
BUDGET_PATH = "/" + get_cfg("BUDGET_PATH", "/api/budget").strip("/")
MINUTES_PER_CORRECT = max(1, get_cfg_int("MINUTES_PER_CORRECT", 15))
DAILY_CAP_MINUTES = max(1, get_cfg_int("DAILY_CAP_MINUTES", 120))
WRONG_COOLDOWN_SECONDS = max(0, get_cfg_int("WRONG_COOLDOWN_SECONDS", 60))

SECONDS_PER_CORRECT = MINUTES_PER_CORRECT * 60
DAILY_CAP_SECONDS = DAILY_CAP_MINUTES * 60

BUDGET_PATHS = {BUDGET_PATH, "/api/budget", "/budget"}

ALLOWED_STATIC_EXACT = {
    "/",
    "/index.html",
    "/styles.css",
    "/app.js",
    "/favicon.ico",
}
ALLOWED_STATIC_PREFIXES = ("/vendor/",)

# Load exercises once on startup (stays server-side!)
with open(EXERCISES_FILE, "r", encoding="utf-8") as _ef:
    EXERCISES: list[dict[str, Any]] = json.load(_ef)
EX_BY_ID: dict[int, dict[str, Any]] = {int(ex["id"]): ex for ex in EXERCISES}

STATE_LOCK = threading.Lock()
PIN_FAIL_LOCK = threading.Lock()
PIN_FAILURES: dict[str, dict[str, Any]] = {}


def today_str() -> str:
    return datetime.datetime.now().date().isoformat()


def utc_now_iso() -> str:
    return datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def default_state() -> dict[str, Any]:
    return {
        "solvedIds": [],
        "history": [],
        "activeTest": None,
        "theme": "light",
        "budget": {
            "secondsLeft": 0,
            "dailyEarnedDate": today_str(),
            "dailyEarnedSeconds": 0,
            "totalEarnedSeconds": 0,
            "totalSpentSeconds": 0,
        },
        "cooldowns": {},
        "creditLog": [],
    }


def _normalize_state(data: dict[str, Any]) -> dict[str, Any]:
    base = default_state()
    if isinstance(data.get("solvedIds"), list):
        base["solvedIds"] = [int(x) for x in data["solvedIds"] if int(x) in EX_BY_ID]
    if isinstance(data.get("history"), list):
        base["history"] = data["history"]
    if isinstance(data.get("activeTest"), dict):
        base["activeTest"] = data["activeTest"]
    if data.get("theme") in ("light", "dark"):
        base["theme"] = data["theme"]
    if isinstance(data.get("budget"), dict):
        b = data["budget"]
        base["budget"]["secondsLeft"] = max(0, int(round(float(b.get("secondsLeft", 0)))))
        base["budget"]["dailyEarnedDate"] = str(b.get("dailyEarnedDate") or today_str())
        base["budget"]["dailyEarnedSeconds"] = max(0, int(round(float(b.get("dailyEarnedSeconds", 0)))))
        base["budget"]["totalEarnedSeconds"] = max(0, int(round(float(b.get("totalEarnedSeconds", 0)))))
        base["budget"]["totalSpentSeconds"] = max(0, int(round(float(b.get("totalSpentSeconds", 0)))))
    if isinstance(data.get("cooldowns"), dict):
        now_ts = int(time.time())
        base["cooldowns"] = {
            str(k): int(v)
            for k, v in data["cooldowns"].items()
            if isinstance(v, (int, float)) and int(v) > now_ts
        }
    if isinstance(data.get("creditLog"), list):
        base["creditLog"] = data["creditLog"][:250]
    _rollover_daily_if_needed(base)
    return base


def _rollover_daily_if_needed(state: dict[str, Any]) -> bool:
    today = today_str()
    budget = state["budget"]
    if budget.get("dailyEarnedDate") != today:
        budget["dailyEarnedDate"] = today
        budget["dailyEarnedSeconds"] = 0
        return True
    return False


def load_state_unlocked() -> dict[str, Any]:
    if not os.path.exists(STATE_FILE):
        return default_state()
    try:
        with open(STATE_FILE, "r", encoding="utf-8") as f:
            raw = json.load(f)
        if not isinstance(raw, dict):
            return default_state()
        return _normalize_state(raw)
    except Exception:
        return default_state()


def save_state_unlocked(state: dict[str, Any]) -> None:
    tmp_path = STATE_FILE + ".tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        json.dump(state, f, ensure_ascii=False, indent=2)
    os.replace(tmp_path, STATE_FILE)


def append_credit_log(
    state: dict[str, Any],
    entry_type: str,
    delta_seconds: int,
    reason: str,
    coalesce_spend: bool = False,
) -> None:
    now_iso = utc_now_iso()
    now_ts = int(time.time())
    balance = int(state["budget"]["secondsLeft"])
    logs: list[dict[str, Any]] = state.setdefault("creditLog", [])

    if coalesce_spend and entry_type == "spend" and logs:
        latest = logs[0]
        if (
            latest.get("type") == "spend"
            and latest.get("source") == reason
            and now_ts - int(latest.get("lastTs", 0)) <= 600
        ):
            latest["deltaSeconds"] = int(latest.get("deltaSeconds", 0)) + delta_seconds
            latest["balanceSeconds"] = balance
            latest["time"] = now_iso
            latest["lastTs"] = now_ts
            spent_mins = abs(latest["deltaSeconds"]) / 60.0
            latest["reason"] = f"{reason} ({spent_mins:.1f} min)"
            return

    entry: dict[str, Any] = {
        "time": now_iso,
        "type": entry_type,
        "deltaSeconds": delta_seconds,
        "balanceSeconds": balance,
        "reason": reason,
        "source": reason,
        "lastTs": now_ts,
    }
    if entry_type == "spend":
        spent_mins = abs(delta_seconds) / 60.0
        entry["reason"] = f"{reason} ({spent_mins:.1f} min)"
    logs.insert(0, entry)
    if len(logs) > 250:
        del logs[250:]


def award_credits_unlocked(state: dict[str, Any], correct_count: int, reason: str) -> tuple[int, bool]:
    _rollover_daily_if_needed(state)
    budget = state["budget"]
    remaining_cap = max(0, DAILY_CAP_SECONDS - int(budget["dailyEarnedSeconds"]))
    requested = max(0, int(correct_count)) * SECONDS_PER_CORRECT
    awarded = min(requested, remaining_cap)

    if awarded > 0:
        budget["secondsLeft"] = int(budget["secondsLeft"]) + awarded
        budget["dailyEarnedSeconds"] = int(budget["dailyEarnedSeconds"]) + awarded
        budget["totalEarnedSeconds"] = int(budget["totalEarnedSeconds"]) + awarded
        append_credit_log(state, "earn", awarded, reason)

    capped_today = int(budget["dailyEarnedSeconds"]) >= DAILY_CAP_SECONDS
    return awarded, capped_today


def budget_payload(state: dict[str, Any]) -> dict[str, Any]:
    _rollover_daily_if_needed(state)
    b = state["budget"]
    sec_left = max(0, int(b["secondsLeft"]))
    earned_sec = max(0, int(b["dailyEarnedSeconds"]))
    rem_daily_sec = max(0, DAILY_CAP_SECONDS - earned_sec)
    return {
        "hours_left": round(sec_left / 3600.0, 4),
        "minutes_left": round(sec_left / 60.0, 2),
        "seconds_left": sec_left,
        "earned_today_minutes": round(earned_sec / 60.0, 2),
        "earned_today_hours": round(earned_sec / 3600.0, 4),
        "daily_cap_minutes": DAILY_CAP_MINUTES,
        "daily_cap_hours": round(DAILY_CAP_MINUTES / 60.0, 4),
        "remaining_daily_earn_minutes": round(rem_daily_sec / 60.0, 2),
        "minutes_per_correct": MINUTES_PER_CORRECT,
        "date": b["dailyEarnedDate"],
        "server_time": utc_now_iso(),
    }


def sanitize_exercise(
    ex: dict[str, Any],
    solved_set: set[int],
    is_admin: bool,
    cooldowns: dict[str, int],
) -> dict[str, Any]:
    ex_id = int(ex["id"])
    solved = ex_id in solved_set
    now_ts = int(time.time())
    cd_until = int(cooldowns.get(str(ex_id), 0))
    if cd_until <= now_ts:
        cd_until = 0

    out: dict[str, Any] = {
        "id": ex_id,
        "topic": ex["topic"],
        "source": ex["source"],
        "question": ex["question"],
        "options": ex["options"],
        "solved": solved,
        "cooldownUntil": cd_until,
    }
    if "svg" in ex and ex["svg"]:
        out["svg"] = ex["svg"]
    if solved or is_admin:
        out["correctIndex"] = ex["correctIndex"]
        out["explanation"] = ex["explanation"]
    return out


class MathPracticeHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def log_message(self, format: str, *args: Any) -> None:
        ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print(f"[{ts}] {self.address_string()} - {format % args}", flush=True)

    # --- Helpers ---
    def _send_json(self, payload: dict[str, Any], status: int = 200) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> tuple[dict[str, Any] | None, str | None]:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None, "Invalid Content-Length"
        if length < 0 or length > 2_000_000:
            return None, "Payload too large"
        if length == 0:
            return {}, None
        raw = self.rfile.read(length)
        try:
            parsed = json.loads(raw.decode("utf-8"))
        except Exception:
            return None, "Invalid JSON body"
        if not isinstance(parsed, dict):
            return None, "JSON body must be an object"
        return parsed, None

    def _extract_api_token(self) -> str:
        token = self.headers.get("X-API-Token", "").strip()
        if token:
            return token
        auth = self.headers.get("Authorization", "").strip()
        if auth.lower().startswith("bearer "):
            return auth[7:].strip()
        return ""

    def _check_api_token(self) -> bool:
        if not API_TOKEN:
            return True
        provided = self._extract_api_token()
        if not provided:
            return False
        return hmac.compare_digest(provided, API_TOKEN)

    def _is_admin_request(self) -> bool:
        pin = self.headers.get("X-Admin-Pin", "").strip()
        if not pin:
            return False
        return hmac.compare_digest(pin, ADMIN_PIN)

    def _verify_admin_with_rate_limit(self, pin: str) -> tuple[bool, int]:
        client_ip = self.client_address[0]
        now = time.time()
        with PIN_FAIL_LOCK:
            rec = PIN_FAILURES.get(client_ip, {"count": 0, "lockUntil": 0.0})
            if now < rec["lockUntil"]:
                return False, int(math.ceil(rec["lockUntil"] - now))
            if hmac.compare_digest(pin.strip(), ADMIN_PIN):
                PIN_FAILURES.pop(client_ip, None)
                return True, 0
            rec["count"] = int(rec.get("count", 0)) + 1
            if rec["count"] >= 5:
                rec["lockUntil"] = now + 30.0
                rec["count"] = 0
            PIN_FAILURES[client_ip] = rec
            return False, 0

    def _is_allowed_static_path(self, raw_path: str) -> bool:
        norm = posixpath.normpath(raw_path)
        if not norm.startswith("/"):
            return False
        if ".." in norm.split("/"):
            return False
        if norm in ALLOWED_STATIC_EXACT:
            return True
        for prefix in ALLOWED_STATIC_PREFIXES:
            if norm.startswith(prefix):
                return True
        return False

    # --- GET Routes ---
    def do_GET(self) -> None:
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path.rstrip("/") or "/"

        if path in BUDGET_PATHS:
            if REQUIRE_TOKEN_FOR_GET and not self._check_api_token():
                self._send_json({"error": "Unauthorized"}, status=401)
                return
            with STATE_LOCK:
                state = load_state_unlocked()
                if _rollover_daily_if_needed(state):
                    save_state_unlocked(state)
                payload = budget_payload(state)
            self._send_json(payload)
            return

        if path == "/api/state":
            is_admin = self._is_admin_request()
            with STATE_LOCK:
                state = load_state_unlocked()
                if _rollover_daily_if_needed(state):
                    save_state_unlocked(state)
                payload = {
                    "solvedIds": state["solvedIds"],
                    "history": state["history"],
                    "activeTest": state["activeTest"],
                    "theme": state["theme"],
                    "cooldowns": state["cooldowns"],
                    "creditLog": state["creditLog"][:60],
                    "budget": budget_payload(state),
                    "config": {
                        "minutesPerCorrect": MINUTES_PER_CORRECT,
                        "dailyCapMinutes": DAILY_CAP_MINUTES,
                        "wrongCooldownSeconds": WRONG_COOLDOWN_SECONDS,
                        "budgetPath": BUDGET_PATH,
                    },
                    "isAdmin": is_admin,
                }
            self._send_json(payload)
            return

        if path == "/api/exercises":
            is_admin = self._is_admin_request()
            with STATE_LOCK:
                state = load_state_unlocked()
                solved_set = set(state["solvedIds"])
                cooldowns = state["cooldowns"]
            items = [sanitize_exercise(ex, solved_set, is_admin, cooldowns) for ex in EXERCISES]
            self._send_json({"exercises": items, "total": len(items), "isAdmin": is_admin})
            return

        if path == "/api/admin/export":
            if not self._is_admin_request():
                self._send_json({"error": "Admin PIN required"}, status=401)
                return
            with STATE_LOCK:
                state = load_state_unlocked()
            self._send_json(state)
            return

        if path.startswith("/api/"):
            self._send_json({"error": "Not found"}, status=404)
            return

        if not self._is_allowed_static_path(path):
            self.send_error(403, "Forbidden")
            return

        super().do_GET()

    # --- POST Routes ---
    def do_POST(self) -> None:
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path.rstrip("/") or "/"

        if path in BUDGET_PATHS:
            self._handle_post_budget()
            return
        if path == "/api/theme":
            self._handle_post_theme()
            return
        if path == "/api/quick/next":
            self._handle_quick_next()
            return
        if path == "/api/quick/answer":
            self._handle_quick_answer()
            return
        if path == "/api/test/start":
            self._handle_test_start()
            return
        if path == "/api/test/save":
            self._handle_test_save()
            return
        if path == "/api/test/abandon":
            self._handle_test_abandon()
            return
        if path == "/api/test/submit":
            self._handle_test_submit()
            return
        if path == "/api/admin/verify":
            self._handle_admin_verify()
            return
        if path == "/api/admin/budget":
            self._handle_admin_budget()
            return
        if path == "/api/admin/solved":
            self._handle_admin_solved()
            return
        if path == "/api/admin/clear_history":
            self._handle_admin_clear_history()
            return

        self._send_json({"error": "Not found"}, status=404)

    def _handle_post_budget(self) -> None:
        if not self._check_api_token():
            self._send_json({"error": "Unauthorized: invalid or missing API token"}, status=401)
            return

        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err or "Bad request"}, status=400)
            return

        deduct_seconds: float | None = None
        for key, mult in (
            ("seconds", 1.0),
            ("reduce_seconds", 1.0),
            ("minutes", 60.0),
            ("reduce_minutes", 60.0),
            ("hours", 3600.0),
            ("reduce_hours", 3600.0),
        ):
            if key in body and body[key] is not None:
                try:
                    val = float(body[key])
                except (TypeError, ValueError):
                    self._send_json({"error": f"Invalid numeric value for '{key}'"}, status=400)
                    return
                if math.isnan(val) or math.isinf(val) or val < 0:
                    self._send_json({"error": f"'{key}' must be a non-negative number"}, status=400)
                    return
                deduct_seconds = val * mult
                break

        if deduct_seconds is None:
            self._send_json(
                {
                    "error": "Provide one of: hours, minutes, seconds (or reduce_hours, reduce_minutes, reduce_seconds)"
                },
                status=400,
            )
            return

        deduct_int = int(round(deduct_seconds))
        source = str(body.get("source") or body.get("reason") or "Gaming PC").strip()[:120]

        with STATE_LOCK:
            state = load_state_unlocked()
            _rollover_daily_if_needed(state)
            before = int(state["budget"]["secondsLeft"])
            actual_deducted = min(before, deduct_int)
            state["budget"]["secondsLeft"] = max(0, before - deduct_int)
            if actual_deducted > 0:
                state["budget"]["totalSpentSeconds"] = int(state["budget"]["totalSpentSeconds"]) + actual_deducted
                append_credit_log(state, "spend", -actual_deducted, source, coalesce_spend=True)
            save_state_unlocked(state)
            payload = budget_payload(state)
            payload["deducted_seconds"] = actual_deducted
            payload["deducted_minutes"] = round(actual_deducted / 60.0, 2)
            payload["deducted_hours"] = round(actual_deducted / 3600.0, 4)

        self._send_json(payload)

    def _handle_post_theme(self) -> None:
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return
        theme = body.get("theme")
        if theme not in ("light", "dark"):
            self._send_json({"error": "theme must be 'light' or 'dark'"}, status=400)
            return
        with STATE_LOCK:
            state = load_state_unlocked()
            state["theme"] = theme
            save_state_unlocked(state)
        self._send_json({"ok": True, "theme": theme})

    def _handle_quick_next(self) -> None:
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return
        topic = str(body.get("topic") or "all")
        exclude_id = body.get("excludeId")

        with STATE_LOCK:
            state = load_state_unlocked()
            solved_set = set(state["solvedIds"])
            cooldowns = state["cooldowns"]
            now_ts = int(time.time())

            candidates = [
                ex
                for ex in EXERCISES
                if int(ex["id"]) not in solved_set and (topic == "all" or ex["topic"] == topic)
            ]
            if not candidates:
                self._send_json({"exercise": None, "remainingUnsolved": 0, "budget": budget_payload(state)})
                return

            ready = [ex for ex in candidates if int(cooldowns.get(str(ex["id"]), 0)) <= now_ts]
            pool = ready if ready else candidates
            if exclude_id is not None and len(pool) > 1:
                pool = [ex for ex in pool if int(ex["id"]) != int(exclude_id)]

            if ready:
                chosen = random.choice(pool)
            else:
                # All remaining candidates are on cooldown; return the one closest to ready
                chosen = min(pool, key=lambda ex: int(cooldowns.get(str(ex["id"]), 0)))

            ex_out = sanitize_exercise(chosen, solved_set, False, cooldowns)
            cd_rem = max(0, ex_out["cooldownUntil"] - now_ts)
            self._send_json(
                {
                    "exercise": ex_out,
                    "remainingUnsolved": len(candidates),
                    "cooldownRemainingSeconds": cd_rem,
                    "budget": budget_payload(state),
                }
            )

    def _handle_quick_answer(self) -> None:
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return
        try:
            ex_id = int(body.get("id"))
            chosen_idx = int(body.get("chosenIndex"))
        except (TypeError, ValueError):
            self._send_json({"error": "id and chosenIndex must be integers"}, status=400)
            return

        ex = EX_BY_ID.get(ex_id)
        if not ex:
            self._send_json({"error": "Exercise not found"}, status=404)
            return
        if chosen_idx < 0 or chosen_idx >= len(ex["options"]):
            self._send_json({"error": "Invalid option index"}, status=400)
            return

        with STATE_LOCK:
            state = load_state_unlocked()
            now_ts = int(time.time())
            cd_until = int(state["cooldowns"].get(str(ex_id), 0))
            if cd_until > now_ts:
                self._send_json(
                    {
                        "error": "Exercise is on cooldown",
                        "cooldownRemainingSeconds": cd_until - now_ts,
                        "cooldownUntil": cd_until,
                    },
                    status=429,
                )
                return

            is_correct = chosen_idx == int(ex["correctIndex"])
            if is_correct:
                already_solved = ex_id in state["solvedIds"]
                awarded_sec = 0
                capped_today = int(state["budget"]["dailyEarnedSeconds"]) >= DAILY_CAP_SECONDS
                if not already_solved:
                    state["solvedIds"].append(ex_id)
                    state["cooldowns"].pop(str(ex_id), None)
                    awarded_sec, capped_today = award_credits_unlocked(
                        state, 1, f"Quick Practice: Solved #{ex_id}"
                    )
                save_state_unlocked(state)
                self._send_json(
                    {
                        "correct": True,
                        "alreadySolved": already_solved,
                        "correctIndex": ex["correctIndex"],
                        "explanation": ex["explanation"],
                        "earnedSeconds": awarded_sec,
                        "earnedMinutes": round(awarded_sec / 60.0, 2),
                        "cappedToday": capped_today,
                        "solvedIds": state["solvedIds"],
                        "budget": budget_payload(state),
                    }
                )
            else:
                new_cd = now_ts + WRONG_COOLDOWN_SECONDS
                if WRONG_COOLDOWN_SECONDS > 0:
                    state["cooldowns"][str(ex_id)] = new_cd
                save_state_unlocked(state)
                self._send_json(
                    {
                        "correct": False,
                        "cooldownSeconds": WRONG_COOLDOWN_SECONDS,
                        "cooldownUntil": new_cd,
                        "budget": budget_payload(state),
                    }
                )

    def _handle_test_start(self) -> None:
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return
        try:
            req_size = int(body.get("size", 20))
        except (TypeError, ValueError):
            req_size = 20
        req_size = max(1, min(20, req_size))

        with STATE_LOCK:
            state = load_state_unlocked()
            solved_set = set(state["solvedIds"])
            unsolved = [ex for ex in EXERCISES if int(ex["id"]) not in solved_set]
            if not unsolved:
                self._send_json({"error": "No unsolved exercises remaining"}, status=400)
                return
            chosen = random.sample(unsolved, min(req_size, len(unsolved)))
            state["activeTest"] = {
                "questionIds": [int(ex["id"]) for ex in chosen],
                "answers": {},
                "startTime": int(time.time() * 1000),
            }
            save_state_unlocked(state)
            self._send_json({"activeTest": state["activeTest"]})

    def _handle_test_save(self) -> None:
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return
        answers = body.get("answers")
        if not isinstance(answers, dict):
            self._send_json({"error": "answers must be an object"}, status=400)
            return

        with STATE_LOCK:
            state = load_state_unlocked()
            if not state.get("activeTest"):
                self._send_json({"error": "No active test"}, status=400)
                return
            valid_ids = {str(qid) for qid in state["activeTest"]["questionIds"]}
            clean_answers: dict[str, int] = {}
            for k, v in answers.items():
                if str(k) in valid_ids and isinstance(v, int) and 0 <= v <= 3:
                    clean_answers[str(k)] = v
            state["activeTest"]["answers"] = clean_answers
            save_state_unlocked(state)
        self._send_json({"ok": True})

    def _handle_test_abandon(self) -> None:
        with STATE_LOCK:
            state = load_state_unlocked()
            state["activeTest"] = None
            save_state_unlocked(state)
        self._send_json({"ok": True})

    def _handle_test_submit(self) -> None:
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return

        with STATE_LOCK:
            state = load_state_unlocked()
            active = state.get("activeTest")
            if not active or not isinstance(active.get("questionIds"), list):
                self._send_json({"error": "No active test to submit"}, status=400)
                return

            # Allow final answers map in submit payload
            submitted_answers = body.get("answers")
            if isinstance(submitted_answers, dict):
                answers = {str(k): v for k, v in submitted_answers.items()}
            else:
                answers = {str(k): v for k, v in (active.get("answers") or {}).items()}

            q_ids = [int(qid) for qid in active["questionIds"] if int(qid) in EX_BY_ID]
            elapsed_ms = max(0, int(time.time() * 1000) - int(active.get("startTime") or int(time.time() * 1000)))

            correct_count = 0
            wrong_count = 0
            blank_count = 0
            newly_solved: list[int] = []
            details: list[dict[str, Any]] = []

            for qid in q_ids:
                ex = EX_BY_ID[qid]
                raw_choice = answers.get(str(qid))
                chosen = int(raw_choice) if isinstance(raw_choice, int) else None
                if chosen is None:
                    blank_count += 1
                    status = "blank"
                elif chosen == int(ex["correctIndex"]):
                    correct_count += 1
                    status = "correct"
                    if qid not in state["solvedIds"]:
                        state["solvedIds"].append(qid)
                        newly_solved.append(qid)
                        state["cooldowns"].pop(str(qid), None)
                else:
                    wrong_count += 1
                    status = "wrong"

                item: dict[str, Any] = {
                    "id": qid,
                    "chosen": chosen,
                    "status": status,
                }
                # Only reveal solution for questions the student solved (prevents peeking via blank/guess)
                if status == "correct" or qid in state["solvedIds"]:
                    item["correctIndex"] = ex["correctIndex"]
                    item["explanation"] = ex["explanation"]
                details.append(item)

            score = correct_count * 1.0 + wrong_count * (-0.25)
            # Net-score gating prevents random-guessing a 20-question test for free credits
            credit_eligible = min(len(newly_solved), max(0, int(math.floor(score))))
            awarded_sec, capped_today = award_credits_unlocked(
                state,
                credit_eligible,
                f"Test ({len(q_ids)}Q): {correct_count} correct, score {score:.2f}",
            )

            history_entry = {
                "date": utc_now_iso(),
                "totalQuestions": len(q_ids),
                "correct": correct_count,
                "wrong": wrong_count,
                "blank": blank_count,
                "score": score,
                "elapsedMs": elapsed_ms,
                "newlySolvedCount": len(newly_solved),
                "earnedMinutes": round(awarded_sec / 60.0, 2),
            }
            state["history"].insert(0, history_entry)
            state["activeTest"] = None
            save_state_unlocked(state)

            self._send_json(
                {
                    "details": details,
                    "correctCount": correct_count,
                    "wrongCount": wrong_count,
                    "blankCount": blank_count,
                    "score": score,
                    "maxScore": len(q_ids),
                    "elapsedMs": elapsed_ms,
                    "newlySolvedCount": len(newly_solved),
                    "creditEligibleCount": credit_eligible,
                    "earnedSeconds": awarded_sec,
                    "earnedMinutes": round(awarded_sec / 60.0, 2),
                    "cappedToday": capped_today,
                    "solvedIds": state["solvedIds"],
                    "history": state["history"],
                    "budget": budget_payload(state),
                }
            )

    # --- Admin Routes ---
    def _handle_admin_verify(self) -> None:
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return
        pin = str(body.get("pin") or self.headers.get("X-Admin-Pin") or "")
        ok, retry_after = self._verify_admin_with_rate_limit(pin)
        if retry_after > 0:
            self._send_json(
                {"ok": False, "error": f"Too many attempts. Try again in {retry_after}s."},
                status=429,
            )
            return
        if not ok:
            self._send_json({"ok": False, "error": "Invalid Admin PIN"}, status=401)
            return
        self._send_json({"ok": True})

    def _handle_admin_budget(self) -> None:
        if not self._is_admin_request():
            self._send_json({"error": "Admin PIN required"}, status=401)
            return
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return
        action = str(body.get("action") or "")
        note = str(body.get("note") or "").strip()[:100]

        with STATE_LOCK:
            state = load_state_unlocked()
            _rollover_daily_if_needed(state)
            b = state["budget"]

            if action == "add":
                try:
                    mins = float(body.get("minutes", 0))
                except (TypeError, ValueError):
                    self._send_json({"error": "Invalid minutes"}, status=400)
                    return
                delta = int(round(mins * 60))
                before = int(b["secondsLeft"])
                b["secondsLeft"] = max(0, before + delta)
                actual = int(b["secondsLeft"]) - before
                label = f"Admin adjustment ({mins:+.0f} min)" + (f": {note}" if note else "")
                append_credit_log(state, "admin", actual, label)
            elif action == "set":
                try:
                    mins = max(0.0, float(body.get("minutes", 0)))
                except (TypeError, ValueError):
                    self._send_json({"error": "Invalid minutes"}, status=400)
                    return
                before = int(b["secondsLeft"])
                b["secondsLeft"] = int(round(mins * 60))
                actual = int(b["secondsLeft"]) - before
                label = f"Admin set budget to {mins:.0f} min" + (f": {note}" if note else "")
                append_credit_log(state, "admin", actual, label)
            elif action == "reset_daily_cap":
                b["dailyEarnedSeconds"] = 0
                b["dailyEarnedDate"] = today_str()
                append_credit_log(state, "admin", 0, "Admin reset today's earning cap")
            else:
                self._send_json({"error": "Unknown action (use add, set, reset_daily_cap)"}, status=400)
                return

            save_state_unlocked(state)
            self._send_json({"ok": True, "budget": budget_payload(state), "creditLog": state["creditLog"][:60]})

    def _handle_admin_solved(self) -> None:
        if not self._is_admin_request():
            self._send_json({"error": "Admin PIN required"}, status=401)
            return
        body, err = self._read_json_body()
        if err or body is None:
            self._send_json({"error": err}, status=400)
            return
        action = str(body.get("action") or "")

        with STATE_LOCK:
            state = load_state_unlocked()
            if action == "set":
                try:
                    ex_id = int(body.get("id"))
                except (TypeError, ValueError):
                    self._send_json({"error": "Invalid exercise id"}, status=400)
                    return
                if ex_id not in EX_BY_ID:
                    self._send_json({"error": "Exercise not found"}, status=404)
                    return
                solved = bool(body.get("solved"))
                if solved and ex_id not in state["solvedIds"]:
                    state["solvedIds"].append(ex_id)
                elif not solved and ex_id in state["solvedIds"]:
                    state["solvedIds"].remove(ex_id)
            elif action == "reset_all":
                state["solvedIds"] = []
                state["cooldowns"] = {}
                state["activeTest"] = None
                append_credit_log(state, "admin", 0, "Admin reset all solved exercises")
            else:
                self._send_json({"error": "Unknown action (use set or reset_all)"}, status=400)
                return

            save_state_unlocked(state)
            self._send_json({"ok": True, "solvedIds": state["solvedIds"]})

    def _handle_admin_clear_history(self) -> None:
        if not self._is_admin_request():
            self._send_json({"error": "Admin PIN required"}, status=401)
            return
        with STATE_LOCK:
            state = load_state_unlocked()
            state["history"] = []
            save_state_unlocked(state)
        self._send_json({"ok": True, "history": []})


class ReusableThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    if not os.path.exists(ENV_FILE):
        print(f"WARNING: {ENV_FILE} not found. Copy .env.example to .env and customize ADMIN_PIN and API_TOKEN.")
    if ADMIN_PIN == "1234":
        print("WARNING: ADMIN_PIN is still the default '1234'. Change it in .env!")
    if not API_TOKEN:
        print("WARNING: API_TOKEN is empty. POST /api/budget is unauthenticated.")

    with ReusableThreadingHTTPServer((HOST, PORT), MathPracticeHandler) as httpd:
        print(f"Serving Math Practice Lab at http://{HOST}:{PORT}")
        print(f"Budget API endpoint: GET/POST http://{HOST}:{PORT}{BUDGET_PATH}")
        print(f"Rules: +{MINUTES_PER_CORRECT} min/correct | Daily earn cap: {DAILY_CAP_MINUTES} min | Cooldown: {WRONG_COOLDOWN_SECONDS}s")
        httpd.serve_forever()
