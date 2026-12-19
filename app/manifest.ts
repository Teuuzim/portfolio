import type { MetadataRoute } from "next";
import { HERO_NAME } from "@/constants/hero-constants";
import { SITE_DESCRIPTION, SITE_THEME_COLOR } from "@/constants/seo-constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${HERO_NAME} | Portfólio`,
    short_name: HERO_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: SITE_THEME_COLOR,
    theme_color: SITE_THEME_COLOR,
    icons: [
      { src: "/favicon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
