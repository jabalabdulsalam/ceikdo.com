import { describe, expect, it } from "vitest";
import { formatDate, langFromPath, localePath, neutralPath, pick, switchPath } from "./lang.js";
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
  it.each([
    ["/", "id", "/"],
    ["/", "en", "/en"],
    ["/about", "id", "/tentang"],
    ["/about", "en", "/en/about"],
    ["/projects", "id", "/proyek"],
    ["/service", "id", "/layanan"],
    ["/articles", "id", "/artikel"],
    ["/articles/abc", "id", "/artikel/abc"],
    ["/articles/abc", "en", "/en/articles/abc"],
    ["/contact", "id", "/kontak"],
  ])("%s in %s -> %s", (path, lang, expected) => {
    expect(localePath(path, lang)).toBe(expected);
  });
});

describe("neutralPath", () => {
  it.each([
    ["/", "/"],
    ["/tentang", "/about"],
    ["/artikel/abc", "/articles/abc"],
    ["/en", "/"],
    ["/en/", "/"],
    ["/en/contact", "/contact"],
    ["/en/articles/abc/", "/articles/abc"],
    ["/about", null],
    ["/en/tentang", null],
  ])("%s -> %s", (pathname, expected) => {
    expect(neutralPath(pathname)).toBe(expected);
  });
});

describe("switchPath", () => {
  it.each([
    ["/tentang", "/en/about"],
    ["/en/about", "/tentang"],
    ["/en", "/"],
    ["/en/", "/"],
    ["/", "/en"],
    ["/artikel/abc", "/en/articles/abc"],
    ["/en/articles/abc", "/artikel/abc"],
    ["/xyz", "/en"],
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
