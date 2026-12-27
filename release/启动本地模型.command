#!/bin/bash
set -eu
cd "$(dirname "$0")"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if curl -fsS http://127.0.0.1:8221/ready 2>/dev/null | grep -q Qwen;then
 echo '本地模型已运行，可直接启动联机校园。';exit 0
fi
mkdir -p brain
cp local-model.mjs brain/
cd brain
if [ ! -d node_modules/node-llama-cpp ];then
 npm install --ignore-scripts --no-audit --no-fund node-llama-cpp@3.22.5
fi
if [ ! -f qwen.gguf ];then
 echo '正在下载 Qwen2.5-0.5B-Instruct Q4_K_M（约 469 MiB）'
 curl -fL --retry 2 -o model.part https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf
 mv model.part qwen.gguf
fi
exec node local-model.mjs ../SJTU-v23.1.html
