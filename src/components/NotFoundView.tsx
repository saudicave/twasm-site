import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Engraving } from "@/components/Engraving";


// A closed arch: the outline is carved into the wall, but there is no opening to pass through.
const closedArch = "M 330 1300 L 330 620 A 170 170 0 0 1 670 620 L 670 1300 M 300 1300 L 700 1300";

/** The principle in absence: no opening, so nothing to read. The light passes once over bare rock. */
export function NotFoundView() {
  return (
    <main id="main" className="cave flex min-h-[100svh] flex-col items-center justify-center px-6 py-24 text-center">
      <Link href="/" aria-label="توسّم — الصفحة الرئيسية" className="mb-10">
        <Logo className="h-12 w-auto" arch="#d7ccb8" />
      </Link>
      <div className="arch h-[min(46svh,420px)] w-[min(60vw,280px)] overflow-hidden rounded-[22px]">
        <Engraving path={closedArch} height={1500} stone="#2a2825" sweep="once" label="قوس مغلق محفور في الصخر" />
      </div>
      <h1 className="say mt-12">هذا الطريق لم يُنحت بعد.</h1>
      <nav aria-label="طرق مفتوحة" className="info mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[#b7b3ac]">
        <Link href="/work" className="cave-link">الأعمال</Link>
        <Link href="/#programs" className="cave-link">الخدمات</Link>
        <Link href="/contact" className="cave-link">تواصل</Link>
      </nav>
    </main>
  );
}
