import { APIError, type CollectionConfig } from "payload";

const isTeam = ({ req }: { req: { user?: { collection?: string } | null } }) => req.user?.collection === "users";

/** Academy and store customers: they sign in on the site, not in the admin. */
export const Members: CollectionConfig = {
  slug: "members",
  labels: { singular: "مشترك", plural: "المشتركون والعملاء" },
  auth: { tokenExpiration: 60 * 60 * 24 * 30, depth: 0, maxLoginAttempts: 8, lockTime: 15 * 60 * 1000 },
  hooks: {
    // Password rule enforced on the server too, not only in the browser.
    beforeOperation: [
      ({ args, operation }) => {
        const pw = (args as { data?: { password?: unknown } }).data?.password;
        if ((operation === "create" || operation === "update" || operation === "resetPassword") && typeof pw === "string" && pw.length < 8) {
          throw new APIError("كلمة المرور ٨ أحرف على الأقل.", 400, null, true);
        }
        return args;
      },
    ],
    // A customer with orders stays in the records.
    beforeDelete: [
      async ({ req, id }) => {
        const { totalDocs } = await req.payload.count({ collection: "orders", where: { member: { equals: id } }, overrideAccess: true });
        if (totalDocs > 0) throw new APIError("لا يمكن حذف عميل لديه طلبات.", 400, null, true);
      },
    ],
  },
  admin: { useAsTitle: "email", group: "الأكاديمية والمتجر", defaultColumns: ["email", "name", "subscriptionStatus", "subscriptionEnds"] },
  access: {
    create: () => true, // anyone can sign up
    read: ({ req }) => (isTeam({ req }) ? true : req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) => (isTeam({ req }) ? true : req.user ? { id: { equals: req.user.id } } : false),
    delete: isTeam,
    admin: () => false,
  },
  fields: [
    { name: "name", type: "text", label: "الاسم" },
    { name: "phone", type: "text", label: "الجوال" },
    {
      type: "collapsible",
      label: "الاشتراك",
      fields: [
        { name: "plan", type: "relationship", relationTo: "plans", label: "الخطة", access: { create: isTeam, update: isTeam } },
        {
          name: "subscriptionStatus",
          type: "select",
          label: "الحالة",
          defaultValue: "none",
          access: { create: isTeam, update: isTeam },
          options: [
            { label: "بدون اشتراك", value: "none" },
            { label: "فعّال", value: "active" },
            { label: "منتهي", value: "expired" },
          ],
        },
        { name: "subscriptionEnds", type: "date", label: "ينتهي في", access: { create: isTeam, update: isTeam } },
      ],
    },
    { name: "courses", type: "relationship", relationTo: "courses", hasMany: true, label: "دورات مشتراة", access: { create: isTeam, update: isTeam } },
    { name: "products", type: "relationship", relationTo: "products", hasMany: true, label: "منتجات مشتراة", access: { create: isTeam, update: isTeam } },
  ],
};
