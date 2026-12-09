import { describe, expect, it } from "vitest";
import { formatDate, langFromPath, localePath, pick, switchPath } from "./lang.js";
import { messages } from "./messages.js";

describe("langFromPath", () => {
  it.each([
    ["/", "id"],
    ["/about", "id"],
    ["/en", "en"],
    ["/en/", "en"],
    ["/en/articles/x", "en"],
    ["/english", "id"],
  ])("%s -> %s", (path, lang) => {
    expect(langFromPath(path)).toBe(lang);
  });
});

describe("localePath", () => {
  it("prefixes English paths and leaves Indonesian ones", () => {
    expect(localePath("/about", "en")).toBe("/en/about");
    expect(localePath("/", "en")).toBe("/en");
    expect(localePath("/about", "id")).toBe("/about");
  });
});

describe("switchPath", () => {
  it.each([
    ["/about", "/en/about"],
    ["/en/about", "/about"],
    ["/en", "/"],
    ["/en/", "/"],
    ["/", "/en"],
    ["/articles/abc", "/en/articles/abc"],
  ])("%s -> %s", (from, to) => {
    expect(switchPath(from)).toBe(to);
  });
});

describe("pick", () => {
  it("returns the language value of a bilingual object", () => {
    expect(pick({ id: "a", en: "b" }, "en")).toBe("b");
  });

  it("returns plain values unchanged", () => {
    expect(pick("React", "id")).toBe("React");
  });
});

describe("formatDate", () => {
  it("formats per language", () => {
    expect(formatDate("2026-10-10", "id")).toBe("10 Okt 2026");
    expect(formatDate("2026-10-10", "en")).toBe("Oct 10, 2026");
  });
});

describe("messages", () => {
  it("has identical, non-empty keys in both languages", () => {
    expect(Object.keys(messages.id).sort()).toEqual(Object.keys(messages.en).sort());
    for (const lang of ["id", "en"]) {
      for (const value of Object.values(messages[lang])) {
        expect(typeof value === "string" && value.length > 0).toBe(true);
      }
    }
  });
});
