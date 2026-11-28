import type { CollectionConfig } from "payload";
import { isTeam, refreshSite } from "../fields";

/** Public images and videos used on the site. Drag files in to upload. */
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "صورة أو فيديو", plural: "الصور والفيديو" },
  admin: { group: "المحتوى" },
  access: { read: () => true, create: isTeam, update: isTeam, delete: isTeam },
  hooks: refreshSite,
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*", "video/mp4", "video/webm"],
    imageSizes: [
      { name: "thumb", width: 480 },
      { name: "large", width: 1800 },
    ],
    adminThumbnail: "thumb",
  },
  fields: [
    { name: "alt", type: "text", label: "وصف الصورة (لقارئات الشاشة)" },
    { name: "caption", type: "text", label: "تعليق" },
  ],
};

/** Private files sold in the store or attached to courses: never public, downloaded only after purchase. */
export const Files: CollectionConfig = {
  slug: "files",
  labels: { singular: "ملف رقمي", plural: "الملفات الرقمية (خاصة)" },
  admin: { group: "الأكاديمية والمتجر" },
  access: { read: isTeam, create: isTeam, update: isTeam, delete: isTeam },
  upload: { staticDir: "private-files" },
  fields: [{ name: "title", type: "text", label: "الاسم" }],
};
