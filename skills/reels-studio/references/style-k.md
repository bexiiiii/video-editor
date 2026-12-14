# Style K — "UI Story Explainer" (talking head carrying interface objects + tiny chest captions + object pages)

> Teardown with frame-level numbers: `teardowns/style-k/Dg7eYfwxhDr.md`.
> Pack: `assets/style-k/`, global `RSK` (`tokens.css` + `lib.js`). Behind-the-head bake: `scripts/behind_head.py`.
> Audio: `audio-policy.md`. Layout, variety and anti-AI rules: `layouts.md` (binding).
> **Follow the reference frame for frame.** First reel: `reels-work/r8-7409-k` (builder `tools/build.py`).

## When to use
Expert / B2B explainers that answer a client's **question** or compare **options** ("which is right?", "what does it
cost?"): marketing agencies, IT / app studios, real estate, consulting, education. The talking head is the timeline; the
graphics look like the apps the viewer uses every day (search bar, DMs, tags, windows, a phone). Calm voice, ≈ 150 wpm.
Not for hype edits (use F / H).

**Footage**: the client's real talking head, **required**; never a drawn person. Two framings (wide ↔ close). Studio
footage is ideal; with a selfie camera the pack fakes the second camera with a tighter face-tracked crop.

**B-roll / photos**: the client's proof first; otherwise CC0 / CC-BY topic stock (Openverse → Wikimedia Commons),
credited in `CREDITS.txt`.

**Languages** ru / kk / uz: Inter covers ў қ ғ ҳ ұ ү ә ө ң һ і and ₸. Never Sofia Sans Extra Condensed or other faces
without Uzbek Cyrillic.

## 1. Structure (reference beat types — map the client's words onto them)
| # | Beat | What it looks like | r8-7409-k |
|---|---|---|---|
| a | **Search-bar hook** | wide shot; white input bar with an orange arrow button slides up at chest height, the hook question types in with a caret; no captions | «Бизнесингиз бор?» |
| b | **Chat bubbles** | close shot; cyan DM bubbles slide in from the left below the chin, the newer one pushes the older up | «…махсус ҳисоб бўляпти?» / «Проблемалар кўп бўляпти?» |
| c | **Window page** | peach gradient page, cloud of blurred app windows, the sentence types into the sharp front window | «Приложение ёки сайт ишлатмоқчимисиз?» |
| d | **Lead word + tag** | wide; italic white lead word blurs in letter by letter, a white tag drops in tilted (optional orange strike over the wrong option) | «Очай десангиз,» + «Бирига — 500 минг» |
| e | **Sign page** | white grid page; orange street sign with two boards (→ / ←) swings in with motion blur; grey header words blur in on the voice | «500 минг → / ← 2000–3000 $» |
| f | **Numeral / word behind the head** | close; huge white "#1" / short word baked behind the speaker | «Қанча?» |
| g | **Label tags** | white uppercase tags with orange counter badges pop on the chest | ПРИЛОЖЕНИЕ / САЙТ with «?» |
| h | **Hub page** | orange core + numbered satellite circles with line icons, camera orbit | — (no matching beat) |
| i | **Benefit tabs page** | grey title + orange tabs sliding in from the right edge one by one | — |
| j | **Quote page** | orange page, giant pale quotation marks, tilted pill where the question / CTA types in | «Комментарияга «+» қолдиринг» |
| k | **Full-screen B-roll / tilted photo card** | natural colour, slow push, tiny captions on top / grey caption under the card | CC0 calculator photo |
| l | **Phone CTA** | wide; phone mockup with the client's profile slides in from the right and parks centred | handle + «+» typed in the comment field |
| m | **End card** | black; a pen-tip dot draws a skyline line, the wordmark is revealed behind it | @handle |

- Split: ≈ 55 % head, pages 1.5–3 s each, a new object every 1.5–3 s. **All cuts are hard cuts.**
- Framing: wide ≈ 1.0–1.25×, close ≈ 1.45–1.5× face-tracked (`edit/reframe.json`), alternating on sentences.
- No B&W cold open: the reference opens on the search-bar hook in colour.

## 2. Tokens (tokens.css, scoped `.rsk`)
- **Paper** `#FCFCFC` + 36 px hairline grid `rgba(0,0,0,.04)`; **peach** `#E6AC92 → #F3D6CC`; **quote page** `#D25723`.
- **Ink** `#3A3A3A`, tag ink `#2E2E2E`, grey titles `#6F6F6F`.
- **Accent** orange `#F0703A` (tabs `#FE8949 → #F26A2E`, signs `#FC7138`, search button `#F5A682 → #F08A5D`).
- **Chat** cyan `#16B5ED`.
- Objects are flat with **soft long drop shadows** and motion blur on entry. No emoji, no 3D renders.
- **Brand**: the accent replaces orange, the chat colour may take the brand's secondary; paper / peach / ink stay.

