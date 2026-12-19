import type { Localized } from "@/types/portfolio-types";

export const ABOUT_TITLE: Localized<string> = { pt: "Sobre mim", en: "About me" };

export const ABOUT_EYEBROW: Localized<string> = { pt: "Sobre", en: "About" };

export const ABOUT_HEADLINE: Localized<{ plain: string; highlight: string }> = {
  pt: { plain: "Sistemas e automações que", highlight: "as pessoas realmente usam." },
  en: { plain: "Systems and automations that", highlight: "people actually use." },
};

export const ABOUT_PARAGRAPHS: Localized<readonly string[]> = {
  pt: [
    "Sou formado em Ciência da Computação pela FUMEC e trabalho entre o desenvolvimento web e a automação com IA. Gosto de entender como a empresa opera antes de escrever a primeira linha.",
    "Hoje desenho fluxos de atendimento com inteligência artificial, integro CRMs como Pipedrive e Kommo e mantenho sistemas web que lojas e empresas usam todos os dias.",
  ],
  en: [
    "I hold a Computer Science degree from FUMEC and work between web development and AI automation. I like to understand how a company operates before writing the first line.",
    "Today I design AI-powered service flows, integrate CRMs such as Pipedrive and Kommo, and maintain web systems that shops and companies use every day.",
  ],
};

export const EDUCATION = {
  title: { pt: "Formação", en: "Education" } satisfies Localized<string>,
  degree: { pt: "Bacharelado em Ciência da Computação", en: "Bachelor of Computer Science" } satisfies Localized<string>,
  school: "FUMEC · Belo Horizonte",
  period: { pt: "fev 2022 – jul 2026", en: "Feb 2022 – Jul 2026" } satisfies Localized<string>,
} as const;

export const SKILLS_TITLE: Localized<string> = { pt: "Tecnologias e métodos", en: "Technologies and methods" };

export const SKILL_CHIPS_TOP: readonly string[] = [
  "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Node.js", "Express",
];

export const SKILL_CHIPS_BOTTOM: readonly string[] = [
  "PHP", "Laravel", "MySQL", "REST APIs", "Git", "Chatbots com IA", "Integração com CRMs", "Pipedrive", "Kommo", "SOLID", "Scrum", "Kanban",
];
