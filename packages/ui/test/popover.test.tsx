import { describe, expect, mock, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { DropdownMenu } from "../src/components/dropdown-menu";
import { Popover } from "../src/components/popover";

function Basic(props: React.ComponentProps<typeof Popover>) {
  return (
    <>
      <Popover {...props}>
        <Popover.Trigger>Open details</Popover.Trigger>
        <Popover.Content aria-label="Details">
          <p>Popover body</p>
          <Popover.Close>Done</Popover.Close>
        </Popover.Content>
      </Popover>
      <button type="button">Outside</button>
    </>
  );
}

describe("Popover", () => {
  test("opens on trigger click and reflects aria-expanded", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Basic />);
    const trigger = screen.getByRole("button", { name: "Open details" });
    expect(screen.queryByText("Popover body")).toBeNull();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.click(trigger);

    expect(screen.getByText("Popover body")).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  test("Popover.Close and Escape close it", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Basic />);
    const trigger = screen.getByRole("button", { name: "Open details" });

    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.queryByText("Popover body")).toBeNull();

    await user.click(trigger);
    expect(screen.getByText("Popover body")).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Popover body")).toBeNull();
  });

  test("keyboard opens it, moves focus in, and Escape returns focus", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Basic />);
    const trigger = screen.getByRole("button", { name: "Open details" });

    await user.tab();
    expect(document.activeElement).toBe(trigger);
    await user.keyboard("{Enter}");

    // The content is a labelled dialog and takes focus, so it is reachable.
    const dialog = screen.getByRole("dialog", { name: "Details" });
    expect(dialog.contains(document.activeElement)).toBe(true);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Done" }),
    );

    await user.keyboard("{Escape}");
    expect(screen.queryByText("Popover body")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  test("without an aria-label the dialog is labelled by its trigger", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Popover>
        <Popover.Trigger>Profile</Popover.Trigger>
        <Popover.Content>
          <p>Profile body</p>
        </Popover.Content>
      </Popover>,
    );
    await user.click(screen.getByRole("button", { name: "Profile" }));
    expect(screen.getByRole("dialog", { name: "Profile" })).toBeTruthy();
  });

  test("a non-modal popover closes on an outside press", async () => {
    const user = userEvent.setup({ delay: null });
    const onOpenChange = mock((_open: boolean) => {});
    render(<Basic defaultOpen onOpenChange={onOpenChange} />);
    expect(screen.getByText("Popover body")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Outside" }));

    expect(screen.queryByText("Popover body")).toBeNull();
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  test("controlled open only changes through onOpenChange", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <Basic open={open} onOpenChange={setOpen} />
          <output>{String(open)}</output>
        </>
      );
    }
    render(<Controlled />);

    await user.click(screen.getByRole("button", { name: "Open details" }));
    expect(screen.getByRole("status").textContent).toBe("true");
    expect(screen.getByText("Popover body")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.getByRole("status").textContent).toBe("false");

    // Fixed open state without a handler stays open.
    render(
      <Popover open>
        <Popover.Trigger>Pinned</Popover.Trigger>
        <Popover.Content aria-label="Pinned">
          <p>Pinned body</p>
        </Popover.Content>
      </Popover>,
    );
    await user.keyboard("{Escape}");
    expect(screen.getByText("Pinned body")).toBeTruthy();
  });

  test("asChild trigger uses the given element", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Popover>
        <Popover.Trigger asChild>
          <button type="button" className="custom">
            Custom trigger
          </button>
        </Popover.Trigger>
        <Popover.Content aria-label="Custom">
          <p>Custom body</p>
        </Popover.Content>
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: "Custom trigger" });
    expect(trigger.className).toBe("custom");

    await user.click(trigger);
    expect(screen.getByText("Custom body")).toBeTruthy();
  });
});

describe("Popover with overlays inside", () => {
  test("a menu item runs its action and the popover stays open", async () => {
    const user = userEvent.setup({ delay: null });
    const onAction = mock(() => {});
    render(
      <Popover>
        <Popover.Trigger>Open details</Popover.Trigger>
        <Popover.Content aria-label="Details">
          <p>Popover body</p>
          <DropdownMenu>
            <DropdownMenu.Trigger>Actions</DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item onAction={onAction}>Archive</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
        </Popover.Content>
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open details" }));
    await user.click(screen.getByRole("button", { name: "Actions" }));
    await user.click(screen.getByRole("menuitem", { name: "Archive" }));

    expect(onAction).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).toBeNull();
    expect(screen.getByText("Popover body")).toBeTruthy();
  });

  test("pressing in a nested popover keeps the parent; pressing outside closes both", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Popover>
          <Popover.Trigger>Open details</Popover.Trigger>
          <Popover.Content aria-label="Details">
            <p>Parent body</p>
            <Popover>
              <Popover.Trigger>More</Popover.Trigger>
              <Popover.Content aria-label="More">
                <p>Nested body</p>
              </Popover.Content>
            </Popover>
          </Popover.Content>
        </Popover>
        <button type="button">Outside</button>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Open details" }));
    await user.click(screen.getByRole("button", { name: "More" }));
    await user.click(screen.getByText("Nested body"));
    expect(screen.getByText("Nested body")).toBeTruthy();
    expect(screen.getByText("Parent body")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Outside" }));
    expect(screen.queryByText("Nested body")).toBeNull();
    expect(screen.queryByText("Parent body")).toBeNull();
  });

  test("a press below the end of the page, on <html>, closes it", () => {
    render(<Basic defaultOpen />);
    fireEvent.pointerDown(document.documentElement);
    expect(screen.queryByText("Popover body")).toBeNull();
  });
});
