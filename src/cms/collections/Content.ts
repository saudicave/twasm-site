import type { CollectionConfig } from "payload";
import { slugField, markField, imageField, imagesField, colorField, isTeam, refreshSite } from "../fields";
import { storyBlocks } from "../blocks/story";

const publicRead = { read: () => true, create: isTeam, update: isTeam, delete: isTeam };

/** A project: its facts, its world colours, and its story built from scenes (drag to reorder). */
export const Projects: CollectionConfig = {
  slug: "projects",
  hooks: refreshSite,
  labels: { singular: "مشروع", plural: "الأعمال" },
  admin: {
    useAsTitle: "nameAr",
    group: "المحتوى",
    defaultColumns: ["nameAr", "client", "featured", "order"],
    // Live preview: the project page beside the editor, refreshed on every autosave.
    livePreview: {
      url: ({ data }) => `/preview?slug=${encodeURIComponent(String(data?.slug ?? ""))}`,
      breakpoints: [
        { label: "جوال", name: "mobile", width: 390, height: 844 },
        { label: "حاسب", name: "desktop", width: 1440, height: 900 },
      ],
    },
  },
  // Drafts: edits are saved as you work and shown in the preview; the site changes only on «نشر».
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 30 },
  access: publicRead,
  defaultSort: "order",
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "الأساسيات",
          fields: [
            { type: "row", fields: [{ name: "nameAr", type: "text", label: "الاسم بالعربي", required: true }, { name: "name", type: "text", label: "الاسم بالإنجليزي", required: true }] },
            { name: "title", type: "text", label: "العنوان (جملة المشروع)", required: true },
            { name: "lead", type: "text", label: "سطر الوصف", required: true },
            { type: "row", fields: [{ name: "simaWord", type: "text", label: "السِّمة (كلمة)", required: true }, { name: "simaLine", type: "text", label: "معنى السِّمة" }] },
            { type: "row", fields: [{ name: "client", type: "text", label: "القطاع" }, { name: "discipline", type: "text", label: "المجال" }] },
            { name: "scope", type: "text", hasMany: true, label: "النطاق (اكتب واضغط Enter)" },
            { name: "body", type: "textarea", label: "الفكرة (فقرة)" },
            imageField("cover", "صورة الغلاف", true),
            {
              name: "coverFocus",
              type: "text",
              label: "نقطة التركيز في الغلاف",
              admin: { description: "أين يبقى مركز الصورة عند قصّها، أفقيًا ثم رأسيًا، مثل «50% 30%» (الأعلى) أو «50% 70%» (الأسفل). اتركه فارغًا للوسط." },
              validate: (v: unknown) => (!v || /^\d{1,3}% \d{1,3}%$/.test(String(v)) ? true : "اكتبها مثل 50% 30%"),
            },
          ],
        },
        {
          label: "الألوان",
          fields: [
            { type: "row", fields: [colorField("tone", "لون خلفية العالم", "#1e1e1c"), { name: "ink", type: "select", label: "لون النص", defaultValue: "light", options: [{ label: "فاتح", value: "light" }, { label: "داكن", value: "dark" }] }] },
            markField(),
            { name: "palette", type: "array", label: "ألوان العالم", fields: [{ type: "row", fields: [colorField("hex", "اللون"), { name: "name", type: "text", label: "الاسم" }] }] },
          ],
        },
        {
          label: "القصة",
          description: "ركّب صفحة المشروع من المشاهد. اسحب المشهد لتغيير ترتيبه.",
          fields: [{ name: "story", type: "blocks", label: "المشاهد", blocks: storyBlocks }],
        },
      ],
    },
    slugField("name"),
    { name: "featured", type: "checkbox", label: "يظهر في الرئيسية", admin: { position: "sidebar" } },
    { name: "order", type: "number", label: "الترتيب", admin: { position: "sidebar" } },
  ],
};

