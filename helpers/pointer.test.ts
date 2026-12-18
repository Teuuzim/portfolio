import { describe, expect, it } from "vitest";
import { normalizePointer } from "./pointer";

describe("normalizePointer", () => {
  it("maps the window center to 0,0", () => {
    expect(normalizePointer(500, 400, 1000, 800)).toEqual({ x: 0, y: -0 });
  });

  it("maps the corners to ±1 with y pointing up", () => {
    expect(normalizePointer(0, 0, 1000, 800)).toEqual({ x: -1, y: 1 });
    expect(normalizePointer(1000, 800, 1000, 800)).toEqual({ x: 1, y: -1 });
  });

  it("clamps positions outside the window", () => {
    expect(normalizePointer(-50, 900, 1000, 800)).toEqual({ x: -1, y: -1 });
  });

  it("returns the center for an empty window instead of NaN", () => {
    expect(normalizePointer(10, 10, 0, 0)).toEqual({ x: 0, y: 0 });
  });
});
