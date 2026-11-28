/**
 * The shared kit for the academy, store and account pages: one header, one price,
 * one image plate, one notice. Pages compose these instead of improvising sizes.
 */
import Image from "next/image";
import type { ReactNode } from "react";
import { Inscription } from "./Inscription";
import { checkoutErrors, type CheckoutCode } from "@/lib/checkoutErrors";

/** Carved into dark rock: barely lighter than the stone, lit from below. */
const CAVE_CARVE = "!text-[#e7e3de]/[.08] ![text-shadow:0_-1px_0_rgba(0,0,0,.7),0_1px_0_rgba(255,255,255,.05)]";

/** Every page opens the same way: a small eyebrow, the title, one line under it. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  tone = "light",
  size = "say",
  engraving,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "cave";
  size?: "say" | "say-md";
  engraving?: string;
  children?: ReactNode;
}) {
  const cave = tone === "cave";
  return (
    <header className={`${cave ? "cave" : ""} overflow-hidden px-6 pt-36 pb-16 md:px-[8vw] md:pt-44 md:pb-24`}>
      {eyebrow && <p className={`info rise ${cave ? "cave-mute" : "text-mute"}`}>{eyebrow}</p>}
      <h1 className={`${size} rise mt-2 max-w-[18ch]`} style={{ ["--d" as string]: "0.06s" }}>
        {title}
      </h1>
      {lead && (
        <p className={`info rise mt-4 max-w-xl ${cave ? "cave-mute" : "text-mute"}`} style={{ ["--d" as string]: "0.12s" }}>
          {lead}
        </p>
      )}
      {children}
      {engraving && (
        <div className="pointer-events-none mt-16 md:mt-20">
          <Inscription text={engraving} className={`!text-[2.6rem] !leading-none ${cave ? CAVE_CARVE : "opacity-40"}`} />
        </div>
      )}
    </header>
  );
}

const num = (n: number) => n.toLocaleString("ar-SA", { maximumFractionDigits: 2 });

/** A price: the number in Plex Medium, the currency and period quiet beside it. */
export function Price({ amount, period, className = "" }: { amount: number; period?: string; className?: string }) {
  return (
    <p className={className}>
      <span className="say-sm">{num(amount)}</span>
      <span className="info ms-2 opacity-70">ر.س</span>
      {period && <span className="info block opacity-70">{period}</span>}
    </p>
  );
}

/**
 * An image plate. With a photo it shows the photo; without one it shows a branded plate
 * (the name in Plex over a faint engraving) instead of borrowing a client's work.
 */
export function Plate({
  src,
  name,
  ratio = "aspect-[4/5]",
  tone = "soft",
  arch = false,
  sizes = "(min-width:768px) 40vw, 92vw",
  priority = false,
  className = "",
}: {
  src?: string;
  name: string;
  ratio?: string;
  tone?: "soft" | "cave";
  arch?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const shape = `${ratio} ${arch ? "arch" : ""} relative w-full overflow-hidden ${className}`;
  if (src) {
    return (
      <div className={`${shape} bg-soft`}>
        <Image src={src} alt={name} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]" />
      </div>
    );
  }
  const cave = tone === "cave";
  return (
    <div className={`${shape} ${cave ? "cave" : "bg-soft"} grid place-items-center`} role="img" aria-label={name}>
      <p className={`say-sm px-8 text-center ${cave ? "" : "opacity-80"}`}>{name}</p>
      <div className="pointer-events-none absolute inset-x-0 bottom-8 px-6">
        <Inscription text={name} className={`!text-[1.6rem] !leading-none ${cave ? CAVE_CARVE : "opacity-50"}`} />
      </div>
    </div>
  );
}

export function Notice({ kind = "info", children }: { kind?: "info" | "error" | "ok"; children: ReactNode }) {
  return (
    <p role={kind === "error" ? "alert" : "status"} className={`notice ${kind === "error" ? "notice-error" : kind === "ok" ? "notice-ok" : ""}`}>
      {children}
    </p>
  );
}

/** Errors arrive as a code in the URL and are shown from a fixed list, never as free text. */
export function ErrorNote({ error }: { error?: string | string[] }) {
  if (typeof error !== "string" || !(error in checkoutErrors)) return null;
  return (
    <div className="mb-6">
      <Notice kind="error">{checkoutErrors[error as CheckoutCode]}</Notice>
    </div>
  );
}

/** A small check mark for feature lists. */
export const Tick = ({ className = "text-[var(--accent)]" }: { className?: string }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={`mt-[0.55em] shrink-0 ${className}`}>
    <path d="M3 8.5l3.2 3L13 4.5" />
  </svg>
);

export const Lock = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-label="مقفل" role="img">
    <rect x="3" y="7" width="10" height="7" rx="1.5" />
    <path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
  </svg>
);
