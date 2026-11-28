import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Mark, marks, type MarkName } from "@/components/Marks";
import { img } from "@/lib/projects";

export const metadata: Metadata = { title: "عن توسّم", description: "وكالة سعودية للاستراتيجية والهوية. التوسّم قراءة العلامات." };

// From the brand's voice guidelines: Clarity, Depth, Restraint, Authenticity.
const values = [
  { title: "الوضوح", text: "نقول الفكرة في جملة واحدة، ونصمّم ما يُفهم من أول نظرة." },
  { title: "العمق", text: "لا نبدأ من الشكل. نبدأ من البحث والمكان والناس." },
  { title: "الاتزان", text: "نحذف أكثر مما نضيف، ونترك المساحة تعمل." },
  { title: "الأصالة", text: "متجذّرون في الأرض والتراث، ومصمّمون للمستقبل." },
];

// The eight cave marks of the identity, each with the idea it carries.
const markMeaning: Record<MarkName, string> = {
  arch: "المدخل والحماية",
  flow: "الحركة والاستمرار",
  root: "الأصل والنمو",
  depth: "التفكير العميق",
  light: "الوضوح والبصيرة",
  trace: "المسار والأثر",
  fissure: "اللحظة الفاصلة",
  signal: "الإشارة الأولى",
};

export default function About() {
  return (
    <>
      <header className="wrap grid gap-12 pt-28 pb-16 md:grid-cols-12 md:gap-6 md:pt-36 md:pb-24">
        <div className="flex flex-col justify-end md:col-span-7">
          <p className="rise small-label">عن توسّم</p>
          <h1 className="rise statement mt-4" style={{ ["--d" as string]: "0.08s" }}>
            التوسّم:
            <br />
            قراءة العلامات.
          </h1>
          <p className="rise lead mt-8 max-w-xl" style={{ ["--d" as string]: "0.16s" }}>
            في العربية، المتوسّم هو من يرى في الشيء ما يدلّ على حقيقته. هذا ما نفعله مع كل علامة: نقرأ ما يميّزها، ثم نصنع منه هوية تُعرف وتبقى.
          </p>
        </div>
        <div className="rise md:col-span-5" style={{ ["--d" as string]: "0.2s" }}>
          <div className="arch relative aspect-[3/4] overflow-hidden bg-soft">
            <Image src={img("jeddah-villa", 8)} alt="" fill priority sizes="(min-width:768px) 40vw, 92vw" className="object-cover" />
          </div>
        </div>
      </header>

      <section className="px-6 py-24 md:px-[8vw] md:py-32">
        <h2 className="info text-mute">قيمنا</h2>
        <ul className="mt-8 grid gap-10 md:grid-cols-2 md:gap-x-16">
          {values.map((v) => (
            <li key={v.title} data-reveal>
              <p className="say-sm">{v.title}</p>
              <p className="info mt-1 text-mute">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* The marks of the cave, carved into stone */}
      <section className="bg-[#e7e3de] px-6 py-24 text-[#1e1e1c] md:px-[8vw] md:py-32">
        <h2 className="info opacity-70">علامات الكهف</h2>
        <p className="say-sm mt-2 max-w-3xl">ثماني علامات مستوحاة من نقوش الأرض، كل واحدة تحمل معنى.</p>
        <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-4">
          {(Object.keys(marks) as MarkName[]).map((m) => (
            <li key={m} className="text-center" data-reveal>
              <span className="carved mx-auto block w-[min(30vw,150px)] [--carve:#e7e3de]" aria-hidden="true">
                <Mark name={m} className="h-full w-full" />
              </span>
              <p className="say-sm mt-3">{marks[m].ar}</p>
              <p className="info opacity-70">{markMeaning[m]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap flex flex-wrap items-end justify-between gap-8 py-20 md:py-28">
        <p className="statement-sm max-w-[26ch]">نعمل مع المؤسسات الثقافية، والضيافة، والعقار، والمنتجات الفاخرة في المملكة والخليج.</p>
        <div className="flex gap-3">
          <Link href="/work" className="btn">
            شاهد الأعمال <span className="arr" aria-hidden="true">←</span>
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            تواصل معنا
          </Link>
        </div>
      </section>
    </>
  );
}
