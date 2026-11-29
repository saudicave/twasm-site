import type { Metadata } from "next";
import { PageHeader } from "@/components/kit";
import { dadanAlphabet } from "@/lib/inscribe";
import { NameCarver } from "./NameCarver";

export const metadata: Metadata = {
  title: "اكتب اسمك بخط دادان",
  description: "معجم الحروف الدادنية، الخط الذي حُفر على صخور العُلا، واكتب اسمك به منحوتًا في الحجر.",
};

/** The script of the cave: a small dictionary, and your own name carved in it. */
export default function Dadan() {
  return (
    <>
      <PageHeader
        tone="cave"
        eyebrow="خط دادان"
        title="اكتب اسمك بخط الصخر."
        lead="دادان مملكة عربية قديمة في العُلا. كتب أهلها على الصخر بخط يُعرف اليوم بالخط الدادني، ومنه أخذ توسّم نقوشه. اكتب اسمك، ونحفره لك في الحجر."
      />

      <section className="px-6 py-20 md:px-[8vw] md:py-28">
        <NameCarver />
      </section>

      <section className="border-t border-line px-6 py-20 md:px-[8vw] md:py-28">
        <h2 className="say-sm">معجم الحروف</h2>
        <p className="info mt-2 max-w-2xl text-mute">لكل حرف عربي ما يقابله في الخط الدادني. يُكتب من اليمين إلى اليسار مثل العربية، ولا تتصل حروفه.</p>
        <ul className="mt-12 grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-4 md:grid-cols-7">
          {dadanAlphabet.map((l) => (
            <li key={l.ar} className="text-center">
              <span className="block text-[clamp(2.4rem,4vw,3.4rem)] leading-none [font-family:var(--font-dadan),serif]" aria-hidden="true">
                {l.glyph}
              </span>
              <span className="mt-3 block text-[1.4rem] font-medium">{l.ar}</span>
              <span className="block text-sm text-mute">{l.name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-16 max-w-2xl text-sm leading-7 text-mute">
          هذا تحويل حرفي تقريبي لأغراض جمالية، يعتمد الحروف كما وردت في معيار يونيكود للخط العربي الشمالي القديم. الحروف التي لا مقابل لها، والحركات والهمزات، لا تُكتب. للاستعمال العلمي يُرجع إلى المختصين في النقوش.
        </p>
      </section>
    </>
  );
}
