"use client";

import Link from "next/link";
import { useState } from "react";

/** Sign in or sign up a site member. Payload sets a secure, http-only session cookie. */
export const field = "mt-2 w-full rounded-[14px] border border-line bg-bg px-4 py-3 outline-none transition-colors focus:border-ink";

const safeNext = (n: string | undefined) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/account");

export function AuthForm({ mode, next }: { mode: "login" | "signup"; next?: string }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const signup = mode === "signup";

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || "").trim();
    const password = String(f.get("password") || "");
    const name = String(f.get("name") || "").trim();
    if (!email || !password || (signup && !name)) return setError("أكمل الحقول المطلوبة.");
    if (signup && password.length < 8) return setError("كلمة المرور ٨ أحرف على الأقل.");
    setBusy(true);
    setError("");
    try {
      if (signup) {
        const r = await fetch("/api/members", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password, name }) });
        if (!r.ok) {
          const j = await r.json().catch(() => ({}));
          const taken = JSON.stringify(j).includes("email");
          throw new Error(taken ? "هذا البريد مسجّل من قبل. سجّل الدخول." : "تعذّر إنشاء الحساب.");
        }
      }
      const r = await fetch("/api/members/login", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      if (!r.ok) throw new Error("البريد أو كلمة المرور غير صحيحة.");
      window.location.href = safeNext(next);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  const other = signup ? "/account/login" : "/account/signup";
  const q = next ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <form onSubmit={submit} noValidate className="grid max-w-md gap-6" onChange={() => setError("")}>
      {signup && (
        <label className="block">
          <span className="text-sm">الاسم</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
      )}
      <label className="block">
        <span className="text-sm">البريد الإلكتروني</span>
        <input name="email" type="email" required autoComplete="email" dir="ltr" className={field} />
      </label>
      <label className="block">
        <span className="text-sm">كلمة المرور</span>
        <input name="password" type="password" required autoComplete={signup ? "new-password" : "current-password"} dir="ltr" className={field} />
      </label>
      {error && (
        <p role="alert" className="info text-[#9b2c2c]">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn justify-center disabled:opacity-60">
        {busy ? "لحظة…" : signup ? "أنشئ حسابك" : "ادخل"}
      </button>
      <p className="info text-mute">
        {signup ? "عندك حساب؟ " : "جديد في الأكاديمية؟ "}
        <Link href={other + q} className="underline underline-offset-4">
          {signup ? "سجّل الدخول" : "أنشئ حسابًا"}
        </Link>
      </p>
    </form>
  );
}

export function LogoutButton() {
  return (
    <button
      type="button"
      className="btn btn-ghost"
      onClick={async () => {
        await fetch("/api/members/logout", { method: "POST", credentials: "include" });
        window.location.href = "/academy";
      }}
    >
      تسجيل الخروج
    </button>
  );
}
