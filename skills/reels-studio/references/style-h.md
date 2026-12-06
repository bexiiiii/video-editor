# Style H — "Before/After Edit" (light talking head + kinetic triple stacks + white demo pages)

> Teardown with frame-level numbers: `teardowns/style-h/smirnov_ads.md`. Pack: `assets/style-h/` (global `RSH`,
> builders `RSH.x(container, props, tl, at)`). Demo: `assets/style-h/demo/` (24 s, with sound). Integration notes for
> the shared files: `assets/style-h/INTEGRATION.md`.

## When to use
Bright, "premium-edited" talking heads that **sell something concrete**: course / service / SaaS offers, price
reveals, "how it works" demos, expert tips with a product inside. Works best with light footage (white/grey wall,
daylight) — the dark type needs a light background. Footage-first: the speaker is always real footage, never drawn.
Languages ru / kk / uz (Inter Tight ships cyrillic-ext; Kazakh script words switch to Bad Script automatically).
Not for: dark/moody footage (use F/G), faceless explainers (use A/B/E).

## 1. Structure
- Head ≈ 60 %, white statement pages ≈ 40 %, a page every 3–6 s, the edit returns to the head between pages.
- **Every phrase = one kinetic triple stack** in the upper third: LEAD / SCRIPT / BIG. One stack on screen at a
  time; the next one replaces it with a 0.15 s blur-out.
- Hook ≤ 2.5 s: footage opens from defocus, the thesis as one stack ("Я уволил / своего / монтажёра.") + crosses.
- Typical arc: hook stack → bar stack (progress) → white price/statement page → editor-UI demo page → head
  ("А самое / главное.") → list / counter page → head CTA with price or handle.

## 2. Tokens (`tokens.css`, scoped `.rsh`)
| token | red (default) | blue | role |
|---|---|---|---|
| `--rsh-accent` | #E51828 | #2EAEFC | square period, crosses, filled blocks, caption chips, card titles |
| `--rsh-script` | #C2273A | #5DA7D3 | script word, swash |
| `--rsh-blob` | #F5CBCC | #CFE6F7 | corner glow on the white page |
| `--rsh-accent-pale` | #F59AA0 | #9ED6FB | 2nd chip tone |
| `--rsh-bar-empty` | #3A2224 | #1B343F | empty progress block |
| `--rsh-ink` / `--rsh-lead` | #222528 / #1F1B19 | same | BIG word & price / lead |
| `--rsh-page` | #F9F9F9 | same | white page |
Brand: accent → `--rsh-accent` (+ derived script/blob/pale/empty, see INTEGRATION.md); `RSH.theme(el, 'red'|'blue'|{accent…})`.

## 3. Type scale (full-frame px; reference card px × 2)
| role | face | size | tracking |
|---|---|---|---|
| lead | Inter Tight 400 | 52 | −0.035 em |
| script | Great Vibes 400 (Kazakh words → Bad Script 400 at 0.74 em) | 124 | 0 |
| tag after script | Inter Tight 400 | 52 | −0.035 em |
| BIG | Inter Tight 800, fitted ≤ 880 px wide, 96–182 px | 182 max | −0.065 em |
| price / counter | Inter Tight 800 | 220–230 | −0.06 em |
| card titles | Inter Tight 900 caps | 74 | −0.03 em |

## 4. Kinetic-word grammar (binding)
- **LEAD** 1–4 small words (setup) · **SCRIPT** exactly one word (the emotional / qualifying word, accent colour) ·
  **BIG** exactly one word (the payload noun/verb/number), lowercase, **square accent period**. Price "4 980 ₸" and
  handles take no period (`dot:false` for ₸; handles may keep it).
- Geometry on the head: BIG baseline y = 800; lead baseline y − 246; script baseline y − 142 — the script **overlaps**
  the BIG cap zone; never pull them apart. On white pages: y ≈ 736 above a framed video, y ≈ 500 above the editor UI.
- Variants: LEAD + BIG (no script); SCRIPT + tag ("всего" + "за") + BIG/price; LEAD + bar (BIG slot) → BIG replaces bar.
- Timing: BIG lands **on** its spoken onset; script starts on its word or ≤ 0.2 s before; lead types from the first
  word. Hold a full stack ≥ 0.5 s after the BIG lands.
- Motion: hook lead slides from the right (blur + white streak, 0.2 s); later leads **type with an accent caret**;
  script writes on left→right (0.22–0.42 s) with optional swash; BIG arrives grey + horizontal motion blur from the
  left/right and settles dark in 0.22 s; period pops +0.1 s; stack drifts +2.5 %; exit = blur 12 px + fade 0.15 s.

