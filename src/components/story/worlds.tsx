/**
 * The script of every world: which scenes it uses, in which order, and why.
 * The home page stays neutral; entering a project hands the whole site to it.
 */

import Image from "next/image";
import type { ReactNode } from "react";
import { img, type Project } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { Curtain, Runner, Poses } from "./signature";
import { Film, Decompose, Transform, Zoom, Fan, Trail, Stamp, Walkthrough, Slats, Gallery, type Chapter } from "./scenes";

const shots = (p: Project, ns: number[]) => ns.map((n) => ({ src: img(p.slug, n), caption: p.captions?.[n - 1] }));
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/** A quiet opening for a world without a signature scene: its title, then one image across the screen. */
export function Opening({ p, image }: { p: Project; image: string }) {
  return (
    <header>
      <div className="px-6 pt-32 pb-14 md:px-[8vw] md:pt-40 md:pb-20">
        <p className="info rise opacity-70">{p.nameAr} · {p.client}</p>
        <h1 className="say font-world rise mt-2" style={{ ["--d" as string]: "0.08s" }}>{p.title}</h1>
      </div>
      <div className="relative h-[86svh] min-h-[440px] w-full overflow-hidden">
        <Image src={image} alt={`${p.nameAr} — ${p.discipline}`} fill priority sizes="100vw" className="object-cover" />
      </div>
    </header>
  );
}

/** The idea behind the world, said once in Naskh. */
export function Idea({ p, title }: { p: Project; title?: string }) {
  return (
    <section className="px-6 py-24 md:px-[8vw] md:py-36">
      {title && <h2 className="say-sm font-world mb-8 max-w-3xl" data-reveal>{title}</h2>}
      <p className="say-sm max-w-4xl opacity-90" data-reveal>{p.body}</p>
    </section>
  );
}

/** The facts, as one credits line at the end. */
export function Credits({ p }: { p: Project }) {
  return (
    <p className="info px-6 pt-10 pb-20 opacity-70 md:px-[8vw]">
      {p.nameAr} <span className="latin">/ {p.name}</span> · {p.discipline} · {p.scope.join("، ")}
    </p>
  );
}

/** Worlds whose first scene has no visible page title get one for screen readers. */
export const H1 = ({ p }: { p: Project }) => <h1 className="sr-only">{p.nameAr} — {p.title}</h1>;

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
        <Credits p={p} />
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
      <Credits p={p} />
    </>
  ),

  /* Urwa — everything starts from one knot: walk into the detail */
  urwa: (p) => (
    <>
      <H1 p={p} />
      <Zoom wide={img(p.slug, 4)} detail={img(p.slug, 12)} origin="56% 62%" lines={["العقدة.", "ضفيرة واحدة، وطرفان. منها يبدأ كل شيء في عروة."]} alt={["حقيبة عروة", "عقدة الجلد عن قرب"]} />
      <Idea p={p} />
      <Gallery alt="عروة" chapters={[{ n: "Editorial", title: "الصقر المبرقع يحرس التفاصيل.", shots: shots(p, [3, 2, 5, 6, 7, 9, 10]) }]} />
      <Credits p={p} />
    </>
  ),

  /* Velidé — the tail is seen before the cat: a striped line carries the world */
  velide: (p) => (
    <>
      <H1 p={p} />
      <Trail images={range(2, 12).map((n) => img(p.slug, n))} title="اتبع الذيل." stripe={["#e8dcc6", "#6b4a2b"]} alt="مشهد من ڤيلايد" />
      <Idea p={p} />
      <Credits p={p} />
    </>
  ),

  /* Wahed — eight faces of one flacon: a closed stack opens */
  wahed: (p) => (
    <>
      <H1 p={p} />
      <Fan images={range(2, 9).map((n) => img(p.slug, n))} title="ثمانية أوجه لعطر واحد." alt="وجه من هوية واحد" />
      <Idea p={p} />
      <Gallery alt="واحد" chapters={[{ n: "The Collection", title: "من الغطاء إلى الواجهة.", shots: shots(p, [14, 10, 11, 12, 13, 15]) }]} />
      <Credits p={p} />
    </>
  ),

  /* CharBull — a loud seal: every application is stamped in */
  charbull: (p) => (
    <>
      <Opening p={p} image={img(p.slug, 2)} />
      <Idea p={p} />
      <Stamp images={range(1, 9).filter((n) => n !== 2).map((n) => img(p.slug, n))} captions={p.captions?.filter((_, i) => i !== 1)} title="كل قطعة تحمل الختم." alt="تشاربول" />
      <Credits p={p} />
    </>
  ),

  /* Jeddah Villa — the same house through a day, then a walk inside */
  "jeddah-villa": (p) => (
    <>
      <H1 p={p} />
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
      <Credits p={p} />
    </>
  ),

  /* Villa 27 — three views revealed through the house's own timber fins */
  "villa-27": (p) => (
    <>
      <H1 p={p} />
      <Slats images={range(1, 3).map((n) => img(p.slug, n))} captions={p.captions!} title={p.title} />
      <Idea p={p} />
      <Credits p={p} />
    </>
  ),
};

export function World({ p }: { p: Project }) {
  const script = scripts[p.slug];
  return <>{script ? script(p) : <Opening p={p} image={img(p.slug, 1)} />}</>;
}
