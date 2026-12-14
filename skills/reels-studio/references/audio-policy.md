# Audio policy

Two profiles, recorded in `brief.audio_profile`. **Default: `energetic` for every style (A–I).**
Client feedback that made this the default: "music barely audible, no dynamics, no sound effects,
voice not cleaned / then suppressed". A reel is watched on a phone speaker — a −35 LUFS sub-bass bed
and silence between words read as "no sound design".

| | `energetic` (default, all styles) | `reference` (only when the client asks for the purist look) |
|---|---|---|
| Voice | king: cleaned (footage) or TTS, stem −16 LUFS speech-gated, master −14 LUFS integrated / ≤ −1 dBTP; never attenuated by music | same |
| Music | real track from the internet search (or client track) under the **whole** piece; 9–12 dB below the voice under speech (speech-gated LUFS), rising to 4–6 dB below it in pauses (150 ms attack / 400 ms release); HP 60 Hz + mild presence so it reads on phones; never sub-bass-only | the per-style table below |
| SFX | auto-cued by `sfx_plan.py` + director cues: whoosh on every transition, pop on hero/object entrances, tap on UI, tick on counters, riser into CTA/punchline, soft impact on statements; ≥ 0.6 s apart, ≤ 1 per 1.5 s; 6–10 dB below voice peaks | the per-style table below |
| Credits | `CREDITS.txt` — CC BY tracks need the CAPTION line in the post | same |

How to choose: ask only if the client mentions the reference look ("как в референсе, без музыки",
"чисто голос"). Otherwise write `"audio_profile": "energetic"` and say in one line which track was
found (title · artist · licence) — offer the other 2 candidates from `audio/music_candidates.json`.

## Pipeline (sound worker)
1. Footage → `cleanup.py` always (editor step 1). It measures speech level + 2–4 kHz presence
   before/after, backs off the denoiser when the voice loses > 1.5 dB or > 3 dB presence, then
   de-esses, compresses 2.5:1 and normalises to −16 LUFS speech-gated.
2. `music.py --work … --dur <duration − start>`: `input/music.*` → internet search
   (`music_search.py`: Openverse, Jamendo with key) → ElevenLabs Music → Lyria → local generator.
3. `sfx_plan.py --work …` (energetic) → `scenes[].sfx`.
4. `mix.py --work …` — fails (exit 3) when the voice-to-music gap is outside 7–16 dB or the voice in
   the master is > 2 dB off −14 LUFS. Writes `audio/mix_report.json`, `audio/music_bed.wav`.
5. `qa_audio.py --work …` (also called from qa.py).

## `reference` profile — the measured reference videos per style

