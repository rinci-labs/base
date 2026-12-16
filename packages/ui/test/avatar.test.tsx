import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Avatar } from "../src/components/avatar";

describe("Avatar", () => {
  test("renders the image with its alt text", () => {
    render(
      <Avatar>
        <Avatar.Image src="/ada.png" alt="Ada Lovelace" />
      </Avatar>,
    );
    const img = screen.getByRole("img", { name: "Ada Lovelace" });
    expect(img.getAttribute("src")).toBe("/ada.png");
  });

  test("renders fallback initials", () => {
    render(
      <Avatar size="lg" className="ring-2" data-testid="avatar">
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar>,
    );
    expect(screen.getByText("AL")).toBeTruthy();
    const root = screen.getByTestId("avatar");
    expect(root.className).toContain("ring-2");
    expect(root.className).toContain("h-12");
  });
});
