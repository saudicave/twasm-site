"use client";

/**
 * Light in the cave: the dust that floats in the beam at the entrance, and the
 * torch the visitor carries through the dark sections of the home page.
 * Both stop when off screen and are skipped entirely under reduced motion.
 */

import { useEffect, useRef } from "react";
import { reducedMotion } from "@/components/story/engine";

/** Dust motes drifting in a shaft of light. Brightness follows the CSS var --dust (0..1) on the canvas. */
export function Dust({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reducedMotion()) return;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, raf = 0, visible = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const motes = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 0.4 + Math.random() * 1.6, s: 0.02 + Math.random() * 0.06, p: Math.random() * Math.PI * 2 }));

    const size = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const strength = parseFloat(getComputedStyle(canvas).getPropertyValue("--dust") || "0");
      ctx.clearRect(0, 0, w, h);
      if (strength <= 0.01) return;
      for (const m of motes) {
        m.y -= m.s / h * 16;
        if (m.y < -0.02) m.y = 1.02;
        const sway = Math.sin(t / 2400 + m.p) * 0.012;
        // Motes live inside the beam: a cone narrow at the top, wide at the bottom.
        const spread = 0.12 + m.y * 0.28;
        const x = (0.5 + (m.x - 0.5) * spread * 2 + sway) * w;
        const y = m.y * h;
        const twinkle = 0.55 + 0.45 * Math.sin(t / 700 + m.p * 3);
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 232, 196, ${0.55 * strength * twinkle})`;
        ctx.arc(x, y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    size();
    io.observe(canvas);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
    };
  }, []);
  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true" style={{ ["--dust" as string]: 0 }} />;
}

/**
 * The hand torch: in the dark sections the light follows the pointer, with a slow,
 * living flicker. On touch screens it wanders gently on its own. Pure decoration.
 */
export function Torch() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const touch = matchMedia("(hover: none)").matches;
    const target = { x: innerWidth / 2, y: innerHeight * 0.45 };
    const pos = { ...target };
    let raf = 0, on = false;

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (touch) {
        target.x = innerWidth * (0.5 + 0.28 * Math.sin(t / 5200));
        target.y = innerHeight * (0.45 + 0.18 * Math.sin(t / 3700));
      }
      pos.x += (target.x - pos.x) * 0.08;
      pos.y += (target.y - pos.y) * 0.08;
      const flicker = 1 + 0.035 * Math.sin(t / 90) * Math.sin(t / 233) + 0.02 * Math.sin(t / 51);
      el.style.setProperty("--tx", `${pos.x}px`);
      el.style.setProperty("--ty", `${pos.y}px`);
      el.style.setProperty("--tr", `${Math.round(Math.min(innerWidth, 900) * 0.42 * flicker)}px`);
    };

    // Light up only while a dark (cave) section fills the middle of the screen.
    const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-tone='dark']"));
    const inView = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? inView.add(e.target) : inView.delete(e.target);
        const next = inView.size > 0;
        if (next === on) return;
        on = next;
        el.style.opacity = on ? "1" : "0";
        cancelAnimationFrame(raf);
        if (on) raf = requestAnimationFrame(frame);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    dark.forEach((d) => io.observe(d));
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-700"
      style={{
        // Warm light where the torch is, the rock falling into shadow around it.
        background:
          "radial-gradient(circle var(--tr, 360px) at var(--tx, 50%) var(--ty, 45%), rgba(255, 214, 160, 0.075), rgba(255, 214, 160, 0.02) 45%, transparent 70%), radial-gradient(circle calc(var(--tr, 360px) * 2.4) at var(--tx, 50%) var(--ty, 45%), transparent 35%, rgba(8, 7, 6, 0.38) 100%)",
      }}
    />
  );
}
