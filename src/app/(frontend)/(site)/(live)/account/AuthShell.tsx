import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { Engraving } from "@/components/Engraving";

/** Sign in / sign up: the cave on one side, the form on the other. */
export function AuthShell({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className="grid min-h-[100svh] md:grid-cols-2">
      <div className="flex flex-col justify-center px-6 pt-32 pb-16 md:px-[8vw] md:pt-28">
        <h1 className="say-md rise">{title}</h1>
        <p className="info rise mt-2 mb-10 max-w-sm text-mute" style={{ ["--d" as string]: "0.06s" }}>
          {lead}
        </p>
        {children}
      </div>
      <div className="cave relative hidden flex-col items-center justify-center overflow-hidden md:flex" aria-hidden="true">
        <div className="arch grid aspect-[2/3] w-[min(22vw,34svh)] place-items-center bg-[#0e4b3b]/90">
          <Logo className="h-[7svh] w-auto opacity-90" arch="#e7e3de" />
        </div>
        <p className="say-sm mt-10 text-[#e7e3de]/90">ما تعلّمناه في الكهف.</p>
        {/* Below the line, in the flow: it can never sit on top of the words */}
        <div className="pointer-events-none mt-12 h-[90px] w-[min(70%,420px)]" style={{ maskImage: "radial-gradient(70% 70% at 50% 50%, #000 50%, transparent 100%)" }}>
          <Engraving text="أكاديمية توسم" height={110} stone="#1c1b19" sweep="once" />
        </div>
      </div>
    </section>
  );
}
