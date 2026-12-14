# Style J — "Studio Explainer" (calm talking head + type behind the head + tiny chest captions + flat white pages)

> Teardown with frame-level numbers: `teardowns/style-j/DgpabzLiu09.md`.
> Pack: `assets/style-j/`, global `RSJ`. API below and in `components.md` → "Style J".
> Behind-the-head bake: `scripts/behind_head.py` (+ `scripts/vision_mac.swift`).
> Audio: `audio-policy.md`. Layout, variety and anti-AI rules: `layouts.md` (binding).
> **Follow the reference frame for frame.** The client's feedback on the first J reel was that captions belong on the chest (never at the top), that everything is **flat 2D** (no 3D objects, no emoji), and that the photo-card scroll, split B-roll and SFX must be there.

## When to use
**Expert / B2B explainers with a calm, premium voice**: marketing and branding, real estate, SaaS / HR / CRM products, finance, education, consulting. The client talks to camera and explains one idea (a cost, a comparison, a method) with a few clean flat diagrams. Pace ≈ 150 wpm, natural pauses kept. Not for hype or meme edits; use F or H for those.

**Footage**: the client's real talking head, **required**; never a drawn person.
- Studio desk footage is ideal.
- With selfie footage, keep the grammar (framings, tiny captions, white pages, quiet bed).

**B-roll**: the client's proof (projects, events, product screens, a falling-money clip). Otherwise CC0 / CC-BY topic stock photos from Openverse or Wikimedia Commons, credited in `CREDITS.txt`.

**Languages** ru / kk / uz: Inter Tight and Helvetica Neue both cover ў қ ғ ҳ ұ ү ә ө ң һ і and ₸.

## 1. Structure (reference beat types — reuse them, map the client's words onto them)
| # | Beat | What it looks like | Ours (r3-3505) |
|---|---|---|---|
| a | **Title behind the head** | huge bold semi-transparent white words top-left over the wall, blur-in per word; a hand-drawn white loop arrow draws on beside the head with a small two-line note | «Ойига қанча / пул йўқотасиз?» (no money overlay — the client removed it) + loop «Шу мисолда» |
| b | **Bar chart behind the head** | 4–5 SOLID white bars, equal width, evenly spaced across the frame with margins, tops rising steadily left → right, bottoms anchored below the frame bottom, growing up in a stagger BEHIND the speaker; then one thin arrow drawn lower-left → upper-right IN FRONT, ending above the tallest bar (path above the head) | «қанча ишлаганини» |
| c | **Wordmark behind the head** | the brand wordmark big and white at the top, behind / above the head | «Link HR» on «Шу илова» |
| d | **Split** | head/footage top half, **orange seam 8 px**, B-roll bottom half graded **violet duotone** or **B&W**, panel slides up | calculator footage + stock shop staff (violet) |
| e | **Brand circle page** | white page, neumorphic concentric rings, brand word in orange in the disc, **flat coloured building icons** orbiting, small grey copy with one bold word | «Link HR» / «Бунга **ечим** топдик» |
| f | **Tilted list page** | «— Масалан» grey, lines fly in word by word (blur + depth), block tilted in 3D perspective and settling; accent words bold caps yellow / violet / orange | 3 марта / қолса / 30 минут / = 166 065 ₸ |
| g | **Blueprint page** | hairline grid lines draw in, two overlapping circles (violet + yellow), bold caps title + regular subtitle | (not used in r3: no matching beat) |
| h | **Underline list** | words with coloured underlines drawing on (red / yellow / green) + tiny caps sub-labels | яхши ишлаяпти / ишламаяпти / бир жойдан |
| i | **Falling money** | banknotes falling over the head with motion blur | optional — r3 tried the client's `dollar.mov`; the client removed it (keep the hook clean unless asked) |
| j | **CTA** | huge blurred-in white CTA word behind the head + orange-gradient avatar badge, handle pill, tiny orange button | «Кечикиш нархи? «+»» + badge «+» @handle |
| k | **End card** | black, wordmark drawn by a single-line stroke | «Link HR» |
| – | **Photo cards scroll** | white page, a column of photo cards scrolling up (slight motion blur), small brand label top-left, big **outlined** numeral 01…06 overlapping the bottom-right corner | 6 workplace photos on «қачон келиб, қачон кетганини» |

