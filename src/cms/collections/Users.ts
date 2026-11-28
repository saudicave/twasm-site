import type { CollectionConfig } from "payload";

/** The studio team: they sign in to the admin. */
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "عضو الفريق", plural: "فريق توسّم" },
  auth: true,
  admin: { useAsTitle: "name", group: "الإدارة" },
  access: { read: ({ req }) => req.user?.collection === "users" },
  fields: [
    { name: "name", type: "text", label: "الاسم", required: true },
    {
      name: "role",
      type: "select",
      label: "الصلاحية",
      defaultValue: "editor",
      options: [
        { label: "مدير", value: "admin" },
        { label: "محرر", value: "editor" },
      ],
    },
  ],
};
