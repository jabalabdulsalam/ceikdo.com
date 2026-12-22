import { describe, expect, it } from "vitest";
import { readMinutes, readTime } from "./content.jsx";

describe("readTime", () => {
  it("rounds words at 200 per minute with a 1-minute floor", () => {
    expect(readMinutes("")).toBe(1);
    expect(readMinutes("kata ".repeat(1300))).toBe(7);
  });

  it("speaks each language", () => {
    expect(readTime("a b", "id")).toBe("1 menit baca");
    expect(readTime("a b", "en")).toBe("1 min read");
  });
});
