import type { Localized } from "@/types/portfolio-types";

export const CONTACT_COPY = {
  title: { pt: "Vamos conversar", en: "Let’s talk" } satisfies Localized<string>,
  text: {
    pt: "Estou aberto a oportunidades em desenvolvimento de software, automação, fluxos com IA e desenvolvimento web full-stack. Me escreva por e-mail, LinkedIn ou GitHub.",
    en: "I’m open to opportunities in software development, automation, AI workflows and full-stack web development. Reach me by email, LinkedIn or GitHub.",
  } satisfies Localized<string>,
  resume: { pt: "Baixar currículo", en: "Download resume" } satisfies Localized<string>,
} as const;
