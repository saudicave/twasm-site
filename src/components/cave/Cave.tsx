"use client";

/**
 * The home page as one walk: daylight outside → enter the cave → the work glows
 * inside like treasure → back out into the light.
 * Apple's discipline: one idea per screen, very few words, big type, the work lit.
 */

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Logo } from "@/components/Logo";
import { Inscription } from "@/components/Inscription";
import { Stage, scrub, useScene, useSceneRef, gsap } from "@/components/story/engine";

const DARK = { bg: "#0b0a09", ink: "#f3f1ec" };

function setTone(dark: boolean) {
  const root = document.documentElement.style;
  if (dark) {
    root.setProperty("--w-bg", DARK.bg);
    root.setProperty("--w-ink", DARK.ink);
  } else {
    root.removeProperty("--w-bg");
    root.removeProperty("--w-ink");
  }
}

/** The header follows the walk: light outside, dark inside. */
export function useHeaderTone() {
  useEffect(() => {
    const set = setTone;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) set((e.target as HTMLElement).dataset.tone === "dark");
      },
      { rootMargin: "0px 0px -96% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      set(false);
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/* 1 · Outside, in daylight. The mouth of the cave opens and swallows you. */
export function Entrance() {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const mouth = () => {
      const w = el.clientWidth, h = window.innerHeight;
      const mw = Math.min(w * (w < 700 ? 0.5 : 0.2), h * 0.3);
      const mh = h * 0.3;
      const side = (w - mw) / 2;
      return `inset(${h - mh}px ${side}px 0px ${side}px round ${mw / 2}px ${mw / 2}px 0px 0px)`;
    };
    const tl = scrub(el, 0.4);
    tl.eventCallback("onUpdate", () => setTone(tl.progress() > 0.62));
    tl
      .fromTo(".cv-mouth", { clipPath: mouth }, { clipPath: "inset(0px 0px 0px 0px round 0px 0px 0px 0px)", duration: 1, ease: "power2.in" }, 0)
      .to(".cv-out", { opacity: 0, y: -40, scale: 0.96, duration: 0.45 }, 0.1)
      .fromTo(".cv-in", { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.25 }, 0.75);
  });

  return (
    <Stage sceneRef={ref} length={2.4} label="مدخل الكهف" className="bg-bg" stageClassName="grid place-items-center">
      <div className="cv-out absolute inset-x-0 top-[22svh] text-center">
        <Logo className="mx-auto h-[13svh] w-auto" arch="var(--accent)" />
        <h1 className="mt-8 text-[clamp(2.6rem,7vw,6.5rem)] leading-tight font-semibold">كهف الإبداع.</h1>
        <p className="mt-3 text-mute">مرّر للدخول</p>
      </div>
      <div className="cv-mouth absolute inset-0 bg-[#0b0a09]" style={{ clipPath: "inset(70% 40% 0% 40% round 999px 999px 0px 0px)" }} />
      <p className="cv-in absolute text-[clamp(2.6rem,8vw,7rem)] font-semibold text-[#f3f1ec] opacity-0">ادخل.</p>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* 2 · Inside. A quick word on who we are, then straight to the work. */
const pillars = [
  { title: "استراتيجية العلامة", text: "نحدد أين تقف علامتك، ولماذا يختارها الناس دون غيرها." },
  { title: "إدارة العلامة", text: "نرافقها بعد الإطلاق: أنظمة، وحوكمة، واتساق في كل نقطة تواصل." },
  { title: "تصميم العلامة", text: "نصنع الاسم والهوية والتجربة التي تجعلها تُعرف من أول نظرة." },
];

export function Inside() {
  return (
    <section data-tone="dark" className="relative overflow-hidden bg-[#0b0a09] px-6 pt-32 pb-28 text-[#f3f1ec] md:pt-44 md:pb-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70svh] bg-[radial-gradient(50%_60%_at_50%_0%,rgba(233,190,120,.16),transparent_70%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl text-center">
        <p className="text-[clamp(2.4rem,7vw,6.5rem)] leading-tight font-semibold" data-reveal>
          هنا تولد العلامات.
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-[clamp(1.1rem,1.7vw,1.4rem)] leading-9 text-[#cfc9be]" data-reveal data-delay="0.12">
          توسّم بيت سعودي لاستراتيجية العلامات التجارية وإدارتها وتصميمها. نعمل مع الجهات التي تريد أن تكون الأولى في مكانها، لا واحدة من كثيرين.
        </p>
      </div>
      <div className="relative mx-auto mt-20 grid max-w-6xl gap-3 md:grid-cols-3">
        {pillars.map((p, i) => (
          <div key={p.title} className="rounded-[28px] bg-[#161513] p-8 text-right md:p-10" data-reveal data-delay={i * 0.08}>
            <p className="text-sm text-[#a8a39a]">{(i + 1).toLocaleString("ar-SA")}</p>
            <p className="mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold">{p.title}</p>
            <p className="mt-3 leading-8 text-[#a8a39a]">{p.text}</p>
          </div>
        ))}
      </div>
      <div className="relative mt-20 text-center">
        <a href="#treasures" className="text-[#7cc4a6] hover:underline">
          شاهد أعمالنا ↓
        </a>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-8 text-center opacity-60">
        <Inscription text="هنا تولد العلامات توسم كهف الابداع" repeat={3} className="!text-[#f3f1ec]/25 ![text-shadow:0_-1px_0_rgba(0,0,0,.8),0_1px_0_rgba(255,255,255,.06)]" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3 · A treasure in the dark: one project per screen, lit like a torch finds it. */
export function Treasure({ href, src, sector, name, line }: { href: string; src: string; sector: string; name: string; line: string }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    gsap.fromTo(
      el.querySelector(".tr-light"),
      { filter: "brightness(0.25)", scale: 1.06 },
      { filter: "brightness(1)", scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "center 55%", scrub: true } },
    );
  });
  return (
    <section ref={ref} data-tone="dark" className="relative bg-[#0b0a09] px-6 pt-24 pb-28 text-center text-[#f3f1ec] md:pt-32 md:pb-36">
      <p className="text-sm text-[#a8a39a]" data-reveal>
        {sector}
      </p>
      <h2 className="mt-3 text-[clamp(2.8rem,8vw,7.5rem)] leading-[1.15] font-semibold" data-reveal>
        {name}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-[clamp(1.1rem,1.8vw,1.5rem)] text-[#cfc9be]" data-reveal data-delay="0.1">
        {line}
      </p>
      <Link href={href} className="mt-6 inline-block text-[1.05rem] text-[#7cc4a6] hover:underline" data-reveal data-delay="0.15">
        ادخل المشروع ←
      </Link>
      <Link href={href} className="tr-light relative mx-auto mt-12 block aspect-[4/5] w-full max-w-[min(92vw,62svh)] md:aspect-[5/4] md:max-w-[min(80vw,110svh)]" aria-label={`${name} — ${line}`}>
        <Image src={src} alt="" fill sizes="(min-width:768px) 80vw, 92vw" className="object-cover [mask-image:radial-gradient(80%_75%_at_50%_45%,black_45%,transparent_95%)]" />
      </Link>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4 · Back out into the light: the daylight in the cave mouth grows until it is all there is. */
export function Exit() {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const opening = () => {
      const w = el.clientWidth, h = window.innerHeight;
      const mw = Math.min(w * (w < 700 ? 0.46 : 0.18), h * 0.28);
      const mh = h * 0.42;
      const side = (w - mw) / 2;
      const top = (h - mh) / 2;
      return `inset(${top}px ${side}px ${top}px ${side}px round ${mw / 2}px ${mw / 2}px 0px 0px)`;
    };
    const tl = scrub(el, 0.4);
    tl.eventCallback("onUpdate", () => setTone(tl.progress() < 0.6));
    tl
      .fromTo(".ex-light", { clipPath: opening }, { clipPath: "inset(0px 0px 0px 0px round 0px 0px 0px 0px)", duration: 1, ease: "power2.in" }, 0)
      .to(".ex-q", { opacity: 0, duration: 0.3 }, 0.35)
      .fromTo(".ex-cta", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25 }, 0.75);
  });
  return (
    <Stage sceneRef={ref} length={2.2} label="الخروج إلى النور" className="bg-[#0b0a09]" stageClassName="grid place-items-center">
      <p className="ex-q absolute top-[16svh] w-full text-center text-[clamp(2.2rem,6vw,5.5rem)] font-semibold text-[#f3f1ec]">عندك فكرة؟</p>
      <div className="ex-light absolute inset-0 bg-bg" style={{ clipPath: "inset(29% 41% 29% 41% round 999px 999px 0px 0px)" }} />
      <div className="ex-cta relative px-6 text-center text-ink opacity-0">
        <p className="text-[clamp(2.4rem,7vw,6rem)] leading-tight font-semibold">لنُخرجها إلى النور.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn">
            ابدأ مشروعك
          </Link>
          <Link href="/work" className="btn btn-ghost">
            كل الأعمال
          </Link>
        </div>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* What we make, inside the cave: six chapters, big words, nothing else. */
export function Crafts({ items }: { items: { slug: string; name: string; line: string }[] }) {
  return (
    <section id="programs" data-tone="dark" className="scroll-mt-16 bg-[#0b0a09] px-6 py-28 text-[#f3f1ec] md:py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-[clamp(2.4rem,6vw,5.5rem)] leading-tight font-semibold" data-reveal>
          ماذا نصنع في الكهف.
        </h2>
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-[28px] bg-[#161513] p-8 transition-colors hover:bg-[#1d1b18] md:p-10" data-reveal>
              <p className="text-[clamp(1.8rem,3vw,2.6rem)] font-semibold">{s.name}</p>
              <p className="mt-2 text-[#a8a39a]">{s.line}</p>
              <p className="mt-10 text-[#7cc4a6] group-hover:underline">اعرف أكثر ←</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* All the other work, as a quiet row of lit niches. */
export function Niches({ items }: { items: { href: string; src: string; name: string }[] }) {
  return (
    <section data-tone="dark" className="bg-[#0b0a09] px-6 pb-28 text-[#f3f1ec] md:pb-40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="group block" data-reveal>
            <div className="arch relative aspect-[3/4] overflow-hidden bg-[#161513]">
              <Image src={it.src} alt="" fill sizes="(min-width:768px) 24vw, 46vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100" />
            </div>
            <p className="mt-4 text-center text-lg">{it.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
