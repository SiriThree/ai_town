#!/bin/bash
set -eu
cd "$(dirname "$0")"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
export PORT=8231
if ! node -e 'process.exit(Number(process.versions.node.split(".")[0])>=24?0:1)';then
 echo '请先安装 Node.js 24 或 26';exit 1
fi
if curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null 2>&1;then
 echo '8231 已运行。切换联机模式请先在原终端按 Ctrl+C。';exit 1
fi
(sleep 1;open "http://127.0.0.1:$PORT/?online=1") &
exec node SJTU-v23.1-server.cjs
