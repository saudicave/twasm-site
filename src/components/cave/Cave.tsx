"use client";

/**
 * The home page as one walk: daylight outside → enter the cave → the work →
 * what we make → back out to the light.
 * Simple and quiet: Plex carries everything: weight contrast for feeling, regular weight for
 * information, and the only motion is the cave mouth and a gentle fade.
 */

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef } from "react";
import { Logo } from "@/components/Logo";
import { Engraving } from "@/components/Engraving";
import { ArchDoor } from "@/components/story/ArchDoor";
import { Mark, type MarkName } from "@/components/Marks";
import { Stage, scrub, useScene, useSceneRef, gsap } from "@/components/story/engine";

const CAVE = { bg: "#1a1918", ink: "#e7e3de" }; // the same matte stone as .cave (--cave)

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
/** Drop-in for server pages: keeps the header in step with the walk. */
export function HeaderTone() {
  useHeaderTone();
  return null;
}

function Mouth({ className, color, children }: { className: string; color: string; children?: React.ReactNode }) {
  return (
    <div
      className={`${className} absolute aspect-[2/3] w-[min(24vw,34svh)] overflow-hidden max-md:w-[56vw]`}
      style={{ background: color, borderRadius: "999px 999px 0 0", transformOrigin: "50% 100%" }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

/* 1 · Outside, in daylight. Inside the mouth of the cave, an inscription waits in the dark.
   The first scroll brings the light in from the upper right and the carving is read;
   then the arch opens and swallows you, as before. */
export function Entrance() {
  const ref = useSceneRef();
  const light = useRef<(p: number) => void>(() => {});
  useScene(ref, (el) => {
    const mouth = el.querySelector<HTMLElement>(".cv-mouth")!;
    const carving = el.querySelector<HTMLElement>(".cv-carving")!;
    const cover = () => (Math.hypot(window.innerWidth, window.innerHeight) * 2.2) / mouth.offsetWidth;
    const tl = scrub(el, 0.4);
    tl.eventCallback("onUpdate", () => {
      const p = tl.progress();
      setTone(p > 0.7);
      light.current(Math.min(1, 0.08 + p / 0.3));
      // The carving is left behind once you pass through: stop painting it.
      carving.style.visibility = p > 0.55 ? "hidden" : "visible";
    });
    tl.to(".cv-out", { opacity: 0, y: -40, duration: 0.22 }, 0.2)
      .fromTo(mouth, { scale: 1 }, { scale: cover, duration: 0.72, ease: "power3.in" }, 0.28)
      .to(carving, { opacity: 0, duration: 0.14 }, 0.38)
      .fromTo(".cv-in", { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.92);
  });

  return (
    <Stage sceneRef={ref} length={2.4} label="مدخل الكهف" className="bg-bg" stageClassName="flex flex-col items-center">
      <div className="cv-out absolute inset-x-0 top-[13svh] px-6 text-center">
        <Logo className="mx-auto h-[10svh] w-auto max-md:hidden" arch="var(--accent)" />
        <h1 className="say mt-5">كهف الإبداع.</h1>
        <p className="info mt-1 text-mute">مرّر للدخول</p>
      </div>
      <Mouth className="cv-mouth bottom-0" color={CAVE.bg}>
        <div className="cv-carving absolute inset-0">
          <Engraving text={"توسم\nوكالة ابداعية\nصنعت في السعودية"} sweep="manual" control={(set) => (light.current = set)} label="نقش بالخط الدادني: توسّم، وكالة إبداعية صُنعت في السعودية" />
        </div>
      </Mouth>
      <p className="cv-in say absolute top-[38svh] text-[#e7e3de] opacity-0">ادخل.</p>
    </Stage>
  );
}

/** A line whose words rise one by one from behind a hidden edge (Arabic stays joined: words, never letters). */
function Rise({ text, className = "", as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h2" }) {
  return (
    <Tag className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="ww" aria-hidden="true">
            <span style={{ ["--i" as string]: i }}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

/* 2 · Inside. You walk along the cave wall: who we are, panel by panel, from the right
   (where reading and the light begin), past the long carved wall, then down to the work. */
const pillars: { title: string; text: string; mark: MarkName }[] = [
  { title: "نضع الاستراتيجية.", text: "نحدد أين تقف علامتك، ولماذا يختارها الناس دون غيرها.", mark: "depth" },
  { title: "ندير العلامة.", text: "نرافقها بعد الإطلاق: أنظمة، وحوكمة، واتساق في كل نقطة تواصل.", mark: "flow" },
  { title: "نصمّم الأثر.", text: "الاسم والهوية والتجربة التي تجعلها تُعرف من أول نظرة.", mark: "light" },
];

export function Inside() {
  const ref = useSceneRef();
  const light = useRef<(p: number) => void>(() => {});
  useScene(ref, (el) => {
    const track = el.querySelector<HTMLElement>(".wall-track")!;
    const wall = el.querySelector<HTMLElement>(".wall-carving")!;
    // In a right-to-left page the panels lie to the left: the track slides right to bring them in.
    // Each panel reveals itself once it is well inside the view: words rise, the line clears, the mark draws.
    const panels = Array.from(el.querySelectorAll<HTMLElement>(".wall-panel"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")),
      { threshold: 0.45 },
    );
    panels.forEach((p) => io.observe(p));

    // On phones the wall is read top to bottom (see .wall-scene in CSS): no sideways track,
    // and the light crosses the carving as it scrolls through the screen.
    if (matchMedia("(max-width: 767px)").matches) {
      gsap.to({}, { scrollTrigger: { trigger: wall, start: "top 85%", end: "bottom 35%", scrub: true, onUpdate: (st) => light.current(st.progress) } });
      return () => io.disconnect();
    }

    const distance = () => track.scrollWidth - window.innerWidth;
    const tl = scrub(el, 0.6);
    tl.to(track, { x: () => distance(), duration: 1, ease: "none" }, 0);
    // Each mark sits deeper in the rock than its words, and drifts a little slower.
    el.querySelectorAll<HTMLElement>(".wall-depth").forEach((d) => tl.fromTo(d, { x: -60 }, { x: 60, duration: 1, ease: "none" }, 0));
    // The daylight behind you fades as you go deeper.
    tl.to(".wall-daylight", { opacity: 0.15, duration: 1, ease: "none" }, 0);
    // The light crosses the carved wall while it passes in front of you.
    tl.eventCallback("onUpdate", () => {
      const r = wall.getBoundingClientRect();
      // 0 as the wall's far end enters from the left, 1 once it has passed you on the right
      const p = (r.left + r.width) / (window.innerWidth + r.width);
      light.current(Math.min(1, Math.max(0, (p - 0.1) / 0.6)));
    });
    return () => io.disconnect();
  });

  const panel = "wall-panel flex h-full shrink-0 flex-col justify-center px-[8vw]";
  return (
    <div data-tone="dark">
      <Stage sceneRef={ref} length={3.8} label="داخل الكهف: عن توسّم" className="cave wall-scene">
        <div
          className="wall-daylight pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(70% 80% at 100% 30%, rgba(245,230,204,.13), transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="wall-track relative flex h-full w-max will-change-transform">
          <div className={`${panel} w-[100vw]`}>
            <Rise as="p" className="say max-w-[14ch]" text="هنا تولد العلامات." />
            <p className="fade info cave-mute mt-6 max-w-xl">
              توسّم بيت سعودي لاستراتيجية العلامات التجارية وإدارتها وتصميمها، للجهات التي تريد أن تكون الأولى في مكانها، لا واحدة من كثيرين.
            </p>
            <p className="fade info cave-mute mt-12 flex items-center gap-3 opacity-70" aria-hidden="true">
              <span>تابع</span>
              <span className="wall-hint inline-block h-px w-16 bg-current" />
            </p>
          </div>

          {pillars.map((p) => (
            <div key={p.title} className={`${panel} w-[78vw] md:w-[52vw]`}>
              <div className="wall-depth wall-mark mb-10 w-[clamp(64px,8vw,120px)] text-[#d7ccb8]/80">
                <Mark name={p.mark} className="h-full w-full" />
              </div>
              <Rise as="p" className="say" text={p.title} />
              <p className="fade info cave-mute mt-4 max-w-md">{p.text}</p>
            </div>
          ))}

          {/* The long wall: the name and what we are, cut in the rock script of AlUla */}
          <div className="flex h-full shrink-0 flex-col justify-center px-[4vw]">
            <div
              className="wall-carving h-[62svh] w-[150vw] overflow-hidden md:w-[110vw]"
              // The rock does not end at an edge: it fades into the dark of the cave.
              style={{ maskImage: "radial-gradient(75% 70% at 50% 50%, #000 55%, transparent 100%)", WebkitMaskImage: "radial-gradient(75% 70% at 50% 50%, #000 55%, transparent 100%)" }}
            >
              <Engraving
                text={"توسم\nوكالة ابداعية صنعت في السعودية"}
                height={420}
                sweep="manual"
                caps={[0.34, 0.12]}
                control={(set) => (light.current = set)}
                label="نقش بالخط الدادني: توسّم، وكالة إبداعية صُنعت في السعودية"
              />
            </div>
            <Link href="/dadan" className="info cave-link mt-6 w-fit">
              هذا خط دادان. اكتب اسمك به
            </Link>
          </div>

          <div className={`${panel} w-[90vw] md:w-[60vw]`}>
            <Rise as="p" className="say max-w-[12ch]" text="والآن، ما صنعناه." />
            <p className="fade wall-down info cave-mute mt-6" aria-hidden="true">
              ↓
            </p>
          </div>
        </div>
      </Stage>
    </div>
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
  for (const [name, initial] of [["--x", "50%"], ["--y", "50%"], ["--r", "62%"]] as const) {
    try {
      CSS.registerProperty({ name, syntax: "<percentage>", inherits: true, initialValue: initial });
    } catch {}
  }
}

export function Work({ href, src, trait, name, sector, line, shape, side, accent }: WorkProps) {
  const ref = useSceneRef();
  // A torch finds the work: the light travels across it as you walk past.
  // It enters from the upper right, the way light enters everywhere on the site.
  useScene(ref, (el) => {
    gsap.fromTo(
      el.querySelector(".torch"),
      { "--x": "80%", "--y": "24%", "--r": "16%" },
      { "--x": "50%", "--y": "50%", "--r": "62%", ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "center 40%", scrub: true } },
    );
  });
  const frame = shape === "wide" ? "aspect-[16/9] w-full md:w-[64vw]" : "aspect-[3/4] w-full md:w-[34vw]";
  // Every work is seen through an arch: a full arch when tall, a wide (elliptical) arch when wide.
  const arch = shape === "wide" ? "rounded-[50%_50%_0_0/34%_34%_0_0]" : "arch";
  return (
    <section ref={ref} data-tone="dark" className="cave px-6 py-20 md:px-[8vw] md:py-28">
      {/* A wide image takes the full line and the words sit under it; a tall one sits beside them. */}
      <div
        className={`flex flex-col gap-8 md:gap-14 ${
          shape === "wide" ? (side === "end" ? "md:items-end" : "md:items-start") : `md:items-end ${side === "end" ? "md:flex-row-reverse" : "md:flex-row"}`
        }`}
      >
        <Link href={href} className={`group block shrink-0 ${frame}`} aria-label={`${name} — ${line}`} data-reveal>
          <ArchDoor slug={href.split("/").pop() ?? ""}>
          <div className={`torch relative h-full w-full overflow-hidden ${arch}`} style={{ ["--x" as string]: "50%", ["--y" as string]: "50%", ["--r" as string]: "62%" }}>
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
          </ArchDoor>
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
        في الكهف ما لم يُعرض بعد.
      </Link>
    </section>
  );
}

/* 4 · What we make: one emerald arch in the dark, lit from its upper right.
   The services pass through it one at a time as you walk; their names wait below. */
export function Crafts({ items }: { items: { slug: string; name: string; line: string }[] }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".craft"));
    const names = Array.from(el.querySelectorAll<HTMLElement>(".craft-name"));
    const n = cards.length;
    const tl = scrub(el, 0.5);
    tl.to({}, { duration: 1 });
    cards.forEach((c, i) => {
      const at = i / n, span = 1 / n;
      if (i > 0) tl.fromTo(c, { opacity: 0, y: 40, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: span * 0.35, ease: "power2.out" }, at);
      if (i < n - 1) tl.to(c, { opacity: 0, y: -40, filter: "blur(8px)", duration: span * 0.3, ease: "power2.in" }, at + span * 0.7);
    });
    tl.fromTo(".craft-beam", { xPercent: 30, yPercent: -30 }, { xPercent: 0, yPercent: 0, duration: 1, ease: "none" }, 0);
    tl.eventCallback("onUpdate", () => {
      const active = Math.min(n - 1, Math.floor(tl.progress() * n));
      names.forEach((nm, i) => nm.classList.toggle("is-active", i === active));
    });
  });

  return (
    <div id="programs" data-tone="dark" className="scroll-mt-16">
      <Stage sceneRef={ref} length={Math.max(3, items.length * 0.8)} label="ماذا نصنع" className="cave" stageClassName="flex flex-col items-center justify-center gap-10 px-6">
        <p className="info cave-mute">ماذا نصنع</p>
        <div className="arch relative aspect-[3/4] w-[min(72vw,400px,46svh)] overflow-hidden bg-[#0e4b3b]">
          <div
            className="craft-beam pointer-events-none absolute -inset-[25%]"
            style={{ background: "linear-gradient(225deg, rgba(255,250,240,.22) 0%, rgba(255,250,240,.06) 30%, transparent 50%)" }}
            aria-hidden="true"
          />
          {items.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className={`craft absolute inset-0 grid place-items-center px-8 text-center text-[#e7e3de] ${i ? "opacity-0" : ""}`}
            >
              <span>
                <span className="say block">{s.name}</span>
                <span className="info mt-3 block text-[#e7e3de]/75">{s.line}</span>
              </span>
            </Link>
          ))}
        </div>
        <nav aria-label="الخدمات" className="flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-2 text-[0.95rem]">
          {items.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className={`craft-name cave-mute transition-colors hover:text-[#e7e3de] ${i ? "" : "is-active"}`}>
              {s.name}
            </Link>
          ))}
        </nav>
      </Stage>
    </div>
  );
}

