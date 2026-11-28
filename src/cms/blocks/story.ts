import type { Block } from "payload";
import { imageField, imagesField } from "../fields";
import { freeBlocks } from "./free";

/**
 * The Story Engine as building blocks. Each project page is a free sequence of
 * these scenes: pick, fill, drag to reorder. Each scene is a motion idea, so
 * every project can tell its story its own way.
 */

const text = (name: string, label: string, required = false) => ({ name, type: "text" as const, label, required });
const area = (name: string, label: string) => ({ name, type: "textarea" as const, label });

export const IntroBlock: Block = {
  slug: "intro",
  labels: { singular: "افتتاحية", plural: "افتتاحيات" },
  fields: [imageField("image", "الصورة (اختياري: تُستخدم صورة الغلاف إن تُركت)")],
};

export const IdeaBlock: Block = {
  slug: "idea",
  labels: { singular: "الفكرة والمعلومات", plural: "الفكرة والمعلومات" },
  fields: [text("title", "عنوان (اختياري)")],
};

export const CurtainBlock: Block = {
  slug: "curtain",
  labels: { singular: "ستارة تنكشف", plural: "ستائر" },
  fields: [imageField("curtain", "صورة القماش", true), text("eyebrow", "سطر صغير لاتيني"), text("title", "العنوان", true), text("lead", "سطر تحته")],
};

export const RunnerBlock: Block = {
  slug: "runner",
  labels: { singular: "شخصية تجري في مشهد", plural: "مشاهد جري" },
  fields: [
    imageField("land", "المشهد العريض (خلفية تتحرك)", true),
    imageField("sprite", "شريط حركة الشخصية (8 لقطات أفقية بخلفية شفافة)", true),
    text("title", "العنوان", true),
    { name: "lines", type: "array", label: "جمل تظهر تباعًا", fields: [text("line", "الجملة", true)] },
  ],
};

export const FilmBlock: Block = {
  slug: "film",
  labels: { singular: "فيلم يكبر لملء الشاشة", plural: "أفلام" },
  fields: [
    { name: "video", type: "upload", relationTo: "media", label: "الفيديو (mp4)", required: true },
    imageField("poster", "صورة الغلاف"),
    text("title", "العنوان", true),
    text("caption", "وصف قصير"),
  ],
};

export const TransformBlock: Block = {
  slug: "transform",
  labels: { singular: "قبل وبعد", plural: "قبل وبعد" },
  fields: [
    imageField("before", "قبل", true),
    imageField("after", "بعد", true),
    { name: "mode", type: "select", label: "طريقة الانتقال", defaultValue: "wipe", options: [{ label: "مسح من الأسفل (تحوّل)", value: "wipe" }, { label: "تلاشي (زمن: نهار ← ليل)", value: "fade" }] },
    text("beforeLabel", "عنوان «قبل»", true),
    text("afterLabel", "عنوان «بعد»", true),
  ],
};

export const ZoomBlock: Block = {
  slug: "zoom",
  labels: { singular: "دخول إلى تفصيلة", plural: "دخول إلى تفاصيل" },
  fields: [
    imageField("wide", "الصورة الواسعة", true),
    imageField("detail", "التفصيلة القريبة", true),
    text("origin", "نقطة التقريب (مثل 56% 62%)"),
    text("line1", "العنوان", true),
    text("line2", "السطر"),
  ],
};

export const FanBlock: Block = {
  slug: "fan",
  labels: { singular: "مروحة تنفتح", plural: "مراوح" },
  fields: [text("title", "العنوان", true), imagesField("images", "البطاقات (٤ إلى ٩)", 3)],
};

export const TrailBlock: Block = {
  slug: "trail",
  labels: { singular: "شريط أفقي", plural: "أشرطة أفقية" },
  fields: [
    text("title", "العنوان", true),
    imagesField("images", "الصور"),
    text("stripeA", "لون الشريط الأول (HEX)"),
    text("stripeB", "لون الشريط الثاني (HEX)"),
  ],
};

export const StampBlock: Block = {
  slug: "stamp",
  labels: { singular: "ختم: تطبيقات تُطبع", plural: "أختام" },
  fields: [text("title", "العنوان", true), imagesField("images", "التطبيقات")],
};

export const WalkthroughBlock: Block = {
  slug: "walkthrough",
  labels: { singular: "جولة: غرف تنزلق", plural: "جولات" },
  fields: [text("title", "العنوان", true), { name: "rooms", type: "array", label: "الغرف", fields: [imageField("image", "الصورة", true), text("caption", "الوصف")] }],
};

export const SlatsBlock: Block = {
  slug: "slats",
  labels: { singular: "انكشاف من بين زعانف", plural: "زعانف" },
  fields: [text("title", "العنوان", true), { name: "views", type: "array", label: "اللقطات", minRows: 2, fields: [imageField("image", "الصورة", true), text("caption", "الوصف")] }],
};

export const PosesBlock: Block = {
  slug: "poses",
  labels: { singular: "وضعيات شخصية", plural: "وضعيات" },
  fields: [{ name: "poses", type: "array", label: "الوضعيات", fields: [imageField("image", "الرسم", true), text("word", "الكلمة", true), text("latin", "بالإنجليزي")] }],
};

export const GalleryBlock: Block = {
  slug: "gallery",
  labels: { singular: "معرض بفصول", plural: "معارض" },
  fields: [
    {
      name: "chapters",
      type: "array",
      label: "الفصول",
      fields: [text("label", "رقم أو اسم الفصل"), text("title", "العنوان", true), area("text", "النص"), imagesField("images", "الصور")],
    },
  ],
};

export const DecomposeBlock: Block = {
  slug: "decompose",
  labels: { singular: "تفكيك الهوية (ألوان وحروف)", plural: "تفكيك" },
  fields: [text("title", "العنوان", true), text("word", "الكلمة الكبيرة", true), text("latin", "سطر لاتيني")],
};

export const QuoteBlock: Block = {
  slug: "quote",
  labels: { singular: "اقتباس كبير", plural: "اقتباسات" },
  fields: [area("text", "الاقتباس"), text("by", "القائل")],
};

export const FullImageBlock: Block = {
  slug: "fullImage",
  labels: { singular: "صورة بملء الشاشة", plural: "صور بملء الشاشة" },
  fields: [imageField("image", "الصورة", true), text("caption", "الوصف")],
};

const readyMade: Block[] = [
  IntroBlock, IdeaBlock, CurtainBlock, RunnerBlock, FilmBlock, TransformBlock, ZoomBlock, FanBlock,
  TrailBlock, StampBlock, WalkthroughBlock, SlatsBlock, PosesBlock, GalleryBlock, DecomposeBlock, QuoteBlock, FullImageBlock,
];

/** The picker shows two groups: free building blocks, and ready-made signature scenes. */
export const storyBlocks: Block[] = [...freeBlocks, ...readyMade.map((b) => ({ ...b, admin: { ...b.admin, group: "مشاهد جاهزة" } }))];
