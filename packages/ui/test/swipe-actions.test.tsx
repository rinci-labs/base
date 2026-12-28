import {
  afterEach,
  beforeEach,
  describe,
  expect,
  mock,
  spyOn,
  test,
} from "bun:test";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  SwipeActions,
  type SwipeSide,
  useSwipeActions,
} from "../src/components/swipe-actions";
import { mockLayout, mockReducedMotion } from "./_mocks";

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

  test("a disabled row does not run its actions from the keyboard", async () => {
    const user = userEvent.setup({ delay: null });
    const onArchive = mock(() => {});
    render(
      <SwipeActions disabled>
        <SwipeActions.Right>
          <SwipeActions.Action onClick={onArchive}>Archive</SwipeActions.Action>
        </SwipeActions.Right>
        <SwipeActions.Content>Invoice #42</SwipeActions.Content>
      </SwipeActions>,
    );
    await user.tab();
    await user.keyboard("{Enter}");
    expect(onArchive).not.toHaveBeenCalled();
  });
});

describe("SwipeActions gestures", () => {
  let restoreLayout = () => {};
  beforeEach(() => {
    restoreLayout = mockLayout({
      offsetWidth: (node) => (node.dataset.testid === "right" ? 100 : 200),
    });
  });
  afterEach(() => restoreLayout());

  type RootProps = React.ComponentProps<typeof SwipeActions>;
  type ContentProps = React.ComponentProps<typeof SwipeActions.Content>;

  function Swipeable({
    contentProps,
    ...props
  }: RootProps & { contentProps?: ContentProps }) {
    return (
      <SwipeActions {...props}>
        <SwipeActions.Right data-testid="right">
          <SwipeActions.Action>Archive</SwipeActions.Action>
        </SwipeActions.Right>
        <SwipeActions.Content data-testid="content" {...contentProps}>
          <a href="#invoice">Invoice #42</a>
        </SwipeActions.Content>
      </SwipeActions>
    );
  }

  const content = () => screen.getByTestId("content");
  const position = () => content().style.transform.replace(/\s/g, "");
  const pointer = (clientX: number) => ({ pointerId: 1, buttons: 1, clientX });
  const swipe = (distance: number) => {
    fireEvent.pointerDown(content(), pointer(200));
    fireEvent.pointerMove(content(), pointer(200 + distance));
    fireEvent.pointerUp(content(), { pointerId: 1 });
  };
  const wait = (ms: number) =>
    act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

  test("the pointer is captured by a drag, not by a press on a link", () => {
    const capture = spyOn(Element.prototype, "setPointerCapture");
    try {
      render(<Swipeable />);
      const link = screen.getByRole("link", { name: "Invoice #42" });
      fireEvent.pointerDown(link, pointer(200));
      fireEvent.pointerMove(link, pointer(198));
      expect(capture).not.toHaveBeenCalled();
      fireEvent.pointerMove(link, pointer(150));
      expect(capture).toHaveBeenCalledTimes(1);
      fireEvent.pointerUp(content(), { pointerId: 1 });
    } finally {
      capture.mockRestore();
    }
  });

  test("a press released outside the row does not start a drag later", () => {
    render(<Swipeable />);
    fireEvent.pointerDown(content(), pointer(200));
    fireEvent.pointerMove(content(), {
      pointerId: 1,
      buttons: 0,
      clientX: 120,
    });
    expect(position()).toBe("translate(0px,0px)");
  });

  test("a tap while a full swipe leaves does not strand the row", async () => {
    const onFullSwipe = mock((_side: SwipeSide) => {});
    render(<Swipeable fullSwipe onFullSwipe={onFullSwipe} />);
    swipe(-150);
    expect(onFullSwipe).toHaveBeenCalledTimes(1);
    expect(position()).toBe("translate(-200px,0px)");

    fireEvent.pointerDown(content(), pointer(200));
    fireEvent.pointerUp(content(), { pointerId: 1 });
    await wait(400);
    expect(position()).toBe("translate(0px,0px)");

    // The row takes gestures again once it is back.
    swipe(-60);
    expect(position()).toBe("translate(-100px,0px)");
  });

  test("a full swipe fires without any overscroll", () => {
    const onFullSwipe = mock((_side: SwipeSide) => {});
    render(<Swipeable fullSwipe overscroll={0} onFullSwipe={onFullSwipe} />);
    swipe(-150);
    expect(onFullSwipe).toHaveBeenCalledWith("right");
  });

  test("snapping does not animate with reduced motion", () => {
    const restoreMotion = mockReducedMotion();
    try {
      render(<Swipeable />);
      swipe(-60);
      expect(position()).toBe("translate(-100px,0px)");
      expect(content().style.transition).toBe("none");
    } finally {
      restoreMotion();
    }
  });

  test("style and pointer handlers on Content add to its own", () => {
    const onPointerDown = mock(() => {});
    const onOpenChange = mock((_side: SwipeSide) => {});
    render(
      <Swipeable
        onOpenChange={onOpenChange}
        contentProps={{ style: { opacity: 0.5 }, onPointerDown }}
      />,
    );
    expect(content().style.opacity).toBe("0.5");
    expect(content().style.touchAction).toBe("pan-y");

    swipe(-60);
    expect(onPointerDown).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith("right");
  });
});
