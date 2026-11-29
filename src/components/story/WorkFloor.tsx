"use client";

/**
 * The works as the floor of the cave: each project is one arch standing on a light floor.
 * Light comes from the upper right, passes through the arch and casts the arch's own shape
 * onto the floor, toward the lower left, in the project's colour. As you scroll past,
 * the light rises and the coloured patch grows. No colour blocks: colour is only light.
 */

import Image from "next/image";
import Link from "next/link";
import { ArchDoor } from "./ArchDoor";
import { gsap, useScene, useSceneRef } from "./engine";

export type FloorItem = { slug: string; src: string; focus?: string; tone: string; trait: string; name: string; sector: string; lead: string };

function Arch({ item, i }: { item: FloorItem; i: number }) {
  const ref = useSceneRef();
  useScene(ref, (el) => {
    const trigger = { trigger: el, start: "top 80%", end: "center 40%", scrub: true };
    gsap.fromTo(el.querySelector(".spill"), { scaleY: 0.16, opacity: 0.12 }, { scaleY: 0.4, opacity: 0.42, ease: "none", scrollTrigger: trigger });
    gsap.fromTo(el.querySelector(".lift"), { opacity: 0.5 }, { opacity: 0, ease: "none", scrollTrigger: trigger });
  });
  const flip = i % 2 === 1;
  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center px-6 py-24 md:px-[8vw]">
      <Link href={`/work/${item.slug}`} className={`group grid w-full items-end gap-10 md:grid-cols-2 md:gap-20 ${flip ? "md:[direction:ltr]" : ""}`}>
        <div className="relative mx-auto w-[min(78vw,420px)] md:[direction:rtl]">
          {/* The arch's shape cast on the floor, in the project's colour */}
          <div
            className="pointer-events-none absolute top-full left-1/2 aspect-[3/4] w-full"
            style={{ transform: "translateX(-78%) skewX(38deg)", transformOrigin: "top", filter: "blur(30px)", mixBlendMode: "multiply" }}
            aria-hidden="true"
          >
            <div className="spill h-full w-full origin-top" style={{ background: item.tone, borderRadius: "999px 999px 0 0" }} />
          </div>
          <ArchDoor slug={item.slug}>
            <div className="arch relative aspect-[3/4] w-full overflow-hidden bg-soft">
              <Image
                src={item.src}
                alt={`${item.name}: ${item.trait}`}
                fill
                sizes="(min-width:768px) 420px, 78vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
                style={{ objectPosition: item.focus ?? "50% 50%" }}
              />
              {/* Shade on the side away from the opening, lifting as the light comes in */}
              <div className="lift pointer-events-none absolute inset-0" style={{ background: "linear-gradient(45deg, rgba(20,19,18,.75), transparent 60%)" }} aria-hidden="true" />
            </div>
          </ArchDoor>
        </div>
        <div className="md:[direction:rtl]" data-reveal>
          <p className="text-[clamp(3rem,7vw,6.5rem)] leading-[1.05] font-extralight">{item.trait}</p>
          <p className="info mt-4">
            <span className="underline decoration-1 underline-offset-[0.45em]">{item.name}</span>
            <span className="text-mute"> · {item.sector}</span>
          </p>
          <p className="info mt-1 max-w-md text-mute">{item.lead}</p>
        </div>
      </Link>
    </section>
  );
}

export function WorkFloor({ items }: { items: FloorItem[] }) {
  return (
    <>
      {items.map((item, i) => (
        <Arch key={item.slug} item={item} i={i} />
      ))}
    </>
  );
}
