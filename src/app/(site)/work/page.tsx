import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Inscription } from "@/components/Inscription";
import { projects, img } from "@/lib/projects";

export const metadata: Metadata = { title: "الأعمال", description: "ثمانية مشاريع، لكل واحد عالمه." };

const ar = (n: number, d = 1) => n.toLocaleString("ar-SA", { minimumIntegerDigits: d });

export default function WorkIndex() {
  return (
    <>
      <header className="wrap pt-28 pb-14 md:pt-36 md:pb-20">
        <p className="rise small-label">الأعمال · {ar(projects.length)} مشاريع</p>
        <h1 className="rise statement mt-4 max-w-[16ch]" style={{ ["--d" as string]: "0.08s" }}>
          كل مشروع عالم، وكل عالم بدأ بسؤال.
        </h1>
        <div className="rise mt-8 overflow-hidden" style={{ ["--d" as string]: "0.16s" }}>
          <Inscription text="كل مشروع عالم" repeat={2} className="text-lg" />
        </div>
      </header>

      {/* Pairs that alternate large and small, so the work fills the page without a uniform grid */}
      <div className="grid gap-2 md:grid-cols-12">
        {projects.map((p, i) => {
          const big = i % 4 === 0 || i % 4 === 3;
          return (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className={`group relative block overflow-hidden ${big ? "md:col-span-7" : "md:col-span-5"} h-[78svh] min-h-[460px]`}
              style={{ background: p.tone }}
            >
              <Image src={img(p.slug, p.slug === "mh" ? 14 : 1)} alt={`${p.nameAr} — ${p.discipline}`} fill sizes={big ? "(min-width:768px) 58vw, 100vw" : "(min-width:768px) 42vw, 100vw"} className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
                <p className="text-sm opacity-75">
                  {ar(i + 1, 2)} · {p.client}
                </p>
                <p className="statement-sm mt-1">{p.nameAr}</p>
                <p className="mt-1 max-w-md opacity-85">{p.lead}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
