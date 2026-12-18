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
import type { Language } from "@/types/portfolio-types";

const LANGUAGE_KEY = "portfolio-language";

interface Preferences {
  language: Language;
  toggleLanguage: () => void;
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
  // The server renders Portuguese; the saved language is applied after mount.
  const [language, setLanguage] = useState<Language>("pt");

  useEffect(() => {
    // Reading browser-only storage after mount keeps server and client markup equal.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLanguage(parseLanguage(readStored(LANGUAGE_KEY)));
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

  const value = useMemo(
    () => ({ language, toggleLanguage }),
    [language, toggleLanguage],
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
