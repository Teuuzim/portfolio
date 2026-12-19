import { HERO_FULL_NAME, HERO_NAME, HERO_ROLE, HERO_TAGLINE } from "@/constants/hero-constants";
import { MY_SOCIALS } from "@/constants/social-constants";
import { STACK } from "@/constants/stack-constants";

const DEFAULT_SITE_URL = "https://portfolio-teu.vercel.app";

/** Turns whatever is in NEXT_PUBLIC_SITE_URL into a clean origin: https, no trailing slash. */
export function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return DEFAULT_SITE_URL;
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withScheme.replace(/\/+$/, "");
}

/**
 * Structured data for search engines: who the person is, the website and the profile page.
 * The email address is left out on purpose, so it is not handed to scrapers.
 */
export function buildJsonLd(siteUrl: string) {
  const personId = `${siteUrl}/#person`;
  const siteId = `${siteUrl}/#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: HERO_NAME,
        alternateName: HERO_FULL_NAME,
        jobTitle: HERO_ROLE.pt,
        description: HERO_TAGLINE.pt,
        url: siteUrl,
        address: { "@type": "PostalAddress", addressLocality: "Belo Horizonte", addressRegion: "MG", addressCountry: "BR" },
        sameAs: MY_SOCIALS.map((social) => social.href),
        knowsAbout: STACK.map((item) => item.name),
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: siteUrl,
        name: `${HERO_NAME} | Portfólio`,
        inLanguage: ["pt-BR", "en"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: `${HERO_NAME} | ${HERO_ROLE.en}`,
        isPartOf: { "@id": siteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
      },
    ],
  };
}
