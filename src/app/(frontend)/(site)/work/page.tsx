import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { img } from "@/lib/projects";
import { getProjects } from "@/lib/cms";
import { ArchDoor } from "@/components/story/ArchDoor";

export const metadata: Metadata = { title: "الأعمال", description: "كل مشروع عالم، وكل عالم بدأ بسِمة." };

// The order comes from the CMS (the "order" field), so the studio arranges this page.
export default async function WorkIndex() {
  const list = await getProjects();
  return (
    <>
      <header className="px-6 pt-32 pb-16 md:px-[8vw] md:pt-40 md:pb-24">
        <h1 className="say rise">الأعمال</h1>
        <p className="info rise mt-3 max-w-xl text-mute" style={{ ["--d" as string]: "0.08s" }}>
          كل مشروع عالم، وكل عالم بدأ بسِمة قرأناها فيه.
        </p>
      </header>

      {list.map((p, i) => {
        const light = p.ink === "light";
        const flip = i % 2 === 1;
        return (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="group block"
            style={{ background: p.tone, color: light ? "#e7e3de" : "#1e1e1c" }}
          >
            <div className={`flex min-h-[92svh] flex-col justify-center gap-10 px-6 py-20 md:items-end md:gap-16 md:px-[8vw] ${flip ? "md:flex-row-reverse" : "md:flex-row"}`}>
              <ArchDoor slug={p.slug}>
              <div className="arch relative aspect-[3/4] w-full shrink-0 overflow-hidden md:w-[min(34vw,560px)]" data-reveal>
                <Image src={p.cover ?? img(p.slug, p.slug === "mh" ? 14 : 1)} alt={`${p.nameAr} — ${p.discipline}`} fill sizes="(min-width:768px) 34vw, 92vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]" />
              </div>
              </ArchDoor>
              <div data-reveal>
                <p className="trait">{p.sima[0]}</p>
                <p className="info mt-3">
                  <span className="underline decoration-1 underline-offset-[0.45em] opacity-95">{p.nameAr}</span>
                  <span className="opacity-70"> · {p.client}</span>
                </p>
                <p className="info mt-1 max-w-md opacity-75">{p.lead}</p>
              </div>
            </div>
          </Link>
        );
      })}
    </>
  );
}
