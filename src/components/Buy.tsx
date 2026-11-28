import { buy } from "@/lib/checkout-actions";

/** A buy button. The price is decided on the server, not taken from this form. */
export function Buy({ kind, id, back, label, className = "btn", shipping = false }: { kind: "products" | "courses" | "plans"; id: number; back: string; label: string; className?: string; shipping?: boolean }) {
  const field = "mt-2 w-full rounded-[14px] border border-line bg-bg px-4 py-3 outline-none transition-colors focus:border-ink";
  return (
    <form action={buy} className={shipping ? "grid max-w-md gap-5" : "inline"}>
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="back" value={back} />
      {shipping && (
        <>
          <p className="info text-mute">بيانات التوصيل</p>
          <label className="block">
            <span className="text-sm">الاسم</span>
            <input name="ship_name" required autoComplete="name" className={field} />
          </label>
          <label className="block">
            <span className="text-sm">الجوال</span>
            <input name="ship_phone" required type="tel" autoComplete="tel" dir="ltr" className={field} />
          </label>
          <label className="block">
            <span className="text-sm">المدينة</span>
            <input name="ship_city" required autoComplete="address-level2" className={field} />
          </label>
          <label className="block">
            <span className="text-sm">العنوان</span>
            <textarea name="ship_address" required rows={2} autoComplete="street-address" className={field} />
          </label>
        </>
      )}
      <button type="submit" className={`${className} ${shipping ? "justify-center" : ""}`}>
        {label}
      </button>
    </form>
  );
}

export function ErrorNote({ error }: { error?: string | string[] }) {
  if (typeof error !== "string") return null;
  return (
    <p role="alert" className="info mb-6 rounded-[14px] border border-[#9b2c2c] px-5 py-4 text-[#9b2c2c]">
      {error}
    </p>
  );
}
