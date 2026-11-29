import Image from "next/image";
import { ArchDoor } from "./ArchDoor";

/**
 * The threshold of every world: the picture you came through, now the whole screen,
 * and the one trait توسّم read in this brand. The world's own story begins below it.
 * Light comes from the upper right; the words sit in the shade at the bottom.
 */
export function Threshold({ slug, src, name, sector, trait, meaning }: { slug: string; src: string; name: string; sector: string; trait: string; meaning?: string }) {
  return (
    <section aria-label={`${name}: ${trait}`} className="relative h-[100svh] min-h-[520px] overflow-hidden text-[#f1ebe1]">
      <ArchDoor slug={slug}>
        <div className="absolute inset-0">
          <Image src={src} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
      </ArchDoor>
      <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(200deg, rgba(0,0,0,0) 35%, rgba(10,9,8,.72) 100%)" }} aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-14 md:px-[8vw] md:pb-20">
        <p className="info rise opacity-85">
          {name} · {sector}
        </p>
        <p className="trait rise -mt-2" style={{ ["--d" as string]: "0.1s" }}>
          {trait}
        </p>
        {meaning && (
          <p className="info rise max-w-md opacity-85" style={{ ["--d" as string]: "0.2s" }}>
            {meaning}
          </p>
        )}
      </div>
    </section>
  );
}
