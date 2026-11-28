import type { CollectionConfig } from "payload";
import { slugField, imageField, imagesField, isTeam } from "../fields";

const publicRead = { read: () => true, create: isTeam, update: isTeam, delete: isTeam };
const price = (label = "السعر (ريال)") => ({ name: "price", type: "number" as const, label, min: 0, required: true });

/** Academy: courses with lessons. A course is free, part of the subscription, or bought on its own. */
export const Courses: CollectionConfig = {
  slug: "courses",
  labels: { singular: "دورة", plural: "الدورات" },
  admin: { useAsTitle: "title", group: "الأكاديمية والمتجر", defaultColumns: ["title", "access", "price"] },
  access: publicRead,
  fields: [
    { name: "title", type: "text", label: "العنوان", required: true },
    { name: "summary", type: "textarea", label: "النبذة" },
    imageField("cover", "الغلاف"),
    { type: "row", fields: [{ name: "level", type: "select", label: "المستوى", options: ["مبتدئ", "متوسط", "متقدم"].map((v) => ({ label: v, value: v })) }, { name: "topic", type: "text", label: "المحور" }] },
    {
      name: "access",
      type: "select",
      label: "طريقة الوصول",
      defaultValue: "subscription",
      options: [
        { label: "مجانية", value: "free" },
        { label: "ضمن الاشتراك", value: "subscription" },
        { label: "شراء منفصل", value: "purchase" },
      ],
    },
    { ...price(), required: false, admin: { condition: (_: unknown, d: { access?: string }) => d?.access === "purchase" } },
    {
      name: "lessons",
      type: "array",
      label: "الدروس (اسحب للترتيب)",
      fields: [
        { name: "title", type: "text", label: "عنوان الدرس", required: true },
        // Hidden from the public API: the site shows them only after checking the member's access.
        { name: "video", type: "upload", relationTo: "files", label: "فيديو الدرس (خاص)", access: { read: isTeam } },
        { name: "content", type: "richText", label: "المحتوى", access: { read: isTeam } },
        { name: "preview", type: "checkbox", label: "معاينة مجانية" },
        { name: "minutes", type: "number", label: "المدة بالدقائق" },
      ],
    },
    slugField("title"),
  ],
};

export const Books: CollectionConfig = {
  slug: "books",
  labels: { singular: "كتاب", plural: "مكتبة الأكاديمية" },
  admin: { useAsTitle: "title", group: "الأكاديمية والمتجر" },
  access: publicRead,
  fields: [
    { name: "title", type: "text", label: "العنوان", required: true },
    { type: "row", fields: [{ name: "author", type: "text", label: "المؤلف" }, { name: "year", type: "number", label: "السنة" }] },
    imageField("cover", "الغلاف"),
    { name: "note", type: "textarea", label: "قراءة توسّم للكتاب" },
    { name: "link", type: "text", label: "رابط" },
  ],
};

export const Lessons: CollectionConfig = {
  slug: "lessons",
  labels: { singular: "مقال تعليمي", plural: "المقالات التعليمية" },
  admin: { useAsTitle: "title", group: "الأكاديمية والمتجر" },
  access: publicRead,
  fields: [
    { name: "title", type: "text", label: "العنوان", required: true },
    { type: "row", fields: [{ name: "topic", type: "text", label: "المحور" }, { name: "level", type: "select", label: "المستوى", options: ["مبتدئ", "متوسط", "متقدم"].map((v) => ({ label: v, value: v })) }, { name: "minutes", type: "number", label: "دقائق القراءة" }] },
    { name: "summary", type: "textarea", label: "الملخّص" },
    { name: "content", type: "richText", label: "النص" },
    { name: "sources", type: "array", label: "المصادر (إلزامية للمقالات العلمية)", fields: [{ name: "title", type: "text", label: "المصدر", required: true }, { name: "url", type: "text", label: "الرابط" }] },
    slugField("title"),
  ],
};

