import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Hero from "./Hero.jsx";
import { projects } from "../data/portfolio.js";
import { profile } from "../data/profile.js";

const renderHero = () =>
  render(
    <MemoryRouter initialEntries={["/en"]}>
      <Hero />
    </MemoryRouter>,
  );

describe("Hero", () => {
  it("shows stats derived from data and keeps the photo", () => {
    renderHero();
    expect(screen.getByText(String(projects.length))).toBeInTheDocument();
    for (const label of ["Projects delivered", "Years building", "Services", "Articles"]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getByAltText("Photo of Jabal Abdul Salam")).toBeInTheDocument();
  });

  it("frames the portrait with a hard shadow and a name label", () => {
    renderHero();
    const frame = screen.getByAltText("Photo of Jabal Abdul Salam").closest(".shadow-hard");
    expect(frame).not.toBeNull();
    expect(within(frame).getByText(profile.role)).toBeInTheDocument();
  });

  it("leads with the value proposition and a WhatsApp action", () => {
    renderHero();
    expect(
      screen.getByRole("heading", { level: 1, name: "I build websites and web apps businesses use every day." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Hey, I'm Jabal.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Chat on WhatsApp" })).toHaveAttribute("href", profile.whatsapp);
    expect(screen.getByRole("link", { name: "See My Work" })).toHaveAttribute("href", "/en/projects");
  });
});
