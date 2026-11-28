"use client";

/**
 * Free scenes of the Story Engine, built in the CMS without code.
 * - FreeScene: layers placed anywhere, each animated on its own slice of the scroll.
 * - FreeLayout: images on a 12-column grid with their own width, offset and depth.
 * - Steps: a sticky picture that changes as each step is read.
 * - Loop: a silent film across the screen or in a frame.
 * - Statement: one sentence said large, with its own entrance.
 * Under reduced motion every scene shows its final, readable state.
 */

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Media, Project as CmsProject } from "@/payload-types";
import { Stage, gsap, scrub, useScene, useSceneRef } from "./engine";
import { Words } from "@/components/Words";

type Story = NonNullable<CmsProject["story"]>[number];
type Of<T extends Story["blockType"]> = Extract<Story, { blockType: T }>;
type Look = { bg?: string | null; ink?: "auto" | "light" | "dark" | null } | undefined;

const media = (m: number | Media | null | undefined) => (m && typeof m === "object" ? m : null);
const src = (m: Media | null) => (m?.url ? m.url.replace(/^https?:\/\/[^/]+/, "") : "");
const isVideo = (m: Media | null) => Boolean(m?.mimeType?.startsWith("video/"));
const shapeClass = { none: "", round: "rounded-[22px]", arch: "arch", circle: "rounded-full" } as const;

/** Scene colours: its own if set, otherwise the project world's. */
function lookStyle(look: Look): CSSProperties {
  const s: CSSProperties = {};
  if (look?.bg) s.background = look.bg;
  if (look?.ink === "light") s.color = "#f1ebe1";
  if (look?.ink === "dark") s.color = "#1e1e1c";
  return s;
}

/** An image or a silent looping video, filling its frame. */
function Visual({ m, fit = "cover", sizes = "100vw", priority = false }: { m: Media | null; fit?: "cover" | "contain"; sizes?: string; priority?: boolean }) {
  if (!m) return null;
  if (isVideo(m)) return <video src={src(m)} className={`h-full w-full object-${fit}`} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />;
  return <Image src={src(m)} alt={m.alt ?? ""} fill sizes={sizes} priority={priority} className={fit === "cover" ? "object-cover" : "object-contain"} />;
}

/* ------------------------------------------------------------------ */
/* Free scene                                                          */
/* ------------------------------------------------------------------ */

type Layer = NonNullable<Of<"freeScene">["layers"]>[number];
type Pose = gsap.TweenVars;

