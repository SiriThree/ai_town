#!/bin/bash
set -eu
cd "$(dirname "$0")"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
umask 077
export PORT=8235
if curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null 2>&1;then echo '端口 8235 已占用，请先退出之前的演示。';exit 1;fi
D=$(mktemp -d "${TMPDIR:-/tmp}/sjtu23.XXXXXX")
export WORLD_DB="$D/demo.sqlite"
node SJTU-v23.1-server.cjs &
pid=$!
trap 'kill "$pid" 2>/dev/null || true;wait "$pid" || true;rm -rf "$D"' EXIT
trap 'exit 0' INT TERM
for i in {1..40};do if curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null 2>&1;then break;fi;sleep .25;done
node demo.mjs "$WORLD_DB.secret"
cat "$WORLD_DB.secret.demo"
echo '请点击「已有账号 · 登录」。切换账号可另开标签页。Ctrl+C 结束后删除本次临时数据。'
open "http://127.0.0.1:$PORT/?online=1"
wait "$pid"
