/* reels-studio · Style I "Red Product Demo" — component library (global RSI)
 * Spec: references/style-i.md · measurements: references/teardowns/style-i/sergienko.md
 * Load order: GSAP → lib/runtime.js (RS) → lib/tokens-i.css → lib/i.js. Build inside `await RSI.ready()` (fonts incl.
 * Kazakh glyphs), register the timeline last.
 *
 * Model: a screen-first tutorial. Most of the runtime is a PAGE (deep crimson radial gradient + 55 px hairline grid +
 * 110 px dots + handle at the bottom; or its pale-pink inversion) carrying UI mockups (desktop window with a chat
 * prompt, phone with a screen recording + one word above it), structure diagrams (tree, dark card stack, labelled clip,
 * thumbnail grid, logo link) and BIG SINGLE WORDS that hard-cut on every spoken word. The client's real talking head
 * appears in short blocks with small word captions, or as the bottom half of a split screen. The CTA keyword lands in
 * an orange gradient over the head.
 *
 * Contract (references/contracts.md):  RSI.<builder>(container, props, tl, at) → HTMLElement
 *   - absolute LOCAL seconds; seek-safe fromTo / sets only; deterministic; text never exits on its own
 *     (big words / captions disappear by a hard swap at the next word or at `until`).
 *   - layouts: RSI.layout.<id>(clip, spec, tl, at) → page (`.parts`, `.layout`).
 *   - RSI.captionTrack(container, plan, tl) renders the assembler's caption plan (scripts/captions.py, style "i").
 * People: a human is ALWAYS real footage (`footage.node` = framework <video>, `footage.src` = photo) or, in an assembled
 * run, head.mp4 underneath (`footage.transparent:true`); otherwise a labelled neutral slot. Screen content is the
 * client's real recording / screenshot (`src` / `node`) or neutral self-made UI (RSI.ui.*) — never third-party
 * product screens copied from the reference.
 */
