import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Inscription } from "@/components/Inscription";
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
          <div className="rise mt-8 overflow-hidden" style={{ ["--d" as string]: "0.24s" }}>
            <Inscription text="التوسم قراءة العلامات" className="text-lg" />
          </div>
        </div>
        <div className="rise md:col-span-5" style={{ ["--d" as string]: "0.2s" }}>
          <div className="arch relative aspect-[3/4] overflow-hidden bg-soft">
            <Image src={img("jeddah-villa", 8)} alt="" fill priority sizes="(min-width:768px) 40vw, 92vw" className="object-cover" />
          </div>
        </div>
      </header>

      <section className="border-t border-line py-20 md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <p className="small-label">قيمنا</p>
            <h2 className="statement-sm mt-3">أربع كلمات نرجع لها في كل قرار.</h2>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 md:col-span-8">
            {values.map((v) => (
              <li key={v.title} className="bg-bg p-7" data-reveal>
                <h3 className="statement-sm">{v.title}</h3>
                <p className="mt-3 leading-8 text-mute">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The marks of the cave: the identity's alphabet */}
      <section className="bg-soft py-20 md:py-28">
        <div className="wrap">
          <p className="small-label">علامات الكهف</p>
          <h2 className="statement-sm mt-3 max-w-[26ch]">ثماني علامات مستوحاة من نقوش الأرض، كل واحدة تحمل معنى.</h2>
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {(Object.keys(marks) as MarkName[]).map((m) => (
              <li key={m} className="flex aspect-square flex-col items-center justify-center gap-4 rounded-[20px] bg-bg p-4 text-center" data-reveal>
                <Mark name={m} className="h-12 w-12 text-accent" />
                <div>
                  <p className="text-lg">{marks[m].ar}</p>
                  <p className="text-sm text-mute">{markMeaning[m]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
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
