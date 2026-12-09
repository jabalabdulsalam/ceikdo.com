import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Layout from "./Layout.jsx";

const renderLayout = () =>
  render(
    <MemoryRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<p>home</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

const menu = () => document.querySelector("#mobile-navigation");

describe("Layout header", () => {
  it("opens the mobile menu", () => {
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    expect(menu()).not.toBeNull();
  });

  it("closes the mobile menu on Escape", () => {
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(menu()).toBeNull();
  });

  it("closes the mobile menu on outside pointerdown", () => {
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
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
