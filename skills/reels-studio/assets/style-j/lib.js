/* reels-studio · Style J "Studio Explainer" — component library (global RSJ)
 * Spec: references/style-j.md · measurements: references/teardowns/style-j/DgpabzLiu09.md
 * Load order: GSAP → lib/runtime.js (RS) → lib/tokens-j.css → lib/j.js. Build inside `await RSJ.ready()`, register the
 * timeline last.
 *
 * Model: a calm premium talking head (one camera, wide ↔ close framings cut on the voice) with TINY captions under the
 * chin, big bold words / logos BEHIND the speaker (baked into the head video by scripts/behind_head.py — the person matte
 * is not available at render time), and short inserts: a split screen with an orange seam, graded full-screen B-roll,
 * and clean white "paper" pages (neumorphic rings with an orange key word + orbiting icons, a 3D-tilted kinetic list,
 * Venn circles, underline meters, scrolling numbered cards). Overlays on the head: doodle arrow, rising bars, object rain.
 * CTA: an orange avatar badge + handle pill + small button at the chest; optional black end card with a line-drawn wordmark.
 *
 * Contract (references/contracts.md):  RSJ.<builder>(container, props, tl, at) → HTMLElement
 *   - absolute LOCAL seconds; seek-safe fromTo / sets only; deterministic (RS.rand / seeds); text never exits on its own.
 *   - layouts: RSJ.layout.<id>(clip, spec, tl, at) → node with `.parts`.
 *   - RSJ.captionTrack(container, plan, tl) renders the assembler's caption plan (scripts/captions.py, style "j").
 * People: always real footage (head.mp4 under the scene in assembled runs). Never draw a person. Objects: Fluent Emoji
 * 3D / client logos / real screenshots only.
 */
