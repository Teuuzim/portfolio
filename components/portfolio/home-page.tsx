"use client";

import { usePreferences } from "@/components/providers/preferences-provider";
import { PageLoader } from "@/components/portfolio/page-loader";
import { ScrollProgress } from "@/components/portfolio/scroll-progress";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experiences } from "@/components/sections/experiences";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";

export function HomePage() {
  const { language } = usePreferences();

  return (
    <>
      <PageLoader />
      <a href="#main-content" className="skip-link">
        {language === "pt" ? "Ir para o conteúdo principal" : "Skip to main content"}
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Experiences />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
