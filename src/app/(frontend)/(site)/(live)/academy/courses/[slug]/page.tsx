import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Buy } from "@/components/Buy";
import { ErrorNote, Lock, Plate, Price } from "@/components/kit";
import { mediaUrl } from "@/lib/cms";
import { canOpenCourse, getMember, payload } from "@/lib/member";

export const dynamic = "force-dynamic";

const n = (x: number) => x.toLocaleString("ar-SA");
const lessonsLabel = (c: number) => (c === 1 ? "درس واحد" : c === 2 ? "درسان" : c <= 10 ? `${n(c)} دروس` : `${n(c)} درسًا`);

const find = async (slug: string) => (await (await payload()).find({ collection: "courses", where: { slug: { equals: slug } }, limit: 1, depth: 1 })).docs[0];

export async function generateMetadata({ params }: PageProps<"/academy/courses/[slug]">): Promise<Metadata> {
  const c = await find((await params).slug);
  return c ? { title: c.title, description: c.summary ?? undefined } : {};
}

export default async function CoursePage({ params, searchParams }: PageProps<"/academy/courses/[slug]">) {
  const { slug } = await params;
  const { error } = await searchParams;
  const [c, member] = await Promise.all([find(slug), getMember()]);
  if (!c) notFound();
  const open = canOpenCourse(member, c);
  const lessons = c.lessons ?? [];
  const minutes = lessons.reduce((t, l) => t + (l.minutes ?? 0), 0);
  const back = `/academy/courses/${c.slug}`;
  const firstOpen = lessons.findIndex((l) => open || l.preview);

  return (
    <>
      <header className="grid gap-10 px-6 pt-32 pb-20 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-16 md:px-[8vw] md:pt-40">
        <div className="order-last md:order-first">
          <p className="info rise text-mute">
            <Link href="/academy" className="hover:text-ink">الأكاديمية</Link>
            {c.topic ? ` · ${c.topic}` : ""}
          </p>
          <h1 className="say-md rise mt-2 max-w-[18ch]">{c.title}</h1>
          {c.summary && <p className="info rise mt-4 max-w-xl">{c.summary}</p>}
          <div className="mt-6 flex flex-wrap gap-2">
            {c.level && <span className="chip">{c.level}</span>}
            <span className="chip">{lessonsLabel(lessons.length)}</span>
            {minutes > 0 && <span className="chip">{n(minutes)} دقيقة</span>}
            {c.access === "free" && <span className="chip chip-accent">مجانية</span>}
          </div>

          <div className="mt-10 max-w-sm">
            <ErrorNote error={error} />
            {open ? (
              firstOpen >= 0 && (
                <Link href={`${back}/${firstOpen + 1}`} className="btn">
                  {member && c.access !== "free" ? "تابع التعلّم" : "ابدأ الدرس الأول"}
                </Link>
              )
            ) : c.access === "purchase" && c.price ? (
              <>
                <Price amount={c.price} period="شراء واحد، وصول دائم" />
                <div className="mt-6">
                  <Buy kind="courses" id={c.id} back={back} label="اشترِ الدورة" />
                </div>
              </>
            ) : (
              <div className="flex flex-wrap gap-3">
                <Link href="/academy/plans" className="btn">
                  اشترك لفتح الدورة
                </Link>
                {!member && (
                  <Link href={`/account/login?next=${encodeURIComponent(back)}`} className="btn btn-ghost">
                    عندي اشتراك
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
        <Plate src={mediaUrl(c.cover)} name={c.title} ratio="aspect-[4/3] md:aspect-[3/4]" tone="cave" arch priority className="md:max-w-[440px] md:justify-self-end" />
      </header>

      <section className="px-6 pb-32 md:px-[8vw]">
        <h2 className="info mb-4 text-mute">الدروس</h2>
        <ol className="max-w-4xl overflow-hidden rounded-[22px] bg-soft">
          {lessons.map((l, i) => {
            const can = open || Boolean(l.preview);
            const row = "flex items-center gap-5 px-6 py-5 md:px-8";
            const inner = (
              <>
                <span className="info w-8 shrink-0 text-mute tabular-nums">{n(i + 1)}</span>
                <span className={`flex-1 text-[1.15rem] ${can ? "" : "text-mute"}`}>{l.title}</span>
                <span className="flex shrink-0 items-center gap-3 text-[0.9rem] text-mute">
                  {l.preview && !open && <span className="chip">معاينة مجانية</span>}
                  {l.minutes ? <span>{n(l.minutes)} د</span> : null}
                  {!can && <Lock />}
                </span>
              </>
            );
            return (
              <li key={l.id ?? i} className={i ? "border-t border-[var(--bg)]" : ""}>
                {can ? (
                  <Link href={`${back}/${i + 1}`} className={`${row} transition-colors hover:bg-[var(--line)]/40`}>
                    {inner}
                  </Link>
                ) : (
                  <div className={row}>{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
