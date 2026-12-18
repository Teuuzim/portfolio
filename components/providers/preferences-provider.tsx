"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";
import { htmlLang, parseLanguage } from "@/helpers/localize";
import type { Language, Theme } from "@/types/portfolio-types";

const LANGUAGE_KEY = "portfolio-language";
const THEME_KEY = "portfolio-theme";

interface Preferences {
  language: Language;
  theme: Theme;
  toggleLanguage: () => void;
  toggleTheme: () => void;
}

const PreferencesContext = createContext<Preferences | null>(null);

function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the choice just lasts for this visit */
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  // The server renders Portuguese and dark; the saved choices are applied after
  // mount. The inline script in the layout already set the theme before paint.
  const [language, setLanguage] = useState<Language>("pt");
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    // Reading browser-only storage after mount keeps server and client markup equal.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLanguage(parseLanguage(readStored(LANGUAGE_KEY)));
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLang(language);
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => {
      const next = current === "pt" ? "en" : "pt";
      writeStored(LANGUAGE_KEY, next);
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      writeStored(THEME_KEY, next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ language, theme, toggleLanguage, toggleTheme }),
    [language, theme, toggleLanguage, toggleTheme],
  );

  return (
    <PreferencesContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): Preferences {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("usePreferences must be used inside PreferencesProvider");
  return context;
}
