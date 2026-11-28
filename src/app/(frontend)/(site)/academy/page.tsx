import Link from "next/link";
import type { Metadata } from "next";
import { topics } from "@/lib/academy";
import { getAcademy } from "@/lib/cms";
import { Mark, type MarkName } from "@/components/Marks";
import { PageHeader, Plate } from "@/components/kit";

export const metadata: Metadata = {
  title: "أكاديمية توسّم",
  description: "مكتبة دقيقة في استراتيجية العلامات التجارية وإدارتها وتصميمها: دورات، ومقالات تعليمية، وكتب.",
};

const live = !process.env.PAGES_BASE_PATH; // sign-in and payments exist only on the server-hosted site
const topicMarks: MarkName[] = ["root", "trace", "arch", "flow"];
const n = (x: number) => x.toLocaleString("ar-SA", { maximumFractionDigits: 2 });
// Value before price: the card says how the course is open, the price waits for its own page.
const accessLabel = (a: string) => (a === "free" ? "مجانية" : a === "purchase" ? "دورة مستقلة" : "ضمن الاشتراك");

export default async function Academy() {
  const { books, lessons, courses } = await getAcademy();
  const showCourses = live && courses.length > 0;

  return (
    <>
      <PageHeader
        tone="cave"
        eyebrow="أكاديمية توسّم"
        title={
          <>
            ما تعلّمناه في الكهف،
            <br />
            نضعه بين يديك.
          </>
        }
        lead="استراتيجية العلامات التجارية وإدارتها وتصميمها، كما نمارسها: دورات تطبيقية، ومقالات تعليمية موثّقة المصادر، وكتب نختارها."
        engraving="ما تعلمناه في الكهف"
      >
        {showCourses && (
          <div className="rise mt-10 flex flex-wrap gap-3" style={{ ["--d" as string]: "0.18s" }}>
            <Link href="#courses" className="btn !bg-[#e7e3de] !text-[#1e1e1c]">
              الدورات
            </Link>
            <Link href="/academy/plans" className="btn btn-ghost !text-[#e7e3de] ![box-shadow:inset_0_0_0_1px_rgba(231,227,222,.3)] hover:!bg-white/5">
              خطط الاشتراك
            </Link>
          </div>
        )}
      </PageHeader>

      {/* What we teach: four disciplines, each with its cave mark */}
      <section className="px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">ماذا نعلّم</h2>
        <ul className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {topics.map((t, i) => (
            <li key={t.title} data-reveal>
              <Mark name={topicMarks[i % topicMarks.length]} className="h-9 w-9 text-[var(--accent)]" />
              <p className="mt-5 text-[1.35rem] leading-snug font-medium">{t.title}</p>
              <p className="info mt-1 text-mute">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {showCourses ? (
        <section id="courses" className="scroll-mt-20 px-6 pb-24 md:px-[8vw] md:pb-32">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="say-sm">الدورات</h2>
            <Link href="/academy/plans" className="text-[0.95rem] text-mute underline underline-offset-4 hover:text-ink">
              اشتراك واحد يفتحها كلها
            </Link>
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <li key={c.slug} data-reveal>
                <Link href={`/academy/courses/${c.slug}`} className="group block">
                  <Plate src={c.cover} name={c.title} ratio="aspect-[3/4]" tone="cave" arch sizes="(min-width:1024px) 28vw, (min-width:640px) 45vw, 92vw" />
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className={`chip ${c.access === "free" ? "chip-accent" : ""}`}>{accessLabel(c.access)}</span>
                    {c.level && <span className="chip">{c.level}</span>}
                  </div>
                  <p className="mt-3 text-[1.4rem] leading-snug font-medium">{c.title}</p>
                  {c.summary && <p className="info mt-1 line-clamp-2 text-mute">{c.summary}</p>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="bg-[#0e4b3b] px-6 py-24 text-[#e7e3de] md:px-[8vw] md:py-28">
          <p className="say-sm">الدورات تفتح قريبًا.</p>
          <p className="info mt-3 max-w-xl text-[#e7e3de]/75">برامج تطبيقية بإشراف فريق توسّم.</p>
          <Link href="/contact" className="btn mt-8 !bg-[#e7e3de] !text-[#0e4b3b]">
            أخبرني عند الافتتاح
          </Link>
        </section>
      )}

      {lessons.length > 0 && (
        <section className="px-6 pb-24 md:px-[8vw] md:pb-32">
          <h2 className="say-sm">مقالات تعليمية</h2>
          <p className="info mt-1 text-mute">مفتوحة للجميع، وكل معلومة فيها موثّقة بمصدرها.</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lessons.map((l) => {
              const body = (
                <>
                  <div className="flex flex-wrap gap-2">
                    {l.topic && <span className="chip">{l.topic}</span>}
                    {l.minutes > 0 && <span className="chip">{n(l.minutes)} دقائق</span>}
                  </div>
                  <p className="mt-5 text-[1.35rem] leading-snug font-medium">{l.title}</p>
                  {l.summary && <p className="info mt-2 line-clamp-3 text-mute">{l.summary}</p>}
                </>
              );
              return (
                <li key={l.slug} data-reveal>
                  {live ? (
                    <Link href={`/academy/learn/${l.slug}`} className="card block h-full transition-colors hover:bg-[var(--line)]/50">
                      {body}
                    </Link>
                  ) : (
                    <div className="card h-full">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {books.length > 0 && (
        <section className="px-6 pb-32 md:px-[8vw]">
          <h2 className="say-sm">المكتبة</h2>
          <p className="info mt-1 text-mute">كتب نعود إليها، مع قراءتنا لكل كتاب.</p>
          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {books.map((b) => (
              <li key={b.id} data-reveal>
                <Plate src={b.cover} name={b.title} ratio="aspect-[2/3]" sizes="(min-width:1024px) 20vw, 45vw" className="max-w-[220px]" />
                <p className="mt-4 text-[1.2rem] leading-snug">
                  {b.link ? (
                    <a href={b.link} target="_blank" rel="noopener noreferrer" className="hover:underline hover:underline-offset-4">
                      <bdi>{b.title}</bdi>
                    </a>
                  ) : (
                    <bdi>{b.title}</bdi>
                  )}
                </p>
                {b.author && <p className="text-[0.95rem] text-mute"><bdi>{b.author}</bdi></p>}
                {b.note && <p className="info mt-2 line-clamp-4">{b.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