- Overall split: ≈ 55–60 % head, the rest inserts of 1.2–6.5 s, one every 6–12 s.
- Head framing alternates wide (desk, 1.15–1.3×) and tight close-up (1.5×) on cuts. Keep the eyes in the upper third.

## 2. Tokens (tokens.css, scoped `.rsj`)
- **Paper** `#FAF9F8` + 60 px hairline grid `rgba(0,0,0,.035)`; guide lines `rgba(0,0,0,.12)`.
- **Ink**: body `#3A3A3A`, strong `#515151`, muted `#9A9A9A`.
- **Accent** `#EE6A2C`; seam `#EB5311`.
- **Secondaries**: violet `#8D8DD3`, yellow `#E8BC46`, red `#D9473F`, green `#38A169`.
- **Badge** gradient `#24160F → #E8551B → #FF9A5A`.
- **Flat only.** Neumorphic soft shadows appear on the rings and disc only. Icons are `RSJ.flatIcon` SVG buildings (tower / block / house) in red / blue / yellow / green. **No Fluent Emoji, no 3D renders.**
- **Brand**: the accent replaces orange (`--rsj-accent`, `--rsj-seam`, `--rsj-badge-mid`). Paper, ink and the secondaries stay.

## 3. Type
| Role | Spec |
|---|---|
| **Tiny caption** | Inter Tight 500, **38 px** (ref 34–40), white, faint shadow, no box, no stroke, 1–2 words, hard swaps. Placement: **on the chest just under the chin** (`brief.captions_y`, measured on `edit/head.mp4`; ref 1115 studio, 1210 selfie). In a split it sits in the lower part of the top half (scene `caption_y` ≈ 860). Occasional lower-left labels use `caption_align: "left"`. **Never at the top, never on the face.** |
| **Title / CTA word behind head** | white bold grotesk 100–120 px, line pitch ≈ 1.07, top-left x 70–120, top 60–300; opacity 0.85–0.92, blur-in. Baked with **Helvetica Neue Bold** (macOS), fallback Inter Tight 800. |
| **Wordmark behind head** | same face, 150–190 px, centred (`align: "center"`), top ≈ 100 |
| Doodle note | Inter Tight 400 36–38 px white, two lines |
| Ring word | Inter Tight 500, 92–110 px, accent |
| Tilted list | lead muted 46 px · items ink 56–72 px · accent words 800 caps in yellow / violet / orange |
| Underline rows | Inter Tight 500 ≈ 52–66 px + 4–6 px coloured underline + 22 px caps sub-label |
| Photo card | label 36 px white (brand **bold** + place) top-left · numeral Inter Tight 300 170 px **outlined** (3 px stroke, orange / white alternating) overlapping the bottom-right |
| Badge | 800 in the circle · pill 600 34 px · button 600 28 px |

## 4. Layout geometry (measured)
- Caption centre y 1115 (studio) / `captions_y` (selfie), or ≈ 860 in a split.
- Title lines from y 60–300.
- Wordmark top ≈ 100.
- Bars (5): margin 60, gap 50 → width 156; tops 820 → 300 evenly; bottoms at y 1940 (below the frame); grow 0.6 s power3.out, stagger 0.12. Arrow (90, 600) → (1000, 170), 5 px, arrowhead 36 px, drawn 0.5 s after the last bar. Framing for the beat: wide (≈ 1.25×, eye y ≈ 960 on selfie footage) so the head top sits ≥ 40 px under the arrow and held objects (laptop) leave the frame; background darkened ≈ 30 % behind the person for contrast, never a box.
- Split seam y 954–962.
- Rings: centre (540, 860–960) after a 1.6 → 1 pull-back; disc ≈ 400; 4 rings at a ≈ 72 px pitch; icons ≈ 90–100 px.
- Tilted list: block centred (left ≈ 250), top ≈ 600, rotY 18–20°, rotZ −6…−8°.
- Cards: 820 × 520, gap 80, the column already fills the frame on the cut (top ≈ 230), scroll ≈ 380–400 px/s.
- Underline rows: top ≈ 640, pitch ≈ 230.
- Badge: cy 1400–1490.

