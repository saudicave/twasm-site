import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { payload } from "@/lib/member";

export const dynamic = "force-dynamic";

const find = async (slug: string) => (await (await payload()).find({ collection: "lessons", where: { slug: { equals: slug } }, limit: 1 })).docs[0];

export async function generateMetadata({ params }: PageProps<"/academy/learn/[slug]">): Promise<Metadata> {
  const l = await find((await params).slug);
  return l ? { title: l.title, description: l.summary ?? undefined } : {};
}

/** An educational article: open to everyone, with its sources listed at the end. */
export default async function LearnPage({ params }: PageProps<"/academy/learn/[slug]">) {
  const l = await find((await params).slug);
  if (!l) notFound();
  return (
    <article className="px-6 pt-36 pb-28 md:px-[8vw] md:pt-44">
      <p className="info text-mute">
        <Link href="/academy">الأكاديمية</Link> {l.topic ? `· ${l.topic}` : ""} {l.level ? `· ${l.level}` : ""} {l.minutes ? `· ${l.minutes.toLocaleString("ar-SA")} دقائق` : ""}
      </p>
      <h1 className="say mt-2 max-w-4xl">{l.title}</h1>
      {l.summary && <p className="say-sm mt-8 max-w-3xl text-mute">{l.summary}</p>}
      {l.content && (
        <div className="info mt-12 max-w-2xl space-y-5 leading-loose">
          <RichText data={l.content} />
        </div>
      )}
      {l.sources?.length ? (
        <section className="mt-20 max-w-2xl border-t border-line pt-8">
          <h2 className="info text-mute">المصادر</h2>
          <ol className="info mt-4 list-decimal space-y-2 ps-5">
            {l.sources.map((s, i) => (
              <li key={s.id ?? i}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {s.title}
                  </a>
                ) : (
                  s.title
                )}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </article>
  );
}
