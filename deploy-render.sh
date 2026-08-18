#!/usr/bin/env bash
# Deploy the Glow & Go site to Render via the Render REST API.
#
# The live URL (https://<service-name>.onrender.com) is only assigned when the
# service is created, and SITE_URL is a build-time var — so going live is two
# phases:
#
#   Phase 1 — create the service (once):
#     RENDER_API_KEY=... bash deploy-render.sh create
#       → prints LIVE: https://glow-and-go.onrender.com and saves the service
#         id to .render-service.json (gitignored). First build uses the preview
#         URL + noindex — safe.
#
#   Phase 2 — point the site at the live URL and (re)deploy (every deploy,
#   including all future site changes):
#     RENDER_API_KEY=... SITE_URL=https://glow-and-go.onrender.com bash deploy-render.sh deploy
#       → sets env vars (DATABASE_URL is always forwarded from the shell —
#         PATCH replaces the FULL env-var list, so both are sent together),
#         triggers a deploy, and polls the URL until it returns 200.
#
# One-time prerequisites (an API key alone cannot do these):
#   1. This site must be in a GitHub repo and pushed:
#        cd /home/team/shared/site
#        git remote add origin <your-repo-url> && git push -u origin main
#   2. That repo must be connected to the Render account (dashboard → Account
#      settings → Git providers → connect GitHub, or during New + → Web Service).
#
# Alternatively (no scripting, recommended for the first deploy): dashboard →
# New + → Blueprint → pick the repo → Apply (reads render.yaml), then set env
# vars in the service's Environment tab. See render-runbook.md.
#
# Written against the public Render API docs (api.render.com). The first real
# run will confirm response shapes — on failure the raw response is printed.
set -euo pipefail
cd "$(dirname "$0")"

API="https://api.render.com/v1"
SERVICE_NAME="${RENDER_SERVICE_NAME:-glow-and-go}"
BRANCH="${RENDER_BRANCH:-main}"
STATE_FILE=".render-service.json"

auth_header() { printf 'Authorization: Bearer %s' "$RENDER_API_KEY"; }

die() { printf 'ERROR: %s\n' "$*" >&2; exit 1; }

require_key() { : "${RENDER_API_KEY:?set RENDER_API_KEY (the owner's Render API key)}"; }

# --- Phase 1: create the web service -----------------------------------------
if [ "${1:-}" = "create" ]; then
  require_key
  : "${GIT_REPO:?set GIT_REPO=https://github.com/<owner>/<repo> (the repo connected to Render)}"

  PAYLOAD="$(DATABASE_URL="${DATABASE_URL:-}" python3 -c '
import json, os
envs = []
if os.environ.get("DATABASE_URL"):
    envs.append({"key": "DATABASE_URL", "value": os.environ["DATABASE_URL"]})
print(json.dumps({
    "type": "web",
    "name": "glow-and-go",
    "runtime": "docker",
    "repo": "'"$GIT_REPO"'",
    "branch": "'"$BRANCH"'",
    "rootDir": ".",
    "dockerfilePath": "Dockerfile",
    "healthCheckPath": "/",
    "autoDeploy": True,
    "plan": "free",
    "envVars": envs,
}))')"

  echo "==> creating web service '$SERVICE_NAME' on Render (Docker runtime)..."
  RESP="$(curl -sS -w '\n%{http_code}' -X POST "$API/services" \
    -H "$(auth_header)" -H 'Content-Type: application/json' -d "$PAYLOAD")" \
    || die "create request failed (network/auth?)"
  BODY="${RESP%$'\n'*}"
  CODE="${RESP##*$'\n'}"
  [ "$CODE" = "201" ] || [ "$CODE" = "200" ] || {
    echo "create failed (HTTP $CODE) — raw response:" >&2
    echo "$BODY" >&2
    exit 1
  }
  echo "$BODY" > "$STATE_FILE"
  SID="$(printf '%s' "$BODY" | python3 -c '
