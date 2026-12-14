# Style J "Studio Explainer" — teardown of `DgpabzLiu09` (real-estate marketing expert, Uzbek, Latin script)

Creator: a Tashkent real-estate marketing agency account; the founder talks to camera about naming a development
project ("does the project name go before or after the developer brand?"). Named here only as the source; **never
reuse the name, handle, face, logo ("me." badge, the lowercase logo end card), footage, the developers' names / logos /
renders shown in the reel, or the event B-roll**.

| id | length | topic | CTA |
|---|---|---|---|
| `DgpabzLiu09` | 100.0 s | brand architecture for developers: project name vs company brand, two strategies, examples | "follow the page" — avatar badge + handle pill + small "follow" button, big "Obuna bo'ling" behind the head, black logo end card |

Format: 1080×1920, **30 fps**, H.264 + AAC 44.1 kHz stereo. Evidence (kept outside the repo, scratch):
`reels-work/ref-DgpabzLiu09/an/` — `sheet_0..3.jpg` (2 fps, 10×5), `full/*.png` stills, `cuts.txt` (ffmpeg scene
> 0.2: 28 cuts — punch-ins inside one camera are not counted), `spec*.png` spectrograms. Pixel numbers at 1080 width,
±4 px; colours = median of masks.

---

## 1. Format and structure

- **A premium studio talking head** (≈ 62 % of the runtime): one seated speaker at a desk, warm grey wall, shallow
  depth of field, soft key light from the left, laptop + phone on a light-oak desk. The look is "cinema camera in a
  small office" — not a selfie.
- **One camera, two framings, cut on the voice**: a **wide** desk shot (face ≈ 230 px wide, eyes y ≈ 640, desk in the
  bottom third) and a **close** shot (face ≈ 420 px wide, eyes y ≈ 560, chair visible left). The edit jumps between them
  every 2–6 s (jump-zoom rhythm), plus short **mid** framings.
- **Hook (0–2.5 s)**: the topic as a **big bold white headline behind the speaker** ("Qurulish / kompaniya / nomi",
  three lines, left-aligned) — the head and shoulders occlude the lower lines (person matte). Within 2–5 s two more
  "behind-the-head" graphics follow: a hand-drawn loop arrow with a small note, then **white bars rising** with a
  diagonal growth arrow.
- **Body**: talking head with tiny captions, interrupted every 6–12 s by an insert:
  - **split screen** (head top half / B-roll bottom half, orange seam) — 9.0–22 s and 49–53 s;
  - **full-screen B-roll** graded (event footage tinted violet, construction aerials in black-and-white);
  - **white "paper" pages** with clean motion design: scrolling numbered project cards, concentric neumorphic rings with
    the key word in orange and 3D icons orbiting, a 3D-tilted kinetic list ("—Masalan" + examples with a coloured bold
    brand word), Venn circles, a letter-count comparison with coloured underlines, a second tilted list;
  - **overlays on the head**: falling banknotes (motion-blurred) on "budget", a brand logo behind the head.
- **CTA (last ≈ 8 s)**: close-up, then wide; an **avatar badge** (orange gradient circle, white ring) + white handle pill
  + tiny orange "follow" button at the chest; "Obuna bo'ling" huge behind the head; **black end card** where the logo
  is drawn by a line (2.5 s).

### Beat list (s)

