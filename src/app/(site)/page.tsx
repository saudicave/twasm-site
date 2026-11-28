"use client";

import { Entrance, Inside, Treasure, Niches, Crafts, Exit, useHeaderTone } from "@/components/cave/Cave";
import { projects, img } from "@/lib/projects";
import { services } from "@/lib/services";

/* Home: a walk through the cave of creativity. Apple's simplicity — one idea per
   screen, few words, big type — and Twasm's soul: the cave, its light, its marks.
   The cinema of each project lives on that project's own page. */

const treasures = ["mh", "caracal", "urwa", "wahed"];

export default function Home() {
  useHeaderTone();
  const lit = treasures.map((slug) => projects.find((p) => p.slug === slug)!);
  const others = projects.filter((p) => !treasures.includes(p.slug));

  return (
    <>
      <Entrance />
      <Inside />
      <div id="treasures" className="scroll-mt-16" />
      {lit.map((p) => (
        <Treasure key={p.slug} href={`/work/${p.slug}`} src={img(p.slug, p.slug === "mh" ? 14 : 1)} sector={p.client} name={p.nameAr} line={p.lead} />
      ))}
      <Niches items={others.map((p) => ({ href: `/work/${p.slug}`, src: img(p.slug, 1), name: p.nameAr }))} />
      <Crafts items={services} />
      <Exit />
    </>
  );
}
