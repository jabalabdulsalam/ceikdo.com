import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "../App.jsx";
import { WithContent, fixture } from "../test/content.jsx";
import { profile } from "../data/profile.js";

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

describe("Home card hub", () => {
  it("leads with a profile card linking to About, with photo and name", () => {
    renderAt("/en");
    const name = screen.getByRole("heading", { level: 1, name: `${profile.name}.` });
    const card = name.closest("a");
    expect(card).toHaveAttribute("href", "/en/about");
    expect(within(card).getByAltText("Photo of Jabal Abdul Salam")).toBeInTheDocument();
  });

  it("links cards to every section", () => {
    const { container } = renderAt("/en");
    const main = container.querySelector("main");
    for (const href of ["/en/about", "/en/projects", "/en/articles", "/en/service", "/en/contact"]) {
      expect(main.querySelector(`a.card[href="${href}"]`)).not.toBeNull();
    }
  });

  it("shows stats derived from data", () => {
    renderAt("/en");
    const projectsStat = screen.getByText("Projects delivered").parentElement;
    expect(within(projectsStat).getByText(String(fixture.projects.length))).toBeInTheDocument();
  });
});
