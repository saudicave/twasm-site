"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

// The store and accounts need the server; the static (GitHub Pages) copy hides them.
const live = !process.env.NEXT_PUBLIC_BASE_PATH;

const links = [
  { href: "/work", label: "الأعمال", match: "/work" },
  { href: "/#programs", label: "الخدمات", match: "/services" },
  { href: "/journal", label: "تفكير", match: "/journal" },
  { href: "/academy", label: "الأكاديمية", match: "/academy" },
  ...(live ? [{ href: "/store", label: "المتجر", match: "/store" }] : []),
  { href: "/lab", label: "المختبر", match: "/lab" },
  { href: "/about", label: "عن توسّم", match: "/about" },
];

/** Light is the default; the choice is remembered. */
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("twasm-theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "الوضع الفاتح" : "الوضع الداكن"}
      aria-pressed={dark}
      className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-soft"
    >
      {dark ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}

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
            <ThemeToggle />
            {live && (
              <Link href="/account" aria-label="حسابي" className="grid h-10 w-10 place-items-center opacity-80 transition-opacity hover:opacity-100">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                </svg>
              </Link>
            )}
            <Link href="/contact" className="btn hidden !min-h-10 !px-5 text-sm md:inline-flex">
              ابدأ مشروعك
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
          <Link href="/contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="btn mt-8 justify-center">
            ابدأ مشروعك
          </Link>
        </nav>
      </div>
    </>
  );
}
