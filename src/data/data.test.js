import { describe, expect, it } from "vitest";
import * as portfolio from "./portfolio.js";
import { profile } from "./profile.js";
import { cta } from "./cta.js";
import * as contact from "./contact.js";
import { messages } from "../i18n/messages.js";

const isBilingual = (v) =>
  v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).sort().join() === "en,id";

function collectBilingual(value, found = []) {
  if (isBilingual(value)) found.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectBilingual(v, found));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectBilingual(v, found));
  return found;
}

describe("bilingual data", () => {
  const all = collectBilingual([portfolio, profile, cta, contact]);

  it("has bilingual fields", () => {
    expect(all.length).toBeGreaterThan(100);
  });

  it("fills both languages with distinct text", () => {
    for (const v of all) {
      expect(typeof v.id === "string" && v.id.length > 0).toBe(true);
      expect(typeof v.en === "string" && v.en.length > 0).toBe(true);
      expect(v.id).not.toBe(v.en);
    }
  });

  it("stores article dates as ISO", () => {
    for (const a of portfolio.articles) expect(a.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("keeps the English copy verbatim", () => {
    expect(portfolio.articles[0].title.en).toBe("Choosing the Right PHP Framework for Information Systems");
    expect(portfolio.services[0].price.en).toBe("Starting at IDR 2,500,000");
    expect(portfolio.experience[0].period.en).toBe("2024 – Present");
    expect(portfolio.experience[0].period.id).toBe("2024 – Sekarang");
  });

  it("moves contact steps and FAQs into data", () => {
    expect(contact.steps).toHaveLength(3);
    expect(contact.faqs).toHaveLength(8);
  });

  it("speaks casually in Indonesian (kamu, not Anda)", () => {
    const indonesian = [...all.map((v) => v.id), ...Object.values(messages.id)];
    const formal = indonesian.filter((text) => /\bAnda\b/.test(text));
    expect(formal).toEqual([]);
  });

  it("uses one term for web apps in each language", () => {
    const en = [...all.map((v) => v.en), ...Object.values(messages.en)];
    const id = [...all.map((v) => v.id), ...Object.values(messages.id)];
    expect(en.filter((t) => /web applications?|websites and systems/i.test(t))).toEqual([]);
    expect(id.filter((t) => /website dan sistem/i.test(t))).toEqual([]);
  });
});
