/**
 * Renders a project's story as built in the CMS: one scene per block, in the
 * order the studio dragged them into. Empty or incomplete blocks are skipped
 * instead of breaking the page.
 */

import Image from "next/image";
import type { Project as CmsProject, Media } from "@/payload-types";
import type { Project } from "@/lib/projects";
import { img } from "@/lib/projects";
import { Curtain, Runner, Poses } from "./signature";
import { Film, Decompose, Transform, Zoom, Fan, Trail, Stamp, Walkthrough, Slats, Gallery } from "./scenes";
import { Opening, Idea, Credits } from "./worlds";
import { FreeScene, FreeLayout, Steps, Loop, Statement } from "./free";

export type StoryBlock = NonNullable<CmsProject["story"]>[number];

const src = (m: number | Media | null | undefined) => (m && typeof m === "object" && m.url ? m.url.replace(/^https?:\/\/[^/]+/, "") : "");
const srcs = (ms: (number | Media)[] | null | undefined) => (ms ?? []).map(src).filter(Boolean);

function Scene({ b, p, cover, next }: { b: StoryBlock; p: Project; cover?: string; next: string }) {
  switch (b.blockType) {
    case "freeScene":
      return <FreeScene b={b} />;
    case "freeLayout":
      return <FreeLayout b={b} />;
    case "steps":
      return <Steps b={b} />;
    case "loop":
      return <Loop b={b} />;
    case "statement":
      return <Statement b={b} />;
    case "intro":
      return <Opening p={p} image={src(b.image) || cover || img(p.slug, 1)} />;
    case "idea":
      return <Idea p={p} title={b.title ?? undefined} />;
    case "curtain":
      return src(b.curtain) ? <Curtain curtain={src(b.curtain)} eyebrow={b.eyebrow ?? ""} title={b.title} lead={b.lead ?? p.lead} skipTo={`#${next}`} /> : null;
    case "runner":
      return src(b.land) && src(b.sprite) ? <Runner land={src(b.land)} sprite={src(b.sprite)} title={b.title} lines={(b.lines ?? []).map((l) => l.line)} /> : null;
    case "film":
      return src(b.video) ? <Film src={src(b.video)} poster={src(b.poster)} title={b.title} caption={b.caption ?? ""} /> : null;
    case "transform":
      return src(b.before) && src(b.after) ? (
        <Transform
          mode={b.mode === "fade" ? "fade" : "wipe"}
          before={src(b.before)}
          after={src(b.after)}
          beats={["01", b.beforeLabel, "02", b.afterLabel]}
          alt={[b.beforeLabel, b.afterLabel]}
          frame={b.mode === "fade" ? "aspect-[3/2] w-[min(88vw,120svh)]" : undefined}
        />
      ) : null;
    case "zoom":
      return src(b.wide) && src(b.detail) ? (
        <Zoom wide={src(b.wide)} detail={src(b.detail)} origin={b.origin || "50% 50%"} lines={[b.line1, b.line2 ?? ""]} alt={[p.nameAr, b.line1]} />
      ) : null;
    case "fan":
      return srcs(b.images).length >= 3 ? <Fan images={srcs(b.images)} title={b.title} alt={p.nameAr} /> : null;
    case "trail":
      return srcs(b.images).length ? <Trail images={srcs(b.images)} title={b.title} stripe={[b.stripeA || "#e8dcc6", b.stripeB || p.tone]} alt={p.nameAr} /> : null;
    case "stamp":
      return srcs(b.images).length ? <Stamp images={srcs(b.images)} title={b.title} alt={p.nameAr} /> : null;
    case "walkthrough": {
      const rooms = (b.rooms ?? []).filter((r) => src(r.image));
      return rooms.length ? <Walkthrough images={rooms.map((r) => src(r.image))} captions={rooms.map((r) => r.caption ?? "")} title={b.title} /> : null;
    }
    case "slats": {
      const views = (b.views ?? []).filter((v) => src(v.image));
      return views.length >= 2 ? <Slats images={views.map((v) => src(v.image))} captions={views.map((v) => v.caption ?? "")} title={b.title} /> : null;
    }
    case "poses": {
      const poses = (b.poses ?? []).filter((x) => src(x.image)).map((x) => ({ src: src(x.image), word: x.word, latin: x.latin ?? "" }));
      return poses.length ? <Poses poses={poses} /> : null;
    }
    case "gallery": {
      const chapters = (b.chapters ?? [])
        .map((c) => ({ n: c.label ?? "", title: c.title, text: c.text ?? undefined, shots: srcs(c.images).map((s) => ({ src: s })) }))
        .filter((c) => c.shots.length);
      return chapters.length ? <Gallery chapters={chapters} alt={p.nameAr} /> : null;
    }
    case "decompose":
      return p.palette.length ? <Decompose palette={p.palette} word={b.word} latin={b.latin ?? ""} title={b.title} /> : null;
    case "quote":
      return b.text ? (
        <blockquote className="px-6 py-24 md:px-[8vw] md:py-36" data-reveal>
          <p className="say font-world max-w-5xl">«{b.text}»</p>
          {b.by && <footer className="info mt-6 opacity-70">{b.by}</footer>}
        </blockquote>
      ) : null;
    case "fullImage":
      return src(b.image) ? (
        <figure>
          <div className="relative h-[100svh] min-h-[480px] w-full overflow-hidden">
            <Image src={src(b.image)} alt={b.caption || p.nameAr} fill sizes="100vw" className="object-cover" />
          </div>
          {b.caption && <figcaption className="info px-6 pt-4 opacity-70 md:px-[8vw]">{b.caption}</figcaption>}
        </figure>
      ) : null;
    default:
      return null;
  }
}

export function StoryBlocks({ blocks, p, cover }: { blocks: StoryBlock[]; p: Project; cover?: string }) {
  return (
    <>
      {blocks.map((b, i) => (
        // Each scene is an anchor, so a curtain's "skip" can jump to whatever follows it.
        <div key={b.id ?? i} id={`scene-${i}`}>
          <Scene b={b} p={p} cover={cover} next={`scene-${i + 1}`} />
        </div>
      ))}
      <div id={`scene-${blocks.length}`}>
        <Credits p={p} />
      </div>
    </>
  );
}
