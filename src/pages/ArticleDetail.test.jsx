import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ArticleDetail from "./ArticleDetail.jsx";
import { articles } from "../data/portfolio.js";

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path='/articles/:slug' element={<ArticleDetail />} />
      </Routes>
    </MemoryRouter>,
  );

describe("ArticleDetail", () => {
  it("renders the body in a framed card with a proportional font", () => {
    const { container } = renderAt(`/articles/${articles[0].slug}`);
    const article = container.querySelector('article[itemtype="https://schema.org/Article"]');
    expect(article.closest(".shadow-hard")).not.toBeNull();
    expect(article).toHaveClass("font-sans");
  });

  it("shows 404 for an unknown slug", () => {
    renderAt("/articles/does-not-exist");
    expect(screen.getByText("404")).toBeInTheDocument();
  });
});
