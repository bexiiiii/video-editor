# Component libraries

One section per style pack. Builder signature for every component: `lib.<component>(container, props, tl, at) → HTMLElement` (see contracts.md).

## Style B — "iOS Keynote" (Umar) · `assets/style-b/`

Files: `tokens.css` (fonts, theme classes, all component CSS) · `lib.js` (global `RSB`) · `demo/` (31.6 s reel built only from `RSB.layout.*`; run `demo/prepare.sh` before lint/snapshot/render — HyperFrames rejects `../` asset paths, so libs are copied into `demo/lib/` exactly as the assembler copies them into `composition/lib/`).
Load order: GSAP → `lib/runtime.js` (RS) → `lib/tokens-style-b.css` → `lib/style-b.js`. Build inside `await RSB.ready()` (fonts must be loaded: headlines/cards are **measured at build time**), register the timeline last.
Every builder: `RSB.x(container, props, tl, at) → HTMLElement`; all times in props are absolute local seconds. Entrances are `fromTo`; every later state change uses `RSB.ft` (fromTo + `immediateRender:false`) so seeking anywhere is exact. Placement props shared by most builders: `x`, `y` (absolute px), `center:true` (horizontal centre), `flow:true` (in normal flow — used inside layout slots), `z`, `style` (object).

**Font substitution.** SF Pro Display is not on Google Fonts → Inter 4 variable (`opsz` 14–32 = Inter Display at large sizes) via Google Fonts `@import`; the HyperFrames compiler fetches and embeds it. Inter is wider than SF: tracking tuned and measured against the reference stills (headline −0.03em; kicker/sub 52px −0.01em; crumb 24px). Emoji: system font (Apple Color Emoji on macOS) — it is deliberately not named, because the compiler cannot embed the 180 MB Apple font (>128 MB Chrome limit). On Linux render hosts install Noto Color Emoji.

### Themes & layout (tokens.css)
| Class | Look | Source |
|---|---|---|
| `.theme-light` | `#F9F9F9→#EBEBED` + 2px `#E6E6E8` grid, lines x=20+130k (150…930), y=50+130k | DeZREMAtvBf §2 |
| `.theme-dark` | `#171719→#121214` + faint middle band, grid `#222225` | DeZREMAtvBf §2 |
| `.theme-dark2` | `#1A1A1A→#2E2E30` diagonal light wedge + grain (auto) | De1roE4t7Lf §2 |
| `.theme-dark3` | "studio floor" `#1A1A1C→#303033`, grid stronger at bottom | DelZA2dtAE6 §2 |
| `.theme-blue` | `#1C86FD→#0D4C90`, rings r=161n @ (540,980), no grid; chrome white | DeRXnpgtYe6 §2 |
| `.theme-paper` | warm radial `#F4F2F0→#DDDAD7`, no grid (older editorial) | Dd3Uz4Mgbn- §2 |
Type scale: kicker 56 Light `#727276` (dark `#A1A1A6`, blue white@80 %) · headline 108 Bold one line, shrink-to-fit ≤790 px (min 72) · second 60 Bold · sub 56 Light · callout 54 Semibold · card quote 46/70 Semibold · qcard quote 48/70 · crumb 24.

### Layouts — `RSB.layout.<id>(container, props, tl, at) → block` (v1.1, implements `layouts.md`)
Build every scene with a layout; builders below are what goes into its slots. The block (x 90–990) is measured at build time and **vertically centred in the live area** (default centre y 880, clamped to 250…1575); `block.metrics` = {top, bottom, height, centre, fill}, `block.slots` = named parts, `block.recentre()` after inserting extra content; a console warning fires if a block (except `statement`/`head*`) is < 600 px. Rhythm constants `RSB.layout.RHYTHM`: kicker→headline 34 · headline→sub 26 · headline→visual 96 · visual→caption 76 · step→kicker 46.
Text props = `RSB.line` props (`{words|text, at, highlight, emoji}`); `visual` = `(slot, tl) => el` **or** `{type:'player'|'card'|'ctaFollow'|…, at, …}` (called as `RSB[type](slot, {flow:true,…}, tl, at)`).
| id | Props (main) | Composition | Measured |
|---|---|---|---|
| `stack` | `step, kicker, headline, sub, second, visual \| visuals[], visualGap, caption{kicker,second}, cy` | centred column; visual in flow slot | DeZREMAtvBf 3.8 s: kicker 416 px wide / headline 730 px (ref 726) |
| `visual-top` (`visualTop`) | `visual, kicker, headline, cy=900` | visual first, text under it → headline lands y ≈ 1250–1450 | DeZREMAtvBf 33.6 s |
| `number` | `step, kicker, number{from,to,dur,size=400,suffix{text,size=96,color},color,at}, headline, sub, below` | giant counter (≈290 px digits) + labels + optional capsule row | DeRXnpgtYe6 3.5 s |
| `media` | `device:'iphone'\|'screenshot', src\|node\|html, width=565, text, textCls, textPos:'top'\|'bottom', deviceAt, enter, cy=905` | iPhone 565×1160 (60 % of frame) or 790×1150 framed shot; `slots.device.screen` for toggles/cursors | Dd1b9kEA-KL 16.0 s |
| `list` | `step, kicker, headline, rows[], variant:'cards'\|'timeline', skeleton≤0.45, rowH=168, gap=30, width, caption` | `RSB.listRows`, building down | DelZA2dtAE6 15.5 s: 790×168 rows, gap 30 |
| `compare` | `kicker, headline, mode:'columns'\|'stacked', left, right, pick, pickAt, caption` | `RSB.compare` | DeRXnpgtYe6 40.5 s, DeZREMAtvBf 53.6 s |
| `statement` | `kicker, lines[2], size=120, cy=900` | breath scene, no visual (≤ 1 per 6 scenes) | — |
| `head` | `footage{node\|src\|label,lens}, sticker{text,emoji,at}, caption{phrases}` | full-frame talking head; hide chrome | De1roE4t7Lf 2.0 s |
| `head-side` (`headSide`) | `footage, kicker, headline, visual\|visuals[], caption{phrases}, band=[880,1460]` | components centred in the chest band, face area clear; caption under band | DelZA2dtAE6 59.5 s, Dd1b9kEA-KL 39.8 s |
**People:** a human on screen is only real footage passed as `footage.node` (static framework `<video>`) or `footage.src` (photo). Without it `RSB.footage` renders a labelled neutral slot (dark frosted rectangle, camera icon, "ваше видео") — the library contains no drawn figures, faces or face emoji; CTA avatars fall back to an initials monogram.
**No empty containers:** `card` enters ≤ 0.25 s before its first text (unless `allowEmpty`), `skeletonRows`/`listRows` show a skeleton ≤ 0.45 s, `calendar` fills from `at+0.35`.

