"use client";

import { useEffect, useRef, useState } from "react";
import { Engraving } from "@/components/Engraving";
import { toDadan } from "@/lib/inscribe";

/** Type a name in Arabic; it is carved in the rock script, and the light passes over it once. */
export function NameCarver() {
  const [typed, setTyped] = useState("");
  const [name, setName] = useState("توسم");
  const slab = useRef<HTMLDivElement>(null);

  // Carve only once the visitor pauses, not on every key.
  useEffect(() => {
    const t = setTimeout(() => setName(typed.trim() || "توسم"), 450);
    return () => clearTimeout(t);
  }, [typed]);

  const valid = toDadan(name).trim().length > 0;
  const download = () => {
    const canvas = slab.current?.querySelector("canvas");
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = `${name}-بخط-دادان.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  return (
    <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-20">
      <div>
        <label htmlFor="name" className="field-label">
          اكتب اسمك بالعربية
        </label>
        <input
          id="name"
          value={typed}
          onChange={(e) => setTyped(e.target.value.slice(0, 24))}
          placeholder="مثل: سارة، عبدالعزيز، نورة"
          autoComplete="given-name"
          className="field text-[1.3rem]"
        />
        <p className="mt-3 text-sm text-mute">الحركات والهمزات لا تُكتب: الخط القديم بلا تشكيل.</p>
        {valid && (
          <p className="mt-10 text-[clamp(2rem,4vw,3rem)] leading-none [font-family:var(--font-dadan),serif]" dir="rtl" aria-label={`${name} بخط دادان`}>
            {[...toDadan(name)].join(" ")}
          </p>
        )}
        <button type="button" onClick={download} disabled={!valid} className="btn mt-10 disabled:opacity-50">
          حمّل الصورة
        </button>
      </div>
      <div ref={slab} className="arch mx-auto aspect-[3/4] w-full max-w-[440px] overflow-hidden" aria-live="polite">
        {valid ? (
          <Engraving key={name} text={name} height={1333} sweep="once" label={`اسم «${name}» محفور بالخط الدادني`} />
        ) : (
          <div className="grid h-full place-items-center bg-soft p-8 text-center text-mute">اكتب الاسم بحروف عربية.</div>
        )}
      </div>
    </div>
  );
}
