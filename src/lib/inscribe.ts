/**
 * Writes Arabic in the Dadanitic script of ancient AlUla (Unicode block
 * "Old North Arabian", U+10A80–U+10A9F), letter by letter. It is a
 * transliteration used as an engraved ornament, not a translation.
 */
export const dadanMap: Record<string, number> = {
  "ه": 0x10a80, "ل": 0x10a81, "ح": 0x10a82, "م": 0x10a83, "ق": 0x10a84, "و": 0x10a85, "ؤ": 0x10a85,
  "ش": 0x10a86, "ر": 0x10a87, "ب": 0x10a88, "ت": 0x10a89, "ة": 0x10a89, "س": 0x10a8a, "ك": 0x10a8b,
  "ن": 0x10a8c, "خ": 0x10a8d, "ص": 0x10a8e, "ف": 0x10a90, "ا": 0x10a91, "أ": 0x10a91, "إ": 0x10a91,
  "آ": 0x10a91, "ء": 0x10a91, "ع": 0x10a92, "ض": 0x10a93, "ج": 0x10a94, "د": 0x10a95, "غ": 0x10a96,
  "ط": 0x10a97, "ز": 0x10a98, "ذ": 0x10a99, "ي": 0x10a9a, "ى": 0x10a9a, "ئ": 0x10a9a, "ث": 0x10a9b, "ظ": 0x10a9c,
};

export function toDadan(text: string) {
  let out = "";
  for (const ch of text) {
    if (dadanMap[ch]) out += String.fromCodePoint(dadanMap[ch]);
    else if (ch === " ") out += " ";
    // diacritics, punctuation and Latin are dropped: the old script had none
  }
  return out;
}

/** The alphabet as a list for the dictionary page: each Arabic letter and its Dadanitic counterpart. */
export const dadanAlphabet: { ar: string; glyph: string; name: string }[] = [
  ["ا", "ألف"], ["ب", "باء"], ["ت", "تاء"], ["ث", "ثاء"], ["ج", "جيم"], ["ح", "حاء"], ["خ", "خاء"],
  ["د", "دال"], ["ذ", "ذال"], ["ر", "راء"], ["ز", "زاي"], ["س", "سين"], ["ش", "شين"], ["ص", "صاد"],
  ["ض", "ضاد"], ["ط", "طاء"], ["ظ", "ظاء"], ["ع", "عين"], ["غ", "غين"], ["ف", "فاء"], ["ق", "قاف"],
  ["ك", "كاف"], ["ل", "لام"], ["م", "ميم"], ["ن", "نون"], ["ه", "هاء"], ["و", "واو"], ["ي", "ياء"],
].map(([ar, name]) => ({ ar, name, glyph: String.fromCodePoint(dadanMap[ar]) }));
