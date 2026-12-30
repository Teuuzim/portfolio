import { describe, expect, it } from "vitest";
import nextConfig from "./next.config";

describe("security headers", () => {
  it("sets the baseline security headers on every route", async () => {
    const rules = await nextConfig.headers!();
    const rule = rules.find((r) => r.source === "/(.*)");
    expect(rule).toBeDefined();
    const headers = Object.fromEntries(rule!.headers.map((h) => [h.key, h.value]));
    expect(headers).toEqual({
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    });
  });
});
