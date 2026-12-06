#!/usr/bin/env python3
"""Build demo/audio.wav for the Style I demo: voice + procedural music bed + CC0 SFX, mastered to −14 LUFS / −1 dBTP.

Follows the Style I audio grammar measured on the references (teardowns/style-i/sergienko.md §8):
  * music: sub-heavy beat ≈ 123 BPM, ≈ 9 LU under the voice; t = 0 sub boom + up-sweep, the beat comes in on the
    first page cut (2.62 s), the bed fades out over the last ≈ 2.6 s so the CTA keyword lands almost dry;
  * SFX only on scene-type changes and UI events: a short whoosh LEADING a cut (peak on the cut), an air whoosh into the
    blur dissolve, a ding when the source clip drops into the input, two pops on the logo link, a soft impact on the
    CTA keyword. Nothing on big-word swaps, caption swaps or typing.

Usage (venv with numpy/scipy/soundfile, ffmpeg on PATH; run from anywhere):
  python build_audio.py --voice voice.wav [--out audio.wav] [--dur 26.8]
The voice is the client's track in a real run; the demo uses a local macOS `say -v Milena` stand-in (prepare.sh).
Does not modify scripts/; calls scripts/music_local.py through its CLI.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

SR = 48000
HERE = Path(__file__).resolve().parent
SKILL = HERE.parent.parent.parent          # skills/reels-studio
SFX = SKILL / "assets" / "sfx"

FIRST_CUT = 2.62
# (time s, file, gain dB relative to "voice peak − 6 dB"; negative = quieter). Whooshes start ≈ 0.18 s before the cut.
EVENTS = [
    (0.00, "boom_sub", 0.0),        # intro stinger: sub boom …
    (0.00, "swoosh_up", -5.0),      # … + up-sweep
    (2.44, "whoosh_short", -3.0),   # hook → light page (cut 2.62)
    (5.26, "whoosh_air", -4.0),     # blur dissolve into the tree (5.40)
    (11.44, "whoosh_short", -3.0),  # statement → desktop window (11.60)
    (12.50, "tick", -6.0),          # source clip drops into the input …
    (12.50, "notification", -11.0), # … UI ding
    (16.62, "whoosh_short", -3.0),  # window → light cards (16.80)
    (19.58, "whoosh_air", -4.0),    # cards → split (19.76)
    (21.46, "pop", -5.0),           # logo tile A
    (21.71, "pop_bright", -6.0),    # logo tile B
    (21.98, "whoosh_short", -4.0),  # split → phone (22.16)
    (23.48, "whoosh_short", -4.0),  # phone → head (23.66)
    (24.88, "impact_soft", -2.0),   # CTA keyword
]


def load(path: Path) -> np.ndarray:
    x, sr = sf.read(str(path), always_2d=True)
    x = x.astype(np.float64)
    if sr != SR:
        x = signal.resample_poly(x, SR, sr, axis=0)
    return x


def stereo(x: np.ndarray) -> np.ndarray:
    return np.repeat(x, 2, axis=1) if x.shape[1] == 1 else x[:, :2]


def lufs(x: np.ndarray, tmpdir: Path) -> float:
    """Integrated loudness via ffmpeg ebur128 (BS.1770)."""
    p = tmpdir / "meter.wav"
    sf.write(str(p), np.clip(x, -1, 1), SR, subtype="FLOAT")
    out = subprocess.run(["ffmpeg", "-nostats", "-hide_banner", "-i", str(p), "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", out)
    return float(m[-1]) if m else -70.0


def db(v: float) -> float:
    return 10 ** (v / 20)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--voice", required=True)
    ap.add_argument("--out", default=str(HERE / "audio.wav"))
    ap.add_argument("--dur", type=float, default=26.8)
    ap.add_argument("--bed-gap", type=float, default=9.0, help="LU the music body sits under the voice (ref ≈ 9)")
    ap.add_argument("--python", default=sys.executable)
    a = ap.parse_args()
    n = int(round(a.dur * SR))
    t = np.arange(n) / SR
    tmp = Path(tempfile.mkdtemp(prefix="rsi_audio_"))

    voice = stereo(load(Path(a.voice)))[:n]
    voice = np.pad(voice, ((0, n - len(voice)), (0, 0)))
    voice *= db(-16.0 - lufs(voice, tmp))                       # voice at −16 LUFS before the master

    mpath = tmp / "music.wav"
    subprocess.run([a.python, str(SKILL / "scripts" / "music_local.py"), "--dur", f"{a.dur}", "--mood", "soft-subbass",
                    "--bpm", "123", "--seed", "9", "--out", str(mpath)], check=True, capture_output=True)
    music = stereo(load(mpath))[:n]
    music = np.pad(music, ((0, n - len(music)), (0, 0)))
    body = (t > 3.0) & (t < 24.0)
    music *= db(-16.0 - a.bed_gap - lufs(music[body], tmp))   # body ≈ 9 LU under the voice
    env = np.ones(n)
    env[t < FIRST_CUT - 0.12] = db(-14)                         # intro: only the stinger + a distant bed
    ramp = (t >= FIRST_CUT - 0.12) & (t < FIRST_CUT)
    env[ramp] = np.linspace(db(-14), 1.0, ramp.sum())           # the beat drops in on the first cut
    fo = t >= a.dur - 2.6
    env[fo] = np.linspace(1.0, db(-20), fo.sum())               # bed leaves for the CTA
    music *= env[:, None]

    vpk = np.abs(voice).max()
    sfx = np.zeros((n, 2))
    plan = []
    for at, name, g in EVENTS:
        x = stereo(load(SFX / f"{name}.wav"))
        x *= (vpk * db(-6 + g)) / max(np.abs(x).max(), 1e-9)
        i = int(at * SR)
        j = min(n, i + len(x))
        sfx[i:j] += x[: j - i]
        plan.append({"t": at, "sfx": name, "gain_db": g})

    mix = voice + music + sfx
    pre = tmp / "pre.wav"
    sf.write(str(pre), mix, SR, subtype="FLOAT")
    # two-pass loudnorm → −14 LUFS, −1 dBTP
    m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(pre), "-af", "loudnorm=I=-14:TP=-1:LRA=7:print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    js = json.loads(m[m.rindex("{"): m.rindex("}") + 1])
    flt = (f"loudnorm=I=-14:TP=-1:LRA=7:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:"
           f"measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(pre), "-af", flt, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", a.out], check=True)
    (Path(a.out).with_suffix(".plan.json")).write_text(json.dumps({"bed_gap_lu": a.bed_gap, "first_cut": FIRST_CUT, "events": plan}, ensure_ascii=False, indent=1))
    for f in tmp.iterdir():
        f.unlink()
    tmp.rmdir()
    print(f"wrote {a.out}")


if __name__ == "__main__":
    main()
