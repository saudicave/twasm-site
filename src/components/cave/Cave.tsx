"use client";

/**
 * The home page as one walk: daylight outside → enter the cave → the work →
 * what we make → back out to the light.
 * Simple and quiet: Plex carries everything: weight contrast for feeling, regular weight for
 * information, and the only motion is the cave mouth and a gentle fade.
 */

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Logo } from "@/components/Logo";
import { Inscription } from "@/components/Inscription";
import { Stage, scrub, useScene, useSceneRef, gsap } from "@/components/story/engine";

const CAVE = { bg: "#1e1e1c", ink: "#e7e3de" };

function setTone(dark: boolean) {
  const root = document.documentElement.style;
  if (dark) {
    root.setProperty("--w-bg", CAVE.bg);
    root.setProperty("--w-ink", CAVE.ink);
  } else {
    root.removeProperty("--w-bg");
    root.removeProperty("--w-ink");
  }
}

/** The header follows the walk: light outside, dark inside. */
export function useHeaderTone() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setTone((e.target as HTMLElement).dataset.tone === "dark");
      },
      { rootMargin: "0px 0px -96% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      setTone(false);
    };
  }, []);
}

/** A cave mouth: a true arch that only ever scales uniformly, so it never turns into a box. */
function Mouth({ className, color }: { className: string; color: string }) {
  return (
    <div
      className={`${className} absolute aspect-[2/3] w-[min(22vw,30svh)] max-md:w-[46vw]`}
      style={{ background: color, borderRadius: "999px 999px 0 0", transformOrigin: "50% 100%" }}
      aria-hidden="true"
    />
  );
}

/** Drop-in for server pages: keeps the header in step with the walk. */
export function HeaderTone() {
  useHeaderTone();
  return null;
}

/* 1 · Outside, in daylight. The mouth of the cave grows and swallows you. */
export function Entrance() {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const mouth = el.querySelector<HTMLElement>(".cv-mouth")!;
    const cover = () => (Math.hypot(window.innerWidth, window.innerHeight) * 2.2) / mouth.offsetWidth;
    const tl = scrub(el, 0.4);
    tl.eventCallback("onUpdate", () => setTone(tl.progress() > 0.62));
    tl.fromTo(mouth, { scale: 1 }, { scale: cover, duration: 1, ease: "power3.in" }, 0)
      .to(".cv-out", { opacity: 0, y: -40, duration: 0.4 }, 0.08)
      .fromTo(".cv-in", { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.9);
  });

  return (
    <Stage sceneRef={ref} length={2.4} label="مدخل الكهف" className="bg-bg" stageClassName="flex flex-col items-center">
      <div className="cv-out absolute inset-x-0 top-[17svh] px-6 text-center">
        <Logo className="mx-auto h-[12svh] w-auto" arch="var(--accent)" />
        <h1 className="say mt-6">كهف الإبداع.</h1>
        <p className="info mt-1 text-mute">مرّر للدخول</p>
      </div>
      <Mouth className="cv-mouth bottom-0" color={CAVE.bg} />
      <p className="cv-in say absolute top-[38svh] text-[#e7e3de] opacity-0">ادخل.</p>
    </Stage>
  );
}

/* 2 · Inside. Who we are, in three sentences, then the work. */
const pillars = [
  { title: "نضع الاستراتيجية.", text: "نحدد أين تقف علامتك، ولماذا يختارها الناس دون غيرها." },
  { title: "ندير العلامة.", text: "نرافقها بعد الإطلاق: أنظمة، وحوكمة، واتساق في كل نقطة تواصل." },
  { title: "نصمّم الأثر.", text: "الاسم والهوية والتجربة التي تجعلها تُعرف من أول نظرة." },
];

export function Inside() {
  return (
    <section data-tone="dark" className="cave overflow-hidden px-6 pt-32 pb-24 md:px-[8vw] md:pt-44 md:pb-32">
      <p className="say" data-reveal>
        هنا تولد العلامات.
      </p>
      <p className="info cave-mute mt-6 max-w-2xl" data-reveal>
        توسّم بيت سعودي لاستراتيجية العلامات التجارية وإدارتها وتصميمها، للجهات التي تريد أن تكون الأولى في مكانها، لا واحدة من كثيرين.
      </p>
      <ul className="mt-20 grid gap-12 md:mt-28 md:grid-cols-3 md:gap-10">
        {pillars.map((p) => (
          <li key={p.title} data-reveal>
            <p className="say-sm">{p.title}</p>
            <p className="info cave-mute mt-2">{p.text}</p>
          </li>
        ))}
      </ul>
      {/* The one engraving on this page, carved low on the cave wall */}
      <div className="pointer-events-none mt-28 overflow-hidden">
        <Inscription text="هنا تولد العلامات" className="!text-[4rem] !leading-none !text-[#e7e3de]/[.08] ![text-shadow:0_-1px_0_rgba(0,0,0,.7),0_1px_0_rgba(255,255,255,.05)]" />
      </div>
    </section>
  );
}

/* 3 · One work per screen: its image, its trait in large thin Plex, one quiet line. */
export type WorkProps = {
  href: string;
  src: string;
  trait: string;
  name: string;
  sector: string;
  line: string;
  shape: "tall" | "wide";
  side: "start" | "end";
  accent: string; // the project's own colour, tinting the torch
};

