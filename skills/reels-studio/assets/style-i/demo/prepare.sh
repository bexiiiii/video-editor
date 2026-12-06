#!/usr/bin/env bash
# HyperFrames refuses asset paths that climb above the project root ("../"), so the demo gets local copies of
# the shared runtime + the Style I pack under demo/lib/ — the same names the assembler writes into
# work/<slug>/composition/lib/ for style "i". Run after every edit of the pack, before lint/snapshot/render.
# Delete demo/lib afterwards.
#
# Audio: audio.wav is committed. To rebuild it: `./prepare.sh --audio` (needs the reels-studio venv in
# $REELS_STUDIO_PYTHON and ffmpeg). The voice is a local stand-in (macOS `say -v Milena -r 205` reading vo.txt);
# in a real run it is the client's voice from edit/head.mp4 or tts.py.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
assets="$here/../.."
mkdir -p "$here/lib"
cp "$assets/shared/runtime.js"  "$here/lib/runtime.js"
cp "$assets/style-i/tokens.css" "$here/lib/tokens-i.css"
cp "$assets/style-i/lib.js"     "$here/lib/i.js"
echo "demo/lib ready (runtime + i)"
if [[ "${1:-}" == "--audio" ]]; then
  py="${REELS_STUDIO_PYTHON:-python3}"
  tmp="$(mktemp -d)"
  say -v Milena -r 205 -o "$tmp/vo.aiff" -f "$here/vo.txt"
  ffmpeg -v error -y -i "$tmp/vo.aiff" -ar 48000 -ac 1 "$tmp/voice.wav"
  "$py" "$here/build_audio.py" --voice "$tmp/voice.wav" --out "$here/audio.wav" --python "$py"
  rm -r "$tmp"
fi
