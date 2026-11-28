import { toDadan } from "@/lib/inscribe";

/** An engraved line in the ancient Dadanitic script of AlUla. Decorative: hidden from screen readers. */
export function Inscription({ text, className = "", repeat = 1 }: { text: string; className?: string; repeat?: number }) {
  const line = Array.from({ length: repeat }, () => toDadan(text)).join("   ·   ");
  return (
    <span className={`inscription ${className}`} aria-hidden="true" dir="rtl">
      {line}
    </span>
  );
}
