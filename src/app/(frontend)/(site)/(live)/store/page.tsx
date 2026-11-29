import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader, Plate } from "@/components/kit";
import { getProducts } from "@/lib/cms";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "المتجر", description: "أدوات وقوالب وكتب ومنتجات من كهف توسّم." };

const price = (n: number) => `${n.toLocaleString("ar-SA", { maximumFractionDigits: 2 })} ر.س`;

export default async function Store() {
  const products = await getProducts();
  // Few products: the first one leads, wide. More: an even grid.
  const lead = products.length >= 3 ? products[0] : null;
  const rest = lead ? products.slice(1) : products;
  const cols = rest.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";

  return (
    <>
      <PageHeader eyebrow="متجر توسّم" title="أدوات من الكهف." lead="قوالب وأدلّة نستخدمها في عملنا، ومنتجات مطبوعة تحمل أثر الكهف." engraving="متجر توسم" />
      <section className="px-6 pb-32 md:px-[8vw]">
        {products.length === 0 ? (
          <p className="info text-mute">أول المنتجات في الطريق.</p>
        ) : (
          <>
            {lead && (
              <Link href={`/store/${lead.slug}`} className="group mb-16 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end" data-reveal>
                <Plate src={lead.cover} name={lead.title} ratio="aspect-[4/3]" sizes="(min-width:768px) 55vw, 92vw" />
                <Meta p={lead} big />
              </Link>
            )}
            <ul className={`grid gap-x-8 gap-y-16 ${cols}`}>
              {rest.map((p) => (
                <li key={p.id} data-reveal>
                  <Link href={`/store/${p.slug}`} className="group block">
                    <Plate src={p.cover} name={p.title} ratio="aspect-[3/4]" arch sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" />
                    <Meta p={p} />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}

function Meta({ p, big = false }: { p: { title: string; price: number; kind: string; summary: string }; big?: boolean }) {
  return (
    <div className={big ? "" : "mt-5"}>
      <span className="chip">{p.kind === "digital" ? "رقمي" : "مطبوع"}</span>
      <p className={`${big ? "say-md" : "say-sm"} mt-3`}>{p.title}</p>
      {big && p.summary && <p className="info mt-2 max-w-md text-mute">{p.summary}</p>}
      <p className="info mt-1 font-medium">{price(p.price)}</p>
    </div>
  );
}
