import { Amiri, Bodoni_Moda, Lalezar, Reem_Kufi, Marhey } from "next/font/google";

/**
 * Each world can speak in its own letters. These set --font-world (Arabic
 * display) and --font-world-latin on the world's wrapper.
 */
const amiri = Amiri({ variable: "--font-world", subsets: ["arabic"], weight: ["400", "700"], display: "swap" });
const bodoni = Bodoni_Moda({ variable: "--font-world-latin", subsets: ["latin"], display: "swap" });
const lalezar = Lalezar({ variable: "--font-world", subsets: ["arabic", "latin"], weight: "400", display: "swap" });
const kufi = Reem_Kufi({ variable: "--font-world", subsets: ["arabic", "latin"], weight: ["400", "500"], display: "swap" });
const marhey = Marhey({ variable: "--font-world", subsets: ["arabic", "latin"], weight: ["500", "700"], display: "swap" });

export const worldFonts: Record<string, string> = {
  mh: `${amiri.variable} ${bodoni.variable}`,
  caracal: `${lalezar.variable} ${bodoni.variable}`,
  urwa: kufi.variable,
  charbull: marhey.variable,
};
