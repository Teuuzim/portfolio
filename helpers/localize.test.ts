import { describe, expect, it } from "vitest";
import { htmlLang, parseLanguage, pick } from "./localize";

describe("pick", () => {
  it("returns the text for the asked language", () => {
    const value = { pt: "olá", en: "hello" };
    expect(pick(value, "pt")).toBe("olá");
    expect(pick(value, "en")).toBe("hello");
  });
});

describe("parseLanguage", () => {
  it("accepts en and falls back to pt for anything else", () => {
    expect(parseLanguage("en")).toBe("en");
    expect(parseLanguage("pt")).toBe("pt");
    expect(parseLanguage("fr")).toBe("pt");
    expect(parseLanguage(null)).toBe("pt");
    expect(parseLanguage(undefined)).toBe("pt");
  });
});

describe("htmlLang", () => {
  it("maps to the BCP 47 tag used on <html>", () => {
    expect(htmlLang("pt")).toBe("pt-BR");
    expect(htmlLang("en")).toBe("en");
  });
});
