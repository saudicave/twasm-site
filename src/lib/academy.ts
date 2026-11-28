/**
 * Twasm Academy — public library. Books and educational articles listed here
 * appear on /academy. Member-only courses need sign-in and payments (Moyasar),
 * which arrive with the server-hosted version of the site.
 */
export type Book = { slug: string; title: string; author: string; year?: number; note: string; cover?: string; link?: string };
export type Lesson = { slug: string; title: string; level: "مبتدئ" | "متوسط" | "متقدم"; topic: string; summary: string; minutes: number };

export const topics = [
  { title: "استراتيجية العلامة", text: "التموضع، والجمهور، والقيمة التي تميّزك." },
  { title: "إدارة العلامة", text: "الحوكمة، والأنظمة، والاتساق بعد الإطلاق." },
  { title: "تصميم الهوية", text: "الاسم، والشعار، والخط، واللون، والنظام." },
  { title: "الخط العربي في الهويات", text: "كيف يُبنى خط عربي يعيش على الشاشة والورق." },
];

export const books: Book[] = [];
export const lessons: Lesson[] = [];
