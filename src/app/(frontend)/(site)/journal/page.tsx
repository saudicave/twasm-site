import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getArticles } from "@/lib/cms";

export const metadata: Metadata = { title: "تفكير", description: "ما نتعلّمه ونحن نصنع." };

const ar = (n: number) => n.toLocaleString("ar-SA");

/* Each article introduces itself by its one sentence that matters, not by a thumbnail. */
export default async function JournalIndex() {
  const journal = await getArticles();
  return (
    <>
      <header className="px-6 pt-32 pb-16 md:px-[8vw] md:pt-40 md:pb-24">
        <h1 className="say rise">ما نتعلّمه ونحن نصنع.</h1>
        <p className="info rise mt-3 max-w-xl text-mute" style={{ ["--d" as string]: "0.08s" }}>
          مقالات قصيرة عن القرارات التي تقف خلف كل شكل.
        </p>
      </header>

      {journal.map((j, i) => (
        <Link key={j.slug} href={`/journal/${j.slug}`} className={`group block ${i % 2 ? "bg-soft" : ""}`}>
          <article className={`flex flex-col gap-10 px-6 py-20 md:items-center md:gap-16 md:px-[8vw] md:py-28 ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
            <div className="flex-1" data-reveal>
              <p className="say-sm">«{j.quote}»</p>
              <h2 className="info mt-8 font-medium group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[0.45em]">{j.title}</h2>
              <p className="info text-mute">
                {j.tag} · {ar(j.read)} دقائق قراءة · <span className="latin">{j.project}</span>
              </p>
            </div>
            <div className="arch relative aspect-[3/4] w-full shrink-0 overflow-hidden md:w-[min(26vw,400px)]" data-reveal>
              <Image src={j.image} alt="" fill sizes="(min-width:768px) 26vw, 92vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]" />
            </div>
          </article>
        </Link>
      ))}
    </>
  );
}
