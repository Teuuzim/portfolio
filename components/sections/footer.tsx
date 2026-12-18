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
        <p>
          {pt ? "Design inspirado em" : "Design inspired by"}{" "}
          <a
            href="https://github.com/HasnainIrfan/3d-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-fg"
          >
            HasnainIrfan/3d-portfolio
          </a>{" "}
          (MIT)
        </p>
      </div>
    </footer>
  );
}
