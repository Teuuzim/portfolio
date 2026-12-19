import type { Headline, Localized } from "@/types/portfolio-types";

export const CONTACT_COPY = {
  eyebrow: { pt: "Contato", en: "Contact" } satisfies Localized<string>,
  headline: {
    pt: { plain: "Tem um projeto em mente?", highlight: "Vamos conversar." },
    en: { plain: "Have a project in mind?", highlight: "Let’s talk." },
  } satisfies Localized<Headline>,
  text: {
    pt: "Estou aberto a oportunidades em desenvolvimento de software, automação, fluxos com IA e desenvolvimento web full-stack. Respondo por e-mail, LinkedIn ou GitHub.",
    en: "I’m open to opportunities in software development, automation, AI workflows and full-stack web development. I reply by email, LinkedIn or GitHub.",
  } satisfies Localized<string>,
  resume: { pt: "Baixar currículo", en: "Download resume" } satisfies Localized<string>,
  emailCta: { pt: "Enviar e-mail", en: "Send an email" } satisfies Localized<string>,
} as const;
