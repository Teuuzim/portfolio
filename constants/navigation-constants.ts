import type { NavItem } from "@/types/portfolio-types";

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: { pt: "Início", en: "Home" } },
  { id: "about", label: { pt: "Sobre", en: "About" } },
  { id: "experience", label: { pt: "Experiência", en: "Experience" } },
  { id: "work", label: { pt: "Projetos", en: "Work" } },
  { id: "contact", label: { pt: "Contato", en: "Contact" } },
];

/** Height of the fixed navbar, used as the scroll offset for anchors. */
export const NAV_OFFSET = 72;
export const NAV_SCROLLED_AT = 20;
