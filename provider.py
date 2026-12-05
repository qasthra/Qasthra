# provider.py -- Qasthra public API (premium only)
# Setup:  pip install flask requests
# Run:    export SUPABASE_SERVICE_KEY=your_secret_key  then  python provider.py
import hashlib
import os
import threading
import time
from datetime import datetime, timedelta, timezone

import requests
from flask import Flask, jsonify, request

SB_URL = "https://hwffsxhonbymzwomhoyd.supabase.co"
SB_KEY = os.environ.get("SUPABASE_SERVICE_KEY", "")
HOST = os.environ.get("QASTHRA_HOST", "0.0.0.0")
PORT = int(os.environ.get("QASTHRA_PORT", "8787"))
PAGE = 20

# endpoint: (database function, query argument, per minute, per day)
EP = {
    "worlds": ("search_worlds", "q", 50, 1000),
    "qasdats": ("browse_qasdats", "p_query", 250, 5000),
    "accounts": ("search_accounts", "q", 10, 100),
}

# only these public fields ever leave the server
KEEP = {
    "worlds": ("title", "coords", "description", "authors", "verified", "visits", "favicon"),
    "qasdats": ("id", "title", "author", "description", "properties", "votes", "credibility", "up", "down", "version", "published_at"),
    "accounts": ("username", "full_name", "bio", "partners_count", "contributions_count", "avatar_url", "cover_url", "frame_id", "avatar_preset", "banner_preset"),
}

app = Flask(__name__)
app.json.sort_keys = False
HITS = {}
LOCK = threading.Lock()


def fail(code, message, status, headers=None):
    r = jsonify({"error": code, "message": message})
    r.status_code = status
    for k, v in (headers or {}).items():
        r.headers[k] = v
    return r


def norm(s):
    return " ".join(str(s).lower().split())[:60]


def minute_wait(who, ep, cap):
    now = time.time()
    with LOCK:
        if len(HITS) > 5000:
            for k in [k for k, v in HITS.items() if not v or now - v[-1] > 60]:
                del HITS[k]
        q = [t for t in HITS.get((who, ep), []) if now - t < 60]
        if len(q) >= cap:
            HITS[(who, ep)] = q
            return int(60 - (now - q[0])) + 1
        q.append(now)
        HITS[(who, ep)] = q
    return 0


def secs_to_midnight():
    n = datetime.now(timezone.utc)
    t = (n + timedelta(days=1)).replace(hour=0, minute=0, second=0, microsecond=0)
    return int((t - n).total_seconds()) + 1


def rpc(fn, body):
    h = {"apikey": SB_KEY}
    if SB_KEY.startswith("eyJ"):
        h["Authorization"] = "Bearer " + SB_KEY
    r = requests.post(SB_URL + "/rest/v1/rpc/" + fn, json=body, headers=h, timeout=10)
    print("SUPABASE ERROR:", r.status_code, r.text, flush=True); r.raise_for_status()
    return r.json()


def clean(ep, row):
    if isinstance(row, dict) and len(row) == 1 and isinstance(next(iter(row.values())), dict):
        row = next(iter(row.values()))
    if not isinstance(row, dict):
        return None
    if ep == "qasdats" and row.get("status") != "published":
        return None
    return {k: row.get(k) for k in KEEP[ep] if k in row}


def serve(ep):
    fn, arg, per_min, per_day = EP[ep]
    h = request.headers.get("Authorization", "")
    key = h[7:].strip() if h[:7].lower() == "bearer " else ""
    if not (key.startswith("qk_") and 20 <= len(key) <= 80):
        return fail("invalid_key", "Send your key as Authorization: Bearer qk_...", 401)
    q = norm(request.args.get("q", ""))
    if not q:
        return fail("missing_query", "Add ?q=your search.", 400)
    try:
        limit = min(max(int(request.args.get("limit", PAGE)), 1), PAGE)
        offset = min(max(int(request.args.get("offset", 0)), 0), 100000)
    except ValueError:
        return fail("bad_paging", "limit and offset must be whole numbers.", 400)
    who = hashlib.sha256(key.encode()).hexdigest()
    wait = minute_wait(who, ep, per_min)
    if wait:
        return fail("rate_limited", "Too many requests this minute.", 429, {"Retry-After": str(wait)})
    try:
        state = rpc("api_check", {"p_hash": who, "p_ep": ep, "p_limit": per_day})
    except Exception:
        return fail("upstream_error", "Qasthra is unavailable. Try again shortly.", 502)
    if state == "invalid_key":
        return fail("invalid_key", "That key is not valid or was revoked.", 401)
    if state == "premium_required":
        return fail("premium_required", "The Qasthra API is for Premium accounts only.", 403)
    if state == "daily_limit":
        return fail("daily_limit", "Daily limit reached for " + ep + ".", 429, {"Retry-After": str(secs_to_midnight())})
    if state != "ok":
        return fail("upstream_error", "Qasthra is unavailable. Try again shortly.", 502)
    try:
        rows = rpc(fn, {arg: q, "p_limit": limit, "p_offset": offset})
        if not isinstance(rows, list):
            raise ValueError("bad rows")
    except Exception:
        return fail("upstream_error", "Qasthra is unavailable. Try again shortly.", 502)
    data = [c for c in (clean(ep, x) for x in rows) if c is not None]
    more = offset + len(rows) if len(rows) >= limit else None
    return jsonify({"endpoint": ep, "query": q, "limit": limit, "offset": offset, "count": len(data), "next_offset": more, "results": data})


for _ep in EP:
    app.add_url_rule("/v1/" + _ep, "ep_" + _ep, lambda e=_ep: serve(e))


@app.get("/")
def home():
    return jsonify({"name": "Qasthra API", "version": 1, "access": "premium", "auth": "Authorization: Bearer qk_...", "endpoints": {e: {"path": "/v1/" + e + "?q=", "per_minute": v[2], "per_day": v[3]} for e, v in EP.items()}})


@app.after_request
def cors(r):
    r.headers["Access-Control-Allow-Origin"] = "*"
    r.headers["Access-Control-Allow-Headers"] = "Authorization, Content-Type"
    r.headers["Cache-Control"] = "no-store"
    return r


if __name__ == "__main__":
    if not SB_KEY:
        raise SystemExit("Set SUPABASE_SERVICE_KEY first: export SUPABASE_SERVICE_KEY=your_secret_key")
    app.run(host=HOST, port=PORT, threaded=True)
