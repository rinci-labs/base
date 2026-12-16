import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../src/components/button";
import { Toggle } from "../src/components/toggle";
import { Toolbar } from "../src/components/toolbar";

function Example({ orientation }: { orientation?: "horizontal" | "vertical" }) {
  return (
    <Toolbar
      aria-label="Text formatting"
      {...(orientation ? { orientation } : {})}
    >
      <Toolbar.Group aria-label="Style">
        <Toggle>Bold</Toggle>
        <Toggle>Italic</Toggle>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Button>Undo</Button>
    </Toolbar>
  );
}

/** Text of the focused element; comparing nodes prints the whole DOM on failure. */
function focused() {
  return document.activeElement?.textContent ?? null;
}

describe("Toolbar", () => {
  test("renders a labelled toolbar with groups and a separator", () => {
    render(<Example />);
    const toolbar = screen.getByRole("toolbar", { name: "Text formatting" });
    expect(toolbar.getAttribute("aria-orientation")).toBe("horizontal");
    expect(screen.getByRole("group", { name: "Style" })).toBeTruthy();
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe(
      "vertical",
    );
  });

  test("ArrowRight moves focus across groups and Tab leaves the toolbar", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Example />
        <button type="button">Outside</button>
      </>,
    );
    await user.tab();
    expect(focused()).toBe("Bold");
    await user.keyboard("{ArrowRight}");
    expect(focused()).toBe("Italic");
    await user.keyboard("{ArrowRight}");
    expect(focused()).toBe("Undo");
    await user.tab();
    expect(focused()).toBe("Outside");
  });

  test("vertical toolbars move focus with ArrowDown", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example orientation="vertical" />);
    expect(
      screen
        .getByRole("toolbar", { name: "Text formatting" })
        .getAttribute("aria-orientation"),
    ).toBe("vertical");
    await user.tab();
    await user.keyboard("{ArrowDown}");
    expect(focused()).toBe("Italic");
  });

  // happy-dom's TreeWalker.previousNode() returns the parent instead of the
  // previous sibling, so React Aria's focusPrevious() cannot move backwards.
  test.skip("ArrowLeft moves focus backwards", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    await user.tab();
    await user.keyboard("{ArrowRight}{ArrowLeft}");
    expect(focused()).toBe("Bold");
  });

  test("controls inside keep working", async () => {
    const onPress = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Toolbar aria-label="Actions">
        <Button onPress={onPress}>Save</Button>
        <Toggle>Pin</Toggle>
      </Toolbar>,
    );
    await user.click(screen.getByRole("button", { name: "Save" }));
    await user.keyboard("{ArrowRight}{Enter}");
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "Pin" }).getAttribute("aria-pressed"),
    ).toBe("true");
  });
});
