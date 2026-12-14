#!/usr/bin/env bash
# HyperFrames refuses asset paths that climb above the project root ("../"), so the demo gets local copies of
# the shared runtime + the Style J pack under demo/lib/ — the same names the assembler writes into
# work/<slug>/composition/lib/ for style "j". Run after every edit of the pack, before lint/snapshot/render.
# The demo is silent (preview strip only).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
assets="$here/../.."
mkdir -p "$here/lib"
cp "$assets/shared/runtime.js"  "$here/lib/runtime.js"
cp "$assets/style-j/tokens.css" "$here/lib/tokens-j.css"
cp "$assets/style-j/lib.js"     "$here/lib/j.js"
echo "demo/lib ready (runtime + j)"
