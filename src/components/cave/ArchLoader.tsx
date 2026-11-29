"use client";

/**
 * The first moment of a visit: no bar, no percentage. The outline of the arch is drawn
 * with one fine line while the page gets ready; when it closes, the outline becomes the
 * arch of the cave itself, in the same place. At most about a second; once per session;
 * skipped under reduced motion. Server-rendered, and removed before paint for returning
 * visitors (see the inline script), so it never flashes.
 */

import { useEffect, useRef, useState } from "react";

import { LOADER_KEY as KEY } from "./archLoaderScript";

export function ArchLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root || document.documentElement.classList.contains("no-loader")) {
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    // Draw the outline exactly where the cave's arch sits.
    const mouth = document.querySelector<HTMLElement>(".cv-mouth");
    const r = mouth?.getBoundingClientRect();
    if (r) setBox({ x: r.left, y: r.top, w: r.width, h: r.height });

    const line = () => root.querySelector<SVGPathElement>("path");
    let shown = 0;
    let target = 0.15;
    const started = performance.now();
    const ready = Promise.all([document.fonts?.ready, new Promise((res) => (document.readyState === "complete" ? res(0) : addEventListener("load", res, { once: true })))]);
    ready.then(() => (target = 1));
    let raf = 0;
    const tick = (t: number) => {
      // Real readiness drives the line; never longer than ~1.1s in total.
      const forced = Math.min(1, (t - started) / 1100);
      target = Math.max(target, forced * 0.95, Math.min(0.9, (t - started) / 900));
      shown += (target - shown) * 0.14;
      line()?.style.setProperty("stroke-dashoffset", String(1 - shown));
      if (shown > 0.995 || t - started > 1400) {
        line()?.style.setProperty("stroke-dashoffset", "0");
        root.classList.add("is-open");
        setTimeout(() => setGone(true), 650);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;
  const b = box;
  return (
    <div ref={ref} className="arch-loader fixed inset-0 z-[70] bg-bg" aria-hidden="true">
      {b && (
        <svg className="absolute overflow-visible" style={{ left: b.x, top: b.y, width: b.w, height: b.h }} viewBox={`0 0 ${b.w} ${b.h}`}>
          {/* Starts at the lower right, where the light comes from, and closes at the lower left */}
          <path
            d={`M ${b.w} ${b.h} L ${b.w} ${b.w / 2} A ${b.w / 2} ${b.w / 2} 0 0 0 0 ${b.w / 2} L 0 ${b.h}`}
            pathLength={1}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.25"
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
          <path className="arch-fill" d={`M ${b.w} ${b.h} L ${b.w} ${b.w / 2} A ${b.w / 2} ${b.w / 2} 0 0 0 0 ${b.w / 2} L 0 ${b.h} Z`} fill="#1e1e1c" opacity="0" />
        </svg>
      )}
    </div>
  );
}
