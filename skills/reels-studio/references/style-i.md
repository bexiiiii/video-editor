# Style I — "Red Product Demo" (crimson grid page + real UI + big single words + short head blocks)

> Teardown with frame-level numbers (three reels of one creator): `teardowns/style-i/sergienko.md`. Pack: `assets/style-i/` (global `RSI`, API below and in `components.md` → "Style I" once integrated — snippets in `assets/style-i/INTEGRATION.md`). Audio: `audio-policy.md`. Layout, variety and anti-AI rules: `layouts.md` (binding).

## When to use
**Tutorials, product and AI-tool demos, content-production / workflow explainers**: "how I do X in <tool>", "connect A to B", "step 1 → 2 → 3", SaaS onboarding, agency process reels, AI automation, course previews. The client has **screens to show** (screen recordings, screenshots of their product or workflow) and appears briefly on camera. Fast, energetic, dense (≈ 190–210 wpm voice). Not for calm reflective topics (→ G), pure talking heads (→ F/D), or data/news (→ E).
**Footage**: the client's real talking head (hook, breath, CTA) — never a drawn person; without footage the head blocks become big-word statements (the style still works faceless). **Screens**: the client's own recordings/screenshots (materials) or `scripts/broll.py` screen capture of their product; never third-party product UI lifted from references. Languages ru / kk / uz: every face ships cyrillic-ext.

## 1. Structure
- **55–75 % page scenes, 25–45 % head** (2–4 short head blocks or a split screen). One idea = one page scene; hard cuts between them.
- **Hook ≤ 2.8 s**: the claim as big words on a visual — tilted reel-cover grid with a red title band (`hook`), a big word above an app window, or the head + a **logo link** ("A connected to B").
- **Body**: per step one of — UI mock with camera push-in (`window` / `chat` / `phone`), a diagram that builds on the voice (`tree`, `cards`, `callouts`, `grid`, `rows`), or a run of big single words on the plain page (`statement`). Insert a head block (or `split`) every 8–12 s for the human beat.
- **Ending (last 5–7 s)**: head + small captions → **CTA keyword** in an orange gradient, held to the last frame ("пиши в комментариях / слово / «СХЕМА»"). No end card, no logo outro. Faceless variant: big words on the red page ending on the keyword.

## 2. Tokens (tokens.css, scoped `.rsi`)
- **Crimson page**: radial `#9E0C10` (centre ≈ y 900) → `#880B0D` → `#6E090B` → `#64080A` corners; **grid** 1 px hairlines every 55 px (`rgba(255,190,190,.07)`) + 6–7 px dots every 110 px (`rgba(255,190,185,.38)`). The grid lives in the camera layer (page zooms scale it).
- **Light page** (documents / analysis / grids): flat `#FAECEB`, dots `#AD9F9E`, ink dark red `#710002`, cards `#111111`, handle `#111`.
- Cream rows `#F3EEE4` with accent bar; accent (title band, bars) `#C8101A`; UI dark `#1F1F1F / #181818 / #303030 / #2C2C2C`; warm spark/typing glow `#E2683C` / `rgba(255,140,60,.9)`; CTA gradient `#FFB24F → #FF9A2E → #E06A00 → #FF9330 → #FFB24F` + drop shadow.
- **Brand**: accent → title band / bars; the page hue may be re-based onto a dark brand red/burgundy/wine (keep L ≈ 0.35–0.45 at the centre, white text ≥ 7:1). Non-red brands: keep the crimson page only if the client accepts it — otherwise re-base onto their darkest saturated brand colour and keep everything else.

