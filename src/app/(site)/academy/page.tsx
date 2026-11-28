import Link from "next/link";
import type { Metadata } from "next";
import { topics, books, lessons } from "@/lib/academy";
import { WorldTheme } from "@/components/story/WorldTheme";

export const metadata: Metadata = {
  title: "أكاديمية توسّم",
  description: "مكتبة دقيقة في استراتيجية العلامات التجارية وإدارتها وتصميمها: كتب ومقالات تعليمية.",
};

export default function Academy() {
  return (
    <>
      <WorldTheme bg="#1e1e1c" ink="#e7e3de" />
      <header className="cave px-6 pt-36 pb-24 md:px-[8vw] md:pt-44 md:pb-32">
        <p className="info cave-mute rise">أكاديمية توسّم</p>
        <h1 className="say rise mt-2" style={{ ["--d" as string]: "0.08s" }}>
          ما تعلّمناه في الكهف،
          <br />
          نضعه بين يديك.
        </h1>
        <p className="info cave-mute rise mt-6 max-w-2xl" style={{ ["--d" as string]: "0.16s" }}>
          مكتبة دقيقة في استراتيجية العلامات التجارية وإدارتها وتصميمها. الكتب والمقالات التعليمية مفتوحة للجميع، والدورات للمشتركين.
        </p>
      </header>

      <section className="px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">ماذا نعلّم</h2>
        <ul className="mt-8 grid gap-10 md:grid-cols-2 md:gap-x-16">
          {topics.map((t) => (
            <li key={t.title} data-reveal>
              <p className="say-sm">{t.title}</p>
              <p className="info mt-1 text-mute">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-soft px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">المكتبة</h2>
        {books.length === 0 ? (
          <p className="say-sm mt-6 max-w-3xl">الكتب المختارة تُضاف هنا قريبًا، مع قراءة توسّم لكل كتاب.</p>
        ) : (
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {books.map((b) => (
              <li key={b.slug}>
                <p className="say-sm">{b.title}</p>
                <p className="info text-mute">{b.author}</p>
                <p className="info mt-2">{b.note}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">مقالات تعليمية</h2>
        {lessons.length === 0 ? (
          <p className="say-sm mt-6 max-w-3xl">أول المقالات التعليمية قيد الكتابة والمراجعة. ننشرها بعد التحقق من كل مصدر.</p>
        ) : (
          <ul className="mt-8 space-y-8">
            {lessons.map((l) => (
              <li key={l.slug} className="border-t border-ink pt-5">
                <p className="say-sm">{l.title}</p>
                <p className="info text-mute">
                  {l.topic} · {l.level} · {l.minutes.toLocaleString("ar-SA")} دقيقة
                </p>
                <p className="info mt-1">{l.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-[#0e4b3b] px-6 py-24 text-[#e7e3de] md:px-[8vw] md:py-32">
        <p className="say">الدورات للمشتركين.</p>
        <p className="info mt-4 max-w-xl text-[#e7e3de]/75">برامج تطبيقية بإشراف فريق توسّم. التسجيل والاشتراك يفتحان قريبًا.</p>
        <Link href="/contact" className="btn mt-10 !bg-[#e7e3de] !text-[#0e4b3b]">
          أخبرني عند الافتتاح
        </Link>
      </section>
    </>
  );
}
