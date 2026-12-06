/* reels-studio · Style H "Before/After Edit" — component library (global RSH)
 * Spec: references/style-h.md · measurements: references/teardowns/style-h/smirnov_ads.md
 * Load order: GSAP → lib/runtime.js (RS) → lib/tokens-h.css → lib/h.js. Build inside `await RSH.ready()` (fonts incl.
 * Kazakh glyphs; stacks are measured at build time: baselines, big-word width fit), register the timeline last.
 *
 * Model: a clean, light talking-head edit. The real head footage (warm wall, subject in the lower 60 %) carries a
 * KINETIC TRIPLE STACK in the upper third: small LEAD words (Inter Tight 400) / one SCRIPT accent word in the accent
 * colour (Great Vibes, written on left→right) / one BIG bold word (Inter Tight 800, letters touching) closed by a
 * SQUARE period in the accent colour. Around it: brush crosses, a white haze, a segmented progress bar, an icon tile.
 * The edit cuts to WHITE STATEMENT PAGES (the footage shrinks into a rounded frame) for price / statement, an
 * editing-app UI mock, a counter with a clip grid, and a list of dark title cards; then expands back to the head.
 * Accent theme red (default) | blue | brand colour — one accent drives period, crosses, bar, chips, script.
 *
 * Contract (references/contracts.md):  RSH.<builder>(container, props, tl, at) → HTMLElement
 *   - times are absolute seconds on the timeline you pass (the demo uses the one main timeline); seek-safe
 *     fromTo / set only; deterministic (RS.rand); text never exits on its own — a stack leaves at `until`
 *     (blur-out 0.15 s, the reference's swap) or with its clip.
 *   - layouts: RSH.layout.<id>(clip, spec, tl, at) → layer (.parts).  ids: head, headKinetic, statementCard,
 *     uiDemo, number, list, cta.
 *   - RSH.captionTrack(container, plan, tl) renders the assembler's caption plan (scripts/captions.py, style "h").
 * People: a human is ALWAYS real footage (`media.node` = framework <video>, `media.src` = photo / poster) or a
 * labelled neutral slot. This library never draws a person.
 */
