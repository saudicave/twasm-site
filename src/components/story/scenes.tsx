"use client";

/**
 * Reusable scenes of the TWASM Story Engine. Each one is a self-contained
 * motion idea; a world picks the ones that belong to its concept.
 * Rule: the same motion is not reused across projects without a reason.
 */

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Stage, Beat, scrub, useScene, useSceneRef, gsap } from "./engine";

/* ------------------------------------------------------------------ */
/* Film — the frame grows from a small screen into the whole stage     */
/* ------------------------------------------------------------------ */
export function Film({ src, poster, title, caption }: { src: string; poster: string; title: string; caption: string }) {
  const ref = useSceneRef();
  const video = useRef<HTMLVideoElement>(null);

  useScene(ref, (el) => {
    scrub(el)
      .fromTo(".f-frame", { scale: 0.42, borderRadius: 28 }, { scale: 1, borderRadius: 0, duration: 1 }, 0)
      .fromTo(".f-head", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0)
      .fromTo(".f-cap", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25 }, 0.75);
  });

  // Play only while the film is on screen.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <Stage sceneRef={ref} length={2.4} label={title} stageClassName="grid place-items-center">
      <div className="f-head absolute inset-x-0 top-[12svh] z-10 text-center">
        <p className="eyebrow opacity-70">Identity film</p>
        <h2 className="h2 font-world mt-3">{title}</h2>
      </div>
      <div className="f-frame absolute inset-0 overflow-hidden">
        <video ref={video} src={src} poster={poster} muted loop playsInline preload="metadata" className="h-full w-full object-cover" aria-label={title} />
      </div>
      <p className="f-cap absolute bottom-8 z-10 text-sm text-stone [text-shadow:0_1px_12px_rgba(0,0,0,.5)]">{caption}</p>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Decompose — the identity comes apart into its colours and letters   */
