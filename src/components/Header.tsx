"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { toDadan } from "@/lib/inscribe";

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
    if (!open) return;
    // Inside the menu: Esc closes it, and Tab stays within it.
    const menu = document.getElementById("mobile-menu");
    const items = () => Array.from(menu?.querySelectorAll<HTMLElement>("a, button") ?? []);
    items()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-button")?.focus();
      } else if (e.key === "Tab") {
        const list = [document.getElementById("menu-button")!, ...items()];
        const i = list.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : (i + 1) % list.length;
        e.preventDefault();
        list[next]?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50 backdrop-blur-xl" data-open={open || undefined}>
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
              id="menu-button"
              type="button"
              className="relative z-[60] grid h-11 w-11 place-items-center md:hidden"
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

      {/* The menu: you step back into the cave. It rises in the shape of the arch,
          and the sections stand in the light that comes from the upper right. */}
      <div
        id="mobile-menu"
        className={`mobile-menu fixed inset-0 z-40 text-[#e7e3de] md:hidden ${open ? "is-open" : "pointer-events-none"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(90% 60% at 100% 0%, rgba(245,230,204,.16), transparent 70%)" }} aria-hidden="true" />
        <nav aria-label="القائمة" className="relative flex h-full flex-col justify-center px-8 pb-10">
          {[...links, { href: "/contact", label: "تواصل", match: "/contact" }].map((l, i) => {
            const current = pathname.startsWith(l.match);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={current ? "page" : undefined}
                className="menu-item flex items-baseline gap-4 py-3 text-[2.2rem] font-light leading-tight"
                style={{ ["--i" as string]: i }}
              >
                <span className="w-7 text-[1.1rem] opacity-50 [font-family:var(--font-dadan),serif]" aria-hidden="true">
                  {current ? toDadan(l.label.replace("عن ", "")).slice(0, 2) : ""}
                </span>
                <span className={current ? "" : "opacity-80"}>{l.label}</span>
              </Link>
            );
          })}
          <div className="menu-item mt-10 flex gap-6 text-[0.95rem] text-[#b7b3ac]" style={{ ["--i" as string]: links.length + 1 }}>
            <Link href="/academy" onClick={() => setOpen(false)}>الأكاديمية</Link>
            <Link href="/dadan" onClick={() => setOpen(false)}>خط دادان</Link>
            {!process.env.NEXT_PUBLIC_BASE_PATH && (
              <Link href="/store" onClick={() => setOpen(false)}>
                المتجر
              </Link>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