### Components
| Builder | Props (main) | Timing / behaviour | Reproduces |
|---|---|---|---|
| `page` | `theme`, `grain`, `visible` | static; `visible:false` = revealed by a transition; components go in `page.content` | all |
| `chrome` | `series, topic, dots, theme, active, hidden, steps[{at,active,theme,hidden}]` | crumb x=150 y≈187/221; dots 8px/22px pitch, right x=930, y 212; active = 24×8 pill; each step 0.45 s power2.inOut (colour + pill) | DeZREMAtvBf §1 |
| `line` | `cls: kicker\|headline\|sub\|second\|callout`, `words[{w,t}]` or `text+at+stagger`, `highlight`, `emoji{e,at}`, `fit`, `maxPx/minPx/maxW` | per word: blur 11→0, opacity 0→1 (≈0.5 at frame 1), x +22→0, 0.14 s power3.out; words pre-laid-out; `line.inner` = target for selection/strike | DeZREMAtvBf §4 |
| `stack` | `top`, `step`, `kicker`, `headline`, `sub`, `second`, `gap{kh,hs,ss,sk}` | centred column x 145–935; measured vs refs (kicker/headline/sub tops within ±6 px) | DeZREMAtvBf §3 |
| `slot` | `(parent, mt)` | flow container for components inside a stack | — |
| `dim` | element(s), `to=.5`, `dur=.3` | focus shift dimming | DeZREMAtvBf 14.8 s |
| `card` | `meta{left,right}`, `head{emoji,words,right:{type,…}}`, `lines[]`, `rows[]`, `slot` | enter y+20/scale .98/blur 8 → 0.4 s; height grows 0.3 s per new line; light `#FCFCFC` r40 hairline, dark `#2C2C2E` r44 | DeZREMAtvBf §5A/B |
| `quoteCard` | `emoji, title, count, accent, quote, emphasis[], barFrom, barTo` | enter 0.3 s expo.out; emoji circle accent@25 %; bar fills linearly over the section | DeRXnpgtYe6 §5 |
| `emojiCircle` | `emoji, size, tint, alpha, bg` | pop 0.3 s | DeRXnpgtYe6 |
| `capsule` | `text, kind: green\|redtext\|red\|orange\|blue\|grey\|outline\|step\|ok\|bad`, `icon`, `dot` | pop scale .8→1 + blur 6, back.out(1.6) 0.25 s (step/outline: rise 0.3 s) | DeZREMAtvBf §5E, De1roE4t7Lf §3 |
| `checkBadge` | `x, y, size=48, color, ring` | back.out(2) 0.25 s + check stroke draw 0.2 s; use ≈0.8 s after a selection | De1roE4t7Lf §5 |
| `player` | `time, fillAt, fillDur, fillTo, color, scale` (1.3 → 790 wide) | rise 0.3 s → red bar scaleX 0→1 0.22 s power2.inOut (at+0.28) → label 0.12 s | DeZREMAtvBf §5D |
| `ring` | `size=560, stroke=12, color, track, stop=.8, dur=.9, startDeg=-60, label, check` | clockwise from 10 o'clock, power2.inOut, stops at 80 %; `stop:1, check:true, size:230, stroke:8, color:#34C759` = closed loop | DeZREMAtvBf §5G |
| `countdown` | `from="00:59:59"`, `ticks` | orange capsule pop, then ticks −1 s per real second | DeZREMAtvBf 20 s |
| `counter` | `from, to, dur=.75, ease=power3.out, size, sep (narrow nbsp), suffix{text,size,color}, blur` | integer roll with vertical SVG motion blur; width reserved for the final value | DeRXnpgtYe6 §4, DelZA2dtAE6 §4 |
| `calendar` | `cols=6, rows=5, count, fillAt, stagger=.055, fillBg, fillInk` | glass 82px r22 cells pop (12 ms stagger), then fill 1..N sequentially | De1roE4t7Lf §5 |
| `colorGrid` | `cols=6, rows=5, colors[], startCol, tileStagger=.06, colGap=.32, numbers` | 98×99 r22 pitch 114, fills column by column starting at `startCol`, numbers column-major | DeRXnpgtYe6 §5 |
| `selection` | target = `line.inner`; `pad=14` | start caret+knob 0.12 s → 25 % blue box sweeps L→R 0.2 s → end caret 0.16 s at +0.32 | DelZA2dtAE6 §4 |
| `strike` | target = `line.inner`; `color, dim=.45, thickness=3` | line draws L→R 0.25 s power2.out, words dim | DelZA2dtAE6 §4 |
| `segmented` | `items[], active, steps[{at,active}]` | white thumb slides 0.4 s power3.inOut, active label blue | DelZA2dtAE6 §5 |
| `notification` | `icon\|default bubble, iconBg, title, time="hozir", text, skeleton=2, width, from` | drops from y−20 + blur, grey→white, 0.35 s expo.out | DeZREMAtvBf §5C |
| `typing` | `color, dur` | pop, dots pulse (finite repeat) | De1roE4t7Lf 29.4 s |
| `bubble` | `text, bg, color` | grey iMessage bubble pop | DeRXnpgtYe6 §5 |
| `skeletonRows` | `rows[{emoji,caption,title,at}], enterAt, stagger, height` | rows rise 0.35 s with skeleton; on `at`: skeleton blurs out 0.15 s, content in x+20 0.25 s expo.out | DelZA2dtAE6 §5 |
| `cursor` | `kind: glove\|arrow, color, path[{x,y,at,dur}], taps[], ripple` | moves 0.27 s power2.inOut; tap scale .85 (2 f) → 1 (3 f) + ripple | Dd1b9kEA-KL §5 |
| `ripple` | `x, y, color` | Ø90 ring ×0.4→1.8, fades 0.45 s | DelZA2dtAE6 §5 |
| `cursorBubble` | `x, y, text, color` | arrow arrives 0.3 s, bubble pops at +0.18 back.out(1.6) | DeZREMAtvBf §5F |
| `iphone` | `x, y, flow, width=565, src \| node (static framework <video>) \| html (none → labelled slot), enter: rise\|pullout\|fade, floor, float` | deep-purple titanium `#3B2A3D` rim `#6A4F6C`, island, floor shadow; rise y+260/scale .85 0.33 s expo.out; pullout scale 2→1 | Dd1b9kEA-KL §5, Dd3Uz4Mgbn- §5 |
| `ctaFollow` | `x, y, flow, avatar \| monogram (default: initials of name[0]), name[2] from the brief, button, unrollAt, typeAt, pressAt` | avatar pops → pill unrolls 206→619 back.out(1.2) → name types per word → button scale .5 + `#2B2B2B` (dark chip) | Dd1b9kEA-KL §5 |
| `igProfile` | `x, y, flow, avatar \| monogram, handle, verified, bio, posts[a,b], followers[a,b], following, button, done, buttonAt, tapAt, chip{text,icon,at}` | stats count 0.6 s → button → tap ripple → grey "Obuna bo'ldingiz", green ✓, followers +1 | De1roE4t7Lf §1 |
| `savePill` | `x, y, flow, text="Saqlash", done="Saqlandi", tapAt` | frosted→white; tap ripple + blue state | DelZA2dtAE6 §5 |
| `caption` | `y=1398, size=62, color, from, settle, phrases[{words\|text,at}]` | chest band; words grey→colour 0.21 s with 5px blur; phrase swap in 1 frame | Dd1b9kEA-KL §4, Dd3Uz4Mgbn- §4 |
| `sticker` | `text, emoji="🍿", y=1050, size=64, maxLines=2` | uppercase Heavy, auto-shrinks to 2 lines; frosted→sharp 0.2 s, emoji pops | De1roE4t7Lf §3 |
| `lens` | `(container, {blur})` | static lens-edge blur overlay for footage | Dd1b9kEA-KL §1 |
| `footage` | `node \| src, fit, lens, slot{x,y,w,h}, label="ваше видео", sub, compact` | real talking-head video/photo, or labelled neutral slot (never a figure) | layouts.md §4 |
| `listRows` | `rows[{emoji\|num, caption, title, at, right{type:'capsule'\|'check',…}}], variant:'cards'\|'timeline', width, rowH, gap, skeleton, flow` | each row rises WITH its content on its word (0.35 s); timeline: numbered dots + rail drawing down | DelZA2dtAE6 §5, DeZREMAtvBf 39.5 s |
| `compare` | `mode, left/right{tag{text,kind}, emoji, quote, meter{value,color,label}, at}, pick, pickAt, width` | tiles rise 0.4 s; meters fill 0.7 s; pick → loser 50 %, winner ×1.03 + ✓ | DeRXnpgtYe6 §5 |
| `screenshot` | `src \| node \| html, width=790, height=1150, radius, tilt, label, flow` | framed proof shot, rise y+80/scale .94 0.4 s expo.out | Dd3Uz4Mgbn- §5 |
| `monogram` | `(host, name)` | initials avatar fallback | — |

### Transitions — `RSB.tx.<name>(tl, outEl, inEl, at, opts)`
| Name | Behaviour | Source |
|---|---|---|
| `dissolve` | out: scale 1→.97, blur 0→6, opacity →0 over near-black (0.55 s power2.inOut, `lift` for drift-up variant); in fades from at+0.06. Put the chrome step at the same `at`. | DeRXnpgtYe6 §6 |
| `portal(…, opts, layer)` | white orb with bloom travels an arc (0–0.4 s), grows ×32 expo.in (0.33–0.58), white-out at +0.46, layers swap at +0.6, white fades 0.55 s. Add sub-boom SFX at at−0.15. | De1roE4t7Lf §6 |
| `datamosh` | 8 frames: SVG turbulence → discrete bands → horizontal displacement + RGB split on out; swap mid; block smear on in; seeded by `RS.rand(seed)` | DelZA2dtAE6 §6 |
| `rgbGhost` | 6 frames: vertical ghost offsets +12…40 px with chroma split, swap mid | DeRXnpgtYe6 §6 |

### Verification (demo)
Demo = 10 scenes / 31.6 s: head → stack → number → list → visual-top → compare → stack → media → statement → head-side (9 distinct layouts, no layout twice in a row, ≥ 14 component types, themes dark/light/blue/dark/light/dark2/light/paper/dark3, chrome on every graphic scene, hidden over footage). `lint` 0/0. Content-block bbox at each scene's final state (measured on snapshots, live area): centres 866–916 px (refs 830–950), heights 676–1264 px (refs 660–1150); before v1.1 (same measurement on the audit sheet) centres were 674–846 px and blocks ended at y 976–1320, leaving 255–600 px of the live area empty below; now they end at 1208–1548. Kicker 56 px measured against DeZREMAtvBf 3.8 s (same copy): 416 px wide vs ref 416 (was 385); headline 730 vs 726 px. Rendered `demo/demo.mp4` (1080×1920, 30 fps, 31.6 s).
Known deviations: Inter vs SF Pro (glyph shapes); emoji depend on host fonts; head scenes show the labelled footage slot until a real `head.mp4` is passed; datamosh is an SVG-filter approximation; paper theme omits the embossed column lines and giant numerals.

## Style A — "3D Keyword" (Zaytsev) · `assets/style-a/`

Files: `tokens.css` (fonts, palette, 11 CSS-only backgrounds, type scale, three-tier layout, component CSS) · `lib.js` (global `RSA`) · `demo/` (31.5 s showcase of every component/background/transition; run `demo/prepare.sh` first — it copies `runtime.js`, `tokens-a.css`, `a.js` into `demo/lib/`, the same layout the assembler builds).
Load order: `lib/tokens-a.css` → GSAP → `lib/runtime.js` (RS) → `lib/a.js`. Build synchronously (nothing is measured at build time; all geometry comes from props), register the timeline last.
Every builder: `RSA.x(container, props, tl, at) → HTMLElement`; `x`/`y` = stage px of the element **centre** (0×0 flex anchor, so GSAP owns `transform`); times are absolute local seconds. Entrances are seek-safe `fromTo`; follow-up states use `immediateRender:false`. Text never exits on its own — only `RSA.transition*` moves old content out.