## 5. Layouts — `RSH.layout.<id>(clip, spec, tl, at)`
| id | what | key spec |
|---|---|---|
| `head` | footage (+ phone outline, glass timeline chip) | `media`, `defocus`, `from` (expand rect), `phone`, `wave` |
| `headKinetic` | head + triple stacks (the core) | `stacks:[{lead, script, bold, bar, marks, icon, bubbles, until}]` |
| `statementCard` | white page, footage shrinks into a 848×476 frame, stack above | `enter:'shrink'`, `stacks`, `frame` |
| `uiDemo` | white page, frame morphs into the editor preview, timeline panel, stacks on top | `fromRect`, `ui:{caps, cuts, chip, play, timecode}` |
| `number` | white page, counter with accent edge + clip grid filling + script | `lead`, `counter:{from,to,at,dur}`, `script` |
| `list` | white page, framed video + dark title cards stacking | `items:[{t1,t2,sub,at}]` |
| `cta` | headKinetic with bubbles on the first stack (price / handle close) | `stacks`, `wave` |
Use ≥ 4 different layouts per 20 s; never two white pages of the same layout back to back.

## 6. Components (all `RSH.x(container, props, tl, at)`)
`footage`/`media` (real footage or labelled slot) · `stack` · `lead` · `script` · `bold` · `marks` (brush crosses) ·
`bubbles` · `tile` (icon tile: badge / fn / play / check, optional cursor) · `phoneFrame` · `progress` (segmented
bar) · `editorUI` · `waveChip` · `counter` (+ grid) · `cardList` · `blobs` · `theme` · `tx.shrink/expand/morph/out` ·
`captionTrack(container, plan, tl)` (assembler plan → one stack per phrase).

## 7. Transitions
| from → to | treatment | dur |
|---|---|---|
| stack → stack | blur-out 12 px + fade while the next lead types | 0.15 s |
| head → white page | **shrink**: footage scales into the rounded frame, white rim thins, blur clears | 0.26 s power3.out |
| white page → head | **expand**: frame grows to full frame blurred, clears on landing | 0.22 s |
| page → page | **morph** the frame rect (price frame → preview → list frame) | 0.3 s |
| bar → BIG | hard swap (bar off when the BIG lands) | 1 frame |
No whips, no flashes, no zoom punch-ins on the head.

## 8. Audio profile (measured)
- **Music**: one stereo bed for the whole reel, **≈ 144 BPM** modern pop/trap-lite (plucky stabs, light hats), a
  **sub-bass drop while the white pages run** (ref 4.25–11.2 s), **short hard stops (0.1–0.25 s) on swaps**, softer
  tail. Level: **15–19 dB under the voice** (pauses vs speech peaks). Procedural fallback:
  `music_local.py --mood upbeat --bpm 144` + section gains (see `demo/make_audio.sh`).
- **Voice**: mono, centred, heavily cleaned, master −14 LUFS.
- **SFX**: the reference has **none** tied to edits (verified: every transient is a sibilant or part of the shared
  bed). Default profile = "clean": no SFX. Optional "light" cue map (≥ 14 dB under the voice), as in the demo:
  | event | kit sound |
  |---|---|
  | progress block fills | `tick` per block |
  | shrink / expand / morph | `whoosh_air` very low |
  | icon tile / fn key | `pop_bright` |
  | bubbles | `pop` ×3, falling level |
  | dark card slides in | `swoosh_up` |
  | editor cut crosses | `tap` |
  Never: risers, impacts, typing loops, glitch.

## 9. Pitfalls
- Dark or busy footage kills the dark type — require light footage or lift the wall with the bloom (`bloom:true`)
  and a slight exposure grade; otherwise pick another style.
- Two script words or two BIG words in one stack, or a script word longer than ≈ 12 letters → unreadable. Split.
- Don't separate script and BIG to "avoid overlap" — the overlap is the style.
- Round period instead of a square, or a period on "₸" — wrong.
- Great Vibes lacks ә ғ қ ң ө ұ ү һ: always use `RSH.script` (auto-switch); never hard-set the family in a scene.
- Starting a stack's elements at the clip start (bloom/streak early) — pass word times; `at` is only a fallback.
- The framed video on white pages must be the speaker's real footage (a second `<video>` of head.mp4 with the
  right offset, or the moved footage node) — never a stock person.
- Don't hardcode the reference's offer, prices or brand; copy comes from the client brief only.
