import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Hanken_Grotesk, Noto_Sans_Old_North_Arabian } from "next/font/google";
import "../globals.css";
import { Motion } from "@/components/Motion";
import { archLoaderScript } from "@/components/cave/archLoaderScript";

// IBM Plex Sans Arabic carries the whole site, in all seven weights:
// the expression comes from contrast (a whisper-thin display word against firm semibold headlines).
const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  display: "swap",
});

// Dadanitic (Old North Arabian): the script of AlUla's rock inscriptions — used as an engraved ornament.
const dadan = Noto_Sans_Old_North_Arabian({ variable: "--font-dadan", subsets: ["old-north-arabian"], weight: "400", display: "swap" });

// Stand-in for the guideline's Latin grotesque (Söhne is a licensed font).
const latin = Hanken_Grotesk({
  variable: "--font-latin",
  subsets: ["latin"],
  display: "swap",
});

// Absolute links for share cards: the public address when deployed, localhost while building.
const siteURL = process.env.NEXT_PUBLIC_SERVER_URL || (process.env.PAGES_BASE_PATH ? "https://saudicave.github.io" : "http://localhost:3210");

export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  title: { default: "توسّم — استراتيجية العلامات التجارية وإدارتها وتصميمها", template: "%s — توسّم" },
  description: "توسّم بيت سعودي لاستراتيجية العلامات التجارية وإدارتها وتصميمها.",
  applicationName: "توسّم",
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "توسّم",
    title: "توسّم — وكالة سعودية للاستراتيجية والهوية",
    description: "نرى ما لا يُرى، ونصنع ما لا يُنسى.",
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/work/mh/14.webp`, width: 1800, height: 2250, alt: "من أعمال توسّم" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fbfbfa" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${plex.variable} ${dadan.variable} ${latin.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before paint (white is the default). */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("twasm-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}` }} />
        <script dangerouslySetInnerHTML={{ __html: archLoaderScript }} />
      </head>
      <body>
        {/* Who we are, for search engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "توسّم",
              alternateName: "Twasm",
              url: `${siteURL}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`,
              description: "بيت سعودي لاستراتيجية العلامات التجارية وإدارتها وتصميمها.",
              areaServed: "SA",
            }),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-stone"
        >
          انتقل إلى المحتوى
        </a>
        {children}
        <Motion />
      </body>
    </html>
  );
}