## 3. Type
| Role | Spec |
|---|---|
| **Big word** | **Oswald 600**, 116 px (cap 94), caps, −0.01 em, **scaleX .72** (ref Bebas/Druk-class face), centre y 960; > 960 px wide → squeezed further, never wraps. (v1.0 used Sofia Sans Extra Condensed — it **lacks қ ғ ҳ** and fell back to another font for Uzbek/Kazakh; Oswald covers ў қ ғ ҳ ұ ү ә ө ң һ і.) |
| Light-page word / card label | same, 70 px (cap 57), `#710002` |
| List item (blur-rise) | same, 56 px (cap 45), line pitch 0.92 em |
| Tree label / callout | 48 px / 42 px |
| Hook band | 64 px white on `#C8101A` box |
| **Small caption (head)** | Inter Tight 500, 64 px (x-height 35), −0.04 em, lowercase (acronyms keep case), soft shadow, centre y 1000 (split: 972 on the seam) |
| **Caption position rule** | y 1000 is the reference value for a **small, high face** (chest band). Measure the face on `edit/head.mp4` first: when the face occupies the middle of the frame (chin below ≈ y 960), captions, over-head big words and the CTA keyword go **under the chin** — set `brief.captions_y` (per reel, e.g. 1500 → baseline ≈ 1518) and keep every glyph above y 1575 (Reels UI); never on the face. If the CTA keyword does not fit under the chin with the caption line, the CTA scene (`head_overlay`) mutes the track (`caption_mute`) and draws a smaller lead line + keyword itself. Add a subtle bottom gradient only if the chest is bright (no boxes). |
| Word above phone | Inter Tight 700, 74 px, no shadow, ≈ 50 px above the phone |
| **CTA keyword** | Oswald 700, 186 px (cap 150), "“…”", orange gradient + shadow, under the caption line |
| Chat greeting / chips | Source Serif 4 600 60 px / 500 30 px |
| Handle | Inter Tight 500, 36 px, centre y 1687, on every page scene, never on the head |

## 4. Layout geometry (measured)
Big word cap band 913–1006 · phone 611 × 1316 at (234, 275) with word at y ≈ 230 · desktop window ≈ 1000 px wide at y ≈ 520–1300 · chat input 714 × 235, radius 30 · tree root 251 × 445 at (414, 484), stem 8 px, bar y 1066, 5 legs pitch 175 to y 1302, labels under the legs · dark cards 672 px wide (x 204), label overlapping the top by 8 px, stack centred on y 960 · thumbnail grid 3 cols 180 × 320, pitch 270 × 415 · logo tiles 196 px, connector 4–5 px · split seam y 960, head crop below · labelled clip card 330 × 586 at x 95, connectors 46 px.

## 5. Layouts — `RSI.layout.<id>` mapped to `layouts.md`
| id | layouts.md | Composition | Ref beat |
|---|---|---|---|
| `hook` | `hero` | tilted 2×2 reel covers + title-band words hard-cutting | K 0–2.76 |
| `statement` | `statement` | plain page + big single words per onset | K 9.3–12.8, A 26–27.5, F 35–40.6 |
| `head` / `cta` | `head` | footage + small captions (+ logo link, + orange keyword) | F 0–2, all endings |
| `split` | `compare` / `head-side` | page top half (grid / logos / builder) + head bottom half, captions on the seam | A 11.6–17 |
| `window` | `media` | desktop window + chat, 3D tilt, push-in to the input, pull-out, blur-rise list below | A 2.16–5.88, K 12.8–18 |
| `chat` | `media` / `list` | chat prompt on the (light) page, grid above shrinking, typed prompt | K 2.76–6.16 |
| `phone` | `media` | phone screen recording + one bold word above | F 8.56–27.7 |
| `tree` | `list` / `hero` | root clip + legs + labels on onsets, blur dissolve in, drift 1 → 1.05 | K 6.16–9.3 |
| `cards` | `list` | light page: big word, then dark card stack with dark-red labels | A 5.88–11.6 |
| `grid` | `media` | reel-cover grid filling (ghost fade), optional camera to one card | A 20–26 |
| `logos` | `stack` | logo link on a page (+ words) | F 0–2 (on head) |
| `callouts` | `list` | labelled clip: card left, connector labels right | K 19.7–24.3 |
| `rows` | `list` | cream rows + dark prompt bar, zoom-blur swing-in | F 2–6.7 |

Variety: no layout twice in a row except `statement`; ≥ 5 different layouts per 30 s; ≤ 1 `split` per 20 s; a head block (or split) at least every 12 s; light page ≤ 40 % of page time (it is the "document" register).