import json,sys
d=json.load(sys.stdin)
print(d.get("service",{}).get("id") or d.get("id",""))')"
  URL="$(printf '%s' "$BODY" | python3 -c '
import json,sys
d=json.load(sys.stdin)
dd=d.get("serviceDetails",{})
print(dd.get("serviceDetails",{}).get("url") or dd.get("url") or "")')"
  echo "service id: $SID (saved in $STATE_FILE)"
  [ -n "$URL" ] && echo "LIVE: $URL"
  echo
  echo "NEXT (Phase 2):"
  echo "  RENDER_API_KEY=... SITE_URL=$URL bash deploy-render.sh deploy"
  exit 0
fi

# --- Phase 2: set env vars + (re)deploy --------------------------------------
if [ "${1:-}" = "deploy" ]; then
  require_key
  : "${SITE_URL:?set SITE_URL to the live URL, e.g. https://glow-and-go.onrender.com}"
  SID="${RENDER_SERVICE_ID:-}"
  if [ -z "$SID" ] && [ -f "$STATE_FILE" ]; then
    SID="$(python3 -c "import json; print(json.load(open('$STATE_FILE')).get('service',{}).get('id',''))")"
  fi
  [ -n "$SID" ] || die "no service id — run 'bash deploy-render.sh create' first, or set RENDER_SERVICE_ID"

  # PATCH replaces the ENTIRE env-var list — always include DATABASE_URL.
  PAYLOAD="$(DATABASE_URL="${DATABASE_URL:-}" SITE_URL="$SITE_URL" python3 -c '
import json, os
envs = []
if os.environ.get("DATABASE_URL"):
    envs.append({"key": "DATABASE_URL", "value": os.environ["DATABASE_URL"]})
envs.append({"key": "SITE_URL", "value": os.environ["SITE_URL"]})
print(json.dumps({"envVars": envs}))')"

  echo "==> setting env vars (DATABASE_URL + SITE_URL=$SITE_URL) on $SID..."
  curl -sS -o /dev/null -X PATCH "$API/services/$SID" \
    -H "$(auth_header)" -H 'Content-Type: application/json' -d "$PAYLOAD" \
    || die "env-var update failed"

  echo "==> triggering deploy..."
  curl -sS -o /dev/null -X POST "$API/services/$SID/deploys" \
    -H "$(auth_header)" -H 'Content-Type: application/json' \
    -d '{"clearCache":"do_not_clear"}' \
    || die "deploy trigger failed"

  echo "==> waiting for $SITE_URL to serve 200 (free tier cold start can take a minute)..."
  for _ in $(seq 1 60); do
    if curl -sf -o /dev/null --max-time 10 "$SITE_URL/"; then
      echo "LIVE: $SITE_URL"
      echo "Verify: grep -a 'canonical' <(curl -s $SITE_URL/) | head -1   (should show $SITE_URL)"
      echo "        curl -s $SITE_URL/robots.txt | tail -1                 (Sitemap line)"
      echo "        curl -s $SITE_URL/ | grep -c noindex                   (expect 0)"
      exit 0
    fi
    sleep 5
  done
  echo "timed out waiting for $SITE_URL — check the service logs on the dashboard" >&2
  exit 1
fi

cat <<'USAGE'
Usage:
  RENDER_API_KEY=... bash deploy-render.sh create   # first ever deploy (creates service, prints LIVE URL)
  RENDER_API_KEY=... SITE_URL=<live-url> bash deploy-render.sh deploy   # set env vars + redeploy (also: future changes)
Env: RENDER_API_KEY (required), DATABASE_URL (forwarded when set),
     GIT_REPO (create phase; the GitHub repo connected to Render),
     RENDER_SERVICE_ID / RENDER_SERVICE_NAME / RENDER_BRANCH (optional overrides).
USAGE
exit 1
