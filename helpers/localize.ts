import type { Language, Localized } from "@/types/portfolio-types";

/** Picks the text for the current language. */
export function pick<T>(value: Localized<T>, language: Language): T {
  return value[language];
}

export function htmlLang(language: Language): string {
  return language === "pt" ? "pt-BR" : "en";
}

/** Anything that is not "en" is Portuguese, the site's default. */
export function parseLanguage(raw: string | null | undefined): Language {
  return raw === "en" ? "en" : "pt";
}
