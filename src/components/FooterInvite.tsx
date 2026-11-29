"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** The quiet invitation at the end of each page; not repeated on the contact page itself. */
export function FooterInvite() {
  const path = usePathname();
  // The home page already ends with its own invitation (out of the cave, into the light).
  if (path === "/" || path.startsWith("/contact") || path.startsWith("/checkout") || path.startsWith("/account")) return null;
  return (
    <section className="wrap border-t border-line py-24 md:py-32">
      <p className="say-md max-w-[20ch]">نختار عددًا محدودًا من المشاريع كل عام.</p>
      <Link href="/contact" className="info mt-6 inline-block underline decoration-1 underline-offset-[0.5em] hover:decoration-2">
        حدّثنا عن مشروعك
      </Link>
    </section>
  );
}
