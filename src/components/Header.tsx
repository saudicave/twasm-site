"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

// The studio's own navigation stays short and quiet. The academy and store are
// separate worlds reached from the footer, the way a house keeps its shop apart.
const links = [
  { href: "/work", label: "الأعمال", match: "/work" },
  { href: "/#programs", label: "الخدمات", match: "/services" },
  { href: "/journal", label: "تفكير", match: "/journal" },
  { href: "/about", label: "عن توسّم", match: "/about" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50 backdrop-blur-xl">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <Link href="/" aria-label="توسّم — الصفحة الرئيسية" className="block shrink-0" onClick={() => setOpen(false)}>
            <Logo className="h-11 w-auto" arch="var(--w-ink, var(--accent))" />
          </Link>

          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-8 text-[0.95rem] md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="opacity-80 transition-opacity hover:opacity-100" aria-current={pathname.startsWith(l.match) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden text-[0.95rem] underline decoration-1 underline-offset-[0.5em] opacity-90 transition-opacity hover:opacity-100 md:inline"
              aria-current={pathname.startsWith("/contact") ? "page" : undefined}
            >
              تواصل
            </Link>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-6">
                <span className={`absolute inset-x-0 top-0 h-0.5 rounded bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute inset-x-0 bottom-0 h-0.5 rounded bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-bg pt-20 transition-opacity duration-300 md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
      >
        <nav aria-label="القائمة" className="wrap flex flex-col">
          {links.map((l) => (
            <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="border-b border-line py-5 text-2xl font-medium">
              {l.label}
            </Link>
          ))}
          <Link href="/contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="border-b border-line py-5 text-2xl font-medium">
            تواصل
          </Link>
        </nav>
      </div>
    </>
  );
}