## 5. Layouts — `RSJ.layout.<id>` mapped to `layouts.md`
| id | layouts.md | Beat |
|---|---|---|
| `headline` | `head` + `statement` | (a) live fallback; normal path = baked by `behind_head.py` |
| `doodle` | `head-side` | (a) loop arrow + note |
| `bars` | `head-side` | (b) live fallback over the head; normal path = `behind_head.py` `kind: "bars"` |
| `split` | `compare` / `head-side` | (d) `media` + `tint: "violet"|"mono"` + `kb: [1.12, 1]` Ken Burns, or a `list` |
| `rings` | `hero` | (e) `icons: [{icon:"tower"|"block"|"house", color}]` |
| `list` | `list` | (f) |
| `venn` | `compare` | (g) |
| `meters` | `list` / `number` | (h) |
| `cards` | `media` | photo-card scroll |
| `rain` | `head-side` | object rain — **only** with flat 2D shapes or real cut-outs. Prefer the client's money clip (§6). |
| `cta` | `head` | (j) |
| `endcard` | `statement` | (k) |

Variety: at most one white page in a row, except when moving straight into a photo-card scroll, as the reference does. Use ≥ 4 different layouts per 30 s. Include at least one split when there is footage or proof. Head ≥ 50 %.

## 6. Components and bakes
Builders (`RSJ.x(container, props, tl, at)`):
- `ready`, `covers`, `page`, `words`, `headline`, `captions`, `doodle`, `bars`, `rain`, `split` (+ `kb`), `tint`, `flatIcon`, `tiltList`, `rings`, `venn`, `meters`, `cards` (outlined numerals, `speed`, slight blur), `badge`, `endcard`, `captionTrack` (per-phrase `y` / `align` / `left`), `audit`.

Constants:
- `RSJ.Y` {cap 1115, seam 954, badge 1400}.
- `RSJ.SIZE.cap` 38.
- `RSJ.M`:
  - blur-in: 18 px blur, scale 1.08 → 1, 0.3 s;
  - depth: z −400, blur 14, 0.35 s;
  - split: 0.45 s power3.out;
  - pull: 1.6 → 1 over 1.2 s;
  - pop: 0.35 s back.out(1.7);
  - draw: 0.5 s.

**Behind-the-head bake** (macOS; HyperFrames has no live person matte):
1. Keep the editor's cut as `edit/head.src.mp4`.
2. Write `edit/reframe.json`:
   - `ranges[]`: `track` (scale + eye y), `static`, or `shift` (split top half);
   - `behind[]` blocks:
     - words: `{start,end,left|align:"center",top,size,pitch,darken,opacity,lines:[[{w,at,color?}]]}` — title, wordmark, CTA word;
     - bars: `{start,end,kind:"bars",n:5,margin:60,gap:50,top_first:820,top_last:300,at,stagger:0.12,grow:0.6,darken:0.3,arrow:{x0,y0,x1,y1,at,dur,width}}` — equal solid bars anchored below the frame, composited behind the person; the arrow is composited after the person (always in front); `darken` = uniform background darkening behind the person (times are local to the block).
3. Run `scripts/behind_head.py --work work/<slug>`. It runs face + eye tracking and an `.accurate` person matte via Vision, renders the block, and places the person over it.
4. Check frames: no word fully hidden for > 0.3 s. For bars, check that:
   - the bars are visible on both sides and above the head;
   - the matte edges are clean on hair and jacket;
   - the arrow clears the head;
   - nothing white is pasted over a held object (start the bars after it leaves the frame, or crop tighter).

Punch-ins live in `reframe.json`, so set `cuts.json` `punch_ins: []`.

**Screen-blended B-roll** (black-background clip with no alpha, e.g. falling money):
- Bake it **after** `behind_head.py`: ffmpeg `blend=all_mode=screen` in `gbrp`, with a vertical 608×1080 crop of the dense area scaled to 1080×1920.
- Multiply by a soft mask: face ≈ 25 %, title band ≈ 60 %.
- Fade out 0.2 s before the cut and drop the clip's audio. Use it once, 1.5–3 s, on the money / loss word.
- Example: `work/r3-3505-j/tools/broll_dollar.sh`. Its stamp logic re-copies a fresh `head.mp4` after a re-bake.

