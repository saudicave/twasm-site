/**
 * Server-only helpers for the academy and store: who is signed in, and what they may open.
 * Everything here runs on the server; prices and access are never decided in the browser.
 */
import { cache } from "react";
import { headers } from "next/headers";
import { getPayload } from "payload";
import config from "@payload-config";
import type { Course, Member, Product } from "@/payload-types";

export const payload = () => getPayload({ config });

/** The signed-in site member, or null. Team accounts (admin) are not members. */
export const getMember = cache(async (): Promise<Member | null> => {
  const p = await payload();
  const { user } = await p.auth({ headers: await headers() });
  if (!user || user.collection !== "members") return null;
  return user as unknown as Member;
});

const ids = (list: (number | { id: number })[] | null | undefined) => (list ?? []).map((x) => (typeof x === "object" ? x.id : x));

export function subscriptionActive(m: Member | null) {
  return Boolean(m && m.subscriptionStatus === "active" && m.subscriptionEnds && new Date(m.subscriptionEnds) > new Date());
}

/** May this visitor watch the lessons of this course? */
export function canOpenCourse(m: Member | null, c: Course) {
  if (c.access === "free") return true;
  if (!m) return false;
  if (c.access === "subscription") return subscriptionActive(m) || ids(m.courses).includes(c.id);
  return ids(m.courses).includes(c.id);
}

export function ownsProduct(m: Member | null, p: Product) {
  return Boolean(m && ids(m.products).includes(p.id));
}

export const sar = (n: number) => `${n.toLocaleString("ar-SA")} ر.س`;

/** The site's public address, for links that leave and come back (payment callback).
 *  Taken from configuration, never from request headers. */
export async function origin() {
  return ((await payload()).config.serverURL || "http://localhost:3210").replace(/\/$/, "");
}
