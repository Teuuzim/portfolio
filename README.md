# Portfólio — Matheus Vaz

[![Site](https://img.shields.io/badge/site-online-16845B?style=flat-square)](https://portfolio-teu.vercel.app/)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

**🔗 [portfolio-teu.vercel.app](https://portfolio-teu.vercel.app/)**

[![Prévia do portfólio](public/og-image.jpg)](https://portfolio-teu.vercel.app/)

Portfólio de **Matheus Henrique Vaz Marques**, Desenvolvedor Full-Stack e Especialista em Automação com IA. O site apresenta experiência, projetos, tecnologias, formação e contato numa interface bilíngue (PT/EN), com ilustrações próprias e uma seção de stack em 3D.

> **English:** Personal portfolio of Matheus Vaz, Full-Stack Developer & AI Automation Specialist. Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, with a bilingual (PT/EN) interface, original artwork and a 3D skills globe.

## Projetos em destaque

O portfólio reúne projetos reais entregues para clientes, mostrados ao vivo na própria página:

- **[Eco Gold](https://www.ecogoldoficial.com.br)** — site comercial para compra e avaliação de ouro e joias
- **[In and Out Beauty](https://anaclarafilgueiras.com.br)** — site da mentoria de Ana Clara Filgueiras
- **[Casa do Fiat](https://casadofiat.com.br)** — site institucional de peças Fiat, Jeep e RAM
- **[Jota Auto Peças](https://jotaautopecas.com)** — landing page de autopeças multimarcas
- **CRM para Autopeças** — CRM baseado no EspoCRM, com integração ao WhatsApp, usado pelas duas lojas
- **Fluxos de chatbot** — fluxos de atendimento com IA sob medida

## Funcionalidades

- **Herói ilustrado:** céu pintado, personagem original e título com palavras que se alternam
- **Projetos em tela cheia:** a seção fica fixa e desliza de lado ao rolar, com a prévia do site ao vivo inclinando conforme o mouse
- **Stack:** globo 3D que gira com o scroll, ao lado de cartões por categoria (front-end, back-end, dados, automação e ferramentas)
- **Experiência:** linha do tempo que se preenche conforme a leitura
- **Conteúdo em português e inglês**, com a preferência salva no navegador
- **Acessibilidade e desempenho:** respeita `prefers-reduced-motion`, tem alternativa em 2D quando o WebGL não está disponível e carrega a cena 3D só quando necessário
- **SEO completo:** metadados, Open Graph e Twitter, `sitemap.xml`, `robots.txt`, `manifest` e dados estruturados JSON-LD
- Download do currículo em PDF

O tema é escuro apenas, por escolha de design.

## Tecnologias

- [Next.js 16](https://nextjs.org/) (App Router) e [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) para as animações
- [Simple Icons](https://simpleicons.org/) para os logos de tecnologias
- [Vitest](https://vitest.dev/) para os testes
- Ilustrações originais geradas com o Nano Banana (Gemini), recortadas com um script próprio (`scripts/process-art.mjs`)

## Direitos de uso

Os textos, as ilustrações (personagem e céu) e as capturas de tela dos projetos pertencem a Matheus Vaz ou aos clientes donos dos sites mostrados, e **não estão liberados para reuso**. Os logos de tecnologias vêm do [Simple Icons](https://simpleicons.org/) e pertencem às respectivas marcas.

## Pré-requisitos

- [Node.js 22](https://nodejs.org/)
- npm

## Como executar

```bash
git clone https://github.com/Teuuzim/portfolio.git
cd portfolio
npm ci
npm run dev
```

O Next exibirá no terminal o endereço local, normalmente `http://localhost:3000`.

## Variáveis de ambiente

Nenhuma é obrigatória. Para o SEO usar um domínio próprio, defina (veja `.env.example`):

| Variável | Descrição |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Endereço público do site, usado no sitemap, nos links canônicos e nos cards sociais. Padrão: `https://portfolio-teu.vercel.app` |

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm start` | Serve a versão gerada pelo `build` |
| `npm run lint` | Analisa o código com ESLint e não permite avisos |
| `npm test` | Roda os testes com Vitest |
| `node scripts/process-art.mjs` | Recorta o fundo verde das ilustrações em `art-src/` e gera os arquivos de `public/art/` |

A pasta `art-src/` guarda as imagens originais e não é versionada.

## Autor

**Matheus Vaz**

- [GitHub](https://github.com/Teuuzim)
- [LinkedIn](https://linkedin.com/in/matheus-vaz123)
- [E-mail](mailto:matheusvaz01@yahoo.com.br)
