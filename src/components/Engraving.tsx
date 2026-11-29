"use client";

/**
 * A carved surface lit by real light. The glyphs (Dadanitic, or any SVG path) are cut
 * into a stone surface with its own grain. The surface is computed once (a height map
 * and its normals); each frame only the light is recomputed (Lambert shading), so a
 * moving light stays cheap even on phones. The light always comes from the upper
 * right, where Arabic reading begins. It never follows the cursor.
 *
 * sweep="scroll": the light rises and crosses the surface as the visitor scrolls past.
 * sweep="once":   one pass when it comes into view (404, sign-in).
 * sweep="manual": driven by the caller through `control` (the home entrance).
 * sweep="none":   the final, fully lit state (also used under reduced motion).
 */

import { useEffect, useRef } from "react";
import { toDadan } from "@/lib/inscribe";
import { gsap, reducedMotion } from "@/components/story/engine";

type Props = {
  /** Arabic text, carved in the Dadanitic script. Use "\n" for lines. */
  text?: string;
  /** Or an SVG path (in the 1000-wide space) to carve instead of text. */
  path?: string;
  /** Height of the 1000-wide design space: 1500 is a 2:3 arch, 170 a band. */
  height?: number;
  stone?: string;
  sweep?: "scroll" | "once" | "none" | "manual";
  /** For sweep="manual": receives a setter that takes the light's progress, 0 (dark) to 1 (lit). */
  control?: (set: (p: number) => void) => void;
  /** For sweep="scroll": the scroll range, in ScrollTrigger terms. */
  start?: string;
  end?: string;
  className?: string;
  label?: string;
  /** Line sizes as a share of the height: [name, sentence]. Wide walls use larger shares. */
  caps?: [number, number];
};

// The light's path: from a grazing, almost dark angle to a clear raking light.
const DARK = { azimuth: 336, elevation: 9, k: 0.6 }; // dim, but the carving can already be made out
const LIT = { azimuth: 300, elevation: 34, k: 1.55 };
const LIGHT_RGB = [1, 1, 1]; // neutral daylight: no warm cast, nothing coppery
/** Matte basalt: deep, neutral, never warm. */
export const SANDSTONE = "#3d3d3f";

const hex = (c: string) => {
  const n = parseInt(c.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

/** Deterministic value noise, so the grain is the same on every visit. */
function grain(w: number, h: number, scale: number) {
  const out = new Float32Array(w * h);
  const hash = (x: number, y: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const octaves = [
    [0.004, 0.55],
    [0.012, 0.28],
    [0.035, 0.12],
    [0.09, 0.07],
    [0.22, 0.04],
  ];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = 0;
      for (const [f, a] of octaves) {
        // nearly even grain, only faintly bedded, so it reads as stone and never as brushed metal
        const fx = (x / scale) * f * 0.85;
        const fy = (y / scale) * f;
        const x0 = Math.floor(fx), y0 = Math.floor(fy);
        const tx = smooth(fx - x0), ty = smooth(fy - y0);
        const a0 = hash(x0, y0), a1 = hash(x0 + 1, y0), b0 = hash(x0, y0 + 1), b1 = hash(x0 + 1, y0 + 1);
        v += a * (a0 + (a1 - a0) * tx + (b0 - a0) * ty + (a0 - a1 - b0 + b1) * tx * ty);
      }
      out[y * w + x] = v;
    }
  }
  return out;
}

/** Three box blurs approximate a Gaussian: the chiselled slope of the cut. */
function blur(src: Float32Array, w: number, h: number, r: number) {
  let a: Float32Array = src;
  let b: Float32Array = new Float32Array(w * h);
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) {
      let acc = 0;
      const row = y * w;
      for (let x = -r; x <= r; x++) acc += a[row + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) {
        b[row + x] = acc / (2 * r + 1);
        acc += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)];
      }
    }
    [a, b] = [b, a];
    for (let x = 0; x < w; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += a[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) {
        b[y * w + x] = acc / (2 * r + 1);
        acc += a[Math.min(h - 1, y + r + 1) * w + x] - a[Math.max(0, y - r) * w + x];
      }
    }
    [a, b] = [b, a];
  }
  return a;
}

