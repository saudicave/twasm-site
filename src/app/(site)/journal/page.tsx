import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Inscription } from "@/components/Inscription";
import { journal } from "@/lib/projects";

export const metadata: Metadata = { title: "تفكير", description: "ما نتعلّمه ونحن نصنع." };

const ar = (n: number) => n.toLocaleString("ar-SA");

export default function JournalIndex() {
  const [lead, ...rest] = journal;
  return (
    <>
      <header className="wrap pt-28 pb-14 md:pt-36 md:pb-20">
        <p className="rise small-label">تفكير</p>
        <h1 className="rise statement mt-4 max-w-[14ch]" style={{ ["--d" as string]: "0.08s" }}>
          ما نتعلّمه ونحن نصنع.
        </h1>
        <div className="rise mt-8 overflow-hidden" style={{ ["--d" as string]: "0.16s" }}>
          <Inscription text="ما نتعلمه ونحن نصنع" repeat={2} className="text-lg" />
        </div>
      </header>

      {/* Lead story, full bleed */}
      <Link href={`/journal/${lead.slug}`} className="group relative block h-[80svh] min-h-[480px] overflow-hidden bg-black">
        <Image src={lead.image} alt="" fill priority sizes="100vw" className="object-cover opacity-90 transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-12 text-white">
          <p className="text-sm opacity-75">
            {lead.tag} · {ar(lead.read)} دقائق قراءة
          </p>
          <h2 className="statement mt-3 max-w-[18ch]">{lead.title}</h2>
        </div>
      </Link>

      <div className="wrap grid gap-x-6 gap-y-16 py-20 md:grid-cols-2 md:py-28">
        {rest.map((j) => (
          <Link key={j.slug} href={`/journal/${j.slug}`} className="group block" data-reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
              <Image src={j.image} alt="" fill sizes="(min-width:768px) 46vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <p className="mt-5 small-label">
              {j.tag} · {ar(j.read)} دقائق قراءة
            </p>
            <h2 className="statement-sm mt-2">{j.title}</h2>
            <p className="mt-3 line-clamp-2 leading-8 text-mute">{j.body}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
