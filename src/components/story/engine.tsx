"use client";

/**
 * TWASM Story Engine — the shared parts every world is built from.
 *
 * A scene is a tall section with a sticky stage. Scroll progress through
 * the section drives a GSAP timeline (scrub). CSS sticky is used instead of
 * GSAP pinning so React's DOM is never re-parented.
 *
 * Under prefers-reduced-motion no timeline is built: every scene renders
 * its final, readable state (scenes style that with the `.still` class).
 */

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const reducedMotion = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Build GSAP animations for a scene once it is mounted; cleaned up on unmount. */
export function useScene(ref: RefObject<HTMLElement | null>, build: (el: HTMLElement) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      el.classList.add("still");
      return;
    }
    let ctx: gsap.Context | undefined;
    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => build(el), el);
      ScrollTrigger.refresh();
    });
    return () => {
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
    // build is defined inline by each scene and only runs once by design
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** A scrubbed timeline spanning the whole scene section. */
export function scrub(el: HTMLElement, smooth = 0.6) {
  return gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: smooth },
  });
}

/** Tall section + sticky full-screen stage. `length` is in screen heights. */
export function Stage({
  length = 3,
  className = "",
  stageClassName = "",
  label,
  children,
  sceneRef,
}: {
  length?: number;
  className?: string;
  stageClassName?: string;
  label?: string;
  children: ReactNode;
  sceneRef: RefObject<HTMLElement | null>;
}) {
  return (
    <section ref={sceneRef} aria-label={label} className={`scene relative ${className}`} style={{ height: `${length * 100}svh` }}>
      <div className={`sticky top-0 h-[100svh] overflow-hidden ${stageClassName}`}>{children}</div>
    </section>
  );
}

/** Small numbered caption used inside scenes: "01 — الترقّب". */
export function Beat({ n, title, className = "" }: { n: string; title: string; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-sm ${className}`}>
      <span className="eyebrow opacity-70">{n}</span>
      <span className="h-px w-8 bg-current opacity-40" aria-hidden="true" />
      <span>{title}</span>
    </p>
  );
}

export function useSceneRef() {
  return useRef<HTMLElement>(null);
}
