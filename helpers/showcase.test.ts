import { describe, expect, it } from "vitest";
import { activeIndex } from "./showcase";

describe("activeIndex", () => {
  it("starts on the first panel and ends on the last", () => {
    expect(activeIndex(0, 6)).toBe(0);
    expect(activeIndex(1, 6)).toBe(5);
  });

  it("switches panels at the midpoint between two of them", () => {
    expect(activeIndex(0.29, 6)).toBe(1);
    expect(activeIndex(0.31, 6)).toBe(2);
  });

  it("clamps progress that overshoots the track", () => {
    expect(activeIndex(-0.2, 6)).toBe(0);
    expect(activeIndex(1.4, 6)).toBe(5);
  });

  it("stays on the only panel when there is one", () => {
    expect(activeIndex(0.7, 1)).toBe(0);
    expect(activeIndex(0.7, 0)).toBe(0);
  });
});
