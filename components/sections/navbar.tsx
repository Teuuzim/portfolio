"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { HERO_NAME } from "@/constants/hero-constants";
import { NAV_ITEMS, NAV_SCROLLED_AT } from "@/constants/navigation-constants";
import { RESUME } from "@/constants/social-constants";
import { pick } from "@/helpers/localize";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const BUTTON =
  "h-10 min-w-10 items-center justify-center rounded-full border border-line px-3 text-sm font-medium transition-colors hover:border-accent";

export function Navbar() {
  const { language, toggleLanguage } = usePreferences();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(NAV_SCROLLED_AT);
  const active = useActiveSection(SECTION_IDS);
  const pt = language === "pt";
  const menuButton = useRef<HTMLButtonElement>(null);

  // Esc closes the mobile menu and hands focus back to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label={pt ? "Principal" : "Main"} className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
        <a href="#home" className="whitespace-nowrap text-base font-bold tracking-tight sm:text-lg">
          {HERO_NAME}
          <span className="text-accent-2">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={`rounded-full px-4 py-2 text-sm transition-colors hover:text-fg ${
                  active === item.id ? "bg-card text-fg" : "text-muted"
                }`}
              >
                {pick(item.label, language)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={pick(RESUME, language)} className={`${BUTTON} hidden sm:inline-flex`} download>
            {pt ? "Currículo" : "Resume"}
          </a>
          <button
            type="button"
            onClick={toggleLanguage}
            className={`${BUTTON} inline-flex`}
            aria-label={pt ? "Mudar o idioma para inglês" : "Change language to Portuguese"}
          >
            {pt ? "EN" : "PT"}
          </button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`${BUTTON} inline-flex md:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? (pt ? "Fechar o menu" : "Close the menu") : pt ? "Abrir o menu" : "Open the menu"}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 pb-4 md:hidden">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-base text-muted hover:text-fg"
              >
                {pick(item.label, language)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
