# Style H teardown — the "После обучения" edit (two course ads, Russian, KZ ₸ prices)

References: `research/refs/DgO9aEQM3iW_0.mp4` (A, 20.7 s, red accent) and `DgO9SV6MG4j_0.mp4` (B, 27.1 s, blue accent),
1080×1920, 30 fps, −14.1 LUFS integrated. Same creator / same shoot / same template. Transcripts (faster-whisper
small, ru): `research/an/<id>/transcript.json`. **Subject of this teardown = the edited reel** ("после обучения");
the ads present it inside a card, which is not part of the style.

**Measurement normalisation.** In both ads the edit plays in a static card at **x 420–960, y 740–1700 (540×960)**
of the 1080×1920 frame — tracked edge-by-edge at 2 fps over the whole runtime: L/R/T/B constant to ±1 px (the only
deviations are white-page content edges, not the card). The card is exactly a 0.5× 9:16 reel, so it was cropped
(`crop=540:960:420:740`) and **every number below is card px × 2 = full-frame 1080×1920 px**. The card's "После
обучения" pill (top 20–72 card px) belongs to the ad, not the edit, and is ignored. Effective source resolution of the
edit is 540×960, so fine strokes (script, 1–2 px lines) are ±2 px.

## 1. Format and structure
Talking head (man at a desk, warm grey wall, subject in the lower 60 %, face centre ≈ y 1000–1100, hands in frame)
alternating with **white statement pages**. Head ≈ 60 %, white pages ≈ 40 %. Every phrase is a **kinetic triple
stack** in the upper third. A white page appears every 3–6 s; the edit returns to the head between pages.

### Beat list — A (red)
| t (s) | layout | content |
|---|---|---|
| 0.00–0.20 | head | footage opens from defocus (blur ≈ 16 px → 0) |
| 0.13–1.50 | head + stack | lead "Я уволил" slides in · script "своего" · BIG "монтажёра." · 3 red crosses |
| 1.50–3.93 | head + stack + bar | lead types "Теперь все видео" (caret) · 5-block bar fills 1.75–2.25 · script "монтирует" + swash · BIG "нейросеть." replaces the bar |
| 3.97–6.25 | white page | head shrinks into a 848×476 frame · script "всего" + "за" · BIG "4 980 ₸" |
| 6.40–9.95 | white page (UI) | frame → editor preview; lead types "Она сама убирает"; script "паузы," + "субтитры"; BIG "эффекты."; timeline with caption chips, playhead, cut crosses |
| 10.00–14.0 | head | frame expands back (blurred) · "А самое / главное." · icon tile pops · "Собрать на своём / компьютере / за 1 час." |
| 14.25–16.2 | head | "На своём мини-курсе / весь / процесс." |
| 16.25–18.4 | white page (list) | framed video on top, 3 dark title cards slide in one by one |
| 18.5–20.7 | head | 3 bubbles · script "всего" + "за" · BIG "4 980 ₸" (held to the end) |

B (blue) uses the same grammar plus: a translucent **phone outline + notch + cursor** over the head on the hook
(0.2–1.5 s), an **"fn" key tile** with LED and cursor (5.5 s), a **counter 1 → 50 with a clip grid** (12.7–15.6 s),
and a **glass timeline chip** (blue clips + waveform + playhead + scissors) over the head (21.7–23.0 s).

## 2. Backgrounds
- Head: real footage, ungraded-looking warm light (wall #E1E2E5 → desk #B9A58E). No vignette, no grain.
- White page: **#F9F9F9** (sampled) with a soft accent glow in a corner — red theme **#F5CBCC** (bottom-right,
  ≈ 600 px radius, fully blurred); blue theme ≈ #CFE6F7. Some pages also glow top-left.
- White haze behind every stack on the head: a radial bloom ≈ 1000×560 centred on the stack (wall lightens behind text).

## 3. Typography
### 3.1 Faces (closest Google matches, all with cyrillic-ext → Kazakh ә ғ қ ң ө ұ ү һ і)
| role | reference look | pick | size (full px) | tracking |
|---|---|---|---|---|
| lead | Helvetica-Neue-Regular class, tight | **Inter Tight 400** | 52 (cap 38) | −0.035 em |
| script accent | thin pointed-pen copperplate, long swashes | **Great Vibes 400** (cyrillic-ext in its Google subset list) | ≈ 124 (x-height ≈ 40) | 0 |
| BIG word | Helvetica-Neue-Heavy class, letters touching | **Inter Tight 800** | fitted: ≤ 182, width ≤ 880 (x-height 92 at 170) | −0.065 em |
| price | same as BIG | Inter Tight 800 | ≈ 220 (cap 160) | −0.06 em |
| small tag after script | = lead | Inter Tight 400 | 52 | −0.035 em |
| dark card titles | condensed heavy caps (thumbnail type) | Inter Tight 900 caps | ≈ 74 | −0.03 em |

