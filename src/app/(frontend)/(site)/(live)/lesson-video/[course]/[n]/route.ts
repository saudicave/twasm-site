import type { File } from "@/payload-types";
import { canOpenCourse, getMember, payload } from "@/lib/member";
import { sendPrivateFile } from "@/lib/privateFile";

export const dynamic = "force-dynamic";

/** A lesson video streams only to someone who may open the course (or if the lesson is a free preview). */
export async function GET(req: Request, { params }: RouteContext<"/lesson-video/[course]/[n]">) {
  const { course: slug, n } = await params;
  const p = await payload();
  const { docs } = await p.find({ collection: "courses", where: { slug: { equals: slug } }, limit: 1, depth: 1, overrideAccess: true });
  const course = docs[0];
  const lesson = course?.lessons?.[Number(n) - 1];
  if (!course || !lesson || typeof lesson.video !== "object" || !lesson.video) return new Response("Not found", { status: 404 });
  if (!lesson.preview && !canOpenCourse(await getMember(), course)) return new Response("Forbidden", { status: 403 });
  return sendPrivateFile(lesson.video as File, req, false);
}
