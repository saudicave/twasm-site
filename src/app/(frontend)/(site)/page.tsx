import { Entrance, Inside, Work, More, Crafts, Exit, HeaderTone, type WorkProps } from "@/components/cave/Cave";
import { img } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { ArchLoader } from "@/components/cave/ArchLoader";
import { getProjects, getServices } from "@/lib/cms";

/* Home: a quiet walk through the cave of creativity.
   The works shown are the ones marked "featured" in the CMS, in their CMS order.
   Each built-in work keeps its signature image; a new one uses its CMS cover. */

const looks: Record<string, Pick<WorkProps, "src" | "shape" | "side">> = {
  mh: { src: asset("/world/mh/mh-curtain.webp"), shape: "wide", side: "start" },
  caracal: { src: asset("/world/caracal/illustration-22-leap.webp"), shape: "tall", side: "end" },
  urwa: { src: img("urwa", 12), shape: "tall", side: "start" },
  wahed: { src: img("wahed", 1), shape: "wide", side: "end" },
};

export default async function Home() {
  const [projects, services] = await Promise.all([getProjects(), getServices()]);
  const works = projects.filter((p) => p.featured);

  return (
    <>
      <ArchLoader />
      <HeaderTone />
      <Entrance />
      <Inside />
      {works.map((p, i) => {
        const look = looks[p.slug] ?? {
          src: p.cover ?? img(p.slug, 1),
          shape: i % 2 ? "tall" : "wide",
          side: i % 2 ? "end" : "start",
        };
        return (
          <Work
            key={p.slug}
            href={`/work/${p.slug}`}
            {...look}
            trait={p.sima[0]}
            name={p.nameAr}
            sector={p.client}
            line={p.lead}
            accent={p.palette[3]?.[0] ?? p.palette[0]?.[0] ?? "#d7ccb8"}
          />
        );
      })}
      <More />
      <Crafts items={services} />
      <Exit />
    </>
  );
}
