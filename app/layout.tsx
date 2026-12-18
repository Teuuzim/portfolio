import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { PreferencesProvider } from "@/components/providers/preferences-provider";
import { HERO_NAME, HERO_ROLE, HERO_TAGLINE } from "@/constants/hero-constants";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${HERO_NAME} | ${HERO_ROLE.en}`,
  description: HERO_TAGLINE.pt,
};

export const viewport: Viewport = {
  themeColor: "#05060f",
};

/** Applies the saved theme (dark by default) before first paint, so there is no flash. */
const THEME_SCRIPT = `try{if(sessionStorage.getItem('intro-played'))document.documentElement.classList.add('intro-played');var s=localStorage.getItem('portfolio-theme');var d=s?s==='dark':true;if(d)document.documentElement.classList.add('dark');if(localStorage.getItem('portfolio-language')==='en')document.documentElement.lang='en'}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
