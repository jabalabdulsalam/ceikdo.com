import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Button, Container, Eyebrow, Section, Tag } from "./ui.jsx";

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("Button", () => {
  it("solid variant is a filled button with white text", () => {
    wrap(<Button to='/x'>Go</Button>);
    const link = screen.getByRole("link", { name: "Go" });
    expect(link).toHaveClass("bg-brand");
    expect(link).toHaveClass("text-white");
  });

  it("ghost variant uses the card surface", () => {
    wrap(
      <Button href='/x' variant='ghost'>
        Go
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Go" })).toHaveClass("bg-card");
  });

  it("throws without to or href", () => {
    expect(() => wrap(<Button>Go</Button>)).toThrow(
      "Button requires either a `to` or `href` prop.",
    );
  });
});

describe("Tag", () => {
  it("uses the subtle line border", () => {
    render(<Tag>React</Tag>);
    expect(screen.getByText("React")).toHaveClass("border-line");
  });
});

describe("Section", () => {
  it("wraps children in a section", () => {
    render(<Section><p>inside</p></Section>);
    expect(screen.getByText("inside").closest("section")).not.toBeNull();
  });
});

describe("Eyebrow", () => {
  it("uses muted text", () => {
    render(<Eyebrow>About</Eyebrow>);
    expect(screen.getByText("About")).toHaveClass("text-muted");
  });
});

describe("Container", () => {
  it("lets a caller narrow the max width", () => {
    const { container } = render(<Container className='max-w-3xl'>x</Container>);
    expect(container.firstChild).toHaveClass("max-w-3xl");
    expect(container.firstChild).not.toHaveClass("max-w-[1320px]");
  });
});
