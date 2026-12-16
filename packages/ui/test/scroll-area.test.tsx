import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ScrollArea } from "../src/components/scroll-area";

describe("ScrollArea", () => {
  test("renders viewport content and passes props through", () => {
    render(
      <ScrollArea className="h-48" data-testid="root">
        <ScrollArea.Viewport aria-label="Tags" role="region">
          <ScrollArea.Content className="p-3">
            <p>Tag 1</p>
            <p>Tag 2</p>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      </ScrollArea>,
    );
    const root = screen.getByTestId("root");
    expect(root.className).toContain("h-48");
    expect(root.className).toContain("overflow-hidden");
    const viewport = screen.getByRole("region", { name: "Tags" });
    expect(viewport.className).toContain("overflow-auto");
    expect(viewport.textContent).toContain("Tag 2");
  });

  test("scrollbar orientation switches the track shape", () => {
    const { container } = render(
      <ScrollArea>
        <ScrollArea.Scrollbar orientation="horizontal" data-testid="h" />
        <ScrollArea.ScrollBar data-testid="v" />
      </ScrollArea>,
    );
    expect(screen.getByTestId("h").className).toContain("h-1.5");
    expect(screen.getByTestId("v").className).toContain("w-1.5");
    expect(container.querySelectorAll("[data-testid]").length).toBe(2);
  });

  test("a viewport given tabIndex is reachable by keyboard for scrolling", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <ScrollArea>
        <ScrollArea.Viewport tabIndex={0} aria-label="Log" role="region">
          <ScrollArea.Content>Long log</ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea>,
    );
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("region", { name: "Log" }),
    );
  });

  test.skip("scrolling the viewport moves the thumb", () => {
    // happy-dom has no layout, so scroll sizes are always 0; the thumb is also static.
  });
});
