import { Bodoni_Moda } from "next/font/google";

/**
 * Arabic on the whole site is IBM Plex Sans Arabic (one family, its weights carry the voice),
 * and Dadanitic appears only as carved inscriptions. A world may keep its own Latin letters.
 */
const bodoni = Bodoni_Moda({ variable: "--font-world-latin", subsets: ["latin"], display: "swap" });

export const worldFonts: Record<string, string> = {
  mh: bodoni.variable,
  caracal: bodoni.variable,
};
