"use client";

/**
 * Signature scenes: motion written for one world only.
 *  - Curtain : MH — the identity is an act of revealing.
 *  - Runner  : Caracal — the lynx runs through its own landscape.
 *  - Poses   : Caracal — one character, four states.
 */

import Image from "next/image";
import { Stage, scrub, useScene, useSceneRef, gsap } from "./engine";

/* ------------------------------------------------------------------ */
export function Curtain({ curtain, eyebrow, title, lead, skipTo }: { curtain: string; eyebrow: string; title: string; lead: string; skipTo: string }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const pct = el.querySelector<HTMLElement>(".c-pct")!;
    const counter = { v: 0 };
    scrub(el, 0.5)
      .to(".c-left", { scaleX: 0.14, duration: 1, ease: "power2.inOut" }, 0)
      .to(".c-right", { scaleX: 0.14, duration: 1, ease: "power2.inOut" }, 0)
      .to(".c-before", { opacity: 0, y: -30, duration: 0.18 }, 0)
      .fromTo(".c-light", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.6 }, 0.25)
      .fromTo(".c-after > *", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.08 }, 0.5)
      .to(counter, { v: 100, duration: 1, onUpdate: () => (pct.textContent = String(Math.round(counter.v))) }, 0);
  });

  const panel = (side: "left" | "right") => (
    <div
      className={`c-${side} absolute inset-y-0 w-1/2 ${side === "left" ? "left-0" : "right-0"} shadow-[0_0_60px_rgba(0,0,0,.55)]`}
      style={{
        transformOrigin: side,
        backgroundImage: `url(${curtain})`,
        backgroundSize: "200% 100%",
        backgroundPosition: side === "left" ? "0% 50%" : "100% 50%",
      }}
      aria-hidden="true"
    />
  );

  return (
    <Stage sceneRef={ref} length={3.4} label={title} className="bg-[#140d0c] text-[#efe6d8]">
      {/* Spotlight on the stage behind the curtain */}
      <div className="c-light absolute inset-0 bg-[radial-gradient(48%_55%_at_50%_45%,rgba(239,230,216,.2),transparent_70%)]" aria-hidden="true" />
      <div className="c-after absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p className="font-world-latin text-xs tracking-[0.22em] uppercase opacity-80 md:text-sm md:tracking-[0.45em]">{eyebrow}</p>
        <h1 className="font-world mt-6 text-[clamp(3.4rem,10vw,10rem)] leading-[1.1]">{title}</h1>
        <p className="lead mt-6 max-w-lg opacity-85">{lead}</p>
      </div>

      {panel("left")}
      {panel("right")}
      {/* Valance */}
      <div className="absolute inset-x-0 top-0 h-[9svh] shadow-[0_12px_30px_rgba(0,0,0,.5)]" style={{ backgroundImage: `url(${curtain})`, backgroundSize: "cover", backgroundPosition: "50% 0%" }} aria-hidden="true" />

      <div className="c-before absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="font-world-latin text-xs tracking-[0.45em] uppercase opacity-80">The Art of Reveal</p>
        <p className="font-world mt-5 text-[clamp(2.2rem,5.5vw,5rem)] leading-[1.3] [text-shadow:0_2px_24px_rgba(0,0,0,.4)]">
          هناك حكاية
          <br />
          خلف الستارة.
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex items-center justify-between px-[clamp(1.25rem,4vw,4.5rem)] text-sm">
        <p>
          اكشف المشروع <span className="latin ms-2 tabular-nums"><span className="c-pct">0</span>%</span>
        </p>
        <a href={skipTo} className="ulink">
          تجاوز إلى الفيلم
        </a>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
const FRAMES = 8;

export function Runner({ land, sprite, title, lines }: { land: string; sprite: string; title: string; lines: string[] }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const cat = el.querySelector<HTMLElement>(".r-sprite")!;
    const landEl = el.querySelector<HTMLElement>(".r-land")!;
    const travel = () => Math.max(0, landEl.offsetWidth - window.innerWidth);
    const tl = scrub(el, 0.4);
    tl.fromTo(landEl, { x: () => -travel() }, { x: 0, duration: 1 }, 0)
      .fromTo(".r-cat", { x: () => window.innerWidth * 0.32 }, { x: () => -window.innerWidth * 0.3, duration: 1 }, 0)
      .to(".r-cat", { y: -18, duration: 0.06, yoyo: true, repeat: 15, ease: "sine.inOut" }, 0)
      .from(".r-title", { opacity: 0, y: 40, duration: 0.15 }, 0.02);
    gsap.utils.toArray<HTMLElement>(".r-line", el).forEach((line, i) => {
      tl.fromTo(line, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.08 }, 0.25 + i * 0.2);
    });
    // Step the sprite with scroll: legs move only when the reader moves.
    tl.eventCallback("onUpdate", () => {
      const f = Math.floor(tl.progress() * 90) % FRAMES;
      cat.style.backgroundPositionX = `${(f * 100) / (FRAMES - 1)}%`;
    });
  });

  return (
    <Stage sceneRef={ref} length={4} label={title} className="bg-[#1d2547] text-[#f1e3c6]">
      <div className="r-land absolute inset-y-0 left-0 h-full w-[max(140vw,250svh)]">
        <Image src={land} alt="الوادي الذي يعيش فيه الوشق: تلال حمراء، نهر، وأغصان بن" fill priority sizes="250vh" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#1d2547]/70 via-transparent to-transparent" aria-hidden="true" />

      <div className="wrap absolute inset-x-0 top-[13svh]">
        <h1 className="r-title font-world text-[clamp(3.6rem,11vw,11rem)] leading-none">{title}</h1>
        <div className="mt-6 space-y-1 text-[clamp(1.1rem,2vw,1.8rem)]">
          {lines.map((l) => (
            <p key={l} className="r-line">
              {l}
            </p>
          ))}
        </div>
      </div>

      <div className="r-cat absolute bottom-[14svh] left-1/2 w-[min(34vw,46svh)] -translate-x-1/2" aria-hidden="true">
        <div
          className="r-sprite aspect-square w-full"
          style={{ backgroundImage: `url(${sprite})`, backgroundSize: `${FRAMES * 100}% 100%`, backgroundPosition: "0% 0%", transform: "scaleX(-1)" }}
        />
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
export function Poses({ poses }: { poses: { src: string; word: string; latin: string }[] }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const tl = scrub(el);
    const items = gsap.utils.toArray<HTMLElement>(".p-item", el);
    const words = gsap.utils.toArray<HTMLElement>(".p-word", el);
    const step = 1 / items.length;
    items.forEach((item, i) => {
      const at = i * step;
      // The next pose arrives while the current one is still leaving, so the stage is never empty.
      if (i > 0) {
        tl.fromTo(item, { opacity: 0, yPercent: 30, rotate: 6 }, { opacity: 1, yPercent: 0, rotate: 0, duration: step * 0.35 }, at - step * 0.25);
        tl.fromTo(words[i], { opacity: 0 }, { opacity: 1, duration: step * 0.3 }, at - step * 0.2);
      }
      if (i < items.length - 1) {
        tl.to(item, { opacity: 0, yPercent: -25, rotate: -6, duration: step * 0.35 }, at + step * 0.7);
        tl.to(words[i], { opacity: 0, duration: step * 0.25 }, at + step * 0.7);
      }
    });
  });
  return (
    <Stage sceneRef={ref} length={4} label="أربع وضعيات للشخصية" className="bg-[#1d2547] text-[#f1e3c6]" stageClassName="grid place-items-center">
      {poses.map((p, i) => (
        <p key={p.word} className={`p-word font-world absolute text-[clamp(6rem,24vw,22rem)] leading-none text-[#e9a03b]/25 ${i ? "opacity-0" : ""}`} aria-hidden="true">
          {p.word}
        </p>
      ))}
      {poses.map((p, i) => (
        <figure key={p.src} className={`p-item absolute w-[min(70vw,50svh)] ${i ? "opacity-0" : ""}`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-[0_40px_60px_-30px_rgba(0,0,0,.7)]">
            <Image src={p.src} alt={`الوشق في وضعية ${p.word}`} fill sizes="50vh" className="object-cover" />
          </div>
          <figcaption className="mt-4 flex justify-between text-sm">
            <span>{p.word}</span>
            <span className="eyebrow opacity-70">
              0{i + 1} / {p.latin}
            </span>
          </figcaption>
        </figure>
      ))}
    </Stage>
  );
}
