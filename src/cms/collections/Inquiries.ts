import { APIError, type CollectionConfig } from "payload";
import { isTeam } from "../fields";

/**
 * Messages sent from the contact page. Anyone may send one; only the team can read them.
 * A hidden «website» field catches bots, and every field has a length limit.
 */
export const Inquiries: CollectionConfig = {
  slug: "inquiries",
  labels: { singular: "رسالة", plural: "رسائل التواصل" },
  admin: { useAsTitle: "name", group: "الإدارة", defaultColumns: ["name", "contact", "company", "status", "createdAt"] },
  access: { create: () => true, read: isTeam, update: isTeam, delete: isTeam },
  hooks: {
    beforeValidate: [
      ({ data, req, operation }) => {
        if (operation !== "create" || isTeam({ req })) return data;
        if (data?.website) throw new APIError("تعذّر الإرسال.", 400, null, true); // honeypot
        return { ...data, status: "new" };
      },
    ],
  },
  fields: [
    { type: "row", fields: [{ name: "name", type: "text", label: "الاسم", required: true, maxLength: 120 }, { name: "contact", type: "text", label: "البريد أو الجوال", required: true, maxLength: 160 }] },
    { name: "company", type: "text", label: "الجهة", maxLength: 160 },
    { name: "message", type: "textarea", label: "الرسالة", required: true, maxLength: 4000 },
    {
      name: "status",
      type: "select",
      label: "الحالة",
      defaultValue: "new",
      admin: { position: "sidebar" },
      options: [
        { label: "جديدة", value: "new" },
        { label: "تم الرد", value: "replied" },
        { label: "مؤرشفة", value: "archived" },
      ],
    },
    { name: "website", type: "text", admin: { hidden: true }, access: { read: isTeam } },
  ],
};
