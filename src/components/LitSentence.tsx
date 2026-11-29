"use client";

import { useScene, useSceneRef, gsap } from "@/components/story/engine";

/**
 * One sentence read from the right: as it scrolls into the light, its words come out of
 * the shade one after another. Under reduced motion it is simply fully lit.
 */
export function LitSentence({ words, className = "" }: { words: string[]; className?: string }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    gsap.fromTo(
      el.querySelectorAll(".lw"),
      { opacity: 0.18 },
      { opacity: 1, stagger: 0.5, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
    );
  });
  return (
    <p ref={ref as React.RefObject<HTMLParagraphElement>} className={className} aria-label={words.join(" ")}>
      {words.map((w, i) => (
        <span key={i} className="lw" aria-hidden="true">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