(function () {
  "use strict";
  const RSI = { version: "1.0.0" };
  const el = (tag, cls, parent, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const px = (v) => (typeof v === "number" ? v + "px" : v);
  const place = (n, o) => { ["left", "top", "width", "height", "right", "bottom"].forEach((k) => { if (o[k] != null) n.style[k] = px(o[k]); }); return n; };
  RSI.el = el; RSI.esc = esc;
  /** State-change tween: explicit from/to, never renders before its start (seek-safe). */
  function ft(tl, target, from, to, at) { return tl.fromTo(target, from, Object.assign({ immediateRender: false }, to), at); }
  RSI.ft = ft;

  /* ------------------------------------------------------------------ *
   * Measured constants (teardown §3–§7)
   * ------------------------------------------------------------------ */
  RSI.Y = { word: 960, cap: 1000, seam: 960, handle: 1687, phoneWord: 230 };
  /** Display sizes (font px of Oswald 600, cap .81 em — Sofia Sans EC lacked қ ғ ҳ): big word cap 94, light-page label cap 57, list cap 45,
   *  tree label cap 39, hook band cap 52, CTA keyword cap 150. */
  RSI.SIZE = { big: 116, label: 70, list: 56, tree: 48, band: 64, cta: 186, callout: 42 };
  RSI.SQUEEZE = 0.72;
  RSI.MAXW = 960;          // a display line wider than this is squeezed further (never wraps)
  RSI.M = {
    rise: { y: 45, blur: 8, dur: 0.24, ease: "power2.out" },        // blur-rise list items (6 frames)
    slide: { x: -30, blur: 6, dur: 0.24 },                          // tree labels
    fadeUI: { dur: 0.2, scale: 0.96, ease: "power2.out" },          // window / phone / clip entrance
    ghost: { first: 0.3, hold: 0.12 },                              // two-step fade 30 % → 100 %
    card: { dur: 0.22, from: 0.92, glide: 0.3 },
    type: { cps: 25, glowChars: 4, glowDur: 0.25 },
    push: { dur: 0.6, ease: "power2.inOut" },
    pop: { dur: 0.22, ease: "back.out(1.6)" },
    dissolve: 0.12,
    zoomIn: 0.26,
  };
  RSI.COLORS = { redHi: "#9E0C10", red: "#880B0D", light: "#FAECEB", inkRed: "#710002", card: "#111111", cream: "#F3EEE4",
    accent: "#C8101A", spark: "#E2683C", cta: "#FF9A2E" };

  /** Wait for the faces (incl. Kazakh glyphs). */
  RSI.ready = function () {
    const f = document.fonts;
    const sample = "ӘәҒғҚқҢңӨөҰұҮүҺһІі АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ абв aoʻgʻ 0123456789 «»";
    const specs = ["600 116px Oswald", "700 116px Oswald", "500 64px 'Inter Tight'",
      "700 64px 'Inter Tight'", "600 60px 'Source Serif 4'", "500 30px 'Source Serif 4'"];
    if (!f || !f.load) return Promise.resolve();
    return Promise.all(specs.map((s) => f.load(s, sample).catch(() => null))).then(() => f.ready);
  };

  /* ------------------------------------------------------------------ *
   * Page + camera
   * ------------------------------------------------------------------ */
  /**
   * Full-frame page: theme 'red' (crimson radial + grid) | 'light' (pale pink + grid) | 'dark'. Everything that should
   * move with the camera goes into `page.cam` (the grid and the handle included — the reference zooms the whole page).
   * @param {{theme?:'red'|'light'|'dark', grid?:boolean, handle?:string|false, drift?:{dur:number, to?:number}}} props
   * @returns {HTMLElement} page (`.cam`, `.handle`)
   */
  RSI.page = function (container, props = {}, tl, at = 0) {
    const theme = props.theme || "red";
    const P = el("div", "rsi rsi-page " + theme, container);
    const cam = el("div", "rsi-cam", P);
    el("div", "rsi-bg", cam);
    if (props.grid !== false) el("div", "rsi-grid", cam);
    P.cam = cam; P.theme = theme;
    if (props.handle) P.handle = RSI.handle(cam, { text: props.handle });
    if (props.drift && tl) ft(tl, cam, { scale: 1 }, { scale: props.drift.to ?? 1.04, duration: props.drift.dur, ease: "none" }, at);
    return P;
  };
  /** Handle line (centre y 1687; white on red, #111 on light). */
  RSI.handle = function (container, props = {}) {
    const h = el("div", "rsi-handle", container);
    h.textContent = props.text || "@handle";
    if (props.y) h.style.top = (props.y - 21) + "px";
    return h;
  };
  /**
   * Camera keys on a page (or any node): sequential states, each tween starts from the previous state (seek-safe).
   * keys: [{at, dur?, ease?, scale?, x?, y?, rx?, ry?}]; o: {from (initial state, e.g. a 3D tilt), origin, setAt}. Push-in to an input: scale 2.2–2.4, 0.6 s
   * power2.inOut; pull-out 0.5 s; 3D tilt rx/ry in degrees (perspective 1600 px on the page).
   */
  RSI.camera = function (target, tl, keys = [], o = {}) {
    const node = target.cam || target;
    let s = Object.assign({ scale: 1, x: 0, y: 0, rotationX: 0, rotationY: 0 }, o.from || {});
    if (o.origin) node.style.transformOrigin = o.origin;
    tl.set(node, Object.assign({}, s), o.setAt ?? (keys.length ? Math.max(0, keys[0].at - 0.001) : 0));
    keys.forEach((k) => {
      const n = { scale: k.scale ?? s.scale, x: k.x ?? s.x, y: k.y ?? s.y, rotationX: k.rx ?? s.rotationX, rotationY: k.ry ?? s.rotationY };
      ft(tl, node, Object.assign({}, s), Object.assign({}, n, { duration: k.dur ?? RSI.M.push.dur, ease: k.ease || RSI.M.push.ease }), k.at);
      s = n;
    });
    return node;
  };

  /* ------------------------------------------------------------------ *
   * Display type
   * ------------------------------------------------------------------ */
  /** One display line (Oswald 600, squeezed to the reference width; extra squeeze when wider than maxW). */
  function disp(parent, text, size, o = {}) {
    const s = el("span", "rsi-disp" + (o.cls ? " " + o.cls : ""), parent);
    s.textContent = text;
    s.style.fontSize = size + "px";
    if (o.color) s.style.color = o.color;
    if (o.weight) s.style.fontWeight = o.weight;
    let sx = o.squeeze ?? RSI.SQUEEZE;
    const w = s.getBoundingClientRect().width * sx;
    const maxW = o.maxW ?? RSI.MAXW;
    if (w > maxW) sx *= maxW / w;
    s.style.transform = `scaleX(${sx.toFixed(3)})`;
    s.squeeze = sx;
    return s;
  }
  RSI.disp = disp;

  /** Captions are lowercase (ref); acronyms of 2+ capitals (ИИ, CRM, HR) keep their case. */
  function lowerKeepAcronyms(t) { return String(t).split(/(\s+)/).map((w) => (/^[«"(]?[A-ZА-ЯЁӘҒҚҢӨҰҮҺІ]{2,}[»")?!.,]*$/.test(w) ? w : w.toLowerCase())).join(""); }
  RSI.lower = lowerKeepAcronyms;
  function norm(words, at, st) {
    return (words || []).map((w, i) => (typeof w === "string" ? { w, at: at + i * (st ?? 0.35) } : w));
  }

  /**
   * BIG SINGLE WORDS — hard swaps on the onset (no entrance, no exit animation). Each item may be a 1–3-word chunk.
   * Centre y 960 (cap band 913–1006). On the light page the ink is dark red automatically.
   * @param {{words:Array<{w:string,at:number}|string>, until?:number, y?:number, size?:number, color?:string, cta?:boolean}} props
   */
  RSI.bigWords = function (container, props = {}, tl, at = 0) {
    const L = el("div", "rsi-words", container);
    const list = norm(props.words, at, props.stagger);
    const size = props.size ?? RSI.SIZE.big;
    const y = props.y ?? RSI.Y.word;
    L.items = list.map((w, i) => {
      const row = el("div", "rsi-word", L);
      row.style.top = (y - size * 0.547) + "px";   // cap band centred on y (Oswald: cap top .142 em, baseline .952 em at line-height 1)
      disp(row, w.w, size, { cls: (w.cta || props.cta ? "rsi-cta" : "auto"), color: w.color || props.color });
      tl.set(row, { opacity: 1 }, Math.max(0, w.at));
      const end = list[i + 1] ? list[i + 1].at : props.until;
      if (end != null) tl.set(row, { opacity: 0 }, end);
      return row;
    });
    return L;
  };

  /**
   * Small word captions over the head — 1–2 words, hard swaps on the onset, white Inter Tight 500 64 px with a soft
   * shadow, centre y 1000 (split: on the seam). `key:true` on a word = the CTA keyword (orange gradient condensed caps
   * in quotes, cap 150, sits under the caption line).
   * @param {{words:Array<{w:string,at:number,key?:boolean}>, until?:number, y?:number, bold?:boolean}} props
   */
  RSI.captions = function (container, props = {}, tl, at = 0) {
    const L = el("div", "rsi-caps", container);
    const y = props.y ?? RSI.Y.cap;
    const list = norm(props.words, at, props.stagger);
    let keyNode = null;
    list.forEach((w, i) => {
      const end = list[i + 1] ? list[i + 1].at : props.until;
      if (w.key) {
        keyNode = el("div", "rsi-word", L);
        keyNode.style.top = (y + 30) + "px";
        keyNode.style.zIndex = 2;
        disp(keyNode, "“" + String(w.w).replace(/[«»"“”]/g, "") + "”", props.keySize ?? RSI.SIZE.cta, { cls: "rsi-cta", weight: 700, squeeze: 0.74 });
        tl.set(keyNode, { opacity: 1 }, Math.max(0, w.at));
        if (props.until != null) tl.set(keyNode, { opacity: 0 }, props.until);
        return;   // the keyword holds; the lead caption above it keeps swapping
      }
      const row = el("div", "rsi-cap" + (props.bold ? " bold" : ""), L);
      row.style.top = (y - 34) + "px";
      el("span", null, row).textContent = props.keepCase ? w.w : lowerKeepAcronyms(w.w);
      tl.set(row, { opacity: 1 }, Math.max(0, w.at));
      let nxt = null;
      for (let k = i + 1; k < list.length; k++) if (!list[k].key) { nxt = list[k]; break; }
      const stop = nxt ? nxt.at : props.until;
      if (stop != null) tl.set(row, { opacity: 0 }, stop);
    });
    L.key = keyNode;
    return L;
  };

  /**
   * Blur-rise list (steps): each item enters at its onset — opacity 0→1, y +45→0, blur 8→0 in 0.24 s power2.out —
   * and stays. Items stack downward from `top` (pitch = item height + gap). White caps on red, dark red on light.
   * @param {{items:Array<{text:string,at:number}>, top?:number, size?:number, gap?:number, maxW?:number}} props
   */
  RSI.list = function (container, props = {}, tl, at = 0) {
    const L = el("div", "rsi-list", container);
    const size = props.size ?? RSI.SIZE.list;
    let y = props.top ?? 1100;
    L.items = (props.items || []).map((it, i) => {
      const lines = String(it.text).split("\n");
      const box = el("div", null, L);
      box.style.cssText = `position:absolute;left:0;right:0;top:${y}px`;
      lines.forEach((ln, k) => {
        const r = el("div", "rsi-row", box); r.style.top = (k * size * 0.92) + "px"; disp(r, ln, size, { cls: "auto", maxW: props.maxW });
      });
      const h = size * 0.92 * lines.length;
      const t = it.at ?? at + i * 0.6;
      const m = RSI.M.rise;
      tl.fromTo(box, { opacity: 0, y: m.y, filter: `blur(${m.blur}px)` }, { opacity: 1, y: 0, filter: "blur(0px)", duration: m.dur, ease: m.ease }, t);
      y += h + (props.gap ?? 34);
      return box;
    });
    return L;
  };

  /* ------------------------------------------------------------------ *
   * Footage
   * ------------------------------------------------------------------ */
  const CAMERA = `<svg viewBox="0 0 48 36"><rect x="2" y="7" width="32" height="24" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M34 15l11-6v18l-11-6z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>`;
  /**
   * Talking-head base: real footage via `node` (framework-owned <video>, authored statically) or `src` (photo);
   * `transparent:true` in assembled runs. Otherwise a labelled neutral slot. `box` crops it into a region (split).
   * @param {{node?:HTMLElement, src?:string, transparent?:boolean, label?:string, sub?:string, box?:{left,top,width,height}, pos?:string}} props
   */
  RSI.footage = function (container, props = {}) {
    const head = el("div", "rsi rsi-head" + (props.transparent ? " transparent" : ""), container);
    if (props.box) { place(head, props.box); head.style.inset = "auto"; place(head, props.box); }
    if (props.node || props.src) {
      const m = props.node || el("img");
      if (!props.node) { m.src = props.src; m.alt = ""; }
      m.classList.add("rsi-media");
      if (props.pos) m.style.objectPosition = props.pos;
      head.appendChild(m); head.media = m;
    } else if (!props.transparent) {
      const s = el("div", "rsi-slot", head);
      const face = el("div", "face", s);
      if (props.box) { face.style.top = Math.max(40, (props.box.height - 640) / 2 - 60) + "px"; face.style.transform = "scale(.8)"; }
      el("div", null, face, CAMERA);
      el("div", "lb", face).textContent = props.label || "ваше видео";
      el("div", "sb", face).textContent = props.sub || "говорящая голова · 9:16";
      head.slot = s;
    }
    return head;
  };

  /* ------------------------------------------------------------------ *
   * UI mockups
   * ------------------------------------------------------------------ */
  /** Entrance used by windows, phones, clip cards: opacity 0→1 + scale .96→1 in 0.2 s (after the page cut). */
  RSI.fadeIn = function (tl, node, at, o = {}) {
    const m = RSI.M.fadeUI;
    tl.fromTo(node, { opacity: 0, scale: o.scale ?? m.scale }, { opacity: 1, scale: 1, duration: o.dur ?? m.dur, ease: m.ease }, at);
    return node;
  };
  /** Two-step ghost fade (thumbnails / cards): 30 % for ~3 frames, then 100 %. */
  RSI.ghostIn = function (tl, node, at, o = {}) {
    const g = RSI.M.ghost;
    tl.fromTo(node, { opacity: 0 }, { opacity: o.first ?? g.first, duration: 0.04, ease: "none" }, at);
    if (!o.stayGhost) tl.fromTo(node, { opacity: o.first ?? g.first }, { opacity: 1, duration: 0.06, ease: "none", immediateRender: false }, at + (o.hold ?? g.hold));
    return node;
  };
  function fill(box, c) {
    if (!c) return null;
    if (c.node || c.src) {
      const m = c.node || el(c.video ? "video" : "img");
      if (!c.node) { m.src = c.src; m.alt = ""; }
      m.classList.add("rsi-media"); box.appendChild(m); return m;
    }
    if (c.html) { const d = el("div", null, box, c.html); d.style.cssText = "position:absolute;inset:0"; return d; }
    if (c.build) return c.build(box);
    return null;
  }

  /**
   * Desktop app window (dark), with optional sidebar; content = recording/screenshot (`src`/`node`) or builder.
   * Put it on a page and drive RSI.camera for push-ins / 3D tilt.
   * @param {{left?:number, top?:number, width?:number, height?:number, theme?:'dark'|'light', sidebar?:boolean, content?:Object}} props
   * @returns {HTMLElement} window (`.body`)
   */
  RSI.window = function (container, props = {}, tl, at) {
    const W = el("div", "rsi-win" + (props.theme === "light" ? " light" : ""), container);
    place(W, { left: props.left ?? 40, top: props.top ?? 560, width: props.width ?? 1000, height: props.height ?? 800 });
    if (props.sidebar !== false) { const s = el("div", "side", W); [40, 100, 160, props.height ? props.height - 70 : 730].forEach((y) => { el("i", null, s).style.top = y + "px"; }); }
    const body = el("div", "body", W);
    if (props.sidebar === false) body.style.left = "0";
    W.body = body; W.media = fill(body, props.content);
    if (tl && at != null) RSI.fadeIn(tl, W, at);
    return W;
  };

  const SPARK = (c) => `<svg viewBox="0 0 54 54"><g stroke="${c}" stroke-width="4.2" stroke-linecap="round">${[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((a, i) => {
    const r1 = 6, r2 = i % 2 ? 20 : 25, rad = a * Math.PI / 180;
    return `<line x1="${27 + r1 * Math.cos(rad)}" y1="${27 + r1 * Math.sin(rad)}" x2="${27 + r2 * Math.cos(rad)}" y2="${27 + r2 * Math.sin(rad)}"/><line x1="${27 - r1 * Math.cos(rad)}" y1="${27 - r1 * Math.sin(rad)}" x2="${27 - r2 * Math.cos(rad)}" y2="${27 - r2 * Math.sin(rad)}"/>`;
  }).join("")}</g></svg>`;
  RSI.SPARK = SPARK;

  /** Typed text, ≈ 25 chars/s, a warm glow on the last few typed characters (the "AI streaming" look). */
  RSI.type = function (node, text, tl, at, o = {}) {
    const m = RSI.M.type;
    node.innerHTML = [...text].map((c) => `<span class="c">${c === " " ? " " : esc(c)}</span>`).join("");
    const cs = [...node.querySelectorAll(".c")];
    const cps = o.cps ?? m.cps;
    cs.forEach((c, i) => {
      const t = at + i / cps;
      tl.set(c, { opacity: 1 }, t);
      if (o.glow !== false) ft(tl, c, { color: "#FFB58A", textShadow: "0 0 18px rgba(255,140,60,.9)" },
        { color: "#F1EEEA", textShadow: "0 0 0px rgba(255,140,60,0)", duration: (m.glowChars / cps) + m.glowDur, ease: "power1.in" }, t);
    });
    return cs;
  };

  /**
   * Chat prompt mock: serif greeting with a warm spark ("Что готовим, <name>?" — neutral, `greeting` overrides),
   * input card with a typed prompt (+ optional attached video thumb dropped in), serif chips row.
   * @param {{left?:number, top?:number, width?:number, name?:string, greeting?:string, prompt?:string, typeAt?:number,
   *          cps?:number, attach?:{src?:string, node?:HTMLElement, build?:Function, at:number, dur?:string}, chips?:string[], light?:boolean}} props
   * @returns {HTMLElement} chat (`.typed`, `.att`)
   */
  RSI.chat = function (container, props = {}, tl, at = 0) {
    const C = el("div", "rsi-chat" + (props.attach ? " has-att" : ""), container);
    place(C, { left: props.left ?? 140, top: props.top ?? 700, width: props.width ?? 800 });
    const g = el("div", "greet", C);
    g.innerHTML = SPARK(RSI.COLORS.spark) + `<span>${esc(props.greeting || ("Что готовим, " + (props.name || "Дана") + "?"))}</span>`;
    if (props.light) g.style.color = "#2A2522";
    const inp = el("div", "input", C);
    const typed = el("div", "typed", inp);
    el("div", "plus", inp).textContent = "+";
    if (props.attach) {
      const a = el("div", "att", inp);
      fill(a, props.attach);
      el("div", "dur", a).textContent = props.attach.dur || "0:31";
      tl.fromTo(a, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out" }, props.attach.at);
      C.att = a;
    }
    if (props.prompt) RSI.type(typed, props.prompt, tl, props.typeAt ?? at + 0.3, { cps: props.cps });
    if (props.chips !== false) {
      const ch = el("div", "chips", C);
      (props.chips || ["Текст", "Идеи", "Код"]).forEach((t, i) => {
        const c = el("div", "chip", ch);
        c.innerHTML = `<svg width="26" height="26" viewBox="0 0 26 26"><rect x="3" y="3" width="20" height="20" rx="${i * 5}" fill="none" stroke="#E9E6E0" stroke-width="2.4"/></svg>${esc(t)}`;
      });
    }
    C.typed = typed;
    return C;
  };

  /**
   * Phone mockup (graphite frame 611×1316 at cx 540 / cy 933, red recording pill) with a screen recording / screenshot
   * (`content`) and ONE BOLD WORD ABOVE it that hard-cuts with the voice (`words`).
   * @param {{cx?:number, cy?:number, height?:number, content?:Object, words?:Array<{w:string,at:number}>, wordY?:number, until?:number, time?:string}} props
   * @returns {HTMLElement} phone (`.screen`)
   */
  RSI.phone = function (container, props = {}, tl, at = 0) {
    const h = props.height ?? 1316, w = Math.round(h * 0.464);
    const cx = props.cx ?? 540, cy = props.cy ?? 933;
    const P = el("div", "rsi-phone", container);
    place(P, { left: cx - w / 2, top: cy - h / 2, width: w, height: h });
    P.style.borderRadius = (h * 0.072) + "px"; P.style.padding = Math.max(6, h * 0.009) + "px";
    const scr = el("div", "scr", P); scr.style.borderRadius = (h * 0.064) + "px";
    P.screen = scr; P.media = fill(scr, props.content);
    const sb = el("div", "sbar", scr);
    sb.innerHTML = `<div class="time">${esc(props.time || "12:32")}</div><div class="isl"></div><div class="bat"></div>`;
    if (h < 1000) sb.style.transform = `scale(${(h / 1316).toFixed(3)})`, sb.style.transformOrigin = "0 0", sb.style.width = (1316 * 0.464 - 24) + "px";
    if (props.at !== false) RSI.fadeIn(tl, P, props.at ?? at);
    if (props.words) {
      const cap = RSI.captions(container, { words: props.words, y: props.wordY ?? (cy - h / 2 - 50), bold: true, until: props.until }, tl, at);
      cap.querySelectorAll(".rsi-cap span").forEach((s) => { s.style.fontSize = "74px"; s.style.textShadow = "none"; });
      P.words = cap;
    }
    return P;
  };

  /* ------------------------------------------------------------------ *
   * Neutral self-made UI (demo / fallback screens — no third-party product UI)
   * ------------------------------------------------------------------ */
  RSI.ui = {
    /** App screen: title + rows [{label, sub, color, ic}] with optional taps [{i, at}] (highlight) and checks [{i, at}]. */
    app(container, o = {}, tl) {
      const A = el("div", "rsi-app", container);
      el("div", "top", A).textContent = o.title || "Ассистент";
      const rows = el("div", "rows", A);
      A.rows = (o.rows || []).map((r) => {
        const R = el("div", "row", rows);
        el("div", "hl", R);
        const ic = el("div", "ic", R); ic.style.background = r.color || "#333"; ic.textContent = r.ic || r.label[0];
        const tx = el("div", null, R); el("div", "t", tx).textContent = r.label; if (r.sub) el("div", "s", tx).textContent = r.sub;
        el("div", "ok", R).textContent = "✓";
        return R;
      });
      (o.taps || []).forEach((t) => { const hl = A.rows[t.i].querySelector(".hl"); tl.fromTo(hl, { opacity: 0 }, { opacity: 1, duration: 0.06 }, t.at); ft(tl, hl, { opacity: 1 }, { opacity: 0, duration: 0.25 }, t.at + 0.18); });
      (o.checks || []).forEach((t) => { tl.fromTo(A.rows[t.i].querySelector(".ok"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)" }, t.at); });
      return A;
    },
    /** Reel cover (thumbnail content): kind 'red'|'dark'|'ghost', short condensed title. */
    cover(container, o = {}) {
      const T = el("div", "rsi-thumb " + (o.kind || "red"), container);
      T.style.cssText = "position:absolute;inset:0;border-radius:inherit";
      if (o.title) el("div", "tt", T).textContent = o.title;
      if (o.title && o.size) T.querySelector(".tt").style.fontSize = o.size + "px";
      el("div", "ig", T); el("div", "hd", T);
      return T;
    },
  };

  /** Thumbnail (reel cover / clip card) at a box; content = src/node/html or cover {kind,title}. */
  RSI.thumb = function (container, props = {}) {
    const T = el("div", "rsi-thumb " + (props.kind || "red"), container);
    place(T, { left: props.left, top: props.top, width: props.width ?? 180, height: props.height ?? Math.round((props.width ?? 180) * 16 / 9) });
    if (props.content) fill(T, props.content);
    else {
      if (props.title) { const tt = el("div", "tt", T); tt.textContent = props.title; tt.style.fontSize = Math.round((props.width ?? 180) * 0.15) + "px"; }
      el("div", "ig", T); el("div", "hd", T);
    }
    if (props.radius != null) T.style.borderRadius = props.radius + "px";
    return T;
  };

  /**
   * Thumbnail grid (reel covers), cards 180×320, 3 columns, pitch 270 × 415, filled one by one with the two-step ghost
   * fade. items: [{kind, title, content?, ghost?}]. Returns the grid node (`.cards`).
   * @param {{items:Array<Object>, cols?:number, cw?:number, ch?:number, px?:number, py?:number, cx?:number, top?:number, at?:number, stagger?:number}} props
   */
  RSI.grid = function (container, props = {}, tl, at = 0) {
    const G = el("div", "rsi-gridthumbs", container);
    G.style.cssText = "position:absolute;inset:0";
    const cols = props.cols ?? 3, cw = props.cw ?? 180, ch = props.ch ?? Math.round(cw * 16 / 9);
    const pX = props.px ?? cw * 1.5, pY = props.py ?? ch * 1.3;
    const items = props.items || [];
    const rows = Math.ceil(items.length / cols);
    const cx = props.cx ?? 540;
    const top = props.top ?? (960 - ((rows - 1) * pY + ch) / 2);
    G.cards = items.map((it, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      const T = RSI.thumb(G, Object.assign({ left: cx - ((cols - 1) * pX + cw) / 2 + c * pX, top: top + r * pY, width: cw, height: ch }, it));
      RSI.ghostIn(tl, T, (it.at ?? at + i * (props.stagger ?? 0.1)), { stayGhost: it.ghost });
      return T;
    });
    return G;
  };

  /**
   * Tree diagram (structure that builds on the voice): root clip/thumb → stem → bar → N legs, a label under each leg
   * sliding in at its onset (−30 px x, blur 6 → 0, 0.24 s). Geometry from the reference (5 legs, pitch 175).
   * @param {{root?:Object, rootBox?:{left,top,width,height}, labels:Array<{text:string,at:number}>, barY?:number, legY?:number, span?:number, at?:number}} props
   */
  RSI.tree = function (container, props = {}, tl, at = 0) {
    const T = el("div", "rsi-tree", container); T.style.cssText = "position:absolute;inset:0";
    const rb = props.rootBox || { left: 414, top: 484, width: 251, height: 445 };
    const root = RSI.thumb(T, Object.assign({}, rb, props.root || { kind: "dark", title: "" }));
    const labels = props.labels || [];
    const n = Math.max(2, labels.length), span = props.span ?? 704, x0 = 540 - span / 2;
    const barY = props.barY ?? 1066, legY = props.legY ?? 1302, sw = props.stroke ?? 8;
    const stem = el("div", "rsi-line", T); place(stem, { left: 540 - sw / 2, top: rb.top + rb.height, width: sw, height: barY - rb.top - rb.height + sw });
    const bar = el("div", "rsi-line", T); place(bar, { left: x0 - sw / 2, top: barY, width: span + sw, height: sw });
    const legs = [], labs = [];
    for (let i = 0; i < n; i++) {
      const x = x0 + i * span / (n - 1);
      const l = el("div", "rsi-line", T); place(l, { left: x - sw / 2, top: barY, width: sw, height: legY - barY }); legs.push(l);
      const lb = labels[i]; if (!lb) continue;
      const box = el("div", null, T); box.style.cssText = `position:absolute;left:${x - 160}px;width:320px;top:${legY + 12 + (i % 2) * 6}px;display:flex;justify-content:center`;
      disp(box, lb.text, props.size ?? RSI.SIZE.tree, { cls: "auto", maxW: span / (n - 1) + 20 });
      const m = RSI.M.slide;
      tl.fromTo(box, { opacity: 0, x: m.x, filter: `blur(${m.blur}px)` }, { opacity: 1, x: 0, filter: "blur(0px)", duration: m.dur, ease: "power2.out" }, lb.at ?? at + 0.4 * i);
      labs.push(box);
    }
    // the structure arrives with the page at 30 % and settles (ref: blur dissolve in)
    tl.fromTo([stem, bar, ...legs], { opacity: 0.3 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
    tl.fromTo(root, { opacity: 0.3 }, { opacity: 1, duration: 0.24, ease: "none" }, at + 0.06);
    Object.assign(T, { root, stem, bar, legs, labels: labs });
    return T;
  };

  /**
   * Dark card stack on the light page: label word (dark red display, cap 57) overlapping each card top by 8 px; a new
   * card scales .92→1 from 30 % opacity and the stack glides so it stays centred on `cy`.
   * items: [{label, title?, lines?:string[], html?, at, h?}].
   * @param {{items:Array<Object>, cy?:number, gap?:number}} props
   */
  RSI.cards = function (container, props = {}, tl, at = 0) {
    const S = el("div", "rsi-cards", container);
    const gap = props.gap ?? 48, labH = RSI.SIZE.label * 0.81;
    const built = (props.items || []).map((it) => {
      const wrap = el("div", null, S); wrap.style.cssText = "position:absolute;left:0;right:0;top:0";
      const card = el("div", "rsi-card", wrap);
      card.innerHTML = it.html || ((it.title ? `<b>${esc(it.title)}</b>` : "") + (it.lines ? `<ul>${it.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""));
      const h = it.h ?? card.getBoundingClientRect().height;
      const lab = el("div", "rsi-label", wrap);
      disp(lab, it.label, RSI.SIZE.label, { color: RSI.COLORS.inkRed });
      return { it, wrap, card, lab, h };
    });
    // layout: label above each card, label baseline 8 px inside the card
    let y = 0;
    built.forEach((b) => { b.labTop = y; b.cardTop = y + labH - 8; b.lab.style.top = (y - RSI.SIZE.label * 0.142) + "px"; b.card.style.top = b.cardTop + "px"; y = b.cardTop + b.h + gap; });
    const cy = props.cy ?? 960;
    const totalTo = (k) => built[k].cardTop + built[k].h;
    let cur = cy - totalTo(0) / 2;
    tl.set(S, { y: cur }, Math.max(0, (built[0] && built[0].it.at) ?? at) - 0.001);
    built.forEach((b, k) => {
      const t = b.it.at ?? at + k * 0.6;
      if (k > 0) { const ny = cy - totalTo(k) / 2; ft(tl, S, { y: cur }, { y: ny, duration: RSI.M.card.glide, ease: "power2.out" }, t); cur = ny; }
      // hidden until its onset (immediate from-state), then 30 % → 100 % with the scale settle
      tl.fromTo(b.wrap, { opacity: 0, scale: RSI.M.card.from }, { opacity: 0.3, duration: 0.04, ease: "none" }, t);
      ft(tl, b.wrap, { opacity: 0.3, scale: RSI.M.card.from }, { opacity: 1, scale: 1, duration: RSI.M.card.dur, ease: "power2.out" }, t + 0.04);
    });
    S.items = built.map((b) => b.wrap);
    return S;
  };

  /**
   * Cream rows on the red page (F): rows with a red accent bar + bold label; optional dark prompt bar.
   * @param {{rows:Array<{label:string,at?:number}>, prompt?:{text:string,at?:number}, top?:number, pitch?:number}} props
   */
  RSI.rows = function (container, props = {}, tl, at = 0) {
    const R = el("div", "rsi-rows", container); R.style.cssText = "position:absolute;inset:0";
    let y = props.top ?? 720;
    (props.rows || []).forEach((r, i) => {
      const n = el("div", "rsi-crow", R); n.style.top = y + "px"; n.style.height = (r.h ?? 120) + "px"; n.textContent = r.label;
      tl.fromTo(n, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, r.at ?? at + i * 0.12);
      y += (r.h ?? 120) + (props.gap ?? 22);
    });
    if (props.prompt) {
      const p = el("div", "rsi-crow", R); p.style.cssText += `;top:${y}px;background:#111;color:#fff;font-weight:600;padding-left:70px`;
      p.innerHTML = `<span style="position:absolute;left:22px;top:50%;width:30px;height:30px;margin-top:-15px;border-radius:50%;background:${RSI.COLORS.accent}"></span>${esc(props.prompt.text)}`;
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.2 }, props.prompt.at ?? at + 0.4);
    }
    return R;
  };

  /**
   * App tile (logo pop): rounded square with an SVG/mono glyph; pops scale .6→1 back.out(1.6) 0.22 s.
   * @param {{cx:number, cy:number, size?:number, bg?:string, svg?:string, text?:string, color?:string, at:number}} props
   */
  RSI.tile = function (container, props = {}, tl) {
    const s = props.size ?? 196;
    const T = el("div", "rsi-tile", container);
    place(T, { left: props.cx - s / 2, top: props.cy - s / 2, width: s, height: s });
    T.style.background = props.bg || "#111";
    if (props.svg) T.innerHTML = props.svg; else { const m = el("div", "mono", T); m.textContent = props.text || "A"; m.style.fontSize = (s * 0.6) + "px"; if (props.color) m.style.color = props.color; }
    if (tl && props.at != null) tl.fromTo(T, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: RSI.M.pop.dur, ease: RSI.M.pop.ease }, props.at);
    return T;
  };
  /**
   * Logo link: tile A pops, connector draws left→right (0.2 s), tile B pops 0.25 s later — "A is connected to B".
   * @param {{a:Object, b:Object, cy?:number, at:number, size?:number, gap?:number}} props
   */
  RSI.logos = function (container, props = {}, tl, at = 0) {
    const L = el("div", "rsi-logos", container); L.style.cssText = "position:absolute;inset:0;z-index:25";
    const s = props.size ?? 196, gap = props.gap ?? 250, cy = props.cy ?? 1180;
    const ax = 540 - (gap + s) / 2, bx = 540 + (gap + s) / 2;
    const ln = el("div", "rsi-line", L); place(ln, { left: ax + s / 2 + 18, top: cy - 2, width: gap - 36, height: 5 });
    ln.style.transformOrigin = "0 50%";
    const A = RSI.tile(L, Object.assign({ cx: ax, cy, size: s, at }, props.a), tl);
    tl.fromTo(ln, { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: "power2.out" }, at + 0.12);
    const B = RSI.tile(L, Object.assign({ cx: bx, cy, size: s, at: at + 0.25 }, props.b), tl);
    Object.assign(L, { a: A, b: B, link: ln });
    return L;
  };

  /**
   * Labelled clip: a vertical clip card on the left and labels with 40 px connectors on the right, each label
   * appearing at its onset (the card's content may change per label: `clips[i]`).
   * @param {{card?:{left,top,width,height}, clips?:Array<Object>, labels:Array<{text:string,at:number}>, at?:number}} props
   */
  RSI.callouts = function (container, props = {}, tl, at = 0) {
    const C = el("div", "rsi-callouts", container); C.style.cssText = "position:absolute;inset:0";
    const cb = props.card || { left: 95, top: 640, width: 330, height: 586 };
    const clips = props.clips || [{ kind: "dark", title: "" }];
    const cards = clips.map((c, i) => {
      const T = RSI.thumb(C, Object.assign({}, cb, c, { radius: 16 }));
      if (i === 0) RSI.fadeIn(tl, T, at); else { const lb = (props.labels || [])[i]; tl.set(T, { opacity: 0 }, 0); tl.set(T, { opacity: 1 }, lb ? lb.at : at + i); }
      return T;
    });
    const labs = (props.labels || []).map((lb, i) => {
      const y = cb.top + 70 + i * ((cb.height - 140) / Math.max(1, (props.labels.length - 1)));
      const g = el("div", null, C); g.style.cssText = `position:absolute;left:${cb.left + cb.width + 6}px;top:${y - 40}px;height:80px;width:${1040 - cb.left - cb.width}px`;
      const ln = el("div", "rsi-line", g); place(ln, { left: 0, top: 38, width: 46, height: 5 });
      const tx = el("div", null, g); tx.style.cssText = "position:absolute;left:58px;top:6px;transform-origin:0 50%";
      const d = disp(tx, lb.text, props.size ?? RSI.SIZE.callout, { cls: "auto" }); d.style.transformOrigin = "0 50%";
      tl.fromTo(g, { opacity: 0, x: -24, filter: "blur(6px)" }, { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.24, ease: "power2.out" }, lb.at);
      return g;
    });
    Object.assign(C, { cards, labels: labs });
    return C;
  };

  /** Hook title band: words in white display caps on the accent box, hard swaps (ref "КАК МОНТИРОВАТЬ" → "REELS" …). */
  RSI.band = function (container, props = {}, tl, at = 0) {
    const B = el("div", "rsi-bandset", container); B.style.cssText = "position:absolute;inset:0;z-index:12";
    const list = norm(props.words, at, props.stagger);
    const size = props.size ?? RSI.SIZE.band, y = props.y ?? 960;
    list.forEach((w, i) => {
      const row = el("div", "rsi-band", B); row.style.top = (y - size * 0.55) + "px"; row.style.opacity = 0;
      const box = el("div", "box", row); disp(box, w.w, size, {});
      tl.set(row, { opacity: 1 }, w.at);
      const end = list[i + 1] ? list[i + 1].at : props.until;
      if (end != null) tl.set(row, { opacity: 0 }, end);
    });
    return B;
  };

  /* ------------------------------------------------------------------ *
   * Transitions
   * ------------------------------------------------------------------ */
  RSI.tx = {
    /** Hard cut: nothing to draw (adjacent clips). */
    cut() { return null; },
    /** Blur dissolve INTO a page (light → red, 0.12 s): incoming starts at 30 % opacity, blur 10 → 0. Call on the incoming page. */
    blurIn(tl, page, at, o = {}) { tl.fromTo(page, { opacity: 0.3, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: o.dur ?? RSI.M.dissolve * 2, ease: "power1.out" }, at); return page; },
    /** Zoom-blur swing-in (head → page, 0.26 s): page from scale 1.15 + rotateX 10 / rotateY −6, blur 8, power3.out. */
    zoomIn(tl, page, at, o = {}) {
      const node = page.cam || page;
      tl.fromTo(node, { scale: 1.15, rotationX: 10, rotationY: -6, filter: "blur(8px)" }, { scale: 1, rotationX: 0, rotationY: 0, filter: "blur(0px)", duration: o.dur ?? RSI.M.zoomIn, ease: "power3.out" }, at);
      return page;
    },
  };

  /* ------------------------------------------------------------------ *
   * Caption track (assembled runs, scripts/captions.py style "i")
   * ------------------------------------------------------------------ */
  /**
   * plan = composition/captions.json: { y, phrases:[{ words:[{w,s,appear}], show, hide, kind?:'big'|'small'|'phone',
   *   key?:i }] }. Head scenes: small captions (1–2 words per phrase, y 1000); page scenes marked kind 'big': big single
   * words (y 960); `key` = index of the CTA keyword (orange gradient). Hard swaps only.
   */
  RSI.captionTrack = function (container, plan = {}, tl) {
    const L = el("div", "rsi rsi-captions", container); L.style.cssText = "position:absolute;inset:0;z-index:50;pointer-events:none";
    (plan.phrases || []).forEach((p) => {
      const ws = p.words.map((w) => ({ w: String(w.w).replace(/[.,!?…:;]+$/g, ""), at: Math.max(w.s, p.show) }));
      if (p.kind === "big") RSI.bigWords(L, { words: ws, until: p.hide }, tl);
      else {
        const text = ws.map((w) => w.w).join(" ");
        const words = [{ w: text, at: ws[0].at }];
        if (p.key != null && ws[p.key]) { words[0].w = ws.slice(0, p.key).map((w) => w.w).join(" ") || ws[p.key].w; words.push({ w: ws[p.key].w, at: ws[p.key].at, key: true }); }
        const C = RSI.captions(L, { words, until: p.hide, y: plan.y || RSI.Y.cap }, tl);
        // words of a 2-word caption sit in their final layout but each appears ON its own onset (never early)
        const row = C.querySelector(".rsi-cap span");
        const lead = p.key != null ? ws.slice(0, p.key) : ws;
        if (row && lead.length > 1) {
          row.textContent = "";
          lead.forEach((w, k) => {
            const sp = el("span", null, row); sp.textContent = (k ? " " : "") + RSI.lower(w.w);
            sp.style.cssText = "font:inherit;letter-spacing:inherit;text-shadow:inherit";
            if (k > 0) { sp.style.opacity = 0; tl.set(sp, { opacity: 1 }, w.at); }
          });
        }
      }
    });
    return L;
  };

  /* ------------------------------------------------------------------ *
   * Layouts — RSI.layout.<id>(clip, spec, tl, at) → page
   * ------------------------------------------------------------------ */
  const parts = (L, id, o) => { L.layout = id; L.parts = o; return L; };
  const pg = (clip, spec, tl, at, theme) => RSI.page(clip, { theme: spec.theme || theme || "red", handle: spec.handle, drift: spec.drift }, tl, at);
  RSI.layout = {
    /** hook (layouts.md `hero`): tilted 2×2 reel-cover grid + title band words hard-cutting. spec {covers[4], words[], handle} */
    hook(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at);
      const wrap = el("div", null, P.cam); wrap.style.cssText = "position:absolute;left:150px;top:300px;width:780px;height:1200px";
      const covers = spec.covers || [{ kind: "red" }, { kind: "dark" }, { kind: "dark" }, { kind: "red" }];
      const g = RSI.grid(wrap, { items: covers, cols: 2, cw: 360, ch: 560, px: 380, py: 580, cx: 390, top: 20, at, stagger: 0.04 }, tl, at);
      tl.fromTo(wrap, { rotationY: -14, rotationX: 6, scale: 0.98 }, { rotationY: -10, rotationX: 4, scale: 1.02, duration: spec.dur ?? 2.6, ease: "none" }, at);
      const b = RSI.band(P.cam, { words: spec.words || [], y: spec.bandY ?? 900, until: spec.until }, tl, at);
      return parts(P, "hook", { grid: g, band: b });
    },
    /** statement (layouts.md `statement`): plain page + big single words. spec {theme, words[], handle} */
    statement(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at);
      const w = RSI.bigWords(P.cam, { words: spec.words || [], until: spec.until }, tl, at);
      return parts(P, "statement", { words: w });
    },
    /** head (layouts.md `head`): footage + small word captions (+ CTA keyword, + optional logo link). spec {footage, words[], logos} */
    head(clip, spec = {}, tl, at = 0) {
      const L = el("div", "rsi rsi-page", clip); L.style.cssText = "position:absolute;inset:0";
      const f = RSI.footage(L, spec.footage || {});
      const lg = spec.logos ? RSI.logos(L, spec.logos, tl, spec.logos.at ?? at) : null;
      const c = RSI.captions(L, { words: spec.words || [], until: spec.until }, tl, at);
      return parts(L, "head", { footage: f, captions: c, logos: lg });
    },
    /** cta (layouts.md `head`): head + captions ending on the orange keyword held to the end. */
    cta(clip, spec = {}, tl, at = 0) { return parts(RSI.layout.head(clip, spec, tl, at), "cta", null); },
    /** split (layouts.md `compare` / `head-side`): page top half (grid / logos / builder) + head bottom half, captions on the seam. */
    split(clip, spec = {}, tl, at = 0) {
      const L = el("div", "rsi rsi-page", clip); L.style.cssText = "position:absolute;inset:0";
      const top = el("div", null, L); top.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:960px;overflow:hidden";
      const P = RSI.page(top, { theme: spec.theme || "red", handle: false });
      P.style.height = "960px";
      const content = spec.top ? spec.top(P.cam, tl, at) : spec.grid ? RSI.grid(P.cam, Object.assign({ cols: 3, cw: 180, ch: 320, px: 270, py: 414, top: 160, at }, spec.grid), tl, at) : null;
      const f = RSI.footage(L, Object.assign({ box: { left: 0, top: 960, width: 1080, height: 960 } }, spec.footage || {}));
      const c = RSI.captions(L, { words: spec.words || [], y: spec.capY ?? 972, until: spec.until }, tl, at);
      return parts(L, "split", { page: P, content, footage: f, captions: c });
    },
    /** window (layouts.md `media`): desktop window with a chat prompt, fade-in + 3D tilt + camera push-in / pull-out, optional list below. */
    window(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at);
      const box = Object.assign({ left: 40, top: 520, width: 1000, height: 760 }, spec.box || {});
      const W = RSI.window(P.cam, Object.assign({}, box, { content: spec.content }), tl, spec.enterAt ?? at + 0.04);
      let chat = null;
      if (spec.chat) chat = RSI.chat(W.body, Object.assign({ left: 70, top: 150, width: box.width - 200 }, spec.chat), tl, at);
      // camera on the WINDOW only (ref K 13–15: the UI zooms, the page grid and handle stay) or on the whole page
      if (spec.camera) RSI.camera(spec.cameraTarget === "page" ? P : W, tl, spec.camera, { from: spec.cameraFrom, origin: spec.origin, setAt: at });
      const list = spec.list ? RSI.list(P.cam, spec.list, tl, at) : null;
      return parts(P, "window", { window: W, chat, list });
    },
    /** chat (layouts.md `media`/`list`): chat prompt on the page (+ grid above, + list below), camera keys optional. */
    chat(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at, spec.theme || "light");
      const g = spec.grid ? RSI.grid(P.cam, spec.grid, tl, at) : null;
      const C = RSI.chat(P.cam, Object.assign({ light: P.theme === "light" }, spec.chat || {}), tl, at);
      if (P.theme === "light") C.querySelector(".greet").style.color = "#2A2522";
      if (spec.chatEnter) tl.fromTo(C, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, spec.chatEnter);
      if (spec.gridShrink) ft(tl, g, { scale: 1, y: 0 }, { scale: spec.gridShrink.scale ?? 0.62, y: spec.gridShrink.y ?? -330, duration: 0.35, ease: "power2.inOut" }, spec.gridShrink.at);
      if (spec.camera) RSI.camera(P, tl, spec.camera, { origin: spec.origin });
      const list = spec.list ? RSI.list(P.cam, spec.list, tl, at) : null;
      return parts(P, "chat", { grid: g, chat: C, list });
    },
    /** phone (layouts.md `media`): phone screen recording + word above. spec {content, words[], cx, cy, height} */
    phone(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at);
      const ph = RSI.phone(P.cam, Object.assign({ at: at + 0.04 }, spec), tl, at);
      return parts(P, "phone", { phone: ph });
    },
    /** tree (layouts.md `list`/`hero`): root clip + legs + labels on onsets, slow drift 1 → 1.05. */
    tree(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, Object.assign({ drift: { dur: spec.dur ?? 3, to: 1.05 } }, spec), tl, at);
      const t = RSI.tree(P.cam, spec, tl, at);
      if (spec.blurIn !== false) RSI.tx.blurIn(tl, P, at);
      return parts(P, "tree", { tree: t });
    },
    /** cards (layouts.md `list`): light page, optional big word first, then dark card stack with dark-red labels. */
    cards(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at, "light");
      const w = spec.words ? RSI.bigWords(P.cam, { words: spec.words, until: spec.cardsAt ?? (spec.items && spec.items[0] && spec.items[0].at) }, tl, at) : null;
      const s = RSI.cards(P.cam, { items: spec.items || [], cy: spec.cy }, tl, at);
      return parts(P, "cards", { words: w, cards: s });
    },
    /** grid (layouts.md `media`): reel-cover grid filling one by one (light or red page). */
    grid(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at, spec.theme || "light");
      const g = RSI.grid(P.cam, Object.assign({ at }, spec.grid || {}), tl, at);
      if (spec.camera) RSI.camera(P, tl, spec.camera, { origin: spec.origin });
      return parts(P, "grid", { grid: g });
    },
    /** logos (layouts.md `stack`): logo link on a page (+ big words). */
    logos(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at);
      const lg = RSI.logos(P.cam, Object.assign({ cy: 960 }, spec.logos || {}), tl, (spec.logos && spec.logos.at) ?? at);
      const w = spec.words ? RSI.bigWords(P.cam, { words: spec.words, y: 700, until: spec.until }, tl, at) : null;
      return parts(P, "logos", { logos: lg, words: w });
    },
    /** callouts (layouts.md `list`): labelled clip (card left, connectors + labels right). */
    callouts(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at);
      const c = RSI.callouts(P.cam, spec, tl, at);
      return parts(P, "callouts", { callouts: c });
    },
    /** rows (layouts.md `list`): cream rows + dark prompt bar, zoom-blur swing-in. */
    rows(clip, spec = {}, tl, at = 0) {
      const P = pg(clip, spec, tl, at);
      const r = RSI.rows(P.cam, spec, tl, at);
      if (spec.zoomIn !== false) RSI.tx.zoomIn(tl, P, at);
      return parts(P, "rows", { rows: r });
    },
  };

  /** Measured boxes of display lines under root (for side-by-side checks against the teardown numbers). */
  RSI.audit = function (root) {
    return Array.from((root || document).querySelectorAll(".rsi-disp")).map((n) => {
      const r = n.getBoundingClientRect();
      return { text: n.textContent, x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), sx: n.squeeze };
    });
  };
  window.RSI = RSI;
})();
