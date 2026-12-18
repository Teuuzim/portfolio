export type Language = "pt" | "en";
export type Theme = "light" | "dark";

/** A value that exists once per language. */
export type Localized<T> = Readonly<Record<Language, T>>;

export interface Stat {
  value: string;
  label: Localized<string>;
}

export interface Experience {
  id: string;
  title: Localized<string>;
  company: string;
  place: Localized<string>;
  period: Localized<string>;
  contents: Localized<readonly string[]>;
}

export interface Project {
  id: string;
  title: string;
  summary: Localized<string>;
  tags: readonly string[];
  /** Screenshot under /public; the card falls back to a plain panel without it. */
  image?: string;
  demo?: string;
}

export interface SocialLink {
  name: string;
  href: string;
}

export interface NavItem {
  id: string;
  label: Localized<string>;
}

/** A title where the second part is painted with the accent gradient. */
export interface Headline {
  plain: string;
  highlight: string;
}
