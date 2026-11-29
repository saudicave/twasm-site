/**
 * Content source for the site.
 * Locally (with the database running) every page reads from the CMS, so edits in
 * /admin show up immediately. The static GitHub Pages build has no database, so it
 * uses the built-in content in projects.ts / services.ts. Fields edited in the CMS
 * are laid over the built-in project of the same slug.
 */
import { projects as staticProjects, journal as staticJournal, type Project } from "./projects";
import { services as staticServices, type Service } from "./services";

import { cache } from "react";

const isStatic = Boolean(process.env.PAGES_BASE_PATH);

type MediaDoc = { url?: string | null } | number | string | null | undefined;
/** Uploaded files are served by the site itself, so keep their links relative (/api/media/file/...). */
export const mediaUrl = (m: MediaDoc) => (m && typeof m === "object" && m.url ? m.url.replace(/^https?:\/\/[^/]+/, "") : undefined);
const url = mediaUrl;

async function cms() {
  if (isStatic) return null;
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([import("payload"), import("@payload-config")]);
    return await getPayload({ config });
  } catch (e) {
    console.warn("[cms] falling back to built-in content:", (e as Error).message);
    return null;
  }
}

import type { StoryBlock } from "@/components/story/Blocks";

export type SiteProject = Project & { cover?: string; focus?: string; featured?: boolean; order?: number; story?: StoryBlock[] };

// Built-in order and home selection, used when there is no database (GitHub Pages).
const staticOrder = ["mh", "caracal", "urwa", "wahed", "velide", "charbull"];
const staticFeatured = ["mh", "caracal", "urwa", "wahed"];
// Where each built-in cover should stay centred when it is cropped wide.
const staticFocus: Record<string, string> = { caracal: "50% 62%", wahed: "50% 58%", urwa: "50% 55%", mh: "50% 45%" };
const builtIn = (): SiteProject[] =>
  [...staticProjects]
    .sort((a, b) => staticOrder.indexOf(a.slug) - staticOrder.indexOf(b.slug))
    .map((p, i) => ({ ...p, featured: staticFeatured.includes(p.slug), order: i + 1, focus: staticFocus[p.slug] }));

/**
 * Published projects for the site. With `draft` (the admin's live preview), the latest
 * unpublished edits are returned instead, including projects never published yet.
 */
export const getProjects = cache(async (draft = false): Promise<SiteProject[]> => {
  const payload = await cms();
  if (!payload) return builtIn();
  const { docs } = await payload.find({
    collection: "projects",
    limit: 200,
    sort: "order",
    depth: 2,
    draft,
    where: draft ? undefined : { _status: { not_equals: "draft" } },
  });
  return docs.map((d) => {
    const base = staticProjects.find((p) => p.slug === d.slug);
    const palette = (d.palette ?? []).filter((c) => c.hex).map((c) => [c.hex as string, c.name ?? ""] as [string, string]);
    return {
      ...(base ?? ({ count: 1, ratio: "4/5", index: "", category: "هوية" } as unknown as Project)),
      slug: d.slug,
      name: d.name,
      nameAr: d.nameAr,
      title: d.title,
      lead: d.lead,
      sima: [d.simaWord, d.simaLine ?? ""] as [string, string],
      client: d.client ?? "",
      discipline: d.discipline ?? "",
      scope: d.scope ?? [],
      body: d.body ?? "",
      tone: d.tone ?? base?.tone ?? "#1e1e1c",
      ink: (d.ink as "light" | "dark") ?? "light",
      mark: (d.mark as Project["mark"]) ?? "arch",
      palette: palette.length ? palette : (base?.palette ?? []),
      cover: url(d.cover),
      focus: d.coverFocus || staticFocus[d.slug] || undefined,
      featured: Boolean(d.featured),
      order: d.order ?? undefined,
      story: d.story?.length ? d.story : undefined,
    };
  });
});

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

export async function getService(slug: string) {
  return (await getServices()).find((s) => s.slug === slug);
}

