import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "../AuthForm";
import { getMember } from "@/lib/member";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "تسجيل الدخول" };

export default async function Page({ searchParams }: PageProps<"/account/login">) {
  const next = (await searchParams).next;
  if (await getMember()) redirect(typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : "/account");
  return (
    <section className="px-6 pt-36 pb-28 md:px-[8vw] md:pt-44">
      <h1 className="say rise">ادخل إلى حسابك.</h1>
      <p className="info rise mt-3 mb-12 max-w-xl text-mute">الدورات، ومشترياتك، وملفاتك في مكان واحد.</p>
      <AuthForm mode="login" next={typeof next === "string" ? next : undefined} />
    </section>
  );
}
