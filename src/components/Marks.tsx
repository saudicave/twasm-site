/**
 * Twasm "cave marks" — the studio's own sign system (arch, flow, root, depth,
 * light, trace, fissure, signal), redrawn as simple strokes from the brand guidelines.
 */
export const marks = {
  arch: { ar: "قوس", en: "Arch" },
  flow: { ar: "تدفّق", en: "Flow" },
  root: { ar: "جذر", en: "Root" },
  depth: { ar: "عمق", en: "Depth" },
  light: { ar: "ضوء", en: "Light" },
  trace: { ar: "مسار", en: "Trace" },
  fissure: { ar: "شقّ", en: "Fissure" },
  signal: { ar: "إشارة", en: "Signal" },
} as const;

export type MarkName = keyof typeof marks;

const paths: Record<MarkName, React.ReactNode> = {
  arch: <path d="M14 40V22a10 10 0 0 1 20 0v18" />,
  flow: (
    <>
      <path d="M11 17c4.5-4 8.5 4 13 0s8.5-4 13 0" />
      <path d="M11 25c4.5-4 8.5 4 13 0s8.5-4 13 0" />
      <path d="M11 33c4.5-4 8.5 4 13 0s8.5-4 13 0" />
    </>
  ),
  root: <path d="M24 9v30M24 21l-9 8M24 21l9 8M24 30l-6 6M24 30l6 6" />,
  depth: (
    <>
      <path d="M12 40V22a12 12 0 0 1 24 0v18" />
      <path d="M19 40V24a5 5 0 0 1 10 0v16" />
    </>
  ),
  light: <path d="M11 26l13-11 13 11M11 37l13-11 13 11" />,
  trace: <path d="M29 8c-13 6-11 12-2 16s8 11-7 16" />,
  fissure: <path d="M24 8v32" />,
  signal: <circle cx="24" cy="24" r="7.5" fill="currentColor" stroke="none" />,
};

export function Mark({ name, className = "" }: { name: MarkName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/** A mark carved into the rock. Use `flat` on dark or coloured backgrounds. */
export function Seal({ name, className = "", flat = false }: { name: MarkName; className?: string; flat?: boolean }) {
  return (
    <span className={`inline-block shrink-0 ${flat ? "opacity-70" : "carved"} ${className}`} role="img" aria-label={`علامة ${marks[name].ar}`}>
      <Mark name={name} className="h-full w-full" />
    </span>
  );
}
