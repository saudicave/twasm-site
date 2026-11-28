/**
 * One-time import of the site's current content into the CMS (local development only).
 * Run: curl "http://localhost:3210/seed-cms?key=$PAYLOAD_SECRET"
 * Safe to run twice: anything that already exists (same slug) is skipped.
 */
import path from "path";
import { getPayload } from "payload";
import config from "@payload-config";
import { projects, journal } from "@/lib/projects";
import { services } from "@/lib/services";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key");
  if (process.env.NODE_ENV !== "development" || !key || key !== process.env.PAYLOAD_SECRET) {
    return new Response("Not found", { status: 404 });
  }
  const payload = await getPayload({ config });
  const pub = path.resolve(process.cwd(), "public");
  const log: string[] = [];

  // Upload a file from /public once; reuse it if the same file name was uploaded before.
  const media = async (publicPath: string, alt: string) => {
    const filename = publicPath.split("/").slice(-2).join("-");
    const found = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1 });
    if (found.docs[0]) return found.docs[0].id;
    const fs = await import("fs/promises");
    const data = await fs.readFile(path.join(pub, publicPath));
    const doc = await payload.create({
      collection: "media",
      data: { alt },
      file: { data, mimetype: publicPath.endsWith(".mp4") ? "video/mp4" : "image/webp", name: filename, size: data.length },
    });
    return doc.id;
  };
  const exists = async (collection: "projects" | "services" | "articles", slug: string) =>
    (await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1 })).docs[0];

  const projectIds: Record<string, number> = {};
  for (const [i, p] of projects.entries()) {
    const had = await exists("projects", p.slug);
    if (had) {
      projectIds[p.slug] = had.id;
      continue;
    }
    const cover = await media(`/work/${p.slug}/${p.slug === "mh" ? "14" : "01"}.webp`, `${p.nameAr} — ${p.discipline}`);
    const doc = await payload.create({
      collection: "projects",
      data: {
        nameAr: p.nameAr,
        name: p.name,
        slug: p.slug,
        title: p.title,
        lead: p.lead,
        simaWord: p.sima[0],
        simaLine: p.sima[1],
        client: p.client,
        discipline: p.discipline,
        scope: p.scope,
        body: p.body,
        cover,
        tone: p.tone,
        ink: p.ink,
        mark: p.mark,
        palette: p.palette.map(([hex, name]) => ({ hex, name })),
        featured: ["mh", "caracal", "urwa", "wahed"].includes(p.slug),
        order: i + 1,
      },
    });
    projectIds[p.slug] = doc.id;
    log.push(`project ${p.slug}`);
  }

  for (const [i, s] of services.entries()) {
    if (await exists("services", s.slug)) continue;
    const cover = await media(`/work/${s.cover[0]}/${String(s.cover[1]).padStart(2, "0")}.webp`, s.name);
    await payload.create({
      collection: "services",
      data: {
        name: s.name,
        slug: s.slug,
        line: s.line,
        intro: s.intro,
        mark: s.mark,
        cover,
        signals: s.signals.map((text) => ({ text })),
        steps: s.steps,
        deliverables: s.deliverables,
        work: s.work.map((w) => projectIds[w]).filter(Boolean),
        order: i + 1,
      },
    });
    log.push(`service ${s.slug}`);
  }

  for (const [i, j] of journal.entries()) {
    if (await exists("articles", j.slug)) continue;
    const toPublic = (src: string) => src.replace(/^.*?(\/work\/)/, "/work/");
    const cover = await media(toPublic(j.image), j.title);
    const images = [];
    for (const im of j.images) images.push(await media(toPublic(im), j.title));
    const project = projects.find((p) => p.name === j.project);
    await payload.create({
      collection: "articles",
      data: {
        title: j.title,
        slug: j.slug,
        quote: j.quote,
        summary: j.body,
        tag: j.tag,
        read: j.read,
        cover,
        images,
        note: j.note,
        project: project ? projectIds[project.slug] : undefined,
        publishedAt: new Date(Date.UTC(2026, 10, 20 - i)).toISOString(),
        content: {
          root: {
            type: "root",
            version: 1,
            direction: "rtl",
            format: "",
            indent: 0,
            children: j.paragraphs.map((t) => ({
              type: "paragraph",
              version: 1,
              direction: "rtl",
              format: "",
              indent: 0,
              textFormat: 0,
              textStyle: "",
              children: [{ type: "text", version: 1, text: t, format: 0, mode: "normal", style: "", detail: 0 }],
            })),
          },
        },
      },
    });
    log.push(`article ${j.slug}`);
  }

  return Response.json({ ok: true, created: log });
}
