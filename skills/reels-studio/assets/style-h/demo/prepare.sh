#!/usr/bin/env bash
# HyperFrames refuses asset paths that climb above the project root ("../"), so the demo gets local copies of
# the shared runtime + the Style H pack under demo/lib/ — the same names the assembler writes into
# work/<slug>/composition/lib/ for style "h".
# Run after every edit of the pack, before lint/snapshot/render. Delete demo/lib afterwards.
# audio.wav (voice placeholder + procedural bed + CC0 kit SFX, −14 LUFS) is rebuilt by ./make_audio.sh.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
assets="$here/../.."
mkdir -p "$here/lib"
cp "$assets/shared/runtime.js"  "$here/lib/runtime.js"
cp "$assets/style-h/tokens.css" "$here/lib/tokens-h.css"
cp "$assets/style-h/lib.js"     "$here/lib/h.js"
echo "demo/lib ready (runtime + h)"
