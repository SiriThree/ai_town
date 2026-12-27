#!/bin/sh
set -eu
dest=${DEST:-dist}
mkdir -p "$dest"
./node_modules/.bin/esbuild main.js --bundle --minify --outfile=compiled.js
(cat index.html; echo ';'; cat compiled.js; echo '</script></body></html>') > "$dest/SJTU-v23.1.html"
./node_modules/.bin/esbuild server22.mjs --bundle --platform=node --format=cjs --target=node24 --outfile="$dest/SJTU-v23.1-server.cjs"
./node_modules/.bin/esbuild fixture.mjs --bundle --platform=node --format=esm --target=node24 --banner:js="import {createRequire} from 'node:module';const require=createRequire(import.meta.url);" --outfile="$dest/demo.mjs"
