import type { Block, Field } from "payload";
import { colorField, imageField } from "../fields";

/**
 * Free building blocks for the Story Engine: the studio composes a project's
 * cinema without code. Every scene has its own look (background and text colour),
 * and the free scene lets each layer move on its own timeline as the visitor scrolls.
 */

const num = (name: string, label: string, def: number, min: number, max: number, extra: Partial<Field> = {}) =>
  ({ name, type: "number", label, defaultValue: def, min, max, ...extra }) as Field;

/** The look of a scene: its background and the colour of its text. */
export const lookField: Field = {
  name: "look",
  type: "group",
  label: "المظهر",
  admin: { description: "اتركه فارغًا ليأخذ ألوان المشروع." },
  fields: [
    {
      type: "row",
      fields: [
        colorField("bg", "لون الخلفية"),
        {
          name: "ink",
          type: "select",
          label: "لون النص",
          defaultValue: "auto",
          options: [
            { label: "تلقائي", value: "auto" },
            { label: "فاتح", value: "light" },
            { label: "داكن", value: "dark" },
          ],
        },
      ],
    },
  ],
};

export const motionPresets = [
  { label: "بلا حركة", value: "none" },
  { label: "يصعد ويظهر", value: "rise" },
  { label: "يتلاشى للظهور", value: "fade" },
  { label: "يقترب (تكبير)", value: "zoomIn" },
  { label: "يبتعد (من قريب)", value: "zoomOut" },
  { label: "ينكشف من الأسفل", value: "revealUp" },
  { label: "ينكشف من الجانب", value: "revealSide" },
  { label: "ينكشف من المركز (دائرة)", value: "revealCircle" },
  { label: "يتضح من الضباب", value: "blurIn" },
  { label: "يدور ويستقر", value: "spin" },
  { label: "ينجرف يمينًا", value: "driftRight" },
  { label: "ينجرف يسارًا", value: "driftLeft" },
  { label: "عمق (حركة أبطأ من الصفحة)", value: "parallax" },
  { label: "يخرج للأعلى", value: "exitUp" },
  { label: "يتلاشى للاختفاء", value: "fadeOut" },
  { label: "مخصص (أحدد القيم بنفسي)", value: "custom" },
];

const pose = (name: string, label: string, opacity: number): Field => ({
  name,
  type: "group",
  label,
  fields: [
    {
      type: "row",
      fields: [
        num("x", "إزاحة أفقية (٪ من الشاشة)", 0, -100, 100),
        num("y", "إزاحة رأسية (٪ من الشاشة)", 0, -100, 100),
        num("scale", "الحجم (١ = طبيعي)", 1, 0, 6, { admin: { step: 0.05 } }),
      ],
    },
    {
      type: "row",
      fields: [num("rotate", "الدوران (درجة)", 0, -360, 360), num("opacity", "الظهور (٠ إلى ١)", opacity, 0, 1, { admin: { step: 0.05 } }), num("blur", "الضبابية (px)", 0, 0, 60)],
    },
  ],
});

