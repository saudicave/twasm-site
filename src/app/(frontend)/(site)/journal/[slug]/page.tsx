import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { img } from "@/lib/projects";
import { getArticles, getProjects } from "@/lib/cms";
import { ReadingLight } from "@/components/ReadingLight";

export async function generateStaticParams() {
  return (await getArticles()).map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const j = (await getArticles()).find((x) => x.slug === slug);
  return j ? { title: j.title, description: j.body } : {};
}

const ar = (n: number) => n.toLocaleString("ar-SA");

export default async function Article({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const [journal, projects] = await Promise.all([getArticles(), getProjects()]);
  const j = journal.find((x) => x.slug === slug);
  if (!j) notFound();
  const project = projects.find((p) => p.name === j.project);
  const next = journal[(journal.indexOf(j) + 1) % journal.length];
  const [p1, p2, ...after] = j.paragraphs;

  return (
    <article>
      <ReadingLight />
      <header className="wrap pt-28 pb-12 text-center md:pt-36 md:pb-16">
        <p className="rise small-label">
          {j.tag} · {ar(j.read)} دقائق قراءة
        </p>
        <h1 className="rise statement mx-auto mt-5 max-w-[18ch]" style={{ ["--d" as string]: "0.08s" }}>
          {j.title}
        </h1>
      </header>

      {/* Cover: the cave arch opens onto the work */}
      <div className="rise wrap" style={{ ["--d" as string]: "0.22s" }}>
        <div className="arch relative mx-auto aspect-[4/5] max-h-[86svh] w-full max-w-3xl overflow-hidden bg-soft md:aspect-[5/4]">
          <Image src={j.image} alt="" fill priority sizes="(min-width:768px) 760px, 92vw" className="object-cover" />
        </div>
      </div>

      <div className="wrap mx-auto max-w-[44rem] py-16 md:py-24">
        <p className="statement-sm">{j.body}</p>
        <p className="mt-10 text-[1.22rem] leading-[1.95]">{p1}</p>
        <p className="mt-6 text-[1.22rem] leading-[1.95]">{p2}</p>
      </div>

      {/* Pull quote */}
      <blockquote className="border-y border-line bg-soft py-16 md:py-24">
        <p className="wrap statement mx-auto max-w-[20ch] text-center">«{j.quote}»</p>
      </blockquote>

      {/* Images fill the page */}
      <div className="grid gap-2 py-2 md:grid-cols-3">
        {j.images.map((src) => (
          <div key={src} className="relative aspect-[4/5] overflow-hidden" data-reveal>
            <Image src={src} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>

      <div className="wrap mx-auto max-w-[44rem] py-16 md:py-24">
        {after.map((para) => (
          <p key={para.slice(0, 20)} className="mt-6 text-[1.22rem] leading-[1.95] first:mt-0">
            {para}
          </p>
        ))}
        <p className="mt-10 border-s-2 border-accent ps-5 leading-8 text-mute">{j.note}</p>
      </div>

      {project && (
        <Link href={`/work/${project.slug}`} className="group relative block h-[70svh] min-h-[420px] overflow-hidden" style={{ background: project.tone }}>
          <Image src={project.cover ?? img(project.slug, 1)} alt={`${project.nameAr} — ${project.discipline}`} fill sizes="100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="wrap absolute inset-x-0 bottom-0 pb-12 text-white">
            <p className="text-sm opacity-75">المشروع وراء المقال</p>
            <p className="statement-sm mt-2">{project.nameAr}</p>
          </div>
        </Link>
      )}

      <Link href={`/journal/${next.slug}`} className="group block border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-16 md:py-20">
          <div>
            <p className="small-label">المقال التالي</p>
            <p className="statement-sm mt-2 max-w-[24ch]">{next.title}</p>
          </div>
          <span className="grid h-14 w-14 place-items-center rounded-full border border-line text-xl transition-transform group-hover:-translate-x-2">←</span>
        </div>
      </Link>
    </article>
  );
}
