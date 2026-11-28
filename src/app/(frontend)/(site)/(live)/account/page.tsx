import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { Course, Order, Plan, Product } from "@/payload-types";
import { getMember, payload, sar, subscriptionActive } from "@/lib/member";
import { LogoutButton } from "./AuthForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "حسابي" };

const date = (d: string) => new Date(d).toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" });
const statusLabel: Record<string, string> = { pending: "بانتظار الدفع", paid: "مدفوع", failed: "لم يكتمل", refunded: "مسترجع" };
const shipLabel: Record<string, string> = { waiting: "قيد التجهيز", shipped: "تم الشحن", delivered: "تم التسليم" };

export default async function Account({ searchParams }: PageProps<"/account">) {
  const member = await getMember();
  if (!member) redirect("/account/login?next=/account");
  const { paid } = await searchParams;

  const p = await payload();
  const full = await p.findByID({ collection: "members", id: member.id, depth: 1, overrideAccess: true });
  const { docs: orders } = await p.find({ collection: "orders", where: { member: { equals: member.id } }, sort: "-createdAt", limit: 50, depth: 1, overrideAccess: true });
  const courses = (full.courses ?? []).filter((c): c is Course => typeof c === "object");
  const products = (full.products ?? []).filter((x): x is Product => typeof x === "object");
  const plan = typeof full.plan === "object" ? (full.plan as Plan) : null;
  const active = subscriptionActive(full);

  const itemName = (o: Order) => {
    const v = o.item.value;
    if (typeof v !== "object") return "—";
    return "title" in v ? v.title : "name" in v ? v.name : "—";
  };

  return (
    <>
      <header className="px-6 pt-36 pb-16 md:px-[8vw] md:pt-44">
        {paid && (
          <p role="status" className="info mb-8 rounded-[14px] bg-[#0e4b3b] px-5 py-4 text-[#e7e3de]">
            تمّ الدفع بنجاح. ما اشتريته صار في حسابك.
          </p>
        )}
        <p className="info text-mute">حسابي</p>
        <h1 className="say mt-2">أهلًا {full.name || ""}.</h1>
        <p className="info mt-2 text-mute" dir="ltr">
          {full.email}
        </p>
      </header>

      <section className="border-t border-line px-6 py-16 md:px-[8vw]">
        <h2 className="info text-mute">الاشتراك</h2>
        {active && full.subscriptionEnds ? (
          <p className="say-sm mt-3">
            {plan?.name ?? "اشتراك"} فعّال حتى {date(full.subscriptionEnds)}.
          </p>
        ) : (
          <div className="mt-3">
            <p className="say-sm">لا يوجد اشتراك فعّال.</p>
            <Link href="/academy/plans" className="btn mt-6">
              اختر خطة
            </Link>
          </div>
        )}
      </section>

      <section className="border-t border-line px-6 py-16 md:px-[8vw]">
        <h2 className="info text-mute">دوراتي</h2>
        {courses.length ? (
          <ul className="mt-4 space-y-3">
            {courses.map((c) => (
              <li key={c.id}>
                <Link href={`/academy/courses/${c.slug}`} className="say-sm underline-offset-[0.4em] hover:underline">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="info mt-3 text-mute">{active ? "كل دورات الاشتراك مفتوحة لك من صفحة الأكاديمية." : "لم تشترِ دورات بعد."}</p>
        )}
      </section>

      <section className="border-t border-line px-6 py-16 md:px-[8vw]">
        <h2 className="info text-mute">مشترياتي</h2>
        {products.length ? (
          <ul className="mt-4 space-y-4">
            {products.map((x) => (
              <li key={x.id} className="flex flex-wrap items-baseline justify-between gap-4">
                <Link href={`/store/${x.slug}`} className="say-sm">
                  {x.title}
                </Link>
                {x.kind === "digital" && x.file ? (
                  <a href={`/download/${x.id}`} className="btn btn-ghost">
                    تنزيل الملف
                  </a>
                ) : (
                  <span className="info text-mute">منتج مادي</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="info mt-3 text-mute">لا توجد مشتريات بعد.</p>
        )}
      </section>

      {orders.length > 0 && (
        <section className="border-t border-line px-6 py-16 md:px-[8vw]">
          <h2 className="info text-mute">الطلبات</h2>
          <ul className="mt-4 divide-y divide-line">
            {orders.map((o) => (
              <li key={o.id} className="info flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                <span>
                  #{o.id} · {itemName(o)}
                </span>
                <span className="text-mute">
                  {sar(o.amount)} · {statusLabel[o.status ?? "pending"]}
                  {o.status === "paid" && o.shipping?.address ? ` · ${shipLabel[o.shipping.status ?? "waiting"]}` : ""} · {date(o.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="px-6 pb-28 md:px-[8vw]">
        <LogoutButton />
      </div>
    </>
  );
}
