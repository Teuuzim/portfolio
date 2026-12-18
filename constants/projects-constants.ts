import type { Headline, Localized, Project } from "@/types/portfolio-types";

export const PROJECTS_TITLE: Localized<string> = { pt: "Projetos", en: "Work" };
export const PROJECT_LINK_LABEL: Localized<string> = { pt: "Ver site", en: "Visit site" };

export const PROJECTS: readonly Project[] = [
  {
    id: "eco-gold",
    title: "Eco Gold",
    summary: {
      pt: "Site comercial para compra e avaliação de ouro e joias, pensado para passar confiança e levar o visitante a pedir uma avaliação.",
      en: "Commercial website for buying and appraising gold and jewelry, built to convey trust and lead visitors to request an appraisal.",
    },
    tags: ["Landing page", "Site institucional"],
    image: "/projects/eco-gold.webp",
    demo: "https://www.ecogoldoficial.com.br",
  },
  {
    id: "in-and-out-beauty",
    title: "In and Out Beauty",
    summary: {
      pt: "Site da mentoria de Ana Clara Filgueiras: apresenta o programa, constrói autoridade e guia as interessadas até a inscrição.",
      en: "Website for Ana Clara Filgueiras’ mentorship: it presents the program, builds authority and guides visitors to apply.",
    },
    tags: ["Marca pessoal", "Identidade visual"],
    image: "/projects/in-and-out-beauty.webp",
    demo: "https://anaclarafilgueiras.com.br",
  },
  {
    id: "casa-do-fiat",
    title: "Casa do Fiat",
    summary: {
      pt: "Site de peças Fiat, Jeep e RAM com mais de 35 anos de mercado: catálogo, operação e pedido de orçamento direto no WhatsApp.",
      en: "Site for a Fiat, Jeep and RAM parts business with 35+ years in the market: catalog, operation and quotes straight on WhatsApp.",
    },
    tags: ["Site institucional", "Autopeças"],
    image: "/projects/casa-do-fiat.webp",
    demo: "https://casadofiat.com.br",
  },
  {
    id: "jota-auto-pecas",
    title: "Jota Auto Peças",
    summary: {
      pt: "Landing page de autopeças multimarcas com orçamento em três passos: o cliente manda a placa ou a peça pelo WhatsApp.",
      en: "Landing page for a multi-brand auto parts store with a three-step quote: the customer sends the plate or part over WhatsApp.",
    },
    tags: ["Landing page", "Autopeças"],
    image: "/projects/jota-auto-pecas.webp",
    demo: "https://jotaautopecas.com",
  },
  {
    id: "crm-autopecas",
    title: "CRM para Autopeças",
    summary: {
      pt: "CRM sobre o EspoCRM, usado pelas duas lojas: entidades próprias, integração com WhatsApp que transforma cada conversa em lead e painel em tempo real.",
      en: "CRM built on EspoCRM and used by both stores: custom entities, a WhatsApp integration that turns each conversation into a lead, and a live dashboard.",
    },
    tags: ["EspoCRM", "WhatsApp", "PHP"],
    image: "/projects/crm.webp",
  },
  {
    id: "chatbots",
    title: "Fluxos de chatbot",
    summary: {
      pt: "Fluxos feitos sob medida: entendem a intenção, coletam os dados certos, aplicam as regras da empresa e levam a conversa ao próximo passo.",
      en: "Custom flows that understand intent, collect the right data, apply company rules and move the conversation to the next step.",
    },
    tags: ["Chatbots", "Regras de negócio", "Automação"],
  },
];

export const PROJECTS_EYEBROW: Localized<string> = { pt: "Projetos", en: "Work" };

export const PROJECTS_HEADLINE: Localized<Headline> = {
  pt: { plain: "Sites e sistemas que", highlight: "já estão no ar." },
  en: { plain: "Websites and systems that are", highlight: "already live." },
};
