import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { canOpenCourse, getMember, payload } from "@/lib/member";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false } };

export default async function LessonPage({ params }: PageProps<"/academy/courses/[slug]/[n]">) {
  const { slug, n } = await params;
  const p = await payload();
  const c = (await p.find({ collection: "courses", where: { slug: { equals: slug } }, limit: 1, depth: 0 })).docs[0];
  const i = Number(n) - 1;
  const lesson = c?.lessons?.[i];
  if (!c || !lesson) notFound();
  const member = await getMember();
  if (!lesson.preview && !canOpenCourse(member, c)) redirect(`/academy/courses/${slug}`);
  const total = c.lessons!.length;

  return (
    <article className="mx-auto max-w-5xl px-6 pt-36 pb-28 md:pt-44">
      <p className="info text-mute">
        <Link href={`/academy/courses/${slug}`} className="hover:text-ink">{c.title}</Link> · الدرس {(i + 1).toLocaleString("ar-SA")} من {total.toLocaleString("ar-SA")}
      </p>
      <h1 className="say-md mt-2 max-w-[20ch]">{lesson.title}</h1>
      {lesson.video && (
        <video className="mt-12 aspect-video w-full rounded-[22px] bg-black" controls preload="metadata" controlsList="nodownload" src={`/lesson-video/${slug}/${i + 1}`} />
      )}
      {lesson.content && (
        <div className="prose-ar mt-12 max-w-[68ch]">
          <RichText data={lesson.content} />
        </div>
      )}
      <nav className="mt-20 flex flex-wrap justify-between gap-4 border-t border-line pt-8">
        {i > 0 ? (
          <Link href={`/academy/courses/${slug}/${i}`} className="btn btn-ghost">
            الدرس السابق
          </Link>
        ) : (
          <span />
        )}
        {i + 1 < total && (
          <Link href={`/academy/courses/${slug}/${i + 2}`} className="btn">
            الدرس التالي
          </Link>
        )}
      </nav>
    </article>
  );
}
