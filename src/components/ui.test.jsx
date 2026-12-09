import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Button, Container, Eyebrow, Section, Tag, rainbow } from "./ui.jsx";

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("Button", () => {
  it("solid variant is brand purple with white text and a hard shadow", () => {
    wrap(<Button to='/x'>Go</Button>);
    const link = screen.getByRole("link", { name: "Go" });
    expect(link).toHaveClass("bg-brand");
    expect(link).toHaveClass("text-white");
    expect(link).toHaveClass("shadow-hard");
  });

  it("ghost variant is white", () => {
    wrap(
      <Button href='/x' variant='ghost'>
        Go
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Go" })).toHaveClass("bg-white");
  });

  it("throws without to or href", () => {
    expect(() => wrap(<Button>Go</Button>)).toThrow(
      "Button requires either a `to` or `href` prop.",
    );
  });
});

describe("Tag", () => {
  it("uses the accent border colour", () => {
    render(<Tag accent='teal'>React</Tag>);
    expect(screen.getByText("React")).toHaveClass("border-teal");
  });

  it("falls back to an ink border", () => {
    render(<Tag>React</Tag>);
    expect(screen.getByText("React")).toHaveClass("border-ink");
  });
});

describe("Section", () => {
  it("white tone renders a bordered white band", () => {
    const { container } = render(
      <Section tone='white'>
        <p>inside</p>
      </Section>,
    );
    const section = container.querySelector("section");
    expect(section).toHaveClass("bg-white");
    expect(section).toHaveClass("border-t-2");
  });

  it("defaults to the paper tone", () => {
    const { container } = render(<Section>x</Section>);
    expect(container.querySelector("section")).toHaveClass("bg-paper");
  });
});

describe("Eyebrow", () => {
  it("uses muted text", () => {
    render(<Eyebrow>About</Eyebrow>);
    expect(screen.getByText("About")).toHaveClass("text-muted");
  });
});

describe("rainbow", () => {
  it("lists the eight pencil colours", () => {
    expect(rainbow).toHaveLength(8);
    expect(rainbow[0]).toBe("coral");
  });
});

describe("Container", () => {
  it("lets a caller narrow the max width", () => {
    const { container } = render(<Container className='max-w-3xl'>x</Container>);
    expect(container.firstChild).toHaveClass("max-w-3xl");
    expect(container.firstChild).not.toHaveClass("max-w-[1200px]");
  });
});