0–2.5 hook headline behind head (wide) · 2.0–4.3 doodle arrow + note "Qanchalik qisqa bo'lsa" right of the head ·
3.0–4.3 white bars + growth arrow behind head · 4.3–9.0 close-ups, logo behind head at 6.0–7.6 · 9.0–15.7 **split**
(head top, event B-roll bottom; the bottom panel slides up 9.0 → 9.5) · 15.7–21.9 head close · 21.9–29.9 **full-screen
violet B-roll** (stage, audience) · 26.5–36.6 **white page: scrolling project cards** 01…06 · 34.8–43.7 head (close) ·
40.5–43.5 **banknote rain** over the head · 43.7–49.8 **white page: rings** ("Brend" + 4 orbiting 3D icons, camera pulls
back, small two-line copy fades in under it) · 49.8–56.0 head + **split** with B&W construction aerials · 56.0–59.4
**white page: tilted list** "—Masalan / Assalom Sohil by GOLDEN HOUSE / Regnum Plaza by MURAD BUILDINGS" · 59.4–62.0
head · 62.0–67.1 **white page: Venn** ("LOYIHA NOMI / Brend nomi") · 67.1–70.5 head · 70.5–75.9 **white page: letter
count** (12 / 8 / 6 letters, red / orange / green underlines) · 75.9–86.0 head close/wide, logo behind head 80.5–83 ·
86.0–89.4 **white page: tilted list #2** (orange brand word) · 89.4–96.7 head → **CTA badge** 92.5 + "Obuna bo'ling"
behind head 94.6 · 96.7–100 **black end card**, logo line-draw.

## 2. Backgrounds and grade

- **Studio wall**: warm mid grey, `#888388` top-left → `#7E787C` right; the face side is brighter (`#CF907A` skin).
  Gentle vignette, no grain. The speaker wears a neutral beige sweater — the palette is calm and desaturated so the
  orange accent pops.
- **White page**: warm off-white `#FAF9F8` with a **very faint square grid** (≈ 60 px, lines ≈ `rgba(0,0,0,.035)`), on
  the Venn / letter pages **construction lines** — 1 px `rgba(0,0,0,.12)` verticals at x ≈ 30 / 1050 and horizontals
  around the content (a "design-guide" look).
- **B-roll grade**: event footage **duotone violet** (shadows `#1A1A6E`, highlights `#6B5BFF`, ≈ `mix-blend: color`
  over a desaturated clip); construction aerials **black-and-white**, lifted blacks.
- **End card**: pure black `#000`.

## 3. Typography

| Role | Measured | Pack face (Cyrillic incl. Uzbek қ ғ ҳ ў) |
|---|---|---|
| **Headline behind the head** | white bold grotesk, 3 lines left-aligned at x 123, ink box y 297–673 (cap ≈ 82 px, line pitch ≈ 120), soft white glow, blur-in per word | **Inter Tight 800** 112 px, −0.02 em (Helvetica Now Display Bold class). Baked frames: Helvetica Neue Bold (macOS) |
| **Small caption** | white, sentence case as spoken, ink 383–696 × 1098–1141 (x-height ≈ 22, cap ≈ 31 → ≈ 42 px), regular-medium weight, no box, faint shadow; centre **y ≈ 1115** (collarbone). In wide shots sometimes **lower-left** (x ≈ 120, y ≈ 1500, over the desk) | **Inter Tight 500**, 42 px, −0.01 em |
| Doodle note | white light sans 36 px, two lines, under the arrow | Inter Tight 400 36 px |
| Page key word ("Brend") | orange `#EE6A2C`, regular weight, ≈ 110 px, centred in the ring disc | Inter Tight 500 110 px |
| Tilted list lead ("—Masalan") | grey `#9A9A9A` regular 46 px | Inter Tight 400 |
| Tilted list items | dark grey `#3A3A3A` regular 56 px + **brand word bold caps** in yellow `#E8BC46` / violet `#8D8DD3` / orange `#E1784F` | Inter Tight 500 / 800 |
| Venn title | `LOYIHA NOMI` bold caps `#515151` ≈ 62 px + "Brend nomi" regular 62 px | Inter Tight 800 / 400 |
| Letter-count rows | dark grey 52 px + 3–5 px underline in red `#D9473F` / orange `#EE8A2C` / green `#38A169`, small caps label 22 px under | Inter Tight 500 / 600 |
| Card numerals | thin outlined / light numerals "01…06", ≈ 150 px, orange `#E8662A` or white, bottom-right of each photo card | Inter Tight 200 |
| CTA badge | circle ≈ 250 px: top dark → bottom orange gradient (`#2A1A12` → `#E8551B` → `#FF9A5A` glow), 6 px white ring; white bold logo text; white pill (handle, 24 px dark) + tiny orange button | Inter Tight 800 / 600 |