/** Subscription plans for the academy. */
export const Plans: CollectionConfig = {
  slug: "plans",
  labels: { singular: "خطة اشتراك", plural: "خطط الاشتراك" },
  admin: { useAsTitle: "name", group: "الأكاديمية والمتجر" },
  access: publicRead,
  fields: [
    { name: "name", type: "text", label: "الاسم", required: true },
    { type: "row", fields: [price(), { name: "months", type: "number", label: "المدة بالأشهر", required: true, defaultValue: 1, min: 1 }] },
    { name: "features", type: "text", hasMany: true, label: "المزايا" },
    { name: "active", type: "checkbox", label: "متاحة للبيع", defaultValue: true },
  ],
};

/** Store: digital products (file delivered after payment) and physical ones. */
export const Products: CollectionConfig = {
  slug: "products",
  labels: { singular: "منتج", plural: "المتجر" },
  admin: { useAsTitle: "title", group: "الأكاديمية والمتجر", defaultColumns: ["title", "kind", "price", "active"] },
  access: publicRead,
  fields: [
    { name: "title", type: "text", label: "الاسم", required: true },
    { name: "summary", type: "textarea", label: "الوصف" },
    { type: "row", fields: [price(), { name: "kind", type: "select", label: "النوع", defaultValue: "digital", options: [{ label: "رقمي", value: "digital" }, { label: "مادي", value: "physical" }] }] },
    imageField("cover", "الصورة الرئيسية", true),
    imagesField("gallery", "صور إضافية", 0),
    { name: "file", type: "upload", relationTo: "files", label: "الملف الرقمي (يُرسل بعد الدفع)", access: { read: isTeam }, admin: { condition: (_: unknown, d: { kind?: string }) => d?.kind === "digital" } },
    { name: "stock", type: "number", label: "المخزون", admin: { condition: (_: unknown, d: { kind?: string }) => d?.kind === "physical" } },
    { name: "active", type: "checkbox", label: "معروض للبيع", defaultValue: true },
    slugField("title"),
  ],
};

/** Orders: created at checkout, marked paid only after Moyasar confirms the payment server-side. */
export const Orders: CollectionConfig = {
  slug: "orders",
  labels: { singular: "طلب", plural: "الطلبات" },
  admin: { useAsTitle: "id", group: "الأكاديمية والمتجر", defaultColumns: ["id", "member", "amount", "status", "createdAt"] },
  access: {
    read: ({ req }) => (isTeam({ req }) ? true : req.user ? { member: { equals: req.user.id } } : false),
    create: isTeam,
    update: isTeam,
    delete: isTeam,
  },
  fields: [
    { name: "member", type: "relationship", relationTo: "members", label: "العميل", required: true },
    {
      name: "item",
      type: "relationship",
      relationTo: ["products", "courses", "plans"],
      label: "المشترى",
      required: true,
    },
    { type: "row", fields: [{ name: "amount", type: "number", label: "المبلغ (ريال)", required: true }, { name: "currency", type: "text", defaultValue: "SAR", label: "العملة" }] },
    {
      name: "status",
      type: "select",
      label: "الحالة",
      defaultValue: "pending",
      options: [
        { label: "بانتظار الدفع", value: "pending" },
        { label: "مدفوع", value: "paid" },
        { label: "فشل", value: "failed" },
        { label: "مسترجع", value: "refunded" },
      ],
    },
    { name: "moyasarPaymentId", type: "text", label: "رقم عملية ميسّر", unique: true, index: true, admin: { readOnly: true } },
    {
      name: "shipping",
      type: "group",
      label: "التوصيل (للمنتجات المادية)",
      fields: [
        { type: "row", fields: [{ name: "name", type: "text", label: "الاسم" }, { name: "phone", type: "text", label: "الجوال" }] },
        { type: "row", fields: [{ name: "city", type: "text", label: "المدينة" }, { name: "address", type: "textarea", label: "العنوان" }] },
        {
          name: "status",
          type: "select",
          label: "حالة الشحن",
          defaultValue: "waiting",
          options: [
            { label: "بانتظار التجهيز", value: "waiting" },
            { label: "تم الشحن", value: "shipped" },
            { label: "تم التسليم", value: "delivered" },
          ],
        },
      ],
    },
  ],
};
