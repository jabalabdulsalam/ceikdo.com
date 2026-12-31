import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "../App.jsx";
import { WithContent, fixture } from "../test/content.jsx";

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
    expect(screen.getByText("What I do")).toBeInTheDocument();
  });

  it("shows Indonesian copy by default", () => {
    renderAt("/");
    expect(screen.getByText("Yang saya kerjakan")).toBeInTheDocument();
    expect(screen.queryByText("What I do")).toBeNull();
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

describe("Home sections", () => {
  it("opens with a greeting and links to work and contact", () => {
    renderAt("/en");
    expect(screen.getByRole("heading", { level: 1, name: "Hi, I'm Jabal." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See my work" })).toHaveAttribute("href", "/en/projects");
  });

  it("links every section to its page", () => {
    const { container } = renderAt("/en");
    const main = container.querySelector("main");
    for (const href of ["/en/projects", "/en/articles", "/en/service", "/en/contact"]) {
      expect(main.querySelector(`a[href="${href}"]`)).not.toBeNull();
    }
    expect(within(main).getByText(fixture.projects[0].title.en)).toBeInTheDocument();
    expect(within(main).getByText(fixture.articles[0].title.en)).toBeInTheDocument();
  });

  it("filters tools by group", () => {
    renderAt("/en");
    const main = document.querySelector("main ul.mt-6");
    expect(within(main).getByText("Laravel")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /AI & Machine Learning/ }));
    expect(screen.getByRole("button", { name: /AI & Machine Learning/ })).toHaveAttribute("aria-pressed", "true");
    expect(within(main).queryByText("Laravel")).toBeNull();
    expect(within(main).getByText("TensorFlow")).toBeInTheDocument();
  });
});
