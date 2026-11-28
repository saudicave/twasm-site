import type { Field } from "payload";

/** Shared field helpers so every collection speaks the same way in the admin. */

export const slugField = (from = "title"): Field => ({
  name: "slug",
  type: "text",
  label: "الرابط",
  required: true,
  unique: true,
  index: true,
  admin: {
    position: "sidebar",
    description: `يظهر في عنوان الصفحة، بحروف إنجليزية وشرطات (مثال: caracal). يُقترح من «${from}» إذا تُرك فارغًا.`,
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (value) return String(value).trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
        const src = data?.[from];
        if (typeof src === "string" && /[a-z0-9]/i.test(src)) return src.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
        return value;
      },
    ],
  },
});

export const markOptions = [
  { label: "قوس", value: "arch" },
  { label: "تدفّق", value: "flow" },
  { label: "جذر", value: "root" },
  { label: "عمق", value: "depth" },
  { label: "ضوء", value: "light" },
  { label: "مسار", value: "trace" },
  { label: "شقّ", value: "fissure" },
  { label: "إشارة", value: "signal" },
];

export const markField = (label = "علامة الكهف"): Field => ({ name: "mark", type: "select", label, options: markOptions, defaultValue: "arch" });

export const imageField = (name: string, label: string, required = false): Field => ({ name, type: "upload", relationTo: "media", label, required });

export const imagesField = (name: string, label: string, min = 1): Field => ({
  name,
  type: "upload",
  relationTo: "media",
  hasMany: true,
  label,
  minRows: min,
  admin: { description: "اسحب الصور لترتيبها." },
});

export const colorField = (name: string, label: string, defaultValue?: string): Field => ({
  name,
  type: "text",
  label,
  defaultValue,
  admin: { description: "لون بصيغة HEX مثل #1d2547" },
  validate: (v: unknown) => (!v || /^#[0-9a-fA-F]{6}$/.test(String(v)) ? true : "اكتب اللون بصيغة #RRGGBB"),
});

/** Who may change content: anyone signed in to the admin (team users). */
export const isTeam = ({ req }: { req: { user?: { collection?: string } | null } }) => req.user?.collection === "users";

/** After any save or delete, refresh every page so the site shows the change at once. */
const refresh = async () => {
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/", "layout");
  } catch {
    // Outside a Next request (scripts, seeding): nothing to refresh.
  }
};
export const refreshSite = { afterChange: [refresh], afterDelete: [refresh] };