## 3. Type (Inter)
| Role | Spec |
|---|---|
| **Tiny caption** | Inter 400, **44 px**, white, faint shadow, no box; whole 1–3-word phrases as **hard swaps** (not word-by-word); centre **y 1278** in every framing; hidden while a widget / page carries the words |
| Search bar | Inter 400 34 px `#3A3A3A`, caret |
| Chat bubble | Inter 500 32 px white on cyan, 690 px wide |
| Lead word | Inter 400 italic 76 px white |
| Tag | Inter 500 46 px, accent span orange |
| Label tag | Inter 500 52 px caps; counter 44 px orange circle |
| Page title | Inter 400 66 px `#6F6F6F` |
| Window text | Inter 400 60 px `#3A3A3A` |
| Sign board | Inter 500 100 px white |
| Tabs | Inter 400 42 px white |
| Quote pill | Inter 500 62 px white |
| Behind the head | Helvetica Neue Bold 240–300 px (word) / ≈ 900 px (numeral), white |
| End wordmark | Inter 700 56–60 px white |

## 4. Layout geometry (1080 × 1920)
- Caption centre y 1278 (cap top 1258).
- Search bar 155–896 × 1071–1167. Bubbles x 200, newest at y ≈ 1330 (lower, ≈ 1560, when the face fills the frame).
- Lead word (110, ≈ 1120); tag (230, ≈ 1220) tilted −3°. Label tags centred at y 1330 / 1430.
- Sign (settled): two-line grey header 68 px centred at y ≈ 425 / 520; boards 800 × 214 slope DOWN to the right, +13° (top, centre ≈ 512, 930) over +17° (bottom, centre ≈ 572, 1215); thin metal pole 38 px leaning +14° from (605, 812) behind the top board past the bottom edge. Boards: orange vertical gradient, dark inset outline, 9 px darker bottom edge, soft drop shadow, thin white divider before the arrow cell. Motion: fly-in from bottom-left with blur → overshoot 1.25× → pull back 0.78× → push in to 1.0; boards swing on the pole one after the other (back.out).
- Front window 760 wide at (120, 640). Quote pill 800 wide at (150, 720), −10°.
- Phone CTA 500 × 1020 parked at (290, 200) — bottom above the caption line.
- Keep every widget **below the chin** (check the face box per frame in `edit/faces.jsonl`) — never on the face.

## 5. Components — `RSK.<builder>(container, props, tl)`
`ready`, `show`, `type` (seek-safe typing + caret), `captions`, `searchBar`, `bubbles`, `leadTag`, `labelTags`,
`windowPage`, `signPage`, `quotePage`, `tabsPage`, `hubPage`, `photoCard`, `broll`, `phoneCTA` (tiles = client / credited
stock), `endcard` (pen-tip dot + line + wordmark), `audit`. Constants `RSK.Y`, `RSK.SIZE`, `RSK.M`.
All builders hide their node at 0, show it at `at`, hide it at `end` (hard cut). Reveal tweens force their from-state
at the parent's cut-in (`RSK.rev`), so nothing flashes before it animates.

Assembly (first reel): a single root composition (`work/<slug>/tools/build.py`): head video track + one overlay layer
built with RSK + caption layer + `media/mix.wav`; `composition/captions.json` (phrase mode) for `qa.py`. Run QA with
`--cap-early 0.6` — K swaps whole phrases, so a phrase's second word appears before its onset by design.

## 6. Transitions
Hard cuts only (wide ↔ close, head ↔ page, page ↔ page). Motion lives inside shots: sign swing + pull-back, window
drift, quote pill settle, B-roll push, phone slide. No whips, flashes or zoom transitions (`HARD_CUT_STYLES`).

## 7. Audio profile + SFX grammar (measured)
- **Voice**: natural; when the client rejects processing, the camera voice untouched + one linear gain to ≈ −17 LUFS +
  a transparent limiter for rare plosives (TP ≤ −1.5 dBTP). Reference master −14.8 LUFS.
- **Music**: soft steady corporate / ambient bed, **18–21 dB under the voice**, continuous through cuts, +6 dB under the
  end card (tonal outro), fade out.
- **SFX** (kit `assets/sfx`, CC0): **soft air whooshes on object entrances** — tabs / label tags / phone / into B-roll
  strongest (≈ 23–26 dB under the voice peak), bubbles / window page / sign swing fainter (≈ 28–31 dB under);
  **no typing clicks, no caption pops, no risers**; end card = **sub boom** on the cut + a soft second hit as the
  wordmark resolves. Example: `work/r8-7409-k/tools/sfx_mix.py`.

## 8. Pitfalls
- Reusing the reference creator's identity, logo, profile screenshots, project names or photos.
- Captions word-by-word, boxed, coloured or anywhere but the chest line; widgets over the face (move them below the chin).
- Emoji / 3D trophies / money bags (the reference has them; the pack is flat), falling money, drawn people.
- Invented numbers on counters, profiles or pages — use «?» / the client's own words; only figures the client said.
- Transitions other than hard cuts. Loud music or SFX on every cut.
- Not replicable: the second camera angle and studio light.
