import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "../App.jsx";
import { WithContent } from "../test/content.jsx";

const renderAt = (path) =>
  render(
    <WithContent>
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>
    </WithContent>,
  );

describe("Home language", () => {
  it("keeps every internal link under /en in English", () => {
    const { container } = renderAt("/en");
    const internal = [...container.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href"));
    expect(internal.length).toBeGreaterThan(5);
    const outside = internal.filter((href) => href !== "/en" && !href.startsWith("/en/"));
    expect(outside.filter((href) => !href.startsWith("/en") && href !== "/")).toEqual([]);
    expect(screen.getByText("Services & Pricing")).toBeInTheDocument();
  });

  it("shows Indonesian copy by default", () => {
    renderAt("/");
    expect(screen.getByText("Layanan & Harga")).toBeInTheDocument();
    expect(screen.queryByText("Services & Pricing")).toBeNull();
  });
});

describe("Article links", () => {
  it("keep English article pages under /en", () => {
    const { container } = renderAt("/en/articles");
    const hrefs = [...container.querySelectorAll('main a[href^="/"]')].map((a) => a.getAttribute("href"));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) expect(href.startsWith("/en/")).toBe(true);
  });
});
