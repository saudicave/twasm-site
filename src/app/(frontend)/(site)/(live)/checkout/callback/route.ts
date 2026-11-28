import { NextResponse } from "next/server";
import { getMember } from "@/lib/member";
import { confirmPayment } from "@/lib/orders";

export const dynamic = "force-dynamic";

/**
 * Moyasar sends the buyer back here with ?id=<payment id>. We never trust the
 * query string: confirmPayment() asks Moyasar itself before granting anything.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const orderId = Number(url.searchParams.get("order"));
  const paymentId = url.searchParams.get("id") ?? "";
  const to = (path: string) => NextResponse.redirect(new URL(path, url.origin));
  if (!Number.isInteger(orderId) || !paymentId) return to("/account");

  const member = await getMember();
  try {
    const { ok, order } = await confirmPayment(orderId, paymentId);
    const owner = typeof order.member === "object" ? order.member.id : order.member;
    if (member && owner !== member.id) return to("/account");
    return ok ? to(`/account?paid=${order.id}`) : to(`/checkout/${order.id}?failed=1`);
  } catch (e) {
    console.error("[checkout] payment confirmation failed", e);
    return to(`/checkout/${orderId}?failed=1`);
  }
}
