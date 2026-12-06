# Style H — integration into the shared files (to apply by the integrating agent)

Style H "Before/After Edit" lives in `assets/style-h/` (tokens.css `.rsh`, lib.js `RSH`), spec
`references/style-h.md`, teardown `references/teardowns/style-h/smirnov_ads.md`, preview `assets/previews/style-h.jpg`,
demo `assets/style-h/demo/` (index.html, prepare.sh, make_audio.sh, audio.wav, style-h-demo.mp4).
Nothing below has been applied — every snippet is ready to paste. Style id: **"h"** (letter), pack `h`, global `RSH`.

---

## 1. `scripts/assemble.py`

```python
# TX_DEFAULT (line ~76): H draws its own shrink / expand / morph inside the incoming clip → boundaries are cuts
TX_DEFAULT = {..., "g": "cut", "h": "cut"}
HARD_CUT_STYLES = ("f", "g", "h")

# CAP_STYLE (after CAP_STYLE["g"]): the caption track IS the kinetic triple-stack layer
CAP_STYLE["h"] = {"rsh": True}
```

Packs (line ~244): H is self-contained — the default branch `packs = [...].get(style, [style])` already yields
`["h"]`; it copies `assets/style-h/tokens.css → lib/tokens-h.css` and `lib.js → lib/h.js` **if** the copy loop names
files `tokens-<pk>.css` / `<pk>.js` (it does for g). Add a comment:

```python
    # style "h" (Before/After Edit) is self-contained: pack h only; its caption track is built by RSH.captionTrack
```

Caption track (next to the `rsg` branch, line ~508):

```python
    elif capres and CAP_STYLE.get(style, {}).get("rsh"):
        # style H: one kinetic triple stack per phrase (lead typed / script / BIG + square period), built by RSH
        cap_css = ".rs-cap-h { position: absolute; inset: 0; z-index: 900; pointer-events: none; }"
        body.append('    <div id="rs-captions" class="rs-cap-h"></div>')
        cap_lines.append("      RSH.captionTrack(document.getElementById(\"rs-captions\"), "
                         + json.dumps({"y": capres["y"], "phrases": capres["phrases"]}, ensure_ascii=False) + ", tl);")
        (comp / "captions.json").write_text(json.dumps(capres, ensure_ascii=False, indent=1))
```

Background + async build (line ~564 / ~569):

```python
    bg = a.bg or (... "#F9F9F9" if style == "h" else ...)      # white page colour; head clips cover it
    if style in ("g", "h"):   # RSG / RSH measure fonts before laying out stacks → build + register after ready()
        ready = "RSG" if style == "g" else "RSH"
        script_body = ("      (async function () {\n        await " + ready + ".ready();\n"
                       "        const tl = gsap.timeline({ paused: true });\n" + tl_code
                       + '\n        window.__timelines["main"] = tl;\n      })();')
```

Statement / UI / list pages show the speaker inside a frame: the scene that uses `RSH.layout.statementCard|uiDemo|list`
needs its own framework `<video>` of `media/head.mp4` (muted, `data-start` = scene start, media offset = scene start)
passed as `spec.media.node`; head scenes can keep the transparent-layer approach (`media` omitted → slot is NOT
wanted there: pass `{node}` or render the layer without media). Suggested helper flag in the scene brief:
`"head_frame": true` → assembler injects `<video class="rs-headframe" src="media/head.mp4" muted data-start=… >`.

## 2. `scripts/captions.py`

```python
STYLE_Y = {"d": 1470, "f": 1328, "g": 1335, "h": 800}   # H: BIG-word baseline of the triple stack (upper third)
STYLE_LIMITS = {"f": (3, 22), "g": (4, 24), "h": (5, 34)}  # lead ≤ 3 + script 1 + BIG 1 (tag words allowed)
FOOTAGE_STYLES = ("d", "f", "g", "h")
```

Phrase plan for "h" (reuse `apply_emphasis` / `emphasis_marks` like g). Each phrase may carry
`emph: {"i": <BIG index>, "script": <script index>}`; without marks RSH defaults to BIG = last word,
SCRIPT = the word before it when the phrase has ≥ 3 words, LEAD = the rest (typed). Hold rule: like g,
`hide − t(BIG) ≥ 0.5 s` (`EMPH_HOLD`), next phrase shows at `hide` (RSH blurs the old stack out in 0.15 s).

