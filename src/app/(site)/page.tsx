"use client";

import { Entrance, Inside, Work, More, Crafts, Exit, useHeaderTone, type WorkProps } from "@/components/cave/Cave";
import { projects, img } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { services } from "@/lib/services";

/* Home: a quiet walk through the cave of creativity.
   Each work shows its signature image, never the same cover used everywhere. */

const looks: Record<string, Pick<WorkProps, "src" | "shape" | "side">> = {
  mh: { src: asset("/world/mh/mh-curtain.webp"), shape: "wide", side: "start" },
  caracal: { src: asset("/world/caracal/illustration-22-leap.webp"), shape: "tall", side: "end" },
  urwa: { src: img("urwa", 12), shape: "tall", side: "start" },
  wahed: { src: img("wahed", 1), shape: "wide", side: "end" },
};

export default function Home() {
  useHeaderTone();
  const works = Object.keys(looks).map((slug) => projects.find((p) => p.slug === slug)!);

  return (
    <>
      <Entrance />
      <Inside />
      {works.map((p) => (
        <Work key={p.slug} href={`/work/${p.slug}`} {...looks[p.slug]} trait={p.sima[0]} name={p.nameAr} sector={p.client} line={p.lead} accent={p.palette[3]?.[0] ?? "#d7ccb8"} />
      ))}
      <More />
      <Crafts items={services} />
      <Exit />
    </>
  );
}
