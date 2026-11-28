import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ErrorNote, Notice, Price } from "@/components/kit";
import { saveShipping } from "@/lib/checkout-actions";
import { getMember, origin, payload } from "@/lib/member";
import { orderStillValid, validPhone } from "@/lib/orders";
import { PayForm } from "./PayForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "الدفع", robots: { index: false } };

const kindLabel = { products: "منتج", courses: "دورة", plans: "اشتراك" } as const;
const itemPath = { products: "/store/", courses: "/academy/courses/", plans: "/academy/plans" } as const;

export default async function Checkout({ params, searchParams }: PageProps<"/checkout/[order]">) {
  const { order: raw } = await params;
  const { failed, error } = await searchParams;
  const member = await getMember();
  if (!member) redirect(`/account/login?next=${encodeURIComponent(`/checkout/${raw}`)}`);

  const p = await payload();
  const order = await p.findByID({ collection: "orders", id: Number(raw), depth: 1, overrideAccess: true }).catch(() => null);
  const mine = order && (typeof order.member === "object" ? order.member?.id : order.member) === member.id;
  if (!order || !mine) notFound();
  if (order.status === "paid") redirect("/account");
  if (order.status === "refunded") redirect("/account");

  const kind = order.item?.relationTo;
  const item = order.item?.value;
  if (!kind || !item || typeof item !== "object") notFound();
  const title = "title" in item ? item.title : item.name;
  const back = kind === "plans" ? itemPath.plans : `${itemPath[kind]}${"slug" in item ? item.slug : ""}`;

  // The price and availability are checked again now, not trusted from when the order was opened.
  const problem = await orderStillValid(member, order);
  if (problem) redirect(`${back}?error=${problem}`);

  const physical = kind === "products" && "kind" in item && item.kind === "physical";
  const ship = order.shipping;
  const needsAddress = physical && !(ship?.name && ship.phone && validPhone(ship.phone) && ship.city && ship.address);
  const key = process.env.MOYASAR_PUBLISHABLE_KEY;

  return (
    <section className="grid gap-14 px-6 pt-32 pb-32 md:grid-cols-[1fr_1.1fr] md:gap-20 md:px-[8vw] md:pt-40">
      <div>
        <p className="info text-mute">الدفع · طلب رقم {order.id.toLocaleString("ar-SA")}</p>
        <h1 className="say-md mt-2">{title}</h1>
        <span className="chip mt-3">{kindLabel[kind]}</span>
        <div className="card mt-10 max-w-sm">
          <div className="flex items-baseline justify-between gap-6">
            <span className="info text-mute">الإجمالي</span>
            <Price amount={order.amount} />
          </div>
          {physical && !needsAddress && ship && (
            <p className="mt-4 border-t border-[var(--line)] pt-4 text-[0.95rem] text-mute">
              التوصيل إلى {ship.name}، {ship.city}: {ship.address}{" "}
              <Link href={`/checkout/${order.id}?edit=1`} className="text-ink underline underline-offset-4">تعديل</Link>
            </p>
          )}
        </div>
        <p className="mt-8 max-w-sm text-[0.95rem] leading-7 text-mute">الدفع عبر ميسّر. بيانات بطاقتك تذهب إلى ميسّر مباشرة ولا نراها ولا نحفظها.</p>
      </div>

      <div className="max-w-md">
        <ErrorNote error={error} />
        {failed && (
          <div className="mb-6">
            <Notice kind="error">لم تكتمل عملية الدفع. حاول مرة أخرى أو استخدم بطاقة أخرى.</Notice>
          </div>
        )}
        {needsAddress || (await searchParams).edit ? (
          <form action={saveShipping} className="grid gap-5">
            <input type="hidden" name="order" value={order.id} />
            <p className="say-sm">عنوان التوصيل</p>
            <Field name="ship_name" label="الاسم" auto="name" value={ship?.name} />
            <Field name="ship_phone" label="الجوال" auto="tel" type="tel" ltr value={ship?.phone} hint="مثل 05XXXXXXXX" />
            <Field name="ship_city" label="المدينة" auto="address-level2" value={ship?.city} />
            <div>
              <label htmlFor="ship_address" className="field-label">العنوان</label>
              <textarea id="ship_address" name="ship_address" required rows={3} autoComplete="street-address" defaultValue={ship?.address ?? ""} className="field" />
            </div>
            <button type="submit" className="btn w-full justify-center">متابعة إلى الدفع</button>
          </form>
        ) : key ? (
          <PayForm amount={order.amount} description={`توسّم · طلب ${order.id} · ${title}`} publishableKey={key} callbackUrl={`${await origin()}/checkout/callback?order=${order.id}`} orderId={order.id} />
        ) : (
          <Notice>الدفع غير مفعّل بعد: أضف مفاتيح ميسّر في ملف الإعدادات.</Notice>
        )}
        <Link href={back} className="mt-8 inline-block text-[0.95rem] text-mute underline underline-offset-4">
          رجوع
        </Link>
      </div>
    </section>
  );
}

function Field({ name, label, auto, type = "text", ltr = false, value, hint }: { name: string; label: string; auto: string; type?: string; ltr?: boolean; value?: string | null; hint?: string }) {
  return (
    <div>
      <label htmlFor={name} className="field-label">{label}</label>
      <input id={name} name={name} type={type} required autoComplete={auto} dir={ltr ? "ltr" : undefined} defaultValue={value ?? ""} className={`field ${ltr ? "text-start" : ""}`} />
      {hint && <p className="mt-2 text-sm text-mute">{hint}</p>}
    </div>
  );
}
