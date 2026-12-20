#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 3 || ! "$1" =~ ^[0-9a-f]{40}$ || ! "$2" =~ ^[0-9a-f]{40}$ ]]; then
  echo "Usage: bash $0 BASE_SHA HEAD_SHA /route/ [/another-route/ ...]" >&2
  exit 2
fi

base="$1"
head="$2"
shift 2
root="$(git rev-parse --show-toplevel)"
script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
for sha in "$base" "$head"; do
  if ! git -C "$root" cat-file -e "$sha^{commit}" 2>/dev/null; then
    printf 'Commit %s is missing; fetch the PR base and head refs first.\n' "$sha" >&2
    exit 2
  fi
done

scratch="$(mktemp -d "${TMPDIR:-/tmp}/pr-visual-build.XXXXXX")"
out="$(mktemp -d "${TMPDIR:-/tmp}/pr-visual-proof.XXXXXX")"
before_pid=
after_pid=
cleanup() {
  for pid in "$before_pid" "$after_pid"; do
    if [[ -n "$pid" ]]; then kill "$pid" 2>/dev/null || true; fi
  done
  for side in before after; do
    if [[ -d "$scratch/$side" ]]; then
      git -C "$root" worktree remove --force "$scratch/$side" || true
    fi
  done
  rm -rf -- "$scratch"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

echo "Before: $base"
echo "After:  $head"
echo "Output: $out"

build() {
  local side="$1" sha="$2"
  git -C "$root" worktree add --quiet --detach "$scratch/$side" "$sha"
  (
    cd "$scratch/$side"
    pnpm install --frozen-lockfile --store-dir "$scratch/pnpm-store"
    ./node_modules/.bin/nuxt build --preset github_pages
    test -f .output/public/index.html
  )
}

start_server() {
  local side="$1" port_file="$scratch/$1.port"
  python3 -u - "$scratch/$side/.output/public" >"$port_file" 2>"$scratch/$side.http.log" <<'PY' &
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import sys

handler = partial(SimpleHTTPRequestHandler, directory=sys.argv[1])
with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
    print(server.server_port, flush=True)
    server.serve_forever()
PY
  server_pid=$!
  if [[ "$side" == before ]]; then before_pid="$server_pid"; else after_pid="$server_pid"; fi
  for ((i=0; i<50; i++)); do
    if [[ -s "$port_file" ]]; then
      server_port="$(cat "$port_file")"
      return
    fi
    kill -0 "$server_pid" 2>/dev/null || break
    sleep .1
  done
  cat "$scratch/$side.http.log" >&2
  printf 'Failed to start the %s static server.\n' "$side" >&2
  return 1
}

build before "$base"
build after "$head"

mkdir -p "$scratch/tools"
npm install --cache "$scratch/npm-cache" --prefix "$scratch/tools" --no-save --no-fund --no-audit playwright@1.57.0
if [[ -z "${PROOF_CHROMIUM:-}" ]]; then
  PLAYWRIGHT_BROWSERS_PATH="$scratch/browsers" "$scratch/tools/node_modules/.bin/playwright" install chromium --only-shell
fi
cp "$script_dir/capture.mjs" "$scratch/tools/capture.mjs"

start_server before
before_url="http://127.0.0.1:$server_port"
start_server after
after_url="http://127.0.0.1:$server_port"
PLAYWRIGHT_BROWSERS_PATH="$scratch/browsers" node "$scratch/tools/capture.mjs" "$out" "$base" "$head" "$before_url" "$after_url" "$@"
