"use client";

/**
 * Opening showreel. Our work plays as a quick montage inside the cave arch;
 * as you scroll, the arch opens until the reel fills the screen.
 */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Stage, scrub, useScene, useSceneRef } from "@/components/story/engine";
import { Inscription } from "@/components/Inscription";

type Shot = { src: string; slug: string; name: string };

export function Reel({ shots }: { shots: Shot[] }) {
  const ref = useSceneRef();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % shots.length), 1500);
    return () => clearInterval(t);
  }, [playing, shots.length]);

  useScene(ref, (el) => {
    const stage = el.querySelector<HTMLElement>(".reel-stage")!;
    const arch = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      const aw = Math.min(w * (w < 700 ? 0.78 : 0.34), h * 0.46);
      const ah = h * (w < 700 ? 0.5 : 0.58);
      const side = (w - aw) / 2;
      return `inset(${h - ah}px ${side}px 0px ${side}px round ${aw / 2}px ${aw / 2}px 0px 0px)`;
    };
    scrub(el, 0.5)
      .fromTo(".reel-window", { clipPath: arch }, { clipPath: "inset(0px 0px 0px 0px round 0px 0px 0px 0px)", duration: 1 }, 0)
      .to(".reel-intro", { opacity: 0, y: -60, duration: 0.45 }, 0)
      .fromTo(".reel-caption", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25 }, 0.7);
  });

  const s = shots[i];
  return (
    <Stage sceneRef={ref} length={2.6} label="شوريل أعمال توسّم" stageClassName="reel-stage">
      {/* Statement, carved above the arch */}
      <div className="reel-intro wrap absolute inset-x-0 top-[13svh] text-center">
        <p className="small-label">توسّم · وكالة سعودية للاستراتيجية والهوية</p>
        <h1 className="statement mx-auto mt-4">
          نرى ما لا يُرى،
          <br />
          ونصنع ما لا يُنسى.
        </h1>
      </div>

      {/* The cave arch: a window onto the work */}
      <div className="reel-window absolute inset-0 overflow-hidden bg-black" style={{ clipPath: "inset(42% 33% 0% 33% round 999px 999px 0px 0px)" }}>
        {shots.map((sh, k) => (
          <Image
            key={sh.src}
            src={sh.src}
            alt=""
            fill
            priority={k < 2}
            sizes="100vw"
            className={`object-cover ${k === i ? "reel-on" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" aria-hidden="true" />

        <div className="reel-caption wrap absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-16 text-white">
          <div>
            <p className="text-sm opacity-75">شوريل ٢٠٢٦</p>
            <Link href={`/work/${s.slug}`} className="statement-sm mt-1 block hover:opacity-80">
              {s.name}
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              className="rounded-full border border-white/40 px-4 py-2 text-sm transition-colors hover:bg-white/15"
              aria-pressed={!playing}
            >
              {playing ? "إيقاف" : "تشغيل"}
            </button>
            <Link href="#work" className="rounded-full bg-white px-5 py-2 text-sm text-black transition-opacity hover:opacity-85">
              كل الأعمال
            </Link>
          </div>
        </div>
      </div>

      {/* Frieze: the name, inscribed in the old script of AlUla */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 overflow-hidden text-center text-[0.95rem] mix-blend-difference">
        <Inscription text="توسم نرى ما لا يرى ونصنع ما لا ينسى" repeat={3} className="!text-white/45 ![text-shadow:none]" />
      </div>
    </Stage>
  );
}
