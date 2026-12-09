import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Layout from "./Layout.jsx";

const renderLayout = (path = "/") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route path='*' element={<p>page</p>} />
        </Route>
        <Route path='/en' element={<Layout />}>
          <Route path='*' element={<p>page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

const menu = () => document.querySelector("#mobile-navigation");

describe("Layout header", () => {
  it("opens the mobile menu", () => {
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: /menu/i }));
    expect(screen.getByRole("button", { name: /menu/i })).toHaveAttribute("aria-expanded", "true");
    expect(menu()).not.toBeNull();
  });

  it("closes the mobile menu on Escape", () => {
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: /menu/i }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(menu()).toBeNull();
  });

  it("closes the mobile menu on outside pointerdown", () => {
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: /menu/i }));
    fireEvent.pointerDown(document.body);
    expect(menu()).toBeNull();
  });

  it("is a white bar with an ink rule", () => {
    renderLayout();
    const header = document.querySelector("header");
    expect(header).toHaveClass("bg-white");
    expect(header).toHaveClass("border-ink");
  });
});

describe("Layout language", () => {
  it("keeps English links under /en and offers Indonesian", () => {
    renderLayout("/en/about");
    const header = document.querySelector("header");
    expect(within(header).getAllByRole("link", { name: "About" })[0]).toHaveAttribute("href", "/en/about");
    expect(header.querySelector("a")).toHaveAttribute("href", "/en");
    const toId = within(header).getAllByRole("link", { name: "Baca dalam Bahasa Indonesia" })[0];
    expect(toId).toHaveAttribute("href", "/tentang");
    expect(toId).toHaveAttribute("hreflang", "id");
    expect(within(header).getAllByText("EN")[0]).toHaveAttribute("aria-current", "true");
  });

  it("uses Indonesian labels on the default language", () => {
    renderLayout("/tentang");
    const header = document.querySelector("header");
    expect(within(header).getAllByRole("link", { name: "Tentang" })[0]).toHaveAttribute("href", "/tentang");
    expect(within(header).getAllByRole("link", { name: "Read in English" })[0]).toHaveAttribute(
      "href",
      "/en/about",
    );
  });
});
