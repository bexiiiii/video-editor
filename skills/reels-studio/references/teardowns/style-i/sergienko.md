# Style I "Red Product Demo" — teardown of three reels by one creator (AI / Claude content workflows, Russian)

Creator: an individual content producer on Instagram (handle shown bottom-centre in every page scene). Named here only as the source; **never reuse the name, handle, face, footage, screen recordings, reel thumbnails or the "КЛОД"/"СХЕМА" keyword**. The three references are one series with one template:

| id | length | topic (on-screen copy) | CTA keyword |
|---|---|---|---|
| `DgkPn4qyBpV` (K) | 34.4 s | "как монтировать reels в Claude премиального качества" — references → style tree → transcript → plan → assemble | «КЛОД» |
| `DgfVSK8S-Zh` (F) | 40.6 s | "я подключил ChatGPT к своему инстаграму" — phone screen-recording tutorial (plugins → MCP → API key) | «СХЕМА» |
| `DgaA1tNSjAE` (A) | 34.2 s | "хватит добавлять видео в сохранённое" — desktop window + slash command → analysis cards → reel grid | «КЛОД» |

Format: 1080×1920, **25 fps**, VP9 + AAC 44.1 kHz stereo. Evidence: `research/an/<id>/` (`sheet_*.jpg` 2 fps, `cuts.txt`, `transcript.json` = forced `ru`, faster-whisper **small**, good timings, garbles brand names: "ChargeGPT", "клотор", "кладкод"). Stills/strips were pulled to the scratchpad for measurement (not kept). All px at 1080 width, ±3 px; colours = 21×21 median patches; text boxes from pixel masks (white `min>215`, dark-red `R>90 G,B<40`, orange `R>200 B<80`).

---

## 1. Format and structure

- **A screen-first tutorial**: 55–75 % of the runtime is **page scenes** (crimson or pale-pink grid page carrying UI mockups, words, diagrams); the talking head appears in **2–4 short blocks** (hook, middle breath, ending) or as the bottom half of a **split screen**. Voice never stops (≈ 190–210 wpm, almost no pauses — longest gap 0.46 s).
- **Hook (0–2.8 s)** = the claim set as **big single words** over a visual: K = 2×2 tilted grid of reel thumbnails with the claim on a red title band ("КАК МОНТИРОВАТЬ" → "REELS" → "В CLAUDE" → "ПРЕМИАЛЬНОГО" → "КАЧЕСТВА", one word per 0.3–0.5 s); A = big word above a white app window card ("ХВАТИТ / ДОБАВЛЯТЬ / ВИДЕО / В СОХРАНЁННОЕ"); F = head with small word captions + **logo link** (two app icons + connector) = "X connected to Y".
- **Body** = steps, each step = one page scene: UI mock (desktop window / phone / chat prompt), a structure diagram (tree, card stack, labelled clip), or a run of big single words on the plain page ("ТАК / ОН / НАЧНЕТ / ОПИРАТЬСЯ / НА КОНКРЕТНЫЕ / ПРИМЕРЫ / А НЕ НА / СДЕЛАЙ / КРАСИВО").
- **Ending (last 6–7 s)** = talking head full-frame with small word captions → the **CTA keyword** in quotes ("пиши в комментариях / слово / «КЛОД»") in an **orange-gradient condensed** face over the head (K, A) — or (F) big words on the red page ("ХОЧЕШЬ / БЕСПЛАТНЫЙ / ДОСТУП / … / «СХЕМА»"). Held to the last frame, no logo, no end card.

### Beat lists (cut times from `cuts.txt`)

