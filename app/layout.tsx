import type { Metadata, Viewport } from "next";
import { Montserrat, Space_Grotesk } from "next/font/google";
import { PreferencesProvider } from "@/components/providers/preferences-provider";
import { HERO_NAME } from "@/constants/hero-constants";
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_THEME_COLOR, SITE_TITLE, SITE_URL } from "@/constants/seo-constants";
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
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${HERO_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: [...SITE_KEYWORDS],
  authors: [{ name: HERO_NAME, url: SITE_URL }],
  creator: HERO_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${HERO_NAME} | Portfólio`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "pt_BR",
    alternateLocale: ["en_US"],
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = {
  themeColor: SITE_THEME_COLOR,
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
