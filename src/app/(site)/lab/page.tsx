import Link from "next/link";
import type { Metadata } from "next";
import { Mark, type MarkName } from "@/components/Marks";
import Image from "next/image";
import { graduationProjects } from "@/lib/graduation";
import { WorldTheme } from "@/components/story/WorldTheme";

export const metadata: Metadata = { title: "مختبر توسّم", description: "برنامج للطلاب والخريجين السعوديين: نختار مشاريع واعدة، نرشد أصحابها، ونعرضها بأسمائهم." };

const tracks: { title: string; mark: MarkName }[] = [
  { title: "الهويات والتصميم الجرافيكي", mark: "arch" },
  { title: "العمارة والتصميم المكاني", mark: "depth" },
  { title: "المنتجات والحرفة", mark: "root" },
  { title: "الفنون والوسائط الرقمية", mark: "light" },
];

const steps = [
  { title: "التقديم", text: "ترسل مشروعك وفكرته ورابطًا يعرضه بوضوح." },
  { title: "الاختيار", text: "نراجع الأصالة ووضوح الفكرة وما يمكن أن تضيفه." },
  { title: "الإرشاد", text: "جلسات نقد وتوجيه مع مصممي توسّم." },
  { title: "التطوير", text: "نطوّر المشروع وطريقة عرضه معًا." },
  { title: "النشر", text: "نعرضه باسمك، مع توضيح دور توسّم بدقة." },
  { title: "الفرص", text: "تدريب أو تعاون مهني مدفوع لمن يناسب." },
];


export default function LabPage() {
  return (
    <>
      <WorldTheme bg="#14110f" ink="#f2efe9" />
      {/* Opening: the one dark place on the site */}
      <header className="bg-[#14110f] text-[#f2efe9]">
        <div className="wrap grid min-h-[88svh] items-end gap-12 pt-28 pb-16 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-9">
            <p className="rise text-sm opacity-60">مختبر توسّم</p>
            <h1 className="rise statement mt-4" style={{ ["--d" as string]: "0.08s" }}>
              فكرتك تستحق
              <br />
              أن تُرى.
            </h1>
            <p className="rise mt-6 max-w-lg leading-8 opacity-75" style={{ ["--d" as string]: "0.16s" }}>
              برنامج للطلاب والخريجين السعوديين، تحت إشراف الوكالة. نختار مشاريع واعدة، نرشد أصحابها، ونعرضها بأسمائهم.
            </p>
          </div>
        </div>
      </header>

      {/* Tracks */}
      <section className="px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">المسارات</h2>
        <ul className="mt-8 grid gap-x-12 gap-y-6 sm:grid-cols-2">
          {tracks.map((t) => (
            <li key={t.title} className="flex items-center gap-4" data-reveal>
              <Mark name={t.mark} className="h-9 w-9 shrink-0 text-accent" />
              <span className="say-sm">{t.title}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section className="bg-soft px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">آلية التعاون</h2>
        <ol className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <li key={s.title} className="border-t border-ink pt-5" data-reveal>
              <h3 className="say-sm">{s.title}</h3>
              <p className="info mt-2 text-mute">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Graduation projects */}
      <section id="graduation" className="scroll-mt-20 px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">مشاريع التخرج</h2>
        {graduationProjects.length === 0 ? (
          <div className="mt-6 max-w-3xl">
            <p className="say-sm">أول مشاريع التخرج تُعرض هنا، بأسماء أصحابها.</p>
            <p className="info mt-3 text-mute">نستقبل مشاريع تخرج من طلاب الجامعات السعودية في المسارات الأربعة. كل مشروع يُنشر بعد موافقة صاحبه، مع توضيح دور توسّم بدقة.</p>
          </div>
        ) : (
          <ul className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {graduationProjects.map((g) => (
              <li key={g.slug} data-reveal>
                <div className="arch relative aspect-[3/4] overflow-hidden bg-soft">
                  <Image src={g.images[0]} alt={`${g.title} — ${g.student}`} fill sizes="(min-width:768px) 46vw, 92vw" className="object-cover" />
                </div>
                <p className="say-sm mt-5">{g.title}</p>
                <p className="info text-mute">
                  {g.student} · {g.university} · {g.year.toLocaleString("ar-SA", { useGrouping: false })}
                </p>
                <p className="info mt-1">{g.idea}</p>
                <p className="info mt-1 text-mute">دور توسّم: {g.twasmRole}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Rights and the first batch */}
      <section className="wrap grid gap-10 py-20 md:grid-cols-12 md:gap-6 md:py-28">
        <div className="md:col-span-6">
          <p className="small-label">حقوقك</p>
          <h2 className="statement-sm mt-3">العمل باسمك، دائمًا.</h2>
          <p className="mt-5 max-w-lg leading-8 text-mute">
            التقديم وحده لا يعني النشر أو القبول. حين نتفق على التعاون نحدد نطاقه ونسبة العمل لأصحابه بدقة، ولا يُستخدم أي عمل تجاريًا دون اتفاق مكتوب.
          </p>
        </div>
        <div className="md:col-span-6">
          <p className="small-label">الدفعة الأولى</p>
          <p className="statement-sm mt-3">المعرض يبدأ بأول تعاون.</p>
          <p className="mt-4 leading-8 text-mute">لم تُنشر مشاريع طلابية بعد. هذه المساحة ستعرض الأعمال المختارة بأسماء أصحابها، بعد موافقتهم.</p>
          <Link href="/contact" className="btn mt-8">
            قدّم مشروعك <span className="arr" aria-hidden="true">←</span>
          </Link>
        </div>
      </section>
    </>
  );
}