**Stock**:
- Search Openverse first, then Wikimedia Commons as fallback. Use CC0 / CC-BY / public domain only.
- Save to `assets/img/stock/` + `credits.json`. Add the `[images]` block and a CAPTION line for CC-BY to `CREDITS.txt`.
- Grade split B-roll violet duotone or B&W. Cards stay in natural colour.

Assembly:
- Head scenes are `kind:"head"` / `"head_overlay"`; white pages are `kind:"motion"`.
- Captions come from the caption track (`captions.py` style j). Phrases are 1–2 words / ≤ 20 chars. A scene may set `caption_y` / `caption_align`.
- **Do not mute captions under a title** (the reference shows both). Only page scenes go without captions.

**B&W cold-open hook** (`techniques.md` → `bw_cold_open`): optional, **on by default for talking heads**. Put the most gripping 1.5–3 s line first in black & white (tight face-tracked punch ≈ 1.5× with a push-in, contrast + vignette, tiny chest captions), hard cut into the full-colour start. Sub boom + soft impact on the teaser, reversed whoosh into colour; the music bed enters on the colour start. Example: `work/r6-7409-j/tools/cold_open.py`. Skip it only when the client asks or the hook line is already the first sentence.

## 7. Transitions
- **Hard cut**: the default, ≈ 85 %. Covers wide ↔ close jumps and head ↔ page.
- **Split**: the panel slides up 0.45 s.
- **Pages**: cut in, then content blurs in or flies in from depth.
- **Rings**: camera pull-back.
- **Cards**: already scrolling on the cut.
- **End card**: line-draw.

No whips, glitches, zoom transitions or flashes (`HARD_CUT_STYLES` includes j).

## 8. Audio profile + SFX grammar
- **Voice**: natural and warm, pauses kept. When the client rejects processing, use the camera voice untouched and accept a master of about −17 LUFS. QA then flags `loudness_integrated` / `audio_voice_level`; document them as intentional.
- **Music**: a quiet steady bed, **16–19 dB under the voice** as measured, no drop. If the client asks for quieter, use ≈ 21 dB (bed ≈ −38 LUFS against a −17 LUFS voice).
- **SFX** (measured on the reference; kit `assets/sfx`, CC0):
  - soft **air whooshes** at white-page cuts, in and out: `whoosh_air` leading the cut by ≈ 0.15 s, peaks ≈ −20 dBFS. On page → head cuts use `whoosh_short` at ≈ −24 dBFS;
  - a whoosh under the split slide-up and under the money burst (≈ −22);
  - **riser + soft hit** under the end card: `riser_1s` −16, `impact_soft` −14 when the wordmark fills;
  - **No pops or clicks on word / caption reveals.** None are measurable in the reference: every high-band transient there is a sibilant.
  - Example cue sheet: `work/r3-3505-j/tools/sfx_mix.py`.

## 9. Pitfalls
- **Never reuse the reference creator's identity, logo, footage, project names or handle.**
- Captions at the top of the frame, on the face, big, boxed or coloured (only the CTA key word may be accent).
- **3D objects, Fluent Emoji or glossy renders**: the style is flat 2D. Icons come from `RSJ.flatIcon`.
- A title behind the head that is fully hidden, or one floating over the face because the bake was skipped.
- Bar-chart mistakes:
  - floating bars that end at chest height;
  - uneven widths or gaps;
  - a bar cut off by the frame edge;
  - the arrow broken up behind the bars or the head;
  - a box or frame around the chart.
- More than one white page in a row (except page → card scroll). Invented numbers on pages: only facts the client said, like calculator values or the product name.
- Drawn people. Stock photos without licence records. CC-BY-SA when the brief says CC0 / CC-BY only.
- Loud music, or SFX on every word.
- Fonts without Uzbek glyphs. Inter Tight woff2 needs brotli in Python, so `behind_head.py` uses Helvetica Neue.
- Not replicable from the edit: cinema-camera depth of field and studio light, and the creator's own event footage. Replace it with the client's footage or credited stock.
