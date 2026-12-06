# Style I — integration snippets for shared files

Style I ("Red Product Demo") was built in isolation: only `assets/style-i/`, `references/style-i.md`,
`references/teardowns/style-i/` and `assets/previews/style-i.jpg` were written. Apply the snippets below to the
shared files (all are additive; nothing existing changes meaning). Pack = global `RSI`, tokens scoped `.rsi`,
lib copied as `lib/i.js` + `lib/tokens-i.css` (+ `lib.js` / `tokens.css` when style == "i"), like style g.

## 1. `scripts/assemble.py`

```python
# transitions: hard cut is the style default (UI fades / blur dissolves live inside page scenes)
TX_DEFAULT = {..., "g": "cut", "i": "cut"}
HARD_CUT_STYLES = ("f", "g", "i")

# captions: RSI.captionTrack renders the plan (small captions on head ranges, hard swaps; CTA keyword = orange)
CAP_STYLE["i"] = {"rsi": True}
```
Pack loading needs no change (`packs = {...}.get(style, [style])` → `["i"]`, copied as `tokens-i.css`, `i.js`). Add a comment:
`# style "i" (Red Product Demo) is self-contained: pack i only; its caption track is built by RSI.captionTrack`.

Caption branch (next to the `rsg` branch):
```python
    elif capres and CAP_STYLE.get(style, {}).get("rsi"):
        cap_css = ".rs-cap-i { position: absolute; inset: 0; z-index: 900; pointer-events: none; }"
        body.append('    <div id="rs-captions" class="rs-cap-i"></div>')
        cap_lines.append("      RSI.captionTrack(document.getElementById(\"rs-captions\"), "
                         + json.dumps({"y": capres["y"], "phrases": capres["phrases"]}, ensure_ascii=False) + ", tl);")
        (comp / "captions.json").write_text(json.dumps(capres, ensure_ascii=False, indent=1))
```
Background + async build (RSI waits for fonts before measuring display lines):
```python
    bg = a.bg or (... "#000000" if style in ("f", "g", "i") else ...)
    if style in ("g", "i"):
        ready = "RSG" if style == "g" else "RSI"
        script_body = (f"      (async function () {{\n        await {ready}.ready();\n        const tl = gsap.timeline({{ paused: true }});\n"
                       + tl_code + '\n        window.__timelines["main"] = tl;\n      })();')
```
Note: Style I references are **25 fps**; the assembler stays at 30 fps (all RSI timings are in seconds).

## 2. `scripts/captions.py`

```python
STYLE_Y = {"d": 1470, "f": 1328, "g": 1335, "i": 1000}   # i: chest band, small captions (split: 972 set by the scene)
STYLE_LIMITS = {"f": (3, 22), "g": (4, 24), "i": (2, 16)} # i: 1–2 words per caption, hard swaps
FOOTAGE_STYLES = ("d", "f", "g", "i")                    # captions only over head scenes / ranges
```
Typography (documentation for the plan; rendered by RSI): Inter Tight 500, 64 px, −0.04 em, white, lowercase
(acronyms keep case), shadow `0 2px 10px rgba(0,0,0,.45)`, no scrim, no karaoke, no highlight colour.
CTA keyword: after `build()`, mark the final phrase's keyword (`brief.cta_keyword`, e.g. "схема"):
```python
    if style == "i":
        kw = str(brief.get("cta_keyword") or "").lower().strip("«»\"")
        for p in phrases[-3:]:
            for k, w in enumerate(p["words"]):
                if kw and w["w"].lower().strip("«».,!?\"") == kw:
                    p["key"] = k
```
Page scenes carry their own big words (`RSI.bigWords` inside the scene); if the director wants the assembler to
draw big words over a motion range instead, set `p["kind"] = "big"` for phrases in those ranges (RSI.captionTrack
renders them as big single words at y 960, one word per phrase: use limits (1, 16) for those ranges).

## 3. `scripts/brand.py`

