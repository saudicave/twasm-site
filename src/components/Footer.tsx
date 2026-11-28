import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer id="contact" className="bg-bg text-ink">
      <div className="wrap border-t border-line py-14 md:py-16">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <Logo className="h-12 w-auto" arch="var(--accent)" />
            <span className="text-sm text-mute">وكالة إبداعية سعودية</span>
          </div>
          <nav aria-label="روابط التذييل" className="flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem] text-mute">
            <Link className="hover:text-ink" href="/work">الأعمال</Link>
            <Link className="hover:text-ink" href="/#programs">الخدمات</Link>
            <Link className="hover:text-ink" href="/journal">تفكير</Link>
            <Link className="hover:text-ink" href="/academy">الأكاديمية</Link>
            {!process.env.NEXT_PUBLIC_BASE_PATH && <Link className="hover:text-ink" href="/store">المتجر</Link>}
            <Link className="hover:text-ink" href="/lab">المختبر</Link>
            <Link className="hover:text-ink" href="/about">عن توسّم</Link>
            <Link className="hover:text-ink" href="/contact">تواصل</Link>
          </nav>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-xs text-mute">© 2026 توسّم. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}
