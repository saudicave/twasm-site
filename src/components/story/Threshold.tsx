import Image from "next/image";
import { ArchDoor } from "./ArchDoor";

/**
 * The threshold of every world: the picture you came through, wide across the top,
 * and below it, never on top of the client's own marks, the one trait توسّم read in
 * this brand. The light enters from the upper right and writes the trait as it passes.
 */
export function Threshold({
  slug,
  src,
  focus,
  name,
  sector,
  trait,
  meaning,
}: {
  slug: string;
  src: string;
  focus?: string;
  name: string;
  sector: string;
  trait: string;
  meaning?: string;
}) {
  return (
    <section aria-label={`${name}: ${trait}`} className="flex h-[100svh] min-h-[560px] flex-col pt-16">
      <ArchDoor slug={slug}>
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <Image src={src} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: focus ?? "50% 50%" }} />
        </div>
      </ArchDoor>
      <div className="flex flex-col gap-1 px-6 pt-6 pb-8 md:flex-row md:items-end md:justify-between md:gap-12 md:px-[8vw] md:pt-8 md:pb-10">
        <p className="trait-lit text-[clamp(3.2rem,8vw,7.5rem)] leading-[1.05] font-extralight">{trait}</p>
        <div className="md:max-w-sm md:pb-3 md:text-start">
          <p className="info rise opacity-85">
            {name} · {sector}
          </p>
          {meaning && (
            <p className="info rise opacity-70" style={{ ["--d" as string]: "0.15s" }}>
              {meaning}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
