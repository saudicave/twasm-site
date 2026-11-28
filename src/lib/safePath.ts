/**
 * Only same-site paths are allowed as "come back to" targets (?next=, back=).
 * Blocks //evil.com, /\evil.com, control characters and absolute URLs.
 */
export function safePath(input: unknown, fallback = "/account"): string {
  if (typeof input !== "string" || !input.startsWith("/") || /[\\\u0000-\u001f\u007f]/.test(input)) return fallback;
  try {
    const u = new URL(input, "http://site.local");
    return u.origin === "http://site.local" ? u.pathname + u.search + u.hash : fallback;
  } catch {
    return fallback;
  }
}