```python
    if style in ("g", "h"):
        words, emarks, warns = apply_emphasis(words, emphasis_marks(plan, brief))
        phrases = build(words, ranges, mw, mc, emarks)
        if style == "h":
            for p in phrases:
                p["kind"] = "stack"
                if "emph" in p and p["emph"].get("i", 0) >= 2 and "script" not in p["emph"]:
                    p["emph"]["script"] = p["emph"]["i"] - 1
        else:
            ... existing g code ...
```

Typography summary for the plan doc: lead Inter Tight 400 52 px −0.035 em `#1F1B19` (typed with accent caret);
script Great Vibes 124 px accent-script colour (Kazakh-letter words → Bad Script 0.74 em, automatic); BIG Inter Tight
800 fitted 96–182 px ≤ 880 px wide −0.065 em `#222528` + square accent period.

## 3. `scripts/brand.py`

```python
def pack_h(br: dict, R: Report):
    """Style H: ONE accent drives the square period, crosses, progress blocks, caption chips, card titles and the
    script word; the page glow / pale chip / empty block are derived from it. Text stays #222528 (never brand)."""
    acc = br["accent"]
    a = R.fit("h.accent (period, crosses, bar on light footage/page)", acc, [("H page", "#F9F9F9"), ("H wall", "#E1E2E5")], 3.0, "graphic")
    L, C, H = rgb_to_oklch(parse_hex(a))
    script = R.fit("h.script (thin script word on the wall)", lch_hex(max(0.42, L - 0.08), C * 0.9, H),
                   [("H wall", "#E1E2E5"), ("H page", "#F9F9F9")], 4.5, "display text")   # thin strokes need more contrast
    blob = lch_hex(0.88, min(C * 0.35, 0.06), H)        # stock #F5CBCC ≈ L .88
    pale = lch_hex(0.76, min(C * 0.6, 0.12), H)         # stock #F59AA0
    empty = lch_hex(0.26, min(C * 0.25, 0.04), H)       # stock #3A2224
    rules = {"--rsh-accent": a, "--rsh-script": script, "--rsh-blob": blob, "--rsh-accent-pale": pale, "--rsh-bar-empty": empty}
    css = [".rsh { " + " ".join(f"{k}: {v};" for k, v in rules.items()) + " }"]
    return css, {"accent": a, "script": script, "blob": blob, "pale": pale, "empty": empty}

PACKS = {..., "g": pack_g, "h": pack_h}
STYLE_PACKS = {..., "g": ["g"], "h": ["h"]}
FONT_VARS = {..., "h": (".rsh", ["--rsh-font"])}      # H: only the grotesk; Great Vibes / Bad Script script stays fixed
STOCK_FONT = {..., "--rsh-font": '"Inter Tight", "Arimo", system-ui, sans-serif'}
```
Brands without colours: keep stock red; the blue variant is `RSH.theme(el, "blue")` (or brand accent #2EAEFC-ish).

## 4. `references/audio-policy.md` — new column "Style H 'Before/After Edit'"

| row | Style H "Before/After Edit" |
|---|---|
| Voice | footage voice (lav), mono, heavily cleaned (cleanup.py), −14 LUFS, dense ≈ 170 wpm, gaps ≤ 0.3 s |
| Music | one stereo bed under the whole piece, ≈ 144 BPM pop/trap-lite (plucks, light hats), **sub-bass drop while the white pages run**, 0.1–0.25 s hard stops on swaps, softer tail; pauses 15–19 dB under voice peaks |
| SFX | none tied to the edit (measured: every transient = sibilant or part of the shared bed) |
| Master | −14 LUFS, −1 dBTP |

Paragraph under the table:
> Style H `energetic`: the same 144-BPM bed at the normal 9–12 dB gap with the drop aligned to the first white page
> and stops on stack swaps; light SFX only — `tick` per progress block, `pop_bright` on icon tiles, `pop` ×3 on
> bubbles, `swoosh_up` per dark title card, `tap` on editor cut marks, very low `whoosh_air` on shrink / expand.
> No risers, impacts, typing loops or glitch. Procedural fallback: `music_local.py --mood upbeat --bpm 144`
> (see `assets/style-h/demo/make_audio.sh` for the section gains).

## 5. `references/components.md` — new section (after Style G)

```markdown
## Style H — "Before/After Edit" (light talking head + kinetic triple stacks + white demo pages) · `assets/style-h/`
Load: GSAP → `lib/runtime.js` → `lib/tokens-h.css` → `lib/h.js`; build inside `await RSH.ready()`, register the timeline
last. Spec `style-h.md`, numbers `teardowns/style-h/smirnov_ads.md`. Contract: `RSH.x(container, props, tl, at)` →
element; absolute timeline seconds; seek-safe fromTo/set; deterministic; stacks leave only at `until` (blur 0.15 s).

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

### Verification (demo)
`assets/style-h/demo/` — 24 s, 8 clips, 7 layout uses (headKinetic ×3, statementCard, uiDemo, number, list, cta),
lint 0 errors, rendered with sound (`audio.wav`: voice placeholder + 144-BPM bed + light kit SFX, −14.0 LUFS / −1 dBTP).
```

## 6. `SKILL.md`

Frontmatter description: "in eight styles (… G "Editorial Selfie", H "Before/After Edit") …".
Style line in the picker list (after G):

> · H "Before/After Edit" (the client's light talking head with kinetic triple stacks in the upper third — small
> typed lead words, one accent-colour script word, one heavy word with a square accent period, brush crosses and a
> segmented progress bar; the footage shrinks into white pages for price / statement, an editing-app UI demo, a
> counter with a clip grid and dark title cards; one accent (red / blue / brand) drives everything; 144-BPM bed with
> a drop, no edit SFX — needs light footage; best for offers, courses, services, SaaS demos).

Also update `assets/previews/style-{a,…,g}.jpg` → `{a,…,h}` and `references/style-{a,…,g}.md` → `{a,…,h}`.

## 7. `assets/previews/timestamps.json` and README

```json
 "h": [1.95, 3.6, 11.9, 18.9]
```
README row: `style-h.jpg` — Style H "Before/After Edit": hook triple stack with crosses · progress-bar stack ·
editor-UI white page · dark title-card list.

## 8. `assets/niches.json` — `styles.recommended` suggestions (id "H")

| niche | entry |
|---|---|
| `online_school` | `{"id": "H", "why": "Course offers are before/after promises — price on a white page, the editing-app demo and a lesson list sell the programme while the author stays on screen."}` |
| `education` | `{"id": "H", "why": "Course / intensive announcements: price reveal, lesson count and a programme list as dark cards, with the teacher's face in every page."}` |
| `it_saas` | `{"id": "H", "why": "The editor-UI page, progress bar and counter turn a founder's talking head into a product demo without screen-recording."}` |
| `personal_brand` | `{"id": "H", "why": "Expert services and mini-courses: one-word punchlines in a heavy grotesk with a hand-written accent read premium and stay legible."}` |
| `beauty` | `{"id": "H", "why": "Service + price offers (packages, before/after results) on light salon footage; the accent recolours to the brand."}` |
| `ecommerce` | `{"id": "H", "why": "Offer + price + feature list on white pages, the seller on camera — clean, no meme SFX."}` |
| `finance` / `real_estate` | optional `H` for offer reels (price/rate on a white page, steps as dark cards) |
Avoid for `religion_spirituality` (sales-ad grammar) and for dark/moody footage niches (`food_cafe` evening shoots).

## 9. `references/contracts.md` (if the caption contract lists per-style emphasis fields)
Add "Style H emphasis": `phrase.emph = {i: <BIG word index>, script?: <script word index>}`; words after BIG become
the script's tag ("всего" + "за"); phrases ≤ 5 words / ≤ 34 chars; `hide − t(BIG) ≥ 0.5 s`.

## 10. `references/director.md` / `layouts.md` (one paragraph each)
Director: pick H when the brief has an **offer** (price, lessons, package) and light footage; plan a white page every
3–6 s (statementCard for price, uiDemo for "how it works", number for quantities, list for programme / features),
≥ 4 layouts per 20 s, never two identical white pages back to back; the stack grammar (LEAD / SCRIPT / BIG) is
binding — the director marks the BIG and SCRIPT word per phrase.
