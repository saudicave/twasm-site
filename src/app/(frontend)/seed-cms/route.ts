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

  // ?demo=1 adds clearly labelled sample academy and store items, to try the checkout. Delete them from the admin anytime.
  if (new URL(req.url).searchParams.get("demo") === "1") {
    const para = (t: string) => ({
      root: { type: "root", version: 1, direction: "rtl" as const, format: "" as const, indent: 0,
        children: [{ type: "paragraph", version: 1, direction: "rtl" as const, format: "" as const, indent: 0, textFormat: 0, textStyle: "",
          children: [{ type: "text", version: 1, text: t, format: 0, mode: "normal", style: "", detail: 0 }] }] },
    });
    const has = async (collection: "plans" | "courses" | "products" | "lessons", field: string, value: string) =>
      (await payload.find({ collection, where: { [field]: { equals: value } }, limit: 1 })).docs[0];
    if (!(await has("plans", "name", "شهري (تجريبي)"))) {
      await payload.create({ collection: "plans", data: { name: "شهري (تجريبي)", price: 49, months: 1, features: ["كل الدورات", "مقالات تعليمية حصرية"], active: true } });
      await payload.create({ collection: "plans", data: { name: "سنوي (تجريبي)", price: 399, months: 12, features: ["كل الدورات", "جلسة مراجعة هوية"], active: true } });
      log.push("demo plans");
    }
    const cover = await media("/work/caracal/01.webp", "غلاف تجريبي");
    if (!(await has("courses", "slug", "brand-strategy-demo"))) {
      await payload.create({ collection: "courses", data: { title: "أساسيات استراتيجية العلامة (تجريبي)", slug: "brand-strategy-demo", summary: "دورة تجريبية لاختبار الشراء والدروس.", access: "purchase", price: 99, level: "مبتدئ", topic: "استراتيجية العلامة", cover,
        lessons: [
          { title: "ما هي العلامة؟", preview: true, minutes: 8, content: para("درس معاينة مجاني: العلامة هي ما يقوله الناس عنك حين تغيب.") },
          { title: "التموضع", minutes: 14, content: para("درس مقفل: يظهر فقط بعد الشراء.") },
        ] } });
      log.push("demo course");
    }
    if (!(await has("lessons", "slug", "what-is-positioning-demo"))) {
      await payload.create({ collection: "lessons", data: { title: "ما هو التموضع؟ (تجريبي)", slug: "what-is-positioning-demo", topic: "استراتيجية العلامة", level: "مبتدئ", minutes: 5, summary: "مقال تعليمي تجريبي.", content: para("نص تجريبي."), sources: [{ title: "Positioning — Al Ries & Jack Trout" }] } });
      log.push("demo lesson");
    }
    if (!(await has("products", "slug", "brand-kit-demo"))) {
      const file = await payload.create({ collection: "files", data: { title: "ملف تجريبي" }, file: { data: Buffer.from("Twasm demo file\n"), mimetype: "text/plain", name: "twasm-demo.txt", size: 16 } });
      await payload.create({ collection: "products", data: { title: "قالب دليل الهوية (تجريبي)", slug: "brand-kit-demo", summary: "منتج رقمي تجريبي لاختبار الدفع والتنزيل.", price: 29, kind: "digital", cover, file: file.id, active: true } });
      const cover2 = await media("/work/charbull/01.webp", "منتج مادي تجريبي");
      await payload.create({ collection: "products", data: { title: "دفتر الكهف (تجريبي)", slug: "cave-notebook-demo", summary: "منتج مادي تجريبي لاختبار الشحن.", price: 59, kind: "physical", stock: 10, cover: cover2, active: true } });
      log.push("demo products");
    }
  }

  return Response.json({ ok: true, created: log });
}