/* Register the animated custom properties so the browser can interpolate them smoothly. */
if (typeof window !== "undefined" && "registerProperty" in CSS) {
  for (const [name, initial] of [["--x", "54%"], ["--y", "50%"], ["--r", "62%"]] as const) {
    try {
      CSS.registerProperty({ name, syntax: "<percentage>", inherits: true, initialValue: initial });
    } catch {}
  }
}

export function Work({ href, src, trait, name, sector, line, shape, side, accent }: WorkProps) {
  const ref = useSceneRef();
  // A torch finds the work: the light travels across it as you walk past.
  useScene(ref, (el) => {
    gsap.fromTo(
      el.querySelector(".torch"),
      { "--x": "22%", "--y": "28%", "--r": "16%" },
      { "--x": "54%", "--y": "50%", "--r": "62%", ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "center 40%", scrub: true } },
    );
  });
  const frame = shape === "wide" ? "aspect-[16/9] w-full md:w-[64vw]" : "aspect-[3/4] w-full md:w-[34vw]";
  return (
    <section ref={ref} data-tone="dark" className="cave px-6 py-20 md:px-[8vw] md:py-28">
      {/* A wide image takes the full line and the words sit under it; a tall one sits beside them. */}
      <div
        className={`flex flex-col gap-8 md:gap-14 ${
          shape === "wide" ? (side === "end" ? "md:items-end" : "md:items-start") : `md:items-end ${side === "end" ? "md:flex-row-reverse" : "md:flex-row"}`
        }`}
      >
        <Link href={href} className={`group block shrink-0 ${frame}`} aria-label={`${name} — ${line}`} data-reveal>
          <div className="torch relative h-full w-full overflow-hidden" style={{ ["--x" as string]: "54%", ["--y" as string]: "50%", ["--r" as string]: "62%" }}>
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width:768px) 64vw, 92vw"
              className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02] [mask-image:radial-gradient(var(--r)_calc(var(--r)*1.2)_at_var(--x)_var(--y),#000_45%,transparent_100%)]"
            />
            {/* The flame takes on the colour of the project */}
            <div
              className="pointer-events-none absolute inset-0 mix-blend-screen"
              style={{ background: `radial-gradient(var(--r) calc(var(--r)*1.2) at var(--x) var(--y), ${accent}33, transparent 70%)` }}
              aria-hidden="true"
            />
          </div>
        </Link>
        <div data-reveal>
          <p className="trait text-[#e7e3de]/90">{trait}</p>
          <p className="info mt-3">
            <Link href={href} className="cave-link">
              {name}
            </Link>
            <span className="cave-mute"> · {sector}</span>
          </p>
          <p className="info cave-mute mt-1 max-w-sm">{line}</p>
        </div>
      </div>
    </section>
  );
}

/** The cave holds more. */
export function More() {
  return (
    <section data-tone="dark" className="cave px-6 pt-8 pb-32 md:px-[8vw] md:pb-44">
      <Link href="/work" className="say cave-link" data-reveal>
        وفي الكهف أكثر.
      </Link>
    </section>
  );
}

/* 4 · What we make: the one emerald field on the page. Six names, nothing else. */
export function Crafts({ items }: { items: { slug: string; name: string; line: string }[] }) {
  return (
    <section id="programs" data-tone="dark" className="scroll-mt-16 bg-[#0e4b3b] px-6 py-28 text-[#e7e3de] md:px-[8vw] md:py-40">
      <p className="info text-[#e7e3de]/70">ماذا نصنع</p>
      <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
        {items.map((s) => (
          <li key={s.slug} data-reveal>
            <Link href={`/services/${s.slug}`} className="group block py-4">
              <span className="say-sm block group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[0.4em]">{s.name}</span>
              <span className="info block text-[#e7e3de]/70">{s.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 5 · Back out into the light. */
export function Exit() {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const light = el.querySelector<HTMLElement>(".ex-light")!;
    const cover = () => (Math.hypot(window.innerWidth, window.innerHeight) * 2.2) / light.offsetWidth;
    const tl = scrub(el, 0.4);
    tl.eventCallback("onUpdate", () => setTone(tl.progress() < 0.6));
    tl.fromTo(light, { scale: 1 }, { scale: cover, duration: 1, ease: "power3.in" }, 0)
      .to(".ex-q", { opacity: 0, duration: 0.25 }, 0.3)
      .fromTo(".ex-cta", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.85);
  });
  return (
    <Stage sceneRef={ref} length={2.2} label="الخروج إلى النور" className="bg-[#1e1e1c]" stageClassName="flex flex-col items-center">
      <p className="ex-q say absolute top-[14svh] w-full text-center text-[#e7e3de]">عندك فكرة؟</p>
      <Mouth className="ex-light bottom-[18svh]" color="var(--bg)" />
      <div className="ex-cta absolute inset-0 grid place-items-center px-6 text-center text-ink opacity-0">
        <div>
          <p className="say">لنُخرجها إلى النور.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn !bg-[#0e4b3b] !text-[#e7e3de]">
              ابدأ مشروعك
            </Link>
            <Link href="/work" className="btn btn-ghost">
              كل الأعمال
            </Link>
          </div>
        </div>
      </div>
    </Stage>
  );
}
