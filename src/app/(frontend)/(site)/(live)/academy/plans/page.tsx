import type { Metadata } from "next";
import { Buy, ErrorNote } from "@/components/Buy";
import { getMember, payload, sar, subscriptionActive } from "@/lib/member";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "خطط الاشتراك", description: "اشترك في أكاديمية توسّم وافتح كل الدورات." };

const months = (n: number) => (n === 1 ? "شهر" : n === 12 ? "سنة" : n === 2 ? "شهران" : `${n.toLocaleString("ar-SA")} أشهر`);

export default async function Plans({ searchParams }: PageProps<"/academy/plans">) {
  const { error } = await searchParams;
  const [p, member] = await Promise.all([payload(), getMember()]);
  const { docs: plans } = await p.find({ collection: "plans", where: { active: { equals: true } }, sort: "price", limit: 20 });
  const active = subscriptionActive(member);

  return (
    <>
      <header className="px-6 pt-36 pb-16 md:px-[8vw] md:pt-44">
        <p className="info rise text-mute">أكاديمية توسّم</p>
        <h1 className="say rise mt-2">اشتراك واحد، كل الدورات.</h1>
        <p className="info rise mt-3 max-w-xl text-mute">
          {active ? "اشتراكك فعّال. التجديد الآن يضيف المدة بعد تاريخ انتهائه." : "اختر المدة التي تناسبك. تُفتح الدورات فور الدفع."}
        </p>
      </header>
      <section className="px-6 pb-28 md:px-[8vw]">
        <ErrorNote error={error} />
        {plans.length === 0 ? (
          <p className="say-sm">الخطط تُعلن قريبًا.</p>
        ) : (
          <ul className="grid gap-6 md:grid-cols-3">
            {plans.map((pl) => (
              <li key={pl.id} className="flex flex-col rounded-[22px] bg-soft p-8" data-reveal>
                <p className="say-sm">{pl.name}</p>
                <p className="info text-mute">{months(pl.months)}</p>
                <p className="say mt-6">{sar(pl.price)}</p>
                {pl.features?.length ? (
                  <ul className="info mt-6 space-y-2">
                    {pl.features.map((f) => (
                      <li key={f}>— {f}</li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-auto pt-10">
                  <Buy kind="plans" id={pl.id} back="/academy/plans" label={active ? "جدّد" : "اشترك"} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
