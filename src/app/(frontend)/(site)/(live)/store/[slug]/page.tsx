import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Buy } from "@/components/Buy";
import { ErrorNote, Plate, Price } from "@/components/kit";
import { mediaUrl } from "@/lib/cms";
import { getMember, ownsProduct, payload } from "@/lib/member";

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
  const gallery = (p.gallery ?? []).map((g) => mediaUrl(g)).filter(Boolean) as string[];
  const digital = p.kind !== "physical";
  const owned = digital && ownsProduct(member, p);
  const soldOut = !digital && typeof p.stock === "number" && p.stock <= 0;
  const details = digital
    ? [["النوع", "منتج رقمي"], ["الاستلام", "تنزيل فوري من حسابك بعد الدفع"]]
    : [["النوع", "منتج مطبوع"], ["التوصيل", "داخل المملكة، بعد تأكيد الطلب"], ...(typeof p.stock === "number" && p.stock > 0 && p.stock <= 5 ? [["المتوفر", `${p.stock.toLocaleString("ar-SA")} فقط`]] : [])];

  return (
    <article className="grid gap-12 px-6 pt-32 pb-32 md:grid-cols-[1.3fr_1fr] md:gap-16 md:px-[8vw] md:pt-40">
      <div>
        <Plate src={mediaUrl(p.cover)} name={p.title} priority sizes="(min-width:768px) 55vw, 92vw" />
        {gallery.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-6">
            {gallery.map((src) => (
              <Plate key={src} src={src} name="" sizes="(min-width:768px) 27vw, 45vw" />
            ))}
          </div>
        )}
      </div>
      <div className="md:sticky md:top-28 md:self-start">
        <p className="info text-mute">
          <Link href="/store" className="hover:text-ink">المتجر</Link>
        </p>
        <h1 className="say-md mt-2">{p.title}</h1>
        <Price amount={p.price} className="mt-4" />
        {p.summary && <p className="info mt-6 max-w-md whitespace-pre-line">{p.summary}</p>}

        <div className="mt-10 max-w-sm">
          <ErrorNote error={error} />
          {owned ? (
            <a href={`/download/${p.id}`} className="btn w-full justify-center">
              تنزيل الملف
            </a>
          ) : soldOut ? (
            <p className="notice">نفدت الكمية. نعيد التوفير قريبًا.</p>
          ) : (
            <Buy kind="products" id={p.id} back={`/store/${p.slug}`} label="اشترِ الآن" wide />
          )}
        </div>

        <dl className="card mt-10 max-w-sm divide-y divide-[var(--line)] !py-2 text-[0.95rem]">
          {details.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 py-3">
              <dt className="text-mute">{k}</dt>
              <dd className="text-end">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
