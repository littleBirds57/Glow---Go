#!/usr/bin/env bash
# Deploy the Glow & Go site to Render via the Render REST API.
#
# The live URL (https://<service-name>.onrender.com) is only assigned when the
# service is created, and SITE_URL is a build-time var — so going live is two
# phases:
#
#   Phase 1 — create the service (once):
#     RENDER_API_KEY=... RENDER_OWNER_ID=<workspace-id> \
#       GIT_REPO=https://github.com/<owner>/<repo> bash deploy-render.sh create
#       → prints LIVE: https://glow-and-go.onrender.com and saves the service
#         id to .render-service.json (gitignored). First build uses the preview
#         URL + noindex — safe.
#       RENDER_OWNER_ID is the Render workspace id (Settings page, or GET
#       /v1/owners); if omitted the script fetches it from /v1/owners (one
#       extra API call).
#
#   Phase 2 — point the site at the live URL and (re)deploy (every deploy,
#   including all future site changes):
#     RENDER_API_KEY=... SITE_URL=https://glow-and-go.onrender.com \
#       DATABASE_URL=<neon-conn> bash deploy-render.sh deploy
#       → PUT /services/{id}/env-vars (REPLACES the full env-var list, so
#         DATABASE_URL must always be re-sent alongside SITE_URL), triggers a
#         deploy, and polls the URL until it returns 200.
#
# One-time prerequisites (an API key alone cannot do these):
#   1. This site must be in a GitHub repo and pushed.
#   2. That repo must be connected to the Render account (dashboard → Account
#      settings → Git providers → connect GitHub, or during New + → Web Service).
#
# Render API field notes (verified empirically 2026-08-18 against the live API
# and the OpenAPI spec at https://api-docs.render.com/reference/create-service.md):
#   - POST /v1/services requires "type":"web_service" (NOT "web"), "name",
#     "ownerId", and a "serviceDetails" object.
#   - "autoDeploy" is a STRING enum ("yes"/"no"), not a boolean — a JSON
#     boolean makes the API return 400 "invalid JSON".
#   - Docker services need serviceDetails.runtime="docker" and
#     serviceDetails.envSpecificDetails.{dockerCommand,dockerContext,dockerfilePath}.
#   - Env vars are replaced via PUT /v1/services/{id}/env-vars (array body);
#     PATCH /v1/services/{id} does NOT accept envVars.
#   - The API rate limit is 20 requests / 30 min (429 with retry-after).
set -euo pipefail
cd "$(dirname "$0")"

API="https://api.render.com/v1"
SERVICE_NAME="${RENDER_SERVICE_NAME:-glow-and-go}"
BRANCH="${RENDER_BRANCH:-main}"
STATE_FILE=".render-service.json"

auth_header() { printf 'Authorization: Bearer %s' "$RENDER_API_KEY"; }

die() { printf 'ERROR: %s\n' "$*" >&2; exit 1; }

require_key() { : "${RENDER_API_KEY:?set RENDER_API_KEY (the owner Render API key)}"; }

# --- Phase 1: create the web service -----------------------------------------
if [ "${1:-}" = "create" ]; then
  require_key
  : "${GIT_REPO:?set GIT_REPO=https://github.com/<owner>/<repo> (the repo connected to Render)}"

  OWNER_ID="${RENDER_OWNER_ID:-}"
  if [ -z "$OWNER_ID" ]; then
    echo "==> fetching owner id from GET /v1/owners..."
    OWNER_ID="$(curl -sS -H "$(auth_header)" "$API/owners" | python3 -c '
import json,sys
d=json.load(sys.stdin)
print(d[0]["owner"]["id"] if isinstance(d,list) and d else "")')"
  fi
  [ -n "$OWNER_ID" ] || die "could not determine RENDER_OWNER_ID (workspace id) — set RENDER_OWNER_ID"

  PAYLOAD="$(DATABASE_URL="${DATABASE_URL:-}" python3 -c '
import json, os
envs = []
if os.environ.get("DATABASE_URL"):
    envs.append({"key": "DATABASE_URL", "value": os.environ["DATABASE_URL"]})
print(json.dumps({
    "type": "web_service",
    "name": "'"$SERVICE_NAME"'",
    "ownerId": "'"$OWNER_ID"'",
    "repo": "'"$GIT_REPO"'",
    "branch": "'"$BRANCH"'",
    "autoDeploy": "yes",
    "rootDir": ".",
    "envVars": envs,
    "serviceDetails": {
        "runtime": "docker",
        "envSpecificDetails": {
            "dockerCommand": "",
            "dockerContext": ".",
            "dockerfilePath": "Dockerfile"
        },
        "healthCheckPath": "/",
        "plan": "free"
    }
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
print(d.get("service",{}).get("serviceDetails",{}).get("url") or "")')"
  echo "service id: $SID (saved in $STATE_FILE)"
  [ -n "$URL" ] && echo "LIVE: $URL"
  echo
  echo "NEXT (Phase 2):"
  echo "  RENDER_API_KEY=... SITE_URL=$URL DATABASE_URL=... bash deploy-render.sh deploy"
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

  # PUT /services/{id}/env-vars REPLACES the entire list — always include both.
  ENVVARS_PAYLOAD="$(DATABASE_URL="${DATABASE_URL:-}" SITE_URL="$SITE_URL" python3 -c '
import json, os
envs = []
if os.environ.get("DATABASE_URL"):
    envs.append({"key": "DATABASE_URL", "value": os.environ["DATABASE_URL"]})
envs.append({"key": "SITE_URL", "value": os.environ["SITE_URL"]})
print(json.dumps(envs))')"
  echo "==> replacing env vars (DATABASE_URL + SITE_URL=$SITE_URL) on $SID..."
  curl -sS -o /dev/null -w 'env vars PUT: HTTP %{http_code}\n' -X PUT "$API/services/$SID/env-vars" \
    -H "$(auth_header)" -H 'Content-Type: application/json' -d "$ENVVARS_PAYLOAD" \
    || die "env-var update failed"

  echo "==> triggering deploy..."
  curl -sS -o /dev/null -w 'deploy POST: HTTP %{http_code}\n' -X POST "$API/services/$SID/deploys" \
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
  RENDER_API_KEY=... RENDER_OWNER_ID=<workspace-id> GIT_REPO=<repo-url> \
    bash deploy-render.sh create    # first ever deploy (creates service, prints LIVE URL)
  RENDER_API_KEY=... SITE_URL=<live-url> DATABASE_URL=<neon> bash deploy-render.sh deploy
                                    # replace env vars + redeploy (also: future changes)
Env: RENDER_API_KEY (required), RENDER_OWNER_ID (create; workspace id, else fetched
     from GET /v1/owners), GIT_REPO (create; the GitHub repo connected to Render),
     DATABASE_URL (forwarded when set), SITE_URL (deploy),
     RENDER_SERVICE_ID / RENDER_SERVICE_NAME / RENDER_BRANCH (optional overrides).
USAGE
exit 1
