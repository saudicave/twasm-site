import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Inscription } from "@/components/Inscription";
import { Mark, type MarkName } from "@/components/Marks";
import { img } from "@/lib/projects";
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

const ar = (n: number) => n.toLocaleString("ar-SA");

export default function LabPage() {
  return (
    <>
      <WorldTheme bg="#14110f" ink="#f2efe9" />
      {/* Opening: the one dark place on the site */}
      <header className="bg-[#14110f] text-[#f2efe9]">
        <div className="wrap grid min-h-[88svh] items-end gap-12 pt-28 pb-16 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-7">
            <p className="rise text-sm opacity-60">مختبر توسّم</p>
            <h1 className="rise statement mt-4" style={{ ["--d" as string]: "0.08s" }}>
              فكرتك تستحق
              <br />
              أن تُرى.
            </h1>
            <p className="rise mt-6 max-w-lg leading-8 opacity-75" style={{ ["--d" as string]: "0.16s" }}>
              برنامج للطلاب والخريجين السعوديين، تحت إشراف الوكالة. نختار مشاريع واعدة، نرشد أصحابها، ونعرضها بأسمائهم.
            </p>
            <div className="rise mt-8 overflow-hidden opacity-70" style={{ ["--d" as string]: "0.24s" }}>
              <Inscription text="فكرتك تستحق أن ترى" className="!text-white/50 ![text-shadow:none]" />
            </div>
          </div>
          <div className="rise md:col-span-5" style={{ ["--d" as string]: "0.2s" }}>
            <div className="arch relative aspect-[3/4] overflow-hidden">
              <Image src={img("caracal", 8)} alt="" fill priority sizes="(min-width:768px) 40vw, 92vw" className="object-cover" />
            </div>
          </div>
        </div>
      </header>

      {/* Tracks */}
      <section className="wrap py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <p className="small-label">المسارات</p>
            <h2 className="statement-sm mt-3">أربعة مسارات، وباب واحد.</h2>
          </div>
          <ul className="grid grid-cols-2 gap-4 md:col-span-8">
            {tracks.map((t) => (
              <li key={t.title} className="flex aspect-[5/3] flex-col justify-between rounded-[20px] border border-line p-6" data-reveal>
                <Mark name={t.mark} className="h-9 w-9 text-accent" />
                <p className="text-lg leading-7">{t.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-soft py-20 md:py-28">
        <div className="wrap">
          <p className="small-label">آلية التعاون</p>
          <h2 className="statement-sm mt-3">ست خطوات، من الفكرة إلى المعرض.</h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-bg p-7" data-reveal>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-line text-lg">{ar(i + 1)}</span>
                <h3 className="h3 mt-5">{s.title}</h3>
                <p className="mt-2 leading-8 text-mute">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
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
        <div className="rounded-[20px] bg-soft p-8 md:col-span-6">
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
