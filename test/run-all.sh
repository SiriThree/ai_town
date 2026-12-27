#!/bin/bash
set -eu
cd "$(dirname "$0")/../src"
npm ci --ignore-scripts --no-fund --no-audit
bash build.sh
node checks.mjs
node ../test/storage.mjs
node ../test/ops.mjs >../test/ops.txt
node ../test/accept.mjs
node net-test22.mjs
node social-test228.mjs
node autonomy228.mjs
bash run.sh >../test/legacy.txt
test "$(grep -c ' PASS' ../test/legacy.txt)" = 17
npm audit --omit=dev --json >../test/deps.json
