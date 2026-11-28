/**
 * The script of every world: which scenes it uses, in which order, and why.
 * The home page stays neutral; entering a project hands the whole site to it.
 */

import Image from "next/image";
import type { ReactNode } from "react";
import { Words } from "@/components/Words";
import { Seal, marks } from "@/components/Marks";
import { img, type Project } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { Curtain, Runner, Poses } from "./signature";
import { Film, Decompose, Transform, Zoom, Fan, Trail, Stamp, Walkthrough, Slats, Gallery, type Chapter } from "./scenes";

const shots = (p: Project, ns: number[]) => ns.map((n) => ({ src: img(p.slug, n), caption: p.captions?.[n - 1] }));
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/** Opening block used by worlds without a signature opening. */
function Intro({ p, image = img(p.slug, 1) }: { p: Project; image?: string }) {
  return (
    <header className="wrap grid min-h-[100svh] items-end gap-10 pt-28 pb-12 md:grid-cols-[1.15fr_1fr]">
      <div>
        <div className="mb-8 flex items-center gap-4" data-reveal data-delay="0.3">
          <Seal name={p.mark} flat className="h-12 w-12" />
          <p className="eyebrow opacity-70">
            {p.index} / {p.name} · {marks[p.mark].en}
          </p>
        </div>
        <h1 className="display font-world">
          <Words text={p.title} delay={0.15} />
        </h1>
        <p className="lead mt-8 max-w-lg opacity-85" data-reveal data-delay="0.5">
          {p.lead}
        </p>
      </div>
      <div className="frame aspect-[4/5] w-full md:max-h-[76svh] md:justify-self-end" data-clip>
        <Image src={image} alt={`${p.nameAr} — ${p.discipline}`} fill priority sizes="(min-width:768px) 45vw, 92vw" />
      </div>
    </header>
  );
}

/** The idea behind the world, with its facts. */
function Idea({ p, title }: { p: Project; title?: string }) {
  return (
    <section className="wrap grid gap-12 py-24 md:grid-cols-[1fr_2fr] md:py-36">
      <dl className="grid h-fit grid-cols-2 gap-y-8 text-sm md:grid-cols-1" data-reveal>
        <div>
          <dt className="opacity-60">المشروع</dt>
          <dd className="mt-1 text-lg">
            {p.nameAr} <span className="latin opacity-70">/ {p.name}</span>
          </dd>
        </div>
        <div>
          <dt className="opacity-60">المجال</dt>
          <dd className="mt-1 text-lg">{p.discipline}</dd>
        </div>
        <div className="col-span-2 md:col-span-1">
          <dt className="opacity-60">النطاق</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {p.scope.map((s) => (
              <span key={s} className="rounded-full border border-current/30 px-3 py-1">
                {s}
              </span>
            ))}
          </dd>
        </div>
        <div className="col-span-2 md:col-span-1">
          <dt className="opacity-60">ألوان العالم</dt>
          <dd className="mt-3 flex gap-2">
            {p.palette.map(([hex, name]) => (
              <span key={hex} title={name} className="h-7 w-7 rounded-full border border-current/20" style={{ background: hex }} />
            ))}
          </dd>
        </div>
      </dl>
      <div>
        {title && <h2 className="h2 font-world mb-8">{title}</h2>}
        <Words as="p" className="h3 !leading-[1.75] font-light" text={p.body} />
      </div>
    </section>
  );
}