/** Each preset is a pair of poses: where the layer starts and where it ends. */
const presets: Record<string, [Pose, Pose]> = {
  none: [{}, {}],
  rise: [{ yPercent: 0, y: "14vh", opacity: 0 }, { y: 0, opacity: 1 }],
  fade: [{ opacity: 0 }, { opacity: 1 }],
  zoomIn: [{ scale: 0.55, opacity: 0 }, { scale: 1, opacity: 1 }],
  zoomOut: [{ scale: 1.6 }, { scale: 1 }],
  revealUp: [{ clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }],
  revealSide: [{ clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)" }],
  revealCircle: [{ clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)" }],
  blurIn: [{ filter: "blur(24px)", opacity: 0 }, { filter: "blur(0px)", opacity: 1 }],
  spin: [{ rotate: -14, scale: 0.85, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1 }],
  driftRight: [{ x: "-12vw" }, { x: "12vw" }],
  driftLeft: [{ x: "12vw" }, { x: "-12vw" }],
  parallax: [{ y: "18vh" }, { y: "-18vh" }],
  exitUp: [{ y: 0, opacity: 1 }, { y: "-22vh", opacity: 0 }],
  fadeOut: [{ opacity: 1 }, { opacity: 0 }],
};

const exits: Record<string, Pose | undefined> = {
  none: undefined,
  fade: { opacity: 0 },
  up: { y: "-24vh", opacity: 0 },
  through: { scale: 2.2, opacity: 0 },
  blur: { filter: "blur(24px)", opacity: 0 },
  close: { clipPath: "inset(0% 0% 100% 0%)" },
};

const eases = { none: "none", out: "power3.out", in: "power3.in", inOut: "power2.inOut" } as const;

function customPose(p: Layer["from"]): Pose {
  return { x: `${p?.x ?? 0}vw`, y: `${p?.y ?? 0}vh`, scale: p?.scale ?? 1, rotate: p?.rotate ?? 0, opacity: p?.opacity ?? 1, filter: `blur(${p?.blur ?? 0}px)` };
}

export function FreeScene({ b }: { b: Of<"freeScene"> }) {
  const ref = useSceneRef();
  const layers = (b.layers ?? []).filter((l) => (l.kind === "text" ? l.text : l.kind === "color" ? true : media(l.media)));

  useScene(ref, (el) => {
    const tl = scrub(el, 0.6);
    tl.to({}, { duration: 1 }); // the scene always spans the whole scroll
    el.querySelectorAll<HTMLElement>("[data-layer]").forEach((node, i) => {
      const l = layers[i];
      const motion = l.motion ?? "rise";
      if (motion === "none") return;
      const [from, to] = motion === "custom" ? [customPose(l.from), customPose(l.to)] : presets[motion] ?? presets.rise;
      const start = Math.min(100, Math.max(0, l.start ?? 0)) / 100;
      const end = Math.min(100, Math.max(0, l.end ?? 40)) / 100;
      tl.fromTo(node, { ...from }, { ...to, ease: eases[l.ease ?? "out"], duration: Math.max(0.01, end - start), immediateRender: true }, start);
    });
    // Exits run on the layer's outer box, so they combine with the entrance instead of fighting it.
    el.querySelectorAll<HTMLElement>("[data-exit]").forEach((node, i) => {
      const l = layers[i];
      const exit = exits[l.exit ?? "none"];
      if (!exit) return;
      const a = Math.min(100, Math.max(0, l.exitStart ?? 70)) / 100;
      const z = Math.min(100, Math.max(0, l.exitEnd ?? 90)) / 100;
      tl.to(node, { ...exit, ease: "power2.in", duration: Math.max(0.01, z - a) }, a);
    });
  });

  return (
    <Stage sceneRef={ref} length={b.length ?? 3} label={b.label ?? undefined} className="overflow-clip" stageClassName="relative">
      <div className="absolute inset-0" style={lookStyle(b.look)}>
        {layers.map((l, i) => {
          const m = media(l.media);
          const full = l.ratio === "full";
          const ratio = full ? undefined : l.ratio && l.ratio !== "auto" ? l.ratio : m?.width && m?.height ? `${m.width}/${m.height}` : "4/5";
          const box: CSSProperties = full
            ? { inset: 0 }
            : { left: `${l.x ?? 50}%`, top: `${l.y ?? 50}%`, width: `${l.width ?? 40}vw`, translate: "-50% -50%", aspectRatio: l.kind === "text" ? undefined : ratio };
          const shape = shapeClass[l.shape ?? "none"];
          return (
            <div key={l.id ?? i} data-exit className="absolute" style={box}>
              <div data-layer className={`relative h-full w-full overflow-hidden will-change-transform ${l.kind === "text" ? "" : shape}`}>
                {l.kind === "text" ? (
                  <p
                    className={`${l.size ?? "say"} whitespace-pre-line`}
                    style={{ color: l.color ?? undefined, fontWeight: l.weight ? Number(l.weight) : undefined, textAlign: l.align === "start" ? "right" : l.align === "end" ? "left" : "center" }}
                  >
                    {l.text}
                  </p>
                ) : l.kind === "color" ? (
                  <div className="h-full w-full" style={{ background: l.color ?? "currentColor" }} />
                ) : (
                  <Visual m={m} fit={l.fit ?? "cover"} sizes={`${Math.min(100, l.width ?? 40)}vw`} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Free layout                                                         */
/* ------------------------------------------------------------------ */

export function FreeLayout({ b }: { b: Of<"freeLayout"> }) {
  const ref = useRef<HTMLElement>(null);
  const items = (b.items ?? []).filter((it) => media(it.media));
  useScene(ref, (el) => {
    el.querySelectorAll<HTMLElement>("[data-speed]").forEach((node) => {
      const speed = Number(node.dataset.speed);
      if (!speed) return;
      gsap.fromTo(node, { y: `${speed}vh` }, { y: `${-speed}vh`, ease: "none", scrollTrigger: { trigger: node, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });
  return (
    <section ref={ref} className="px-6 py-24 md:px-[8vw] md:py-36" style={lookStyle(b.look)}>
      {b.title && (
        <h2 className="say-sm mb-14 max-w-3xl" data-reveal>
          {b.title}
        </h2>
      )}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
        {items.map((it, i) => {
          const m = media(it.media)!;
          const span = Math.min(12, Math.max(1, it.span ?? 6));
          const col = it.col && it.col > 0 ? Math.min(12 - span + 1, it.col) : undefined;
          const ratio = it.ratio && it.ratio !== "auto" ? it.ratio : m.width && m.height ? `${m.width}/${m.height}` : "4/5";
          return (
            <figure
              key={it.id ?? i}
              className="md:[grid-column:var(--gc)] md:[margin-top:var(--mt)]"
              style={{ ["--gc" as string]: col ? `${col} / span ${span}` : `span ${span}`, ["--mt" as string]: `${it.offset ?? 0}vh` }}
              data-reveal
            >
              <div data-speed={it.speed ?? 0} className={`relative w-full overflow-hidden ${shapeClass[it.shape ?? "none"]}`} style={{ aspectRatio: ratio }}>
                <Visual m={m} sizes={`(min-width:768px) ${Math.round((span / 12) * 84)}vw, 92vw`} />
              </div>
              {it.caption && <figcaption className="info mt-3 opacity-70">{it.caption}</figcaption>}
            </figure>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Steps beside a sticky picture                                       */
/* ------------------------------------------------------------------ */

export function Steps({ b }: { b: Of<"steps"> }) {
  const steps = (b.steps ?? []).filter((s) => media(s.media));
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, [steps.length]);

  return (
    <section className="px-6 py-24 md:px-[8vw] md:py-32" style={lookStyle(b.look)}>
      {b.title && (
        <h2 className="say-sm mb-12 max-w-3xl" data-reveal>
          {b.title}
        </h2>
      )}
      <div className={`flex flex-col gap-10 md:gap-16 ${b.side === "start" ? "md:flex-row" : "md:flex-row-reverse"}`}>
        <div className="top-0 md:sticky md:flex md:h-[100svh] md:w-1/2 md:items-center">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px]">
            {steps.map((s, i) => (
              <div key={s.id ?? i} className="absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-out" style={{ opacity: i === active ? 1 : 0, transform: i === active ? "scale(1)" : "scale(1.04)" }}>
                <Visual m={media(s.media)} sizes="(min-width:768px) 42vw, 92vw" />
              </div>
            ))}
          </div>
        </div>
        <ol className="md:w-1/2">
          {steps.map((s, i) => (
            <li
              key={s.id ?? i}
              ref={(n) => {
                refs.current[i] = n;
              }}
              data-i={i}
              className="flex min-h-[70svh] flex-col justify-center transition-opacity duration-500"
              style={{ opacity: i === active ? 1 : 0.35 }}
            >
              <p className="info opacity-60">{(i + 1).toLocaleString("ar-SA")}</p>
              <h3 className="say-sm mt-1">{s.title}</h3>
              {s.text && <p className="info mt-3 max-w-md whitespace-pre-line opacity-80">{s.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Loop and Statement                                                  */
/* ------------------------------------------------------------------ */

export function Loop({ b }: { b: Of<"loop"> }) {
  const v = media(b.video);
  const poster = src(media(b.poster));
  if (!v) return null;
  const film = <video src={src(v)} poster={poster || undefined} className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" />;
  return b.mode === "framed" ? (
    <section className="px-6 py-24 md:px-[8vw] md:py-32" style={lookStyle(b.look)}>
      <div className="aspect-video w-full overflow-hidden rounded-[22px]" data-reveal>
        {film}
      </div>
      {b.caption && <p className="info mt-4 opacity-70">{b.caption}</p>}
    </section>
  ) : (
    <section style={lookStyle(b.look)}>
      <div className="h-[100svh] w-full overflow-hidden">{film}</div>
      {b.caption && <p className="info px-6 pt-4 pb-10 opacity-70 md:px-[8vw]">{b.caption}</p>}
    </section>
  );
}

export function Statement({ b }: { b: Of<"statement"> }) {
  const ref = useRef<HTMLElement>(null);
  const effect = b.effect ?? "words";
  useScene(ref, (el) => {
    const t = el.querySelector<HTMLElement>("[data-st]");
    if (!t) return;
    const trigger = { trigger: el, start: "top 75%", end: "center 45%", scrub: true };
    if (effect === "light") {
      // A band of light passes across the sentence as it scrolls by.
      gsap.fromTo(t, { backgroundPosition: "120% 0" }, { backgroundPosition: "-20% 0", ease: "none", scrollTrigger: trigger });
    } else if (effect === "blur") {
      gsap.fromTo(t, { filter: "blur(18px)", opacity: 0.2 }, { filter: "blur(0px)", opacity: 1, ease: "none", scrollTrigger: trigger });
    }
  });
  const style: CSSProperties = { fontWeight: b.weight ? Number(b.weight) : undefined };
  if (effect === "light") {
    Object.assign(style, {
      backgroundImage: "linear-gradient(100deg, currentColor 40%, rgba(255,226,186,1) 50%, currentColor 60%)",
      backgroundSize: "250% 100%",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
    });
  }
  const size = b.size ?? "say";
  let content: ReactNode = b.text;
  if (effect === "words") content = <Words text={b.text} />;
  return (
    <section ref={ref} className={`px-6 py-28 md:px-[8vw] md:py-44 ${b.align === "center" ? "text-center" : ""}`} style={lookStyle(b.look)}>
      <p data-st className={`${size} ${b.align === "center" ? "mx-auto" : ""} max-w-[22ch] whitespace-pre-line`} style={style}>
        {content}
      </p>
      {b.note && <p className="info mt-6 opacity-70">{b.note}</p>}
    </section>
  );
}
