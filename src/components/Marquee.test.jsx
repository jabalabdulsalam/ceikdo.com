import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Marquee from "./Marquee.jsx";

describe("Marquee", () => {
  it("hides the duplicated loop copy from screen readers", () => {
    render(<Marquee items={["A", "B"]} />);
    const copies = screen.getAllByText("A");
    expect(copies).toHaveLength(4);
    expect(copies.filter((el) => !el.closest('[aria-hidden="true"]'))).toHaveLength(1);
  });

  it("sits in a light inset strip", () => {
    const { container } = render(<Marquee items={["A"]} />);
    expect(container.firstChild).toHaveClass("bg-paper");
  });

  it("loops over four copies so wide screens never show a gap", () => {
    const css = readFileSync("src/index.css", "utf8");
    expect(css).toMatch(/translateX\(-25%\)/);
  });

  it("only animates when motion is allowed", () => {
    const css = readFileSync("src/index.css", "utf8");
    expect(css).toMatch(/no-preference\)\s*\{[^@]*\.marquee-track/);
  });
});
