import type { File } from "@/payload-types";
import { getMember, ownsProduct, payload } from "@/lib/member";
import { sendPrivateFile } from "@/lib/privateFile";

export const dynamic = "force-dynamic";

/** A bought digital product: only its buyer can download it. */
export async function GET(req: Request, { params }: RouteContext<"/download/[id]">) {
  const member = await getMember();
  if (!member) return Response.redirect(new URL("/account/login?next=/account", req.url));
  const p = await payload();
  const product = await p.findByID({ collection: "products", id: Number((await params).id), depth: 1, overrideAccess: true }).catch(() => null);
  if (!product || !ownsProduct(member, product) || typeof product.file !== "object" || !product.file) return new Response("Not found", { status: 404 });
  return sendPrivateFile(product.file as File, req, true);
}
