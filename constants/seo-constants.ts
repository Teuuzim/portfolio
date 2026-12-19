import { HERO_NAME, HERO_ROLE, HERO_TAGLINE } from "@/constants/hero-constants";
import { normalizeSiteUrl } from "@/helpers/seo";

/** Set NEXT_PUBLIC_SITE_URL when the site moves to its own domain. */
export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE.en}`;
export const SITE_DESCRIPTION = HERO_TAGLINE.pt;
export const SITE_THEME_COLOR = "#05060f";

export const SITE_KEYWORDS: readonly string[] = [
  "Matheus Vaz",
  "desenvolvedor full-stack",
  "automação com IA",
  "chatbots",
  "integração com CRM",
  "React",
  "Next.js",
  "TypeScript",
  "Belo Horizonte",
];
