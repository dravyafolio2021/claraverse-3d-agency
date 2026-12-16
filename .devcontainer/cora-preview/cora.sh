#!/usr/bin/env bash
# Cora live preview (added by Cora to the cora-live/* branch only). Runs `next dev` on port 3000 and follows the branch:
# every change Cora commits there shows in the preview within a few seconds. Safe to delete with the branch.
set -u
ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
STATE="$(dirname "$ROOT")/.cora-preview"
mkdir -p "$STATE"
cd "$ROOT" || exit 0
BR="${CORA_PREVIEW_BRANCH:-$(git rev-parse --abbrev-ref HEAD)}"

app_dir() {
  if grep -q '"next"' package.json 2>/dev/null; then echo "."; return; fi
  for f in apps/*/package.json packages/*/package.json */package.json; do
    if [ -f "$f" ] && grep -q '"next"' "$f"; then dirname "$f"; return; fi
  done
  echo "."
}

install() {
  local d="$ROOT"
  if [ ! -f pnpm-lock.yaml ] && [ ! -f yarn.lock ] && [ ! -f package-lock.json ]; then d="$ROOT/$(app_dir)"; fi
  cd "$d" || return
  if [ -f pnpm-lock.yaml ]; then corepack enable >/dev/null 2>&1; pnpm install --frozen-lockfile || pnpm install
  elif [ -f yarn.lock ]; then corepack enable >/dev/null 2>&1; yarn install --frozen-lockfile || yarn install
  else npm ci --no-audit --no-fund || npm install --no-audit --no-fund; fi
  cd "$ROOT" || return
}

deps_hash() { cat package.json */package.json apps/*/package.json pnpm-lock.yaml yarn.lock package-lock.json 2>/dev/null | md5sum | cut -c1-32; }

serve() {
  local d; d="$ROOT/$(app_dir)"
  while true; do
    (cd "$d" && PORT=3000 npx --no-install next dev -p 3000 -H 0.0.0.0) >> "$STATE/next.log" 2>&1
    sleep 3
  done
}

public_port() {
  for _ in $(seq 1 60); do
    if curl -s -o /dev/null "http://localhost:3000"; then
      gh codespace ports visibility 3000:public -c "$CODESPACE_NAME" >> "$STATE/port.log" 2>&1 && return
    fi
    sleep 5
  done
}

follow() {
  while true; do
    if git fetch -q origin "$BR" 2>/dev/null; then
      NEW="$(git rev-parse "origin/$BR")"
      if [ "$NEW" != "$(git rev-parse HEAD)" ]; then
        BEFORE="$(deps_hash)"
        git reset -q --hard "$NEW"
        [ "$BEFORE" != "$(deps_hash)" ] && install >> "$STATE/install.log" 2>&1
        echo "$(date -u +%FT%TZ) $NEW" >> "$STATE/sync.log"
      fi
    fi
    sleep 3
  done
}

case "${1:-}" in
  setup) install > "$STATE/install.log" 2>&1 ;;
  start)
    [ -d "$ROOT/$(app_dir)/node_modules" ] || [ -d "$ROOT/node_modules" ] || install > "$STATE/install.log" 2>&1
    nohup bash "$0" serve > /dev/null 2>&1 &
    nohup bash "$0" follow > /dev/null 2>&1 &
    nohup bash "$0" public > /dev/null 2>&1 &
    ;;
  serve) serve ;;
  follow) follow ;;
  public) public_port ;;
esac
exit 0