## 4. Layout geometry

- **Captions**: one line, 1–2 words (rarely 3), centred x 540 at y ≈ 1115 — always **below the chin** (chin ≈ 900 in the
  wide, ≈ 1000 in the close). Never on the face, never in a box.
- **Headline behind head**: top-left block, x 120, lines from y ≈ 300; the head (y ≈ 450–900) cuts into lines 2–3.
- **Split**: head on top (0–952, re-framed so the face sits at y ≈ 120–520), **orange seam 8 px at y 954–962
  (`#EB5311`)**, B-roll bottom (962–1920). Captions in the split move into the head half (y ≈ 633 / lower-left).
- **Rings**: centre (540, 1250 → 960 after the pull-back), disc ≈ 380 px, 4 rings pitch ≈ 70 px, soft drop shadows
  (neumorphic, light from top-left), icons ≈ 70 px on the rings at 30° / 150° / 230° / 320°.
- **Tilted list**: block centred x ≈ 560, y 380–600, perspective tilt rotateZ ≈ −8°, rotateY ≈ 18°; items 56 px,
  coloured brand word on the line below.
- **Cards**: one column, cards 820 × 520, radius 8, gap 80, centred; continuous upward scroll ≈ 380 px/s with motion blur.
- **CTA badge**: centre (540, 1490), handle pill at y ≈ 1550–1590, button y ≈ 1590–1610.

## 5. Motion

- **Headline / logo behind the head**: per word **blur-in** — opacity 0 → 1, blur 18 → 0 px, scale 1.08 → 1 over
  0.3 s power2.out, on the spoken onset; holds; leaves with the cut.
- **Captions**: **hard swaps** on the onset, no pop, no colour.
- **Doodle**: SVG stroke draw-on 0.5 s, note fades with blur 0.25 s.
- **Bars**: 5 white bars grow from the desk line (scaleY 0 → 1, 0.12 s stagger, power3.out), then the arrow draws.
- **Split**: the bottom panel **slides up** from y + 960 in 0.45 s power3.out with the seam leading; the head half
  re-frames on the same frame. Exit = hard cut.
- **Tilted list**: every word flies in from depth (z −400, blur 14 → 0, opacity 0 → 1, 0.35 s) on its onset while the
  whole block eases from rotateY 28° → 18° (slow settle, 2 s).
- **Rings**: starts at scale 1.6 (disc fills the frame), **pulls back** to 1.0 in 1.2 s power2.inOut, icons pop
  (scale 0 → 1 back.out) and orbit slowly (≈ 12°/s); copy under it blur-rises word by word.
- **Cards**: continuous scroll with vertical motion blur; numerals fade in late.
- **Banknote rain**: 10–14 bills of mixed size falling 700–1100 px/s with rotation + motion blur, the biggest ones in
  the foreground (out of focus).
- **CTA badge**: pops 0.6 → 1 back.out(1.7) 0.35 s, pill slides up 0.25 s, button 0.15 s later.
- **End card**: the logo outline is drawn as one stroke (2.0 s), then fills.

## 6. Transitions

| Type | Where | Duration | Detail |
|---|---|---|---|
| **Hard cut** | default, incl. wide ↔ close jump-zooms and head ↔ white page | 0 | ≈ 85 % |
| **Slide-up panel** | head → split | 0.45 s | bottom half rises with the orange seam |
| **Blur-in of page content** | white page entrances | 0.3 s | the page cuts in empty, content blurs in |
| **Camera pull-back** | rings page | 1.2 s | scale 1.6 → 1 |

No whips, no glitches, no zoom transitions between scenes.

## 7. Audio

- **Master**: **−14.5 LUFS** integrated, LRA 3.5 LU, true peak −0.6 dBTP. Voice: lav, warm, lightly compressed, natural
  pauses kept (≈ 150 wpm).
