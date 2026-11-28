import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Hanken_Grotesk, Noto_Naskh_Arabic, Noto_Sans_Old_North_Arabian } from "next/font/google";
import "../globals.css";
import { Motion } from "@/components/Motion";

const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

// Naskh for statements: the editorial voice (like Collins' and Wolff Olins' serif).
const naskh = Noto_Naskh_Arabic({
  variable: "--font-naskh",
  subsets: ["arabic"],
  weight: ["400", "500"],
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

export const metadata: Metadata = {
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
    <html lang="ar" dir="rtl" className={`${plex.variable} ${naskh.variable} ${dadan.variable} ${latin.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before paint (white is the default). */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("twasm-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}` }} />
      </head>
      <body>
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
