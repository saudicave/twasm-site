import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { getSettings } from "@/lib/cms";

export const metadata: Metadata = { title: "تواصل", description: "نختار عددًا محدودًا من المشاريع كل عام. حدّثنا عن مشروعك." };

export default async function Contact() {
  const { email, instagram, whatsapp } = await getSettings();
  const wa = whatsapp.replace(/[^\d]/g, "");
  return (
    <div className="px-6 pt-36 pb-28 md:px-[8vw] md:pt-44 md:pb-36">
      <h1 className="say rise max-w-[16ch]">ما الذي لم يُقرأ بعد في علامتك؟</h1>
      <p className="info rise mt-5 max-w-xl text-mute" style={{ ["--d" as string]: "0.06s" }}>
        نختار عددًا محدودًا من المشاريع كل عام، لنمنح كل علامة ما تستحقه من وقت. نقرأ كل رسالة بعناية، ونرد خلال يومي عمل.
      </p>

      {(email || instagram || wa) && (
        <div className="mt-16 flex flex-col gap-3 md:mt-20">
          {email && (
            <a href={`mailto:${email}`} className="say-md w-fit underline decoration-1 underline-offset-[0.35em] hover:decoration-2">
              <bdi>{email}</bdi>
            </a>
          )}
          <p className="info flex flex-wrap gap-x-8 text-mute">
            {wa && (
              <a className="hover:text-ink" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
                واتساب
              </a>
            )}
            {instagram && (
              <a className="hover:text-ink" href={instagram} target="_blank" rel="noopener noreferrer">
                إنستغرام
              </a>
            )}
          </p>
        </div>
      )}

      <section className="mt-24 grid gap-10 border-t border-line pt-16 md:mt-32 md:grid-cols-[1fr_2fr] md:gap-20">
        <h2 className="say-sm">أو اكتب لنا هنا.</h2>
        <ContactForm email={email} />
      </section>
    </div>
  );
}
