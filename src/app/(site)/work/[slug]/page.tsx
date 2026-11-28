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

      {/* Leaving this world: the next one is shown in its own colours */}
      <Link href={`/work/${next.slug}`} className={`relative block ${worldFonts[next.slug] ?? ""}`} style={{ background: next.tone, color: next.ink === "light" ? "#f1ebe1" : "#1e1e1c" }}>
        <div className="wrap grid items-center gap-10 py-24 md:grid-cols-[1.4fr_1fr] md:py-36">
          <div>
            <p className="mb-6 text-sm opacity-70">العالم التالي</p>
            <h2 className="statement font-world">{next.title}</h2>
            <p className="mt-6 opacity-80">
              {next.nameAr} · {next.discipline}
            </p>
          </div>
          <div className="frame zoom aspect-[4/5] w-full md:max-w-sm md:justify-self-end">
            <Image src={img(next.slug, 1)} alt="" fill sizes="(min-width:768px) 28vw, 92vw" />
          </div>
        </div>
      </Link>
    </article>
  );
}
