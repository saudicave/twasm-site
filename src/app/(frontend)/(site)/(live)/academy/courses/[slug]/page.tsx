import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Buy, ErrorNote } from "@/components/Buy";
import { mediaUrl } from "@/lib/cms";
import { canOpenCourse, getMember, payload, sar } from "@/lib/member";

export const dynamic = "force-dynamic";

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
  const cover = mediaUrl(c.cover);
  const back = `/academy/courses/${c.slug}`;

  return (
    <>
      <header className="grid gap-12 px-6 pt-36 pb-20 md:grid-cols-[1.2fr_1fr] md:items-end md:px-[8vw] md:pt-44">
        <div>
          <p className="info rise text-mute">
            <Link href="/academy">الأكاديمية</Link> · {c.topic ?? "دورة"} {c.level ? `· ${c.level}` : ""}
          </p>
          <h1 className="say rise mt-2">{c.title}</h1>
          {c.summary && <p className="info rise mt-4 max-w-xl">{c.summary}</p>}
          <p className="info mt-4 text-mute">
            {lessons.length.toLocaleString("ar-SA")} دروس{minutes ? ` · ${minutes.toLocaleString("ar-SA")} دقيقة` : ""}
          </p>
          <div className="mt-10">
            <ErrorNote error={error} />
            {open ? (
              lessons.length > 0 && (
                <Link href={`${back}/1`} className="btn">
                  ابدأ الدرس الأول
                </Link>
              )
            ) : c.access === "purchase" && c.price ? (
              <Buy kind="courses" id={c.id} back={back} label={`اشترِ الدورة · ${sar(c.price)}`} />
            ) : (
              <div className="flex flex-wrap gap-3">
                <Link href="/academy/plans" className="btn">
                  اشترك لفتح الدورة
                </Link>
                {!member && (
                  <Link href={`/account/login?next=${back}`} className="btn btn-ghost">
                    عندي اشتراك
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
        {cover && (
          <div className="arch relative aspect-[3/4] w-full overflow-hidden md:max-w-[420px]">
            <Image src={cover} alt="" fill priority sizes="(min-width:768px) 30vw, 92vw" className="object-cover" />
          </div>
        )}
      </header>

      <section className="border-t border-line px-6 pt-12 pb-28 md:px-[8vw]">
        <h2 className="info text-mute">الدروس</h2>
        <ol className="mt-4 divide-y divide-line">
          {lessons.map((l, i) => {
            const can = open || l.preview;
            return (
              <li key={l.id ?? i} className="flex items-baseline justify-between gap-6 py-5">
                {can ? (
                  <Link href={`${back}/${i + 1}`} className="say-sm hover:underline hover:underline-offset-[0.4em]">
                    {l.title}
                  </Link>
                ) : (
                  <span className="say-sm opacity-60">{l.title}</span>
                )}
                <span className="info shrink-0 text-mute">
                  {l.preview && !open ? "معاينة مجانية · " : ""}
                  {l.minutes ? `${l.minutes.toLocaleString("ar-SA")} د` : ""}
                  {!can && " · مقفل"}
                </span>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
