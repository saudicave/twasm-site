import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getMember, origin, payload, sar } from "@/lib/member";
import { PayForm } from "./PayForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "الدفع", robots: { index: false } };

export default async function Checkout({ params, searchParams }: PageProps<"/checkout/[order]">) {
  const { order: raw } = await params;
  const { failed } = await searchParams;
  const member = await getMember();
  if (!member) redirect(`/account/login?next=/checkout/${raw}`);

  const p = await payload();
  const order = await p.findByID({ collection: "orders", id: Number(raw), depth: 1, overrideAccess: true }).catch(() => null);
  const mine = order && (typeof order.member === "object" ? order.member.id : order.member) === member.id;
  if (!order || !mine) notFound();
  if (order.status === "paid") redirect("/account");

  const v = order.item.value;
  const title = typeof v === "object" ? ("title" in v ? v.title : v.name) : "طلب";
  const kind = { products: "منتج", courses: "دورة", plans: "اشتراك" }[order.item.relationTo];
  const key = process.env.MOYASAR_PUBLISHABLE_KEY;
  const callback = `${await origin()}/checkout/callback?order=${order.id}`;

  return (
    <section className="grid gap-16 px-6 pt-36 pb-28 md:grid-cols-2 md:px-[8vw] md:pt-44">
      <div>
        <p className="info text-mute">الدفع · طلب #{order.id}</p>
        <h1 className="say mt-2">{title}</h1>
        <p className="info mt-2 text-mute">{kind}</p>
        <p className="say-sm mt-10">{sar(order.amount)}</p>
        <p className="info text-mute">شامل ضريبة القيمة المضافة إن وُجدت.</p>
        {order.shipping?.address && (
          <p className="info mt-8 text-mute">
            التوصيل إلى: {order.shipping.name} · {order.shipping.city} · {order.shipping.address}
          </p>
        )}
        <p className="info mt-10 max-w-sm text-mute">الدفع عبر ميسّر. بيانات بطاقتك تذهب إلى ميسّر مباشرة ولا نراها ولا نحفظها.</p>
      </div>
      <div>
        {failed && (
          <p role="alert" className="info mb-6 rounded-[14px] border border-[#9b2c2c] px-5 py-4 text-[#9b2c2c]">
            لم تكتمل عملية الدفع. حاول مرة أخرى أو استخدم بطاقة أخرى.
          </p>
        )}
        {key ? (
          <PayForm amount={order.amount} description={`توسّم · طلب ${order.id} · ${title}`} publishableKey={key} callbackUrl={callback} orderId={order.id} />
        ) : (
          <p className="info rounded-[14px] bg-soft px-5 py-4">الدفع غير مفعّل بعد: أضف مفاتيح ميسّر في ملف الإعدادات.</p>
        )}
        <Link href="/account" className="info mt-8 inline-block text-mute underline underline-offset-4">
          لاحقًا
        </Link>
      </div>
    </section>
  );
}