const scripts: Record<string, (p: Project) => ReactNode> = {
  /* MH — the identity is the act of revealing: curtain → film → chapters → system */
  mh: (p) => {
    const chapters: Chapter[] = [
      { n: "01 — The Invitation", title: "تبدأ قبل الوصول.", text: "ورقة، تذكرة، ووعد بما ينتظر.", shots: shots(p, [1, 5, 3]) },
      { n: "02 — The Arrival", title: "ثم يصبح لها مكان.", text: "من المدينة، إلى المدخل، إلى الداخل.", shots: shots(p, [6, 7, 4, 8]) },
      { n: "03 — The Reveal", title: "حين يأخذ الرسم حيّزًا.", text: "الفكرة تُرى من أكثر من جهة.", shots: shots(p, [11, 15, 14]) },
      { n: "04 — What Remains", title: "ينتهي اللقاء. وتستمر الحكاية.", text: "آخر ضوء، تسجيل يُعاد، وذكرى تحمل الهوية خارج المكان.", shots: shots(p, [19, 20, 18, 13]) },
    ];
    return (
      <>
        <Curtain curtain={asset("/world/mh/mh-curtain.webp")} eyebrow="MH — The Art of Reveal" title="فنّ الظهور." lead={p.lead} skipTo="#mh-film" />
        <Idea p={p} title="الستارة ليست خلفية. إنها بداية العلاقة." />
        <div id="mh-film">
          <Film src={asset("/world/mh/mh-motion.mp4")} poster={asset("/world/mh/mh-motion-poster.webp")} title="دع الهوية تتحدث." caption="فيلم عرض الهوية · مونتاج من مشاهد المشروع" />
        </div>
        <Gallery chapters={chapters} alt="MH" />
        <Decompose palette={p.palette} word="فنّ الظهور" latin="The Art of Reveal" title="من التفصيل إلى النظام" />
      </>
    );
  },

  /* Caracal — follow the character: the run → raw object → branded → poses → family */
  caracal: (p) => (
    <>
      <Runner
        land={asset("/world/caracal/landscape.webp")}
        sprite={asset("/world/caracal/run.webp")}
        title="اتبع طبيعته."
        lines={["يقظ.", "فضولي.", "وحاضر حتى في سكونه."]}
      />
      <Idea p={p} title="شخصية لها أثر. وهوية لها طبع." />
      <Transform
        before={asset("/world/caracal/cup-unbranded.webp")}
        after={asset("/world/caracal/cup-portrait.webp")}
        beats={["02", "المنتج الخام", "03", "ولادة المنتج"]}
        alt={["كوب بلا هوية", "الكوب نفسه وعليه رأس الوشق"]}
      />
      <Poses
        poses={[
          { src: asset("/world/caracal/illustration-19-awakening.webp"), word: "يقظة", latin: "Awakening" },
          { src: asset("/world/caracal/illustration-20-listening.webp"), word: "إنصات", latin: "Listening" },
          { src: asset("/world/caracal/illustration-22-leap.webp"), word: "وثبة", latin: "Leap" },
          { src: asset("/world/caracal/illustration-24-stillness.webp"), word: "سكون", latin: "Stillness" },
        ]}
      />
      <Gallery
        alt="كاراكال"
        chapters={[
          { n: "05 — Family", title: "من العالم، إلى اليد.", text: "ورق، خزف، وتغليف. تتغيّر الخامة، وتبقى الشخصية حاضرة.", shots: shots(p, [1, 2, 9, 5, 6, 10, 11, 8]) },
        ]}
      />
    </>
  ),

  /* Urwa — everything starts from one knot: walk into the detail */
  urwa: (p) => (
    <>
      <Intro p={p} />
      <Zoom wide={img(p.slug, 4)} detail={img(p.slug, 8)} origin="56% 62%" lines={["العقدة.", "ضفيرة واحدة، وطرفان. منها يبدأ كل شيء في عروة."]} alt={["حقيبة عروة", "عقدة الجلد عن قرب"]} />
      <Idea p={p} />
      <Gallery alt="عروة" chapters={[{ n: "Editorial", title: "الصقر المبرقع يحرس التفاصيل.", shots: shots(p, [2, 3, 5, 6, 7, 9, 10]) }]} />
    </>
  ),

  /* Velidé — the tail is seen before the cat: a striped line carries the world */
  velide: (p) => (
    <>
      <Intro p={p} />
      <Idea p={p} />
      <Trail images={range(2, 12).map((n) => img(p.slug, n))} title="اتبع الذيل." stripe={["#e8dcc6", "#6b4a2b"]} alt="مشهد من ڤيلايد" />
    </>
  ),

  /* Wahed — eight faces of one flacon: a closed stack opens */
  wahed: (p) => (
    <>
      <Intro p={p} />
      <Fan images={range(2, 9).map((n) => img(p.slug, n))} title="ثمانية أوجه لعطر واحد." alt="وجه من هوية واحد" />
      <Idea p={p} />
      <Gallery alt="واحد" chapters={[{ n: "The Collection", title: "من الغطاء إلى الواجهة.", shots: shots(p, [10, 11, 12, 13, 14, 15]) }]} />
    </>
  ),

  /* CharBull — a loud seal: every application is stamped in */
  charbull: (p) => (
    <>
      <Intro p={p} image={img(p.slug, 10)} />
      <Idea p={p} />
      <Stamp images={range(1, 9).map((n) => img(p.slug, n))} captions={p.captions} title="كل قطعة تحمل الختم." alt="تشاربول" />
    </>
  ),

  /* Jeddah Villa — the same house through a day, then a walk inside */
  "jeddah-villa": (p) => (
    <>
      <Intro p={p} />
      <Transform
        mode="fade"
        before={img(p.slug, 1)}
        after={img(p.slug, 10)}
        beats={["01", "نهار صريح", "02", "غسق هادئ"]}
        alt={["الواجهة نهارًا", "الواجهة نفسها عند الغسق"]}
        frame="aspect-[3/2] w-[min(88vw,120svh)]"
      />
      <Idea p={p} />
      <Walkthrough images={range(2, 9).map((n) => img(p.slug, n))} captions={p.captions!.slice(1, 9)} title="من الشارع، إلى الداخل." />
    </>
  ),

  /* Villa 27 — three views revealed through the house's own timber fins */
  "villa-27": (p) => (
    <>
      <h1 className="sr-only">
        {p.nameAr} — {p.title}
      </h1>
      <Slats images={range(1, 3).map((n) => img(p.slug, n))} captions={p.captions!} title={p.title} />
      <Idea p={p} />
    </>
  ),
};

export function World({ p }: { p: Project }) {
  const script = scripts[p.slug];
  return <>{script ? script(p) : <Intro p={p} />}</>;
}
