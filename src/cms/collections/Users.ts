import type { CollectionConfig, Access, FieldAccess } from "payload";

type Team = { collection?: string; role?: string | null; id?: number | string };
const team = (u: unknown) => (u as Team | null)?.collection === "users";
const isAdmin = (u: unknown) => team(u) && (u as Team).role === "admin";
const anyTeam: Access = ({ req }) => team(req.user);
const adminOnly: Access = ({ req }) => isAdmin(req.user);
/** Admins manage everyone; an editor may only edit their own account. */
const selfOrAdmin: Access = ({ req }) => (isAdmin(req.user) ? true : team(req.user) ? { id: { equals: (req.user as Team).id } } : false);
const roleAccess: FieldAccess = ({ req }) => isAdmin(req.user);

/** The studio team: they sign in to the admin. */
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "عضو الفريق", plural: "فريق توسّم" },
  auth: true,
  admin: { useAsTitle: "name", group: "الإدارة" },
  // Site members are signed-in users too, so every operation must be limited to the team explicitly.
  access: { read: anyTeam, create: adminOnly, update: selfOrAdmin, delete: adminOnly, unlock: adminOnly, admin: ({ req }) => team(req.user) },
  hooks: {
    // The very first account (created on the admin's first screen) is the studio's admin.
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === "create") {
          const { totalDocs } = await req.payload.count({ collection: "users", overrideAccess: true });
          if (totalDocs === 0) data.role = "admin";
        }
        return data;
      },
    ],
  },
  fields: [
    { name: "name", type: "text", label: "الاسم", required: true },
    {
      name: "role",
      type: "select",
      label: "الصلاحية",
      defaultValue: "editor",
      access: { create: roleAccess, update: roleAccess },
      options: [
        { label: "مدير", value: "admin" },
        { label: "محرر", value: "editor" },
      ],
    },
  ],
};
