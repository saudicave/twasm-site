"use server";

import { redirect } from "next/navigation";
import { getMember } from "@/lib/member";
import { createOrder, CheckoutError, type ItemKind } from "@/lib/orders";

const kinds: ItemKind[] = ["products", "courses", "plans"];
const safeBack = (b: string) => (b.startsWith("/") && !b.startsWith("//") ? b : "/");

/** "Buy" button: the server prices the item and opens a pending order, then sends the member to pay. */
export async function buy(form: FormData) {
  const kind = String(form.get("kind")) as ItemKind;
  const id = Number(form.get("id"));
  const back = safeBack(String(form.get("back") || "/"));
  if (!kinds.includes(kind) || !Number.isInteger(id)) redirect(back);

  const member = await getMember();
  if (!member) redirect(`/account/signup?next=${encodeURIComponent(back)}`);

  const s = (k: string) => String(form.get(k) || "").trim().slice(0, 300) || undefined;
  const shipping = form.has("ship_name") ? { name: s("ship_name"), phone: s("ship_phone"), city: s("ship_city"), address: s("ship_address") } : undefined;

  let orderId: number;
  try {
    orderId = (await createOrder(member, kind, id, shipping)).id;
  } catch (e) {
    const msg = e instanceof CheckoutError ? e.message : "حدث خطأ، حاول مرة أخرى.";
    redirect(`${back}${back.includes("?") ? "&" : "?"}error=${encodeURIComponent(msg)}`);
  }
  redirect(`/checkout/${orderId}`);
}
