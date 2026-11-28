/**
 * Orders and Moyasar payments (server only).
 *
 * The rule: the browser never decides a price or marks anything paid.
 * 1. createOrder() prices the item from the database and saves a pending order.
 * 2. The Moyasar form charges exactly that amount, tagged with the order id.
 * 3. confirmPayment() asks Moyasar directly (secret key) whether the payment is
 *    paid, for this amount, in SAR, for this order — and only then grants access.
 */
import type { Member, Order } from "@/payload-types";
import { payload } from "./member";

export type ItemKind = "products" | "courses" | "plans";

export class CheckoutError extends Error {}

type Shipping = { name?: string; phone?: string; city?: string; address?: string };

export async function createOrder(member: Member, kind: ItemKind, id: number, shipping?: Shipping) {
  const p = await payload();
  const item = await p.findByID({ collection: kind, id, depth: 0 }).catch(() => null);
  if (!item) throw new CheckoutError("المنتج غير موجود.");

  let amount = 0;
  if (kind === "products") {
    const prod = item as import("@/payload-types").Product;
    if (!prod.active) throw new CheckoutError("هذا المنتج غير متاح حاليًا.");
    if (prod.kind === "physical") {
      if (typeof prod.stock === "number" && prod.stock <= 0) throw new CheckoutError("نفدت الكمية.");
      if (!shipping?.name || !shipping.phone || !shipping.city || !shipping.address) throw new CheckoutError("أكمل بيانات التوصيل.");
    }
    amount = prod.price;
  } else if (kind === "courses") {
    const course = item as import("@/payload-types").Course;
    if (course.access !== "purchase" || !course.price) throw new CheckoutError("هذه الدورة لا تُباع منفصلة.");
    amount = course.price;
  } else {
    const plan = item as import("@/payload-types").Plan;
    if (!plan.active) throw new CheckoutError("هذه الخطة غير متاحة حاليًا.");
    amount = plan.price;
  }
  // Moyasar's minimum charge is 1 SAR (100 halalas).
  if (!(amount >= 1)) throw new CheckoutError("السعر غير صالح.");

  return p.create({
    collection: "orders",
    data: {
      member: member.id,
      item: { relationTo: kind, value: id },
      amount,
      currency: "SAR",
      status: "pending",
      shipping: shipping ? { ...shipping, status: "waiting" } : undefined,
    },
  });
}

/** Fetch a payment from Moyasar with the secret key (never exposed to the browser). */
async function fetchPayment(paymentId: string) {
  const key = process.env.MOYASAR_SECRET_KEY;
  if (!key) throw new CheckoutError("مفاتيح ميسّر غير مضبوطة.");
  if (!/^[0-9a-f-]{36}$/i.test(paymentId)) throw new CheckoutError("رقم العملية غير صالح.");
  const res = await fetch(`https://api.moyasar.com/v1/payments/${paymentId}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:`).toString("base64")}` },
    cache: "no-store",
  });
  if (!res.ok) throw new CheckoutError("تعذّر التحقق من الدفع.");
  return (await res.json()) as { id: string; status: string; amount: number; currency: string; metadata?: Record<string, string> | null };
}

const relId = (v: number | { id: number }) => (typeof v === "object" ? v.id : v);

/**
 * Verify a payment and, if it is genuinely paid for this order, mark the order paid
 * and grant what was bought. Safe to call twice: a paid order is never fulfilled again.
 */
export async function confirmPayment(orderId: number, paymentId: string): Promise<{ ok: boolean; order: Order }> {
  const p = await payload();
  const order = await p.findByID({ collection: "orders", id: orderId, depth: 0 });
  if (order.status === "paid") return { ok: order.moyasarPaymentId === paymentId, order };

  const pay = await fetchPayment(paymentId);
  const matches =
    pay.status === "paid" &&
    pay.currency === "SAR" &&
    pay.amount === Math.round(order.amount * 100) &&
    String(pay.metadata?.order_id ?? "") === String(order.id);

  if (!matches) {
    const failed = await p.update({ collection: "orders", id: order.id, data: { status: "failed", moyasarPaymentId: pay.id } });
    return { ok: false, order: failed };
  }

  // Claim the order in one atomic step, so two callbacks arriving together grant only once.
  // The unique payment id also stops one payment being reused for another order.
  const claimed = await (p.db as unknown as { pool: import("pg").Pool }).pool.query(
    "update orders set status = 'paid', moyasar_payment_id = $1, updated_at = now() where id = $2 and status <> 'paid' returning id",
    [pay.id, order.id],
  );
  const paid = await p.findByID({ collection: "orders", id: order.id, depth: 0 });
  if (claimed.rowCount === 1) await grant(paid);
  return { ok: true, order: paid };
}

async function grant(order: Order) {
  const p = await payload();
  const memberId = relId(order.member as number | { id: number });
  const member = await p.findByID({ collection: "members", id: memberId, depth: 0 });
  const kind = order.item.relationTo;
  const itemId = relId(order.item.value as number | { id: number });
  const list = (l: (number | { id: number })[] | null | undefined) => (l ?? []).map(relId);

  if (kind === "products") {
    const products = Array.from(new Set([...list(member.products), itemId]));
    await p.update({ collection: "members", id: memberId, data: { products } });
    const prod = await p.findByID({ collection: "products", id: itemId, depth: 0 });
    if (prod.kind === "physical" && typeof prod.stock === "number") {
      await p.update({ collection: "products", id: itemId, data: { stock: Math.max(0, prod.stock - 1) } });
    }
  } else if (kind === "courses") {
    const courses = Array.from(new Set([...list(member.courses), itemId]));
    await p.update({ collection: "members", id: memberId, data: { courses } });
  } else if (kind === "plans") {
    const plan = await p.findByID({ collection: "plans", id: itemId, depth: 0 });
    // Renewing early adds the new months after the current end date.
    const now = new Date();
    const from = member.subscriptionEnds && new Date(member.subscriptionEnds) > now ? new Date(member.subscriptionEnds) : now;
    const ends = new Date(from);
    ends.setMonth(ends.getMonth() + plan.months);
    await p.update({
      collection: "members",
      id: memberId,
      data: { plan: plan.id, subscriptionStatus: "active", subscriptionEnds: ends.toISOString() },
    });
  }
}