**Fonts.** Google Sans Flex has **no Cyrillic** on Google Fonts, so the stack is `"Google Sans Flex", "Google Sans", "Onest"` — Russian glyphs come from Google Sans (same design). Hook display = Unbounded 900 (squeezed `scaleX(.8)` to the ref's 786 px width at 392 px cap height); lime accent = Montserrat 800 italic; code = JetBrains Mono. Placeholder 3D objects use colour emoji via `@font-face "RSA Emoji" { src: local(...) }` or CSS/SVG blobs — **real runs pass generated transparent PNGs via `src`**.

### Themes & layout (tokens.css)
| Theme (`RSA.layer({theme})`) | Recipe | Source |
|---|---|---|
| `dark` / `light` | `#0B0D0D` + 3 px dots 36 px `#2D2F2F` · `#FBFDFD` + 3 px dots 24 px `#DADDDD` (soft edge fade) | Der0 §2 |
| `curtain` | seeded pleat gradient (13→36 px pleats, contrast falls L→R) × red→black vertical + gold leak `#CAA277` bottom-right | Dej §2 |
| `space` | `#050311`, violet TL `#2D044F`, magenta BR `#370040`, centre glow, 44 seeded box-shadow stars | Dej/DeV §2 |
| `navy` / `green` / `maroon` | 135°/145° base gradient + 3 blurred 35° god-ray bands masked from TL + dot grid (maroon 20 px `#4A1525`) | Der0/DeV §2 |
| `teal` / `emerald` | bottom elliptical glow `#046D98`/`#077A52` → black by 75% + spotlight arch | DeV §2 |
| `orange` | 1500×820 radial at (800,300) `#C84A00`→`#130200` at 50%H → black | Dey §2 |
| `lavender` | top radial `#C3D3FA`→`#FBFDFD` by 72% + faint ring banding | Dej §2 |

Type: headline 74 px / 600 / lh 1.06 / −0.01em, 56 px when a line > 16 chars (measured on ref stills; ≤2 lines, lowercase is the copy's job) · hero number 106 px / 500 · caption 42 px / 400 / lh 1.18 `#767878` (dark) `#686B6B` (light) · label 44 px. Tiers: headline centre y 545 (≈28%), bottom variant 1340 (≈70%), visual ≈1000, caption centre 1460 (≈76%), side margin 100.

### Components
| Builder | Props (main) | Motion / timing | Ref |
|---|---|---|---|
| `layer` | `theme, drift` → `{bg, content, inner, over, theme}` | bg ray/glow drift only | — |
| `background` | `theme, drift, grid` | static | all |
| `headline` | `text` ("a / b"), `words[{w,t}]`, `stagger=.12`, `pills[]`, `position`, `size`, `weight`, `halo` | per word: opacity 0→1, blur 14→0, y 24→0, .36 s expo.out; pre-laid-out lines | Dej §4A, Der0 §4.1 |
| `caption` | `text` (string/lines), `y`, `cps=24`, `color` | typewriter, per-char blur 6→0 in .12 s, anchored (word-grouped, no reflow) | Dej §4B |
| `label` | `text, x, y, size, color, cps` | typewriter | Dej §3 |
| `hero` | `src`/`emoji`/`blob` (`tile`,`tile-dark`,`disc`,`coin`,`orb`,`bookmark`), `size`, `x,y`, `entry` (`pop`,`rise`,`slide`,`drop`,`ghost`), `from`, `idle{amp,period,until}` | pop .1→1 back.out(1.4) .3 s · rise from +900, .38 s expo.out + vertical SVG motion blur · slide ±640 px .4 s + horizontal blur · drop power3.in .32 s + squash · idle off by default | Dej §5, DeV §5 |
| `stack` | `count, x, y, step=44, interval=.15, blob` | drop-and-stack | Dej scene 4 |
| `iconRow` | `items[{emoji/src,label,t}]`, `y, size=200, gap=400, zigzag, between` | pop on word time, .1 s sibling stagger, labels type +.45 s | Dej hook, Dey §5 |
| `card` | `variant` (`dark`,`glass`,`frost`,`light`,`white`), `width,height,radius`, `tilt{rx:2,ry:-4}`, `icon,title,sub,body` | y 80→0, blur 16→0, rotateX 8°→2°, .4 s power3.out; sub types +.25 s; gradient rim via mask + inner glow | Dej §5, Der0 §5 |
| `glassPill` | `text, icon, x, y, size` | scale .6→1 back.out(1.6) .35 s | Dey §5 |
| `codeWindow` | `lines[], width, cps=40, size=40` | traffic lights; lines typed with syntax colours | Dej scene 6 |
| `repoCard` | `name, title, lines[]` | GitHub mark + typed name/lines | Dej scene 5 |
| `screenshot` | `src` or placeholder `rows`, `theme`, `width,height,tilt=5`, `highlights[{x,y,w,h,t}]`, `hlColor`, `lens{x,y,t,zoom}`, `entry` | no device frame; red 3 px box jumps .28 s expo.out; lens = zoomed clone, back.out(1.8) | DeV/Dey §5 |
| `numberRoll` | `value, unit, x, y, size=106` | per-digit slot roll .38 s power3.out, .03 s stagger, vertical motion blur; unit blurs in +.05 s | Der0 §4.3 |
| `pill` | `text, x, y, size=56` (inline: `headline.pills`) | clip wipe L→R + rotate −8°→0, .35 s power3.out | Der0 §4.4 |
| `selection` | `text, before, after, x, y, size=62, selectAt` | fill `#1C3C5C` sweeps .3 s power2.out, end handle travels | Der0 §4.5 |
| `chip` | `text, icon, x, y, size=30, variant` (`chip`/`marker`) | pop back.out(1.7) .32 s · marker wipes behind words | Der0/Dey |
| `connector` | `from[x,y], to[x,y], style` (`dashed` 10/10, `dotted`), `curve` | masked dash draw-on .45 s | Der0 §5 |
| `flow` | `nodes[{id,type,t,h,props}]`, `edges[{from,to,t}]`, `pans[{t,y,dur}]`, `grid`, `gridOffset` | camera pan power2.inOut (grid scrolls with it) | Dey 5.7–11 s |
| `progressBar` | `x, y, width=800, height=26, dur=2` | fill scaleX power1.inOut + shimmer | Der0 scene 8 |
| `globe` | `x, y, size=650, count=2000, speed=10, dur, seed` | Fibonacci sphere on canvas, redrawn from a timeline proxy (seek-safe); 2 precessing orbits | Der0 finale |
| `bookmarkCTA` | `headline='сохрани', title, caption, layout, src, size=370` | bookmark rises, headline +.2, title types +.5, caption ≥ +1.0, held | Dej/DeV ending |
| `hookDisplay` | `label, word, sub, accent, wordSize=540, squeeze=.8` | per-letter blur 20→0 from opacity .2, 70 ms stagger (mid-reveal on frame 0); lime accent −5° + 2 underlines | Der0 hook |

### Transitions — `RSA.transition(tl, fromLayer, toLayer, tc, {type, dir, bg, shared})`
`tc` = next sentence onset. Clips must overlap: new layer starts by `tc−0.25`, old ends after `tc+0.15` (`RSA.transitionWindow`). Split halves `transitionOut` / `transitionIn` for per-scene sub-compositions.
| type | Spec | Ref |
|---|---|---|
| `blur-drift` (`dir`) | old drifts 260 px + blur 0→24 + fade, .28 s power2.in from tc−.18; bg crossfade .28 s linear; new from −160 px, blur 20, .32 s expo.out at tc−.05 | Dej §6 |
| `zoom` | old scale 1.3 + blur 28 (zoom-through) | Dej 1.92 s |
| `whip` (`up/down/left/right`) | old ±320 px in .15 s power2.in + directional SVG blur 0→26; new from ∓270 px, .4 s expo.out, blur 18→0; bg swaps at tc (same theme) or fades .25 s | Der0/Dey §6 |
| `lum` (`shared:{el, from:{x,y,scale}, twin}`) | bg .25 s linear; old y −60, blur 12; new from +250, blur 14, .4 s expo.out at tc+.1; shared element (in `to.over`) FLIPs .5 s expo.inOut | Der0 §6 |
| `cut` | hook only | Der0 2.05 s |

### Verification (demo)
`lint` 0 errors (2 track-density warnings) · `check` passes (layout infos only; lens/roll/selection carry `data-layout-allow-*` waivers) · contrast 91/91 AA. Side-by-side sheets vs Dej 1.9/3.0/22.8/37.5/55, Der0 1.5/20.5/45/56, DeV 81: headline width within ~4%, positions within ~30 px after calibration (headline 74 px, long 56 px, centre y 545, mono 40 px, selection 62 px, bookmark 370 px). Rendered `demo/style-a-demo.mp4` (1080×1920, 30 fps, 31.5 s, 8.4 MB, `--workers 1 --low-memory-mode`).
Known deviations: Google Sans/Unbounded/Montserrat stand in for the refs' exact faces; placeholder objects are emoji/SVG blobs (not AI-rendered clay 3D); curtain pleats are a seeded gradient (no real fabric shading); frosted cards lose backdrop blur inside filtered layers; drop entry is a simple squash, not physics; iPhone-mockup proof frames (Dey) are not part of the library.

## Style C — "Keynote 3D" (A × B fusion) · `assets/style-c/`

Files: `tokens.css` (C tokens, themes `.rsc-dark/.rsc-light/.rsc-blue`, A-glow overlays, C type scale, glass-on-dark skin for B components, footage slot) · `lib.js` (global `RSC`) · `demo/` (31 s Russian "Link HR" showcase, 9 scenes / 9 layouts; run `demo/prepare.sh` first — copies runtime + A + B + C into `demo/lib/` with the assembler's names). Spec: `style-c.md`.
Load order: CSS `tokens-a.css` → `tokens-b.css` → `tokens-c.css`; JS GSAP → `runtime.js` → `a.js` → `b.js` → `c.js` (assembler does this for style `c`). Build inside `await RSC.ready()` (headlines are measured), register the timeline last. Every builder `RSC.x(container, props, tl, at)`, absolute local seconds; C reuses RSA/RSB public builders, so all A and B components are available on C pages too (B ones get the glass skin automatically on cinematic-dark and blue pages).

### Builders
| Builder | Props (main) | Behaviour | Built on |
|---|---|---|---|
| `page` | `theme: dark\|light\|blue`, `glow: orange\|teal\|emerald\|navy\|violet\|lavender`, `kind: cinematic\|ui\|head`, `glass` | root with `.bg .content .inner .live .theme` (RSA layer shape → A transitions work); `.live` = flex column over y 230–1575 | RSA.background |
| `chrome` | as RSB.chrome; step themes may carry `:glow` | breadcrumb + page dots, dots glow on dark | RSB.chrome |
| `headline` | `text "a / b"`, `words[{w,t}]`, `mode: keyword\|ui\|statement`, `highlight`, `maxW=900` | 92 / 100 / 124 px Bold −0.035em; per word blur 14 + y 22 → 0, 0.3 s power3.out; shrink-to-fit at build | RS.words |
| `kicker` / `sub` | `text\|words, at, highlight, mt` | 46 px Light grey, B word reveal (blur 11, x +22, 0.14 s) | RS.words |
| `caption` | `text, at, cps=26, mt` | A grey typewriter, per-char blur, anchored | — |
| `hero3d` | `src\|emoji\|blob, size 500–650, entry pop\|rise\|slide\|drop, glow, idle` | in-flow box; accent glow + floor contact; A entry with motion blur; finite idle bob | RSA.hero |
| `glassCard` | `width, height, ry, padding, radius` | in-flow A glass card (lit rim, inner glow, tilt), `.card` = content box | RSA.card |
| `stat` | `value "5,1", unit, size, color, width` | A slot-machine roll centred in an in-flow box | RSA.numberRoll |
| `uiCard` | `kind` = any RSB builder, `glass` | calls RSB[kind]; `glass:true` forces the glass skin | RSB.* |
| `footage` | `label, sub, transparent` | labelled neutral footage slot (demo); `transparent` in real runs | — |
| `audit(page)` | — | `{top,bottom,centre,height,fill}` of `.rsc-m` blocks at the current seek (QA vs layouts.md) | — |

### Layouts — `RSC.layout.<id>(page, spec, tl, at)` → `{root, …parts}`
| id | spec | parts |
|---|---|---|
| `stack` | `kicker, headline, sub, visual(slot), visualW/H, caption` | kicker, headline, slot, visual, caption |
| `hero` | `headline, hero{…hero3d, at} \| visual(slot), caption, headlineY=440, visualY=965, captionY=1450` | headline, hero, caption |
| `visualTop` / `visual-top` | `hero \| visual(slot), extra(slot), headline, caption` | slot, hero, headline, caption |
| `number` | `kicker, value{from,to,dur,at,size,suffix,sep}, sub, badge{text,kind,at}` | number (RSB.counter), sub, badge |
| `media` | `kicker, headline, phone{width=460, html\|src\|node, at, enter}, after(slot, phone, geo)` | phone, slot, `geo.toSlot(sx,sy)` (screen px → slot px for cursors) |
| `list` | `kicker, headline, notification{…, at}, rows[{emoji,caption,title,at}], enterAt, stagger, rowHeight=150` | notification, rows |
| `compare` | `headline, left/right{title, src, value, unit, color, note, at}, caption, cardH=560` | left, right, row, caption |
| `statement` | `headline{text, words, highlight}` | headline |
| `head` | `footage, sticker{text,emoji,y,at}, phrases[{words}], captionY=1398` | footage, sticker, caption |
| `headSide` / `head-side` | `footage, component(band), bandY=900, bandH=380, phrases, captionY=1420` | footage, band, component, caption |

### Transitions — `RSC.tx.<name>(tl, from, to, at, opts)` · clip windows `RSC.txWindow(type, at)`
| Name | Use | Behaviour |
|---|---|---|
| `whip` (`dir`) | between chapters | RSA whip on the pages (150 ms out + directional SVG blur, 400 ms expo settle from 270 px); bg cut if same theme else 0.25 s fade; window [at−0.25, at+0.15]; one whoosh at at−0.12 |
| `dissolve` | within a chapter | RSB dissolve + incoming content un-blurs 10→0; window [at, at+0.6] |
| `portal` (`opts, layer`) | head ↔ motion | RSB portal, blue bloom, `#FBFDFD` flash; window [at, at+1.25]; sub-boom at at−0.15 |

### Verification (demo)
`lint` 0 errors (2 track-density warnings, same as A). `RSC.audit` at each scene's final state: block centres y 902–909 for all motion scenes, fill 0.46 (number) – 0.90 (media); statement and head-side exempt. Snapshot sheet of all 9 final states reviewed; rendered `demo/style-c-demo.mp4` (1080×1920, 30 fps, 31 s, 6.5 MB, `--workers 2`). Glyph check: Russian, Uzbek Latin ("Oʻtkir") and Kazakh ("Айгерім") render in Inter.
Known gaps: Fluent Emoji 3D PNGs are 256 px (upscaled ≈2.2× at hero size — real runs use generated 1024 px art); demo is silent (audio policy documented, not mixed); footage is a placeholder slot; glass skin has no backdrop blur (filters on parent layers would drop it anyway); A's whip blur is 1-axis SVG blur, not true shutter blur.

## Style D — "Talking Head × 3D Keyword" (Style A over the head) · `assets/style-d/`

Files: `tokens.css` (footage base, punch camera, face-safe zones, scrims, slot) · `lib.js` (global `RSD`, thin layer over `RSA`) · `demo/` (30 s Russian "Link HR" showcase, 9 scenes; run `demo/prepare.sh` first — copies runtime + A + D into `demo/lib/` with the assembler's names). Spec: `style-d.md`.
Load order: CSS `tokens-a.css` → `tokens-d.css`; JS GSAP → `runtime.js` → `a.js` → `d.js` (assembler does this for style `d`). `await RSD.ready()` (fonts), register the timeline last. Everything visual is an unmodified RSA builder; RSD layers have RSA's layer shape (`bg/content/inner/over/theme`) so `RSA.transition` runs between head and insert layers.

### Builders
| Builder | Props (main) | Behaviour |
|---|---|---|
| `headBase` | `node \| src \| transparent, fit, label, sub, face:'upper'\|'lower', punches[{at, scale=1.12}]` | full-frame footage, no lens effects; punch-ins = hard scale sets about the eye line (origin 50 % 38 %); no source → labelled neutral slot with the assumed face box + eye line (never a drawn person); `transparent` for assembled `head_overlay` scenes |
| `scrim` | `where:'lower'\|'upper', opacity` | soft `#0B0D0D`-based gradient (0.78 → 0 over 52 % / 0.72 → 0 over 38 %) — no boxes |
| `headLayer` | `footage, zone, scrim` | RSA-shaped layer: bg = footage + scrim, A dark ink, A halo on text |
| `insertLayer` | RSA.layer props | full-screen A layer (any A theme) |
| `headline` / `caption` | RSA.headline / RSA.caption props + `zone` | A headline at y 1340 (lower) / 390 (upper); caption 1528 / 548 (lighter grey `#C9CCCC` over footage) |
| `component` | `{type: any RSA builder, side:'below'\|'right'\|'left', at, …}` | places one A component beside/below the face (below 540/1045, right 820/1000, left 260/1000); heroes default 400 px (≈ 37 %) |
| `cta` | `name, handle, headline='сохрани'` | RSA.bookmarkCTA with identity from `brief.cta` (throws without a name) |
| `tx.go / tx.blurDrift / tx.whip` | `(tl, from, to, tc, o)` | RSA.transition (blur-drift 0.28 s, whip 150 + 400 ms with motion blur, lum, zoom, cut) |
| `window(tcIn, tcOut, typeIn, typeOut)` | — | clip window via RSA.transitionWindow |

### Layouts — `RSD.layout.<id>(clip, spec, tl, at)` → layer (`.parts`, `.layout`)
| id | spec | composition |
|---|---|---|
| `head` | `footage, zone, headline{text,words,at,pills}, caption{text,at}` | footage + scrim + zone headline (+ caption) |
| `head-side` (`headSide`) | `+ component{type, side, …}` | head + one A component beside/below the face |
| `insert-hero` (`insertHero`) | `theme, headline, hero{emoji\|src\|blob, entry, size=500}, caption` | A scene: headline y 545, hero y 1000 (46–60 % width), caption 1460 |
| `insert-number` (`insertNumber`) | `theme='light', headline, number{value,unit}, pill, selection, bar, caption` | A number roll 106 px + pill/selection/progress |
| `insert-media` (`insertMedia`) | `theme='navy', headline, cards[], screenshot, connector, chip, caption` | A glass/frost cards or tilted screenshot (no device frame) |
| `statement` | `theme, headline{text, pills}, caption` | headline centred y 900 + inline pill wipe |
| `cta` | `theme='lavender', name, handle` | A bookmark ending held to the end |

### Verification (demo)
Demo = 9 scenes / 30 s: head → insert-hero → head-side → insert-number → head (upper zone) → insert-media (curtain) → head-side → statement → cta (7 distinct layouts, head-type 4/9 split over two ids, no repeats back-to-back; themes footage/dark/footage/light/footage/curtain/footage/dark/lavender; transitions blur-drift/whip/lum alternating). `lint` 0 errors (2 track-density warnings, same as the A demo). Snapshots of every scene's final state compared side by side with the A demo (6.5 s, 14 s) and A refs (Dej 3.0 s, Der0 20.5 s, DeV 11 s): headline tier y ≈ 545 and size/weight identical (same RSA code), caption tier 1460, insert hero 500 px ≈ Dej's 520 px (was 320 — too small, fixed); head headlines sit in y 1262–1418 (lower) / 312–468 (upper), clear of the face box.
Known gaps: footage is the labelled slot until a real head.mp4 is passed; placeholder 3D objects are emoji (real runs use generated PNGs); demo silent (A policy = voice only).

## Style E — "Data News" (editorial news page) · `assets/style-e/`

Files: `tokens.css` (fonts Inter + Inter Tight, colours, type scale, all component CSS, scoped to `.rse`) · `lib.js` (global `RSE`, self-contained: GSAP + RS only) · `demo/` (30.5 s Kazakh "Link HR" reel, 8 beats / 8 layouts; run `demo/prepare.sh` first — copies runtime + E into `demo/lib/` with the assembler's names). Spec: `style-e.md`; teardown `teardowns/style-e/DfmpUlfuHod.md`.
Load order: CSS `tokens-e.css`; JS GSAP → `runtime.js` → `e.js` (assembler: style `e` → pack `e`, root bg `#FCFCFC`). Build inside `await RSE.ready()` (fonts incl. Kazakh glyphs; captions, titles and layouts are measured), register the timeline last.
Every builder: `RSE.x(host, props, tl, at) → HTMLElement`, appended **in flow** to `host` (layouts own the geometry); absolute local seconds; entrances `fromTo`, later states `RSE.ft`. Constants `RSE.M` (enter 0.32 s blur 14, exit 0.21 s blur 20 + 0.17 s gap, tab 0.6 s power3.out, count 0.9 s power3.out, pct 3.6 s power2.out). Helpers: `RSE.enter`, `RSE.count` (seek-safe count-up, kk/ru format "8 061", "93,2"), `RSE.fmt`, `RSE.icons`, `RSE.monogram`, `RSE.audit(page)`.

### Page, chrome, captions
| Builder | Props (main) | Behaviour | Reproduces |
|---|---|---|---|
| `page` | `refMargin` | `.rse` root (`#FCFCFC`), layers `page.beats` + `page.capl` | DfmpUlfuHod §2 |
| `header` | `name` (required, from the brief), `handle`, `logo` \| `logoNode` (else monogram), `rubric`, `enterAt` | logo 88 r22, name 37/700, handle 24, rubric pill 56 px with yellow dot; static | §1 |
| `tabs` | `items[]`, `steps[{at,index}]` | 6 px gold segments, gap 8; step fills scaleX 0.6 s power3.out, label → ink | §5B |
| `caption` | `phrases[{words[{w,t,e}]} \| {text,at,stagger}]`, `end`, `y` | uppercase Inter Tight 800 48/58 `#5E5E5E`, ≤ 2 balanced centred lines pre-laid-out (`/` forces break, NBSP joins), letters wipe L→R over the word, phrase hard-cuts at the next | §7 |
| `beat` | — | hidden until `at`; layouts create it | — |
| `tx.blur(tl, out, in, at)` | `dur, gap` | out blur 0→20 + fade 0.21 s, 0.17 s empty; returns next start (at+0.38) | §6 |
| `tx.swap(tl, outEl, inEl, at)` | — | in-beat component swap (blur crossfade) | §6 |

### Components
| Builder | Props (main) | Timing / behaviour | Reproduces |
|---|---|---|---|
| `title` | `kicker, lines[≤2], accent[], size` | kicker 30/600 `#A26A2A` → headline 80/700 −0.035em (+0.08 s), blocks blur in; accent = gold gradient; shrink-to-fit 900 px | §3/§4 |
| `cover` | `src \| node \| label,sub`, `kicker, lines, accent, subline, height=1012, textAt, subAt` | news cover: photo + dark gradient, spaced kicker, 84/700 white title with gold accent, gold dash + sub; photo 1.06→1 | §5C |
| `photo` | `src \| node \| label,sub`, `width, height, radius` | proof / B-roll card; labelled neutral slot without material | §5D/J |
| `stats` | `items[{icon heart\|comment\|repost\|share\|views, value, dec, suffix, label, at}], rowH=172` | chips blur in on their word, values count up 0.9 s; first icon on gold disc | §5D |
| `chips` | `items[{text, at}]`, `height=170` | numbered gold discs ①②, row of equal chips | §5E |
| `dataCard` | `label, value, from, max \| maxText, dec, suffix, note, countAt, dur, bar` | gold 240 px count-up + "/ max" (width reserved, auto-fit) + gold bar filling with the count | §5F |
| `percentRows` | `rows[{title, value, dec, note, at, dur}]` | title left, gold % right (132 px), bar + note; slow power2.out count | §5L |
| `questionCard` | `value, max, kicker, text, accent, swapAt, height` | gold "?" → number blur-swap, "/max", question with gold accent | §5K |
| `dotRow` | `m, n, fillAt, stagger, fillStagger, legend[2], size` | m grey discs pop (0.08 s), first n turn gold with ✓ (0.09 s); plain discs, no figures | §5K |
| `question` | `text, accent, qAt, textAt` | big gold "?" (400/800, back.out) + 72/700 line | §5O |
| `post` | `avatar \| monoName, name, meta, text, accent, likes, comments` | official post / quote card, counts in footer | §5H (as card) |
| `compare` | `left{k,v,suffix}, right{k,v,suffix,at}` | left counts 1.2 s → gold arrow + right counts 1.0 s ("1 800+ → 2 500+") | §5J |
| `chart` | `title, series[{points 0..1, label, dashed, at, dur}], chartH` | guides, gold curve (Catmull-Rom) draws L→R, dotted grey series via growing clip, legend | §5I |
| `toggles` | `rows[{kicker, title, on, flips[{at,on}]}]` | gold iOS switches, knob 0.3 s power2.inOut, title greys when off | §5N |
| `poll` | `options[], pick, pickAt, placeholder, avatar \| name` | white option rows + radio, comment input with avatar (no empty card) | §5P |
| `tiles` | `items[{icon, title, sub, at}], height=300` | 2×2 cards, line icon, gold ↑ badge, title + gold sub | §5G |

### Layouts — `RSE.layout.<id>(page, spec, tl, at) → beat` (`beat.block`, `beat.parts`, `beat.metrics`)
Block (kicker → last card) anchored at the reference top **y 338** (`spec.anchor`), or centred on `spec.cy`; clamped 300…1380 so the caption tier (1430–1542) stays clear → block ∪ caption centre ≈ 936–940. Rhythm `RSE.layout.RHYTHM`: headline → visual 84, gap 22. Visuals = `{type:'<builder>', at, …}` or `(host, tl, at) => el`.
| id | spec | composition |
|---|---|---|
| `hero` | `cover{…}` (+ optional `lines`) | news cover card |
| `media` | `kicker, lines, accent, photo{}, stats{items}, photoW=0.6, below` | photo 60 % + stats column (or full-width photo) |
| `number` | `kicker, lines, accent, chips{items}, data{…dataCard}` | chips row + data card |
| `list` | `kicker, lines, accent, rows[] \| visual(s)` | percent rows (or tiles / toggles) |
| `compare` | `kicker, lines, accent, top(visual), compare{left,right}` | chart/photo + compare card |
| `stack` | `kicker, lines, accent, visual \| visuals[]` | title + 1–3 components |
| `statement` | `text, accent` (cy 820) | question beat (exempt from the 600 px rule) |
| `visual-top` (`visualTop`) | `visuals[], kicker, lines, accent, titleAt` | components first, title under them |

### Verification (demo)
Demo = 8 beats / 30.5 s, Kazakh, brand "Link HR" / "@linkhr" with monogram: hero → media → number → list → statement → compare → stack → visual-top (8 distinct layouts, 17 component types; 5 tabs). `lint` 0 errors / 0 warnings. Snapshots of every beat's final state measured and compared side by side with reference stills (`research/an/DfmpUlfuHod/cmp_ref_vs_demo.jpg`): name cap 107–134 (ref 109–135), handle 151–172 (153–173), pill text 131–151 (131–152), tab bar 212–217 (=), tab label cap 231 (=), headline cap 59 px (=), big number digits 178 px (176), caption caps 1440–1476 / 1498 (=), kicker glyph top 345 (347); x positions +26 px (90 vs 64 margin, layouts.md). Motion checked on 30 fps strips of the render: swap 7 frames blur-out + 5 empty, count 0→1 240 in 0.9 s power3.out. Rendered `demo/style-e-demo.mp4` (1080×1920, 30 fps, 30.5 s, 3.1 MB).
Known deviations: photos are labelled neutral slots (no material); Inter/Inter Tight vs the original SF-like face; dot row uses check discs instead of person glyphs; demo is silent (E bed is mixed by `mix.py`); real comment screenshots (ref 22–26 s) are shown via `photo src`, not rebuilt as fake UI.

## Style F — "Kinetic Talking Head" (cinematic head + kinetic stacks) · `assets/style-f/`

Files: `tokens.css` (kinetic face "RSF Kinetic A" = Montserrat 800 + single-storey а from Montserrat Alternates via `unicode-range`, + Oswald 700, Google Fonts, colours, type scale, all component CSS, scoped to `.rsf`) · `lib.js` (global `RSF`, self-contained: GSAP + RS only) · `demo/` (27 s Kazakh "Link HR" reel, 11 beats / 7 layouts; run `demo/prepare.sh` first — copies runtime + F into `demo/lib/` with the assembler's names). Spec: `style-f.md`; teardown `teardowns/style-f/tt_7632011473379790097.md`.
Load order: CSS `tokens-f.css`; JS GSAP → `runtime.js` → `f.js` (assembler: style `f` → pack `f`, root bg `#000000`, hard cuts by default, caption track `CAP_STYLE["f"]`). Build inside `await RSF.ready()` (fonts incl. Kazakh glyphs; measures the face's x-height), register the timeline last.
Every builder: `RSF.x(container, props, tl, at) → HTMLElement`; absolute local seconds; entrances `fromTo`, later states `RSF.ft`. Constants `RSF.M` (word 0.22 s blur 16 scale 1.05 power1.out lead 0.04 · rise 0.32 s +400 px · exit 0.28 s blur 18 · object 0.42 s 760 px · gap 0.12 × prev x-height ≤ gapMax 16 · ascKiss 3 · tight 1.4), `RSF.SIZE` (xxl 300 · xl 240 · l 160 · m 115 · s 92), `RSF.FONT`, `RSF.STACK_CY` 1255, `RSF.CAP_TOP` 1300. Helpers: `RSF.wordIn`, `RSF.enter`, `RSF.exit`, `RSF.audit(root)` (stack metrics).
Footage-only: the head is always real footage (`footage.node` framework `<video>`, `footage.src`, or `transparent:true` over the assembled head.mp4); otherwise a labelled slot. In assembled runs the framings come from `edit/cuts.json` (`edit_head.py --framing two-cam`, automatic for style F).

### Builders
| Builder | Props (main) | Behaviour | Reproduces |
|---|---|---|---|
| `layer` | `kind head\|insert\|broll\|cta` | full-frame `.rsf` layer (white type gets the soft shadow over footage) | — |
| `footage` | `node \| src \| transparent`, `framings[{at, scale, origin, drift, end}]`, `label, sub, badge` | talking-head base; framings = hard scale sets (1.0 wide ↔ 1.4 tight about 50 % 30 %), optional linear drift; labelled slot (face box + eye line + framing badge) that visibly re-frames | §1/§6 two framings |
| `stack` | `lines[{text \| words[{w,t,role,color}], role xxl\|xl\|l\|m\|s, color, size, align left(default)\|right\|center, dx, rot, gap, at, stagger, accent}]`, `theme dark\|light\|salmon`, `cy \| top (ink top) \| bottom (last baseline)`, `cx, maxW=900, enter blur\|rise, exitAt, keepCase, accent` | kinetic stack: per-word size roles + colours (`*word*` / `*two words*` = the one optional accent: yellow on footage, red on white, black on salmon; `accent:"red"` overrides), left-aligned block centred on `cx` with `dx` nudges / `rot` tilt, measured interlock (gap min(0.12·xh, 16 px), ascender kiss 3 px), auto-fit 900 px, words blur in on their times; `.metrics` (+ per-line `lines[]`) | §3/§4/§5A |
| `caption` | `phrases[{text, at, end, hl[]}]`, `top`, `force` | small literal captions 56 px white, yellow highlight (`*w*` or `hl`), ≤ 2 lines (`/`), whole phrase on, hard swap; hidden when the assembler caption track is on | §5B/§7 |
| `insert` | `bg white\|salmon\|black\|hex` | flat colour page (`.theme` light/salmon/dark) | §2 |
| `headline` | `text, top=500, size=232, color` | condensed caps (Oswald 700, cap ≈ 183), shrink-to-fit, blur-in | §3 "2-ВАРИАНТ" |
| `object` | `src \| node \| label,sub`, `w, h, x, y` (centre), `circle, bw, rotate, shadow=true, from top\|bottom\|blur, dist` | glossy 3D render / cut-out (reels-art PNG) with soft contact shadow, drops / rises 0.42 s with vertical motion blur; white circle mask; b/w photo; labelled slot only when missing | §5D |
| `broll` | `node (broll.py clip as root <video>) \| src (long screenshot) \| label`, `rotate=-10, tiltX=8, scale=1.8 clip / 1.25 image, dim=.2, scroll=22 clip / 60 image, zoom=1.06, dur` | full-bleed B-roll on a tilted oversized plane, dimmed, drift + slow zoom (clip) or scroll (image); labelled slot page | §5E |
| `leak` | — | 3-frame orange/white light leak over a cut | §5F |
| `cta` | `lines, handle` | black card, white double chevron 248×295 (y 583), "төмендегі / *сілтемеге* өтіңіз" 78 px, optional handle | §5G |
| `exit` / `tx.swap` | `at` | in-segment stack blur-out 0.28 s; `swap` returns the next start (+0.25 s clean) | §4 |

### Layouts — `RSF.layout.<id>(clip, spec, tl, at)` → layer (`.parts`, `.layout`)
| id | spec | composition |
|---|---|---|
| `head` | `footage, caption?` | head with framings, captions only |
| `head-side` (`headSide`) | `footage, stack \| stacks[]` | kinetic stack(s) over the chest (cy 1255), `exitAt` between stacks |
| `insert-statement` (`insertStatement`) | `bg, headline?, stack` | colour page + headline (top 500) + stack (cy 960 / under the headline) |
| `insert-object` (`insertObject`) | `bg, object \| objects[] (spread 230), stack, above?, cy=1015, gap=0` | colour page + object(s) standing directly on the stack, block centred on `cy` (+ stack above) |
| `media` | `broll, stack` | tilted B-roll clip / screenshot / slot + stack (cy 960) |
| `number` | `bg, label, value, valueAt, object?, stack?` | label + 170 px number + cut-out rising over it + stack |
| `list` | `bg, headline, items[{n, text, at}]` | condensed headline + numbered kinetic lines (index in the accent colour) |
| `cta` | `lines?, handle?` | end card |

### Verification (demo)
Demo = 11 beats / 27 s, Kazakh, brand "Link HR" / "@linkhr": head-side (hook, rise) → insert-object (white) → head (W, captions) → head-side (T, 4-line interlock) → media (screen-rec slot) → head-side (W→T, stack blur-out → caption) → number (salmon, circle object) → head (W→T) → list (white, "3 ҚАДАМ") → head-side (W→T, light leak) → cta. 7 distinct layouts, 3 colour inserts + 1 B-roll; the footage slot re-frames 1.0 ↔ 1.4 per segment. `lint` 0 errors (2 density warnings for the single-file demo). Snapshots of every beat's final state measured against reference stills (`research/an/tt_7632011473379790097/cmp_ref_vs_demo.jpg`): hook x-bands 1097–1186 / 1236–1301 / 1347–1412 (ref 1102–1190 / 1218–1287 / 1338–1409; the larger 2nd gap is the ascender rule for "есебін"), L x-height 90 (ref 88), M 66 (ref 70), caption x-band 1316–1345 (ref 1313–1343), caption pitch 52 (=), end card chevron 248×295 at 583 (=). Rendered `demo/style-f-demo.mp4` (1080×1920, 30 fps, 27 s).
v1.1 (client review): face switched to Montserrat 800 + single-storey а (Alternates' m-shaped т/г were wrong), stack grammar re-measured (teardown §4), insert s2 rebuilt on the reference composition — side-by-side vs ref 2.9 s: x-height 135 vs 130, line-1→2 gap 26 vs 15 (the breve of "й" triggers the ascender kiss), line-2→3 б kiss = (ref), stack ink 932–1427 vs 889–1382, first-line ink x 145–662 vs 205–717, 3rd-line indent +100 vs +104.
Known deviations: footage / screen recording are labelled slots; the insert object is a Fluent Emoji 3D PNG (MIT) standing in for a reels-art render; demo is silent (reference = voice only).

## Style G — "Editorial Selfie" (phone-selfie head + editorial caption stacks) · `assets/style-g/`

Files: `tokens.css` (Inter Tight 700 grotesk, Noto Serif Display condensed (wdth 62.5) serif, Roboto Condensed 800, all Google Fonts with cyrillic-ext + Uzbek oʻ gʻ; colours, treatment classes `.rsg-t-<id>`, insert pages, scoped to `.rsg`) · `lib.js` (global `RSG`, self-contained: GSAP + RS only) · `demo/` (Russian "Link HR" reel; run `demo/prepare.sh` first — copies runtime + G into `demo/lib/` with the assembler's names). Spec: `style-g.md`; teardown `teardowns/style-g/DekIQiwIrSz.md`.
Load order: CSS `tokens-g.css`; JS GSAP → `runtime.js` → `g.js` (assembler: style `g` → pack `g`, root bg `#000000`, hard cuts by default, caption track = `RSG.captionTrack` built inside `await RSG.ready()`). Build inside `await RSG.ready()` (fonts incl. Kazakh glyphs; measures baseline / x-height of each family → `RSG.MET`), register the timeline last.
Every builder: `RSG.x(container, props, tl, at) → HTMLElement`; absolute local seconds; reveals `fromTo`, later states `RSG.ft`. Constants: `RSG.SIZE` (s 80 · m 125 · l 200 · xl 288), `RSG.FIT` (maxW 700, minScale 0.68 horizontal squeeze, xlChars 4, serifSize 200), `RSG.M` (fade 0.1 s · blur 5 · rise lead 6 / emph 24 / m 10 · settle 0.3 power2.out · glide 0.3 · gap baseline→x-top per role pair: lead>emph 6, emph>tuck −4, lead>lead 31, m>m 4 · flicker 6 frames), `RSG.BAND_CY` 1335, `RSG.CX` 520, `RSG.INSERT_CY` 960, `RSG.TREATMENTS`.
Footage-only: the head is real footage (`node` / `src` / `transparent:true` over head.mp4) or a labelled slot; never reframed (edit_head `--framing none`). Generated scenes: abstract light / silhouettes only; calligraphy only from a client file (`style-g.md` §8).

### Builders
| Builder | Props (main) | Behaviour | Reproduces |
|---|---|---|---|
| `layer` / `insert` | `kind head\|mint\|paper\|scene\|dark` / `bg mint\|paper\|dark` | full-frame `.rsg` layer; mint = radial `#C3E0DE → #8DA09E` page (`.rsg-on-mint` turns leads navy), paper = `#FBF9FC` (leads ink) | §2 |
| `footage` | `node \| src \| transparent, label, sub` | one-take selfie base; labelled slot (face box + eye line 40 %) | §1 |
| `stack` | `lines[{role lead\|small\|m\|emph\|tuck\|title, text \| words[{w,at}], at, stagger, treat, align left\|center\|right\|spread, size, dx, gap, bullet, keepCase, fit{size,maxW}}]`, `cx, cy, until, glide, anchor` | editorial stack: lines measured + absolutely placed (x-top(next) = baseline(prev) + gap), emphasis fitted (L 200 / XL 288 / serif 200, squeezed ≤ 700 px), anchored on the emphasis x-band (cy 1335) or the block centre when lines follow the emphasis; words reveal on their times (3-frame fade + rise); lines added under the emphasis glide the block up; `glow-yellow` flickers in; hard hide at `until`; `.metrics` | §3–§5 |
| `stacks` | `list[stack props]`, `{cy, until}` | sequence with hard swaps (each hides when the next one's first word starts) | §5 |
| `fitSize` | `(container, text, treat, {size, maxW})` | → `{size, scale}` | §3.1 |
| `captionTrack` | `plan {y, phrases[{words[{w,s}], emph{i,treat,tuck,leadAlign}, emph2, kind, show, hide}]}` | assembled caption layer: one stack per phrase (lead / emphasis / spread tuck / 2nd emphasis; statement = 2 M lines; small = 1 lead line), punctuation stripped, reveal at max(onset, show) | §4, §7 |
| `flash` | `frames=1` | 1-frame white `#F5F9FA` flash (head → insert) | §7 |
| `scene` | `node \| src \| label, push=0.06, dur` | full-bleed generated image/video, still → slow push; slot "свет / частицы, без лиц" | §6B |
| `backdrop` | `text="100%", size=530, cy, opacity` | huge translucent number/word behind the stack, fade 0.3 s | §5 |
| `calligraphy` | `src (client file only) \| label, box{x,y,w,h}` | white-page calligraphy image (580×490 at 204/626), fade-in; slot otherwise | §6C |
| `wordIn` / `enter` / `audit` | — | reveal helper · soft block entrance · stack metrics of a root | — |

Treatments (`treat`): `bold-yellow` `#F9E376` · `glow-pink` `#FAE0F9` + lilac glow · `serif-pink` `#F0D8F2` · `serif-grey` `#C9C6CF` · `serif-gold` `#F8E377` (keeps case) · `red` `#D9031D` · `bold-white` `#FBF9FE` · `glow-yellow` `#F4FF15` + halo + flicker · `navy` `#0B297E` · `condensed` · `ink`.

### Layouts — `RSG.layout.<id>(clip, spec, tl, at)` → layer (`.parts`, `.layout`)
| id | spec | composition |
|---|---|---|
| `head` | `footage, stacks[]` | footage + small lead lines / statements |
| `head-emphasis` (`headEmphasis`) | `footage, stacks[]` | footage + editorial stacks (chest band, cy 1335) |
| `insert-kinetic` (`insertKinetic`) | `bg mint\|paper, flash=true, stacks[]` | mint page + navy stack (cy 960), 1-frame flash in |
| `insert-scene` (`insertScene`) | `media{src\|node\|label}, backdrop{text,at,size}?, stacks[], dur` | generated scene + translucent backdrop + neon / serif stack (cy 960) |
| `insert-calligraphy` (`insertCalligraphy`) | `src?, box?, label?, stacks[], calligraphyAt` | white page + client calligraphy + black lead (cy 860) |
| `statement` | `footage? \| bg, stacks[]` | white M two-line statement over footage or a dark page; optional CTA |

### Verification (demo)
Demo = 10 beats / 26 s, Russian, neutral topic (keeping your word at work), brand "Link HR" / "@linkhr": head-emphasis (hook, bold-yellow) → insert-kinetic (white flash → mint, navy L/S/L/XL) → head-emphasis (yellow run) → insert-scene (procedural light placeholder, glow-yellow flicker + translucent 100%) → head-emphasis (small line → glow-pink run → spread lead + serif-pink) → head (small lines) → statement (M two lines) → head-emphasis (red run incl. XL "слов", bold-white + spread tuck + glide) → head-emphasis closer (red / spread / red, glide) → statement CTA. 6 layouts, 7 treatments. `lint` 0 errors (2 density + 1 nested-img warnings for the single-file demo). Render-frame measurements vs reference stills (same masks): "где очень много / слов" lead x-band 1206–1261 (ref 1194–1257), emphasis 1256–1415 w 558 (ref 1259–1415 w 538); closer "даже · важнее" 1296–1351 (ref 1299–1349), "слово" 1190–1301 w 486 (ref 1169–1291 w 528); hook lead 1230–1279 (ref 1244–1298); reveal = 3-frame fade + blur + rise (30 fps strip matches `tr_21.0`). Font fit: Inter Tight 700 at −0.09 em = 1.01–1.04 × reference widths. Assembled path checked on a synthetic work dir (reference transcript + scenes[].emphasis): captions.py style g → 47 phrases, 100 % coverage, `RSG.captionTrack` stacks render, `lint` 0 errors. Rendered `demo/style-g-demo.mp4` (1080×1920, 30 fps, 26 s, silent).
Known deviations: footage is a labelled slot; the generated scene is a procedural abstract placeholder (no people); the calligraphy insert is not in the demo (client file only, sensitive-content rule).

## Style H — "Before/After Edit" (light talking head + kinetic triple stacks + white demo pages) · `assets/style-h/`
Load: GSAP → `lib/runtime.js` → `lib/tokens-h.css` → `lib/h.js` (assembler: style `h` → pack `h`, root bg `#F9F9F9`, hard
cuts by default, caption track = `RSH.captionTrack` built inside `await RSH.ready()`); in scenes build inside
`await RSH.ready()`, register the timeline last. Spec `style-h.md`, numbers `teardowns/style-h/smirnov_ads.md`.
Contract: `RSH.x(container, props, tl, at)` → element; absolute timeline seconds; seek-safe fromTo/set; deterministic;
stacks leave only at `until` (blur 0.15 s). Head never reframed (edit_head `--framing none`).

### Builders
- `RSH.stack(c, {y=800, lead:{words,mode:'type'|'slide'|'fade'}, script:{text,at,tag:{text,at},flourish}, bold:{text,at,dir,keepCase,dot}, bar, marks, icon, bubbles, bloom=true, until}, tl)` — the triple stack.
- `RSH.lead / RSH.script / RSH.bold` — the three lines alone (script auto-switches to Bad Script for Kazakh letters; BIG fits ≤ 880 px).
- `RSH.progress(c, {n=5, cy, at, fill:[t…] | from,to, until}, tl)` — segmented bar (pill 520×120, blocks 80 px).
- `RSH.marks(c, {y, set, at}, tl)` brush crosses · `RSH.bubbles(c, {x,y,at}, tl)` · `RSH.tile(c, {kind:'badge'|'fn'|'play'|'check', cx, cy, cursor, at}, tl)` · `RSH.phoneFrame(c, {at, until}, tl)` · `RSH.waveChip(c, {y, at, play, until}, tl)`.
- `RSH.media / RSH.footage(c, {media:{node|src|label,sub}, rect, defocus, push}, tl, at)` — real footage or labelled slot (never a drawn person).
- `RSH.editorUI(c, {preview, chip, timecode, caps:[t…], cuts:[t…], play:{t0,t1}, y}, tl, at)` — editing-app mock.
- `RSH.counter(c, {from,to,at,dur,y,size,cols,rows,gridTop,tiles}, tl)` — count-up with accent edge + clip grid.
- `RSH.cardList(c, {frame, items:[{t1,t2,sub,at}], cy}, tl, at)` — dark title cards under a framed video.
- `RSH.tx.shrink(box, rect, tl, at)` · `RSH.tx.expand(box, fromRect, tl, at)` · `RSH.tx.morph(box, a, b, tl, at)` · `RSH.tx.out(node, tl, at)`.
- `RSH.theme(el, 'red'|'blue'|{accent,script,blob,pale,empty})` · `RSH.captionTrack(c, plan, tl)`.
- Constants: `RSH.STACK`, `RSH.FRAME {116,820,848×476,r44}`, `RSH.PREVIEW {404,590,272×480,r28}`, `RSH.M` (motion).

### Layouts — `RSH.layout.<id>(clip, spec, tl, at)` → layer (`.parts`)
`head` · `headKinetic` · `statementCard` · `uiDemo` · `number` · `list` · `cta` (see style-h.md §5).
White pages (statementCard / uiDemo / list) show the speaker inside a frame: the scene passes its own framework
`<video>` of `media/head.mp4` (muted, `data-start` = scene start, media offset = scene start) as `spec.media.node`;
head scenes (`kind:"head"`) need no scene HTML — the stacks come from the caption track.

### Verification (demo)
`assets/style-h/demo/` — 24 s, 8 clips, 7 layout uses (headKinetic ×3, statementCard, uiDemo, number, list, cta),
lint 0 errors, rendered with sound (`audio.wav`: voice placeholder + 144-BPM bed + light kit SFX, −14.0 LUFS / −1 dBTP).

## Style I — "Red Product Demo" (crimson grid page + real UI + big single words) · `assets/style-i/`
Load: GSAP → `lib/runtime.js` → `lib/tokens-i.css` → `lib/i.js` (assembler: style `i` → pack `i`, root bg `#000000`, hard
cuts by default, caption track = `RSI.captionTrack` built inside `await RSI.ready()`); in scenes build inside
`await RSI.ready()`. Contract `RSI.x(container, props, tl, at)`. Spec `style-i.md`, numbers `teardowns/style-i/sergienko.md`.
References are 25 fps; the assembler stays at 30 fps (all RSI timings are in seconds).
- Page: `RSI.page(c, {theme:'red'|'light'|'dark', handle:'@x', drift:{dur,to}})` → `.cam` (grid + handle zoom with it); `RSI.camera(node, tl, keys, {from, origin, setAt})`.
- Type: `RSI.bigWords(c, {words:[{w,at}], until, y=960})` hard swaps · `RSI.captions(c, {words:[{w,at,key?}], y=1000})` small head captions, `key` = orange CTA keyword · `RSI.list(c, {items:[{text,at}], top})` blur-rise steps · `RSI.band(c, {words})` hook title band.
- UI: `RSI.window(c, {left,top,width,height, content})` · `RSI.chat(c, {name, greeting?, prompt, typeAt, attach:{src|build,at}, chips})` · `RSI.type(node, text, tl, at)` · `RSI.phone(c, {content, words, cx, cy, height})` · `RSI.ui.app(c, {title, rows, taps, checks}, tl)` · `RSI.ui.cover(c, {kind, title})`.
- Diagrams: `RSI.tree(c, {root, labels:[{text,at}]})` · `RSI.cards(c, {items:[{label,title,lines,at}], cy})` · `RSI.grid(c, {items, cols, cw, ch, at, stagger})` · `RSI.rows(c, {rows, prompt})` · `RSI.logos(c, {a, b, cy, at})` · `RSI.tile(c, {cx,cy,size,bg,svg|text,at})` · `RSI.callouts(c, {clips, labels})`.
- Footage: `RSI.footage(c, {node|src|transparent, box?})` (labelled slot otherwise; never a drawn person).
- Transitions: `RSI.tx.blurIn(tl, page, at)` · `RSI.tx.zoomIn(tl, page, at)` · `RSI.fadeIn` · `RSI.ghostIn`; hard cut otherwise.
- Layouts: `RSI.layout.{hook, statement, head, cta, split, window, chat, phone, tree, cards, grid, logos, callouts, rows}(clip, spec, tl, at)`.
- Captions in assembled runs: `RSI.captionTrack(c, plan, tl)` (head scenes `kind:"head"`; page scenes `kind:"motion"` carry their own big words). Audit: `RSI.audit(root)`.
Demo `assets/style-i/demo/` (prepare.sh, build_audio.py).

## Style J — "Studio Explainer" (calm head + type behind the head + tiny chest captions + flat white pages) · `assets/style-j/`
Load: GSAP → `lib/runtime.js` → `lib/tokens-j.css` → `lib/j.js`. Assembler setup: style `j` → pack `j`, root bg `#000000`, hard cuts, caption track = `RSJ.captionTrack` inside `await RSJ.ready()`. Contract `RSJ.x(container, props, tl, at)`. Spec `style-j.md`, numbers `teardowns/style-j/DgpabzLiu09.md`. **Flat 2D only — no emoji / 3D.**
- Head: `RSJ.headline` (live fallback) · baked title / wordmark / bars behind the speaker via `scripts/behind_head.py` (`behind[]` words `align`, `opacity`; `kind:"bars"`) · `RSJ.doodle(c,{left,top,w,h,at,note:{lines,at,left,top}})` · `RSJ.bars(c,{n,margin,gap,topFirst,topLast,at,stagger,grow,arrow})` (equal solid bars anchored below the frame, arrow in front — live fallback) · `RSJ.rain` (flat shapes only) · `RSJ.captions` / `RSJ.captionTrack` (38 px, per-phrase `y`/`align`/`left`).
- Split: `RSJ.split(c,{media,tint:'violet'|'mono',kb:[1.12,1],kbDur})` or with `list` → panel `.body`.
- Pages: `RSJ.page` · `RSJ.tiltList(c,{lead,items:[[{w,at,accent,bold,caps}]],top,left,size,rotY,rotZ,settle})` · `RSJ.rings(c,{word,wordAt,cy,disc,orbit,icons:[{icon:'tower'|'block'|'house',color,at,angle,ring,size}],copy})` · `RSJ.flatIcon(kind,color)` · `RSJ.venn(c,{cx,cy,r,title,sub})` · `RSJ.meters(c,{top,pitch,rows:[{text,at,color,width,label}]})` · `RSJ.cards(c,{items:[{src,title:'<b>Brand</b> place',num,numColor}],top,speed,dur})`.
- CTA / end: `RSJ.badge(c,{cy,size,text,handle,button,at})` · `RSJ.endcard(c,{text,size,dur})`.
- Layouts: `RSJ.layout.{headline, doodle, bars, rain, split, rings, list, venn, meters, cards, cta, endcard}(clip, spec, tl, at)`. Audit: `RSJ.audit(root)`.
Demo `assets/style-j/demo/` (prepare.sh; silent, preview only).

## Technique pack "head-umar" (optional, any style) · `assets/techniques/head-umar.{css,js}` → global `RSX`

The talking-head editorial techniques from the creator's earlier reels (teardowns `style-b/Dd1b9kEA-KL.md`, `Dd3Uz4Mgbn-.md`), kept as opt-in tools — **not** part of Style D. Depends on RS + RSB (if RSB is missing, `RSX.available === false` and nothing is defined beyond that flag). Assembler always copies `assets/techniques/*` to `composition/lib/techniques/` and loads `head-umar.css/js` after the style packs; if a scene calls `RSX.` and the style lacks pack b, b is added. All CSS is scoped to `.rsx-*`, so loading it is inert. Build after `await RSX.ready()` (glyph metrics). Lint-checked with a 3-technique test scene (lens + jump zoom, chest-band stat morph, karaoke caption) over a footage slot: 0 errors.
| Builder | What | Ref |
|---|---|---|
| `caption` | one-line karaoke (grey → colour 0.21 s, phrase swap in 1 frame; themes head/paper/dark/light) | Dd1b9kEA-KL §4 |
| `band` | chest-band host y 880–1460 | §1 |
| `morphIn` · `stat` · `widget` · `gauge` · `implode` | dot → icon → widget morph, white-glow cards, green checks, squash/re-inflate −8°, 6-frame implode | Dd1b9kEA-KL §5 |
| `ctaPill` | avatar → pill → name types → blue press → dark chip (RSB.ctaFollow, identity from props) | §5 |
| `page` | paper (warm radial + embossed grid + lens pass), light, dark (grain + masked 54 px grid) | Dd3Uz4Mgbn- §2 |
| `ghostNumeral` · `sectionNumbers` · `heroWord` · `window` · `checks` · `label` | giant pale 01/02/03, bold condensed 1 2 3 with motion blur, thin condensed hero word between two lines, speaker grid-cell window, checks list, typed label pill | Dd3Uz4Mgbn-, Dd1b9kEA-KL hook |
| `headBase` · `lens` · `zoomAbout` / `jumpZoom` · `pullout` | lens-edge blur footage, 2.4× jump zoom, full-frame → phone pull-out | both §6 |
| `tx.cut` · `tx.glitch` · `tx.blank` | hard cut, 6-frame pixel glitch (RSB datamosh), blank beat | Dd3Uz4Mgbn- §6 |
| `muffle` | voice-muffle cue (−11 dB + low-pass) recorded to `RSX.cues` / `data-rsx-muffle` for the director/mixer (scripts/mix.py does not read it yet) | Dd3Uz4Mgbn- §8 |

## Style K — `RSK` (`assets/style-k/lib.js`, spec `style-k.md`)
Builders `RSK.<name>(container, props, tl)` with absolute timeline seconds; each hides its node at 0, shows it at `at`,
hides it at `end` (hard cut):
`searchBar` {text, at, typeFrom, typeTo, end} · `bubbles` {items:[{text, at}], low, pitch, gap, end} ·
`leadTag` {lead, leadAt, tag:[{t, acc}], tagAt, strike?, end} · `labelTags` {items:[{text, at, badge}], top, pitch, end} ·
`windowPage` {text, at, end, typeFrom, typeTo, pill} · `signPage` {at, end, header:[[{w, at}]], boards:[{text, dir, at?}]} ·
`quotePage` {text, at, end, typeFrom, typeTo} · `tabsPage` {at, end, title, items:[{text, at}]} · `hubPage` {at, end, core, sats} ·
`photoCard` {src, at, end, phrases} · `broll` {src, at, end, kb} · `phoneCTA` {at, end, handle, comment, commentAt, hint, button, tiles} ·
`endcard` {wordmark, at, y, draw} · `captions` (phrases [{text, show, hide}], y 1278) · helpers `ready`, `show`, `type`, `rev`, `audit`.
