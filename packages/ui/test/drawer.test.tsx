import { afterEach, describe, expect, mock, spyOn, test } from "bun:test";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { renderToString } from "react-dom/server";
import { Button } from "../src/components/button";
import { Drawer } from "../src/components/drawer";

function expectFocused(el: Element) {
  const active = document.activeElement;
  const tag = (node: Element | null) =>
    node
      ? `<${node.tagName.toLowerCase()}>${node.textContent?.slice(0, 40)}`
      : "null";
  if (active !== el)
    throw new Error(`focus is on ${tag(active)}, expected ${tag(el)}`);
}

/** The drawer unmounts after its exit motion (~380ms). */
const waitForExit = () =>
  act(() => new Promise<void>((resolve) => setTimeout(resolve, 450)));

function Sheet(props: Omit<React.ComponentProps<typeof Drawer>, "children">) {
  return (
    <Drawer {...props}>
      <Drawer.Trigger asChild>
        <Button variant="outline">Open actions</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Actions</Drawer.Title>
          <Drawer.Description>Choose an action.</Drawer.Description>
        </Drawer.Header>
        <button type="button">Favourite</button>
        <Drawer.Footer>
          <Drawer.Close asChild>
            <Button variant="outline">Cancel</Button>
          </Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}

const trigger = () => screen.getByRole("button", { name: "Open actions" });

describe("Drawer", () => {
  test("the trigger opens a labelled modal dialog and reports its state", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Sheet />);

    expect(trigger().getAttribute("aria-haspopup")).toBe("dialog");
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger());

    const dialog = screen.getByRole("dialog", { name: "Actions" });
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(
      document.getElementById(dialog.getAttribute("aria-describedby") ?? "")
        ?.textContent,
    ).toBe("Choose an action.");
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
  });

  test("moves focus inside, traps Tab, and Escape closes and restores focus", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Sheet />);

    await user.click(trigger());
    const dialog = screen.getByRole("dialog");
    const favourite = within(dialog).getByRole("button", { name: "Favourite" });
    const cancel = within(dialog).getByRole("button", { name: "Cancel" });
    await waitFor(() => expectFocused(favourite));

    await user.tab();
    expectFocused(cancel);
    await user.tab();
    expectFocused(favourite);
    await user.tab({ shift: true });
    expectFocused(cancel);

    await user.keyboard("{Escape}");
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();
    expectFocused(trigger());
  });

  test("Drawer.Close and the backdrop dismiss it", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Sheet />);

    await user.click(trigger());
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();

    await user.click(trigger());
    const backdrop = document.querySelector<HTMLElement>(
      '[data-slot="drawer-backdrop"]',
    );
    await user.click(backdrop!);
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("controlled open state", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [open, setOpen] = React.useState(true);
      return (
        <Sheet
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
        />
      );
    }
    render(<Controlled />);

    expect(screen.getByRole("dialog")).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("isDismissable={false} and isKeyboardDismissDisabled keep it open", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Drawer defaultOpen>
        <Drawer.Content
          isDismissable={false}
          isKeyboardDismissDisabled
          aria-label="Locked"
        >
          <button type="button">Inside</button>
        </Drawer.Content>
      </Drawer>,
    );

    await user.keyboard("{Escape}");
    await user.click(
      document.querySelector<HTMLElement>('[data-slot="drawer-backdrop"]')!,
    );
    await waitForExit();
    expect(screen.getByRole("dialog", { name: "Locked" })).toBeTruthy();
  });

  test.skip("dragging the handle dismisses the sheet", () => {
    // Needs real layout (offsetHeight) and pointer capture, which happy-dom lacks.
  });

  test("an open drawer renders nothing on the server", () => {
    expect(
      renderToString(
        <Drawer defaultOpen>
          <Drawer.Content aria-label="Bare">Body</Drawer.Content>
          <Drawer.Portal>Portalled</Drawer.Portal>
        </Drawer>,
      ),
    ).toBe("");
  });

  test("Tab skips a disabled last button", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Drawer defaultOpen>
          <Drawer.Content aria-label="Edit">
            <button type="button">Cancel</button>
            <button type="button" disabled>
              Save
            </button>
          </Drawer.Content>
        </Drawer>
        <button type="button">Behind</button>
      </>,
    );
    const cancel = screen.getByRole("button", { name: "Cancel" });
    await waitFor(() => expectFocused(cancel));

    await user.tab();
    expectFocused(cancel);
  });

  test("Escape closes only the drawer on top", async () => {
    const onOuterChange = mock((_open: boolean) => {});
    const onInnerChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Drawer defaultOpen onOpenChange={onOuterChange}>
        <Drawer.Content aria-label="Outer">
          <Drawer defaultOpen onOpenChange={onInnerChange}>
            <Drawer.Content aria-label="Inner">Sure?</Drawer.Content>
          </Drawer>
        </Drawer.Content>
      </Drawer>,
    );

    await user.keyboard("{Escape}");
    expect(onInnerChange).toHaveBeenCalledWith(false);
    expect(onOuterChange).not.toHaveBeenCalled();
  });

  test("leaves focus where the app moved it while closing", async () => {
    const user = userEvent.setup({ delay: null });
    function Picker() {
      const [open, setOpen] = React.useState(false);
      const amountRef = React.useRef<HTMLInputElement>(null);
      return (
        <>
          <input ref={amountRef} aria-label="Amount" />
          <Drawer open={open} onOpenChange={setOpen}>
            <Drawer.Trigger>Currency</Drawer.Trigger>
            <Drawer.Content aria-label="Currencies">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  amountRef.current?.focus();
                }}
              >
                Euro
              </button>
            </Drawer.Content>
          </Drawer>
        </>
      );
    }
    render(<Picker />);

    await user.click(screen.getByRole("button", { name: "Currency" }));
    await user.click(screen.getByRole("button", { name: "Euro" }));
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();
    expectFocused(screen.getByRole("textbox", { name: "Amount" }));
  });

  test("changing isKeyboardDismissDisabled keeps focus and takes effect", async () => {
    const user = userEvent.setup({ delay: null });
    const sheet = (isSaving: boolean) => (
      <Drawer>
        <Drawer.Trigger>Edit</Drawer.Trigger>
        <Drawer.Content
          aria-label="Profile"
          isKeyboardDismissDisabled={isSaving}
        >
          <input aria-label="Name" />
        </Drawer.Content>
      </Drawer>
    );
    const { rerender } = render(sheet(false));
    await user.click(screen.getByRole("button", { name: "Edit" }));
    const name = screen.getByRole("textbox", { name: "Name" });
    await waitFor(() => expectFocused(name));

    rerender(sheet(true));
    expectFocused(name);
    await user.keyboard("{Escape}");
    await waitForExit();
    expect(screen.getByRole("dialog")).toBeTruthy();
  });
});

