import type { Metadata, Viewport } from "next";
import { Montserrat, Space_Grotesk } from "next/font/google";
import { PreferencesProvider } from "@/components/providers/preferences-provider";
import { HERO_NAME, HERO_ROLE, HERO_TAGLINE } from "@/constants/hero-constants";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${HERO_NAME} | ${HERO_ROLE.en}`,
  description: HERO_TAGLINE.pt,
};

export const viewport: Viewport = {
  themeColor: "#05060f",
};

/** Applies the saved language and the played-intro flag before first paint, so there is no flash. */
const PREFS_SCRIPT = `try{if(sessionStorage.getItem('intro-played'))document.documentElement.classList.add('intro-played');if(localStorage.getItem('portfolio-language')==='en')document.documentElement.lang='en'}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_SCRIPT }} />
      </head>
      <body>
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
