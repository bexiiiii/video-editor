/* reels-studio · Style K "UI Story Explainer" — component library (global RSK)
 * Spec: references/style-k.md · measurements: references/teardowns/style-k/Dg7eYfwxhDr.md
 * Load order: GSAP → lib/runtime.js (RS, optional) → lib/tokens-k.css → lib/k.js. Build inside `await RSK.ready()`,
 * register the timeline last.
 *
 * Model: a studio talking head that carries small INTERFACE objects instead of headlines — the hook types into a search
 * bar, objections arrive as cyan chat bubbles, options become an italic lead word + white strike tag or white label tags
 * with orange counters; a big word / numeral is baked BEHIND the head (scripts/behind_head.py). Tiny regular captions sit
 * at a constant y 1278 on the chest. Pages (hard cuts): peach page with floating app windows where the sentence types in,
 * white grid page with an orange street sign, orange benefit tabs, a flat hub diagram, an orange quote page with a tilted
 * pill, a tilted photo card with the running caption under it, full-screen B-roll. CTA: phone mockup sliding over the
 * wide shot; black end card where a pen-tip line draws a skyline and leaves the wordmark.
 *
 * Contract (references/contracts.md): RSK.<builder>(container, props, tl, at?) → HTMLElement
 *   - absolute timeline seconds; seek-safe sets / fromTo(immediateRender:false) only; deterministic; no Date / Math.random.
 *   - every builder hides its node at 0 and shows it at `at`; `end` (optional) hides it again (hard cut).
 * Flat 2D objects with soft shadows only. No emoji, no 3D renders, no drawn people, no third-party logos / UI.
 */
