import type { Localized, Stat } from "@/types/portfolio-types";

export const HERO_NAME = "Matheus Vaz";
export const HERO_FULL_NAME = "Matheus Henrique Vaz Marques";

export const HERO_ROLE: Localized<string> = {
  pt: "Desenvolvedor Full Stack | IA, Automações e Integrações",
  en: "Full Stack Developer | AI, Automation & Integrations",
};

export const HERO_LOCATION = "Belo Horizonte, MG · Brasil";

export const HERO_GREETING: Localized<string> = { pt: "Olá, eu sou", en: "Hi, I’m" };

export const HERO_TAGLINE: Localized<string> = {
  pt: "Construo sistemas web, integrações com CRMs e fluxos de IA que automatizam o atendimento e transformam regras de negócio em processos claros e escaláveis.",
  en: "I build web systems, CRM integrations and AI workflows that automate customer service and turn business rules into clear, scalable processes.",
};

/** "Construo sistemas {word}" / "I build {word} systems". */
export const FLIP_INTRO: Localized<{ before: string; after: string }> = {
  pt: { before: "Construo sistemas", after: "" },
  en: { before: "I build", after: "systems" },
};

export const FLIP_WORDS: Localized<readonly string[]> = {
  pt: ["escaláveis", "modernos", "resilientes"],
  en: ["scalable", "modern", "reliable"],
};

export const HERO_ACTIONS = {
  projects: { pt: "Ver projetos", en: "View projects" },
  contact: { pt: "Fale comigo", en: "Contact me" },
} as const satisfies Record<string, Localized<string>>;

export const STATS: readonly Stat[] = [
  { value: "2+", label: { pt: "anos de experiência", en: "years of experience" } },
  { value: "4", label: { pt: "sites de clientes no ar", en: "client sites live" } },
  { value: "2", label: { pt: "lojas usando o CRM", en: "stores using the CRM" } },
  { value: "PT·EN", label: { pt: "nativo e intermediário", en: "native and intermediate" } },
];

export const HERO_AVAILABLE: Localized<string> = {
  pt: "Disponível para novos projetos",
  en: "Available for new projects",
};

export const SCROLL_LABEL: Localized<string> = { pt: "Rolar", en: "Scroll" };
