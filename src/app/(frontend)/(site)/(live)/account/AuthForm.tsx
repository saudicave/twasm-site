"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { safePath } from "@/lib/safePath";

/** Sign in or sign up a site member. Payload sets a secure, http-only session cookie. */
export function AuthForm({ mode, next }: { mode: "login" | "signup"; next?: string }) {
  const [error, setError] = useState<{ text: string; field?: "email" | "password" | "name" } | null>(null);
  const [busy, setBusy] = useState(false);
  const errId = useId();
  const signup = mode === "signup";

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || "").trim();
    const password = String(f.get("password") || "");
    const name = String(f.get("name") || "").trim();
    if (signup && !name) return setError({ text: "اكتب اسمك.", field: "name" });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError({ text: "اكتب بريدًا إلكترونيًا صحيحًا.", field: "email" });
    if (password.length < (signup ? 8 : 1)) return setError({ text: signup ? "كلمة المرور ٨ أحرف على الأقل." : "اكتب كلمة المرور.", field: "password" });
    setBusy(true);
    setError(null);
    try {
      if (signup) {
        const r = await fetch("/api/members", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password, name }) });
        if (!r.ok) {
          const j = (await r.json().catch(() => ({}))) as { errors?: { data?: { errors?: { path?: string; message?: string }[] }; message?: string }[] };
          const taken = j.errors?.some((er) => er.data?.errors?.some((x) => x.path === "email"));
          throw Object.assign(new Error(taken ? "هذا البريد مسجّل من قبل. سجّل الدخول بدلًا من ذلك." : (j.errors?.[0]?.message ?? "تعذّر إنشاء الحساب.")), { field: "email" });
        }
      }
      const r = await fetch("/api/members/login", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      if (r.status === 429 || r.status === 423) throw new Error("محاولات كثيرة. انتظر ربع ساعة ثم حاول مجددًا.");
      if (!r.ok) throw Object.assign(new Error("البريد أو كلمة المرور غير صحيحة."), { field: "password" });
      window.location.assign(safePath(next));
    } catch (err) {
      setError({ text: (err as Error).message, field: (err as { field?: "email" | "password" }).field });
      setBusy(false);
    }
  };

  const other = signup ? "/account/login" : "/account/signup";
  const q = next ? `?next=${encodeURIComponent(safePath(next))}` : "";
  const invalid = (f: "email" | "password" | "name") => (error?.field === f ? { "aria-invalid": true as const, "aria-describedby": errId } : {});

  return (
    <form onSubmit={submit} noValidate className="grid w-full max-w-sm gap-5" aria-busy={busy}>
      {signup && (
        <div>
          <label htmlFor="name" className="field-label">الاسم</label>
          <input id="name" name="name" required autoComplete="name" className="field" {...invalid("name")} />
        </div>
      )}
      <div>
        <label htmlFor="email" className="field-label">البريد الإلكتروني</label>
        <input id="email" name="email" type="email" required autoComplete="email" dir="ltr" className="field text-start" {...invalid("email")} />
      </div>
      <div>
        <label htmlFor="password" className="field-label">كلمة المرور</label>
        <input id="password" name="password" type="password" required minLength={signup ? 8 : undefined} autoComplete={signup ? "new-password" : "current-password"} dir="ltr" className="field text-start" {...invalid("password")} />
        {signup && <p className="mt-2 text-sm text-mute">٨ أحرف على الأقل.</p>}
      </div>
      <div aria-live="polite">
        {error && (
          <p id={errId} className="notice notice-error">
            {error.text}
          </p>
        )}
      </div>
      <button type="submit" disabled={busy} className="btn w-full justify-center disabled:opacity-60">
        {busy ? "لحظة…" : signup ? "أنشئ حسابك" : "ادخل"}
      </button>
      <p className="text-[0.95rem] text-mute">
        {signup ? "عندك حساب؟ " : "جديد في الأكاديمية؟ "}
        <Link href={other + q} className="text-ink underline underline-offset-4">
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
        window.location.assign("/academy");
      }}
    >
      تسجيل الخروج
    </button>
  );
}
