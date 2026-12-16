import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  SwipeActions,
  type SwipeSide,
  useSwipeActions,
} from "../src/components/swipe-actions";

function CloseButton() {
  const { openSide, close } = useSwipeActions();
  return (
    <button type="button" onClick={close}>
      Close ({openSide ?? "none"})
    </button>
  );
}

function Row({
  onOpenChange,
  onArchive,
  closeOnAction,
}: {
  onOpenChange?: (side: SwipeSide) => void;
  onArchive?: () => void;
  closeOnAction?: boolean;
}) {
  return (
    <SwipeActions {...(onOpenChange ? { onOpenChange } : {})}>
      <SwipeActions.Right data-testid="right">
        <SwipeActions.Action
          variant="secondary"
          {...(onArchive ? { onClick: onArchive } : {})}
          {...(closeOnAction !== undefined ? { closeOnAction } : {})}
        >
          Archive
        </SwipeActions.Action>
        <SwipeActions.Action variant="destructive">Delete</SwipeActions.Action>
      </SwipeActions.Right>
      <SwipeActions.Content>
        <p>Invoice #42</p>
        <CloseButton />
      </SwipeActions.Content>
    </SwipeActions>
  );
}

describe("SwipeActions", () => {
  test("renders content with closed, hidden action slots", () => {
    render(<Row />);
    expect(screen.getByText("Invoice #42")).toBeTruthy();
    const slot = screen.getByTestId("right");
    expect(slot.getAttribute("aria-hidden")).toBe("true");
    expect(slot.closest("[data-swipe-open]")).toBeNull();
    // Hidden from the accessibility tree while closed.
    expect(screen.queryByRole("button", { name: "Archive" })).toBeNull();
    expect(screen.getByText("Delete").className).toContain("bg-destructive");
  });

  test("tabbing into a closed slot reveals it, tabbing out hides it again", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Row />);
    const slot = screen.getByTestId("right");

    await user.tab();
    expect(document.activeElement?.textContent).toBe("Archive");
    // Focus never sits on content that is hidden from assistive technology.
    expect(slot.getAttribute("aria-hidden")).toBe("false");
    expect(screen.getByRole("button", { name: "Archive" })).toBeTruthy();

    await user.tab();
    expect(document.activeElement?.textContent).toBe("Delete");
    expect(slot.getAttribute("aria-hidden")).toBe("false");

    await user.tab();
    expect(document.activeElement?.textContent).toContain("Close");
    expect(slot.getAttribute("aria-hidden")).toBe("true");
  });

  test("an action fires its handler and closes the row", async () => {
    const user = userEvent.setup({ delay: null });
    const onArchive = mock(() => {});
    const onOpenChange = mock((_side: SwipeSide) => {});
    render(<Row onArchive={onArchive} onOpenChange={onOpenChange} />);

    await user.click(screen.getByText("Archive"));

    expect(onArchive).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(null);
  });

  test("closeOnAction={false} keeps the row as it is", async () => {
    const user = userEvent.setup({ delay: null });
    const onArchive = mock(() => {});
    const onOpenChange = mock((_side: SwipeSide) => {});
    render(
      <Row
        onArchive={onArchive}
        onOpenChange={onOpenChange}
        closeOnAction={false}
      />,
    );

    await user.click(screen.getByText("Archive"));

    expect(onArchive).toHaveBeenCalledTimes(1);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  test("useSwipeActions exposes the open side and close()", async () => {
    const user = userEvent.setup({ delay: null });
    const onOpenChange = mock((_side: SwipeSide) => {});
    render(<Row onOpenChange={onOpenChange} />);
    const button = screen.getByRole("button", { name: "Close (none)" });

    await user.click(button);
    expect(onOpenChange).toHaveBeenCalledWith(null);

    await user.keyboard("{Enter}");
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });

  test("parts throw outside <SwipeActions>", () => {
    const original = console.error;
    console.error = () => {};
    try {
      expect(() =>
        render(<SwipeActions.Action>Lost</SwipeActions.Action>),
      ).toThrow("Must be used inside <SwipeActions>");
    } finally {
      console.error = original;
    }
  });

  test.skip("swiping past the threshold reveals a side; a full swipe fires onFullSwipe", () => {
    // happy-dom has no layout (slot widths are 0) and no real pointer gestures.
  });

  test.skip("open(side) reveals a slot and un-hides its actions", () => {
    // open() measures the slot's offsetWidth, which is always 0 in happy-dom.
  });
});