/* 5 · Back out into the light. */
export function Exit() {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const light = el.querySelector<HTMLElement>(".ex-light")!;
    const cover = () => (Math.hypot(window.innerWidth, window.innerHeight) * 2.2) / light.offsetWidth;
    const tl = scrub(el, 0.4);
    tl.eventCallback("onUpdate", () => {
      const p = tl.progress();
      setTone(p < 0.6);
      // Once the light fills the screen, the section itself becomes light: no dark band after the stage.
      el.style.background = p > 0.9 ? "var(--exit-light)" : "";
    });
    tl.fromTo(light, { scale: 1 }, { scale: cover, duration: 1, ease: "power3.in" }, 0)
      .to(".ex-q", { opacity: 0, duration: 0.25 }, 0.3)
      .fromTo(".ex-cta", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.85);
  });
  return (
    <Stage sceneRef={ref} length={2.2} label="الخروج إلى النور" className="bg-[var(--cave)]" stageClassName="flex flex-col items-center">
      <p className="ex-q say absolute top-[14svh] w-full text-center text-[#e7e3de]">عندك فكرة؟</p>
      <Mouth className="ex-light bottom-[18svh]" color="var(--exit-light)" />
      <div className="ex-cta absolute inset-0 grid place-items-center px-6 text-center text-[#1b1b1a] opacity-0">
        <div>
          <p className="say">لنُخرجها إلى النور.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn !bg-[#0e4b3b] !text-[#e7e3de]">
              ابدأ مشروعك
            </Link>
            <Link href="/work" className="btn !bg-transparent !text-[#1b1b1a] ![box-shadow:inset_0_0_0_1px_rgba(27,27,26,.25)]">
              كل الأعمال
            </Link>
          </div>
        </div>
      </div>
    </Stage>
  );
}
