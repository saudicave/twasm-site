/**
 * Serve a private upload (collection "files") after the caller has checked access.
 * Supports byte ranges so lesson videos can stream and seek.
 */
import { createReadStream } from "fs";
import { stat } from "fs/promises";
import path from "path";
import { Readable } from "stream";
import type { File } from "@/payload-types";

const dir = path.resolve(process.cwd(), "private-files");

export async function sendPrivateFile(file: File, req: Request, download: boolean) {
  if (!file.filename) return new Response("Not found", { status: 404 });
  const full = path.join(dir, path.basename(file.filename));
  const info = await stat(full).catch(() => null);
  if (!info) return new Response("Not found", { status: 404 });

  const type = file.mimeType || "application/octet-stream";
  const headers: Record<string, string> = {
    "Content-Type": type,
    "Cache-Control": "private, no-store",
    "Accept-Ranges": "bytes",
    "X-Content-Type-Options": "nosniff",
    "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${file.filename.replace(/[^\x20-\x7e]|["\\]/g, "_")}"; filename*=UTF-8''${encodeURIComponent(file.filename).replace(/['()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase())}`,
    "Last-Modified": info.mtime.toUTCString(),
    ETag: `"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`,
  };

  // A single byte range; multi-range requests and stale If-Range get the whole file.
  const ifRange = req.headers.get("if-range");
  const fresh = !ifRange || ifRange === headers.ETag || ifRange === headers["Last-Modified"];
  const range = fresh ? /^bytes=(\d*)-(\d*)$/.exec((req.headers.get("range") ?? "").trim()) : null;
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, info.size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
    if (start > end || start >= info.size) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${info.size}` } });
    const body = Readable.toWeb(createReadStream(full, { start, end })) as ReadableStream;
    return new Response(body, { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${info.size}`, "Content-Length": String(end - start + 1) } });
  }
  const body = Readable.toWeb(createReadStream(full)) as ReadableStream;
  return new Response(body, { headers: { ...headers, "Content-Length": String(info.size) } });
}
