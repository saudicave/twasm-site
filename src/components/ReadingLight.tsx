"use client";

import { useEffect, useRef } from "react";

/**
 * A thread of light on the right edge (where reading begins) that grows as the article is read.
 * Pure decoration: the page's own scroll position already tells assistive technology where you are.
 */
export function ReadingLight({ target = "article" }: { target?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(target);
    const bar = ref.current;
    if (!el || !bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      bar.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [target]);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 right-0 z-30 w-[2px]">
      <div ref={ref} className="h-full w-full origin-top bg-[var(--accent)] opacity-70 shadow-[0_0_12px_2px_rgba(215,204,184,.35)]" style={{ transform: "scaleY(0)" }} />
    </div>
  );
}
