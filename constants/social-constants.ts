import type { Localized, SocialLink } from "@/types/portfolio-types";

export const CONTACT_EMAIL = "matheusvaz01@yahoo.com.br";

export const MY_SOCIALS: readonly SocialLink[] = [
  { name: "GitHub", href: "https://github.com/Teuuzim" },
  { name: "LinkedIn", href: "https://linkedin.com/in/matheus-vaz123" },
];

export const RESUME: Localized<string> = {
  pt: "/Curriculo_Matheus_Vaz_PT.pdf",
  en: "/resume.pdf",
};
