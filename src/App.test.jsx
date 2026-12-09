import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "./App.jsx";

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );

describe("AppRoutes", () => {
  it.each(["/en/xyz", "/xyz"])("renders 404 for %s", (path) => {
    renderAt(path);
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("treats /en/ like /en", () => {
    renderAt("/en/");
    expect(
      screen.getByRole("heading", { level: 1, name: "I build websites and web apps businesses use every day." }),
    ).toBeInTheDocument();
  });
});
