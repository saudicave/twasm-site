import Link from "next/link";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { FooterInvite } from "./FooterInvite";
import { getProducts, getSettings } from "@/lib/cms";

const live = !process.env.NEXT_PUBLIC_BASE_PATH; // academy accounts and the store exist only on the server-hosted site

/**
 * The end of every page: no sales pitch, one quiet line and the way in.
 * Then the house in three short columns.
 */
export async function Footer() {
  const [{ email, instagram }, products] = await Promise.all([getSettings(), getProducts()]);
  const col = "flex flex-col gap-2 text-[0.95rem] text-mute";
  const a = "w-fit transition-colors hover:text-ink";
  return (
    <footer id="contact" className="bg-bg text-ink">
      <FooterInvite />

      <div className="wrap grid gap-12 border-t border-line py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-12 w-auto" arch="var(--accent)" />
          <p className="mt-4 max-w-xs text-[0.95rem] leading-7 text-mute">بيت سعودي لاستراتيجية العلامات التجارية وإدارتها وتصميمها.</p>
        </div>
        <nav aria-label="الاستوديو" className={col}>
          <Link className={a} href="/work">الأعمال</Link>
          <Link className={a} href="/#programs">الخدمات</Link>
          <Link className={a} href="/journal">تفكير</Link>
          <Link className={a} href="/lab">المختبر</Link>
          <Link className={a} href="/dadan">اكتب اسمك بخط دادان</Link>
          <Link className={a} href="/about">عن توسّم</Link>
        </nav>
        <nav aria-label="الأكاديمية والمتجر" className={col}>
          <Link className={a} href="/academy">الأكاديمية</Link>
          {/* The store appears only once it has something in it */}
          {live && products.length > 0 && <Link className={a} href="/store">المتجر</Link>}
          {live && <Link className={a} href="/account">حسابي</Link>}
        </nav>
        <div className={col}>
          {email && (
            <a className={a} href={`mailto:${email}`}>
              <bdi>{email}</bdi>
            </a>
          )}
          {instagram && (
            <a className={a} href={instagram} target="_blank" rel="noopener noreferrer">
              إنستغرام
            </a>
          )}
          <Link className={a} href="/contact">تواصل</Link>
        </div>
      </div>

      <div className="wrap flex items-center justify-between border-t border-line py-6 text-xs text-mute">
        <p>© ٢٠٢٦ توسّم</p>
        <ThemeToggle />
      </div>
    </footer>
  );
}
