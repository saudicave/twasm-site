import type { GlobalConfig } from "payload";
import { refreshSite } from "../fields";

export const Settings: GlobalConfig = {
  slug: "settings",
  label: "إعدادات الموقع",
  admin: { group: "الإدارة" },
  hooks: { afterChange: refreshSite.afterChange },
  access: { read: () => true, update: ({ req }) => req.user?.collection === "users" },
  fields: [
    { name: "email", type: "email", label: "بريد التواصل" },
    { name: "instagram", type: "text", label: "رابط إنستغرام" },
    { name: "whatsapp", type: "text", label: "رقم واتساب" },
  ],
};
