import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ArticleDetail from "./ArticleDetail.jsx";
import { WithContent, fixture } from "../test/content.jsx";

const { articles } = fixture;

const renderAt = (path, value) =>
  render(
    <WithContent value={value}>
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path='/articles/:slug' element={<ArticleDetail />} />
      </Routes>
    </MemoryRouter>
    </WithContent>,
  );

describe("ArticleDetail", () => {
  it("renders the body in a framed card with a proportional font", () => {
    const { container } = renderAt(`/articles/${articles[0].slug}`);
    const article = container.querySelector('article[itemtype="https://schema.org/Article"]');
    expect(article.closest(".shadow-hard")).not.toBeNull();
    expect(article).toHaveClass("font-sans");
  });

  it("renders the Markdown body", async () => {
    renderAt(`/articles/${articles[0].slug}`);
    expect(await screen.findByRole("heading", { level: 2, name: "Pembuka" })).toBeInTheDocument();
    expect(screen.getByText("tebal").tagName).toBe("STRONG");
  });

  it("waits instead of showing 404 while content loads", () => {
    renderAt("/articles/anything", { ...fixture, status: "loading", articles: [] });
    expect(screen.queryByText("404")).toBeNull();
  });

  it("shows 404 for an unknown slug", () => {
    renderAt("/articles/does-not-exist");
    expect(screen.getByText("404")).toBeInTheDocument();
  });
});
