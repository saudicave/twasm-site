import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { World } from "@/components/story/worlds";
import { WorldTheme } from "@/components/story/WorldTheme";
import { worldFonts } from "@/lib/worldFonts";
import { projects, getProject, img } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.nameAr} — ${p.title}`, description: p.lead } : {};
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const ink = p.ink === "light" ? "#f1ebe1" : "#1e1e1c";

  return (
    <article className={`relative ${worldFonts[p.slug] ?? ""}`} style={{ background: p.tone, color: ink }}>
      <WorldTheme bg={p.tone} ink={ink} />
      <World p={p} />

      {/* Leaving this world: the next one, quietly, in its own colour */}
      <Link
        href={`/work/${next.slug}`}
        className={`group block ${worldFonts[next.slug] ?? ""}`}
        style={{ background: next.tone, color: next.ink === "light" ? "#e7e3de" : "#1e1e1c" }}
      >
        <div className="flex flex-col items-center px-6 py-24 text-center md:py-32">
          <p className="info opacity-70">العالم التالي</p>
          <div className="arch relative mt-10 aspect-[3/4] w-[min(60vw,300px)] overflow-hidden">
            <Image src={img(next.slug, next.slug === "mh" ? 14 : 1)} alt="" fill sizes="300px" className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]" />
          </div>
          <p className="trait mt-2">{next.sima[0]}</p>
          <p className="info opacity-80">
            {next.nameAr} · {next.client}
          </p>
        </div>
      </Link>
    </article>
  );
}