/** A free scene: layers of image, video or text, each placed and animated on its own. */
export const FreeSceneBlock: Block = {
  slug: "freeScene",
  labels: { singular: "مشهد حر (طبقات متحركة)", plural: "مشاهد حرة" },
  admin: { group: "حرية كاملة" },
  fields: [
    { type: "row", fields: [{ name: "label", type: "text", label: "اسم المشهد (لقارئات الشاشة)" }, num("length", "طول المشهد بالشاشات", 3, 1, 10, { admin: { step: 0.5, description: "كلما زاد، أبطأت الحركة مع التمرير" } })] },
    lookField,
    {
      name: "layers",
      type: "array",
      label: "الطبقات (الأعلى في القائمة يظهر خلف ما تحته)",
      minRows: 1,
      admin: { initCollapsed: true },
      labels: { singular: "طبقة", plural: "طبقات" },
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "kind",
              type: "select",
              label: "نوع الطبقة",
              defaultValue: "image",
              options: [
                { label: "صورة", value: "image" },
                { label: "فيديو", value: "video" },
                { label: "نص", value: "text" },
                { label: "لون", value: "color" },
              ],
            },
            {
              name: "shape",
              type: "select",
              label: "الإطار",
              defaultValue: "none",
              options: [
                { label: "مستطيل", value: "none" },
                { label: "زوايا ناعمة", value: "round" },
                { label: "قوس الكهف", value: "arch" },
                { label: "دائرة", value: "circle" },
              ],
            },
          ],
        },
        { name: "media", type: "upload", relationTo: "media", label: "الملف", admin: { condition: (_: unknown, s: { kind?: string }) => s?.kind === "image" || s?.kind === "video" } },
        { name: "text", type: "textarea", label: "النص (سطر جديد = سطر جديد)", admin: { condition: (_: unknown, s: { kind?: string }) => s?.kind === "text" } },
        {
          type: "row",
          admin: { condition: (_: unknown, s: { kind?: string }) => s?.kind === "text" },
          fields: [
            {
              name: "size",
              type: "select",
              label: "حجم النص",
              defaultValue: "say",
              options: [
                { label: "عملاق", value: "trait" },
                { label: "عنوان كبير", value: "say" },
                { label: "عنوان متوسط", value: "say-md" },
                { label: "عنوان صغير", value: "say-sm" },
                { label: "فقرة", value: "info" },
              ],
            },
            {
              name: "weight",
              type: "select",
              label: "سماكة الخط",
              options: ["100", "200", "300", "400", "500", "600", "700"].map((w) => ({ label: w, value: w })),
            },
            {
              name: "align",
              type: "select",
              label: "المحاذاة",
              defaultValue: "center",
              options: [
                { label: "وسط", value: "center" },
                { label: "يمين", value: "start" },
                { label: "يسار", value: "end" },
              ],
            },
          ],
        },
        colorField("color", "لون (للنص أو طبقة اللون)"),
        {
          type: "row",
          fields: [
            num("x", "الموضع الأفقي ٪ (٠ يسار، ١٠٠ يمين)", 50, -50, 150),
            num("y", "الموضع الرأسي ٪ (٠ أعلى)", 50, -50, 150),
            num("width", "العرض ٪ من الشاشة", 40, 2, 300),
          ],
        },
        {
          type: "row",
          fields: [
            { name: "fit", type: "select", label: "ملء الصورة", defaultValue: "cover", options: [{ label: "يملأ الإطار", value: "cover" }, { label: "تظهر كاملة", value: "contain" }] },
            {
              name: "ratio",
              type: "select",
              label: "نسبة الإطار",
              defaultValue: "auto",
              options: ["auto", "1/1", "4/5", "3/4", "2/3", "3/2", "16/9", "21/9", "full"].map((r) => ({ label: r === "auto" ? "حسب الملف" : r === "full" ? "ملء الشاشة" : r, value: r })),
            },
          ],
        },
        {
          type: "collapsible",
          label: "الحركة",
          fields: [
            {
              type: "row",
              fields: [
                { name: "motion", type: "select", label: "نوع الحركة", defaultValue: "rise", options: motionPresets },
                num("start", "تبدأ عند ٪ من المشهد", 0, 0, 100),
                num("end", "تنتهي عند ٪ من المشهد", 40, 0, 100),
                {
                  name: "ease",
                  type: "select",
                  label: "الإيقاع",
                  defaultValue: "out",
                  options: [
                    { label: "ثابت", value: "none" },
                    { label: "يبطئ في النهاية", value: "out" },
                    { label: "يسرع في النهاية", value: "in" },
                    { label: "ناعم من الطرفين", value: "inOut" },
                  ],
                },
              ],
            },
            {
              type: "row",
              admin: { condition: (_: unknown, s: { motion?: string }) => s?.motion === "custom" },
              fields: [pose("from", "من (البداية)", 0), pose("to", "إلى (النهاية)", 1)],
            },
            {
              type: "row",
              fields: [
                {
                  name: "exit",
                  type: "select",
                  label: "ثم تخرج بـ (اختياري)",
                  defaultValue: "none",
                  options: [
                    { label: "تبقى", value: "none" },
                    { label: "تتلاشى", value: "fade" },
                    { label: "تصعد وتختفي", value: "up" },
                    { label: "تقترب وتختفي", value: "through" },
                    { label: "تذوب في الضباب", value: "blur" },
                    { label: "تنغلق للأعلى", value: "close" },
                  ],
                },
                num("exitStart", "يبدأ الخروج عند ٪", 70, 0, 100, { admin: { condition: (_: unknown, s: { exit?: string }) => Boolean(s?.exit && s.exit !== "none") } }),
                num("exitEnd", "ينتهي الخروج عند ٪", 90, 0, 100, { admin: { condition: (_: unknown, s: { exit?: string }) => Boolean(s?.exit && s.exit !== "none") } }),
              ],
            },
          ],
        },
      ],
    },
  ],
};

