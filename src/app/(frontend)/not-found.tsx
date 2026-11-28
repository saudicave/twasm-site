import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-[100svh] flex-col items-center justify-center text-center">
      <Link href="/" aria-label="توسّم — الصفحة الرئيسية">
        <Logo className="h-16 w-auto" arch="var(--accent)" />
      </Link>
      <h1 className="statement mt-10">هذه الصفحة لم تُنقش بعد.</h1>
      <Link href="/" className="btn mt-10">
        إلى الصفحة الرئيسية <span className="arr" aria-hidden="true">←</span>
      </Link>
    </main>
  );
}