- **Music**: a **quiet, steady bed** with a soft low-end pulse (≈ 100–105 BPM estimate from the 30–120 Hz envelope) and
  a faint high tonal layer (≈ 6–7 kHz line in the spectrogram). 50 ms RMS: voice median −21 dBFS, gaps −37…−40 dBFS →
  the bed sits **≈ 16–19 dB under the voice** — felt more than heard. No drop, no stops on cuts.
- **SFX** (second pass: side channel L−R, where the mono voice cancels, + 2.5–9 kHz envelopes at every cut):
  - side-channel bursts of +15…+22 dB over the floor at 4.3 / 4.9 s (bars + arrow), 26.5 s (cards page in), 44.2 s
    (rings page), 56.0 s (list page) and 86.0 s (list #2) → **soft air whooshes on white-page entrances**, ≈ 20 dB
    under the voice peaks;
  - small mid-band HF bumps at page exits (70.5 / 75.87 / 89.4 s) → whooshes out of pages, quieter still;
  - money rain 40.5–43.5 s: a faint HF stereo rise (+12 dB in the side channel at 41.5 s) → light paper rustle;
  - **no pops / clicks on word or caption reveals** (every high-band transient there is a sibilant);
  - **end-card sting**: riser + soft hit, 96.8–99 s (strongest side-channel event, −29 dB) under the logo draw.

## 8. Secret sauce

1. **Depth**: big bold words and logos sit *behind* the speaker (person matte) — it reads as "designed", not "captioned".
2. **Tiny captions** under the chin keep the face clean; the big type is saved for the hook, logos and the CTA.
3. **Two framings of one camera** give rhythm without B-roll; the inserts are short and purposeful.
4. **White paper pages** with soft neumorphic / editorial graphics and one orange accent (+ violet / yellow secondaries)
   explain the abstract part.
5. **Real proof** (projects, events) in split screen or full-screen with a consistent grade.
6. A **quiet bed** and almost no SFX — calm, expert, premium.

## 9. Reproducible spec (CSS + GSAP)

```css
.page { background:#FAF9F8; }
.page .grid { background: linear-gradient(90deg, rgba(0,0,0,.035) 1px, transparent 1px) 0 0/60px 60px,
                          linear-gradient(0deg, rgba(0,0,0,.035) 1px, transparent 1px) 0 0/60px 60px; }
.cap { font:500 42px/1 "Inter Tight"; letter-spacing:-.01em; color:#fff; text-shadow:0 1px 8px rgba(0,0,0,.35); } /* y 1115 */
.headline { font:800 112px/1.07 "Inter Tight"; letter-spacing:-.02em; color:#fff; text-shadow:0 0 24px rgba(255,255,255,.25); }
.seam { height:8px; background:#EB5311; }       /* y 954–962 */
.key { color:#EE6A2C; } .violet { color:#8D8DD3; } .yellow { color:#E8BC46; }
```
```js
// blur-in word (headline / page copy)
tl.fromTo(w,{opacity:0,filter:"blur(18px)",scale:1.08},{opacity:1,filter:"blur(0px)",scale:1,duration:.3,ease:"power2.out"},at);
// split panel slide-up
tl.fromTo(panel,{y:960},{y:0,duration:.45,ease:"power3.out"},at);
// rings pull-back
tl.fromTo(rings,{scale:1.6},{scale:1,duration:1.2,ease:"power2.inOut"},at);
```

## 10. What a pack can and cannot copy

- **Behind-the-head type needs a person matte.** HyperFrames has no live segmentation: bake it into the head video
  (`scripts/behind_head.py` + the Apple Vision helper on macOS) or place the headline above the head.
- Cinema-camera depth of field and studio light come from the shoot, not the edit: with selfie footage the pack keeps
  the grammar (framings, tiny captions, white pages, quiet bed) and darkens the background slightly behind headlines.
