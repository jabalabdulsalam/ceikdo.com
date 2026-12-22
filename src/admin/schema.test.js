import { describe, expect, it } from "vitest";
import { fromForm, slugify, toForm } from "./schema.js";

const service = {
  title: { id: "Sistem Informasi", en: "Information Systems" },
  description: { id: "Deskripsi", en: "Description" },
  features: [
    { id: "Login", en: "Login" },
    { id: "Laporan", en: "Reports" },
  ],
  price: { id: "Mulai Rp8 juta", en: "Starting at IDR 8,000,000" },
  sort: 2,
};

describe("admin form conversion", () => {
  it("round-trips a service row", () => {
    expect(fromForm("services", toForm("services", service))).toEqual({ row: service });
  });

  it("round-trips project tech lists and empty optional fields", () => {
    const form = toForm("projects", {});
    Object.assign(form, { title: { id: "A", en: "A" }, slug: "a", category: { id: "K", en: "C" }, period: "2026", description: { id: "d", en: "d" }, tech: "React,  Laravel ," });
    expect(fromForm("projects", form).row).toMatchObject({ tech: ["React", "Laravel"], url: null, image: null, sort: 0 });
  });

  it("rejects a missing language", () => {
    const form = toForm("services", service);
    form.price.en = " ";
    expect(fromForm("services", form).error).toMatch(/Harga/);
  });

  it("rejects mismatched feature lines", () => {
    const form = toForm("services", service);
    form.features.en = "Login";
    expect(fromForm("services", form).error).toMatch(/jumlah baris/);
  });

  it("rejects bad slugs and non-http links", () => {
    const form = toForm("projects", { title: { id: "A", en: "A" }, category: { id: "K", en: "C" }, period: "2026", description: { id: "d", en: "d" } });
    form.slug = "Bad Slug";
    expect(fromForm("projects", form).error).toMatch(/Slug/);
    form.slug = "ok";
    form.url = "javascript:alert(1)";
    expect(fromForm("projects", form).error).toMatch(/http/);
  });

  it("slugifies titles", () => {
    expect(slugify("Cara Memilih Framework PHP — 2026!")).toBe("cara-memilih-framework-php-2026");
  });
});
