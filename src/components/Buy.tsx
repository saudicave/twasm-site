import { buy } from "@/lib/checkout-actions";

/** A buy button. The price is decided on the server, never taken from this form. */
export function Buy({ kind, id, back, label, className = "btn", wide = false }: { kind: "products" | "courses" | "plans"; id: number; back: string; label: string; className?: string; wide?: boolean }) {
  return (
    <form action={buy} className={wide ? "w-full" : "inline-block"}>
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="back" value={back} />
      <button type="submit" className={`${className} ${wide ? "w-full justify-center" : ""}`}>
        {label}
      </button>
    </form>
  );
}