### 3.2 Colours (median-sampled on the crops)
| token | red theme (A) | blue theme (B) |
|---|---|---|
| BIG word / price | #222528 | #222528 |
| lead | #1F1B19 | #1F1B19 |
| square period, crosses | #E51828 (crosses #ED1421) | #31ADFB |
| script | #C2273A | #5DA7D3 |
| bar pill | #1B1C1C | #1B1C1C |
| filled block | #F51822 | #2EAEFC |
| empty block | dark red-black | #1B343F |
| white page / glow | #F9F9F9 / #F5CBCC | #F9F9F9 / pale blue |

## 4. Kinetic stack grammar
**LEAD (small, 2–4 words) / SCRIPT (one accent word, accent colour) / BIG (one word, dark, square accent period).**
- Anchored on the BIG baseline at **y ≈ 796** on the head (bold x-top ≈ 704). Lead baseline **y − 246** (≈ 550),
  script baseline **y − 142** (≈ 654). All three centred on x = 540.
- The script **overlaps** the BIG word: its descenders/swashes cross into the cap zone (e.g. "монтирует" draws a
  loop through "нейросеть"). This overlap is the signature — never separate them.
- The BIG word is fitted to ≈ 850–900 px ("монтажёра." 900, "нейросеть." 900, "эффекты." 852) — short words stay at
  max size ("главное.", "процесс.").
- The period is a **square** (≈ 0.17 em ≈ 28 px), never a round dot; `₸` takes no period.
- Variants: lead + BIG (no script: "А самое / главное."); script + small tag on the same baseline ("всего" + "за",
  "паузы," + "субтитры", "весь" alone); price instead of BIG ("4 980 ₸"); bar in the BIG slot until the BIG lands.
- White pages put the stack higher (BIG baseline ≈ 500 above the editor UI, ≈ 736 above a framed video).

