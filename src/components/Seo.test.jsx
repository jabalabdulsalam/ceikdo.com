import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Seo from "./Seo.jsx";
import { WithContent, fixture } from "../test/content.jsx";

const { articles } = fixture;

const renderAt = (path) =>
  render(
    <WithContent>
    <MemoryRouter initialEntries={[path]}>
      <Seo />
    </MemoryRouter>
    </WithContent>,
  );

const head = () => document.head;
const meta = (attr, key) => head().querySelector(`meta[${attr}="${key}"]`)?.getAttribute("content");
const alternate = (lang) => head().querySelector(`link[rel="alternate"][hreflang="${lang}"]`)?.getAttribute("href");
const jsonLd = () => JSON.parse(head().querySelector("#structured-data").textContent)["@graph"];

afterEach(() => {
  head().querySelector("#structured-data")?.remove();
  head().querySelectorAll('link[rel="alternate"]').forEach((el) => el.remove());
});

describe("Seo", () => {
  it("serves English metadata under /en", () => {
    renderAt("/en/projects");
    expect(document.title).toBe("Projects - Jabal Abdul Salam");
    expect(document.documentElement.lang).toBe("en");
    expect(meta("property", "og:locale")).toBe("en_US");
    expect(meta("name", "robots")).toBe("index, follow");
    expect(head().querySelector('link[rel="canonical"]')).toHaveAttribute("href", "https://ceikdo.com/en/projects");
  });

  it("serves Indonesian metadata by default", () => {
    renderAt("/proyek");
    expect(document.title).toBe("Proyek - Jabal Abdul Salam");
    expect(document.documentElement.lang).toBe("id");
    expect(meta("property", "og:locale")).toBe("id_ID");
    expect(meta("property", "og:locale:alternate")).toBe("en_US");
    expect(head().querySelector('link[rel="canonical"]')).toHaveAttribute("href", "https://ceikdo.com/proyek");
  });

  it("links both language versions with hreflang", () => {
    renderAt("/tentang");
    expect(alternate("id")).toBe("https://ceikdo.com/tentang");
    expect(alternate("en")).toBe("https://ceikdo.com/en/about");
    expect(alternate("x-default")).toBe("https://ceikdo.com/tentang");
  });

  it("links the English home correctly", () => {
    renderAt("/en");
    expect(alternate("id")).toBe("https://ceikdo.com/");
    expect(alternate("en")).toBe("https://ceikdo.com/en");
  });

  it("marks unknown routes as noindex without alternates", () => {
    renderAt("/en/missing");
    expect(document.title).toBe("Page Not Found - Jabal Abdul Salam");
    expect(meta("name", "robots")).toBe("noindex, nofollow");
    expect(head().querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });

  it("describes English articles in English", () => {
    renderAt(`/en/articles/${articles[0].slug}`);
    const article = jsonLd().find((n) => n["@type"] === "Article");
    expect(article.inLanguage).toBe("en");
    expect(article.headline).toBe(articles[0].title.en);
    expect(article.datePublished).toBe(articles[0].date);
  });

  it("treats extra segments after an article slug as a 404", () => {
    renderAt(`/en/articles/${articles[0].slug}/extra`);
    expect(meta("name", "robots")).toBe("noindex, nofollow");
    expect(head().querySelector('link[rel="alternate"][hreflang]')).toBeNull();
    expect(jsonLd().find((n) => n["@type"] === "Article")).toBeUndefined();
  });

  it("treats legacy English paths without /en as 404", () => {
    renderAt("/about");
    expect(meta("name", "robots")).toBe("noindex, nofollow");
    expect(head().querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });
});
