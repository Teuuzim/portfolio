import { describe, expect, it } from "vitest";
import { buildJsonLd, normalizeSiteUrl } from "./seo";

describe("normalizeSiteUrl", () => {
  it("falls back to the default when the variable is missing or blank", () => {
    expect(normalizeSiteUrl(undefined)).toBe("https://portfolio-teu.vercel.app");
    expect(normalizeSiteUrl("   ")).toBe("https://portfolio-teu.vercel.app");
  });

  it("drops trailing slashes so joined paths never double up", () => {
    expect(normalizeSiteUrl("https://example.com/")).toBe("https://example.com");
  });

  it("adds https when the scheme is missing", () => {
    expect(normalizeSiteUrl("example.com")).toBe("https://example.com");
  });
});

describe("buildJsonLd", () => {
  const graph = buildJsonLd("https://example.com")["@graph"];
  const person = graph.find((node) => node["@type"] === "Person");

  it("describes the person, the website and the profile page together", () => {
    expect(graph.map((node) => node["@type"])).toEqual(["Person", "WebSite", "ProfilePage"]);
  });

  it("links the person to the real profiles", () => {
    expect(person?.sameAs).toContain("https://github.com/Teuuzim");
  });

  it("lists the stack as skills", () => {
    expect(person?.knowsAbout).toEqual(expect.arrayContaining(["React", "TypeScript", "Python"]));
  });

  it("never publishes the email address", () => {
    expect(JSON.stringify(buildJsonLd("https://example.com"))).not.toContain("@yahoo");
  });
});
