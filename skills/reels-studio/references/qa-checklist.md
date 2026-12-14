# QA checklist

## Automatic (`scripts/qa.py`, must all pass)
- Duration = plan ±0.1 s · 1080×1920 · 30 fps · H.264 + AAC.
- Integrated loudness −14 ±1 LUFS, true peak ≤ −1 dBTP.
- No unintended black/frozen segments.
- Headline/caption reveal times within ±0.12 s of planned word times.
- Talking-head modes: caption track covers ≥ 98 % of spoken words in caption ranges; every caption word on screen −0.10…+0.05 s around its onset (`caption_coverage`, `caption_sync`).
- Centred layouts: content centre x within ±24 px of 540 (`centering`, warn); caption line centred (`caption_centering`).
- Audio checks from `scripts/qa_audio.py` (merged when present).

- Plan variety (`qa.py --plan-only` too): every scene has a layout, no layout twice in a row, one layout ≤ 30 %, component not reused within 3 scenes.

## Visual (QA agent eyeballs `qa/sheet.jpg` + per-scene snapshots)
Shared
- [ ] Content block centred in the live area; lower 40 % of the frame never empty while the top is crowded; no empty containers; nothing overlaps text.
- [ ] No drawn people/faces; no emoji/CSS blobs as hero visuals; scenes don't all share one structure.
- [ ] No pure #000/#FFF backgrounds; grid/dots barely visible, not dominant.
- [ ] Words never re-centre/bounce while revealing; nothing clipped at frame edges; safe zone: keep text out of top 8% and bottom 15% (Reels UI).
- [ ] Text has no exit animation except with its scene.
- [ ] Transitions land in speech pauses; every boundary (head ↔ motion too) is a visible transition, never a hard switch (step through ±0.3 s at 30 fps); the head footage keeps moving through the overlap.
- [ ] No element pops in: every entrance is eased ≥ 0.25 s (`lint_scenes.py` warnings resolved).
- [ ] Spelling correct in target language (uz Latin script: oʻ/gʻ apostrophes; kk Cyrillic: ә ғ қ ң ө ұ ү һ і).
Style A
- [ ] Headlines lowercase keywords (not subtitles), 2–4 words, ≤ 2 lines.
- [ ] Blur on every entrance and transition; motion blur on whips.
- [ ] One glossy 3D hero object per scene; no flat icons, no raw screenshots without frame treatment.
- [ ] No music, no SFX.
Style B
- [ ] Chrome visible (breadcrumb + page dots), active dot matches chapter.
- [ ] Headline one line, SF-like bold 108 px (shrunk if long), kicker thin grey.
- [ ] Only Apple system colours; soft shadows (no black drop shadows on dark).
- [ ] Previous content dims to ~50 % when focus moves.
- [ ] Music not under the hook; clicks only on interactions.
Talking head
- [ ] No leftover silences > 0.6 s, no filler words, no jump in audio level at cuts.
- [ ] Punch-ins alternate; overlays in chest band only; captions one line synced to words (assembler caption track: 1–4 words, lower third y 1250–1500, never over the face).
Style H (Before/After Edit)
- [ ] Every stack = LEAD (1–4 small words) / ONE script word (accent colour, ≤ ≈ 12 letters) / ONE BIG word with a square accent period (none on ₸); script overlaps the BIG cap zone; BIG baseline ≈ y 800 on the head.
- [ ] BIG lands on its onset, stacks held ≥ 0.5 s after it, 0.15 s blur-out swaps; one stack on screen at a time.
- [ ] White page every 3–6 s, ≥ 4 layouts per 20 s, never two identical white pages back to back; framed video = the speaker's real footage.
- [ ] Light footage (dark type readable); one accent drives period / crosses / bar / script; no punch-ins, whips or flashes; no edit SFX beyond the light cue map.
Style J (Studio Explainer)
- [ ] Tiny 38 px white captions on the chest just under the chin (split: lower part of the top half) — never at the top, never on the face, no box.
- [ ] Title / wordmark / bars sit BEHIND the speaker (baked matte, clean edges) and stay readable; bars equal width, evenly spaced, anchored below the frame, none cut off; the arrow is whole, in front, above the head; no 3D objects or emoji anywhere — flat 2D pages, flat icons.
- [ ] Split = orange 8 px seam + violet / B&W B-roll; cards scroll with outlined numerals; stock photos credited in CREDITS.txt (CC0 / CC-BY).
- [ ] Only facts the client said on pages; quiet bed (16–19 dB under voice, or the client's requested gap), whooshes only on page cuts, end-card riser + hit, no word pops.
Style I (Red Product Demo)
- [ ] Big words: squeezed condensed caps, one line, hard cuts on every word (never animated), centre y ≈ 960; never over busy UI.
- [ ] Small head captions 1–2 words, lowercase white, no box, no coloured words except the orange CTA keyword; handle on page scenes only.
- [ ] Push-ins scale the UI only (≤ 2.5×), not the page grid; light page ≤ 40 % of page time; no layout twice in a row except `statement`.
- [ ] Screens are the client's own (materials / broll.py) — no reference creator's UI, covers, handle or CTA keyword.
- [ ] Sub-heavy beat audible, whooshes only on scene-type cuts, fades out so the CTA keyword lands dry.
Style G (Editorial Selfie)
- [ ] Every stack = small lead words + ONE emphasis word (closer may have two); emphasis fitted (≤ 700 px, short words XL), lowercase, no punctuation; interlock tight (lead baseline → emphasis x-top ≈ 6 px), spread/tuck lines hug the emphasis edges.
- [ ] Treatments match meaning (value yellow · devotion pink glow · reflection serif · warning red · duty white); only glow-pink / glow-yellow glow; ≥ 3 treatments; red ≤ 30 % of stacks.
- [ ] Words reveal on their onset (never early), 3-frame fade + small rise; stacks swap hard; emphasis stacks readable ≥ 0.8 s.
- [ ] Stacks on the chest band (emphasis centre ≈ y 1335), never over the mouth/chin, never below y 1500.
- [ ] Inserts front-loaded (first ≈ 15 s); mint insert entered with a 1-frame white flash; head uncut, no punch-ins.
- [ ] **Sensitive content (religious topics):** no faces of prophets, companions or holy figures anywhere (light / silhouette only); no AI-generated calligraphy or Arabic of holy names (client file, client-verified); honorifics exactly as supplied; calm sound, no meme SFX; same care for any faith.