/* ------------------------------------------------------------------ */
export function Decompose({ palette, word, latin, title }: { palette: [string, string][]; word: string; latin: string; title: string }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const swatches = gsap.utils.toArray<HTMLElement>(".d-sw", el);
    const row = el.querySelector<HTMLElement>(".d-row")!;
    const toCentre = (i: number) => {
      const s = swatches[i];
      return row.offsetWidth / 2 - (s.offsetLeft + s.offsetWidth / 2);
    };
    scrub(el)
      .from(swatches, { x: (i) => toCentre(i), rotate: (i) => (i - 1.5) * 7, duration: 0.55, stagger: 0.04 }, 0)
      .from(".d-meta", { opacity: 0, y: 12, duration: 0.2, stagger: 0.05 }, 0.45)
      .from(".d-word", { yPercent: 60, opacity: 0, duration: 0.35 }, 0.6)
      .from(".d-latin", { letterSpacing: "1.2em", opacity: 0, duration: 0.35 }, 0.68); // skipped when there is no Latin line
  });

  return (
    <Stage sceneRef={ref} length={2.6} label={title} stageClassName="flex flex-col justify-center wrap gap-10">
      <Beat n="04" title={title} />
      <div className="d-row grid grid-cols-2 gap-3 md:grid-cols-4">
        {palette.map(([hex, name]) => (
          <div key={hex} className="d-sw">
            <div className="aspect-[4/5] rounded-sm shadow-[0_20px_40px_-24px_rgba(0,0,0,.5)]" style={{ background: hex }} />
            <p className="d-meta mt-3 flex justify-between text-sm">
              <span>{name}</span>
              <span className="latin opacity-60">{hex.toUpperCase()}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-4 overflow-hidden border-t border-current/20 pt-6">
        <p className="d-word font-world text-[clamp(3rem,9vw,9rem)] leading-none">{word}</p>
        {latin && <p className="d-latin font-world-latin text-[clamp(1.2rem,2.4vw,2.4rem)] tracking-[0.3em] uppercase">{latin}</p>}
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Transform — one object, two states (wipe: drawn on / fade: time)    */
/* ------------------------------------------------------------------ */
export function Transform({
  before,
  after,
  beats,
  mode = "wipe",
  alt,
  frame = "aspect-[4/5] h-[72svh]",
}: {
  before: string;
  after: string;
  beats: [string, string, string, string]; // n1, title1, n2, title2
  mode?: "wipe" | "fade";
  alt: [string, string];
  frame?: string;
}) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const tl = scrub(el);
    if (mode === "wipe") {
      tl.fromTo(".t-after", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1 }, 0.15).fromTo(
        ".t-edge",
        { top: "100%" },
        { top: "0%", duration: 1 },
        0.15,
      );
    } else {
      tl.fromTo(".t-after", { opacity: 0 }, { opacity: 1, duration: 1 }, 0.15).fromTo(".t-shade", { opacity: 0 }, { opacity: 0.35, duration: 0.5 }, 0.15);
    }
    tl.to(".t-b1", { opacity: 0, y: -16, duration: 0.15 }, 0.5).fromTo(".t-b2", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.15 }, 0.55);
  });

  return (
    <Stage sceneRef={ref} length={2.6} label={`${beats[1]} ← ${beats[3]}`} stageClassName="flex flex-col items-center justify-center gap-8">
      <div className="relative h-6 w-64 text-center">
        <Beat n={beats[0]} title={beats[1]} className="t-b1 absolute inset-x-0 justify-center" />
        <Beat n={beats[2]} title={beats[3]} className="t-b2 absolute inset-x-0 justify-center opacity-0" />
      </div>
      <div className={`relative max-w-[90vw] overflow-hidden ${frame}`}>
        <Image src={before} alt={alt[0]} fill sizes="60vw" className="object-cover" />
        <div className="t-shade absolute inset-0 bg-[#1b1530] opacity-0" aria-hidden="true" />
        <div className="t-after absolute inset-0">
          <Image src={after} alt={alt[1]} fill sizes="60vw" className="object-cover" />
        </div>
        {mode === "wipe" && <div className="t-edge absolute inset-x-0 h-px bg-current opacity-60" aria-hidden="true" />}
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Zoom — the camera walks into one detail until it becomes the story   */
/* ------------------------------------------------------------------ */
export function Zoom({ wide, detail, origin, lines, alt }: { wide: string; detail: string; origin: string; lines: [string, string]; alt: [string, string] }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    scrub(el)
      .to(".z-wide", { scale: 3.4, duration: 0.7, ease: "power1.in" }, 0)
      .to(".z-detail", { opacity: 1, duration: 0.2 }, 0.55)
      .fromTo(".z-detail img", { scale: 1.25 }, { scale: 1, duration: 0.45 }, 0.55)
      .from(".z-l1", { opacity: 0, y: 24, duration: 0.15 }, 0.65)
      .from(".z-l2", { opacity: 0, y: 24, duration: 0.15 }, 0.8);
  });
  return (
    <Stage sceneRef={ref} length={3} label={lines.join(" ")}>
      <div className="z-wide absolute inset-0" style={{ transformOrigin: origin }}>
        <Image src={wide} alt={alt[0]} fill sizes="100vw" className="object-cover" />
      </div>
      <div className="z-detail absolute inset-0 overflow-hidden opacity-0">
        <Image src={detail} alt={alt[1]} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
      </div>
      <div className="wrap absolute inset-x-0 bottom-[10svh] text-stone">
        <p className="z-l1 display font-world">{lines[0]}</p>
        <p className="z-l2 lead mt-3 opacity-90">{lines[1]}</p>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Fan — a closed stack opens into all its faces                       */
/* ------------------------------------------------------------------ */
export function Fan({ images, title, alt }: { images: string[]; title: string; alt: string }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const cards = gsap.utils.toArray<HTMLElement>(".fan-card", el);
    const mid = (cards.length - 1) / 2;
    const spread = () => Math.min(window.innerWidth * 0.095, 150);
    scrub(el)
      .to(cards, {
        x: (i) => (i - mid) * spread(),
        y: (i) => Math.abs(i - mid) ** 2 * 6,
        rotate: (i) => (i - mid) * 8,
        duration: 0.8,
        ease: "power2.out",
      }, 0)
      .from(".fan-title", { opacity: 0, y: 30, duration: 0.25 }, 0.55);
  });
  return (
    <Stage sceneRef={ref} length={2.8} label={title} stageClassName="grid place-items-center">
      <h2 className="fan-title h2 font-world absolute top-[11svh] text-center">{title}</h2>
      <div className="relative mt-[10svh] h-[46svh] w-[30svh]" dir="ltr">
        {images.map((src, i) => (
          <div
            key={src}
            className="fan-card absolute inset-0 overflow-hidden rounded-md shadow-[0_30px_50px_-28px_rgba(0,0,0,.7)]"
            style={{ transformOrigin: "50% 120%", transform: `translate(${(i - 3.5) * 1.5}px, ${-i * 1.5}px)`, zIndex: i }}
          >
            <Image src={src} alt={`${alt} ${i + 1}`} fill sizes="30vh" className="object-cover" />
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Trail — a striped line runs sideways and carries the scenes          */
/* ------------------------------------------------------------------ */
export function Trail({ images, title, stripe, alt }: { images: string[]; title: string; stripe: [string, string]; alt: string }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const track = el.querySelector<HTMLElement>(".tr-track")!;
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    scrub(el, 0.8).to(track, { x: () => dist(), duration: 1 }, 0);
  });
  return (
    <Stage sceneRef={ref} length={Math.max(3, images.length * 0.55)} label={title} stageClassName="flex flex-col justify-center">
      <div className="tr-track flex w-max items-center gap-6 px-[6vw]">
        <div className="w-[70vw] shrink-0 md:w-[30vw]">
          <h2 className="h2 font-world">{title}</h2>
        </div>
        {images.map((src, i) => (
          <div key={src} className={`relative shrink-0 overflow-hidden rounded-sm ${i % 2 ? "h-[42svh]" : "h-[58svh]"} aspect-[4/5]`}>
            <Image src={src} alt={`${alt} ${i + 1}`} fill sizes="40vh" className="object-cover" />
          </div>
        ))}
      </div>
      {/* The tail: one continuous striped band under everything */}
      <div
        className="absolute inset-x-0 bottom-[9svh] h-5"
        style={{ background: `repeating-linear-gradient(90deg, ${stripe[0]} 0 46px, ${stripe[1]} 46px 70px)` }}
        aria-hidden="true"
      />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Stamp — each application lands like a seal pressed into paper        */
/* ------------------------------------------------------------------ */
export function Stamp({ images, captions, title, alt }: { images: string[]; captions?: string[]; title: string; alt: string }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    gsap.utils.toArray<HTMLElement>(".st-item", el).forEach((item, i) => {
      gsap.from(item, {
        scale: 1.35,
        rotate: (i % 2 ? 1 : -1) * (3 + (i % 3)),
        opacity: 0,
        duration: 0.42,
        ease: "power4.in",
        scrollTrigger: { trigger: item, start: "top 82%" },
        onComplete: () => {
          gsap.fromTo(item, { y: 3 }, { y: 0, duration: 0.25, ease: "elastic.out(1.2,0.4)" });
        },
      });
    });
    gsap.to(".st-seal", { rotate: 360, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
  return (
    <section ref={ref} aria-label={title} className="wrap relative py-24 md:py-36">
      <div className="mb-14 flex items-center justify-between gap-6">
        <h2 className="h2 font-world">{title}</h2>
        <div className="st-seal grid h-28 w-28 shrink-0 place-items-center rounded-full border-2 border-current text-center text-xs leading-5 md:h-36 md:w-36" aria-hidden="true">
          <span>
            ختم
            <br />
            <span className="latin tracking-[0.3em]">CHARBULL</span>
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {images.map((src, i) => (
          <figure key={src} className={`st-item ${i % 5 === 0 ? "col-span-2 row-span-2" : ""}`}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src={src} alt={captions?.[i] ? `${alt}: ${captions[i]}` : `${alt} ${i + 1}`} fill sizes="(min-width:768px) 40vw, 90vw" className="object-cover" />
            </div>
            {captions?.[i] && <figcaption className="mt-2 text-sm opacity-70">{captions[i]}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Walkthrough — full-bleed rooms that slide over each other            */
/* ------------------------------------------------------------------ */
export function Walkthrough({ images, captions, title }: { images: string[]; captions: string[]; title: string }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const rooms = gsap.utils.toArray<HTMLElement>(".wk-room", el);
    rooms.forEach((room, i) => {
      const next = rooms[i + 1];
      if (!next) return;
      gsap.to(room.querySelector(".wk-in"), {
        scale: 0.9,
        filter: "brightness(0.55)",
        ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
      });
    });
  });
  return (
    <section ref={ref} aria-label={title} className="relative">
      <div className="wrap py-20">
        <h2 className="h2 font-world">{title}</h2>
      </div>
      {images.map((src, i) => (
        <div key={src} className="wk-room sticky top-0 h-[100svh] overflow-hidden">
          <div className="wk-in relative h-full w-full">
            <Image src={src} alt={captions[i]} fill sizes="100vw" className="object-cover" />
            <p className="absolute bottom-8 right-[clamp(1.25rem,4vw,4.5rem)] flex items-center gap-3 rounded-full bg-black/35 px-4 py-2 text-sm text-stone backdrop-blur">
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              {captions[i]}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Slats — the next view arrives through timber fins                    */
/* ------------------------------------------------------------------ */
export function Slats({ images, captions, title, count = 9 }: { images: string[]; captions: string[]; title: string; count?: number }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const tl = scrub(el);
    gsap.utils.toArray<HTMLElement>(".sl-layer", el).forEach((layer, li) => {
      const at = li * 0.5;
      tl.fromTo(layer.querySelectorAll(".sl-fin"), { scaleY: 0 }, { scaleY: 1, duration: 0.3, stagger: 0.025 }, at);
      tl.to(".sl-cap", { opacity: (i) => (i === li + 1 ? 1 : 0), duration: 0.05 }, at + 0.2);
    });
  });
  const [first, ...rest] = images;
  return (
    <Stage sceneRef={ref} length={3.2} label={title}>
      <Image src={first} alt={captions[0]} fill sizes="100vw" className="object-cover" />
      {rest.map((src, li) => (
        <div key={src} className="sl-layer absolute inset-0" dir="ltr">
          {Array.from({ length: count }, (_, i) => (
            <div
              key={i}
              className="sl-fin absolute inset-y-0 overflow-hidden"
              style={{ left: `${(i * 100) / count}%`, width: `${100 / count + 0.2}%`, transformOrigin: i % 2 ? "bottom" : "top" }}
            >
              <div className="absolute inset-y-0" style={{ width: `${count * 100}%`, left: `${-i * 100}%` }}>
                <Image src={src} alt={i === 0 ? captions[li + 1] : ""} fill sizes="100vw" className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      ))}
      <div className="absolute inset-x-0 top-0 h-[38svh] bg-gradient-to-b from-black/55 to-transparent" aria-hidden="true" />
      <div className="wrap absolute inset-x-0 top-24 flex items-start justify-between text-stone [text-shadow:0_1px_14px_rgba(0,0,0,.45)]">
        <h2 className="h2 font-world">{title}</h2>
        <div className="relative h-6 w-56 text-sm">
          {captions.map((c, i) => (
            <p key={c} className={`sl-cap absolute end-0 ${i ? "opacity-0" : ""}`}>
              <span className="eyebrow me-2">{String(i + 1).padStart(2, "0")}</span>
              {c}
            </p>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Gallery — chapters of scenes in uneven, deliberate compositions      */
/* ------------------------------------------------------------------ */
export type Chapter = { n: string; title: string; text?: string; shots: { src: string; caption?: string }[] };

// After the first full-screen image, the rest sit in uneven sizes, large to small.
const spans = [
  "md:col-span-7",
  "md:col-span-5 md:mt-40",
  "md:col-span-3 md:col-start-2 md:mt-10",
  "md:col-span-6 md:col-start-6",
  "md:col-span-5 md:col-start-1 md:mt-24",
  "md:col-span-4 md:col-start-8",
];

export function Gallery({ chapters, alt }: { chapters: Chapter[]; alt: string }) {
  return (
    <div className="pb-24 md:pb-40">
      {chapters.map((c) => {
        const [first, ...rest] = c.shots;
        return (
          <section key={c.n} aria-label={c.title} className="pt-16 md:pt-24">
            <div className="px-6 pb-12 md:px-[8vw] md:pb-16">
              <h3 className="say-sm font-world max-w-3xl" data-reveal>{c.title}</h3>
              {c.text && <p className="info mt-3 max-w-xl opacity-75" data-reveal>{c.text}</p>}
            </div>
            {first && (
              <figure className="relative h-[100svh] min-h-[480px] w-full overflow-hidden">
                <Image src={first.src} alt={first.caption ? `${alt}: ${first.caption}` : alt} fill sizes="100vw" className="object-cover" />
              </figure>
            )}
            <div className="grid grid-cols-1 gap-10 px-6 pt-16 md:grid-cols-12 md:gap-6 md:px-[8vw] md:pt-24">
              {rest.map((sh, i) => (
                <figure key={sh.src} className={spans[i % spans.length]} data-reveal>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={sh.src} alt={sh.caption ? `${alt}: ${sh.caption}` : alt} fill sizes="(min-width:768px) 50vw, 92vw" className="object-cover" />
                  </div>
                  {sh.caption && <figcaption className="info mt-3 opacity-70">{sh.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
