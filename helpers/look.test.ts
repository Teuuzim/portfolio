import { describe, expect, it } from "vitest";
import { lookToward } from "./look";

const FACE = { left: 400, top: 100, width: 200, height: 200 };
const REACH = 300;

describe("lookToward", () => {
  it("looks straight ahead when the pointer is on the face", () => {
    expect(lookToward(500, 200, FACE, REACH)).toEqual({ x: 0, y: 0 });
  });

  it("grows with the distance, with y pointing down like the screen", () => {
    expect(lookToward(650, 350, FACE, REACH)).toEqual({ x: 0.5, y: 0.5 });
    expect(lookToward(350, 50, FACE, REACH)).toEqual({ x: -0.5, y: -0.5 });
  });

  it("never looks further than the edge of its range", () => {
    expect(lookToward(5000, -5000, FACE, REACH)).toEqual({ x: 1, y: -1 });
  });

  it("looks straight ahead instead of returning NaN without a range", () => {
    expect(lookToward(500, 200, FACE, 0)).toEqual({ x: 0, y: 0 });
  });
});
