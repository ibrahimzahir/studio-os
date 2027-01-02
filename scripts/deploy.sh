#!/usr/bin/env bash
# Production deploy for Studio OS on Hostinger VPS (run by self-hosted GitHub Actions runner).
# Usage: bash scripts/deploy.sh <commit-sha>
set -euo pipefail
umask 077

SHA="${1:?commit sha required}"
if [ -n "${APP_DIR:-}" ]; then
  TARGET_DIR="$APP_DIR"
elif [ -d /srv/studio-os/.git ]; then
  TARGET_DIR="/srv/studio-os"
elif [ -d /opt/studio-os/.git ]; then
  TARGET_DIR="/opt/studio-os"
else
  TARGET_DIR="$(pwd)"
fi

ENV_FILE="${STUDIO_OS_ENV_FILE:-${TARGET_DIR}/.env}"
cd "$TARGET_DIR"
test -f "$ENV_FILE" || { echo "Missing ${ENV_FILE}; provision secrets on VPS before deploying." >&2; exit 1; }

compose() { docker compose --env-file "$ENV_FILE" "$@"; }

healthy() {
  for _ in $(seq 1 30); do
    if curl -fsS --max-time 5 http://127.0.0.1:3200/preview >/dev/null 2>&1; then
      return 0
    fi
    sleep 2
  done
  return 1
}

echo "== Checkout ${SHA} in ${TARGET_DIR}"
git config core.fileMode false || true
git fetch --quiet origin main
git reset --hard "$SHA"
# umask 077 (kept for the database dumps) makes changed files root-only, which breaks the
# non-root migrator image. Restore read access on tracked files; .env and backups/ are untracked.
git ls-tree -r -t -z --name-only HEAD | xargs -0 chmod go+rX

# Re-execute once so changes to scripts/deploy.sh in this commit take effect immediately.
if [ -z "${DEPLOY_REEXECUTED:-}" ]; then
  DEPLOY_REEXECUTED=1 exec bash "${TARGET_DIR}/scripts/deploy.sh" "$SHA"
fi

# Tag current running images for automatic rollback if health/smoke checks fail.
WEB_IMG="$(compose images -q web 2>/dev/null | head -n1 || true)"
API_IMG="$(compose images -q api 2>/dev/null | head -n1 || true)"
if [ -n "$WEB_IMG" ]; then docker image tag "$WEB_IMG" studio-os-web:previous 2>/dev/null || true; fi
if [ -n "$API_IMG" ]; then docker image tag "$API_IMG" studio-os-api:previous 2>/dev/null || true; fi

echo "== Build images (migrator, api, web)"
compose --profile ops build migrator api web

echo "== Start PostgreSQL"
compose up -d --wait postgres

echo "== Pre-migration database backup"
mkdir -p backups
compose exec -T postgres sh -c 'pg_dump -U "${POSTGRES_USER:-postgres}" -d "${POSTGRES_DB:-studio_os}" -Fc' \
  > "backups/pre-deploy-$(date -u +%Y%m%dT%H%M%SZ)-${SHA:0:7}.dump"
ls -1t backups/pre-deploy-*.dump 2>/dev/null | tail -n +11 | xargs -r rm -f

echo "== Run Prisma migrations"
compose --profile ops run --rm migrator

echo "== Roll out api & web"
compose up -d --remove-orphans api web

if ! healthy || ! bash "${TARGET_DIR}/scripts/smoke.sh" "http://127.0.0.1:3200"; then
  echo "ERROR: New deployment failed health or smoke check; rolling back web & api." >&2
  compose logs --tail 60 web api >&2 || true
  if [ -n "$WEB_IMG" ]; then
    docker tag studio-os-web:previous "$WEB_IMG" 2>/dev/null || true
  fi
  if [ -n "$API_IMG" ]; then
    docker tag studio-os-api:previous "$API_IMG" 2>/dev/null || true
  fi
  compose up -d --no-build api web || true
  echo "Database migrations are NOT reverted automatically; restore backups/pre-deploy-*.dump if needed." >&2
  exit 1
fi

echo "== Cloudflare Tunnel"
if grep -qE '^CLOUDFLARE_TUNNEL_TOKEN=.+' "$ENV_FILE"; then
  compose --profile tunnel up -d cloudflared
fi

docker image prune -f --filter "label=com.docker.compose.project=studio-os" >/dev/null 2>&1 || true
echo "== Deployed ${SHA} successfully"
