import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Empty } from "../src/components/empty";

describe("Empty", () => {
  test("renders title, description and actions, hiding the icon from assistive tech", () => {
    render(
      <Empty variant="dashed" data-testid="empty">
        <Empty.Icon data-testid="icon">
          <svg />
        </Empty.Icon>
        <Empty.Title>No messages</Empty.Title>
        <Empty.Description>Nothing here yet.</Empty.Description>
        <Empty.Actions>
          <button type="button">New message</button>
        </Empty.Actions>
      </Empty>,
    );

    expect(screen.getByText("No messages")).toBeTruthy();
    expect(screen.getByText("Nothing here yet.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "New message" })).toBeTruthy();
    expect(screen.getByTestId("icon").getAttribute("aria-hidden")).toBe("true");
  });

  test("applies variant and size classes and keeps className", () => {
    render(
      <Empty
        variant="bordered"
        size="lg"
        className="custom"
        data-testid="empty"
      >
        <Empty.Title>Empty</Empty.Title>
      </Empty>,
    );
    const root = screen.getByTestId("empty");
    expect(root.className).toContain("border-border");
    expect(root.className).toContain("py-16");
    expect(root.className).toContain("custom");
  });
});