export function Engraving({ text, path, height = 1500, stone = SANDSTONE, sweep = "scroll", start = "top 90%", end = "center 40%", className = "", label, control, caps = [0.2, 0.075] }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const state = { ...DARK };
    let surface: { w: number; h: number; nx: Float32Array; ny: Float32Array; nz: Float32Array; fall: Float32Array; cut: Float32Array; depth: number; img: ImageData } | null = null;
    const base = hex(stone);
    const lightness = 0.2126 * base[0] + 0.7152 * base[1] + 0.0722 * base[2];
    const GAIN = Math.min(2.1, Math.max(1.05, 1.05 + (0.45 - lightness) * 3));
    let disposed = false;

    const paint = () => {
      if (!surface) return;
      const { w, h, nx, ny, nz, fall, cut, depth, img } = surface;
      const az = (state.azimuth * Math.PI) / 180;
      const el = (state.elevation * Math.PI) / 180;
      const lx = Math.cos(el) * Math.cos(az), ly = Math.cos(el) * Math.sin(az), lz = Math.sin(el);
      // Cast shadow: the rim nearest the light throws a shadow down into the cut. Its length grows
      // as the light gets lower; we look back toward the light to see if the rim is in the way.
      const len2 = Math.hypot(lx, ly) || 1;
      const reach = Math.min(depth * 3, depth / Math.tan(Math.max(el, 0.08)));
      const ox = Math.round((lx / len2) * reach), oy = Math.round((ly / len2) * reach);
      const d = img.data;
      const r0 = base[0] * LIGHT_RGB[0] * 255 * GAIN, g0 = base[1] * LIGHT_RGB[1] * 255 * GAIN, b0 = base[2] * LIGHT_RGB[2] * 255 * GAIN;
      const ar = base[0] * 255 * 0.2, ag = base[1] * 255 * 0.2, ab = base[2] * 255 * 0.2;
      for (let y = 0, i = 0, j = 0; y < h; y++) {
        const sy = Math.min(h - 1, Math.max(0, y + oy)) * w;
        for (let x = 0; x < w; x++, i++, j += 4) {
          let lum = Math.max(0, nx[i] * lx + ny[i] * ly + nz[i] * lz) * state.k * fall[i];
          const c = cut[i];
          if (c > 0.02) {
            // Inside the cut less light reaches the floor (matte stone, no shine)...
            lum *= 1 - 0.45 * c;
            // ...and where the rim toward the light stands higher, the floor is in its shadow.
            const rim = cut[sy + Math.min(w - 1, Math.max(0, x + ox))];
            if (rim < c) lum *= 1 - 0.85 * Math.min(1, (c - rim) * 1.6);
          }
          d[j] = ar + r0 * lum;
          d[j + 1] = ag + g0 * lum;
          d[j + 2] = ab + b0 * lum;
          d[j + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    const build = async () => {
      // Large walls are lit at a capped resolution (~4 MP: sharp on retina, and still a few ms to relight).
      const area = Math.max(1, canvas.clientWidth * canvas.clientHeight);
      const dpr = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(4.2e6 / area));
      const w = Math.max(2, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(2, Math.round(canvas.clientHeight * dpr));
      // The design space (1000 × height) covers the canvas, like object-fit: cover.
      const scale = Math.max(w / 1000, h / height);
      const ox = (w - 1000 * scale) / 2, oy = (h - height * scale) / 2;

      // 1. The cut: glyphs or path drawn in white on black.
      const cut = document.createElement("canvas");
      cut.width = w;
      cut.height = h;
      const c = cut.getContext("2d", { willReadFrequently: true })!;
      c.fillStyle = "#000";
      c.fillRect(0, 0, w, h);
      c.setTransform(scale, 0, 0, scale, ox, oy);
      c.fillStyle = c.strokeStyle = "#fff";
      if (path) {
        c.lineWidth = 18;
        c.lineCap = c.lineJoin = "round";
        c.stroke(new Path2D(path));
      }
      let smallest = Infinity; // smallest letter height in canvas pixels
      const lines = text ? text.split("\n").map((l) => toDadan(l).trim()).filter(Boolean) : [];
      if (lines.length) {
        const family = getComputedStyle(document.documentElement).getPropertyValue("--font-dadan").trim() || "serif";
        // The first line is the name, cut large; the lines under it are the sentence, cut smaller.
        const sizes = lines.map((l, i) => {
          const cap = lines.length === 1 ? height * 0.42 : i === 0 ? height * caps[0] : height * caps[1];
          // letters plus the thin space between them, with a 10% margin on each side
          return Math.min(cap, 800 / ([...l].length * 0.95));
        });
        smallest = Math.min(...sizes) * scale;
        const gaps = sizes.map((sz, i) => sz * (i === 0 && lines.length > 1 ? 1.55 : 1.4));
        const total = gaps.reduce((a, b) => a + b, 0);
        await document.fonts?.load(`${Math.max(...sizes)}px ${family}`, lines.join("")).catch(() => undefined);
        if (disposed) return;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.direction = "rtl";
        let y = height / 2 - total / 2;
        lines.forEach((line, i) => {
          c.font = `${sizes[i]}px ${family}`;
          y += gaps[i] / 2;
          // A thin space between letters, as cut by hand (letters are astral: spread by code point)
          c.fillText([...line].join("\u2009"), 500, y);
          y += gaps[i] / 2;
        });
      }
      const px = c.getImageData(0, 0, w, h).data;
      const raw = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) raw[i] = px[i * 4] / 255;

      // 2. Height = surface − cut (softened walls) + grain.
      // The chisel slope follows the size of the letters, so small lines stay crisp.
      const radius = Number.isFinite(smallest) ? Math.max(1, Math.round(smallest * 0.02)) : Math.max(1, Math.round(4 * scale));
      const soft = blur(raw, w, h, radius);
      const g = grain(w, h, scale);
      const hgt = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) hgt[i] = -0.9 * soft[i] + 0.1 * g[i];

      // 3. Normals from the height map, and the light's falloff from the opening (upper right).
      const strength = 11 * scale; // walls of the cut: firm but not glossy
      const nx = new Float32Array(w * h), ny = new Float32Array(w * h), nz = new Float32Array(w * h), fall = new Float32Array(w * h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const dx = (hgt[y * w + Math.min(w - 1, x + 1)] - hgt[y * w + Math.max(0, x - 1)]) * strength;
          const dy = (hgt[Math.min(h - 1, y + 1) * w + x] - hgt[Math.max(0, y - 1) * w + x]) * strength;
          const len = Math.hypot(dx, dy, 1);
          nx[i] = -dx / len;
          ny[i] = -dy / len;
          nz[i] = 1 / len;
          const fx = x / w - 0.85, fy = (y / h - 0.05) * (h / w);
          fall[i] = Math.max(0.35, 1 - Math.hypot(fx, fy) * 0.55);
        }
      }
      if (disposed) return;
      canvas.width = w;
      canvas.height = h;
      surface = { w, h, nx, ny, nz, fall, cut: soft, depth: Math.max(2, radius * 2.2), img: ctx.createImageData(w, h) };
      paint();
    };

    let tween: gsap.core.Tween | undefined;
    let io: IntersectionObserver | undefined;
    const ready = build();
    if (sweep === "none" || reducedMotion()) {
      Object.assign(state, LIT);
    } else if (sweep === "manual") {
      control?.((p) => {
        const t = Math.min(1, Math.max(0, p));
        state.azimuth = DARK.azimuth + (LIT.azimuth - DARK.azimuth) * t;
        state.elevation = DARK.elevation + (LIT.elevation - DARK.elevation) * t;
        state.k = DARK.k + (LIT.k - DARK.k) * t;
        paint();
      });
    } else if (sweep === "once") {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io?.disconnect();
        ready.then(() => (tween = gsap.to(state, { ...LIT, duration: 2.4, delay: 0.3, ease: "power2.inOut", onUpdate: paint })));
      });
      io.observe(canvas);
    } else {
      tween = gsap.to(state, { ...LIT, ease: "none", onUpdate: paint, scrollTrigger: { trigger: canvas, start, end, scrub: 0.8 } });
    }

    // Rebuild the surface only when the size really changes.
    let last = canvas.clientWidth;
    const ro = new ResizeObserver(() => {
      if (Math.abs(canvas.clientWidth - last) < 24) return;
      last = canvas.clientWidth;
      build();
    });
    ro.observe(canvas);

    return () => {
      disposed = true;
      ro.disconnect();
      io?.disconnect();
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
    // control is a setup callback, read once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, path, height, stone, sweep, start, end, caps[0], caps[1]]);

  return <canvas ref={ref} className={`block h-full w-full ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />;
}
