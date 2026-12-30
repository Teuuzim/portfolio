import type { Experience, Headline, Localized } from "@/types/portfolio-types";

export const EXPERIENCE_TITLE: Localized<string> = { pt: "Experiência", en: "Experience" };

export const EXPERIENCES: readonly Experience[] = [
  {
    id: "tvtech",
    title: { pt: "Desenvolvedor Full Stack (projetos freelance)", en: "Full Stack Developer (freelance projects)" },
    company: "TVTech",
    place: { pt: "Híbrido", en: "Hybrid" },
    period: { pt: "nov 2025 – atual", en: "Nov 2025 – present" },
    contents: {
      pt: [
        "Desenvolvi o TVT CRM, com integração própria ao WhatsApp que cadastra leads a partir das conversas dos vendedores.",
        "Implantei o CRM na Casa do Fiat e na Jota Auto Peças, com várias instâncias de WhatsApp e funil de vendas em kanban.",
        "Estruturei a produção com Docker Compose em VPS, Caddy com HTTPS e deploy versionado pelo GitHub.",
        "Cuidei do contato direto com os clientes, do levantamento de necessidades até a entrega.",
      ],
      en: [
        "I built TVT CRM, with its own WhatsApp integration that registers leads from the sales team’s conversations.",
        "I rolled out the CRM at Casa do Fiat and Jota Auto Peças, with several WhatsApp instances and a kanban sales pipeline.",
        "I set up production with Docker Compose on a VPS, Caddy with HTTPS and versioned deploys through GitHub.",
        "I worked directly with the clients, from gathering requirements to delivery.",
      ],
    },
  },
  {
    id: "plugue-ia",
    title: { pt: "Desenvolvedor de Agentes de IA", en: "AI Agent Developer" },
    company: "plugue.ia",
    place: { pt: "Remoto", en: "Remote" },
    period: { pt: "out 2025 – nov 2026", en: "Oct 2025 – Nov 2026" },
    contents: {
      pt: [
        "Implementei e mantive agentes de IA conversacionais para 55 clientes, com cerca de 800 demandas concluídas.",
        "Integrei os agentes a Pipedrive, Kommo, Ploomes, RD Station e Movidesk.",
        "Construí agendamento automático no Google Agenda, com validação de disponibilidade, feriados e lembretes.",
        "Criei roleta de vendedores, cadências de follow-up e rastreio da origem dos leads.",
      ],
      en: [
        "I built and maintained conversational AI agents for 55 clients, with around 800 requests completed.",
        "I integrated the agents with Pipedrive, Kommo, Ploomes, RD Station and Movidesk.",
        "I built automatic scheduling on Google Calendar, with availability checks, holidays and reminders.",
        "I created sales team lead rotation, follow-up cadences and lead source tracking.",
      ],
    },
  },
  {
    id: "construsite-dev",
    title: { pt: "Desenvolvedor Web Júnior", en: "Junior Web Developer" },
    company: "Construsite Brasil",
    place: { pt: "Híbrido", en: "Hybrid" },
    period: { pt: "abr 2025 – out 2025", en: "Apr 2025 – Oct 2025" },
    contents: {
      pt: [
        "Desenvolvi e mantive intranets, CMS, relatórios e lojas virtuais em PHP e MySQL.",
        "Monitorei logs de sistema e fluxos de chamados de suporte.",
        "Apliquei SOLID e Lean para melhorar a organização do código e a entrega.",
      ],
      en: [
        "I built and maintained intranets, CMS platforms, reports and e-commerce in PHP and MySQL.",
        "I monitored system logs and support ticket workflows.",
        "I applied SOLID and Lean to improve code organization and delivery.",
      ],
    },
  },
  {
    id: "construsite-intern",
    title: { pt: "Estagiário de Desenvolvimento Web", en: "Web Development Intern" },
    company: "Construsite Brasil",
    place: { pt: "Belo Horizonte", en: "Belo Horizonte" },
    period: { pt: "ago 2024 – abr 2025", en: "Aug 2024 – Apr 2025" },
    contents: {
      pt: [
        "Primeiro emprego na área: páginas e funcionalidades em PHP, JavaScript, HTML e CSS.",
        "Manutenção de projetos de clientes e apoio às tarefas internas de desenvolvimento.",
      ],
      en: [
        "First job in the field: pages and features in PHP, JavaScript, HTML and CSS.",
        "Maintenance of client projects and support for internal development tasks.",
      ],
    },
  },
];

export const EXPERIENCE_EYEBROW: Localized<string> = { pt: "Experiência", en: "Experience" };

export const EXPERIENCE_HEADLINE: Localized<Headline> = {
  pt: { plain: "Do primeiro emprego a", highlight: "fluxos de IA em produção." },
  en: { plain: "From my first job to", highlight: "AI flows in production." },
};