```python
def pack_i(br: dict, R: Report):
    """Style I: brand accent → title band / row bars / list accents; the crimson page may be re-based onto a dark
    brand red only (keeps the style's identity); white display text must keep ≥ 7:1 on the page centre."""
    acc, acc2 = br["accent"], br.get("accent2")
    rules, js = {}, {}
    band = R.fit("i.accent (title band, bars)", acc, [("I red page", "#880B0D"), ("I light page", "#FAECEB")], 3.0, "ui")
    rules["--rsi-accent"] = band; js["accent"] = band
    if acc2:   # optional page re-base (only when accent2 is a red/burgundy hue, 345°–25°)
        L, C, H = rgb_to_oklch(parse_hex(acc2))
        if H >= 345 or H <= 25:
            hi, mid, lo, edge = (lch_hex(0.42, min(C, .17), H), lch_hex(0.37, min(C, .15), H),
                                 lch_hex(0.31, min(C, .13), H), lch_hex(0.28, min(C, .12), H))
            rules.update({"--rsi-red-hi": hi, "--rsi-red-mid": mid, "--rsi-red-lo": lo, "--rsi-red-edge": edge})
            js.update({"redHi": hi, "red": mid})
    css = [".rsi { " + " ".join(f"{k}: {v};" for k, v in rules.items()) + " }"]
    return css, js

PACKS = {..., "g": pack_g, "i": pack_i}
STYLE_PACKS = {..., "g": ["g"], "i": ["i"]}
FONT_VARS = {..., "i": (".rsi", ["--rsi-sans"])}   # the squeezed display face + serif greeting stay fixed
```
Fixed tokens (never branded): CTA orange gradient, light page `#FAECEB`, ink `#710002`, card `#111111`, grid alphas.

## 4. `references/audio-policy.md` — new column "Style I "Red Product Demo""

| row | Style I |
|---|---|
| Voice | footage voice (cleanup.py) or TTS, dense ≈ 190–210 wpm, every breath cut, compressed (ref LRA 1.6–2.1), −14 LUFS |
| Music | sub-heavy electronic hip-hop / trap-lite beat 120–130 BPM ≈ 9 LU under the voice; t = 0 sub boom + up-sweep, beat drops in on the first page cut, fades out over the last 2.5–3 s (CTA lands dry). Fallback `music_local.py --mood soft-subbass --bpm 123` |
| SFX | ≈ 1 per 4–6 s, only scene-type changes and UI events: `whoosh_short` leading each scene-type cut (cut − 0.18), `whoosh_air` into a blur dissolve, `tick` + soft `notification` on a file drop, `pop`s on logo tiles, `impact_soft` on the CTA keyword; none on word/caption swaps, typing or list items |
| Master | −14 LUFS, −1 dBTP; whoosh peaks ≈ 6 dB below voice peaks; bed passes the mix.py gap check at 7–11 dB |

Style I `calm` variant (if the brief asks): same arrangement with `soft-subbass` at 12 dB gap, whooshes only on
head ↔ page cuts.

## 5. `references/components.md` — new section

```md
## Style I — "Red Product Demo" (crimson grid page + real UI + big single words) · `assets/style-i/`
Load: GSAP → runtime.js → tokens-i.css → i.js; build inside `await RSI.ready()`. Contract `RSI.x(container, props, tl, at)`.
- Page: `RSI.page(c, {theme:'red'|'light'|'dark', handle:'@x', drift:{dur,to}})` → `.cam` (grid + handle zoom with it); `RSI.camera(node, tl, keys, {from, origin, setAt})`.
- Type: `RSI.bigWords(c, {words:[{w,at}], until, y=960})` hard swaps · `RSI.captions(c, {words:[{w,at,key?}], y=1000})` small head captions, `key` = orange CTA keyword · `RSI.list(c, {items:[{text,at}], top})` blur-rise steps · `RSI.band(c, {words})` hook title band.
- UI: `RSI.window(c, {left,top,width,height, content})` · `RSI.chat(c, {name, greeting?, prompt, typeAt, attach:{src|build,at}, chips})` · `RSI.type(node, text, tl, at)` · `RSI.phone(c, {content, words, cx, cy, height})` · `RSI.ui.app(c, {title, rows, taps, checks}, tl)` · `RSI.ui.cover(c, {kind, title})`.
- Diagrams: `RSI.tree(c, {root, labels:[{text,at}]})` · `RSI.cards(c, {items:[{label,title,lines,at}], cy})` · `RSI.grid(c, {items, cols, cw, ch, at, stagger})` · `RSI.rows(c, {rows, prompt})` · `RSI.logos(c, {a, b, cy, at})` · `RSI.tile(c, {cx,cy,size,bg,svg|text,at})` · `RSI.callouts(c, {clips, labels})`.
- Footage: `RSI.footage(c, {node|src|transparent, box?})` (labelled slot otherwise; never a drawn person).
- Transitions: `RSI.tx.blurIn(tl, page, at)` · `RSI.tx.zoomIn(tl, page, at)` · `RSI.fadeIn` · `RSI.ghostIn`; hard cut otherwise.
- Layouts: `RSI.layout.{hook, statement, head, cta, split, window, chat, phone, tree, cards, grid, logos, callouts, rows}(clip, spec, tl, at)`.
- Captions in assembled runs: `RSI.captionTrack(c, plan, tl)`. Audit: `RSI.audit(root)`.
Spec: `references/style-i.md`; demo `assets/style-i/demo/` (prepare.sh, build_audio.py).
```

