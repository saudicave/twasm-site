"use server";

import { redirect } from "next/navigation";
import { getMember, payload } from "@/lib/member";
import { createOrder, CheckoutError, validPhone, type ItemKind } from "@/lib/orders";
import { safePath } from "@/lib/safePath";

const kinds: ItemKind[] = ["products", "courses", "plans"];
const withError = (path: string, code: string) => `${path}${path.includes("?") ? "&" : "?"}error=${code}`;

/** "Buy": the server prices the item and opens a pending order, then sends the member to pay. */
export async function buy(form: FormData) {
  const kind = String(form.get("kind")) as ItemKind;
  const id = Number(form.get("id"));
  const back = safePath(form.get("back"), "/");
  if (!kinds.includes(kind) || !Number.isInteger(id) || id <= 0) redirect(back);

  const member = await getMember();
  if (!member) redirect(`/account/signup?next=${encodeURIComponent(back)}`);

  let orderId: number;
  try {
    orderId = (await createOrder(member, kind, id)).id;
  } catch (e) {
    if (!(e instanceof CheckoutError)) console.error("[checkout] createOrder failed", e);
    redirect(withError(back, e instanceof CheckoutError ? e.code : "generic"));
  }
  redirect(`/checkout/${orderId}`);
}

/** Physical products: the delivery address is collected on the checkout page, before paying. */
export async function saveShipping(form: FormData) {
  const orderId = Number(form.get("order"));
  const member = await getMember();
  if (!member || !Number.isInteger(orderId)) redirect("/account");
  const s = (k: string) => String(form.get(k) || "").trim().slice(0, 300);
  const p = await payload();
  const order = await p.findByID({ collection: "orders", id: orderId, depth: 0, overrideAccess: true }).catch(() => null);
  const mine = order && (typeof order.member === "object" ? order.member.id : order.member) === member.id;
  if (!order || !mine || order.status === "paid") redirect("/account");
  const shipping = { name: s("ship_name"), phone: s("ship_phone"), city: s("ship_city"), address: s("ship_address") };
  // Keep what was typed even when something is wrong, so the buyer only fixes that field.
  await p.update({ collection: "orders", id: orderId, data: { shipping: { ...shipping, status: "waiting" } }, overrideAccess: true });
  const complete = shipping.name && shipping.city && shipping.address && validPhone(shipping.phone);
  redirect(complete ? `/checkout/${orderId}` : withError(`/checkout/${orderId}`, "shipping"));
}
