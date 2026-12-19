import type { Headline, Localized } from "@/types/portfolio-types";

export const STACK_TITLE: Localized<string> = { pt: "Stack", en: "Stack" };

export const STACK_HINT: Localized<string> = {
  pt: "As tecnologias que uso no dia a dia. Role a página e o globo gira junto.",
  en: "The technologies I use every day. Scroll the page and the globe turns with it.",
};

export const STACK_LIST_LABEL: Localized<string> = {
  pt: "Tecnologias da minha stack",
  en: "Technologies in my stack",
};

export const STACK_HEADLINE: Localized<Headline> = {
  pt: { plain: "Ferramentas que uso para", highlight: "entregar de ponta a ponta." },
  en: { plain: "Tools I use to", highlight: "ship end to end." },
};

/** Radians the globe turns while its section crosses the screen (2π is one full turn). */
export const GLOBE_SCROLL_SPIN = Math.PI * 1.25;
