import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Button, Eyebrow, Section, Tag } from "./ui.jsx";

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("Button", () => {
  it("solid variant uses the pulse background", () => {
    wrap(<Button to='/x'>Go</Button>);
    expect(screen.getByRole("link", { name: "Go" })).toHaveClass("bg-pulse");
  });

  it("ghost-dark variant uses an ink border", () => {
    wrap(
      <Button href='/x' variant='ghost-dark'>
        Go
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Go" })).toHaveClass("border-ink");
  });

  it("throws without to or href", () => {
    expect(() => wrap(<Button>Go</Button>)).toThrow(
      "Button requires either a `to` or `href` prop.",
    );
  });
});

describe("Tag", () => {
  it("defaults to the dark tone", () => {
    render(<Tag>React</Tag>);
    expect(screen.getByText("React")).toHaveClass("bg-ink-deep");
  });

  it("light tone sits on white", () => {
    render(<Tag tone='light'>React</Tag>);
    expect(screen.getByText("React")).toHaveClass("bg-white");
  });
});

describe("Section", () => {
  it("mint tone wraps children in a mint panel", () => {
    render(
      <Section tone='mint'>
        <p>inside</p>
      </Section>,
    );
    expect(screen.getByText("inside").closest(".bg-mint")).not.toBeNull();
  });

  it("dark tone has no mint panel", () => {
    const { container } = render(
      <Section>
        <p>inside</p>
      </Section>,
    );
    expect(container.querySelector(".bg-mint")).toBeNull();
  });
});

describe("Eyebrow", () => {
  it("renders text and uses ink on light surfaces", () => {
    render(<Eyebrow tone='light'>About</Eyebrow>);
    expect(screen.getByText("About")).toHaveClass("text-ink");
  });
});
