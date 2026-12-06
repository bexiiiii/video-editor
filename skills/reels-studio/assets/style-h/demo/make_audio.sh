#!/usr/bin/env bash
# Rebuild demo/audio.wav for the Style H demo (24 s, 48 kHz stereo, −14 LUFS):
#   voice  = macOS `say -v Milena` placeholder of the demo copy (a real run uses the client's footage audio / TTS)
#   music  = scripts/music_local.py "upbeat" at 144 BPM (the reference bed is ≈ 144 BPM) arranged like the
#            reference: lighter intro on the head, fuller "drop" with sub while the white pages run, two short
#            hard stops on swaps, softer tail; sits ≈ 17 dB under the voice (reference: 15–19 dB)
#   sfx    = bundled CC0 kit, sparse and quiet (the reference bed carries no discrete edit SFX — see style-h.md):
#            ticks on progress blocks, pop on the icon tile / bubbles, soft air on shrink/expand, swoosh per card
# Needs: macOS `say`, ffmpeg, REELS_STUDIO_PYTHON (numpy, soundfile, scipy). Usage: ./make_audio.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
skill="$here/../../.."
py="${REELS_STUDIO_PYTHON:-$HOME/.reels-studio/venv/bin/python}"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
cat > "$tmp/vo.txt" <<'TXT'
Я больше не считаю опоздания вручную. Теперь весь табель собирает Линк Эйч Ар. Первые семь дней бесплатно. Сотрудник отмечается с телефона, а система сама ставит опоздания, смены и штрафы. А самое главное зарплата по табелю. От тридцати до ста пятидесяти сотрудников. Табель, зарплата, смены в одном кабинете. Подключение за один день. Пиши плюс в директ.
TXT
say -v Milena -r 185 -f "$tmp/vo.txt" -o "$tmp/voice.aiff"
ffmpeg -v error -y -i "$tmp/voice.aiff" -ar 48000 -ac 1 "$tmp/voice.wav"
"$skill/scripts/run" music_local.py --dur 24 --mood upbeat --bpm 144 --seed 7 --out "$tmp/music.wav" >/dev/null
"$py" - "$tmp" "$skill/assets/sfx" "$here/audio.wav" <<'PY'
import sys, subprocess, json, re
import numpy as np, soundfile as sf
from scipy import signal
tmp, sfx, out = sys.argv[1:4]
SR = 48000; N = 24 * SR
def lufs(x):
    sf.write(f"{tmp}/m.wav", x, SR)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{tmp}/m.wav", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1])
def db(g): return 10 ** (g / 20)
v, _ = sf.read(f"{tmp}/voice.wav"); v = np.pad(v, (0, max(0, N - len(v))))[:N]
voice = np.stack([v, v], 1)
m, _ = sf.read(f"{tmp}/music.wav"); m = m[:N]
# arrangement envelope (seconds, dB): intro −3, drop 0 (+ low shelf), stops 0.18 s, tail −4
env = np.full(N, db(-3.0))
t = np.arange(N) / SR
env[(t >= 4.75) & (t < 12.25)] = 1.0
env[t >= 12.25] = db(-4.0)
for s0 in (8.82, 12.25):
    env[(t >= s0) & (t < s0 + 0.18)] = 0.0
env = signal.filtfilt(np.ones(240) / 240, [1], env)          # 5 ms de-click
sos = signal.butter(2, 120, "low", fs=SR, output="sos")
low = signal.sosfilt(sos, m, axis=0)
drop = ((t >= 4.75) & (t < 12.25)).astype(float)
m = m + low[:, :] * (db(4) - 1) * drop[:, None]
music = m * env[:, None]
# SFX map (time, file, gain dB relative to a −1 dBFS-peaked kit sound before the bus gain)
cues = [(2.86 + 0.14 * i, "tick", -14) for i in range(5)] + [
    (4.75, "whoosh_air", -18), (6.6, "whoosh_air", -22), (12.25, "whoosh_air", -18), (20.2, "whoosh_air", -18),
    (12.3, "pop_bright", -12), (21.0, "pop", -14), (21.09, "pop", -16), (21.18, "pop", -18), (21.98, "pop_bright", -14),
    (17.04, "swoosh_up", -16), (17.6, "swoosh_up", -16), (18.5, "swoosh_up", -16), (9.7, "tap", -16), (10.2, "tap", -16), (11.1, "tap", -16)]
fx = np.zeros((N, 2))
for at, name, g in cues:
    s, sr = sf.read(f"{sfx}/{name}.wav")
    if s.ndim > 1: s = s.mean(1)
    if sr != SR: s = signal.resample_poly(s, SR, sr)
    i = int(at * SR); s = s[: N - i] * db(g)
    fx[i:i + len(s)] += s[:, None]
# levels: voice → −16 LUFS pre-master, music 17 dB under, fx bus as placed
voice *= db(-16 - lufs(voice))
music *= db(-33 - lufs(music))
mix = voice + music + fx
mix *= db(-14 - lufs(mix))
for _ in range(3):                                            # true-peak-safe: limit at −1 dBFS, re-trim to −14
    sf.write(f"{tmp}/pre.wav", mix, SR)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{tmp}/pre.wav", "-af", "alimiter=limit=0.891:level=false:attack=2:release=40",
                    "-c:a", "pcm_f32le", f"{tmp}/lim.wav"], check=True)
    mix, _ = sf.read(f"{tmp}/lim.wav")
    mix = mix * db(-14 - lufs(mix))
mix = np.clip(mix, -db(-0.9), db(-0.9))
sf.write(out, mix.astype(np.float32), SR, subtype="PCM_16")
print(json.dumps({"lufs": round(lufs(mix), 2), "peak_db": round(20 * np.log10(np.abs(mix).max()), 2)}))
PY
echo "wrote $here/audio.wav"
