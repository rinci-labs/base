import { afterEach, describe, expect, mock, test } from "bun:test";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Button } from "../src/components/button";
import { Modal, useModal } from "../src/components/modal";

/** Overlays leave after their exit motion. */
const waitForExit = () =>
  act(() => new Promise<void>((resolve) => setTimeout(resolve, 450)));

function Confirm(props: Omit<React.ComponentProps<typeof Modal>, "children">) {
  return (
    <Modal {...props}>
      <Modal.Trigger asChild>
        <Button variant="outline">Open modal</Button>
      </Modal.Trigger>
      <Modal.Content>
        <Modal.Header>
          <Modal.Title>Delete account</Modal.Title>
          <Modal.Description>This cannot be undone.</Modal.Description>
        </Modal.Header>
        <Modal.Body>Body text</Modal.Body>
        <Modal.Footer>
          <Modal.Close asChild>
            <Button variant="outline">Cancel</Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}

const description = (dialog: HTMLElement) =>
  document.getElementById(dialog.getAttribute("aria-describedby") ?? "")
    ?.textContent;

describe("Modal (desktop dialog)", () => {
  test("opens from the trigger as a dialog named by its title and description", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Confirm />);

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    const dialog = screen.getByRole("dialog", { name: "Delete account" });
    expect(description(dialog)).toBe("This cannot be undone.");
    expect(within(dialog).getByText("Body text")).toBeTruthy();
    // With a header, the close button sits in the header row.
    expect(
      within(dialog).getAllByRole("button", { name: "Close" }),
    ).toHaveLength(1);
  });

  test("Modal.Close, the header close button and Escape dismiss it", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Confirm />);
    const open = () =>
      user.click(screen.getByRole("button", { name: "Open modal" }));

    await open();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();

    await open();
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();

    await open();
    await user.keyboard("{Escape}");
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("controlled open state", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <Confirm
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
          />
          <button type="button" onClick={() => setOpen(true)}>
            External
          </button>
        </>
      );
    }
    render(<Controlled />);

    await user.click(screen.getByRole("button", { name: "External" }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("shorthand props and views switch with useModal, resetting after close", async () => {
    const onViewChange = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    function Home() {
      const { setView } = useModal();
      return (
        <Modal.NavButton onClick={() => setView("details")}>
          Show details
        </Modal.NavButton>
      );
    }
    function Details() {
      return <p>Details view</p>;
    }
    render(
      <Modal
        trigger={<Button>Settings</Button>}
        title="Settings"
        description="Manage your account"
        views={{ default: Home, details: Details }}
        onViewChange={onViewChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Settings" }));
    const dialog = screen.getByRole("dialog", { name: "Settings" });
    expect(description(dialog)).toBe("Manage your account");
    await user.click(
      within(dialog).getByRole("button", { name: "Show details" }),
    );
    expect(screen.getByText("Details view")).toBeTruthy();
    expect(onViewChange).toHaveBeenLastCalledWith("details");

    await user.keyboard("{Escape}");
    await waitForExit();
    expect(onViewChange).toHaveBeenLastCalledWith("default");
    await user.click(screen.getByRole("button", { name: "Settings" }));
    expect(screen.getByRole("button", { name: "Show details" })).toBeTruthy();
  });
});

describe("Modal (mobile drawer)", () => {
  const originalMatchMedia = window.matchMedia;
  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  test("renders as a labelled drawer on small screens", async () => {
    window.matchMedia = ((query: string) => ({
      matches: query === "(max-width: 768px)",
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;
    const user = userEvent.setup({ delay: null });
    render(<Confirm />);

    const trigger = screen.getByRole("button", { name: "Open modal" });
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Delete account" });
    expect(dialog.getAttribute("data-slot")).toBe("drawer-dialog");
    expect(description(dialog)).toBe("This cannot be undone.");

    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitForExit();
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