export const Services: CollectionConfig = {
  slug: "services",
  hooks: refreshSite,
  labels: { singular: "خدمة", plural: "الخدمات" },
  admin: { useAsTitle: "name", group: "المحتوى" },
  access: publicRead,
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", label: "الاسم", required: true },
    { name: "line", type: "text", label: "الوعد (سطر)", required: true },
    { name: "intro", type: "textarea", label: "المقدمة" },
    markField(),
    imageField("cover", "الغلاف"),
    { name: "signals", type: "array", label: "متى تحتاجه", fields: [{ name: "text", type: "text", label: "الجملة", required: true }] },
    { name: "steps", type: "array", label: "كيف نشتغل", fields: [{ name: "title", type: "text", label: "العنوان", required: true }, { name: "text", type: "textarea", label: "الشرح" }] },
    { name: "deliverables", type: "array", label: "ما تستلمه", fields: [{ type: "row", fields: [{ name: "title", type: "text", label: "البند", required: true }, markField("العلامة")] }] },
    { name: "work", type: "relationship", relationTo: "projects", hasMany: true, label: "أعمال من هذا الفصل" },
    slugField("name"),
    { name: "order", type: "number", label: "الترتيب", admin: { position: "sidebar" } },
  ],
};

export const Articles: CollectionConfig = {
  slug: "articles",
  hooks: refreshSite,
  labels: { singular: "مقال", plural: "تفكير (المقالات)" },
  admin: { useAsTitle: "title", group: "المحتوى", defaultColumns: ["title", "tag", "publishedAt"] },
  access: publicRead,
  defaultSort: "-publishedAt",
  fields: [
    { name: "title", type: "text", label: "العنوان", required: true },
    { name: "quote", type: "textarea", label: "الجملة الأهم (تظهر في الفهرس)", required: true },
    { name: "summary", type: "textarea", label: "الملخّص" },
    { type: "row", fields: [{ name: "tag", type: "text", label: "التصنيف" }, { name: "read", type: "number", label: "دقائق القراءة" }] },
    imageField("cover", "الغلاف", true),
    { name: "content", type: "richText", label: "نص المقال" },
    imagesField("images", "صور داخل المقال", 0),
    { name: "note", type: "textarea", label: "ملاحظة ختامية" },
    { name: "project", type: "relationship", relationTo: "projects", label: "المشروع المرتبط" },
    slugField("title"),
    { name: "publishedAt", type: "date", label: "تاريخ النشر", admin: { position: "sidebar" } },
  ],
};

export const Graduation: CollectionConfig = {
  slug: "graduation",
  hooks: refreshSite,
  labels: { singular: "مشروع تخرج", plural: "مشاريع التخرج" },
  admin: { useAsTitle: "title", group: "المختبر" },
  access: { read: ({ req }) => (req.user?.collection === "users" ? true : { consent: { equals: true } }), create: isTeam, update: isTeam, delete: isTeam },
  fields: [
    { name: "title", type: "text", label: "اسم المشروع", required: true },
    { type: "row", fields: [{ name: "student", type: "text", label: "الطالب", required: true }, { name: "university", type: "text", label: "الجامعة" }, { name: "year", type: "number", label: "السنة" }] },
    {
      name: "track",
      type: "select",
      label: "المسار",
      options: ["الهويات والتصميم الجرافيكي", "العمارة والتصميم المكاني", "المنتجات والحرفة", "الفنون والوسائط الرقمية"].map((t) => ({ label: t, value: t })),
    },
    { name: "idea", type: "text", label: "الفكرة في سطر" },
    imagesField("images", "الصور"),
    { name: "twasmRole", type: "text", label: "دور توسّم بالضبط" },
    { name: "link", type: "text", label: "رابط" },
    { name: "consent", type: "checkbox", label: "وافق الطالب كتابيًا على النشر", admin: { position: "sidebar", description: "لا يظهر المشروع على الموقع قبل تفعيل هذا الخيار." } },
    slugField("title"),
  ],
};
