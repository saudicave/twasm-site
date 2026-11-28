/**
 * Orders and Moyasar payments (server only).
 *
 * Rules:
 * - The browser never decides a price or marks anything paid.
 * - createOrder() prices the item from the database and opens (or reuses) a pending order.
 * - The Moyasar form charges exactly that amount, tagged with the order id.
 * - confirmPayment() asks Moyasar directly (secret key) whether the payment is paid,
 *   for this amount, in SAR, for this order. Only then, in ONE database transaction,
 *   the order is claimed and access is granted. If anything fails the transaction rolls
 *   back and the order stays payable, so a retry (callback, webhook) can finish it.
 */
import type { Course, Member, Order, Plan, Product } from "@/payload-types";
import type { Pool, PoolClient } from "pg";
import { payload } from "./member";

export type ItemKind = "products" | "courses" | "plans";

import { checkoutErrors, type CheckoutCode } from "./checkoutErrors";
export { checkoutErrors, type CheckoutCode };

export class CheckoutError extends Error {
  constructor(public code: CheckoutCode) {
    super(checkoutErrors[code]);
  }
}

/** A pending order can be paid for 24 hours; after that its price is re-checked from scratch. */
export const ORDER_TTL_MS = 24 * 60 * 60 * 1000;

const halalas = (sar: number) => Math.round(sar * 100);
const relId = (v: number | { id: number } | null | undefined) => (v && typeof v === "object" ? v.id : (v ?? 0));
const ids = (l: (number | { id: number })[] | null | undefined) => (l ?? []).map(relId);

type Shipping = { name?: string; phone?: string; city?: string; address?: string };

/** Saudi mobile numbers: 05XXXXXXXX or +9665XXXXXXXX (spaces and dashes ignored). */
export const validPhone = (p: string) => /^(?:\+?966|0)5\d{8}$/.test(p.replace(/[\s-]/g, ""));

/** The current price of an item, and whether this member may buy it now. Throws CheckoutError. */
export async function priceFor(member: Member, kind: ItemKind, id: number): Promise<{ amount: number; physical: boolean }> {
  const p = await payload();
  const item = await p.findByID({ collection: kind, id, depth: 0, overrideAccess: true }).catch(() => null);
  if (!item) throw new CheckoutError("missing");

  if (kind === "products") {
    const prod = item as Product;
    if (!prod.active) throw new CheckoutError("inactive");
    const physical = prod.kind === "physical";
    if (physical && typeof prod.stock === "number" && prod.stock <= 0) throw new CheckoutError("soldOut");
    if (!physical && ids(member.products).includes(prod.id)) throw new CheckoutError("owned");
    return check(prod.price, physical);
  }
  if (kind === "courses") {
    const course = item as Course;
    if (course.access !== "purchase" || !course.price) throw new CheckoutError("notForSale");
    if (ids(member.courses).includes(course.id)) throw new CheckoutError("owned");
    return check(course.price, false);
  }
  const plan = item as Plan;
  if (!plan.active) throw new CheckoutError("inactive");
  return check(plan.price, false);
}

function check(amount: number, physical: boolean) {
  // Moyasar's minimum charge is 1 SAR; prices carry at most two decimals (halalas).
  if (!(amount >= 1) || halalas(amount) / 100 !== amount) throw new CheckoutError("price");
  return { amount, physical };
}

export async function createOrder(member: Member, kind: ItemKind, id: number, shipping?: Shipping) {
  // The delivery address for physical items is collected on the checkout page, before the card form appears.
  const { amount, physical } = await priceFor(member, kind, id);
  const p = await payload();

  // Reuse a recent pending order for the same item and price instead of piling up new ones.
  const since = new Date(Date.now() - ORDER_TTL_MS).toISOString();
  const { docs } = await p.find({
    collection: "orders",
    where: {
      and: [
        { member: { equals: member.id } },
        { status: { equals: "pending" } },
        { amount: { equals: amount } },
        { createdAt: { greater_than: since } },
        { "item.relationTo": { equals: kind } },
        { "item.value": { equals: id } },
      ],
    },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  if (docs[0]) return docs[0];

  return p.create({
    collection: "orders",
    overrideAccess: true,
    data: {
      member: member.id,
      item: { relationTo: kind, value: id },
      amount,
      currency: "SAR",
      status: "pending",
      shipping: physical ? { ...shipping, status: "waiting" } : undefined,
    },
  });
}

/**
 * Is this pending order still payable as it stands (not expired, same price, still for sale)?
 * Returns the reason if not.
 */
export async function orderStillValid(member: Member, order: Order): Promise<CheckoutCode | null> {
  if (Date.now() - new Date(order.createdAt).getTime() > ORDER_TTL_MS) return "expired";
  try {
    const { amount } = await priceFor(member, order.item.relationTo as ItemKind, relId(order.item.value as number | { id: number }));
    return halalas(amount) === halalas(order.amount) ? null : "expired";
  } catch (e) {
    return e instanceof CheckoutError ? e.code : "generic";
  }
}

type MoyasarPayment = { id: string; status: string; amount: number; currency: string; metadata?: Record<string, string> | null };

/** Fetch a payment from Moyasar with the secret key (never exposed to the browser). */
async function fetchPayment(paymentId: string): Promise<MoyasarPayment> {
  const key = process.env.MOYASAR_SECRET_KEY;
  if (!key) throw new Error("MOYASAR_SECRET_KEY is not set");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(paymentId)) throw new Error("invalid payment id");
  const res = await fetch(`https://api.moyasar.com/v1/payments/${paymentId}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:`).toString("base64")}` },
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Moyasar responded ${res.status}`);
  return (await res.json()) as MoyasarPayment;
}

