import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Buy, ErrorNote } from "@/components/Buy";
import { mediaUrl } from "@/lib/cms";
import { getMember, ownsProduct, payload, sar } from "@/lib/member";

export const dynamic = "force-dynamic";

const find = async (slug: string) =>
  (await (await payload()).find({ collection: "products", where: { and: [{ slug: { equals: slug } }, { active: { equals: true } }] }, limit: 1, depth: 1 })).docs[0];

export async function generateMetadata({ params }: PageProps<"/store/[slug]">): Promise<Metadata> {
  const p = await find((await params).slug);
  return p ? { title: p.title, description: p.summary ?? undefined } : {};
}

export default async function ProductPage({ params, searchParams }: PageProps<"/store/[slug]">) {
  const { slug } = await params;
  const { error } = await searchParams;
  const [p, member] = await Promise.all([find(slug), getMember()]);
  if (!p) notFound();
  const images = [mediaUrl(p.cover), ...(p.gallery ?? []).map((g) => mediaUrl(g))].filter(Boolean) as string[];
  const digital = p.kind !== "physical";
  const owned = digital && ownsProduct(member, p);
  const soldOut = !digital && typeof p.stock === "number" && p.stock <= 0;

  return (
    <article className="grid gap-12 px-6 pt-32 pb-28 md:grid-cols-[1.3fr_1fr] md:gap-16 md:px-[8vw] md:pt-40">
      <div className="space-y-6">
        {images.map((src, i) => (
          <div key={src} className="relative aspect-[4/5] overflow-hidden bg-soft">
            <Image src={src} alt={i === 0 ? p.title : ""} fill priority={i === 0} sizes="(min-width:768px) 55vw, 92vw" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="md:sticky md:top-28 md:self-start">
        <p className="info text-mute">
          <Link href="/store">المتجر</Link> · {digital ? "منتج رقمي" : "منتج مادي"}
        </p>
        <h1 className="say mt-2">{p.title}</h1>
        <p className="say-sm mt-6">{sar(p.price)}</p>
        {p.summary && <p className="info mt-6 max-w-md whitespace-pre-line">{p.summary}</p>}
        <div className="mt-10">
          <ErrorNote error={error} />
          {owned ? (
            <a href={`/download/${p.id}`} className="btn">
              تنزيل الملف
            </a>
          ) : soldOut ? (
            <p className="say-sm text-mute">نفدت الكمية.</p>
          ) : (
            <Buy kind="products" id={p.id} back={`/store/${p.slug}`} label={`اشترِ · ${sar(p.price)}`} shipping={!digital} />
          )}
          {digital && !owned && <p className="info mt-4 text-mute">يصلك الملف في حسابك فور إتمام الدفع.</p>}
        </div>
      </div>
    </article>
  );
}
