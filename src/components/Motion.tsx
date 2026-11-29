"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * One place for the site-wide motion: smooth scrolling and gentle
 * scroll-triggered reveals (words, fade-up, image clip). Project worlds add
 * their own scenes on top (see components/story).
 * Elements opt in with data attributes, so pages stay server components.
 */
export function Motion() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scroll (once)
  useEffect(() => {
    document.documentElement.classList.add("js");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Back and forward keep the visitor where they were (the arch closes into the same card);
  // any other navigation starts at the top.
  const popped = useRef(false);
  useEffect(() => {
    const onPop = () => (popped.current = true);
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  // Per-page animations
  useEffect(() => {
    if (!popped.current) lenisRef.current?.scrollTo(0, { immediate: true });
    popped.current = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let ctx: gsap.Context | undefined;
    const start = () => (ctx = gsap.context(() => {
      const ease = "expo.out";

      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        gsap.to(el.querySelectorAll(".wi"), {
          y: 0,
          duration: 1.25,
          ease,
          stagger: 0.055,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%" } });
        tl.to(el, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.inOut" }, 0);
        tl.to(el.children, { scale: 1, duration: 1.8, ease }, 0);
      });

    }));
    const raf = requestAnimationFrame(() => requestAnimationFrame(start));

    // Images change layout as they load
    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 800);
    window.addEventListener("load", refresh);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("load", refresh);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
