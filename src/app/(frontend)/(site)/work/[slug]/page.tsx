import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { World } from "@/components/story/worlds";
import { WorldTheme } from "@/components/story/WorldTheme";
import { worldFonts } from "@/lib/worldFonts";
import { img } from "@/lib/projects";
import { getProjects } from "@/lib/cms";
import { StoryBlocks } from "@/components/story/Blocks";
import { LivePreview } from "@/components/story/LivePreview";

/** Draft mode exists only on the server-hosted site (the admin's live preview), never in the static copy. */
const previewing = async () => {
  if (process.env.PAGES_BASE_PATH) return false;
  const { draftMode } = await import("next/headers");
  return (await draftMode()).isEnabled;
};

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

const find = async (slug: string) => {
  const all = await getProjects(await previewing());
  return { all, p: all.find((x) => x.slug === slug) };
};

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { p } = await find((await params).slug);
  return p ? { title: `${p.nameAr} — ${p.title}`, description: p.lead } : {};
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const draft = await previewing();
  const { all, p } = await find(slug);
  if (!p) notFound();
  const next = all[(all.indexOf(p) + 1) % all.length];
  const ink = p.ink === "light" ? "#f1ebe1" : "#1e1e1c";

  return (
    <article className={`relative ${worldFonts[p.slug] ?? ""}`} style={{ background: p.tone, color: ink }}>
      <WorldTheme bg={p.tone} ink={ink} />
      {draft && <LivePreview serverURL={process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3210"} />}
      {/* A story built in the CMS wins; otherwise the world's hand-made script */}
      {p.story ? <StoryBlocks blocks={p.story} p={p} cover={p.cover} /> : <World p={p} />}

      {/* Leaving this world: the next one, quietly, in its own colour */}
      <Link
        href={`/work/${next.slug}`}
        className={`group block ${worldFonts[next.slug] ?? ""}`}
        style={{ background: next.tone, color: next.ink === "light" ? "#e7e3de" : "#1e1e1c" }}
      >
        <div className="flex flex-col items-center px-6 py-24 text-center md:py-32">
          <p className="info opacity-70">العالم التالي</p>
          <div className="arch relative mt-10 aspect-[3/4] w-[min(60vw,300px)] overflow-hidden">
            <Image src={next.cover ?? img(next.slug, next.slug === "mh" ? 14 : 1)} alt="" fill sizes="300px" className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]" />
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