const pool = async () => ((await payload()).db as unknown as { pool: Pool }).pool;

/** Add months in UTC, keeping the day of month (31 Jan + 1 month = 28/29 Feb, not 3 Mar). */
export function addMonths(from: Date, months: number) {
  const n = Math.max(1, Math.trunc(months));
  const day = from.getUTCDate();
  const d = new Date(from);
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + n);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d;
}

/**
 * Verify a payment and, if it is genuinely paid for this order, claim the order and grant
 * what was bought, atomically. Safe to call any number of times, from the callback or the webhook.
 */
export async function confirmPayment(orderId: number, paymentId: string): Promise<{ ok: boolean; order: Order }> {
  const p = await payload();
  const order = await p.findByID({ collection: "orders", id: orderId, depth: 0, overrideAccess: true });
  if (order.status === "paid") return { ok: order.moyasarPaymentId === paymentId, order };

  const pay = await fetchPayment(paymentId);
  const forThisOrder = String(pay.metadata?.order_id ?? "") === String(order.id);
  const matches = forThisOrder && pay.status === "paid" && pay.currency === "SAR" && pay.amount === halalas(order.amount);

  if (!matches) {
    // Only this order's own failed attempt may mark it failed, and never over a paid order.
    if (forThisOrder && pay.status === "failed") {
      await (await pool()).query("update orders set status = 'failed', updated_at = now() where id = $1 and status = 'pending'", [order.id]);
    }
    return { ok: false, order: await p.findByID({ collection: "orders", id: order.id, depth: 0, overrideAccess: true }) };
  }

  const client = await (await pool()).connect();
  try {
    await client.query("begin");
    // Claim: only a pending or failed order can become paid. A refunded order is never re-granted.
    const claimed = await client.query(
      "update orders set status = 'paid', moyasar_payment_id = $1, updated_at = now() where id = $2 and status in ('pending', 'failed') returning id",
      [pay.id, order.id],
    );
    if (claimed.rowCount === 1) await grant(client, order);
    await client.query("commit");
  } catch (e) {
    await client.query("rollback").catch(() => {});
    throw e;
  } finally {
    client.release();
  }
  const paid = await p.findByID({ collection: "orders", id: order.id, depth: 0, overrideAccess: true });
  return { ok: paid.status === "paid" && paid.moyasarPaymentId === pay.id, order: paid };
}

/** Grant inside the claiming transaction. The member row is locked so parallel grants queue up. */
async function grant(db: PoolClient, order: Order) {
  const memberId = relId(order.member as number | { id: number });
  const kind = order.item.relationTo as ItemKind;
  const itemId = relId(order.item.value as number | { id: number });
  const member = await db.query("select subscription_ends from members where id = $1 for update", [memberId]);
  if (member.rowCount !== 1) throw new Error(`member ${memberId} not found`);

  const addRel = async (column: "courses_id" | "products_id", path: "courses" | "products") =>
    db.query(
      `insert into members_rels (parent_id, path, ${column}, "order")
       select $1::int, $2::varchar, $3::int, coalesce((select max("order") from members_rels where parent_id = $1::int and path = $2::varchar), 0) + 1
       where not exists (select 1 from members_rels where parent_id = $1::int and path = $2::varchar and ${column} = $3::int)`,
      [memberId, path, itemId],
    );

  if (kind === "courses") {
    await addRel("courses_id", "courses");
  } else if (kind === "products") {
    const prod = await db.query("select kind from products where id = $1", [itemId]);
    if (prod.rowCount !== 1) throw new Error(`product ${itemId} not found`);
    await addRel("products_id", "products");
    if (prod.rows[0].kind === "physical") {
      // Atomic decrement; if stock ran out while the buyer was paying, flag the order for the team.
      const left = await db.query("update products set stock = stock - 1 where id = $1 and (stock is null or stock > 0) returning stock", [itemId]);
      if (left.rowCount === 0) await db.query("update orders set issue = $2 where id = $1", [order.id, "نفدت الكمية أثناء الدفع: يحتاج تواصل أو استرجاع"]);
    }
  } else {
    const plan = await db.query("select months from plans where id = $1", [itemId]);
    if (plan.rowCount !== 1) throw new Error(`plan ${itemId} not found`);
    // Renewing early adds the new months after the current end date.
    const now = new Date();
    const current: Date | null = member.rows[0].subscription_ends;
    const ends = addMonths(current && current > now ? current : now, Number(plan.rows[0].months));
    await db.query("update members set plan_id = $2, subscription_status = 'active', subscription_ends = $3, updated_at = now() where id = $1", [memberId, itemId, ends]);
  }
}
