import type { Metadata } from "next";
import { Inscription } from "@/components/Inscription";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/projects";

export const metadata: Metadata = { title: "تواصل", description: "احكِ لنا عن مشروعك، ونرجع لك بخطة واضحة." };

const after = ["نقرأ ملخّصك ونرد خلال يومي عمل.", "جلسة تعارف قصيرة لنفهم المشروع.", "عرض واضح: النطاق، والمدة، والتكلفة."];

export default function Contact() {
  return (
    <div className="wrap grid gap-16 pt-28 pb-24 md:grid-cols-12 md:gap-6 md:pt-36 md:pb-32">
      <div className="md:col-span-5">
        <p className="rise small-label">تواصل</p>
        <h1 className="rise statement mt-4" style={{ ["--d" as string]: "0.08s" }}>
          لنبدأ من
          <br />
          السؤال الصحيح.
        </h1>
        <div className="rise mt-8 overflow-hidden" style={{ ["--d" as string]: "0.16s" }}>
          <Inscription text="لنبدأ من السؤال الصحيح" className="text-lg" />
        </div>
        <ol className="mt-12 space-y-5">
          {after.map((a, i) => (
            <li key={a} className="flex gap-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-sm">{(i + 1).toLocaleString("ar-SA")}</span>
              <span className="pt-1 leading-7 text-mute">{a}</span>
            </li>
          ))}
        </ol>
        {site.email && (
          <p className="mt-12 text-sm text-mute">
            أو راسلنا مباشرة:{" "}
            <a className="latin text-ink underline underline-offset-4" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        )}
      </div>
      <div className="rounded-[24px] bg-soft p-6 md:col-span-7 md:p-10">
        <ContactForm />
      </div>
    </div>
  );
}