## 6. Components (builders: `RSI.x(container, props, tl, at)`)
`page` · `handle` · `camera` · `disp` · `bigWords` · `captions` (+ `key` CTA) · `list` · `footage` · `fadeIn` · `ghostIn` · `window` · `chat` · `type` · `phone` · `ui.app` · `ui.cover` · `thumb` · `grid` · `tree` · `cards` · `rows` · `tile` · `logos` · `callouts` · `band` · `tx.blurIn` · `tx.zoomIn` · `captionTrack` · `audit`.
- **Motion constants** (`RSI.M`): blur-rise 45 px / blur 8 / 0.24 s power2.out · label slide −30 px 0.24 s · UI fade 0.2 s scale .96 → 1 · ghost 30 % → 100 % after 0.12 s · card .92 → 1 0.22 s + 0.3 s glide · typing 25 cps, glow on the last 4 chars · push-in 0.6 s power2.inOut to 2.1–2.4× · pop 0.22 s back.out(1.6).
- **Camera rule**: push-ins on UI scale the **UI only** (`layout.window` default) — the page grid and handle stay; whole-page moves (`cameraTarget:"page"`, `drift`) only for diagrams.
- In assembled runs head scenes are `kind:"head"` and their small captions come from the caption track (`captions.py` style i); page scenes are `kind:"motion"` built with `RSI.layout.*` and carry their own big words.

## 7. Transitions
Hard cut (default, ≈ 80 %) · blur dissolve into a page (`tx.blurIn`, 0.12–0.24 s; light → red) · zoom-blur swing-in (`tx.zoomIn`, 0.26 s; head → rows/cards page) · UI fade-in after the page cut (0.2 s) · two-step ghost fade for thumbnails/cards. No slides, wipes, whips or glitches.

## 8. Audio profile + SFX grammar
- **Voice**: dense, every breath cut, compressed (ref LRA 1.6–2.1), −14 LUFS master.
- **Music**: sub-heavy electronic hip-hop / trap-lite beat ≈ 120–130 BPM, **≈ 9 LU under the voice** (HP-filter nothing below 30 Hz — the sub is the genre). Arrangement: **t = 0 sub boom + up-sweep** stinger, distant/no beat during the hook, **beat drops in on the first page cut**, steady body, **fades out over the last 2.5–3 s** so the CTA keyword lands dry. Procedural fallback: `music_local.py --mood soft-subbass --bpm 123`.
- **SFX** (kit `assets/sfx/`, ≈ 1 per 4–6 s, peaks ≈ 6 dB under voice peaks): `whoosh_short` **leading** each scene-type cut (start at cut − 0.18 s) · `whoosh_air` into a blur dissolve · `tick` + soft `notification` when a file/clip drops into an input · `pop` / `pop_bright` on logo-tile pops · `impact_soft` (or `boom_sub`) on the CTA keyword · `boom_sub` + `swoosh_up` at 0.00. **Never**: SFX on big-word swaps, caption swaps, typing, list items, ghost fades.
- Reference demo mix: `assets/style-i/demo/build_audio.py` (+ `audio.plan.json` = the event list).

## 9. Pitfalls
- **Never reuse the reference creator's identity, handle, footage, screen recordings, reel covers or CTA keyword.**
- Third-party product screenshots copied from references (Claude/ChatGPT/Instagram UI) in deliverables; trademarked app icons used as decoration — use the client's real product screens and neutral tiles (`RSI.tile` mono/SVG), real third-party logos only when the reel is genuinely about that integration and the client supplies them.
- Big words animated (pop/blur/slide) — they hard-cut; two-line big words; big words on top of busy UI.
- Push-in on the whole page instead of the UI (grid dots balloon), push-ins > 2.5×, camera moves on every scene.
- Handle on head scenes; captions in a box; coloured caption words (only the CTA keyword is coloured).
- A light page as the default (it is the second register, ≤ 40 %); cards without the overlapping labels.
- Music bed politely under −20 dB with no sub (the reference bed is present and bassy) — or SFX on every cut.
- A display face without Uzbek/Kazakh glyphs (Bebas Neue / League Gothic / Antonio have no Cyrillic; Sofia Sans Extra Condensed and Alumni Sans lack қ ғ ҳ) — keep Oswald squeezed. Test new faces with the canvas fallback check (`measureText` with a monospace vs serif fallback must match).
- Captions on the face: measure the face; under-chin placement via `brief.captions_y` when the face is in the middle (§3).
- Demo deviations: footage = labelled slot; voice = local macOS TTS stand-in; all UI is self-made neutral UI (app screen, chat, covers).
