"use client";

import { useState } from "react";
import { services } from "@/lib/services";
import { site } from "@/lib/projects";

/**
 * A project brief. With no backend yet, it opens the visitor's mail app with the
 * brief filled in, addressed to the studio (site.email).
 */
export function ContactForm() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const message = String(f.get("message") || "").trim();
    if (!name || !message) {
      setError("اكتب اسمك ونبذة عن المشروع.");
      return;
    }
    if (!site.email) {
      setError("بريد التواصل لم يُضبط بعد.");
      return;
    }
    const body = [
      `الاسم: ${name}`,
      `الجهة: ${f.get("company") || "-"}`,
      `الخدمة: ${f.get("service") || "-"}`,
      `الموعد المتوقع: ${f.get("when") || "-"}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("مشروع جديد — " + name)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = "mt-2 w-full rounded-[14px] border border-line bg-bg px-4 py-3 outline-none transition-colors focus:border-ink";

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2" onChange={() => setError("")}>
      <label className="block">
        <span className="text-sm">الاسم</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className="text-sm">الجهة أو الشركة</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="block">
        <span className="text-sm">الخدمة</span>
        <select name="service" className={field} defaultValue="">
          <option value="">لست متأكدًا بعد</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name} — {s.line}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-sm">متى تريد البدء؟</span>
        <select name="when" className={field} defaultValue="">
          <option value="">غير محدد</option>
          <option>خلال شهر</option>
          <option>خلال ثلاثة أشهر</option>
          <option>لاحقًا هذا العام</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="text-sm">احكِ لنا عن المشروع</span>
        <textarea name="message" required rows={6} className={field} placeholder="ما الذي تبنيه، ولمن، وما الذي تريد أن يتغيّر؟" />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn">
          أرسل الملخّص <span className="arr" aria-hidden="true">←</span>
        </button>
        {error && (
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">
            {error}
          </p>
        )}
        {sent && !error && <p className="text-sm text-mute">فتحنا لك تطبيق البريد بالملخّص جاهزًا.</p>}
      </div>
    </form>
  );
}
