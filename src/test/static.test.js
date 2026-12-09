import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const htaccess = readFileSync("public/.htaccess", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("legacy English URL redirects", () => {
  it("301s old unprefixed English paths to /en before the SPA fallback", () => {
    const redirect = htaccess.indexOf("^(about|projects|service|articles|contact)(/.*)?$ /en/$1$2 [R=301,L]");
    const fallback = htaccess.indexOf("RewriteRule . /index.html");
    expect(redirect).toBeGreaterThan(-1);
    expect(redirect).toBeLessThan(fallback);
  });
});

describe("sitemap", () => {
  it("lists localized Indonesian URLs and English URLs under /en", () => {
    expect(sitemap).toContain("<loc>https://ceikdo.com/tentang</loc>");
    expect(sitemap).toContain("<loc>https://ceikdo.com/en/about</loc>");
    expect(sitemap).toContain('hreflang="id" href="https://ceikdo.com/artikel/');
    expect(sitemap).not.toMatch(/https:\/\/ceikdo\.com\/(about|projects|service|articles|contact)\b/);
  });
});
