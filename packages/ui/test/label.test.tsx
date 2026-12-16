import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Label } from "../src/components/label";

describe("Label", () => {
  test("names its control and focuses it on click", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Label htmlFor="name">Full name</Label>
        <input id="name" />
      </>,
    );
    const input = screen.getByRole("textbox", { name: "Full name" });
    await user.click(screen.getByText("Full name"));
    expect(document.activeElement).toBe(input);
  });

  test("required adds a hidden asterisk that is not part of the name", () => {
    render(
      <>
        <Label htmlFor="email" required>
          Email
        </Label>
        <input id="email" />
      </>,
    );
    expect(screen.getByText("*").getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("textbox", { name: "Email" })).toBeTruthy();
  });
});
