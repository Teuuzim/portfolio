import type { Experience, Headline, Localized } from "@/types/portfolio-types";

export const EXPERIENCE_TITLE: Localized<string> = { pt: "Experiência", en: "Experience" };

export const EXPERIENCES: readonly Experience[] = [
  {
    id: "plugue-ia",
    title: { pt: "Gestor de Automação", en: "Automation Manager" },
    company: "plugue.ia",
    place: { pt: "Remoto", en: "Remote" },
    period: { pt: "out 2025 – atual", en: "Oct 2025 – present" },
    contents: {
      pt: [
        "Crio e mantenho fluxos de atendimento com IA que ajudam empresas a qualificar e agendar leads.",
        "Integro CRMs como Pipedrive e Kommo e registro os dados em planilhas e sistemas externos.",
        "Implemento regras de negócio e a passagem para atendimento humano quando necessário.",
        "Corrijo e melhoro bots existentes para as conversas continuarem precisas e úteis.",
      ],
      en: [
        "I create and maintain AI-powered service flows that help companies qualify and schedule leads.",
        "I integrate CRMs such as Pipedrive and Kommo and record data in spreadsheets and external systems.",
        "I implement business rules and the handoff to a human agent when needed.",
        "I fix and improve existing bots so conversations stay accurate and useful.",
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
