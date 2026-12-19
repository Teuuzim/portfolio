import { SITE_URL } from "@/constants/seo-constants";
import { buildJsonLd } from "@/helpers/seo";

/** Renders the structured data; `<` is escaped so no string in it can close the script tag. */
export function JsonLd() {
  const json = JSON.stringify(buildJsonLd(SITE_URL)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
