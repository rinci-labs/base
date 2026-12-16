import { describe, expect, mock, test } from "bun:test";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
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
});
