#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
python3 -m http.server 8091 --bind 127.0.0.1 >/dev/null 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
node qa.cjs
node foundation.cjs
node guided.cjs
