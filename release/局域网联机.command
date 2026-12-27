#!/bin/bash
set -eu
cd "$(dirname "$0")"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
export PORT=8231
: "${TLS_CERT:?请设置证书 TLS_CERT}" "${TLS_KEY:?请设置私钥 TLS_KEY}"
if ! node -e 'process.exit(Number(process.versions.node.split(".")[0])>=24?0:1)';then
 echo '请先安装 Node.js 24 或 26';exit 1
fi
if curl -fsS "https://127.0.0.1:$PORT/health" >/dev/null 2>&1;then
 echo '8231 已运行。切换联机模式请先在原终端按 Ctrl+C。';exit 1
fi
(sleep 1;open "https://127.0.0.1:$PORT/?online=1") &
echo "仅限可信局域网。请将下方 LAN 网址提供给同伴。";exec node SJTU-v23.1-server.cjs --lan
