import type { Metadata } from "next";
import { Buy } from "@/components/Buy";
import { ErrorNote, PageHeader, Price, Tick } from "@/components/kit";
import { getMember, payload, subscriptionActive } from "@/lib/member";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "خطط الاشتراك", description: "اشترك في أكاديمية توسّم وافتح كل الدورات." };

const period = (n: number) => (n === 1 ? "كل شهر" : n === 12 ? "كل سنة" : `كل ${n.toLocaleString("ar-SA")} أشهر`);
const perMonth = (price: number, months: number) => Math.round((price / months) * 100) / 100;

export default async function Plans({ searchParams }: PageProps<"/academy/plans">) {
  const { error } = await searchParams;
  const [p, member] = await Promise.all([payload(), getMember()]);
  const { docs: plans } = await p.find({ collection: "plans", where: { active: { equals: true } }, sort: "months", limit: 6, depth: 0 });
  const active = subscriptionActive(member);
  // The plan with the lowest monthly cost is the one we point to.
  const best = plans.length > 1 ? plans.reduce((a, b) => (perMonth(b.price, b.months) < perMonth(a.price, a.months) ? b : a)) : null;
  const monthly = plans.find((x) => x.months === 1);

  return (
    <>
      <PageHeader
        eyebrow="أكاديمية توسّم"
        title="اشتراك واحد، كل الدورات."
        lead={active ? "اشتراكك فعّال. التجديد الآن يضيف المدة بعد تاريخ انتهائه." : "تُفتح الدورات فور الدفع، ويمكنك التجديد متى شئت."}
      />
      <section className="px-6 pb-32 md:px-[8vw]">
        <ErrorNote error={error} />
        {plans.length === 0 ? (
          <p className="info text-mute">الخطط تُعلن قريبًا.</p>
        ) : (
          <ul className={`grid max-w-5xl gap-6 ${plans.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {plans.map((pl) => {
              const featured = best?.id === pl.id;
              const saving = featured && monthly && pl.months > 1 ? Math.round((1 - pl.price / (monthly.price * pl.months)) * 100) : 0;
              return (
                <li key={pl.id} className={`card flex flex-col ${featured ? "cave" : ""}`} data-reveal>
                  <div className="flex items-start justify-between gap-4">
                    <p className="say-sm">{pl.name}</p>
                    {featured && <span className="chip !bg-[#d7ccb8] !text-[#1e1e1c] !shadow-none">{saving > 0 ? `وفّر ${saving.toLocaleString("ar-SA")}٪` : "الأوفر"}</span>}
                  </div>
                  <Price amount={pl.price} period={period(pl.months)} className="mt-8" />
                  {pl.features?.length ? (
                    <ul className="info mt-8 space-y-2">
                      {pl.features.map((f) => (
                        <li key={f} className="flex gap-3">
                          <Tick className={featured ? "text-[#d7ccb8]" : undefined} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <div className="mt-auto pt-10">
                    <Buy kind="plans" id={pl.id} back="/academy/plans" label={active ? "جدّد" : "اشترك"} wide className={featured ? "btn !bg-[#e7e3de] !text-[#1e1e1c]" : "btn"} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
