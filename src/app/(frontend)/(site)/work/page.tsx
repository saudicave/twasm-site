import type { Metadata } from "next";
import { img } from "@/lib/projects";
import { getProjects } from "@/lib/cms";
import { WorkFloor } from "@/components/story/WorkFloor";

export const metadata: Metadata = { title: "الأعمال", description: "كل مشروع عالم، وكل عالم بدأ بسِمة." };

// The order comes from the CMS (the "order" field), so the studio arranges this page.
export default async function WorkIndex() {
  const list = await getProjects();
  return (
    <>
      <header className="px-6 pt-36 pb-6 md:px-[8vw] md:pt-44">
        <h1 className="say rise">الأعمال</h1>
        <p className="info rise mt-3 max-w-xl text-mute" style={{ ["--d" as string]: "0.08s" }}>
          كل مشروع عالم، وكل عالم بدأ بسِمة قرأناها فيه.
        </p>
      </header>
      <WorkFloor
        items={list.map((p) => ({
          slug: p.slug,
          src: p.cover ?? img(p.slug, p.slug === "mh" ? 14 : 1),
          focus: p.focus,
          tone: p.tone,
          trait: p.sima[0],
          name: p.nameAr,
          sector: p.client,
          lead: p.lead,
        }))}
      />
    </>
  );
}
