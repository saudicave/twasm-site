/**
 * Regenerates src/payload-types.ts and the admin import map (local development only).
 * The Payload CLI crashes on Node 24, so we run the same generators inside Next.
 * Run: curl "http://localhost:3210/gen-cms?key=$PAYLOAD_SECRET"
 */
import config from "@payload-config";
import { generateImportMap } from "payload";
import { generateTypes } from "payload/node";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key");
  if (process.env.NODE_ENV !== "development" || !key || key !== process.env.PAYLOAD_SECRET) {
    return new Response("Not found", { status: 404 });
  }
  const sanitized = await config;
  await generateTypes(sanitized, { log: false });
  await generateImportMap(sanitized, { force: true, log: false });
  return new Response("ok");
}
