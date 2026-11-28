import { draftMode, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";

export const dynamic = "force-dynamic";

/** Opens a project in draft mode for the admin's live preview. Team members only. */
export async function GET(req: Request) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user || user.collection !== "users") return new Response("Not found", { status: 404 });
  const slug = new URL(req.url).searchParams.get("slug") ?? "";
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response("Save the project with a link (slug) first.", { status: 400 });
  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