**K** — 0–2.76 hook grid (tilted 2×2 reel thumbs, red title band words) · 2.76–6.16 **light page**: reel thumbnails fill a 3×3 grid one by one, then the grid shrinks up and a **chat prompt** ("✳ What's cooking, ⟨name⟩?" + typed "Разбери стиль референсов") slides in under it · 6.16–9.3 **red page: tree diagram** (reel thumb root → stem → bar → 5 legs, labels ПАЛИТРА / ШРИФТЫ / ТИТРЫ / ПЕРЕХОДЫ / АНИМАЦИИ on their onsets) · 9.3–12.8 **big words** on red · 12.8–18.04 chat prompt with an attached video thumb (**camera push-in** to the input, pull-out to top), then a **blur-rise list** under it (РАСШИФРОВАТЬ / УБРАТЬ ПАУЗЫ / ПОДГОТОВИТЬ ВЕРТИКАЛЬНЫЙ КАДР) · 18.04–19.72 head + small captions · 19.72–24.3 **labelled clip** (vertical clip card left, connector lines + labels right: ГОВОРЯЩАЯ ГОЛОВА / B-ROLL / АНИМАЦИЯ/ЭФФЕКТЫ, the card's footage changes with each label) · 24.3–27.08 **phone** with a typing screen-recording · 27.08–34.4 head + captions → CTA «КЛОД».

**F** — 0–2.0 head + captions + logo link (Instagram ↔ ChatGPT tiles, connector line draws) · 2.0–6.72 **cream rows card stack** (Рилсы / Метрики / Комментарии rows with red accent bars, a dark prompt bar "Что публиковать дальше?") swings in with zoom-blur, rows fill with thumbs/metric chips · 6.72–8.56 head · 8.56–27.72 **phone screen recording** (≈ 19 s! the whole tutorial) with **one bold lowercase word above the phone** that hard-cuts with the voice ("первый / чат гпт / и жму / плагины / дальше / добавить …") · 27.72–30.44 head · 30.44–33.12 phone (typing in Russian) · 33.12–35.08 head · 35.08–40.6 big words on red → «СХЕМА» (the final keyword in white quotes with the previous words ghosting behind in dark red).

**A** — 0–2.16 big words above a white window card · 2.16–5.88 **desktop window** (dark app, sidebar, serif greeting "✳ Hello, ⟨name⟩", input) fades in, **3D push-in** to the input, "/analyz" typed, a video thumb drops into the input · 5.88–11.6 **light page**: dark-red big words ("ЭТОГО", "У ТЕБЯ") → **dark card stack** with dark-red labels (РАСШИФРОВКА / ФОРМАТ / ТЕМА / ХУК / ВИЗУАЛИЗАЦИЯ) · 11.6–17.04 **split screen**: reel-thumb grid on red top half, head bottom half, small captions on the seam; an orange app tile pops over the grid and grows · 17.04–20.04 head · 20.04–26.08 light page **reel grid** (3×3 fills, then zoom to one card + comment pills fanning out) · 26.08–27.56 big words on red · 27.56–34.2 head → CTA «КЛОД».

Differences: F is phone-recording-led (portrait UI, word above phone, cream rows); A is desktop-led (window + 3D camera, split screen); K mixes both and is the most diagram-heavy (tree, labelled clip). All three share the page, type, handle, captions, transitions and audio grammar.

## 2. Backgrounds (pages)

- **Crimson page** (all three): radial gradient, brightest just above centre. Samples: centre (540, 880) `#9D0C10` · (300, 700) `#8C0C0F` · (540, 500) `#880C0D` · mid-edge (30 / 1050, 960) `#830C0C` · (540, 200) `#770B0D` · top (540, 30) `#700A0C` · bottom (540, 1600) `#7A0A0D`, (540, 1900) `#690809` · corners `#65080A–#670909`. ≈ `radial-gradient(75% 55% at 50% 46%, #9E0C10 0%, #880B0D 45%, #6E090B 80%, #64080A 100%)`.
- **Grid** on both pages: hairlines every **55 px** (x offset 44, y offset 24; +4–6 in R over the bg, ≈ `rgba(255,190,190,.07)`, 1 px) and **dots every 110 px** on line crossings (x 100, 210, …; y 80, 190, …), dot ≈ 6–7 px, `#A65D58`-ish on red (≈ `rgba(255,190,185,.38)`), `#AD9F9E` on pink. The grid belongs to the page: **camera moves scale it too** (tree scene at 1.06× shows 117 px dot pitch).
- **Light page** (K 2.76–6.16, A 5.88–11.6, 20.04–26.08): flat `#FAECEB` (no gradient), lines `#F9EBE9` (barely visible), dots `#AD9F9E`. Ink on it: big words / labels dark red `#710002`, cards `#111111`, handle `#111`.
- **Cream rows** (F): `#F3EEE4` rows with a 6 px red `#B8101A` left accent bar on the red page.
- No grain, no vignette beyond the gradient, no blur on the page.

## 3. Typography

| Role | Measured | Closest Google face (Cyrillic incl. Kazakh ә ғ қ ң ө ұ ү һ і) |
|---|---|---|
| **Big single word** (page) | white caps, cap height **94 px** (y 913–1006, centre **y 960**), ultra-condensed grotesk, flat sides, letters ≈ 0.48 × cap wide: ОПИРАТЬСЯ 403 px, НАЧНЕТ 246, КРАСИВО 317, СТРУКТУРИРУЕТСЯ fits ≈ 560 | **Sofia Sans Extra Condensed 700** (cap 0.655 em → 144 px) is 1.29–1.40× too wide at equal cap height (Oswald 400 1.30–1.40×, Alumni Sans 1.40×, Fira Sans Extra Condensed 1.51×, Roboto Condensed 1.65×). The ref face is a Bebas-Pro/Druk-class display. **Use Oswald 600 (116 px), scaleX 0.72** — Sofia Sans EC lacks қ ғ ҳ (canvas fallback test), so it cannot set Uzbek/Kazakh |
| Big word on light page / section label | dark red `#710002`, cap 57 px ("ТЕМА" 484–609 × 642–699) | same face, 0.6× |
| List item (blur-rise list) | white caps, cap ≈ 45 px (РАСШИФРОВАТЬ), two-line items set solid (line pitch ≈ 0.95 cap) | same face |
| Tree label | white caps, cap 41 px (at 1.06× zoom → 39 px) | same face |
| Hook title band | white caps on red `#C8101A` box, cap ≈ 52 px | same face |
| **Small word caption** (head) | white lowercase grotesk, x-height **35 px** (y 983–1018), "ты создаешь" 356 px wide → tight tracking; soft dark shadow; centre **y 1000** (split: on the seam y 960–975) | **Inter Tight 500**, 64 px, −0.04 em (fit 1.01) |
| Word above phone | white **bold** lowercase, ink box 198–265 (x-height ≈ 40 px), centre y ≈ 230 | Inter Tight 700, 74 px, −0.04 em |
| CTA keyword | **orange gradient** condensed caps in curly quotes, cap ≈ 150 px, y 1028–1197; top `#FFA746` → mid `#F78B13`/`#D86500` (darker band) → bottom `#FFA746`; dark drop shadow (≈ 0 6 14 rgba(0,0,0,.55)); small white lead line above (y 983–1033) | Sofia Sans Extra Condensed 800 + scaleX 0.8, gradient via background-clip |
| Chat greeting | warm off-white serif, "What's co…" cap ≈ 60 px (y 750–825 at 1× camera) with an orange 8-ray spark | **Source Serif 4 600** (Tiempos/Copernicus class) |
| UI chips / UI text | serif chips "Write / Learn / Code" (Source Serif 4 500, 28 px) on `#2C2C2C` pills; body UI text sans 22–26 px | Source Serif 4 / Inter Tight |
| Handle | white (dark `#111` on light page) regular grotesk, ink 413–667 × 1670–1704, centre **y 1687**, ≈ 36 px | Inter Tight 500, 36 px, −0.02 em |

## 4. Layout geometry

- **Big word**: one word (or a 2–3-word chunk ≤ 16 letters: "НА КОНКРЕТНЫЕ", "А НЕ НА", "К ЭТОЙ") centred x 540, cap band 913–1006. Above a visual (hook) it sits on the visual's top edge (A: word baseline ≈ 10 px above the window card).
- **Small captions**: 1–2 words, centred, x-band centre y 1000 (chest), never a box.
- **Phone**: outer frame 611 × 1316 (x 234–845, y 275–1591), radius ≈ 95, bezel 10–12 px graphite gradient (`#4C4C4C → #929292 → #2C2C2C`), screen black, status bar with red time pill (iOS recording indicator look). Word above at y ≈ 230. A second size: 300 × 640 small phone centred (K 24.3).
- **Desktop window**: dark app `#1F1F1F` / sidebar `#181818`, radius 18, fills ≈ 1000 px wide at entry (A: x 30–1050), then the camera pushes to 2.2–2.4×. Chat input `#2F2F2F`, radius 26, height 230 at 1×.
- **Chat prompt** (K): greeting row at y ≈ 785 (1×), input card 714 × 235 at (366, 920) radius 30, `#303030`, chips row y 1275, attached thumb 117 × 140 at the input's top-left with a duration label.
- **Tree**: root thumb 251 × 445 (9:16) at x 414–665, y 484–929; stem 8 px from 929 to 1066; bar y 1066–1073 from x 186 to 893; 5 legs to y 1302 at x 190 / 370 / 540 / 705 / 890 (pitch ≈ 175); labels cap 41 px centred under each leg at y 1316–1357 (staggered ±12 px in y in the ref — they are not perfectly aligned).
- **Dark card stack** (light page): cards 671 px wide (x 204–875), `#111111`, radius 16, padding 24, body text Inter-like 15–17 px white/70 %; label word (dark red, cap 57) **overlaps the card top by ≈ 8 px**; card pitch = card height + 44 (label in the gap). Stack stays vertically centred on y 960 as it grows.
- **Thumbnail grid**: 3 columns, cards 180 × 320 (9:16), column pitch ≈ 270 (gap 90), row pitch ≈ 415; on the light page cards are red `#7F0303`/dark `#212121` reel covers with tiny white condensed titles and an IG-reel glyph top-right; a 30 % ghost state for cards about to appear.
- **Logo link**: two app tiles ≈ 196 px (radius 44) at y ≈ 1110–1250 (over the head's chest), centres ≈ x 373 and 820, a 4 px white connector between them (drawn left → right).
- **Split screen**: seam at **y 960** exactly; top = page (red grid) with a 3×2 thumb grid (cards 180 × 320 at y 160–480 / 574–895), bottom = head footage cropped to 1080 × 960 (face centred ≈ y 1250); small caption **on the seam** (ink 948–998). A popped app tile (≈ 300 px, `#F76528`, radius 60) sits over the top half.
- **Labelled clip**: vertical clip card 280 × 500 at x 95–375, y 350–850 (radius 14); connectors 4 px white from the card edge (x 380) 40 px long, labels (white condensed caps, cap 34) right of them at y 415 / 585 / 760.
- **Handle**: always on page scenes (never on the head), centre y 1687.

## 5. Text animation (25 fps)

- **Big words: hard swaps**, one word per spoken word/chunk, no entrance animation at all — the new word replaces the old on the frame of its onset (+0–0.1 s: "ОПИРАТЬСЯ" spoken 9.86, on screen frame 9.96). No exit, no scale, no blur.
- **Small captions on the head: hard swaps** per 1–2 words, on the onset; no pop, no colour emphasis (only the CTA keyword is coloured).
- **Word above the phone: hard swaps** (same rule).
- **Blur-rise list** (K 14.7–17.7): each new item enters at its onset: opacity 0 → 1, **y +45 → 0**, blur 8 → 0 px over **6 frames (0.24 s) power2.out**; items stack downward (pitch ≈ 70 px for one line, two-line items solid); earlier items stay.
- **Tree labels**: slide in from −30 px x with blur 6 → 0, 0.24 s, at each label's onset (palette 6.26 → visible 6.5 …).
- **Card stack**: a new card scales 0.92 → 1 and fades 0.3 → 1 (5–6 frames), the existing stack glides up by half the new card's pitch (0.3 s power2.out) so the stack stays centred; its label word hard-cuts in with the card.
- **Typed prompt**: ≈ 25 chars/s (one per frame) with a **warm orange glow on the last ≈ 4 typed characters** (text-shadow `0 0 18px rgba(255,140,60,.9)`, chars tinted `#FFB58A` fading to white over ≈ 0.25 s) — the "AI streaming" look. Caret not visible.
- **Thumbnail grid fill**: cards appear one by one (≈ 0.08–0.12 s apart), each entering at **30 % opacity** for 3–4 frames then snapping to 100 % (a two-step fade), occasionally a ghost card stays at 30 %.
- **CTA keyword**: hard-cuts in with the word "слово" / "«КЛОД»"; ghost of the previous big words in dark red behind (F).
- **Logo link**: tiles pop (scale 0.6 → 1, 0.2 s back.out(1.6)), first left then right 0.25 s later; connector draws scaleX 0 → 1 in 0.2 s between the pops.

## 6. UI mockups and camera

- **Screen recordings are real** in the ref (phone screen captures of an AI chat app; a desktop app; the creator's own reels). In this pack they come from the client's materials or `scripts/broll.py` screen capture; demos use **self-made neutral UI** (no third-party product screens).
- **Camera on the page** (whole page + grid + UI move together):
  - **push-in to the input**: 1 → 2.2–2.4× in 0.5–0.7 s `power2.inOut`, origin at the input's left third (K 13.0–13.5, A 3.0–4.0), hold 0.5–1.0 s, the input running off the right edge;
  - **pull-out** back to 1× and up (K 14.5–15.0) to make room for the list;
  - **3D tilt** (A): window at rotateY ≈ −8°, rotateX ≈ 4°, perspective ≈ 1600 px, easing to 0 during the push;
  - **drift**: static pages scale 1 → 1.04 over the shot (K tree 1.00 → 1.06 over 3 s, linear).
- **Window / phone entrance**: opacity 0 → 1 over 0.16–0.24 s with scale 0.96 → 1 (power2.out); no slide.
- **Attach drop**: a video thumb appears in the input with scale 1.3 → 1 + opacity 0 → 1 in 0.16 s (A 4.5, synced to a UI ding).
- **App-tile pop** over the grid (A 14.0): scale 0.4 → 1 back.out, then grows to 2× centred while the grid behind fades (15.0–15.5).

## 7. Transitions

| Type | Where | Duration | Detail |
|---|---|---|---|
| **Hard cut** | the default: head ↔ page, page ↔ page, big-word swaps | 0 | ≈ 80 % of boundaries |
| **Blur dissolve** | light → red (K 6.16) | 0.12 s (3 frames) | outgoing blurs 0 → 10 px and fades, incoming starts at 30 % opacity blurred 10 → 0 |
| **Zoom-blur swing-in** | head → cream rows (F 2.0) | 0.2–0.28 s | incoming page from scale 1.15, rotateX 10° / rotateY −6°, radial speed blur, settles power3.out; handle rises 40 px |
| **Fade-in on red** | window / phone / clip card on a fresh page (A 2.16, F 8.56, K 19.72) | 0.16–0.24 s | the page cuts first (empty grid for 1–2 frames), then the UI fades/scales in |
| **Two-step ghost fade** | thumbnails, cards (A 11.6, A 20.04) | 0.12–0.2 s | 30 % → 100 % |
| **Intro flash cuts** | K 0.04 / 0.12 / 0.16 | 1–2 frames | quick thumb swaps at the very start (pattern interrupt) |

No slides, no wipes, no whip pans, no glitch. Movement comes from the camera inside page scenes.

## 8. Audio

- **Voice**: close dynamic mic (visible), dry room, compressed hard: whole mix **−14.2 LUFS**, **LRA 1.6–2.1 LU**, true peak −0.8…+0.6 dBTP (F clips slightly). Speech ≈ 190–210 wpm, gaps ≤ 0.46 s — the edit removes every breath.
- **Music**: one **sub-heavy electronic hip-hop / trap-lite beat**, librosa beat track **123 BPM** (K, F; A 152 ≈ 3/4 × 2, sub-envelope 129 → same template ≈ 123–129 BPM), sub energy dominates (25–65 Hz band ≈ 35 dB over 1–4 kHz in voice gaps). Perceived level **≈ 9 dB under the voice** (K-weighted estimate from the cleanest gap, K 7.13–7.33: voice −16.7, bed −25.4). Structure, measured on the 25–65 Hz envelope (0.5 s bins):
  - **t = 0: sub-boom + tonal up-sweep** (3 harmonics gliding ≈ 2 → 4 kHz over 0–0.8 s, visible in the spectrogram of K and A) — the intro stinger; the sub decays −21 → −58 dBFS over 2 s;
  - **beat drops in on the first page cut** (K 2.5 s ≈ cut 2.76; A 2.0 s ≈ cut 2.16; F starts with the beat);
  - steady under the body (F: a 2-bar pattern with a sub break every ≈ 4 s);
  - **fades out over the last 2.5–3 s** (K from 31.5 s: −31 → −45; F from 38.5 s; A from 32.5 s) so the CTA keyword lands almost dry.
- **SFX** (11–16 kHz band peaks outside words + spectrogram; sibilants dominate the band, so only clear events are listed):

| t (s) | type | synced visual |
|---|---|---|
| K/A 0.00 | sub boom + harmonic up-sweep (0.8 s) | first frame (hook) |
| K 2.57 → 2.76 | short whoosh (0.14–0.2 s, centroid 5.9 kHz) **leading** the cut | hook → light page |
| K 6.34 | soft air whoosh 0.29 s | blur dissolve into the tree |
| K 19.18–19.34 | whoosh 0.2–0.46 s | page → labelled clip |
| A 4.49–4.55 | UI ding / tick (narrow tone ≈ 6.3 kHz) | video thumb drops into the input |
| A 5.57 → 5.88 | whoosh 0.21 s leading the cut | window → light page |
| F 1.01 / 1.16 | two pops (+27 / +31 dB, short) | logo tiles pop in |
| F 33.27–33.44 | whoosh 0.31 s | phone → head |
| F 37.10 | long riser-like noise 0.95 s | into the CTA big words |
| K 34.28 / F 40.24 / A 33.98 | low hit (+18…+21 dB) | last frame (CTA held; beat's final note) |

  No typing sound under typed prompts, no clicks on big-word swaps, no SFX on caption swaps, no SFX on most hard cuts — **SFX mark only scene-type changes and UI "events"**, ≈ 1 every 4–6 s.

## 9. Secret sauce

1. **One brand colour owns everything**: a crimson grid page that is instantly recognisable in the feed; a pale-pink inversion of it for "documents / analysis" scenes.
2. **The UI is the hero**: real screens, filmed close (camera push-ins), so a tutorial reads on a phone; text is only the spoken keyword.
3. **Big words hard-cut on every spoken word** on the empty page → pace without motion design cost.
4. **Diagrams that build on the voice** (tree legs + labels, card stack, labelled clip) make an abstract workflow concrete.
5. **Head kept small**: talking head only for the human beats (hook, opinion, CTA) or as the bottom half of a split.
6. Audio: a single loud sub-heavy beat + an intro stinger + a whoosh per scene-type change; the bed leaves for the CTA.

## 10. Reproducible spec (CSS + GSAP)

```css
.page.red { background: radial-gradient(75% 55% at 50% 46%, #9E0C10 0%, #880B0D 45%, #6E090B 80%, #64080A 100%); }
.page.light { background: #FAECEB; }
.grid { position:absolute; inset:-220px; background:
  radial-gradient(circle, rgba(255,190,185,.38) 0 3.2px, transparent 3.6px) 100px 80px / 110px 110px,
  linear-gradient(90deg, rgba(255,190,190,.07) 1px, transparent 1px) 44px 0 / 55px 55px,
  linear-gradient(0deg, rgba(255,190,190,.07) 1px, transparent 1px) 0 24px / 55px 55px; }
.big { font: 700 144px/1 "Sofia Sans Extra Condensed"; letter-spacing:-.01em; transform: scaleX(.78);
       color:#fff; text-transform:uppercase; }               /* cap band 913–1006, centre y 960 */
.cap { font: 500 64px/1 "Inter Tight"; letter-spacing:-.04em; color:#fff; text-shadow:0 2px 10px rgba(0,0,0,.45); } /* y 1000 */
.handle { font: 500 36px "Inter Tight"; color:#fff; top:1668px; }  /* #111 on light */
.cta { background: linear-gradient(180deg,#FFB24F 0%,#FF9A2E 38%,#E06A00 55%,#FF9330 75%,#FFB050 100%);
       -webkit-background-clip:text; color:transparent; filter: drop-shadow(0 6px 10px rgba(0,0,0,.55)); }
```
```js
// big word hard swap on onset
words.forEach((w,i)=>{ tl.set(node[i],{opacity:1},w.at); if(next) tl.set(node[i],{opacity:0},next.at); });
// blur-rise list item
tl.fromTo(item,{opacity:0,y:45,filter:"blur(8px)"},{opacity:1,y:0,filter:"blur(0px)",duration:.24,ease:"power2.out"},at);
// camera push-in to the input + pull-out
tl.fromTo(cam,{scale:1,x:0,y:0},{scale:2.3,x:520,y:-60,duration:.6,ease:"power2.inOut"},t0);
tl.to(cam,{scale:1,x:0,y:-260,duration:.5,ease:"power2.inOut"},t0+1.5);
// typed prompt: 25 cps, glow on the last 4 chars
```
