import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Mark, marks, type MarkName } from "@/components/Marks";
import { img } from "@/lib/projects";
import { getProjects } from "@/lib/cms";

export const metadata: Metadata = { title: "عن توسّم", description: "التوسّم قراءة العلامات: نقرأ في كل علامة سِمة واحدة، ونبني عليها كل شيء." };

/** How we work: specific commitments, not adjectives any studio could claim. */
const method = [
  {
    title: "سِمة واحدة لكل علامة.",
    text: "قبل أي شكل، نبحث عن الصفة الواحدة التي تميّز العلامة عن كل من حولها. منها يولد الاسم والشكل والصوت، ولا يدخل المشروع شيء لا يخدمها.",
  },
  {
    title: "عدد محدود من المشاريع.",
    text: "نقبل كل عام ما نستطيع أن نمنحه وقته كاملًا. هكذا يبقى كل مشروع بين أيدي الفريق نفسه من الجلسة الأولى إلى يوم الإطلاق.",
  },
  {
    title: "نبقى بعد الإطلاق.",
    text: "الهوية لا تنتهي بتسليم الملفات. نضع أنظمتها وحوكمتها، ونرافقها حتى تبقى متّسقة في كل نقطة تواصل.",
  },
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

export default async function About() {
  const projects = (await getProjects()).filter((p) => p.sima?.[0]);
  return (
    <>
      <header className="grid gap-12 px-6 pt-36 pb-20 md:grid-cols-12 md:gap-6 md:px-[8vw] md:pt-44 md:pb-28">
        <div className="flex flex-col justify-end md:col-span-7">
          <p className="info rise text-mute">عن توسّم</p>
          <h1 className="say rise mt-2" style={{ ["--d" as string]: "0.06s" }}>
            التوسّم:
            <br />
            قراءة العلامات.
          </h1>
          <p className="info rise mt-6 max-w-xl" style={{ ["--d" as string]: "0.12s" }}>
            في العربية، المتوسّم هو من يرى في الشيء ما يدلّ على حقيقته. هذا ما نفعله مع كل علامة: نقرأ ما يميّزها، ثم نصنع منه هوية تُعرف وتبقى.
          </p>
        </div>
        <div className="md:col-span-5">
          <div className="arch relative aspect-[3/4] overflow-hidden bg-soft">
            <Image src={img("mh", 7)} alt="" fill priority sizes="(min-width:768px) 40vw, 92vw" className="object-cover" />
          </div>
        </div>
      </header>

      {/* The method, said plainly */}
      <section className="px-6 pb-28 md:px-[8vw] md:pb-36">
        <ol className="grid gap-14 md:grid-cols-3 md:gap-12">
          {method.map((m, i) => (
            <li key={m.title} data-reveal>
              <p className="text-[0.95rem] text-mute">{(i + 1).toLocaleString("ar-SA")}</p>
              <p className="say-sm mt-2">{m.title}</p>
              <p className="info mt-3 text-mute">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* The proof: the trait we read in each brand */}
      {projects.length > 0 && (
        <section className="cave px-6 py-28 md:px-[8vw] md:py-40">
          <h2 className="info cave-mute">السِّمات التي قرأناها</h2>
          <ul className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug} data-reveal>
                <Link href={`/work/${p.slug}`} className="group block">
                  <span className="block text-[clamp(3rem,6vw,5.5rem)] leading-[1.15] font-extralight transition-opacity group-hover:opacity-80">{p.sima[0]}</span>
                  <span className="info cave-mute mt-1 block">
                    {p.nameAr} · {p.sima[1] || p.client}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* The marks of the cave, carved into stone */}
      <section className="marks-band bg-[#e7e3de] px-6 py-24 text-[#1e1e1c] md:px-[8vw] md:py-32">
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

      <section className="px-6 py-24 md:px-[8vw] md:py-32">
        <p className="say-md max-w-[24ch]">نعمل مع المؤسسات الثقافية، والضيافة، والعقار، والمنتجات الفاخرة في المملكة والخليج.</p>
      </section>
    </>
  );
}
