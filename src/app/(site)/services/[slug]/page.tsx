import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Mark } from "@/components/Marks";
import { Inscription } from "@/components/Inscription";
import { services, getService } from "@/lib/services";
import { getProject, img } from "@/lib/projects";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: `${s.name} — ${s.line}`, description: s.intro } : {};
}

const ar = (n: number) => n.toLocaleString("ar-SA");

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const idx = services.indexOf(s);
  const next = services[(idx + 1) % services.length];

  return (
    <article>
      {/* ---------- Chapter opening ---------- */}
      <header className="wrap grid gap-12 pt-28 pb-16 md:grid-cols-12 md:gap-6 md:pt-36 md:pb-24">
        <div className="flex flex-col justify-end md:col-span-7">
          <p className="rise small-label">
            الفصل {ar(idx + 1)} من {ar(services.length)} · الخدمات
          </p>
          <h1 className="rise statement mt-4" style={{ ["--d" as string]: "0.06s" }}>
            {s.name}
          </h1>
          <p className="rise statement-sm mt-2 text-mute" style={{ ["--d" as string]: "0.12s" }}>
            {s.line}
          </p>
          <p className="rise lead mt-8 max-w-xl" style={{ ["--d" as string]: "0.18s" }}>
            {s.intro}
          </p>
          <div className="rise mt-10 overflow-hidden" style={{ ["--d" as string]: "0.24s" }}>
            <Inscription text={s.name + " " + s.line} className="text-lg" />
          </div>
        </div>
        <div className="rise relative md:col-span-5" style={{ ["--d" as string]: "0.2s" }}>
          <div className="arch relative aspect-[3/4] overflow-hidden bg-soft">
            <Image src={img(s.cover[0], s.cover[1])} alt="" fill priority sizes="(min-width:768px) 40vw, 92vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-6 grid h-20 w-20 place-items-center rounded-full bg-bg text-accent shadow-[0_10px_30px_-12px_rgba(0,0,0,.3)]">
            <Mark name={s.mark} className="h-10 w-10" />
          </div>
        </div>
      </header>

      {/* ---------- When you need it ---------- */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-12 md:gap-6">
          <h2 className="statement-sm md:col-span-4">متى تحتاج هذا الفصل؟</h2>
          <ul className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:col-span-8 md:grid-cols-3">
            {s.signals.map((sig, i) => (
              <li key={sig} className="bg-bg p-7" data-reveal>
                <span className="text-sm text-mute">{ar(i + 1)}</span>
                <p className="mt-4 text-lg leading-8">{sig}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- How it unfolds: a carved path ---------- */}
      <section className="bg-soft py-20 md:py-28">
        <div className="wrap">
          <p className="small-label">كيف نشتغل</p>
          <h2 className="statement-sm mt-3">أربع مراحل، وتعرف في كل واحدة أين وصلنا.</h2>
          <div className="relative mt-16">
            {/* The path, cut like a groove in stone */}
            <svg className="absolute inset-x-0 top-7 hidden h-4 w-full md:block" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 2 C 12 0.4, 22 3.6, 33 2 S 55 0.4, 66 2 S 88 3.6, 100 2" fill="none" stroke="var(--line)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
              {s.steps.map((st, i) => (
                <li key={st.title} data-reveal data-delay={i * 0.08}>
                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-line bg-bg text-xl">{ar(i + 1)}</span>
                  <h3 className="h3 mt-6">{st.title}</h3>
                  <p className="mt-2 leading-8 text-mute">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- What you receive ---------- */}
      <section className="wrap py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <p className="small-label">ما تستلمه</p>
            <h2 className="statement-sm mt-3">كل شيء تحتاجه، في مكانه.</h2>
          </div>
          <ul className="grid grid-cols-2 gap-4 md:col-span-8 lg:grid-cols-3">
            {s.deliverables.map((d) => (
              <li key={d.title} className="flex aspect-[5/4] flex-col justify-between rounded-[20px] border border-line p-6" data-reveal>
                <Mark name={d.mark} className="h-9 w-9 text-accent" />
                <p className="text-lg leading-7">{d.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Work from this chapter: full bleed ---------- */}
      <section aria-label="أعمال من هذا الفصل">
        {s.work.map((slug) => {
          const p = getProject(slug)!;
          return (
            <Link key={slug} href={`/work/${slug}`} className="group relative block h-[86svh] min-h-[480px] overflow-hidden" style={{ background: p.tone }}>
              <Image src={img(slug, 1)} alt={`${p.nameAr} — ${p.discipline}`} fill sizes="100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="wrap absolute inset-x-0 bottom-0 pb-12 text-white">
                <p className="text-sm opacity-75">من هذا الفصل · {p.client}</p>
                <p className="statement-sm mt-2">{p.nameAr}</p>
                <p className="mt-1 opacity-85">{p.lead}</p>
              </div>
            </Link>
          );
        })}
      </section>

      {/* ---------- Next chapter ---------- */}
      <Link href={`/services/${next.slug}`} className="group block border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-16 md:py-24">
          <div>
            <p className="small-label">الفصل التالي</p>
            <p className="statement mt-2">{next.name}</p>
            <p className="statement-sm text-mute">{next.line}</p>
          </div>
          <span className="grid h-16 w-16 place-items-center rounded-full border border-line text-2xl transition-transform group-hover:-translate-x-2">←</span>
        </div>
      </Link>
    </article>
  );
}
