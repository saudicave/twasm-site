import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getProducts } from "@/lib/cms";
import { sar } from "@/lib/member";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "المتجر", description: "أدوات وقوالب وكتب ومنتجات من كهف توسّم." };

export default async function Store() {
  const products = await getProducts();
  return (
    <>
      <header className="px-6 pt-36 pb-16 md:px-[8vw] md:pt-44">
        <h1 className="say rise">المتجر.</h1>
        <p className="info rise mt-3 max-w-xl text-mute">أدوات وقوالب نستخدمها في عملنا، ومنتجات تحمل أثر الكهف.</p>
      </header>
      <section className="px-6 pb-28 md:px-[8vw]">
        {products.length === 0 ? (
          <p className="say-sm">أول المنتجات في الطريق.</p>
        ) : (
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <li key={p.id} data-reveal>
                <Link href={`/store/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-soft">
                    {p.cover && <Image src={p.cover} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]" />}
                  </div>
                  <p className="say-sm mt-5">{p.title}</p>
                  <p className="info text-mute">
                    {sar(p.price)} · {p.kind === "digital" ? "رقمي، تنزيل فوري" : "يُشحن إليك"}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
