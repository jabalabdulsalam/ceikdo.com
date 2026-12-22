import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Contact from "./Contact.jsx";
import { profile } from "../data/profile.js";

describe("Contact form", () => {
  it("opens WhatsApp with the name and message prefilled", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(
      <MemoryRouter initialEntries={["/en/contact"]}>
        <Contact />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: " Ana " } });
    fireEvent.change(screen.getByLabelText("Tell me about your project"), { target: { value: "Need a shop & blog" } });
    fireEvent.click(screen.getByRole("button", { name: "Send via WhatsApp" }));
    expect(open).toHaveBeenCalledWith(
      `${profile.whatsapp}?text=${encodeURIComponent("Hi, I'm Ana.\n\nNeed a shop & blog")}`,
      "_blank",
      "noopener,noreferrer",
    );
    open.mockRestore();
  });
});
