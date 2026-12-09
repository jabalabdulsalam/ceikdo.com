import { describe, expect, it } from "vitest";
import { getStats } from "./stats.js";

const base = { projects: [1, 2, 3], services: [1], articles: [1, 2], careerStart: 2019 };

describe("getStats", () => {
  it("derives counts and years from data", () => {
    expect(getStats({ ...base, now: new Date("2026-12-09") })).toEqual([
      { value: "3", label: "Projects delivered" },
      { value: "7+", label: "Years building" },
      { value: "1", label: "Services" },
      { value: "2", label: "Articles" },
    ]);
  });

  it("never shows zero years", () => {
    expect(getStats({ ...base, careerStart: 2026, now: new Date("2026-03-01") })[1].value).toBe("1+");
  });
});
