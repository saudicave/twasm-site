import type { GlobalConfig } from "payload";

export const Settings: GlobalConfig = {
  slug: "settings",
  label: "إعدادات الموقع",
  admin: { group: "الإدارة" },
  access: { read: () => true, update: ({ req }) => req.user?.collection === "users" },
  fields: [
    { name: "email", type: "email", label: "بريد التواصل" },
    { name: "instagram", type: "text", label: "رابط إنستغرام" },
    { name: "whatsapp", type: "text", label: "رقم واتساب" },
  ],
};
