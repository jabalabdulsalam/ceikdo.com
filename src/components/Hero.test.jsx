import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Hero from "./Hero.jsx";
import { projects } from "../data/portfolio.js";

describe("Hero", () => {
  it("shows stats derived from data and keeps the photo", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>,
    );

    expect(screen.getByText(String(projects.length))).toBeInTheDocument();
    for (const label of ["Projects delivered", "Years building", "Services", "Articles"]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getByAltText("Foto Jabal Abdul Salam")).toBeInTheDocument();
  });
});
