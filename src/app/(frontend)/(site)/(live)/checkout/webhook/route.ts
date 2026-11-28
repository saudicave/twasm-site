import { timingSafeEqual } from "crypto";
import { confirmPayment } from "@/lib/orders";

export const dynamic = "force-dynamic";

/**
 * Moyasar webhook (set it in the Moyasar dashboard to <site>/checkout/webhook with a secret token).
 * Finishes orders whose buyer closed the tab before returning from the payment page.
 * The payload is not trusted: confirmPayment() re-fetches the payment from Moyasar.
 */
export async function POST(req: Request) {
  const secret = process.env.MOYASAR_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhook not configured", { status: 503 });
  const body = (await req.json().catch(() => null)) as { type?: string; secret_token?: string; data?: { id?: string; metadata?: { order_id?: string } } } | null;
  const token = Buffer.from(String(body?.secret_token ?? ""));
  const expected = Buffer.from(secret);
  if (token.length !== expected.length || !timingSafeEqual(token, expected)) return new Response("Forbidden", { status: 403 });

  const orderId = Number(body?.data?.metadata?.order_id);
  const paymentId = body?.data?.id;
  if (body?.type === "payment_paid" && Number.isInteger(orderId) && paymentId) {
    try {
      await confirmPayment(orderId, paymentId);
    } catch (e) {
      console.error("[webhook] confirmation failed", e);
      return new Response("Retry later", { status: 500 }); // Moyasar retries failed deliveries
    }
  }
  return new Response("ok");
}