(function () {
  "use strict";
  const RSJ = { version: "1.0.0" };
  const el = (tag, cls, parent, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const px = (v) => (typeof v === "number" ? v + "px" : v);
  const css = (n, o) => { Object.keys(o).forEach((k) => { n.style[k] = typeof o[k] === "number" && !/opacity|zIndex|fontWeight|lineHeight/.test(k) ? px(o[k]) : o[k]; }); return n; };
  /** State-change tween: explicit from/to, never renders before its start (seek-safe). */
  const ft = (tl, t, from, to, at) => tl.fromTo(t, from, Object.assign({ immediateRender: false }, to), at);
  RSJ.el = el; RSJ.esc = esc; RSJ.ft = ft;

  /* ------------------------------------------------------------------ *
   * Measured constants (teardown §3–§6)
   * ------------------------------------------------------------------ */
  RSJ.Y = { cap: 1115, seam: 954, badge: 1400 };
  RSJ.SIZE = { cap: 38, head: 112, key: 110, list: 56, lead: 46, title: 62, meter: 66 };
  RSJ.M = {
    blurIn: { blur: 18, scale: 1.08, dur: 0.3, ease: "power2.out" },   // headline / page words
    depth: { z: -400, blur: 14, dur: 0.35, ease: "power3.out" },       // tilted-list words fly in from depth
    split: { dur: 0.45, ease: "power3.out" },                          // bottom panel slides up
    pull: { from: 1.6, dur: 1.2, ease: "power2.inOut" },               // rings pull-back
    pop: { dur: 0.35, ease: "back.out(1.7)" },
    draw: { dur: 0.5, ease: "power1.inOut" },
  };
  RSJ.COLORS = { paper: "#FAF9F8", ink: "#3A3A3A", strong: "#515151", muted: "#9A9A9A", accent: "#EE6A2C", seam: "#EB5311",
    violet: "#8D8DD3", yellow: "#E8BC46", red: "#D9473F", green: "#38A169" };
  const C = (k) => (window.RS_BRAND && window.RS_BRAND[k]) || RSJ.COLORS[k];

  /** Wait for the faces (incl. Uzbek / Kazakh Cyrillic). */
  RSJ.ready = function () {
    const f = document.fonts;
    const sample = "ЎўҚқҒғҲҳӘәҢңӨөҰұҮүҺһІі АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ абв oʻgʻ 0123456789 «»₸";
    const specs = ["200 64px 'Inter Tight'", "400 64px 'Inter Tight'", "500 64px 'Inter Tight'", "600 64px 'Inter Tight'", "800 64px 'Inter Tight'"];
    if (!f || !f.load) return Promise.resolve();
    return Promise.all(specs.map((s) => f.load(s, sample).catch(() => null))).then(() => f.ready);
  };
  /** Canvas fallback check: true when the face renders the glyphs itself (widths differ from both fallbacks otherwise equal). */
  RSJ.covers = function (text, weight = 500) {
    const c = document.createElement("canvas").getContext("2d");
    const w = (fam) => { c.font = `${weight} 64px ${fam}`; return c.measureText(text).width; };
    return Math.abs(w("'Inter Tight', monospace") - w("'Inter Tight', serif")) < 0.5;
  };

  /* ------------------------------------------------------------------ *
   * Pages
   * ------------------------------------------------------------------ */
  /** Full-frame page. theme 'paper' (default, faint 60 px grid) | 'black'. guides: [{x}|{y}] 1 px construction lines.
   *  `page.cam` is the camera layer (pull-backs scale it). Plates are visible at `at` (hard cut, the reference way). */
  RSJ.page = function (c, o = {}, tl, at = 0) {
    const P = el("div", "rsj rsj-page" + (o.theme === "black" ? " black" : ""), c);
    if (o.theme !== "black" && o.grid !== false) el("div", "rsj-grid", P);
    P.cam = el("div", "cam", P);
    (o.guides || []).forEach((g) => {
      const n = el("div", "rsj-guide", P);
      if (g.x != null) css(n, { left: g.x, top: 0, width: 1, height: 1920 }); else css(n, { top: g.y, left: 0, height: 1, width: 1080 });
      if (tl) ft(tl, n, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, at + (g.at || 0.05));
    });
    return P;
  };

  /* ------------------------------------------------------------------ *
   * Text
   * ------------------------------------------------------------------ */
  /** Blur-in word block. o: {lines:[[{w,at,cls?,color?,weight?}]], left|cx, top, size, weight, color, align, lh, cls}
   *  Words sit at final positions; each blurs in on its onset (opacity 0→1, blur 18→0, scale 1.08→1). */
  RSJ.words = function (c, o = {}, tl) {
    const B = el("div", "rsj rsj-words " + (o.cls || ""), c);
    css(B, { top: o.top ?? 300, fontSize: o.size ?? 64, fontWeight: String(o.weight ?? 500), color: o.color || C("ink"),
      textAlign: o.align || "left", lineHeight: String(o.lh ?? 1.07), letterSpacing: o.track || "-0.02em" });
    if (o.cx != null) { B.style.left = "0"; B.style.width = "1080px"; B.style.textAlign = "center"; }
    else B.style.left = px(o.left ?? 110);
    const M = RSJ.M.blurIn;
    (o.lines || []).forEach((line) => {
      const L = el("span", "ln", B);
      line.forEach((w, i) => {
        const s = el("span", "w" + (w.cls ? " " + w.cls : ""), L);
        s.textContent = w.w; if (w.color) s.style.color = w.color; if (w.weight) s.style.fontWeight = String(w.weight);
        if (i < line.length - 1) L.appendChild(document.createTextNode(" "));
        s.style.opacity = 0;
        ft(tl, s, { opacity: 0, filter: `blur(${M.blur}px)`, scale: M.scale }, { opacity: 1, filter: "blur(0px)", scale: 1, duration: o.dur ?? M.dur, ease: M.ease }, Math.max(0, w.at - 0.06));
      });
    });
    return B;
  };
  /** Big white bold headline over footage (use scripts/behind_head.py when it should sit BEHIND the speaker). */
  RSJ.headline = (c, o = {}, tl) => RSJ.words(c, Object.assign({ size: RSJ.SIZE.head, weight: 800, color: "#fff", cls: "rsj-head", left: 110, top: 300 }, o), tl);

  /** Tiny caption line(s): words [{w,at}] laid out together; each word appears ON its onset; hidden at `until` (hard). */
  RSJ.captions = function (c, o = {}, tl) {
    const n = el("div", "rsj rsj-cap" + (o.align === "left" ? " left" : ""), c);
    css(n, { top: (o.y ?? RSJ.Y.cap) - 30 });
    if (o.align === "left") n.style.left = px(o.left ?? 110);
    const ws = o.words || [];
    ws.forEach((w, k) => {
      const s = el("span", w.key ? "rsj-key" : null, n); s.textContent = (k ? " " : "") + w.w;
      s.style.opacity = 0; tl.set(s, { opacity: 1 }, w.at);
    });
    if (o.until != null) tl.set(n, { opacity: 0 }, o.until);
    return n;
  };

  /* ------------------------------------------------------------------ *
   * Overlays on the head
   * ------------------------------------------------------------------ */
  /** Hand-drawn loop arrow (white stroke draw-on) + optional small note. o: {left,top,w,h,flip,at,note:{text|lines,at,left,top}} */
  RSJ.doodle = function (c, o = {}, tl, at = 0) {
    const W = o.w ?? 220, H = o.h ?? 320;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 220 320"); svg.setAttribute("width", W); svg.setAttribute("height", H);
    css(svg, { position: "absolute", left: o.left ?? 760, top: o.top ?? 980, overflow: "visible", transform: o.flip ? "scaleX(-1)" : "none" });
    svg.setAttribute("class", "rsj");
    const d = o.d || "M60 10 C 170 20, 200 120, 140 170 C 90 210, 60 150, 110 130 C 170 110, 190 210, 120 300";
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute("d", d); path.setAttribute("fill", "none"); path.setAttribute("stroke", o.color || "#fff");
    path.setAttribute("stroke-width", o.stroke ?? 5); path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-linejoin", "round");
    const head = document.createElementNS(svg.namespaceURI, "path");
    head.setAttribute("d", o.head || "M96 278 L120 302 L146 282"); head.setAttribute("fill", "none"); head.setAttribute("stroke", o.color || "#fff");
    head.setAttribute("stroke-width", o.stroke ?? 5); head.setAttribute("stroke-linecap", "round"); head.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path); svg.appendChild(head); c.appendChild(svg);
    svg.style.filter = "drop-shadow(0 2px 6px rgba(0,0,0,.35))";
    const L = 900;
    path.setAttribute("stroke-dasharray", L); head.setAttribute("stroke-dasharray", 80);
    ft(tl, path, { attr: { "stroke-dashoffset": L } }, { attr: { "stroke-dashoffset": 0 }, duration: o.dur ?? RSJ.M.draw.dur, ease: RSJ.M.draw.ease }, at);
    ft(tl, head, { attr: { "stroke-dashoffset": 80 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.15, ease: "power1.out" }, at + (o.dur ?? RSJ.M.draw.dur) - 0.04);
    path.setAttribute("stroke-dashoffset", L); head.setAttribute("stroke-dashoffset", 80);
    if (o.note) {
      const lines = o.note.lines || [String(o.note.text || "").split(/\s+/)];
      RSJ.words(c, { lines: lines.map((ln) => ln.map((w, i) => ({ w, at: (o.note.at ?? at + 0.3) + i * 0.08 }))), left: o.note.left ?? 700,
        top: o.note.top ?? 1320, size: o.note.size ?? 36, weight: 400, color: "#fff", cls: "rsj-head", lh: 1.1 }, tl);
    }
    return svg;
  };

  /** Reference beat "sizga foyda keltiradi": n SOLID white bars, equal width, evenly spaced across the frame (margins),
   *  tops rising steadily left → right, bottoms anchored BELOW the frame bottom (never floating), growing up in a
   *  stagger (0.6 s power3.out); then ONE thin arrow drawn on lower-left → upper-right, in front of the bars and ending
   *  above the tallest one. Live fallback only — the normal path bakes it BEHIND the speaker with scripts/behind_head.py
   *  (kind "bars", same parameters) so the person stays in front; keep the arrow path above the head.
   *  o: {n, margin, gap, topFirst, topLast, at, stagger, grow, arrow:{x0,y0,x1,y1,at,dur}|false} */
  RSJ.bars = function (c, o = {}, tl, at = 0) {
    const n = o.n ?? 5, m = o.margin ?? 60, g = o.gap ?? 50, w = (1080 - 2 * m - (n - 1) * g) / n;
    const t0 = o.topFirst ?? 820, t1 = o.topLast ?? 300, bottom = 1940, st = o.stagger ?? 0.12, gr = o.grow ?? 0.6;
    const B = el("div", "rsj", c); css(B, { position: "absolute", inset: "0" });
    for (let i = 0; i < n; i++) {
      const top = t0 + (t1 - t0) * (i / Math.max(1, n - 1));
      const b = el("div", null, B);
      css(b, { position: "absolute", left: m + i * (w + g), top, width: w, height: bottom - top, background: "#fff", transformOrigin: "50% 100%" });
      ft(tl, b, { scaleY: 0 }, { scaleY: 1, duration: gr, ease: "power3.out" }, (o.at ?? at) + i * st);
      b.style.transform = "scaleY(0)";
    }
    if (o.arrow !== false) {
      const a = Object.assign({ x0: 90, y0: 600, x1: 1000, y1: 170, at: (o.at ?? at) + n * st + 0.3, dur: 0.5 }, o.arrow || {});
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 1080 1920"); css(svg, { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "visible" });
      const len = Math.hypot(a.x1 - a.x0, a.y1 - a.y0), ux = (a.x1 - a.x0) / len, uy = (a.y1 - a.y0) / len, L = 36;
      const hx = (sg) => `${a.x1 - ux * L - uy * sg * L * 0.6} ${a.y1 - uy * L + ux * sg * L * 0.6}`;
      const line = document.createElementNS(svg.namespaceURI, "path"); line.setAttribute("d", `M${a.x0} ${a.y0} L${a.x1} ${a.y1}`);
      const head = document.createElementNS(svg.namespaceURI, "path"); head.setAttribute("d", `M${hx(1)} L${a.x1} ${a.y1} L${hx(-1)}`);
      [line, head].forEach((p) => { p.setAttribute("fill", "none"); p.setAttribute("stroke", "#fff"); p.setAttribute("stroke-width", 5); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); svg.appendChild(p); });
      line.setAttribute("stroke-dasharray", len); line.setAttribute("stroke-dashoffset", len); head.setAttribute("stroke-dasharray", 120); head.setAttribute("stroke-dashoffset", 120);
      B.appendChild(svg);
      ft(tl, line, { attr: { "stroke-dashoffset": len } }, { attr: { "stroke-dashoffset": 0 }, duration: a.dur, ease: "power1.inOut" }, a.at);
      ft(tl, head, { attr: { "stroke-dashoffset": 120 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.15, ease: "power1.out" }, a.at + a.dur - 0.03);
    }
    return B;
  };

  /** Falling objects (banknotes, coins, icons) over the head. o: {srcs[], n, at, dur, seed, size:[min,max], fg:true} */
  RSJ.rain = function (c, o = {}, tl, at = 0) {
    const R = el("div", "rsj", c); css(R, { position: "absolute", inset: "0", overflow: "hidden", pointerEvents: "none" });
    const rnd = (window.RS && RS.rand) ? RS.rand(o.seed ?? 7) : (() => { let s = o.seed ?? 7; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); })();
    const n = o.n ?? 12, dur = o.dur ?? 1.8, srcs = o.srcs || [];
    const [mn, mx] = o.size || [110, 260];
    const avoid = o.avoid || null;   // {x0,x1}: keep big objects out of this column (the face)
    for (let i = 0; i < n; i++) {
      const sz = mn + (mx - mn) * rnd();
      let x = rnd() * (1080 - sz);
      if (avoid && x + sz > avoid.x0 && x < avoid.x1 && sz > (mn + mx) / 2) x = rnd() < 0.5 ? rnd() * Math.max(0, avoid.x0 - sz) : avoid.x1 + rnd() * Math.max(0, 1080 - avoid.x1 - sz);
      const img = el("img", null, R); img.src = srcs[i % Math.max(1, srcs.length)] || "";
      css(img, { position: "absolute", left: x, top: -sz - 40, width: sz, height: sz, objectFit: "contain", opacity: 0 });
      const t0 = at + (i / n) * dur * 0.7 + rnd() * 0.15, fall = 0.9 + rnd() * 0.6, blur = sz > mx * 0.85 ? 3 : 0;
      ft(tl, img, { y: 0, rotation: -40 + 80 * rnd(), opacity: 1, filter: `blur(${blur}px)` },
        { y: 1920 + sz * 2, rotation: -40 + 80 * rnd() + (rnd() < 0.5 ? -120 : 120), duration: fall, ease: "power1.in" }, t0);
      tl.set(img, { opacity: 0 }, t0 + fall);
    }
    return R;
  };

  /* ------------------------------------------------------------------ *
   * Split screen
   * ------------------------------------------------------------------ */
  /** Bottom panel with the orange seam, sliding up (head / footage stays visible in the top half underneath).
   *  Returns the panel; put content into `panel.body` (paper by default; `o.media` = <img>/<video> URL for B-roll). */
  RSJ.split = function (c, o = {}, tl, at = 0) {
    const S = el("div", "rsj rsj-split-panel", c);
    el("div", "seam", S); S.body = el("div", "body", S);
    if (o.grid !== false && !o.media) el("div", "rsj-grid", S.body);
    if (o.media) { const m = el(/\.(mp4|webm|mov)$/i.test(o.media) ? "video" : "img", null, S.body); m.src = o.media; css(m, { width: "100%", height: "100%", objectFit: "cover" }); if (o.tint) RSJ.tint(m, o.tint);
      if (o.kb) { const [a0, a1] = o.kb; ft(tl, m, { scale: a0 }, { scale: a1, duration: o.kbDur ?? 3, ease: "none" }, at); m.style.transform = `scale(${a0})`; } }
    ft(tl, S, { y: 970 }, { y: 0, duration: RSJ.M.split.dur, ease: RSJ.M.split.ease }, at);
    S.style.transform = "translate(0px, 970px)";
    return S;
  };
  /** B-roll grade: 'violet' (duotone-ish) | 'mono' (black and white, lifted blacks). */
  RSJ.tint = function (node, mode) {
    if (mode === "mono") node.style.filter = "grayscale(1) contrast(1.05) brightness(1.05)";
    else if (mode === "violet") {
      node.style.filter = "grayscale(1) contrast(1.1)";
      const p = node.parentNode; const ov = el("div", null, p);
      css(ov, { position: "absolute", inset: "0", background: "linear-gradient(180deg,#2B2290,#6B5BFF)", mixBlendMode: "color", opacity: 0.9, pointerEvents: "none" });
    }
    return node;
  };

  /* ------------------------------------------------------------------ *
   * Paper-page diagrams
   * ------------------------------------------------------------------ */
  /** 3D-tilted kinetic list: lead ("—Масалан") + items; every word flies in from depth on its onset while the block settles.
   *  o: {lead:{text,at}, items:[[{w,at,accent?:'accent'|'yellow'|'violet'|..., bold?}]], cx, top, rotY, rotZ, size, settle} */
  RSJ.tiltList = function (c, o = {}, tl, at = 0) {
    const wrap = el("div", "rsj", c); css(wrap, { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, perspective: "1400px" });
    const B = el("div", null, wrap);
    css(B, { position: "absolute", left: o.left ?? 150, top: o.top ?? 640, width: 800, transformStyle: "preserve-3d", transformOrigin: "30% 50%" });
    const M = RSJ.M.depth, size = o.size ?? RSJ.SIZE.list;
    const fly = (s, t) => { s.style.opacity = 0; ft(tl, s, { opacity: 0, z: M.z, filter: `blur(${M.blur}px)` }, { opacity: 1, z: 0, filter: "blur(0px)", duration: M.dur, ease: M.ease }, Math.max(0, t - 0.05)); };
    if (o.lead) {
      const L = el("div", null, B); css(L, { fontSize: RSJ.SIZE.lead, fontWeight: "400", color: C("muted"), marginBottom: 26, marginLeft: 90, whiteSpace: "nowrap", transformStyle: "preserve-3d" });
      const s = el("span", null, L); s.style.display = "inline-block"; s.textContent = o.lead.text; fly(s, o.lead.at ?? at);
    }
    (o.items || []).forEach((line, li) => {
      const L = el("div", null, B); css(L, { fontSize: size, lineHeight: "1.12", color: C("ink"), fontWeight: "500", whiteSpace: "nowrap", marginLeft: (li % 2) * 40, marginBottom: 10, letterSpacing: "-0.02em", transformStyle: "preserve-3d" });
      line.forEach((w, i) => {
        const s = el("span", null, L); s.style.display = "inline-block"; s.textContent = w.w;
        if (w.accent) { s.style.color = C(w.accent) || w.accent; s.style.fontWeight = "800"; s.style.textTransform = w.caps === false ? "none" : "uppercase"; }
        if (w.bold) s.style.fontWeight = "800";
        if (w.size) s.style.fontSize = px(w.size);
        if (i < line.length - 1) L.appendChild(document.createTextNode(" "));
        fly(s, w.at);
      });
    });
    const rY = o.rotY ?? 18, rZ = o.rotZ ?? -7;
    ft(tl, B, { rotationY: rY + 12, rotationZ: rZ - 3 }, { rotationY: rY, rotationZ: rZ, duration: o.settle ?? 2.2, ease: "power2.out" }, at);
    B.style.transform = `rotateY(${rY + 12}deg) rotateZ(${rZ - 3}deg)`;
    return B;
  };

  /** Neumorphic concentric rings + key word in the centre disc + orbiting icons, camera pull-back.
   *  o: {word, at, cx, cy, disc, rings, pitch, icons:[{src,at,angle,ring,size}], orbit:{deg,dur}, pull:false} */
  /** Flat 2D building icon (the reference's small coloured buildings — no 3D, no emoji). kind: 'tower'|'block'|'house'. */
  RSJ.flatIcon = function (kind = "tower", color = "#D9473F") {
    const win = (x, y, w, h, nx, ny) => { let r = ""; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) r += `<rect x="${x + 4 + i * (w - 8) / nx}" y="${y + 5 + j * (h - 10) / ny}" width="${(w - 8) / nx - 3}" height="${(h - 10) / ny - 4}" fill="#fff" opacity=".85"/>`; return r; };
    const shapes = {
      tower: `<rect x="8" y="22" width="34" height="74" fill="${color}"/>${win(8, 22, 34, 74, 3, 7)}<rect x="46" y="6" width="44" height="90" fill="${color}" opacity=".85"/>${win(46, 6, 44, 90, 3, 9)}`,
      block: `<rect x="6" y="34" width="88" height="62" fill="${color}"/>${win(6, 34, 88, 62, 6, 4)}<rect x="22" y="18" width="56" height="16" fill="${color}" opacity=".8"/>`,
      house: `<rect x="14" y="40" width="72" height="56" fill="${color}"/>${win(14, 40, 72, 56, 4, 3)}<path d="M8 42 L50 10 L92 42 Z" fill="${color}" opacity=".8"/>`,
    };
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">${shapes[kind] || shapes.tower}</svg>`;
  };

  RSJ.rings = function (c, o = {}, tl, at = 0) {
    const cx = o.cx ?? 540, cy = o.cy ?? 860, disc = o.disc ?? 400, nR = o.rings ?? 4, pitch = o.pitch ?? 72;
    const G = el("div", "rsj", c); css(G, { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: `${cx}px ${cy}px` });
    for (let i = nR; i >= 1; i--) { const d = disc + i * pitch * 2; const r = el("div", "rsj-ring", G); css(r, { left: cx - d / 2, top: cy - d / 2, width: d, height: d }); }
    const D = el("div", "rsj-disc", G); css(D, { left: cx - disc / 2, top: cy - disc / 2, width: disc, height: disc, fontSize: o.size ?? RSJ.SIZE.key });
    const word = el("span", null, D); word.textContent = o.word || ""; word.style.display = "inline-block"; word.style.opacity = 0;
    const M = RSJ.M.blurIn;
    ft(tl, word, { opacity: 0, filter: `blur(${M.blur}px)`, scale: 1.1 }, { opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.4, ease: M.ease }, o.wordAt ?? at + 0.1);
    const orbit = el("div", null, G); css(orbit, { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: `${cx}px ${cy}px` });
    (o.icons || []).forEach((ic, k) => {
      const rr = disc / 2 + (ic.ring ?? (k % nR) + 1) * pitch - pitch / 2, a = ((ic.angle ?? k * 90 + 30) * Math.PI) / 180, s = ic.size ?? 96;
      const holder = el("div", null, orbit); css(holder, { position: "absolute", left: cx + rr * Math.cos(a) - s / 2, top: cy - rr * Math.sin(a) - s / 2, width: s, height: s });
      let img;
      if (ic.icon) { img = el("div", null, holder, RSJ.flatIcon(ic.icon, C(ic.color) || ic.color)); css(img, { width: "100%", height: "100%", opacity: 0 }); }
      else { img = el("img", null, holder); img.src = ic.src; css(img, { width: "100%", height: "100%", objectFit: "contain", opacity: 0 }); }
      ft(tl, img, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: RSJ.M.pop.dur, ease: RSJ.M.pop.ease }, ic.at ?? at + 0.3 + k * 0.15);
      // counter-rotate so the icons stay upright while the orbit turns
      const T = o.orbit ? o.orbit.dur : 0; if (T) ft(tl, holder, { rotation: 0 }, { rotation: -(o.orbit.deg ?? 30), duration: T, ease: "none" }, at);
    });
    if (o.orbit) ft(tl, orbit, { rotation: 0 }, { rotation: o.orbit.deg ?? 30, duration: o.orbit.dur, ease: "none" }, at);
    if (o.pull !== false) { ft(tl, G, { scale: RSJ.M.pull.from }, { scale: 1, duration: RSJ.M.pull.dur, ease: RSJ.M.pull.ease }, at); G.style.transform = `scale(${RSJ.M.pull.from})`; }
    G.disc = D;
    return G;
  };

  /** Venn: two overlapping discs (violet + yellow) + bold caps title + regular subtitle. o: {cx, cy, r, title:{text,at}, sub:{text,at}, at} */
  RSJ.venn = function (c, o = {}, tl, at = 0) {
    const cx = o.cx ?? 540, cy = o.cy ?? 700, r = o.r ?? 120;
    const V = el("div", "rsj", c); css(V, { position: "absolute", inset: "0" });
    const b = el("div", "rsj-venn", V); css(b, { left: cx - r * 0.2, top: cy - r * 0.95, width: r * 1.9, height: r * 1.9, background: `linear-gradient(135deg, #F2D063, ${C("yellow")})` });
    const a = el("div", "rsj-venn", V); css(a, { left: cx - r * 1.6, top: cy - r, width: r * 2, height: r * 2, background: `linear-gradient(135deg, #9C97E3, ${C("violet")})`, mixBlendMode: "multiply" });
    ft(tl, a, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, at);
    ft(tl, b, { x: -r * 0.8, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, o.bAt ?? at + 0.35);
    const T = [];
    if (o.title) T.push(RSJ.words(V, { lines: [o.title.text.split(" ").map((w, i) => ({ w, at: o.title.at + i * 0.1 }))], left: o.left ?? 190, top: cy + r + 110, size: RSJ.SIZE.title, weight: 800, color: C("strong") }, tl));
    if (o.sub) T.push(RSJ.words(V, { lines: [o.sub.text.split(" ").map((w, i) => ({ w, at: o.sub.at + i * 0.1 }))], left: o.left ?? 190, top: cy + r + 186, size: RSJ.SIZE.title, weight: 400, color: C("strong") }, tl));
    return V;
  };

  /** Underline meters (the letter-count page): rows of text with a coloured underline drawing left → right + small label.
   *  o: {left, top, pitch, lead:{text,at}, rows:[{text,at,color,label,width}]} */
  RSJ.meters = function (c, o = {}, tl, at = 0) {
    const Mt = el("div", "rsj", c); css(Mt, { position: "absolute", left: o.left ?? 110, top: o.top ?? 640, width: 880 });
    let y = 0;
    if (o.lead) { RSJ.words(Mt, { lines: [o.lead.text.split(" ").map((w, i) => ({ w, at: o.lead.at + i * 0.08 }))], left: 0, top: 0, size: RSJ.SIZE.lead, weight: 400, color: C("muted") }, tl); y = 110; }
    (o.rows || []).forEach((r) => {
      const R = el("div", "rsj-meter", Mt); css(R, { top: y });
      const t = el("div", "t", R); t.textContent = r.text; if (r.size) t.style.fontSize = px(r.size);
      const u = el("div", "u", R); css(u, { width: r.width ?? "100%", background: C(r.color) || r.color || C("accent") });
      const parts = [t, u];
      if (r.label) { const l = el("div", "l", R); l.textContent = r.label; parts.push(l); }
      const M = RSJ.M.blurIn;
      t.style.opacity = 0;
      ft(tl, t, { opacity: 0, filter: `blur(${M.blur}px)`, x: -24 }, { opacity: 1, filter: "blur(0px)", x: 0, duration: 0.35, ease: M.ease }, Math.max(0, r.at - 0.06));
      ft(tl, u, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.out" }, r.at + 0.15); u.style.transform = "scaleX(0)";
      if (parts[2]) { parts[2].style.opacity = 0; ft(tl, parts[2], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out" }, r.at + 0.35); }
      y += o.pitch ?? 190;
    });
    return Mt;
  };

  /** Scrolling numbered cards (one column, continuous upward scroll). o: {items:[{src,title,num}], at, dur, speed, w, h, gap} */
  /*  Reference: photo cards in one column on the white page, already filling the frame on the cut, scrolling up at
   *  ≈ 380 px/s with a slight motion blur; small brand label top-left (white on the photo), big OUTLINED numeral
   *  01…06 overlapping the bottom-right corner (orange or white stroke, thin weight). Photos = client proof or
   *  CC0 / CC-BY stock on topic (credited). o: {items:[{src,title,num,numColor}], top, speed|dist, dur, w, h, gap, blur} */
  RSJ.cards = function (c, o = {}, tl, at = 0) {
    const w = o.w ?? 820, h = o.h ?? 520, gap = o.gap ?? 80, top = o.top ?? 1500;
    const col = el("div", "rsj", c); css(col, { position: "absolute", left: (1080 - w) / 2, top, width: w });
    if (o.blur !== 0) col.style.filter = `blur(${o.blur ?? 0.8}px)`;
    (o.items || []).forEach((it, i) => {
      const k = el("div", "rsj-card", col); css(k, { left: 0, top: i * (h + gap), width: w, height: h, overflow: "visible" });
      if (it.src) { const im = el("img", null, k); im.src = it.src; css(im, { borderRadius: "8px" }); }
      if (it.title) { const t = el("div", "ttl", k); t.innerHTML = it.title; }
      if (it.num) {
        const n = el("div", "num", k); n.textContent = it.num;
        const nc = C(it.numColor) || it.numColor || (i % 2 ? "#FFFFFF" : C("accent"));
        css(n, { color: "transparent", webkitTextStroke: `3px ${nc}`, right: "-10px", bottom: "-34px" });
        n.style.setProperty("-webkit-text-stroke", `3px ${nc}`);
      }
    });
    const dur = o.dur ?? 4, dist = o.dist ?? (o.speed ?? 380) * dur;
    ft(tl, col, { y: 0 }, { y: -dist, duration: dur, ease: o.ease || "none" }, at);
    return col;
  };

  /* ------------------------------------------------------------------ *
   * CTA
   * ------------------------------------------------------------------ */
  /** Avatar badge (orange gradient circle, white ring) + handle pill + small button. o: {cy, size, text|src, handle, button, at} */
  RSJ.badge = function (c, o = {}, tl, at = 0) {
    const cy = o.cy ?? RSJ.Y.badge, size = o.size ?? 250;
    const B = el("div", "rsj", c); css(B, { position: "absolute", inset: "0" });
    const d = el("div", "rsj-badge", B); css(d, { left: 540 - size / 2, top: cy - size / 2, width: size, height: size, fontSize: o.fontSize ?? size * 0.42 });
    if (o.src) { const im = el("img", null, d); im.src = o.src; css(im, { width: "100%", height: "100%", objectFit: "cover" }); } else d.textContent = o.text || "";
    ft(tl, d, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: RSJ.M.pop.dur, ease: RSJ.M.pop.ease }, at);
    d.style.opacity = 0;
    const centre = (n, top, t0, dy) => { css(n, { top, left: 540 }); n.style.opacity = 0;
      ft(tl, n, { xPercent: -50, y: dy, opacity: 0 }, { xPercent: -50, y: 0, opacity: 1, duration: 0.25, ease: "power3.out" }, t0); };
    if (o.handle) { const p = el("div", "rsj-pill", B); p.textContent = o.handle; centre(p, cy + size / 2 - 14, at + 0.22, 20); }
    if (o.button) { const b = el("div", "rsj-btn", B); b.textContent = o.button; centre(b, cy + size / 2 + 56, at + 0.38, 12); }
    return B;
  };
  /** Black end card with a stroke-drawn wordmark (SVG text, then fill). o: {text, at, size, dur} */
  RSJ.endcard = function (c, o = {}, tl, at = 0) {
    const P = RSJ.page(c, { theme: "black" }, tl, at);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 1080 400"); css(svg, { position: "absolute", left: 0, top: 760, width: 1080, height: 400 });
    const t = document.createElementNS(svg.namespaceURI, "text");
    t.setAttribute("x", "540"); t.setAttribute("y", "240"); t.setAttribute("text-anchor", "middle");
    t.setAttribute("font-family", "'Inter Tight', sans-serif"); t.setAttribute("font-weight", "800"); t.setAttribute("font-size", o.size ?? 120);
    t.setAttribute("fill", "#fff"); t.setAttribute("fill-opacity", "0"); t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", "2");
    t.setAttribute("stroke-dasharray", "3000"); t.setAttribute("stroke-dashoffset", "3000"); t.textContent = o.text || "";
    svg.appendChild(t); P.appendChild(svg);
    const D = o.dur ?? 1.6;
    ft(tl, t, { attr: { "stroke-dashoffset": 3000 } }, { attr: { "stroke-dashoffset": 0 }, duration: D, ease: "power1.inOut" }, at + 0.1);
    ft(tl, t, { attr: { "fill-opacity": 0 } }, { attr: { "fill-opacity": 1 }, duration: 0.4, ease: "power1.out" }, at + 0.1 + D * 0.8);
    return P;
  };

  /* ------------------------------------------------------------------ *
   * Caption track (assembled runs, scripts/captions.py style "j")
   * ------------------------------------------------------------------ */
  /** plan = composition/captions.json: {y, phrases:[{words:[{w,s}], show, hide, y?, align?, key?}]}. Tiny white captions,
   *  1–2 words, words appear on their onsets, hard swaps; `key` = word index drawn in the accent (CTA). */
  RSJ.captionTrack = function (container, plan = {}, tl) {
    const L = el("div", "rsj rsj-captions", container); L.style.cssText = "position:absolute;inset:0;z-index:50;pointer-events:none";
    (plan.phrases || []).forEach((p) => {
      const ws = p.words.map((w, k) => ({ w: String(w.w).replace(/[.,;:…]+$/g, ""), at: Math.max(w.s, p.show), key: p.key === k }));
      RSJ.captions(L, { words: ws, until: p.hide, y: p.y ?? plan.y ?? RSJ.Y.cap, align: p.align, left: p.left }, tl);
    });
    return L;
  };

  /* ------------------------------------------------------------------ *
   * Layouts — RSJ.layout.<id>(clip, spec, tl, at)
   * ------------------------------------------------------------------ */
  const parts = (n, id, o) => { n.layout = id; n.parts = o; return n; };
  RSJ.layout = {
    /** headline (layouts.md `hero`): big blur-in words over the head (transparent; head.mp4 underneath). */
    headline(clip, spec = {}, tl, at = 0) { const L = el("div", "rsj", clip); L.style.cssText = "position:absolute;inset:0"; return parts(L, "headline", { words: RSJ.headline(L, spec, tl) }); },
    /** doodle (layouts.md `head-side`): loop arrow + note beside the head. */
    doodle(clip, spec = {}, tl, at = 0) { const L = el("div", "rsj", clip); L.style.cssText = "position:absolute;inset:0"; return parts(L, "doodle", { doodle: RSJ.doodle(L, spec, tl, spec.at ?? at) }); },
    /** bars (layouts.md `number`): white bars rising behind/over the head. */
    bars(clip, spec = {}, tl, at = 0) { const L = el("div", "rsj", clip); L.style.cssText = "position:absolute;inset:0"; return parts(L, "bars", { bars: RSJ.bars(L, spec, tl, spec.at ?? at) }); },
    /** rain (overlay): falling objects over the head. */
    rain(clip, spec = {}, tl, at = 0) { const L = el("div", "rsj", clip); L.style.cssText = "position:absolute;inset:0"; return parts(L, "rain", { rain: RSJ.rain(L, spec, tl, spec.at ?? at) }); },
    /** split (layouts.md `compare` / `head-side`): head top half, paper / B-roll bottom half under an orange seam.
     *  spec.content(panel.body, tl) builds the bottom; spec.list → a tiltList inside the panel. */
    split(clip, spec = {}, tl, at = 0) {
      const S = RSJ.split(clip, spec, tl, at);
      const content = spec.content ? spec.content(S.body, tl, at) : spec.list ? RSJ.tiltList(S.body, Object.assign({ top: 210 }, spec.list), tl, at) : null;
      return parts(S, "split", { content });
    },
    /** rings (layouts.md `hero`): key word in the neumorphic disc + orbiting icons + copy under it. */
    rings(clip, spec = {}, tl, at = 0) {
      const P = RSJ.page(clip, spec, tl, at);
      const R = RSJ.rings(P.cam, spec, tl, at);
      const copy = spec.copy ? RSJ.words(P.cam, { lines: spec.copy.lines, cx: 540, top: spec.copy.top ?? 1420, size: spec.copy.size ?? 44, weight: 400, color: C("ink"), align: "center" }, tl) : null;
      return parts(P, "rings", { rings: R, copy });
    },
    /** list (layouts.md `list`): 3D-tilted kinetic list on paper. */
    list(clip, spec = {}, tl, at = 0) { const P = RSJ.page(clip, spec, tl, at); return parts(P, "list", { list: RSJ.tiltList(P.cam, spec, tl, at) }); },
    /** venn (layouts.md `compare`): two discs + title on paper with construction guides. */
    venn(clip, spec = {}, tl, at = 0) {
      const P = RSJ.page(clip, Object.assign({ guides: [{ x: 60 }, { x: 1020 }, { y: 420 }, { y: 1500 }] }, spec), tl, at);
      return parts(P, "venn", { venn: RSJ.venn(P.cam, spec, tl, at) });
    },
    /** meters (layouts.md `list`): underline rows on paper with construction guides. */
    meters(clip, spec = {}, tl, at = 0) {
      const P = RSJ.page(clip, Object.assign({ guides: [{ x: 60 }, { x: 1020 }, { y: 420 }, { y: 1500 }] }, spec), tl, at);
      return parts(P, "meters", { meters: RSJ.meters(P.cam, spec, tl, at) });
    },
    /** cards (layouts.md `media`): scrolling numbered photo cards on paper (client's real photos / screenshots). */
    cards(clip, spec = {}, tl, at = 0) { const P = RSJ.page(clip, spec, tl, at); return parts(P, "cards", { cards: RSJ.cards(P.cam, spec, tl, at) }); },
    /** cta (layouts.md `head`): badge + pill + button over the head (captions from the track). */
    cta(clip, spec = {}, tl, at = 0) { const L = el("div", "rsj", clip); L.style.cssText = "position:absolute;inset:0"; return parts(L, "cta", { badge: RSJ.badge(L, spec, tl, spec.at ?? at) }); },
    /** endcard: black + line-drawn wordmark. */
    endcard(clip, spec = {}, tl, at = 0) { return parts(RSJ.endcard(clip, spec, tl, at), "endcard", null); },
  };

  /** Measured boxes of text blocks (QA against the teardown numbers). */
  RSJ.audit = function (root) {
    return Array.from((root || document).querySelectorAll(".rsj-words, .rsj-cap")).map((n) => {
      const r = n.getBoundingClientRect();
      return { text: n.textContent, x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
    });
  };
  window.RSJ = RSJ;
})();
