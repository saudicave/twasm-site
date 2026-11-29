"use client";

import { useId, useState } from "react";

const live = !process.env.NEXT_PUBLIC_BASE_PATH; // the static copy has no server: it opens the visitor's mail app instead

/** A short letter, not a questionnaire: who you are, how to reach you, and the project. */
export function ContactForm({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const errId = useId();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = {
      name: String(f.get("name") || "").trim(),
      contact: String(f.get("contact") || "").trim(),
      company: String(f.get("company") || "").trim(),
      message: String(f.get("message") || "").trim(),
      website: String(f.get("website") || ""),
    };
    if (!data.name || !data.contact || !data.message) {
      setError("اكتب اسمك، ووسيلة تواصل، ونبذة عن المشروع.");
      setState("error");
      return;
    }
    setState("busy");
    if (live) {
      const r = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).catch(() => null);
      if (r?.ok) return setState("sent");
      setError("تعذّر الإرسال. حاول مرة أخرى بعد قليل.");
      return setState("error");
    }
    if (!email) {
      setError("التواصل عبر الموقع غير متاح حاليًا.");
      return setState("error");
    }
    const body = [`الاسم: ${data.name}`, `التواصل: ${data.contact}`, `الجهة: ${data.company || "-"}`, "", data.message].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("مشروع جديد — " + data.name)}&body=${encodeURIComponent(body)}`;
    setState("sent");
  };

  if (state === "sent") {
    // The end of the path, and the one place on the site where the arch opens all the way.
    return (
      <div role="status" className="arch-open relative grid min-h-[44svh] place-items-center overflow-hidden px-8 py-16 text-center text-[#1e1e1c]">
        <div>
          <p className="say-md">وصلتنا رسالتك.</p>
          <p className="info mt-3 opacity-75">نقرأها بعناية، ونرد عليك خلال يومي عمل.</p>
        </div>
      </div>
    );
  }

  const line =
    "w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-2 text-[1.25rem] outline-none transition-colors placeholder:text-mute/60 focus:border-ink";
  return (
    <form onSubmit={submit} noValidate className="grid gap-10" aria-busy={state === "busy"}>
      <div className="grid gap-10 md:grid-cols-2">
        <label className="block">
          <span className="text-[0.95rem] text-mute">الاسم</span>
          <input name="name" required autoComplete="name" className={line} aria-describedby={state === "error" ? errId : undefined} />
        </label>
        <label className="block">
          <span className="text-[0.95rem] text-mute">البريد أو الجوال</span>
          <input name="contact" required autoComplete="email" className={line} />
        </label>
      </div>
      <label className="block">
        <span className="text-[0.95rem] text-mute">الجهة (اختياري)</span>
        <input name="company" autoComplete="organization" className={line} />
      </label>
      <label className="block">
        <span className="text-[0.95rem] text-mute">المشروع</span>
        <textarea name="message" required rows={4} className={`${line} resize-none`} placeholder="ما الذي تبنيه، ولمن، وما الذي تريد أن يتغيّر؟" />
      </label>
      {/* Bots fill every field; people never see this one. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-6" aria-live="polite">
        <button type="submit" disabled={state === "busy"} className="btn disabled:opacity-60">
          {state === "busy" ? "لحظة…" : "أرسل"}
        </button>
        {state === "error" && (
          <p id={errId} className="text-[0.95rem] text-[var(--danger)]">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
