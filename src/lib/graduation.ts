/**
 * Graduation projects shown in Twasm Lab. Add a project here only after the
 * student has agreed in writing to how it is published.
 */
export type GraduationProject = {
  slug: string;
  title: string;
  student: string;
  university: string;
  year: number;
  track: "الهويات والتصميم الجرافيكي" | "العمارة والتصميم المكاني" | "المنتجات والحرفة" | "الفنون والوسائط الرقمية";
  idea: string; // one line
  images: string[]; // paths under /public
  link?: string;
  twasmRole: string; // what Twasm contributed, stated exactly
};

export const graduationProjects: GraduationProject[] = [];