export const getServices = cache(async (): Promise<(Service & { coverUrl?: string })[]> => {
  const payload = await cms();
  if (!payload) return staticServices;
  const { docs } = await payload.find({ collection: "services", limit: 50, sort: "order", depth: 1 });
  return docs.map((d) => {
    const base = staticServices.find((s) => s.slug === d.slug);
    return {
      ...(base as Service),
      slug: d.slug,
      name: d.name,
      line: d.line,
      intro: d.intro ?? "",
      mark: (d.mark as Service["mark"]) ?? "arch",
      signals: (d.signals ?? []).map((s) => s.text),
      steps: (d.steps ?? []).map((s) => ({ title: s.title, text: s.text ?? "" })),
      deliverables: (d.deliverables ?? []).map((x) => ({ title: x.title, mark: (x.mark as Service["mark"]) ?? "arch" })),
      work: (d.work ?? []).map((w) => (typeof w === "object" ? w.slug : "")).filter(Boolean) as string[],
      coverUrl: url(d.cover),
    } as Service & { coverUrl?: string };
  });
});

export type SiteArticle = (typeof staticJournal)[number];

export const getArticles = cache(async (): Promise<SiteArticle[]> => {
  const payload = await cms();
  if (!payload) return staticJournal;
  const { docs } = await payload.find({ collection: "articles", limit: 100, sort: "-publishedAt", depth: 2 });
  return docs.map((d) => {
    const base = staticJournal.find((j) => j.slug === d.slug);
    const paragraphs: string[] =
      (d.content?.root?.children as { children?: { text?: string }[] }[] | undefined)?.map((n) => (n.children ?? []).map((c) => c.text ?? "").join("")).filter(Boolean) ??
      base?.paragraphs ??
      [];
    const project = d.project && typeof d.project === "object" ? d.project : null;
    return {
      ...(base as SiteArticle),
      slug: d.slug,
      title: d.title,
      quote: d.quote,
      body: d.summary ?? base?.body ?? "",
      tag: d.tag ?? "",
      read: d.read ?? 3,
      image: url(d.cover) ?? base?.image ?? "",
      images: (d.images ?? []).map((m) => url(m)).filter(Boolean) as string[],
      note: d.note ?? "",
      project: project?.name ?? base?.project ?? "",
      paragraphs,
    };
  });
});

export async function getArticle(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug);
}

/** Academy library for the public academy page. Empty on the static build. */
export const getAcademy = cache(async () => {
  const payload = await cms();
  if (!payload) return { books: [], lessons: [], courses: [] };
  const [books, lessons, courses] = await Promise.all([
    payload.find({ collection: "books", limit: 60, depth: 1 }),
    payload.find({ collection: "lessons", limit: 60, sort: "-createdAt", depth: 0, select: { title: true, slug: true, topic: true, level: true, minutes: true, summary: true } }),
    payload.find({ collection: "courses", limit: 60, depth: 1, select: { title: true, slug: true, summary: true, access: true, price: true, level: true, topic: true, cover: true } }),
  ]);
  return {
    books: books.docs.map((b) => ({ id: b.id, title: b.title, author: b.author ?? "", note: b.note ?? "", link: b.link ?? "", cover: mediaUrl(b.cover) })),
    lessons: lessons.docs.map((l) => ({ slug: l.slug, title: l.title, topic: l.topic ?? "", level: l.level ?? "", minutes: l.minutes ?? 0, summary: l.summary ?? "" })),
    courses: courses.docs.map((c) => ({ slug: c.slug, title: c.title, summary: c.summary ?? "", access: c.access ?? "subscription", price: c.price ?? 0, level: c.level ?? "", cover: mediaUrl(c.cover) })),
  };
});

export const getProducts = cache(async () => {
  const payload = await cms();
  if (!payload) return [];
  const { docs } = await payload.find({ collection: "products", where: { active: { equals: true } }, limit: 100, depth: 1, sort: "-createdAt" });
  return docs.map((p) => ({ id: p.id, slug: p.slug, title: p.title, summary: p.summary ?? "", price: p.price, kind: p.kind ?? "digital", cover: mediaUrl(p.cover) }));
});

/** Contact details from «إعدادات الموقع» in the admin; the built-in values on the static build. */
export const getSettings = cache(async () => {
  const { site } = await import("./projects");
  const payload = await cms();
  if (!payload) return { email: site.email, instagram: site.instagram, whatsapp: "" };
  const s = await payload.findGlobal({ slug: "settings" }).catch(() => null);
  return { email: s?.email || site.email, instagram: s?.instagram || site.instagram, whatsapp: s?.whatsapp || "" };
});
