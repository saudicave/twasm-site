import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "../AuthForm";
import { AuthShell } from "../AuthShell";
import { getMember } from "@/lib/member";
import { safePath } from "@/lib/safePath";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "تسجيل الدخول", robots: { index: false } };

export default async function Page({ searchParams }: PageProps<"/account/login">) {
  const raw = (await searchParams).next;
  const next = typeof raw === "string" ? safePath(raw) : undefined;
  if (await getMember()) redirect(next ?? "/account");
  return (
    <AuthShell title="ادخل إلى حسابك." lead="دوراتك ومشترياتك وملفاتك في مكان واحد.">
      <AuthForm mode="login" next={next} />
    </AuthShell>
  );
}