| | Style A "3D Keyword" | Style B "iOS Keynote" | Style C "Keynote 3D" | Style D "Talking Head × 3D Keyword" | Style E "Data News" | Style F "Kinetic Talking Head" | Style G "Editorial Selfie" | Style H "Before/After Edit" | Style I "Red Product Demo" | Style J "Studio Explainer" |
|---|---|---|---|---|---|---|---|---|---|---|
| Voice | dry, mono-compatible, −14 LUFS, LRA ≈ 1.7, gaps 0.3–0.5 s | dry, dominant, −14 LUFS | dry, dominant, gaps 0.3–0.5 s | speaker's footage voice: cleanup.py, gaps 0.3–0.5 s | dry, ≈130 wpm (Kazakh), gaps 0.3–0.5 s | footage voice (cleanup.py), dry lav, −14 LUFS, LRA ≈ 2.4, almost no pauses (≈ 165 wpm) | footage voice (phone mic, cleanup.py), −14.6 LUFS, LRA ≈ 3.9, calm ≈ 150 wpm with breaths (0.6–1.0 s) | footage voice (lav), mono, heavily cleaned (cleanup.py), −14 LUFS, dense ≈ 170 wpm, gaps ≤ 0.3 s | footage voice (cleanup.py) or TTS, dense ≈ 190–210 wpm, every breath cut, compressed (ref LRA 1.6–2.1), −14 LUFS | footage voice; when the client rejects processing: untouched camera voice, no loudnorm-up (≈ −17 LUFS) |
| Music | none | low beat 99–117 BPM ~11 dB under voice, only under graphics (after the hook) | as B, off under hook/CTA footage | none | low pad under the whole piece, ≈15 dB under voice | none (pauses fall to −45 dBFS) | barely audible tonal bed (soft pad / hum, partials ≈ 150–300 Hz, no beat) ≈ 14–16 dB under the voice; pauses stay at −28…−32 dBFS. **Faith content: ask** — voice-only, vocal-only / nasheed, or instrumental | one stereo bed under the whole piece, ≈ 144 BPM pop/trap-lite (plucks, light hats), **sub-bass drop while the white pages run**, 0.1–0.25 s hard stops on swaps, softer tail; pauses 15–19 dB under voice peaks | sub-heavy electronic hip-hop / trap-lite beat 120–130 BPM ≈ 9 LU under the voice; t = 0 sub boom + up-sweep, beat drops in on the first page cut, fades out over the last 2.5–3 s (CTA lands dry) | quiet steady bed (soft low pulse ≈ 100–105 BPM), 16–19 dB under the voice (client may ask ≈ 21 dB), no drop |
| SFX | none | UI clicks/taps, ticks on counters, boom on portals, notification blips | sparse UI SFX, one whoosh per whip (at − 0.12), boom on portals | none | none | none on cuts / stacks; one sub-boom (30–80 Hz) on the end-card cut | none (no whoosh on the white flash, cuts or reveals) | none tied to the edit (measured: every transient = sibilant or part of the shared bed) | ≈ 1 per 4–6 s, only scene-type changes and UI events: `whoosh_short` leading each scene-type cut (cut − 0.18), `whoosh_air` into a blur dissolve, `tick` + soft `notification` on a file drop, `pop`s on logo tiles, `impact_soft` on the CTA keyword; none on word/caption swaps, typing or list items | soft air whooshes on white-page cuts in/out (≈ −20 dBFS peaks), one under the split slide-up / money B-roll, riser + soft hit under the end card; none on words or captions |
| Master | −14 LUFS, −1 dBTP | same; duck music under voice | same; whoosh peaks ≈ 6 dB below voice peaks | same | same | same | same | same | same; whoosh peaks ≈ 6 dB below voice peaks; bed passes the mix.py gap check at 7–11 dB | same (or ≈ −17 LUFS when the voice stays unprocessed — QA loudness / voice / gap fails are documented as intentional) |

Style G `energetic`: soft ambient / piano bed (no drums) at the normal 9–12 dB gap, SFX limited to one soft riser into
the closing stack and a soft pop on the scene-insert backdrop number; no whooshes (the stacks carry the rhythm). For
religious topics never add comic / meme SFX, and confirm with the client whether instruments are acceptable.

Style H `energetic`: the same 144-BPM bed at the normal 9–12 dB gap with the drop aligned to the first white page
and stops on stack swaps; light SFX only — `tick` per progress block, `pop_bright` on icon tiles, `pop` ×3 on
bubbles, `swoosh_up` per dark title card, `tap` on editor cut marks, very low `whoosh_air` on shrink / expand.
No risers, impacts, typing loops or glitch. Procedural fallback: `music_local.py --mood upbeat --bpm 144`
(see `assets/style-h/demo/make_audio.sh` for the section gains). In `reference` the measured 15–19 dB gap is
outside the mix.py window — mix at 14–16 dB.

Style I `energetic` = the measured profile above (it is already energetic): sub-heavy beat at 7–11 dB, whooshes
only on scene-type cuts, never on big-word or caption swaps. Procedural fallback: `music_local.py --mood
soft-subbass --bpm 123`; reference demo mix `assets/style-i/demo/build_audio.py` (+ `audio.plan.json`). Style I
`calm` variant (if the brief asks): same arrangement with `soft-subbass` at a 12 dB gap, whooshes only on head ↔ page cuts.

Style J `energetic` = the measured profile (quiet bed at the mix.py ceiling 14–16 dB, page whooshes, end-card sting);
`reference` keeps the measured 16–19 dB gap and the same sparse cues. Cue sheet example: `work/r3-3505-j/tools/sfx_mix.py`
(style-j.md §8). Never add pops on word reveals.

Even in `reference`, music that is present must pass the mix.py gap check (7–16 dB) and be HP-filtered —
a bed nobody can hear on a phone is a bug, not a style.

Generation details: `providers.md`. SFX kit: `assets/sfx/` (CC0, synthesised; `sfx_kit.py`).
