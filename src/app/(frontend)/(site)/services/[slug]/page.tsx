import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { img } from "@/lib/projects";
import { getServices, getProjects } from "@/lib/cms";
import { ArchDoor } from "@/components/story/ArchDoor";
import { HeaderTone } from "@/components/cave/Cave";
import { LitSentence } from "@/components/LitSentence";

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  return s ? { title: `${s.name} — ${s.line}`, description: s.intro } : {};
}

/* A service chapter: no boxes. Large Plex lines, quiet Plex text, the work in its own colour. */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [services, projects] = await Promise.all([getServices(), getProjects()]);
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const next = services[(services.indexOf(s) + 1) % services.length];
  const getProject = (w: string) => projects.find((p) => p.slug === w);

  return (
    <article>
      <HeaderTone />
      {/* A service is told as a path from the dark to full light: reading, then form. */}
      <header data-tone="dark" className="cave flex flex-col gap-12 px-6 pt-32 pb-20 md:flex-row md:items-end md:gap-16 md:px-[8vw] md:pt-40 md:pb-28">
        <div className="flex-1">
          <p className="info rise cave-mute">الخدمات</p>
          <h1 className="say rise mt-2" style={{ ["--d" as string]: "0.06s" }}>
            {s.name}
          </h1>
          <p className="say-sm rise cave-mute" style={{ ["--d" as string]: "0.12s" }}>
            {s.line}
          </p>
          <p className="info rise mt-8 max-w-xl" style={{ ["--d" as string]: "0.18s" }}>
            {s.intro}
          </p>
        </div>
        <div className="rise arch relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#2a2825] md:w-[min(30vw,460px)]" style={{ ["--d" as string]: "0.2s" }}>
          <Image src={s.coverUrl ?? (s.cover ? img(s.cover[0], s.cover[1]) : img(s.work[0] ?? "mh", 1))} alt="" fill priority sizes="(min-width:768px) 30vw, 92vw" className="object-cover" />
        </div>
      </header>

      <section data-tone="dark" className="bg-[#2a2825] px-6 py-24 text-[#e7e3de] md:px-[8vw] md:py-32">
        <h2 className="info text-[#b7b3ac]">متى تحتاجه</h2>
        <ul className="mt-6 space-y-4">
          {s.signals.map((sig) => (
            <li key={sig} className="say-sm max-w-4xl" data-reveal>
              {sig}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#e7e3de] px-6 py-24 text-[#1e1e1c] md:px-[8vw] md:py-32">
        <h2 className="info opacity-70">كيف نشتغل</h2>
        {/* One sentence, read from the right and lit word by word; the detail of each step sits quietly below */}
        <LitSentence words={s.steps.map((st, i) => (i === 0 ? `${st.title}،` : i === s.steps.length - 1 ? `ثم ${st.title}.` : `ثم ${st.title}،`))} className="say mt-6 max-w-[22ch]" />
        <dl className="mt-14 grid max-w-4xl gap-x-16 gap-y-6 md:grid-cols-2">
          {s.steps.map((st) => (
            <div key={st.title} data-reveal>
              <dt className="inline font-semibold">{st.title}: </dt>
              <dd className="info inline opacity-75">{st.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">ما تستلمه</h2>
        <p className="mt-6 max-w-5xl text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.5] font-extralight" data-reveal>
          {s.deliverables.map((d, i) => (
            <span key={d.title}>
              {d.title}
              {i < s.deliverables.length - 1 && <span className="text-[var(--accent)]"> · </span>}
            </span>
          ))}
        </p>
      </section>

      {/* Work from this chapter: a quiet row of arches, names only */}
      {s.work.some((w) => getProject(w)) && (
        <section className="px-6 pb-28 md:px-[8vw]">
          <h2 className="info text-mute">من هذا الفصل</h2>
          <ul className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {s.work.filter((w) => getProject(w)).map((w) => {
              const p = getProject(w)!;
              return (
                <li key={w}>
                  <Link href={`/work/${w}`} className="group block">
                    <ArchDoor slug={w}>
                      <div className="arch relative aspect-[3/4] w-full overflow-hidden bg-soft">
                        <Image src={p.cover ?? img(w, 1)} alt={`${p.nameAr} — ${p.discipline}`} fill sizes="(min-width:768px) 22vw, 45vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.03]" style={{ objectPosition: p.focus ?? "50% 50%" }} />
                      </div>
                    </ArchDoor>
                    <p className="info mt-3">{p.nameAr}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <Link href={`/services/${next.slug}`} className="group block px-6 py-20 md:px-[8vw] md:py-28">
        <p className="info text-mute">الفصل التالي</p>
        <p className="say group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[0.35em]">{next.name}</p>
        <p className="say-sm text-mute">{next.line}</p>
      </Link>
    </article>
  );
}
