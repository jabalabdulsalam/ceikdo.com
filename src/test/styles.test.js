import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/index.css", "utf8");

describe("global styles", () => {
  it("draws the focus ring in ink for 3:1 contrast on paper and white", () => {
    expect(css).toMatch(/:focus-visible\s*\{[^}]*outline-ink/);
  });

  it("pauses the marquee on hover", () => {
    expect(css).toMatch(/\.marquee-track:hover\s*\{[^}]*animation-play-state:\s*paused/);
  });

  it("uses the dark GridX-style palette", () => {
    expect(css).toMatch(/--color-paper:\s*#0f0f0f/);
    expect(css).not.toMatch(/--color-sky/);
  });
});
