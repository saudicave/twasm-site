/**
 * Public files (images, video) live under /public. When the site is served from
 * a sub-path (GitHub Pages: /twasm-site), plain paths must carry that prefix;
 * next/link adds it by itself, but <img>, <video> and CSS urls do not.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => (path.startsWith("/") && !path.startsWith(BASE_PATH + "/") ? BASE_PATH + path : path);