## 5. Text animation (30 fps strips, A 0.0–1.6 s and 3.0–4.6 s)
| element | frames | motion |
|---|---|---|
| lead (hook) | f2→f6 | slides in from the right ≈ 45 px with horizontal blur; a **white streak** precedes it and fades by f12 |
| lead (later) | per word | **typed** char by char with an accent caret ("Теперь все виде│"), paced through each word's onset; caret disappears ≈ 0.3 s after |
| script | f13→f20 (0.23 s), up to 0.4 s for long words | written on left→right (clip wipe) with a light point at the pen; an optional swash draws under it right after |
| BIG word | f27→f31 (≈ 0.17–0.22 s) | arrives **grey (#A9ABAE) with strong horizontal motion blur**, offset from the left (or right), settles dark; the square period pops a few frames later |
| crosses | f6→f12 | pop from "+" to "×" (rotation 45° → 0) with overshoot; one big (≈ 108 px) top-right, two small left |
| whole stack | while held | slow growth ≈ 2–3 % (linear) |
| exit | 4–5 f | blur ≈ 10 px + fade, while the next lead already types (A 1.50 s) |

**Sync (transcript vs frames):** BIG lands **on** its spoken onset (A "монтажёра" 0.86 → 0.90; "нейросеть" 3.52 →
3.53; "4980" 4.42 → 4.40). Script starts on or up to 0.2 s **before** its word ("своего" 0.66 → 0.43–0.67). Lead
appears ≈ 0.1–0.15 s after the first word. Blocks of the bar fill on consecutive words (A 1.75/1.88/2.0/2.12/2.25).

## 6. Components, transitions and camera
- **Progress bar**: dark pill 520×120 (r ≈ 32) centred at the BIG slot (≈ y 740), 5 blocks 80×80 r 16, gap 20,
  padding 20; pops in (scale 0.7 → 1), blocks fill one per word with a tiny pop; hard-removed when the BIG word lands.
- **Head → white page (shrink)**: 1 clean frame, then the full-frame footage scales into the rounded frame
  (848×476 at x 116 y 820, r 44) in ≈ 7 frames, power-out, with a white rim thinning and a slight blur clearing.
- **White page → head (expand)**: the frame grows to full frame blurred (A 10.0 s) and clears on landing (≈ 0.2 s).
- **Frame → frame** on the white page: rect morph (price frame → vertical editor preview 272×480).
- **Editor UI**: preview frame (r 28) + timecode chip "00:03:04" + white tool rail (✂ T ✦ ♪, last in an accent
  circle) + timeline panel 880×176 (thumb row, caption-chip row alternating accent / pale accent, waveform row),
  black playhead with dot, small accent crosses on the cut points, an accent caption chip on the preview.
- **List**: framed video 848×400 on top; dark cards 848×250 r 36 (accent title + white title + small accent sub)
  slide up from below with blur, ≈ 0.5 s apart; the group re-centres as it grows.
- **Counter + grid** (B): number ≈ 230 px with an accent offset edge; counts 1 → 12 → 20 → 25 → 30 → 32 → 45 → 50
  (ease-out) while 10×5 clip tiles (68×124) appear from the centre out and the grid zooms out.
- **Icon tile**: white rounded square 176 (r 40) with a verified rosette (accent check) above a lead; "fn" key
  240×210 with an accent LED and a cursor arrow (B); three outline bubbles next to a price on the head.
- Camera: no punch-ins or zooms on the head; cuts are hidden by the stacks / pages.

## 7. Audio forensics
- **Voice**: mono, centred (side channel ≈ −30 dB under mid), dense, heavily cleaned (harmonics roll off ≈ 4 kHz,
  denoised floor), speech p90 ≈ −13.5 dBFS RMS.
- **Music**: one stereo track, **identical in both ads** — side channels correlate **r = 0.77 / 0.84 / 0.70** at lag 0
  over 0–4 / 4–11 / 11–20 s (voice cancels in the side, the bed does not). Tempo **≈ 144 BPM** (librosa on the side:
  143.6; half-time 72). Modern pop/trap-ish bed: plucky 1.3 kHz / 2.5 kHz stabs, light hats; a **sub-bass "drop"
  section 4.25–11.2 s** (< 100 Hz band jumps from ≈ −40 to ≈ −23 dB, matching the first white pages), short hard
  **stops** at ≈ 1.75, 4.0, 8.25, 10.5 s (side drops to silence for ≈ 0.1–0.25 s), softer tail after 11.2 s. Level:
  pauses sit **15–19 dB under the voice peaks** (p5 vs p90 RMS, per section).
- **SFX**: onset detection + per-event spectrum at every visual event (stack in/out, bar fills, page switches,
  card slides, icon pops, bubbles). Every high-band transient coincides with a sibilant in the transcript ("с", "ш",
  "вс…"), none is a noise sweep, and the tonal transients near bar fills / bubbles are in the **shared** bed (they
  correlate across both ads even where the visuals differ). **No discrete edit SFX** — no whooshes on transitions,
  no pops on word reveals, no risers or impacts. Transitions ride the music (drop on the first white page, stops on
  swaps).

| t A (s) | event | sound |
|---|---|---|
| 0.0 | defocus open | music in (no hit) |
| 1.75 | bar appears | bed stop/accent (shared) |
| 3.93–4.25 | shrink to white page | bed stop → sub-bass drop |
| 8.25 | UI chips | bed stop (shared) |
| 10.0–10.5 | expand to head | bed stop (shared) |
| 11.2 | icon tile | drop section ends, lighter bed |
| 19.2–20.0 | bubbles | tonal pops inside the bed |

## 8. Secret sauce
1. Three type voices in one stack — quiet grotesk, a hand-written accent, a heavy word — with the script physically
   crossing the heavy word.
2. One accent colour does everything (period, crosses, bar, script, chips, page glow) → the ad re-skins red ↔ blue.
3. The heavy word arrives grey + motion-blurred and lands dark exactly on the spoken onset — feels "snapped".
4. White pages turn talk into a product demo (frame, UI, list, counter) without leaving the speaker: his footage
   lives inside every page.
5. Sound design is just a good bed with a drop and stops — clean, not "CapCut-SFX".

## 9. Differences A vs B
Accent red vs blue; B adds phone outline, fn key, counter grid, glass timeline chip; A adds the list of dark cards
and the swash loops. Timing grammar identical (template).

## 10. Reproducible spec
Pack `assets/style-h/` (tokens.css `.rsh`, lib.js `RSH`), spec `references/style-h.md`. Key numbers:
`RSH.STACK = {y: 800, lead: 52, script: 124, boldMax: 182, boldMaxW: 880, dLead: 246, dScript: 142}`;
`RSH.FRAME = {x:116, y:820, w:848, h:476, r:44}`; `RSH.PREVIEW = {x:404, y:590, w:272, h:480, r:28}`;
motion `{leadSlide .2, typeCps 26, script .22–.42, bold .22 (+motion blur 26), exit .15, shrink .26, expand .22}`.
