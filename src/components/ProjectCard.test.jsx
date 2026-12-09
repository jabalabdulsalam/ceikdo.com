import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectCard from "./ProjectCard.jsx";

const project = {
  slug: "demo",
  title: "Demo Site",
  category: "Company Profile Website",
  period: "2026",
  image: "/x.webp",
  description: "Demo",
  tech: ["React"],
};

describe("ProjectCard", () => {
  it("falls back to a readable letter placeholder when the image fails", () => {
    const { container } = render(<ProjectCard project={project} />);
    fireEvent.error(screen.getByAltText("Screenshot Demo Site"));
    expect(screen.getByText("D").closest(".bg-paper")).not.toBeNull();
    expect(container.querySelector('[class*="mint"], [class*="pulse"]')).toBeNull();
  });
});
