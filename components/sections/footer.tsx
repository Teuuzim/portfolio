"use client";

import { usePreferences } from "@/components/providers/preferences-provider";
import { HERO_FULL_NAME } from "@/constants/hero-constants";

export function Footer() {
  const { language } = usePreferences();
  const pt = language === "pt";

  return (
    <footer className="border-t border-line px-5 py-8 text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <p>
          © {new Date().getFullYear()} {HERO_FULL_NAME}. {pt ? "Todos os direitos reservados." : "All rights reserved."}
        </p>
      </div>
    </footer>
  );
}
