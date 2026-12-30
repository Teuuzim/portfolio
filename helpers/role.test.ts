import { describe, expect, it } from "vitest";
import { alt } from "@/app/opengraph-image";
import { HERO_ROLE } from "@/constants/hero-constants";
import { SITE_TITLE } from "@/constants/seo-constants";
import { buildJsonLd } from "./seo";

describe("job title", () => {
  it("is the one from LinkedIn", () => {
    expect(HERO_ROLE.pt).toBe("Desenvolvedor Full Stack | IA, Automações e Integrações");
  });

  it("is the same in the page title, the social card and the search data", () => {
    const person = buildJsonLd("https://example.com")["@graph"].find((node) => node["@type"] === "Person");

    expect(SITE_TITLE).toContain(HERO_ROLE.en);
    expect(alt).toBe(SITE_TITLE);
    expect(person?.jobTitle).toBe(HERO_ROLE.pt);
  });
});