(function () {
  "use strict";
  const RS = window.RS || {};
  const RSH = { version: "1.0.0" };
  const el = (tag, cls, parent, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = (e, o) => { Object.assign(e.style, o); return e; };
  const px = (n) => `${Math.round(n * 10) / 10}px`;
  RSH.el = el;
  /** Later state change on a node that already has a tween: never renders before its start (seek-safe). */
  function ft(tl, target, from, to, at) { return tl.fromTo(target, from, Object.assign({ immediateRender: false }, to), at); }
  RSH.ft = ft;

  /* ------------------------------------------------------------------ *
   * Measured constants (teardown §3–§6), full-frame px (= reference card px × 2)
   * ------------------------------------------------------------------ */
  RSH.W = 1080; RSH.H = 1920; RSH.CX = 540;
  /** Triple stack on footage: anchored on the BIG word's baseline (ref 796). Lead baseline = y − 246, script
   *  baseline = y − 142 (script descenders cross into the big word — that overlap is the look). */
  RSH.STACK = { y: 800, lead: 52, script: 124, tag: 52, boldMax: 182, boldMin: 96, boldMaxW: 880,
    dLead: 246, dScript: 142, dLeadNoScript: 0.86 };
  /** Motion (frames @30): lead slide 6 f, script write 7–11 f, big word 6 f with horizontal motion blur, exit 4–5 f. */
  RSH.M = { leadSlide: 0.2, leadDx: 46, typeCps: 26, scriptMin: 0.22, scriptMax: 0.42, scriptPerChar: 0.045,
    boldDur: 0.22, boldDx: 70, boldBlur: 26, dotDelay: 0.1, exit: 0.15, exitBlur: 12, drift: 0.025,
    shrink: 0.26, expand: 0.22, morph: 0.3, defocus: 0.22 };
  /** Framed video on the white page (ref card 58,410 422×238 → full) and the editor preview frame. */
  RSH.FRAME = { x: 116, y: 820, w: 848, h: 476, r: 44 };
  RSH.PREVIEW = { x: 404, y: 590, w: 272, h: 480, r: 28 };
  RSH.THEMES = {
    red: { accent: "#E51828", script: "#C2273A", blob: "#F5CBCC", pale: "#F59AA0", empty: "#3A2224" },
    blue: { accent: "#2EAEFC", script: "#5DA7D3", blob: "#CFE6F7", pale: "#9ED6FB", empty: "#1B343F" },
  };
  /** Letters Great Vibes does not carry (Kazakh-specific + Uzbek modifier letters) → the word uses --rsh-script-kk. */
  RSH.KK_RE = /[ӘәҒғҚқҢңӨөҰұҮүҺһʻʼ]/;
  /** Baseline / x-height per family at line-height 1 (fractions of the font size), refined in ready(). */
  RSH.MET = { sans: { base: 0.84, xh: 0.545, cap: 0.727 }, bold: { base: 0.84, xh: 0.55, cap: 0.727 }, script: { base: 0.80, xh: 0.32, cap: 0.6 } };

  /** Wait for the faces (incl. Kazakh glyphs) and measure baseline / x-height of each family. */
  RSH.ready = function () {
    const f = document.fonts;
    const sample = "ӘәҒғҚқҢңӨөҰұҮүҺһІі абвгдежзийклмнопрстуфхцчшщъыьэюя АБВГ aoʻgʻ 0123456789 ₸%";
    const specs = ["400 52px 'Inter Tight'", "500 40px 'Inter Tight'", "800 180px 'Inter Tight'", "900 74px 'Inter Tight'",
      "400 124px 'Great Vibes'", "400 92px 'Bad Script'"];
    const fams = { sans: "400 200px 'Inter Tight'", bold: "800 200px 'Inter Tight'", script: "400 200px 'Great Vibes'" };
    const done = () => {
      try {
        const c = document.createElement("canvas").getContext("2d");
        Object.keys(fams).forEach((k) => {
          c.font = fams[k];
          const mx = c.measureText("x"), mh = c.measureText("H");
          const fa = mh.fontBoundingBoxAscent, fd = mh.fontBoundingBoxDescent;
          if (fa > 50 && fd > 0) {
            RSH.MET[k] = { base: ((200 - fa - fd) / 2 + fa) / 200, xh: mx.actualBoundingBoxAscent / 200, cap: mh.actualBoundingBoxAscent / 200 };
          }
        });
      } catch (e) { /* keep defaults */ }
    };
    if (!f || !f.load) { done(); return Promise.resolve(); }
    return Promise.all(specs.map((s) => f.load(s, sample).catch(() => null))).then(() => f.ready).then(done);
  };

  /** Accent theme on any element (usually the root or a layer): 'red' | 'blue' | {accent, script?, blob?, pale?, empty?}. */
  RSH.theme = function (node, t) {
    const o = typeof t === "string" ? RSH.THEMES[t] || RSH.THEMES.red : Object.assign({}, RSH.THEMES.red, t || {});
    const set = (k, v) => v && node.style.setProperty(k, v);
    set("--rsh-accent", o.accent); set("--rsh-script", o.script || o.accent); set("--rsh-blob", o.blob);
    set("--rsh-accent-pale", o.pale); set("--rsh-bar-empty", o.empty);
    return node;
  };

  /* ------------------------------------------------------------------ *
   * Layers & media
   * ------------------------------------------------------------------ */
  /** Full-frame `.rsh` layer. kind: 'head' (transparent, footage goes in) | 'page' (white statement page + blobs). */
  RSH.layer = function (container, props = {}) {
    const k = props.kind || "head";
    const L = el("div", "rsh rsh-layer" + (k === "page" ? " rsh-page" : "") + (props.cls ? " " + props.cls : ""), container);
    if (props.theme) RSH.theme(L, props.theme);
    if (k === "page") RSH.blobs(L, props.blobs);
    L.kind = k;
    return L;
  };
  /** Soft accent glows in the page corners (ref: bottom-right always, top-left on some pages). */
  RSH.blobs = function (container, which = "br") {
    const B = el("div", "rsh-blobs", container);
    if (which === "none") return B;
    if (/br/.test(which)) css(el("div", "rsh-blob", B), { left: "760px", top: "1560px", width: "620px", height: "620px" });
    if (/tl/.test(which)) css(el("div", "rsh-blob", B), { left: "-260px", top: "-200px", width: "640px", height: "560px", opacity: ".8" });
    return B;
  };
  /** Media box: footage (`node` = framework <video> moved in, or `src` image) or a labelled neutral slot.
   *  rect {x,y,w,h,r}; default full frame. Returns the box (animate it for shrink / expand / morph). */
  RSH.media = function (container, props = {}) {
    const r = props.rect || { x: 0, y: 0, w: RSH.W, h: RSH.H, r: 0 };
    const box = el("div", "rsh-media" + (props.small ? " small" : ""), container);
    css(box, { left: px(r.x), top: px(r.y), width: px(r.w), height: px(r.h), borderRadius: px(r.r || 0) });
    const m = props.media || {};
    if (m.node) box.appendChild(m.node);
    else if (m.src) { const i = el("img", "", box); i.src = m.src; i.alt = ""; if (m.pos) i.style.objectPosition = m.pos; }
    else el("div", "rsh-slot", box, `<b>${esc(m.label || "ваше видео")}</b>${m.sub ? `<i>${esc(m.sub)}</i>` : ""}`);
    box.rect = Object.assign({}, r);
    return box;
  };
  /** Head footage base, optionally opening from defocus (ref 0.00–0.20 s: blur 16 → 0). */
  RSH.footage = function (container, props = {}, tl, at = 0) {
    const box = RSH.media(container, props);
    if (props.defocus && tl) tl.fromTo(box, { filter: "blur(16px)" }, { filter: "blur(0px)", duration: RSH.M.defocus, ease: "power2.out" }, at);
    if (props.push && tl) tl.fromTo(box, { scale: 1 }, { scale: 1 + props.push, duration: props.pushDur || 2, ease: "none" }, at);
    return box;
  };
  const rectCss = (r) => ({ left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: r.r || 0 });

  /* ------------------------------------------------------------------ *
   * Transitions (teardown §6)
   * ------------------------------------------------------------------ */
  RSH.tx = {
    /** Head → white page: the full-frame footage shrinks into a rounded frame (0.26 s power3.out) with a white
     *  14 px rim that thins out and a 6 px blur that clears; the page is already white behind it. */
    shrink(box, to, tl, at, o = {}) {
      const from = { x: 0, y: 0, w: RSH.W, h: RSH.H, r: 0 };
      tl.fromTo(box, Object.assign(rectCss(from), { boxShadow: "0 0 0 14px #FFFFFF", filter: "blur(6px)" }),
        Object.assign(rectCss(to), { boxShadow: "0 0 0 0px #FFFFFF", filter: "blur(0px)", duration: o.dur || RSH.M.shrink, ease: "power3.out" }), at);
      box.rect = Object.assign({}, to);
    },
    /** White page → head: the frame grows back to full frame, blurred, and clears on landing (ref A 10.0 s). */
    expand(box, from, tl, at, o = {}) {
      const to = { x: 0, y: 0, w: RSH.W, h: RSH.H, r: 0 };
      tl.fromTo(box, Object.assign(rectCss(from), { filter: "blur(10px)" }),
        Object.assign(rectCss(to), { filter: "blur(0px)", duration: o.dur || RSH.M.expand, ease: "power3.out" }), at);
      box.rect = Object.assign({}, to);
    },
    /** Frame → frame on the white page (price frame → editor preview): FLIP of the rect. */
    morph(box, from, to, tl, at, o = {}) {
      tl.fromTo(box, rectCss(from), Object.assign(rectCss(to), { duration: o.dur || RSH.M.morph, ease: "power3.inOut" }), at);
      box.rect = Object.assign({}, to);
    },
    /** Blur-out of any block (stack swap / page content leaving). */
    out(node, tl, at, o = {}) {
      ft(tl, node, { opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: `blur(${o.blur ?? RSH.M.exitBlur}px)`, duration: o.dur || RSH.M.exit, ease: "power1.in" }, at);
    },
  };

  /* ------------------------------------------------------------------ *
   * Kinetic triple stack
   * ------------------------------------------------------------------ */
  const wordsOf = (spec) => {
    if (spec == null) return [];
    if (typeof spec === "string") return [{ w: spec }];
    if (Array.isArray(spec)) return spec.map((x) => (typeof x === "string" ? { w: x } : x));
    return [spec];
  };
  const textOf = (ws) => ws.map((w) => w.w).join(" ");
  /** Place a single-line div so that its baseline sits at `base` (px). */
  function placeLine(node, size, base, met) {
    css(node, { fontSize: px(size), top: px(base - met.base * size), height: px(size) });
  }

  /**
   * Lead line. mode 'slide' (hook: from the right with blur + a white streak) | 'type' (per-char with an accent
   * caret, chars paced through each word's onset) | 'fade'.
   * props: {words:[{w,at}]|string, at, y (baseline), size=52, mode='type', dx=0}
   */
  RSH.lead = function (container, props = {}, tl, at) {
    const ws = wordsOf(props.words);
    const size = props.size || RSH.STACK.lead;
    const L = el("div", "rsh-line rsh-lead", container);
    placeLine(L, size, props.y, RSH.MET.sans);
    if (props.dx) L.style.left = px(props.dx);
    const t0 = props.at ?? ws[0]?.at ?? at;
    const mode = props.mode || "type";
    if (mode === "type") {
      const text = textOf(ws);
      L.innerHTML = [...text].map((c) => `<span class="c">${c === " " ? " " : esc(c)}</span>`).join("");
      const cs = [...L.querySelectorAll(".c")];
      // char times: each word types from its onset at typeCps (never before t0)
      const times = []; let i = 0;
      ws.forEach((w, wi) => {
        const ta = Math.max(t0, w.at ?? t0 + wi * 0.25);
        const n = w.w.length + (wi < ws.length - 1 ? 1 : 0);
        for (let k = 0; k < n; k++) times[i++] = ta + k / RSH.M.typeCps;
      });
      for (let k = 1; k < times.length; k++) times[k] = Math.max(times[k], times[k - 1] + 0.012);
      const caret = el("div", "rsh-caret", container);
      const font = `400 ${size}px "Inter Tight"`, ls = -0.035 * size;
      const full = measure(text, font, ls);
      const left0 = RSH.CX + (props.dx || 0) - full / 2;
      css(caret, { left: "0px", height: px(size * 0.95), top: px(props.y - size * 0.8) });
      cs.forEach((c, k) => {
        tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.03, ease: "none" }, times[k]);
        tl.set(caret, { x: left0 + measure(text.slice(0, k + 1), font, ls) + 4 }, times[k]);
      });
      tl.fromTo(caret, { opacity: 0 }, { opacity: 1, duration: 0.01 }, times[0]);
      const tEnd = times[times.length - 1] + 0.35;
      ft(tl, caret, { opacity: 1 }, { opacity: 0, duration: 0.01 }, tEnd);
      L.caret = caret; L.tEnd = tEnd;
    } else {
      L.textContent = textOf(ws);
      if (mode === "slide") {
        const m = RSH.M;
        tl.fromTo(L, { x: m.leadDx, opacity: 0, filter: "blur(8px)" }, { x: 0, opacity: 1, filter: "blur(0px)", duration: m.leadSlide, ease: "power3.out" }, t0);
        const sk = el("div", "rsh-streak", container);
        const textW = measure(L.textContent, `400 ${size}px "Inter Tight"`, -0.035 * size);
        css(sk, { width: "150px", left: px(RSH.CX - textW / 2 - 170), top: px(props.y - size * 0.3) });
        tl.fromTo(sk, { opacity: 0, x: 120, scaleX: 0.4 }, { opacity: 0.95, x: 0, scaleX: 1, duration: 0.18, ease: "power2.out" }, t0);
        ft(tl, sk, { opacity: 0.95 }, { opacity: 0, duration: 0.25, ease: "power1.in" }, t0 + 0.2);
      } else {
        tl.fromTo(L, { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power2.out" }, t0);
      }
    }
    return L;
  };
  let _cv = null;
  /** Canvas text width (deterministic, no layout needed); ls = letter-spacing in px. */
  function measure(text, font, ls = 0) {
    _cv = _cv || document.createElement("canvas").getContext("2d");
    _cv.font = font;
    if ("letterSpacing" in _cv) { _cv.letterSpacing = `${ls}px`; return _cv.measureText(text).width; }
    return _cv.measureText(text).width + ls * [...text].length;
  }
  RSH.measure = measure;

  /**
   * Script accent word, written on left→right (clip wipe + a light point at the pen), optional small grotesk tag
   * after it on the same baseline ("всего за", "паузы, субтитры") and an optional swash under it.
   * props: {text, at, y (baseline), size=124, tag:{text, at}, flourish:bool, dx=0}
   */
  RSH.script = function (container, props = {}, tl, at) {
    const size = props.size || RSH.STACK.script;
    const L = el("div", "rsh-line rsh-script", container);
    placeLine(L, size, props.y, RSH.MET.script);
    if (props.dx) L.style.left = px(props.dx);
    const w = el("span", "w", L, esc(props.text || ""));
    if (RSH.KK_RE.test(props.text || "")) L.classList.add("kk");   // Great Vibes lacks these → whole word in Bad Script
    const t0 = props.at ?? at;
    const m = RSH.M;
    const dur = Math.min(m.scriptMax, Math.max(m.scriptMin, (props.text || "").length * m.scriptPerChar));
    tl.fromTo(w, { clipPath: "inset(-40% 104% -60% -8%)", opacity: 1 },
      { clipPath: "inset(-40% -6% -60% -8%)", duration: dur, ease: "power1.inOut" }, t0);
    if (props.tag) {
      const tg = el("span", "tag", L, " " + esc(props.tag.text));
      const tagSize = props.tag.size || RSH.STACK.tag;
      tg.style.fontSize = px(tagSize);
      tl.fromTo(tg, { opacity: 0, filter: "blur(5px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.12, ease: "none" }, props.tag.at ?? t0 + dur);
    }
    if (props.flourish) {
      const sv = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      sv.setAttribute("class", "rsh-mark"); sv.setAttribute("width", "520"); sv.setAttribute("height", "200"); sv.setAttribute("viewBox", "0 0 520 200");
      css(sv, { left: px(RSH.CX - 120 + (props.dx || 0)), top: px(props.y - 30), overflow: "visible" });
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", "M10 30 C 120 70, 260 60, 300 120 C 330 170, 250 190, 210 150 C 170 110, 300 80, 420 110 C 470 122, 500 100, 510 80");
      p.setAttribute("fill", "none"); p.setAttribute("stroke", "var(--rsh-script)"); p.setAttribute("stroke-width", "3.2"); p.setAttribute("stroke-linecap", "round");
      sv.appendChild(p); container.appendChild(sv);
      const len = 900;
      p.setAttribute("stroke-dasharray", String(len));
      tl.fromTo(p, { attr: { "stroke-dashoffset": len } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.38, ease: "power2.out" }, t0 + dur * 0.7);
      L.flourish = sv;
    }
    L.tEnd = t0 + dur;
    return L;
  };

  /**
   * BIG word + square accent period, fitted to ≤ 880 px; arrives grey with horizontal motion blur from `dir`
   * (−1 left / +1 right) and settles dark in 6 frames, then the period pops.
   * props: {text, at, y (baseline), size (max), maxW=880, dot=true, dir=-1, keepCase, color}
   */
  RSH.bold = function (container, props = {}, tl, at) {
    const S = RSH.STACK, m = RSH.M;
    const L = el("div", "rsh-line rsh-bold", container);
    const txt = String(props.text || "").replace(/[.]+$/, "");
    const w = el("span", "w", L, esc(props.keepCase ? txt : txt.toLowerCase()));
    let dot = null;
    if (props.dot !== false) dot = el("span", "rsh-dot", L);
    let size = props.size || S.boldMax;
    L.style.fontSize = px(size);
    const maxW = props.maxW || S.boldMaxW;
    const wpx = measure(w.textContent, `800 ${size}px "Inter Tight"`, -0.065 * size) + (dot ? size * 0.21 : 0);
    if (wpx > maxW) size = Math.max(S.boldMin, size * maxW / wpx);
    placeLine(L, size, props.y, RSH.MET.bold);
    if (props.color) w.style.color = props.color;
    const t0 = props.at ?? at;
    const dir = props.dir ?? -1;
    tl.fromTo(L, { x: dir * m.boldDx, opacity: 0 }, { x: 0, opacity: 1, duration: m.boldDur, ease: "power3.out" }, t0);
    tl.fromTo(w, { color: "#A9ABAE" }, { color: props.color || "#222528", duration: 0.16, ease: "power1.out" }, t0);
    if (RS.motionBlur) RS.motionBlur(tl, w, t0, m.boldDur + 0.04, "x", m.boldBlur);
    if (dot) tl.fromTo(dot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: "back.out(2.4)" }, t0 + m.dotDelay);
    L.size = size; L.tEnd = t0 + m.boldDur;
    return L;
  };

  /**
   * The triple stack: lead / script (+tag, +flourish) / BIG word + period; white haze behind; optional crosses,
   * bubbles, icon tile, progress bar in the big word's slot; slow 2.5 % drift while held; blur-out at `until`.
   * props: {y=800, lead:{words, mode}, script:{text, at, tag, flourish}, bold:{text, at, dir, keepCase},
   *         marks:true|[...], bubbles:{at}, icon:{kind, at}, bar:{at, fill:[t..] | from,to, n=5, until},
   *         bloom=true (on footage), until}
   */
  RSH.stack = function (container, props = {}, tl, at) {
    const S = RSH.STACK;
    const y = props.y ?? S.y;
    const G = el("div", "rsh-stack", container);
    const parts = {};
    const hasScript = !!props.script;
    let firstAt = Math.min(...[props.lead && (props.lead.at ?? wordsOf(props.lead.words)[0]?.at), props.script?.at, props.bold?.at, props.bar?.at]
      .filter((v) => v != null), props.icon?.at ?? 1e9);
    if (firstAt > 1e8) firstAt = at ?? 0;   // layout `at` only as a fallback: a later stack must not start early
    if (props.bloom !== false) {
      const b = el("div", "rsh-bloom", G);
      css(b, { left: "40px", width: "1000px", top: px(y - 430), height: "560px" });
      tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out" }, firstAt);
      parts.bloom = b;
    }
    const boldSize = props.bold ? Math.min(props.bold.size || S.boldMax, S.boldMax) : S.boldMax;
    const leadY = hasScript || props.bar ? y - (props.dLead || S.dLead) : y - boldSize * S.dLeadNoScript - 22;
    if (props.lead) parts.lead = RSH.lead(G, Object.assign({ y: leadY }, props.lead), tl, firstAt);
    if (props.script) parts.script = RSH.script(G, Object.assign({ y: y - (props.dScript || S.dScript) }, props.script), tl, firstAt);
    if (props.bar) parts.bar = RSH.progress(G, Object.assign({ cy: y - 56 }, props.bar), tl, props.bar.at);
    if (props.bold) parts.bold = RSH.bold(G, Object.assign({ y }, props.bold), tl, props.bold.at);
    if (props.marks) parts.marks = RSH.marks(G, { y, set: props.marks === true ? null : props.marks, at: props.marksAt ?? firstAt + 0.1 }, tl);
    if (props.bubbles) parts.bubbles = RSH.bubbles(G, Object.assign({ x: 210, y: y - 330 }, props.bubbles), tl);
    if (props.icon) parts.icon = RSH.tile(G, Object.assign({ cy: leadY - 150 }, props.icon), tl, props.icon.at ?? firstAt);
    // slow drift (ref: the stack grows ≈ 2.5 % while held)
    const until = props.until;
    G.style.transformOrigin = `540px ${y - 120}px`;
    if (until) {
      tl.fromTo(G, { scale: 1 }, { scale: 1 + RSH.M.drift, duration: Math.max(0.1, until - firstAt), ease: "none" }, firstAt);
      RSH.tx.out(G, tl, until);
    }
    G.parts = parts;
    return G;
  };

  /* ------------------------------------------------------------------ *
   * Decorations
   * ------------------------------------------------------------------ */
  /** Brush crosses (ref: one big × top-right of the stack, two small + at left): pop from "+" to "×" with overshoot. */
  RSH.marks = function (container, props = {}, tl) {
    const y = props.y ?? RSH.STACK.y;
    const set = props.set || [{ x: 890, y: y - 310, s: 108, w: 15 }, { x: 150, y: y - 210, s: 46, w: 9 }, { x: 214, y: y + 120, s: 30, w: 7 }];
    const at = props.at ?? 0;
    const out = [];
    set.forEach((c, i) => {
      const sv = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      sv.setAttribute("class", "rsh-mark"); sv.setAttribute("viewBox", "0 0 100 100");
      sv.setAttribute("width", c.s); sv.setAttribute("height", c.s);
      css(sv, { left: px(c.x - c.s / 2), top: px(c.y - c.s / 2), overflow: "visible" });
      const sw = (c.w || c.s * 0.14) * 100 / c.s;
      sv.innerHTML = `<line x1="18" y1="18" x2="82" y2="82" stroke-width="${sw}"/><line x1="82" y1="18" x2="18" y2="82" stroke-width="${sw}"/>`;
      container.appendChild(sv);
      tl.fromTo(sv, { scale: 0, rotation: 45, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.28, ease: "back.out(2.2)" }, at + i * 0.07);
      out.push(sv);
    });
    return out;
  };
  /** Three outline bubbles rising next to a price (ref "всего за 4 980 ₸" on the head). */
  RSH.bubbles = function (container, props = {}, tl) {
    const x = props.x ?? 210, y = props.y ?? 460, at = props.at ?? 0;
    return [[0, 0, 60], [86, -44, 38], [146, -78, 24]].map(([dx, dy, s], i) => {
      const b = el("div", "rsh-bubble", container);
      css(b, { left: px(x + dx - s / 2), top: px(y + dy - s / 2), width: px(s), height: px(s) });
      tl.fromTo(b, { scale: 0, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "back.out(2)" }, at + i * 0.09);
      return b;
    });
  };
  const ICONS = {
    badge: '<svg width="86" height="86" viewBox="0 0 100 100"><path d="M50 4l11 9 14-2 5 13 13 6-2 14 9 11-9 11 2 14-13 6-5 13-14-2-11 9-11-9-14 2-5-13-13-6 2-14-9-11 9-11-2-14 13-6 5-13 14 2z" fill="#1D1D1F"/><path d="M32 51l12 12 24-26" fill="none" stroke="var(--rsh-accent)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg width="80" height="80" viewBox="0 0 100 100"><path d="M34 22v56l46-28z" fill="#fff"/><path d="M82 8l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff"/></svg>',
    check: '<svg width="76" height="76" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="var(--rsh-accent)"/><path d="M30 51l13 13 27-29" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const CURSOR = '<svg viewBox="0 0 64 64" width="64" height="64"><path d="M6 6l52 20-22 8-8 22z" fill="#fff" stroke="#1D1D1F" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  /** Icon tile above a lead (ref: white rounded square with a verified rosette; "fn" key with an accent LED + cursor).
   *  props: {kind:'badge'|'fn'|'play'|'check', cx=540, cy, size=176, cursor:bool, at, accentBg (play)} */
  RSH.tile = function (container, props = {}, tl, at) {
    const k = props.kind || "badge";
    const w = k === "fn" ? 240 : props.size || 176, h = k === "fn" ? 210 : props.size || 176;
    const cx = props.cx ?? RSH.CX, cy = props.cy ?? 370;
    const T = el("div", "rsh-tile", container);
    css(T, { left: px(cx - w / 2), top: px(cy - h / 2), width: px(w), height: px(h) });
    if (k === "fn") T.innerHTML = '<span class="fn">fn</span><span class="led"></span>';
    else T.innerHTML = ICONS[k] || ICONS.badge;
    if (k === "play") css(T, { background: "linear-gradient(180deg, color-mix(in srgb, var(--rsh-accent) 80%, #fff), var(--rsh-accent))" });
    const t0 = props.at ?? at;
    tl.fromTo(T, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" }, t0);
    if (props.cursor) {
      const c = el("div", "rsh-cursor", container, CURSOR);
      css(c, { left: px(cx + w / 2 - 10), top: px(cy - 10) });
      tl.fromTo(c, { x: 90, y: 70, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, t0 + 0.1);
      tl.fromTo(T, { scale: 1 }, { scale: 0.93, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut", immediateRender: false }, t0 + 0.45);
      T.cursor = c;
    }
    return T;
  };
  /** Translucent phone outline with a notch + cursor over the head (2nd reference's hook, 0.2–1.5 s). */
  RSH.phoneFrame = function (container, props = {}, tl, at) {
    const P = el("div", "rsh-phone", container);
    const r = props.rect || { x: 40, y: 300, w: 1000, h: 1240, r: 100 };
    css(P, { left: px(r.x), top: px(r.y), width: px(r.w), height: px(r.h), borderRadius: px(r.r) });
    css(el("div", "rsh-notch", P), { top: "26px" });
    const c = el("div", "rsh-cursor", container, CURSOR);
    css(c, { left: px(r.x + r.w / 2 + 110), top: px(r.y + 18) });
    const t0 = props.at ?? at;
    tl.fromTo(P, { scale: 1.06, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power2.out" }, t0);
    tl.fromTo(c, { x: 60, y: 40, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.3, ease: "power3.out" }, t0 + 0.15);
    if (props.until) { RSH.tx.out(P, tl, props.until); RSH.tx.out(c, tl, props.until); }
    return P;
  };

  /* ------------------------------------------------------------------ *
   * Segmented progress bar (ref: dark pill 520×120, 5 blocks 80 px, gap 20, blocks fill one by one on the words)
   * props: {n=5, cx=540, cy, at, fill:[t1..tn] | from/to (even), until (hard swap when the big word lands)}
   * ------------------------------------------------------------------ */
  RSH.progress = function (container, props = {}, tl, at) {
    const n = props.n || 5;
    const w = n * 80 + (n - 1) * 20 + 40, h = 120;
    const cx = props.cx ?? RSH.CX, cy = props.cy ?? 740;
    const B = el("div", "rsh-bar", container);
    css(B, { left: px(cx - w / 2), top: px(cy - h / 2), width: px(w), height: px(h) });
    const t0 = props.at ?? at;
    tl.fromTo(B, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: "back.out(1.8)" }, t0);
    const fills = props.fill || Array.from({ length: n }, (_, i) => (props.from ?? t0 + 0.1) + i * (((props.to ?? t0 + 0.6) - (props.from ?? t0 + 0.1)) / Math.max(1, n - 1)));
    const blocks = [];
    for (let i = 0; i < n; i++) {
      const b = el("div", "rsh-block", B), f = el("i", "", b);
      if (fills[i] != null) tl.fromTo(f, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.1, ease: "back.out(2)" }, fills[i]);
      else f.style.opacity = "0";
      blocks.push(b);
    }
    if (props.until) ft(tl, B, { opacity: 1 }, { opacity: 0, duration: 0.04 }, props.until);
    B.blocks = blocks; B.fills = fills;
    return B;
  };

  /* ------------------------------------------------------------------ *
   * Editing-app UI mock (ref A 6.5–9.9 s): preview frame + timecode chip + tool rail, timeline panel with
   * clip thumbnails, caption chips (accent / pale) lighting up on the words, waveform, moving playhead, cut marks.
   * props: {preview: media box (already placed, e.g. after a morph) | media spec, chip:{text, at} (caption on the
   *         preview), timecode='00:03:04', caps:[t...], cuts:[t...], play:{t0,t1}, at, y=1090 (panel top), thumbs:media}
   * ------------------------------------------------------------------ */
  RSH.editorUI = function (container, props = {}, tl, at) {
    const P = RSH.PREVIEW;
    const G = el("div", "rsh-ui", container);
    css(G, { position: "absolute", inset: "0" });
    const t0 = props.at ?? at;
    let prev = props.preview;
    if (!prev || !prev.nodeType) prev = RSH.media(G, { rect: P, media: props.preview || {}, small: true });
    if (props.chip) {
      const c = el("div", "rsh-pchip", G, esc(props.chip.text));
      css(c, { left: px(P.x + P.w / 2), top: px(P.y + P.h - 120), transform: "translateX(-50%)" });
      tl.fromTo(c, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)" }, props.chip.at ?? t0 + 0.6);
    }
    const tc = el("div", "rsh-chip", G, esc(props.timecode || "00:03:04"));
    css(tc, { left: px(P.x - 196), top: px(P.y + 22), width: "152px", height: "50px" });
    const rail = el("div", "rsh-tool", G);
    css(rail, { left: px(P.x + P.w + 22), top: px(P.y + 60), width: "68px", height: "300px" });
    ["✂", "T", "✦", "♪"].forEach((s, i) => { const ic = el("div", "ic" + (i === 3 ? " on" : ""), rail, `<span>${s}</span>`); ic.style.top = px(12 + i * 70); });
    tl.fromTo([tc, rail], { opacity: 0, x: (i) => (i ? 30 : -30) }, { opacity: 1, x: 0, duration: 0.25, ease: "power3.out", stagger: 0.06 }, t0 + 0.15);
    // timeline panel
    const py = props.y ?? 1090, pw = 880, px0 = 100;
    const panel = el("div", "rsh-panel", G);
    css(panel, { left: px(px0), top: px(py), width: px(pw), height: "176px" });
    tl.fromTo(panel, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" }, t0 + 0.2);
    const lbl = (s, top) => { const d = el("div", "", panel, s); css(d, { position: "absolute", left: "22px", top: px(top), fontFamily: "var(--rsh-font)", fontSize: "20px", fontWeight: "700", color: "#1D1D1F" }); };
    lbl("▶", 30); lbl("T", 98); lbl("♪", 136);
    const x0 = 60, tw = 92, th = 62, n = 8;
    for (let i = 0; i < n; i++) {
      const t = RSH.media(panel, { rect: { x: x0 + i * (tw + 6), y: 18, w: tw, h: th, r: 8 }, media: props.thumbs || { label: "" }, small: true });
      t.classList.add("rsh-thumb");
      const s = t.querySelector(".rsh-slot"); if (s) s.innerHTML = "";
    }
    const caps = props.caps || [];
    const widths = [130, 150, 110, 160, 120];
    let cx = x0;
    widths.forEach((cw, i) => {
      const c = el("div", "rsh-cap" + (i % 2 ? " pale" : ""), panel);
      css(c, { left: px(cx), top: "94px", width: px(cw), height: "26px" });
      if (caps[i] != null) tl.fromTo(c, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.18, ease: "power2.out" }, caps[i]);
      else c.style.opacity = "0.25";
      cx += cw + 12;
    });
    const rnd = (RS.rand || ((s) => () => ((s = (s * 9301 + 49297) % 233280) / 233280)))(11);
    for (let i = 0; i < 80; i++) {
      const hh = 4 + Math.round(rnd() * 18);
      css(el("div", "rsh-wave", panel), { left: px(x0 + i * 9.6), top: px(147 - hh / 2), height: px(hh) });
    }
    const ph = el("div", "rsh-playhead", panel);
    css(ph, { top: "8px", height: "160px", left: "0px" });
    const play = props.play || { t0: t0 + 0.3, t1: t0 + 3 };
    tl.fromTo(ph, { x: x0 + 60 }, { x: x0 + 700, duration: Math.max(0.2, play.t1 - play.t0), ease: "none" }, play.t0);
    (props.cuts || []).forEach((t, i) => {
      const sv = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      sv.setAttribute("class", "rsh-mark"); sv.setAttribute("viewBox", "0 0 100 100"); sv.setAttribute("width", "30"); sv.setAttribute("height", "30");
      css(sv, { left: px(x0 + 92 + i * 196 - 15), top: "-14px" });
      sv.innerHTML = '<line x1="20" y1="20" x2="80" y2="80" stroke-width="16"/><line x1="80" y1="20" x2="20" y2="80" stroke-width="16"/>';
      panel.appendChild(sv);
      tl.fromTo(sv, { scale: 0, rotation: 45 }, { scale: 1, rotation: 0, duration: 0.22, ease: "back.out(2.4)" }, t);
    });
    G.panel = panel; G.preview = prev;
    return G;
  };

  /** Glass timeline chip over the head (2nd reference 21.7 s): accent clips, pale row, waveform, playhead + scissors,
   *  play-icon tile overlapping its corner. props: {y=260, at, play:{t0,t1}, until} */
  RSH.waveChip = function (container, props = {}, tl, at) {
    const y = props.y ?? 260, t0 = props.at ?? at;
    const G = el("div", "", container); css(G, { position: "absolute", inset: "0" });
    const C = el("div", "rsh-glass", G);
    css(C, { left: "150px", top: px(y), width: "780px", height: "240px" });
    [[60, 30, 160], [236, 30, 260], [512, 30, 120]].forEach(([x, yy, w]) => css(el("div", "rsh-seg", C), { left: px(x), top: px(yy), width: px(w), height: "50px" }));
    [[110, 100, 240], [366, 100, 200], [582, 100, 160]].forEach(([x, yy, w]) => css(el("div", "rsh-seg pale", C), { left: px(x), top: px(yy), width: px(w), height: "40px" }));
    const rnd = (RS.rand || (() => Math.random))(5);
    for (let i = 0; i < 64; i++) { const hh = 6 + Math.round(rnd() * 22); css(el("div", "rsh-wave", C), { left: px(44 + i * 10.6), top: px(186 - hh / 2), height: px(hh) }); }
    const ph = el("div", "rsh-playhead", C); css(ph, { top: "16px", height: "200px", left: "0px" });
    const p = props.play || { t0: t0 + 0.2, t1: t0 + 1.6 };
    tl.fromTo(ph, { x: 300 }, { x: 560, duration: Math.max(0.2, p.t1 - p.t0), ease: "none" }, p.t0);
    tl.fromTo(C, { opacity: 0, scale: 0.9, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.26, ease: "power3.out" }, t0);
    RSH.tile(G, { kind: "play", cx: 168, cy: y + 10, size: 132, at: t0 + 0.08 }, tl);
    if (props.until) RSH.tx.out(G, tl, props.until);
    return G;
  };

  /* ------------------------------------------------------------------ *
   * Counter + clip grid (2nd reference 12.7–15.6 s: "1 → 12 → 20 … 50", tiles fill as it counts, grid zooms out)
   * props: {from=1, to, at, dur, y (number baseline)=560, size=230, cols=10, rows=5, gridTop=700, tiles: media,
   *         fmt(n)}
   * ------------------------------------------------------------------ */
  RSH.counter = function (container, props = {}, tl, at) {
    const t0 = props.at ?? at, dur = props.dur || 1.3;
    const size = props.size || 230, base = props.y ?? 560;
    const N = el("div", "rsh-num", container);
    placeLine(N, size, base, RSH.MET.bold);
    const fmt = props.fmt || ((v) => String(Math.round(v)));
    const from = props.from ?? 1, to = props.to ?? 50;
    N.textContent = fmt(from);
    const o = { v: from };
    tl.fromTo(N, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)" }, t0);
    tl.fromTo(o, { v: from }, { v: to, duration: dur, ease: "power2.out", onUpdate: () => { N.textContent = fmt(o.v); } }, t0);
    const cols = props.cols || 10, rows = props.rows || 5, tw = 68, th = 124, gap = 12;
    const gw = cols * tw + (cols - 1) * gap;
    const G = el("div", "rsh-grid", container);
    css(G, { top: px(props.gridTop ?? 700), height: px(rows * th + (rows - 1) * gap) });
    const n = cols * rows;
    // reveal order: centre first (ref grid grows out from the middle)
    const cells = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push({ r, c, d: Math.hypot(c - (cols - 1) / 2, (r - (rows - 1) / 2) * 1.6) });
    cells.sort((a, b) => a.d - b.d || a.r - b.r || a.c - b.c);
    cells.forEach((cell, i) => {
      const t = RSH.media(G, { rect: { x: RSH.CX - gw / 2 + cell.c * (tw + gap), y: cell.r * (th + gap), w: tw, h: th, r: 10 }, media: props.tiles || { label: "" }, small: true });
      t.classList.add("rsh-gtile"); const s = t.querySelector(".rsh-slot"); if (s) s.innerHTML = "";
      const p = (i + 1) / n, ti = t0 + dur * (1 - Math.sqrt(1 - p));   // inverse of power2.out → in step with the count
      tl.fromTo(t, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.14, ease: "back.out(2)" }, ti - 0.05);
    });
    tl.fromTo(G, { scale: 1.55 }, { scale: 1, duration: dur, ease: "power2.out" }, t0);
    N.grid = G;
    return N;
  };

  /* ------------------------------------------------------------------ *
   * List of dark title cards under a framed video (ref A 16.5–18.4 s): cards slide up one by one with blur, the
   * whole group re-centres (glide 0.3 s) as it grows.
   * props: {frame: media box (already placed), items:[{t1, t2, sub, at}], cy=830}
   * ------------------------------------------------------------------ */
  RSH.cardList = function (container, props = {}, tl, at) {
    const items = props.items || [];
    const F = RSH.FRAME, ch = 250, gap = 28, fh = 400;
    const G = el("div", "", container); css(G, { position: "absolute", inset: "0" });
    const cy = props.cy ?? 830;
    const groupH = (k) => fh + k * (ch + gap);
    const topFor = (k) => cy - groupH(k) / 2;
    const frame = props.frame;
    const frameRect = (k) => ({ x: F.x, y: topFor(k), w: F.w, h: fh, r: F.r });
    let frameTop = frameRect(0).y;
    if (frame) {
      const r0 = frame.rect || frameRect(0);
      RSH.tx.morph(frame, r0, frameRect(0), tl, props.at ?? at, { dur: 0.3 });
    }
    const cards = items.map((it, i) => {
      const c = el("div", "rsh-dcard", G);
      css(c, { left: px(F.x), width: px(F.w), height: px(ch) });
      const s1 = it.size || 74;
      const a = el("div", "t1", c, esc(it.t1 || "")), b = el("div", "t2", c, esc(it.t2 || ""));
      css(a, { top: "44px", fontSize: px(s1) }); css(b, { top: px(44 + s1 * 0.95), fontSize: px(s1) });
      if (it.sub) css(el("div", "sub", c, esc(it.sub)), { top: px(ch - 42) });
      return c;
    });
    // positions per stage k (k cards visible)
    items.forEach((it, k) => {
      const t = it.at ?? (props.at ?? at) + 0.4 + k * 0.5;
      const top = topFor(k + 1);
      if (frame) { ft(tl, frame, { top: frameTop }, { top, duration: 0.3, ease: "power3.out" }, t); frameTop = top; }
      cards.forEach((c, j) => {
        const y = top + fh + gap + j * (ch + gap);
        if (j < k) ft(tl, c, { top: c._top }, { top: y, duration: 0.3, ease: "power3.out" }, t);
        if (j === k) {
          css(c, { top: px(y) });
          tl.fromTo(c, { opacity: 0, y: 90, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.32, ease: "power3.out" }, t);
        }
        if (j <= k) c._top = y;
      });
    });
    G.cards = cards;
    return G;
  };

  /* ------------------------------------------------------------------ *
   * Layouts — RSH.layout.<id>(clip, spec, tl, at) → layer with .parts
   * spec.media: {node|src|label|sub}; spec.theme: 'red'|'blue'|{accent…}; spec.stacks: [stack props]
   * ------------------------------------------------------------------ */
  const L = (RSH.layout = {});
  const mkStacks = (layer, spec, tl, at) => (spec.stacks || []).map((s) => RSH.stack(layer, s, tl, at));

  /** head — footage only (+ optional phone frame, icon tile, wave chip); spec.defocus opens from blur. */
  L.head = function (clip, spec = {}, tl, at) {
    const layer = RSH.layer(clip, { kind: "head", theme: spec.theme });
    const parts = {};
    parts.footage = spec.from ? RSH.media(layer, { media: spec.media, rect: spec.from }) : RSH.footage(layer, { media: spec.media, defocus: spec.defocus }, tl, at);
    if (spec.from) RSH.tx.expand(parts.footage, spec.from, tl, at);
    if (spec.phone) parts.phone = RSH.phoneFrame(layer, spec.phone, tl, spec.phone.at ?? at);
    if (spec.wave) parts.wave = RSH.waveChip(layer, spec.wave, tl, spec.wave.at ?? at);
    layer.parts = parts;
    return layer;
  };
  /** headKinetic — head + triple stacks (the core layout). spec.from = rect to expand from (after a white page). */
  L.headKinetic = function (clip, spec = {}, tl, at) {
    const layer = L.head(clip, spec, tl, at);
    layer.parts.stacks = mkStacks(layer, spec, tl, at);
    return layer;
  };
  /** cta — headKinetic with bubbles on the first stack by default (ref price-on-head close). */
  L.cta = function (clip, spec = {}, tl, at) {
    const layer = L.head(clip, spec, tl, at);
    layer.parts.stacks = (spec.stacks || []).map((s, i) => RSH.stack(layer, Object.assign(i === 0 && spec.bubbles !== false && !s.bubbles ? { bubbles: { at: s.script?.at ?? at } } : {}, s), tl, at));
    return layer;
  };
  /** statementCard — white page; the footage shrinks into the frame (spec.enter 'shrink' | 'morph' | 'none');
   *  stack above: script (+tag) / BIG word or price, no bloom. spec.frame rect overrides RSH.FRAME. */
  L.statementCard = function (clip, spec = {}, tl, at) {
    const layer = RSH.layer(clip, { kind: "page", theme: spec.theme, blobs: spec.blobs || "br" });
    const rect = spec.frame || RSH.FRAME;
    const box = RSH.media(layer, { media: spec.media, rect: spec.enter === "shrink" ? { x: 0, y: 0, w: RSH.W, h: RSH.H, r: 0 } : (spec.fromRect || rect) });
    if (spec.enter === "shrink") RSH.tx.shrink(box, rect, tl, at);
    else if (spec.fromRect) RSH.tx.morph(box, spec.fromRect, rect, tl, at);
    const stacks = (spec.stacks || []).map((s) => RSH.stack(layer, Object.assign({ bloom: false, y: rect.y - 84 }, s), tl, at));
    if (spec.until && stacks.length) RSH.tx.out(stacks, tl, spec.until);
    layer.parts = { frame: box, stacks };
    return layer;
  };
  /** uiDemo — white page; the frame morphs into the editor preview; stacks on top (y ≈ 500), editor UI below. */
  L.uiDemo = function (clip, spec = {}, tl, at) {
    const layer = RSH.layer(clip, { kind: "page", theme: spec.theme, blobs: spec.blobs || "tl" });
    const box = RSH.media(layer, { media: spec.media, rect: spec.fromRect || RSH.PREVIEW, small: true });
    if (spec.fromRect) RSH.tx.morph(box, spec.fromRect, RSH.PREVIEW, tl, at);
    const ui = RSH.editorUI(layer, Object.assign({ preview: box }, spec.ui || {}), tl, (spec.ui && spec.ui.at) ?? at);
    const stacks = (spec.stacks || []).map((s) => RSH.stack(layer, Object.assign({ bloom: false, y: 500 }, s), tl, at));
    layer.parts = { frame: box, ui, stacks };
    return layer;
  };
  /** number — white page: lead above, counter with accent edge, script under it, clip grid filling. */
  L.number = function (clip, spec = {}, tl, at) {
    const layer = RSH.layer(clip, { kind: "page", theme: spec.theme, blobs: spec.blobs || "br" });
    const parts = {};
    if (spec.lead) parts.lead = RSH.lead(layer, Object.assign({ y: 380 }, spec.lead), tl, at);
    parts.counter = RSH.counter(layer, spec.counter || {}, tl, (spec.counter && spec.counter.at) ?? at);
    if (spec.script) parts.script = RSH.script(layer, Object.assign({ y: 690, size: 104, dx: -150 }, spec.script), tl, at);
    layer.parts = parts;
    return layer;
  };
  /** list — white page: framed video on top + dark title cards stacking under it. */
  L.list = function (clip, spec = {}, tl, at) {
    const layer = RSH.layer(clip, { kind: "page", theme: spec.theme, blobs: spec.blobs || "br" });
    const box = RSH.media(layer, { media: spec.media, rect: spec.fromRect || RSH.FRAME });
    const list = RSH.cardList(layer, { frame: box, items: spec.items, cy: spec.cy, at }, tl, at);
    layer.parts = { frame: box, list };
    return layer;
  };

  /* ------------------------------------------------------------------ *
   * Caption track (assembler plan, scripts/captions.py style "h")
   * plan: {y?, phrases:[{words:[{w,s,e}], show, hide, emph?:{i, script?:j, tag?:bool}}]}
   * Each phrase → one triple stack: BIG = words[emph.i] (default last), SCRIPT = words[emph.script] (default
   * the word before BIG when the phrase has ≥ 3 words), LEAD = the rest before it (typed). Swap at `hide`.
   * ------------------------------------------------------------------ */
  RSH.captionTrack = function (container, plan = {}, tl) {
    const layer = el("div", "rsh rsh-layer rsh-captions", container);
    const y = plan.y || RSH.STACK.y;
    (plan.phrases || []).forEach((p) => {
      const ws = p.words.map((w) => ({ w: String(w.w).replace(/[.,!?…:;«»"]+$/g, "") || w.w, at: Math.max(w.s, p.show ?? w.s) }));
      if (!ws.length) return;
      const bi = p.emph && p.emph.i != null ? p.emph.i : ws.length - 1;
      const si = p.emph && p.emph.script != null ? p.emph.script : ws.length >= 3 ? bi - 1 : -1;
      const leadWs = ws.slice(0, si >= 0 ? si : bi);
      const s = { y, until: p.hide, bloom: true };
      if (leadWs.length) s.lead = { words: leadWs, mode: "type" };
      if (si >= 0) s.script = { text: ws[si].w, at: Math.max(p.show ?? 0, ws[si].at - 0.12) };
      s.bold = { text: ws[bi].w, at: ws[bi].at, dir: -1 };
      const rest = ws.slice(bi + 1);
      if (rest.length && s.script) s.script.tag = { text: textOf(rest), at: rest[0].at };
      RSH.stack(layer, s, tl, p.show);
    });
    return layer;
  };

  window.RSH = RSH;
})();
