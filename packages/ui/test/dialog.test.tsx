import { describe, expect, mock, test } from "bun:test";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Dialog } from "../src/components/dialog";

function Example(props: React.ComponentProps<typeof Dialog>) {
  return (
    <Dialog {...props}>
      <Dialog.Trigger>Edit profile</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Profile</Dialog.Title>
          <Dialog.Description>Update your name.</Dialog.Description>
        </Dialog.Header>
        <input aria-label="Name" />
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}

const openButton = () => screen.getByRole("button", { name: "Edit profile" });

async function waitClosed() {
  await waitFor(() => expect(screen.queryByRole("dialog") === null).toBe(true));
}

describe("Dialog", () => {
  test("opens from the trigger as a labelled modal dialog and moves focus in", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    expect(screen.queryByRole("dialog") === null).toBe(true);

    await user.click(openButton());
    const dialog = screen.getByRole("dialog", { name: "Profile" });
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(dialog.getAttribute("aria-describedby")).toBe(
      screen.getByText("Update your name.").id,
    );
    await waitFor(() =>
      expect(dialog.contains(document.activeElement)).toBe(true),
    );
    await waitFor(() => expect(dialog.getAttribute("data-state")).toBe("open"));
  });

  test("Escape closes and focus returns to the trigger", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    await user.click(openButton());
    const dialog = screen.getByRole("dialog");
    await waitFor(() =>
      expect(dialog.contains(document.activeElement)).toBe(true),
    );

    await user.keyboard("{Escape}");
    await waitClosed();
    expect(document.activeElement).toBe(openButton());
  });

  test("the close button, Dialog.Close and the overlay all close it", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);

    await user.click(openButton());
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitClosed();

    await user.click(openButton());
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await waitClosed();

    await user.click(openButton());
    const overlay = screen.getByRole("dialog").previousElementSibling!;
    await user.click(overlay);
    await waitClosed();
  });

  test("clicking inside the panel does not close it", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    await user.click(openButton());
    await user.click(screen.getByText("Update your name."));
    expect(screen.getByRole("dialog")).toBeTruthy();
  });

  test("Tab is trapped inside the dialog", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    await user.click(openButton());
    const dialog = screen.getByRole("dialog");
    const name = screen.getByRole("textbox", { name: "Name" });
    await waitFor(() => expect(document.activeElement === name).toBe(true));

    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Cancel" }),
    );
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Close" }),
    );
    await user.tab();
    expect(document.activeElement).toBe(name);
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Close" }),
    );
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  test("controlled open is driven by the parent through onOpenChange", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [open, setOpen] = React.useState(true);
      return (
        <Example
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
    expect(onOpenChange).toHaveBeenCalledWith(false);
    await waitClosed();
  });

  test("a controlled dialog stays open when the parent ignores the change", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(<Example open onOpenChange={onOpenChange} />);
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("dialog")).toBeTruthy();
  });

  test("hideClose removes the built-in close button", async () => {
    render(
      <Dialog defaultOpen>
        <Dialog.Content hideClose aria-label="Bare">
          Body
        </Dialog.Content>
      </Dialog>,
    );
    expect(screen.getByRole("dialog", { name: "Bare" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });
});