(function () {
  "use strict";
  const RSK = { version: "1.0.0" };
  const el = (tag, cls, parent, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = (n, o) => { Object.keys(o).forEach((k) => { const v = o[k]; n.style[k] = typeof v === "number" && !/opacity|zIndex|fontWeight|lineHeight/.test(k) ? v + "px" : v; }); return n; };
  const ft = (tl, t, from, to, at) => tl.fromTo(t, from, Object.assign({ immediateRender: false }, to), at);
  /** Reveal tween whose FROM state is also forced at `hideAt` (the moment the parent shows), so nothing flashes in its
   *  final state between the parent's cut-in and the reveal. */
  const rev = (tl, t, from, to, at, hideAt) => { tl.set(t, from, Math.max(0.0001, hideAt)); return ft(tl, t, from, to, at); };
  RSK.el = el; RSK.esc = esc; RSK.ft = ft; RSK.rev = rev;

  /* Measured constants (teardown §3–§5, 1080 px frame) */
  RSK.Y = { cap: 1278, search: 1071, bubbleLow: 1330 };
  RSK.SIZE = { cap: 44, search: 34, bubble: 32, lead: 76, tag: 46, title: 66, window: 60, board: 76, tab: 42, pill: 62, label: 52 };
  RSK.M = {
    slideUp: { y: 80, blur: 12, dur: 0.35, ease: "power3.out" },        // search bar
    bubble: { x: -120, rot: -4, blur: 10, dur: 0.3, ease: "back.out(1.4)" },
    type: { cps: 18 },                                                  // typing speed when not synced to words
    swing: { rot: 40, y: 500, blur: 16, dur: 0.45, ease: "back.out(1.2)" },
    tab: { x: 600, blur: 10, dur: 0.35, ease: "power3.out" },
    blurIn: { blur: 14, scale: 1.06, dur: 0.3, ease: "power2.out" },
  };
  RSK.COLORS = { paper: "#FCFCFC", ink: "#3A3A3A", title: "#6F6F6F", accent: "#F0703A", chat: "#16B5ED", quote: "#D25723", sign: "#FC7138" };

  /** Wait for Inter incl. Uzbek / Kazakh Cyrillic. */
  RSK.ready = function () {
    const f = document.fonts;
    const sample = "ЎўҚқҒғҲҳӘәҢңӨөҰұҮүҺһІі АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ абв oʻgʻ 0123456789 «»₸$";
    const specs = ["400 64px Inter", "500 64px Inter", "600 64px Inter", "700 64px Inter", "italic 400 64px Inter"];
    if (!f || !f.load) return Promise.resolve();
    return Promise.all(specs.map((s) => f.load(s, sample).catch(() => null))).then(() => f.ready);
  };

  /** Visibility window: hidden before `at`, visible until `end` (hard cut). */
  RSK.show = function (tl, node, at, end) {
    tl.set(node, { autoAlpha: 0 }, 0);
    tl.set(node, { autoAlpha: 1 }, Math.max(0.0001, at));
    if (end != null) tl.set(node, { autoAlpha: 0 }, end);
    return node;
  };

  /** Typing text into `host`: chars appear one by one between t0 and t1 (or at cps), caret blinks until `end`.
   *  Line breaks: "\n". Returns {caret}. */
  RSK.type = function (host, text, tl, t0, t1, opts = {}) {
    const chars = Array.from(text);
    const n = chars.filter((c) => c !== "\n").length || 1;
    const dur = t1 != null ? Math.max(0.05, t1 - t0) : n / (opts.cps || RSK.M.type.cps);
    let i = 0;
    const spans = [];
    chars.forEach((c) => {
      if (c === "\n") { el("br", null, host); return; }
      const s = el("span", null, host, esc(c));
      s.style.display = "none";
      spans.push([s, t0 + (dur * i++) / n]);
    });
    spans.forEach(([s, t]) => { tl.set(s, { display: "inline" }, Math.max(0.0001, t)); });
    let caret = null;
    if (opts.caret !== false) {
      caret = el("span", "rsk-caret", host);
      const end = opts.end != null ? opts.end : t0 + dur + 1.5;
      for (let t = t0 + dur + 0.25, k = 0; t < end; t += 0.27, k++) tl.set(caret, { opacity: k % 2 ? 1 : 0 }, t);
    }
    return { caret, dur };
  };

  /* ------------------------------------------------------------------ *
   * Tiny captions — constant y 1278, hard swaps, hidden while a widget speaks
   * phrases: [{text, show, hide, y?}]
   * ------------------------------------------------------------------ */
  RSK.captions = function (container, phrases, tl) {
    const root = el("div", "rsk", container);
    css(root, { position: "absolute", inset: 0, zIndex: 900, pointerEvents: "none" });
    phrases.forEach((p) => {
      const n = el("div", "rsk-cap", root, esc(p.text));
      n.style.top = (p.y || RSK.Y.cap) + "px";
      RSK.show(tl, n, p.show, p.hide);
    });
    return root;
  };

  /* ------------------------------------------------------------------ *
   * Search bar on the head (hook)
   * props: {text, at, typeFrom?, typeTo?, end, left=155, top=1071, width=741}
   * ------------------------------------------------------------------ */
  RSK.searchBar = function (container, p, tl) {
    const root = el("div", "rsk", container);
    const bar = el("div", "rsk-search", root);
    css(bar, { left: p.left ?? 155, top: p.top ?? RSK.Y.search, width: p.width ?? 741 });
    const txt = el("div", "txt", bar);
    el("div", "go", bar, '<svg width="54" height="30" viewBox="0 0 54 30"><path d="M2 15h46M36 3l13 12-13 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    RSK.show(tl, root, p.at, p.end);
    const m = RSK.M.slideUp;
    ft(tl, bar, { y: m.y, opacity: 0, filter: `blur(${m.blur}px)` }, { y: 0, opacity: 1, filter: "blur(0px)", duration: m.dur, ease: m.ease }, p.at);
    RSK.type(txt, p.text, tl, p.typeFrom ?? p.at + 0.15, p.typeTo, { end: p.end });
    return root;
  };

  /* ------------------------------------------------------------------ *
   * Chat bubbles stacking like a DM thread
   * props: {items:[{text, at}], end, left=200, low=1330, gap=24}
   * the newest bubble lands at `low`; older ones move up by its height + gap and shrink to 0.92
   * ------------------------------------------------------------------ */
  RSK.bubbles = function (container, p, tl) {
    const root = el("div", "rsk", container);
    RSK.show(tl, root, p.items[0].at, p.end);
    const nodes = p.items.map((it) => {
      const b = el("div", "rsk-bubble", root, esc(it.text));
      css(b, { left: p.left ?? 200, top: p.low ?? RSK.Y.bubbleLow, transformOrigin: "100% 100%" });
      return b;
    });
    const m = RSK.M.bubble;
    nodes.forEach((b, i) => {
      const at = p.items[i].at;
      tl.set(b, { autoAlpha: 0 }, 0);
      tl.set(b, { autoAlpha: 1 }, at);
      ft(tl, b, { x: m.x, rotation: m.rot, opacity: 0, filter: `blur(${m.blur}px)` }, { x: 0, rotation: 0, opacity: 1, filter: "blur(0px)", duration: m.dur, ease: m.ease }, at);
      for (let j = 0; j < i; j++) {
        const lift = (i - j) * ((p.pitch ?? 150) + (p.gap ?? 24));
        ft(tl, nodes[j], { y: -(lift - (p.pitch ?? 150) - (p.gap ?? 24)) }, { y: -lift, scale: 0.92, duration: 0.3, ease: "power3.out" }, at);
      }
    });
    return root;
  };

  /* ------------------------------------------------------------------ *
   * Italic lead word + white tag (optional orange strike over the wrong option)
   * props: {lead, leadAt, leadLeft=110, leadTop=1150, tag:[{t, acc?}], tagAt, tagLeft=250, tagTop=1240, strike?:{at, width}, end}
   * ------------------------------------------------------------------ */
  RSK.leadTag = function (container, p, tl) {
    const root = el("div", "rsk", container);
    RSK.show(tl, root, p.leadAt, p.end);
    const lead = el("div", "rsk-lead", root);
    css(lead, { left: p.leadLeft ?? 110, top: p.leadTop ?? 1150 });
    Array.from(p.lead).forEach((c, i) => {
      const s = el("span", null, lead, c === " " ? "&nbsp;" : esc(c));
      s.style.display = "inline-block";
      rev(tl, s, { opacity: 0, filter: "blur(10px)", x: -10 }, { opacity: 1, filter: "blur(0px)", x: 0, duration: 0.22, ease: "power2.out" }, p.leadAt + i * 0.035, p.leadAt);
    });
    if (p.tag) {
      const tag = el("div", "rsk-tag", root, p.tag.map((s) => (s.acc ? `<span class="acc">${esc(s.t)}</span>` : esc(s.t))).join(""));
      css(tag, { left: p.tagLeft ?? 250, top: p.tagTop ?? 1240, transformOrigin: "50% 50%" });
      tl.set(tag, { autoAlpha: 0 }, 0);
      tl.set(tag, { autoAlpha: 1 }, p.tagAt);
      ft(tl, tag, { rotation: -12, y: -40, opacity: 0, filter: "blur(12px)" }, { rotation: -3, y: 0, opacity: 1, filter: "blur(0px)", duration: 0.35, ease: "back.out(1.5)" }, p.tagAt);
      if (p.strike) {
        const st = el("div", "strike", tag);
        css(st, { width: p.strike.width });
        ft(tl, st, { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.inOut" }, p.strike.at);
      }
    }
    return root;
  };

  /* ------------------------------------------------------------------ *
   * White label tags with orange counters (stacked, on the chest)
   * props: {items:[{text, at, badge, color?}], cx=540, top=1360, pitch=96, end}
   * ------------------------------------------------------------------ */
  RSK.labelTags = function (container, p, tl) {
    const root = el("div", "rsk", container);
    RSK.show(tl, root, p.items[0].at, p.end);
    p.items.forEach((it, i) => {
      const n = el("div", "rsk-label", root, esc(it.text));
      n.style.color = it.color || (i === 0 ? "var(--rsk-accent)" : "var(--rsk-ink-strong)");
      css(n, { left: (p.cx ?? 540) + "px", top: (p.top ?? 1360) + i * (p.pitch ?? 96), transform: "translateX(-50%)", zIndex: 10 + i });
      const b = it.badge != null ? el("div", "badge", n, esc(it.badge)) : null;
      tl.set(n, { autoAlpha: 0 }, 0);
      tl.set(n, { autoAlpha: 1 }, it.at);
      ft(tl, n, { y: 40, opacity: 0, filter: "blur(10px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.25, ease: "power3.out" }, it.at);
      if (b) rev(tl, b, { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(2)" }, it.at + 0.12, it.at);
    });
    return root;
  };

  /* ------------------------------------------------------------------ *
   * Peach page with floating app windows; the sentence types into the front window
   * props: {text, at, end, typeFrom, typeTo, pill?, seed?}
   * ------------------------------------------------------------------ */
  RSK.windowPage = function (container, p, tl) {
    const page = el("div", "rsk rsk-page peach", container);
    RSK.show(tl, page, p.at, p.end);
    const cam = el("div", "cam", page);
    const dur = (p.end ?? p.at + 3) - p.at;
    const bg = [[-120, 40, 520, 0.9, 12], [640, -60, 480, 0.85, 10], [-60, 1460, 560, 0.95, 14], [600, 1500, 520, 0.9, 12], [760, 520, 420, 0.7, 9], [-180, 900, 380, 0.7, 9]];
    bg.forEach(([x, y, w, s, blur], i) => {
      const win = el("div", "rsk-window", cam);
      css(win, { left: x, top: y, width: w, height: w * 0.66, filter: `blur(${blur}px)`, opacity: 0.9 });
      el("div", "bar", win, '<div class="av"></div><div class="dots"><i></i><i></i><i></i></div>');
      el("div", "body", win, '<div style="height:26px;width:80%;background:#d9d9d9;border-radius:8px;margin:6px 0 18px"></div><div style="height:26px;width:62%;background:#e3e3e3;border-radius:8px"></div>');
      ft(tl, win, { y: 0, x: 0 }, { y: (i % 2 ? -1 : 1) * 40, x: (i % 3 - 1) * 24, duration: dur, ease: "none" }, p.at);
    });
    const front = el("div", "rsk-window", cam);
    css(front, { left: 120, top: 640, width: 760, minHeight: 500 });
    el("div", "bar", front, '<div class="av"></div><div class="dots"><i></i><i></i><i></i></div>');
    const body = el("div", "body", front);
    if (p.pill) el("div", "pill", front, esc(p.pill));
    ft(tl, front, { y: 30, scale: 0.97 }, { y: -20, scale: 1, duration: dur, ease: "sine.inOut" }, p.at);
    ft(tl, cam, { scale: 1.06 }, { scale: 1.0, duration: dur, ease: "power1.out" }, p.at);
    RSK.type(body, p.text, tl, p.typeFrom ?? p.at + 0.1, p.typeTo, { end: p.end });
    return page;
  };

  /* ------------------------------------------------------------------ *
   * White grid page + orange street sign; grey two-line header, words blur in on the voice
   * props: {at, end, header:[[{w, at}]], boards:[{text, dir:"right"|"left", at?}]}
   * Geometry = reference frame (settled): boards slope DOWN to the right (+13° / +17°), top board over the bottom
   * one, thin metal pole leaning (+14°) from behind the top board past the bottom edge, header centred at y ≈ 425 / 520.
   * Motion = reference: the sign flies in from the bottom-left with motion blur, overshoots big, pulls back, then
   * pushes in to the settled frame; each board swings on the pole with a small overshoot, one after the other.
   * ------------------------------------------------------------------ */
  RSK.signPage = function (container, p, tl) {
    const page = el("div", "rsk rsk-page", container);
    RSK.show(tl, page, p.at, p.end);
    el("div", "rsk-grid", page);
    const title = el("div", "rsk-title sign", page);
    css(title, { left: 60, right: 60, top: 378, textAlign: "center" });
    (p.header || []).forEach((line) => {
      const ln = el("div", null, title);
      line.forEach((w) => {
        const s = el("span", "w", ln, esc(w.w));
        rev(tl, s, { opacity: 0, filter: "blur(12px)", color: "#C9C9C9" }, { opacity: 1, filter: "blur(0px)", color: "#7C7C7C", duration: 0.5, ease: "power2.out" }, w.at, p.at);
      });
    });
    const sign = el("div", null, page);
    css(sign, { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "540px 1100px" });
    const post = el("div", "rsk-post", sign);
    css(post, { left: 586, top: 812, width: 38, height: 1300, transform: "rotate(14deg)", transformOrigin: "50% 0" });
    const geo = [{ left: 112, top: 822, rot: 13 }, { left: 172, top: 1108, rot: 17 }];
    const arrowR = '<svg width="96" height="62" viewBox="0 0 78 52"><path d="M6 26h62M46 8l20 18-20 18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const arrowL = arrowR.replace("<path", '<path transform="translate(78 0) scale(-1 1)"');
    const nodes = (p.boards || []).map((b, i) => {
      const n = el("div", "rsk-board" + (i ? " lo" : ""), sign);
      n.innerHTML = b.dir === "left"
        ? `<span class="cell">${arrowL}</span><span class="sep"></span><span class="txt">${esc(b.text)}</span>`
        : `<span class="txt">${esc(b.text)}</span><span class="sep"></span><span class="cell">${arrowR}</span>`;
      const tx = n.querySelector(".txt");
      css(tx, { fontSize: Math.min(104, Math.round(560 / (b.text.length * 0.55))) });   // long labels shrink to fit
      const g = geo[i] || geo[1];
      css(n, { left: g.left, top: g.top, zIndex: 10 - i, transformOrigin: b.dir === "left" ? "62% 50%" : "60% 50%" });
      rev(tl, n, { rotation: g.rot - 24 }, { rotation: g.rot, duration: 0.6, ease: "back.out(2.2)" }, p.at + 0.04 + i * 0.12, p.at);
      if (b.at != null) ft(tl, n, { scale: 1 }, { scale: 1.05, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, b.at);
      return n;
    });
    // camera on the sign: fly-in from bottom-left → overshoot big → pull back → push in → slow drift
    const t = p.at, end = p.end ?? p.at + 2;
    rev(tl, sign, { x: -420, y: 700, scale: 0.35, rotation: -8, filter: "blur(16px)" },
      { x: 0, y: -90, scale: 1.25, rotation: 0, filter: "blur(8px)", duration: 0.22, ease: "power2.out" }, t, t);
    ft(tl, sign, { x: 0, y: -90, scale: 1.25, filter: "blur(8px)" }, { x: 30, y: 50, scale: 0.78, filter: "blur(0px)", duration: 0.36, ease: "power2.inOut" }, t + 0.22);
    ft(tl, sign, { x: 30, y: 50, scale: 0.78 }, { x: 0, y: 0, scale: 1.0, duration: 0.5, ease: "power2.inOut" }, t + 0.58);
    ft(tl, sign, { scale: 1.0 }, { scale: 1.03, duration: Math.max(0.1, end - t - 1.08), ease: "none" }, t + 1.08);
    return page;
  };

  /* ------------------------------------------------------------------ *
   * Orange quote page: giant pale quotation marks + tilted pill where the line types in
   * props: {text, at, end, typeFrom, typeTo}
   * ------------------------------------------------------------------ */
  RSK.quotePage = function (container, p, tl) {
    const page = el("div", "rsk rsk-page quote", container);
    RSK.show(tl, page, p.at, p.end);
    const cam = el("div", "cam", page);
    [[640, -260, 0, 1], [120, 380, 0, 1], [-60, 1180, 8, 0.8], [560, 1450, 10, 0.8]].forEach(([x, y, blur, o]) => {
      const q = el("div", "rsk-qmark", cam, "”");
      css(q, { left: x, top: y, filter: blur ? `blur(${blur}px)` : "none", opacity: o });
    });
    const pill = el("div", "rsk-pill", cam);
    css(pill, { left: 110, top: 660, width: 860, minHeight: 270, transformOrigin: "50% 50%" });
    el("div", "ico", pill, '<svg width="48" height="48" viewBox="0 0 48 48"><path d="M16 32L32 16M20 16h12v12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    const txt = el("div", null, pill);
    ft(tl, pill, { rotation: -18, scale: 0.9, opacity: 0.0 }, { rotation: -10, scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" }, p.at);
    ft(tl, cam, { y: 60 }, { y: -40, duration: (p.end ?? p.at + 2) - p.at, ease: "none" }, p.at);
    RSK.type(txt, p.text, tl, p.typeFrom ?? p.at + 0.1, p.typeTo, { end: p.end });
    return page;
  };

  /* ------------------------------------------------------------------ *
   * Orange benefit tabs sliding in from the right edge (white page + grey title)
   * props: {at, end, title:[[{w,at}]], items:[{text, at}], top=640, pitch=210}
   * ------------------------------------------------------------------ */
  RSK.tabsPage = function (container, p, tl) {
    const page = el("div", "rsk rsk-page", container);
    RSK.show(tl, page, p.at, p.end);
    el("div", "rsk-grid", page);
    const title = el("div", "rsk-title", page);
    css(title, { left: 110, top: 300 });
    (p.title || []).forEach((line) => {
      const ln = el("div", null, title);
      line.forEach((w) => { const s = el("span", "w", ln, esc(w.w)); rev(tl, s, { opacity: 0, filter: "blur(14px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.3 }, w.at, p.at); });
    });
    const m = RSK.M.tab;
    p.items.forEach((it, i) => {
      const t = el("div", "rsk-tab", page, esc(it.text));
      css(t, { top: (p.top ?? 640) + i * (p.pitch ?? 210) });
      tl.set(t, { autoAlpha: 0 }, 0); tl.set(t, { autoAlpha: 1 }, it.at);
      ft(tl, t, { x: m.x, filter: `blur(${m.blur}px)` }, { x: 0, filter: "blur(0px)", duration: m.dur, ease: m.ease }, it.at);
    });
    return page;
  };

  /* ------------------------------------------------------------------ *
   * Flat hub diagram: orange core + numbered white satellites with line icons, slow orbit
   * props: {at, end, core, sats:[{label, at, tint?}]}
   * ------------------------------------------------------------------ */
  RSK.hubPage = function (container, p, tl) {
    const page = el("div", "rsk rsk-page", container);
    RSK.show(tl, page, p.at, p.end);
    el("div", "rsk-grid", page);
    const cam = el("div", "cam", page);
    const cx = 540, cy = 900, R = 360;
    const svg = el("div", null, cam);
    css(svg, { position: "absolute", inset: 0 });
    const icon = '<svg width="70" height="56" viewBox="0 0 70 56"><path d="M6 52V14h22v38M28 52V4h24v48M52 52V24h12v28M2 52h66M12 22h6M12 32h6M12 42h6M34 12h6M34 22h6M34 32h6M44 12h4M44 22h4M44 32h4" fill="none" stroke="currentColor" stroke-width="3"/></svg>';
    let lines = "";
    const pts = p.sats.map((s, i) => { const a = (-135 + i * (360 / p.sats.length)) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    pts.forEach(([x, y]) => { lines += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#9A9A9A" stroke-width="2"/>`; });
    svg.innerHTML = `<svg width="1080" height="1920" style="position:absolute;inset:0">${lines}</svg>`;
    const core = el("div", "rsk-hub core", cam, esc(p.core));
    css(core, { left: cx - 150, top: cy - 150, width: 300, height: 300 });
    p.sats.forEach((s, i) => {
      const [x, y] = pts[i];
      const n = el("div", "rsk-hub sat", cam, `${icon}<div>${esc(s.label)}</div>`);
      css(n, { left: x - 130, top: y - 130, width: 260, height: 260 });
      if (s.tint) n.style.background = s.tint;
      rev(tl, n, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }, s.at, p.at);
    });
    const d = (p.end ?? p.at + 3) - p.at;
    ft(tl, cam, { scale: 1.25, rotation: -6 }, { scale: 1.0, rotation: 0, duration: d, ease: "power2.out" }, p.at);
    return page;
  };

  /* ------------------------------------------------------------------ *
   * Tilted photo card on white with the running caption in grey under it
   * props: {src, at, end, phrases:[{text, show, hide}]}
   * ------------------------------------------------------------------ */
  RSK.photoCard = function (container, p, tl) {
    const page = el("div", "rsk rsk-page", container);
    RSK.show(tl, page, p.at, p.end);
    el("div", "rsk-grid", page);
    const wrap = el("div", null, page);
    css(wrap, { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, perspective: "1600px" });
    const card = el("div", "rsk-photo", wrap, `<img src="${esc(p.src)}" alt="">`);
    css(card, { left: 140, top: 620, width: 800, height: 540, transform: "rotateY(-14deg) rotateX(6deg) rotateZ(2deg)" });
    ft(tl, card, { x: 80, filter: "blur(8px)" }, { x: 0, filter: "blur(0px)", duration: 0.4, ease: "power3.out" }, p.at);
    (p.phrases || []).forEach((ph) => {
      const c = el("div", "rsk-cap", page, esc(ph.text));
      css(c, { top: 1240, color: "#5A5A5A", textShadow: "none" });
      RSK.show(tl, c, ph.show, ph.hide);
    });
    return page;
  };

  /* ------------------------------------------------------------------ *
   * Full-screen B-roll (natural colour, slow push)
   * props: {src, at, end, kb:[from, to], origin?}
   * ------------------------------------------------------------------ */
  RSK.broll = function (container, p, tl) {
    const page = el("div", "rsk rsk-page", container);
    page.style.background = "#000";
    RSK.show(tl, page, p.at, p.end);
    const img = el("img", null, page);
    img.src = p.src; img.alt = "";
    css(img, { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transformOrigin: p.origin || "50% 50%" });
    const kb = p.kb || [1.0, 1.08];
    ft(tl, img, { scale: kb[0] }, { scale: kb[1], duration: (p.end ?? p.at + 2) - p.at, ease: "none" }, p.at);
    return page;
  };

  /* ------------------------------------------------------------------ *
   * CTA phone mockup sliding over the wide shot (the client's handle + a comment field)
   * props: {at, end, handle, comment="+", commentAt, hint, button, tiles:[img urls — client / credited stock], left=290, top=200,
   *         blurTarget (selector of the head video, softened while the phone is parked), exitAt (phone slides out left)}
   * Reference: the phone parks centred over the wide shot (it covers the speaker for ≈ 3 s); keep its bottom above the
   * caption line (y < 1250) so the tiny caption stays readable on the chest line.
   * Never invent follower counts or post numbers.
   * ------------------------------------------------------------------ */
  RSK.phoneCTA = function (container, p, tl) {
    const root = el("div", "rsk", container);
    RSK.show(tl, root, p.at, p.end);
    const ph = el("div", "rsk-phone", root);
    css(ph, { left: p.left ?? 290, top: p.top ?? 200 });
    el("div", "island", ph);
    const scr = el("div", "scr", ph);
    scr.innerHTML = `
      <div style="padding:76px 28px 0;font-size:24px;color:#111;display:flex;align-items:center;gap:12px">
        <span style="font-size:30px">‹</span><b style="font-weight:600">${esc(p.handle)}</b></div>
      <div style="display:flex;align-items:center;gap:18px;padding:22px 28px">
        <div style="width:96px;height:96px;border-radius:50%;background:linear-gradient(160deg,#1E1E1E 20%,var(--rsk-accent));flex:none"></div>
        <div style="flex:1"><div style="height:16px;width:80%;background:#E9E9E9;border-radius:6px;margin-bottom:12px"></div>
          <div style="height:16px;width:56%;background:#EFEFEF;border-radius:6px"></div></div></div>
      <div style="margin:4px 28px 0;height:56px;border-radius:12px;background:#4E5BF2;color:#fff;font-size:22px;font-weight:600;display:flex;align-items:center;justify-content:center">${esc(p.button || "")}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:22px">${(p.tiles || []).map((t) => `<div style="aspect-ratio:1/1;background:#ddd url('${esc(t)}') center/cover"></div>`).join("")}</div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:300px;background:#fff;border-top:1px solid #EEE;border-radius:28px 28px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.08)">
        <div style="text-align:center;font-size:20px;font-weight:600;color:#111;padding-top:22px">${esc(p.hint || "")}</div>
        <div class="rsk-cmt" style="position:absolute;left:24px;right:24px;bottom:120px;height:70px;border-radius:36px;border:2px solid #E4E4E4;display:flex;align-items:center;padding:0 24px;font-size:34px;color:#111"></div>
      </div>`;
    const cmt = scr.querySelector(".rsk-cmt");
    RSK.type(cmt, p.comment ?? "+", tl, p.commentAt ?? p.at + 0.7, (p.commentAt ?? p.at + 0.7) + 0.05, { end: p.end });
    ft(tl, ph, { x: 900, rotation: 8, filter: "blur(14px)" }, { x: 0, rotation: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out" }, p.at);
    // ref: the background goes soft while the phone is parked, the phone leaves to the left before the last line
    const bg = p.blurTarget ? document.querySelector(p.blurTarget) : null;
    if (bg) {
      tl.set(bg, { filter: "blur(0px)" }, 0);
      ft(tl, bg, { filter: "blur(0px)" }, { filter: "blur(9px)", duration: 0.45, ease: "power2.out" }, p.at);
      if (p.exitAt != null) ft(tl, bg, { filter: "blur(9px)" }, { filter: "blur(0px)", duration: 0.35, ease: "power2.inOut" }, p.exitAt);
    }
    if (p.exitAt != null) ft(tl, ph, { x: 0, filter: "blur(0px)" }, { x: -1000, filter: "blur(16px)", duration: 0.38, ease: "power3.in" }, p.exitAt);
    return root;
  };

  /* ------------------------------------------------------------------ *
   * Black end card: a pen-tip dot draws a skyline polyline left → right and leaves the wordmark behind it
   * props: {wordmark, at, end, y=960, draw=1.8}
   * ------------------------------------------------------------------ */
  RSK.endcard = function (container, p, tl) {
    const page = el("div", "rsk rsk-page black", container);
    RSK.show(tl, page, p.at, p.end);
    const y = p.y ?? 960, draw = p.draw ?? 1.8;
    const pts = [[150, y], [150, y - 70], [230, y - 70], [230, y - 20], [300, y - 20], [300, y - 120], [390, y - 120], [390, y - 40], [470, y - 40],
      [470, y - 160], [560, y - 160], [560, y - 60], [640, y - 60], [640, y - 100], [730, y - 100], [730, y - 30], [820, y - 30], [820, y - 140], [900, y - 140], [900, y], [930, y]];
    const d = "M" + pts.map((q) => q.join(" ")).join(" L");
    const svg = el("div", null, page);
    css(svg, { position: "absolute", inset: 0 });
    svg.innerHTML = `<svg width="1080" height="1920"><path id="rsk-ec" d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="miter"/></svg>`;
    const path = svg.querySelector("path");
    const L = pts.reduce((a, q, i) => (i ? a + Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) : 0), 0);
    path.style.strokeDasharray = `${L}`;
    rev(tl, path, { strokeDashoffset: L, opacity: 1 }, { strokeDashoffset: 0, duration: draw, ease: "power1.inOut" }, p.at + 0.15, p.at);
    // pen-tip dot riding the head of the line (sampled along the polyline; power1.inOut timing like the stroke)
    const dot = el("div", null, page);
    css(dot, { position: "absolute", left: -9, top: -9, width: 18, height: 18, borderRadius: "50%", background: "#fff", boxShadow: "0 0 12px rgba(255,255,255,.8)" });
    const seg = [];
    for (let i = 1; i < pts.length; i++) seg.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const at = (u) => { let d = u * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const k = seg[i] ? Math.min(1, d / seg[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; } d -= seg[i]; } return pts[pts.length - 1]; };
    const ease = gsap.parseEase("power1.inOut"), N = 48;
    tl.set(dot, { x: pts[0][0], y: pts[0][1], opacity: 1 }, Math.max(0.0001, p.at));
    for (let i = 1; i <= N; i++) { const [x, yy] = at(ease(i / N)); tl.to(dot, { x, y: yy, duration: draw / N, ease: "none" }, p.at + 0.15 + (draw * (i - 1)) / N); }
    tl.to(dot, { opacity: 0, duration: 0.3 }, p.at + 0.15 + draw);
    // trail fades out as the wordmark takes over
    ft(tl, path, { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.in" }, p.at + 0.15 + draw * 0.75);
    const wm = el("div", null, page, esc(p.wordmark));
    css(wm, { position: "absolute", left: 0, right: 0, top: y - 40, textAlign: "center", color: "#fff", fontWeight: 700, fontSize: p.size ?? 58, letterSpacing: "-0.01em", lineHeight: 1 });
    rev(tl, wm, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: draw * 0.8, ease: "power1.inOut" }, p.at + 0.15 + draw * 0.45, p.at);
    return page;
  };

  /** Audit helper: list text nodes overlapping a face box [x, y, w, h] (debug only). */
  RSK.audit = function (root, face) {
    const out = [];
    root.querySelectorAll(".rsk-cap, .rsk-bubble, .rsk-tag, .rsk-label, .rsk-search").forEach((n) => {
      const r = n.getBoundingClientRect();
      if (face && r.top < face[1] + face[3] && r.bottom > face[1] && r.left < face[0] + face[2] && r.right > face[0]) out.push(n.textContent);
    });
    return out;
  };

  window.RSK = RSK;
})();