## 6. `SKILL.md`

Description: "in seven styles (…, G "Editorial Selfie")" → "in eight styles (…, G "Editorial Selfie", I "Red Product
Demo")" (coordinate the count with style H). Previews fallback list `style-{a,…,g,i}.jpg`. Style menu line:

> · I "Red Product Demo" (screen-first tutorial on a deep crimson grid page: real screen recordings in desktop-window / phone / chat-prompt mockups with camera push-ins, big single condensed words hard-cutting on every spoken word, diagrams that build on the voice — tree, dark card stack on a pale-pink page, reel grid, logo link — short talking-head blocks or a split screen with small word captions, CTA keyword in orange; sub-heavy beat + whooshes on scene changes — best for tutorials, product / AI-tool demos, content-production workflows; footage optional, screens required).

Specs list: `references/style-{a,…,g,i}.md`. Add a "Style I" section mirroring the Style G one (pack path,
`await RSI.ready()`, layouts list, "screens come from materials or `scripts/broll.py` screen capture; never
third-party product UI from references").

## 7. `assets/previews/timestamps.json` + README

```json
 "i": [8.3, 16.5, 19.6, 26.0]
```
README line: `style-i.jpg — I "Red Product Demo": tree diagram on the crimson grid page · desktop window with the
chat prompt + blur-rise step list · dark card stack on the pale-pink page · CTA keyword in orange over the head.`
Rebuild: `bash scripts/make_previews.sh i assets/style-i/demo/style-i-demo.mp4 8.3 16.5 19.6 26.0`.

## 8. `assets/niches.json` — suggestions (add "I" to `recommend` with these reasons)

| niche | why |
|---|---|
| AI / automation / no-code | "Screens of the tool + push-ins make a workflow readable on a phone." |
| SaaS / IT products / startups | "Product demo grammar: real UI, step diagrams, logo link for integrations." |
| Marketing / SMM / content production | "The reference niche: content workflows, reel grids, analysis cards." |
| Online education / courses / coaches who teach software | "Step-by-step tutorial pace with a short face block." |
| Agencies / freelancers (design, video, dev) | "Shows the process and the portfolio grid in one reel." |
| HR-tech / recruiting platforms | "Demo of the platform screens + split screen with the founder." |
Avoid for: faith / reflective / medical-sensitive topics (use G/F), food & beauty (needs product visuals, not UI).

## 9. Other files
- `references/director.md`: Style I scene kinds — head scenes `kind:"head"` (captions from the track), page scenes
  `kind:"motion"` with `layout` ∈ the table in `style-i.md` §5; brief field `cta_keyword`; materials must list
  `screens[]` (recordings/screenshots); if none, plan `broll.py` screen captures of the client's product.
- `references/contracts.md`: optional `brief.cta_keyword` (string) and caption phrase fields `kind:"big"`, `key:int`
  for style i.
- `references/branding.md`: Style I row — brand accent → title band / bars; accent2 (red hues only) → page re-base;
  fixed: CTA orange, light page, ink, cards.
- `scripts/lint_scenes.py` / `qa.py`: nothing required; optional check "handle absent on head scenes".