describe("Drawer drag", () => {
  /** Drags the handle through `points`, given as [clientY, ms since the last one]. */
  function drag(start: number, points: Array<[y: number, ms: number]>) {
    const handle = document.querySelector<HTMLElement>(
      '[data-slot="drawer-handle"]',
    )!;
    let now = Date.now();
    const clock = spyOn(Date, "now").mockImplementation(() => now);
    try {
      fireEvent.pointerDown(handle, {
        button: 0,
        pointerId: 1,
        clientY: start,
      });
      let last = start;
      for (const [y, ms] of points) {
        now += ms;
        last = y;
        fireEvent.pointerMove(handle, { pointerId: 1, clientY: y });
      }
      fireEvent.pointerUp(handle, { button: 0, pointerId: 1, clientY: last });
    } finally {
      clock.mockRestore();
    }
  }

  const renderOpen = (onOpenChange: (open: boolean) => void) => {
    render(
      <Drawer open onOpenChange={onOpenChange}>
        <Drawer.Content aria-label="Sheet">Body</Drawer.Content>
      </Drawer>,
    );
    return screen.getByRole("dialog");
  };

  test("a flick down asks to close, a flick up does not", () => {
    const onOpenChange = mock((_open: boolean) => {});
    renderOpen(onOpenChange);

    drag(100, [[40, 20]]);
    expect(onOpenChange).not.toHaveBeenCalled();

    drag(100, [[160, 20]]);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  test("flicking back up cancels a drag down", () => {
    const onOpenChange = mock((_open: boolean) => {});
    renderOpen(onOpenChange);

    drag(100, [
      [300, 400],
      [200, 20],
    ]);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  test("slides back when the parent refuses to close", () => {
    const onOpenChange = mock((_open: boolean) => {});
    const dialog = renderOpen(onOpenChange);

    drag(100, [[200, 20]]);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    fireEvent.transitionEnd(dialog);
    expect(dialog.style.transform).toBe("");
  });

  test("a slow drag up leaves no inline styles behind", () => {
    const dialog = renderOpen(() => {});

    drag(100, [[50, 1000]]);
    expect(dialog.style.transform).toBe("");
    expect(dialog.style.transition).not.toContain("transform");
  });
});

describe("Drawer with reduced motion", () => {
  const originalMatchMedia = window.matchMedia;
  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  test("unmounts at once", async () => {
    window.matchMedia = ((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;
    const user = userEvent.setup({ delay: null });
    render(<Sheet defaultOpen />);

    await user.keyboard("{Escape}");
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 50)));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