/** A free layout: images on a 12-column grid, each with its own width, place and depth. */
export const FreeLayoutBlock: Block = {
  slug: "freeLayout",
  labels: { singular: "تخطيط حر للصور", plural: "تخطيطات حرة" },
  admin: { group: "حرية كاملة" },
  fields: [
    { name: "title", type: "text", label: "عنوان (اختياري)" },
    lookField,
    {
      name: "items",
      type: "array",
      label: "الصور",
      minRows: 1,
      admin: { initCollapsed: true },
      fields: [
        { type: "row", fields: [imageField("media", "الصورة أو الفيديو", true), { name: "caption", type: "text", label: "تعليق" }] },
        {
          type: "row",
          fields: [
            num("span", "العرض (من ١٢ عمودًا)", 6, 1, 12),
            num("col", "يبدأ من العمود (٠ = تلقائي)", 0, 0, 12),
            num("offset", "نزول للأسفل (٪ من الشاشة)", 0, 0, 60),
            num("speed", "العمق (−٣٠ أبطأ … ٣٠ أسرع)", 0, -30, 30),
          ],
        },
        {
          type: "row",
          fields: [
            {
              name: "ratio",
              type: "select",
              label: "نسبة الإطار",
              defaultValue: "auto",
              options: ["auto", "1/1", "4/5", "3/4", "2/3", "3/2", "16/9", "21/9"].map((r) => ({ label: r === "auto" ? "حسب الملف" : r, value: r })),
            },
            {
              name: "shape",
              type: "select",
              label: "الإطار",
              defaultValue: "none",
              options: [
                { label: "مستطيل", value: "none" },
                { label: "زوايا ناعمة", value: "round" },
                { label: "قوس الكهف", value: "arch" },
              ],
            },
          ],
        },
      ],
    },
  ],
};

/** Steps beside a sticky picture: as each step is read, the picture changes with it. */
export const StepsBlock: Block = {
  slug: "steps",
  labels: { singular: "خطوات مع صورة ثابتة", plural: "خطوات" },
  admin: { group: "حرية كاملة" },
  fields: [
    { type: "row", fields: [{ name: "title", type: "text", label: "عنوان (اختياري)" }, { name: "side", type: "select", label: "مكان الصورة", defaultValue: "end", options: [{ label: "يسار", value: "end" }, { label: "يمين", value: "start" }] }] },
    lookField,
    {
      name: "steps",
      type: "array",
      label: "الخطوات",
      minRows: 1,
      fields: [{ type: "row", fields: [{ name: "title", type: "text", label: "العنوان", required: true }, imageField("media", "الصورة", true)] }, { name: "text", type: "textarea", label: "النص" }],
    },
  ],
};

/** A film that plays on its own, silently, across the whole screen or in a frame. */
export const LoopBlock: Block = {
  slug: "loop",
  labels: { singular: "فيديو يعمل تلقائيًا", plural: "فيديوهات" },
  admin: { group: "حرية كاملة" },
  fields: [
    { type: "row", fields: [{ name: "video", type: "upload", relationTo: "media", label: "الفيديو (mp4)", required: true }, imageField("poster", "صورة قبل التشغيل")] },
    { type: "row", fields: [{ name: "mode", type: "select", label: "العرض", defaultValue: "full", options: [{ label: "ملء الشاشة", value: "full" }, { label: "داخل إطار", value: "framed" }] }, { name: "caption", type: "text", label: "تعليق" }] },
    lookField,
  ],
};

/** One sentence, said large: with the weight, size and entrance the studio chooses. */
export const StatementBlock: Block = {
  slug: "statement",
  labels: { singular: "جملة كبيرة", plural: "جمل كبيرة" },
  admin: { group: "حرية كاملة" },
  fields: [
    { name: "text", type: "textarea", label: "الجملة", required: true },
    {
      type: "row",
      fields: [
        { name: "size", type: "select", label: "الحجم", defaultValue: "say", options: [{ label: "عملاق", value: "trait" }, { label: "كبير", value: "say" }, { label: "متوسط", value: "say-md" }] },
        { name: "weight", type: "select", label: "سماكة الخط", options: ["100", "200", "300", "400", "500", "600", "700"].map((w) => ({ label: w, value: w })) },
        { name: "align", type: "select", label: "المحاذاة", defaultValue: "start", options: [{ label: "يمين", value: "start" }, { label: "وسط", value: "center" }] },
        {
          name: "effect",
          type: "select",
          label: "الدخول",
          defaultValue: "words",
          options: [
            { label: "كلمة كلمة", value: "words" },
            { label: "ضوء يمر على الجملة", value: "light" },
            { label: "يتضح من الضباب", value: "blur" },
            { label: "بلا حركة", value: "none" },
          ],
        },
      ],
    },
    { name: "note", type: "text", label: "سطر صغير تحتها" },
    lookField,
  ],
};

export const freeBlocks: Block[] = [FreeSceneBlock, FreeLayoutBlock, StepsBlock, LoopBlock, StatementBlock];
