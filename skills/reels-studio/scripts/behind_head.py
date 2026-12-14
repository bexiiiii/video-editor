#!/usr/bin/env python3
"""Style J helper: bake re-framing (face-tracked punch-ins, split crops) and "text BEHIND the speaker" into the head video.

  behind_head.py --work work/<slug> [--config edit/reframe.json]

HyperFrames cannot segment a person at render time, so the signature of Style J — big bold words / a logo sitting
behind the speaker — is baked into edit/head.mp4 here (references/style-j.md §4):
  1. the current edit/head.mp4 is kept as edit/head.src.mp4 (first run only) and is always the input;
  2. faces: Apple Vision (scripts/vision_mac.swift, compiled once into ~/.cache/reels-studio/vision_mac, macOS only)
     at 5 fps → edit/faces.jsonl ([x, y, w, h, eyeY] per face, top-left px);
  3. every frame is re-framed by the range it falls in (config "ranges"):
       {"start","end","mode":"track","scale":1.3,"eye_y":640}  smooth virtual camera: eyes at eye_y, face centred on x
       {"start","end","mode":"static","scale":1.12,"cx":540,"cy":960}  fixed crop around a source point
       {"start","end","mode":"shift","src_y":620}  1:1, source row src_y moved to the top (split screens: top half)
     frames outside every range are copied unchanged; edit/cuts.json punch_ins must then be [] (no double zoom);
  4. "behind" blocks: words (Helvetica Neue Bold from macOS, else Inter Tight 800 from the hyperframes cache) blur in on
     their onsets (opacity, blur 18 → 0, scale 1.08 → 1 over 0.3 s) between a slightly darkened background and the
     person (Vision person segmentation, accurate), all in OUTPUT coordinates:
       {"start","end","left":90,"top":170,"size":108,"pitch":118,"darken":0.35,"color":"#FFFFFF",
        "lines":[[{"w":"Word","at":0.45,"color":"#EE6A2C"?}, …], …], "align":"left"|"center", "opacity":1.0}
     "align":"center" centres every line on x 540 (brand wordmark over the wall); "opacity" < 1 gives the reference's
     semi-transparent white (hook title 0.9, CTA word 0.8).
     Bar-chart block (reference beat "sizga foyda keltiradi"): n equal-width, evenly spaced SOLID white bars across the
     frame (margins), tops rising steadily left → right, bottoms anchored below the frame bottom, growing up in a
     stagger BEHIND the person; a thin arrow drawn on afterwards IN FRONT of everything, its path above the head;
     optional uniform background darkening for contrast (no box):
       {"start","end","kind":"bars","n":5,"margin":60,"gap":50,"top_first":820,"top_last":300,"at":0.1,
        "stagger":0.12,"grow":0.6,"darken":0.25,"arrow":{"x0":90,"y0":600,"x1":1000,"y1":170,"at":0.9,"dur":0.5,"width":5}}
Writes edit/head.mp4 (H.264 CRF 16, keyframe every 1 s, source audio copied) + edit/reframe.report.json.
No network, no paid API. Needs Pillow + numpy (install.sh venv).
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).resolve().parent
CACHE = Path(os.environ.get("REELS_STUDIO_CACHE", Path.home() / ".cache" / "reels-studio"))
W, H = 1080, 1920


def log(m: str) -> None:
    print(f"[behind_head] {m}", file=sys.stderr)


def vision_bin() -> Path:
    exe = CACHE / "vision_mac"
    src = HERE / "vision_mac.swift"
    if not exe.is_file() or exe.stat().st_mtime < src.stat().st_mtime:
        CACHE.mkdir(parents=True, exist_ok=True)
        p = subprocess.run(["swiftc", "-O", str(src), "-o", str(exe)], capture_output=True, text=True)
        if p.returncode != 0:
            sys.exit(f"swiftc failed (macOS + Xcode command line tools needed): {p.stderr[-600:]}")
    return exe


def probe(path: Path) -> tuple[float, int]:
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                          "stream=r_frame_rate,nb_frames", "-of", "json", str(path)], capture_output=True, text=True).stdout
    st = json.loads(out)["streams"][0]
    a, b = st["r_frame_rate"].split("/")
    return float(a) / float(b), int(st.get("nb_frames") or 0)


def faces_track(src: Path, out: Path, vis: Path) -> list:
    if not out.is_file():
        with tempfile.TemporaryDirectory() as td:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf", "fps=5", f"{td}/%05d.png"], check=True)
            p = subprocess.run([str(vis), "faces", td], capture_output=True, text=True)
            out.write_text("\n".join(l for l in p.stdout.splitlines() if l.startswith("{")) + "\n")
    rows = []
    for line in out.read_text().splitlines():
        if not line.strip():
            continue
        r = json.loads(line)
        t = (int(r["file"].split(".")[0]) - 1) / 5.0
        f = max(r["faces"], key=lambda b: b[2]) if r["faces"] else None
        if f and f[2] >= 120:   # ignore small background faces
            eye = f[4] if len(f) > 4 and f[4] > 0 else f[1] + 0.35 * f[3]
            rows.append((t, f[0] + f[2] / 2, eye, f[2]))
    return rows


def track_params(rows, t0, t1, fps, n0, n1, scale, eye_y):
    pts = [r for r in rows if t0 - 0.1 <= r[0] <= t1 + 0.1]
    if not pts:
        return None
    ts = np.array([p[0] for p in pts]); cx = np.array([p[1] for p in pts]); ey = np.array([p[2] for p in pts])
    ft = np.arange(n0, n1) / fps
    cxi, eyi = np.interp(ft, ts, cx), np.interp(ft, ts, ey)
    sig = max(1, int(0.35 * fps))
    k = np.exp(-0.5 * (np.arange(-3 * sig, 3 * sig + 1) / sig) ** 2); k /= k.sum()
    pad = lambda a: np.convolve(np.pad(a, 3 * sig, mode="edge"), k, mode="valid")
    cxs, eys = pad(cxi), pad(eyi)
    out = []
    for c, e in zip(cxs, eys):
        L = min(max(c - (W / 2) / scale, 0), W - W / scale)
        T = min(max(e - eye_y / scale, 0), H - H / scale)
        out.append((scale, L, T))
    return out


def font_for(size: int, weight: str = "bold") -> ImageFont.FreeTypeFont:
    for path, idx in (("/System/Library/Fonts/HelveticaNeue.ttc", 1), ("/System/Library/Fonts/Helvetica.ttc", 1)):
        if Path(path).is_file():
            try:
                return ImageFont.truetype(path, size, index=idx)
            except Exception:
                pass
    for p in sorted((Path.home() / ".cache" / "hyperframes" / "fonts" / "inter-tight").glob("800-*.ttf")):
        return ImageFont.truetype(str(p), size)
    sys.exit("no bold font with Cyrillic found (Helvetica Neue / Inter Tight .ttf)")


def word_sprites(block: dict):
    size = int(block.get("size", 108)); pitch = int(block.get("pitch", round(size * 1.09)))
    font = font_for(size)
    sprites = []
    pad = 40
    for li, line in enumerate(block["lines"]):
        x = float(block.get("left", 90)); y = float(block.get("top", 170)) + li * pitch
        if block.get("align") == "center":
            lw = sum(font.getlength(w["w"]) for w in line) + font.getlength(" ") * (len(line) - 1)
            x = W / 2 - lw / 2
        for w in line:
            text = w["w"]
            tw = font.getlength(text); asc, desc = font.getmetrics()
            im = Image.new("RGBA", (int(tw) + 2 * pad, asc + desc + 2 * pad), (0, 0, 0, 0))
            d = ImageDraw.Draw(im)
            col = w.get("color") or block.get("color", "#FFFFFF")
            # soft glow / shadow like the reference (white glow + faint dark drop)
            sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).text((pad, pad + 6), text, font=font, fill=(0, 0, 0, 90))
            sh = sh.filter(ImageFilter.GaussianBlur(14))
            gl = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(gl).text((pad, pad), text, font=font, fill=(255, 255, 255, 70))
            gl = gl.filter(ImageFilter.GaussianBlur(18))
            im = Image.alpha_composite(Image.alpha_composite(sh, gl), im)
            ImageDraw.Draw(im).text((pad, pad), text, font=font, fill=col)
            op = float(block.get("opacity", 1.0))
            if op < 1:
                im.putalpha(im.getchannel("A").point(lambda v: int(v * op)))
            sprites.append({"im": im, "x": x - pad, "y": y - pad, "at": float(w["at"])})
            x += tw + font.getlength(" ")
    return sprites


def text_layer(sprites, t: float) -> Image.Image | None:
    layer = None
    for s in sprites:
        p = (t - (s["at"] - 0.06)) / 0.3
        if p <= 0:
            continue
        p = min(1.0, p); e = 1 - (1 - p) ** 2   # power2.out
        im = s["im"]
        sc = 1.08 - 0.08 * e
        if abs(sc - 1) > 1e-3:
            im = im.resize((max(1, int(im.width * sc)), max(1, int(im.height * sc))), Image.BICUBIC)
        blur = 18 * (1 - e)
        if blur > 0.3:
            im = im.filter(ImageFilter.GaussianBlur(blur))
        if e < 1:
            a = im.getchannel("A").point(lambda v: int(v * e)); im = im.copy(); im.putalpha(a)
        if layer is None:
            layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ox = s["x"] - (im.width - s["im"].width) / 2; oy = s["y"] - (im.height - s["im"].height) / 2
        layer.alpha_composite(im, (int(round(ox)), int(round(oy))))
    return layer


def bar_rects(b: dict) -> list:
    """Equal-width, evenly spaced bars across the frame (margins), tops rising steadily left → right, bottoms anchored
    BELOW the frame bottom (never floating). Explicit b["bars"] [{x,w,h,at}] is still accepted (bottom = base_y)."""
    if "bars" in b:
        base = float(b.get("base_y", H + 20))
        return [(float(r["x"]), base - float(r["h"]), float(r["w"]), base, float(r.get("at", 0))) for r in b["bars"]]
    n = int(b.get("n", 5)); m = float(b.get("margin", 60)); g = float(b.get("gap", 50))
    w = (W - 2 * m - (n - 1) * g) / n
    t0, t1 = float(b.get("top_first", 820)), float(b.get("top_last", 300))
    at, st = float(b.get("at", 0.1)), float(b.get("stagger", 0.12))
    bottom = H + 20
    return [(m + k * (w + g), t0 + (t1 - t0) * k / max(1, n - 1), w, bottom, at + k * st) for k in range(n)]


def bars_layer(b: dict, t: float) -> Image.Image | None:
    """White 2D bars growing UP from below the frame (0.6 s power3.out, staggered). Composited BEHIND the person."""
    lt = t - float(b["start"])
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    a = int(255 * float(b.get("opacity", 1.0))); drew = False
    for x, top, w, bottom, at in bar_rects(b):
        p = (lt - at) / float(b.get("grow", 0.6))
        if p <= 0:
            continue
        e = 1 - (1 - min(1.0, p)) ** 3
        y = bottom - (bottom - top) * e
        d.rectangle([round(x), round(y), round(x + w), bottom], fill=(255, 255, 255, a)); drew = True
    return lay if drew else None


def arrow_layer(b: dict, t: float) -> Image.Image | None:
    """Thin diagonal arrow (lower-left → upper-right, arrowhead at the end) drawn on AFTER the bars, composited IN FRONT
    of bars and person — keep its path above the head (check the frames)."""
    ar = b.get("arrow")
    if not ar:
        return None
    lt = t - float(b["start"])
    p = (lt - float(ar.get("at", 0.9))) / float(ar.get("dur", 0.5))
    if p <= 0:
        return None
    e = min(1.0, p); e = e * e * (3 - 2 * e)
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    x0, y0, x1, y1 = (float(ar[k]) for k in ("x0", "y0", "x1", "y1"))
    xe, ye = x0 + (x1 - x0) * e, y0 + (y1 - y0) * e
    wd = int(ar.get("width", 5)); col = (255, 255, 255, 255)
    d.line([(x0, y0), (xe, ye)], fill=col, width=wd)
    d.ellipse([x0 - wd / 2, y0 - wd / 2, x0 + wd / 2, y0 + wd / 2], fill=col)
    if e > 0.9:
        v = np.array([x1 - x0, y1 - y0]); v = v / np.linalg.norm(v); nrm = np.array([-v[1], v[0]])
        L = float(ar.get("head", 36)) * min(1.0, (e - 0.9) / 0.1)
        for sgn in (1, -1):
            q = np.array([xe, ye]) - v * L + nrm * sgn * L * 0.6
            d.line([(xe, ye), tuple(q)], fill=col, width=wd)
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.putalpha(lay.getchannel("A").filter(ImageFilter.GaussianBlur(5)).point(lambda v: int(v * 0.35)))
    return Image.alpha_composite(sh, lay)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--work", required=True)
    ap.add_argument("--config", default="edit/reframe.json")
    a = ap.parse_args()
    work = Path(a.work).resolve()
    cfg = json.loads((work / a.config).read_text())
    head = work / "edit" / "head.mp4"
    src = work / "edit" / "head.src.mp4"
    if not src.is_file():
        shutil.copy2(head, src)
    fps, nb = probe(src)
    vis = vision_bin()
    rows = faces_track(src, work / "edit" / "faces.jsonl", vis)
    N = nb or int(round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
                                               "csv=p=0", str(src)], capture_output=True, text=True).stdout) * fps))
    # per-frame transform (scale, L, T) or None (copy)
    xf: list = [None] * N
    report = {"ranges": []}
    for r in cfg.get("ranges", []):
        n0, n1 = int(round(r["start"] * fps)), min(N, int(round(r["end"] * fps)))
        s = float(r.get("scale", 1.0)); mode = r.get("mode", "track")
        if mode == "track":
            pr = track_params(rows, r["start"], r["end"], fps, n0, n1, s, float(r.get("eye_y", 640)))
            if pr is None:
                log(f"range {r['start']}-{r['end']}: no face — static centre crop")
                mode = "static"
            else:
                xf[n0:n1] = pr
        if mode == "static":
            cx, cy = float(r.get("cx", W / 2)), float(r.get("cy", H / 2))
            L = min(max(cx - W / 2 / s, 0), W - W / s); T = min(max(cy - H / 2 / s, 0), H - H / s)
            xf[n0:n1] = [(s, L, T)] * (n1 - n0)
        elif mode == "shift":
            xf[n0:n1] = [(1.0, 0.0, float(r.get("src_y", 600)))] * (n1 - n0)
        report["ranges"].append({**r, "frames": [n0, n1]})
    # masks for the behind blocks
    blocks = cfg.get("behind", [])
    mask_dir = Path(tempfile.mkdtemp(prefix="rs_matte_"))
    need = sorted({n for b in blocks for n in range(int(round(b["start"] * fps)), min(N, int(round(b["end"] * fps))))})
    if need:
        fr_dir = mask_dir / "fr"; fr_dir.mkdir()
        sel = "+".join(f"between(n\\,{a_}\\,{b_})" for a_, b_ in _runs(need))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf", f"select='{sel}'", "-vsync", "0",
                        f"{fr_dir}/x%06d.png"], check=True)
        for k, f in enumerate(sorted(fr_dir.glob("x*.png"))):   # k-th selected frame → its frame index
            if k < len(need):
                f.rename(fr_dir / f"{need[k]:05d}.png")
        (mask_dir / "m").mkdir()
        subprocess.run([str(vis), "matte", str(fr_dir), str(mask_dir / "m")], capture_output=True, text=True)
        shutil.rmtree(fr_dir, ignore_errors=True)
    sprites = [(b, word_sprites(b) if b.get("kind", "words") == "words" else None) for b in blocks]

    dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(src), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    tmp_out = work / "edit" / "head.tmp.mp4"
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(fps), "-i", "-",
                            "-i", str(src), "-map", "0:v", "-map", "1:a?", "-c:v", "libx264", "-crf", "16", "-preset", "medium",
                            "-g", str(int(round(fps))), "-keyint_min", str(int(round(fps))), "-pix_fmt", "yuv420p", "-c:a", "copy",
                            "-movflags", "+faststart", str(tmp_out)], stdin=subprocess.PIPE)
    fsz = W * H * 3
    for n in range(N):
        buf = dec.stdout.read(fsz)
        if len(buf) < fsz:
            break
        img = Image.frombuffer("RGB", (W, H), buf, "raw", "RGB", 0, 1)
        t = n / fps
        tr = xf[n]
        def X(im, resample=Image.BICUBIC):
            if tr is None:
                return im
            s, L, T = tr
            if s == 1.0:
                out = Image.new(im.mode, (W, H), 0)
                out.paste(im.crop((0, int(T), W, min(H, int(T) + H))), (0, 0))
                return out
            return im.transform((W, H), Image.AFFINE, (1 / s, 0, L, 0, 1 / s, T), resample=resample)
        out = X(img)
        for b, sp in sprites:
            if not (b["start"] <= t < b["end"]):
                continue
            mp = mask_dir / "m" / f"{n:05d}.png"
            lay = text_layer(sp, t - 0.0) if sp is not None else bars_layer(b, t)
            dk = float(b.get("darken", 0.0))
            bg = out
            if dk > 0 and sp is None:   # bars: subtle uniform darkening of the background (behind the person only)
                k = dk * min(1.0, max(0.0, (t - b["start"]) / 0.3))
                bg = Image.fromarray((np.asarray(out, dtype=np.float32) * (1 - k)).astype(np.uint8))
            elif dk > 0 and sp is not None:
                yb = float(b.get("top", 170)) + len(b["lines"]) * float(b.get("pitch", b.get("size", 108) * 1.09)) + 260
                g = np.clip(1 - dk * (1 - np.arange(H) / yb), 1 - dk, 1.0)[:, None, None]
                bg = Image.fromarray((np.asarray(out, dtype=np.float32) * g).astype(np.uint8))
            comp = bg.convert("RGBA")
            if lay is not None:
                comp.alpha_composite(lay)
            if mp.is_file():
                m = X(Image.open(mp).convert("L"), Image.BILINEAR).filter(ImageFilter.GaussianBlur(1.2))
                comp = Image.composite(out.convert("RGBA"), comp, m)
            if sp is None:
                arl = arrow_layer(b, t)
                if arl is not None:
                    comp.alpha_composite(arl)
            out = comp.convert("RGB")
        enc.stdin.write(out.tobytes())
    enc.stdin.close(); enc.wait(); dec.wait()
    shutil.rmtree(mask_dir, ignore_errors=True)
    if enc.returncode != 0 or not tmp_out.is_file():
        sys.exit("encode failed")
    tmp_out.replace(head)
    report.update({"ok": True, "frames": N, "fps": fps, "behind": [{k: b[k] for k in ("start", "end")} for b in blocks],
                   "faces": len(rows), "out": str(head), "src": str(src)})
    (work / "edit" / "reframe.report.json").write_text(json.dumps(report, ensure_ascii=False, indent=1))
    print(json.dumps({"ok": True, "out": str(head), "frames": N}))


def _runs(ns):
    out, s, p = [], ns[0], ns[0]
    for n in ns[1:]:
        if n != p + 1:
            out.append((s, p)); s = n
        p = n
    out.append((s, p))
    return out


if __name__ == "__main__":
    main()
