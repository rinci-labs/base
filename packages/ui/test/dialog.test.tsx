import { afterEach, describe, expect, mock, test } from "bun:test";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { renderToString } from "react-dom/server";
import { Button } from "../src/components/button";
import { Dialog } from "../src/components/dialog";
import { DropdownMenu } from "../src/components/dropdown-menu";
import { Popover } from "../src/components/popover";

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

const wait = (ms: number) =>
  act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

/** Long enough for the exit motion and the unmount after it. */
const waitForExit = () => wait(400);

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

  test("an open dialog renders nothing on the server", () => {
    expect(
      renderToString(
        <Dialog defaultOpen>
          <Dialog.Content aria-label="Bare">Body</Dialog.Content>
          <Dialog.Portal>Portalled</Dialog.Portal>
        </Dialog>,
      ),
    ).toBe("");
  });
});

describe("Dialog focus", () => {
  test("Tab skips a disabled last button and hidden inputs", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Dialog defaultOpen>
          <Dialog.Content hideClose aria-label="Edit">
            <input type="hidden" name="id" value="1" />
            <button type="button" disabled>
              Back
            </button>
            <button type="button">Cancel</button>
            <button type="button" disabled>
              Save
            </button>
          </Dialog.Content>
        </Dialog>
        <button type="button">Behind</button>
      </>,
    );
    const cancel = screen.getByRole("button", { name: "Cancel" });
    await waitFor(() => expect(document.activeElement === cancel).toBe(true));

    await user.tab();
    expect(document.activeElement === cancel).toBe(true);
    await user.tab({ shift: true });
    expect(document.activeElement === cancel).toBe(true);
  });

  test("Shift+Tab from the panel itself stays inside", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <button type="button">Behind</button>
        <Dialog defaultOpen>
          <Dialog.Content hideClose aria-label="Edit">
            <button type="button">First</button>
            <button type="button">Last</button>
          </Dialog.Content>
        </Dialog>
      </>,
    );
    const dialog = screen.getByRole("dialog");
    await waitFor(() =>
      expect(dialog.contains(document.activeElement)).toBe(true),
    );

    act(() => dialog.focus());
    await user.tab({ shift: true });
    expect(
      document.activeElement === screen.getByRole("button", { name: "Last" }),
    ).toBe(true);
  });

  test("Tab stays on the panel when nothing in it takes focus", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <button type="button">Behind</button>
        <Dialog defaultOpen>
          <Dialog.Content hideClose aria-label="Working">
            Please wait
          </Dialog.Content>
        </Dialog>
      </>,
    );
    const dialog = screen.getByRole("dialog");
    await waitFor(() => expect(document.activeElement === dialog).toBe(true));

    await user.tab();
    expect(document.activeElement === dialog).toBe(true);
  });

  test("closing one dialog while opening another leaves focus in the new one", async () => {
    const user = userEvent.setup({ delay: null });
    function Steps() {
      const [step, setStep] = React.useState<1 | 2 | null>(null);
      return (
        <>
          <Dialog
            open={step === 1}
            onOpenChange={(open) => setStep(open ? 1 : null)}
          >
            <Dialog.Trigger>Start</Dialog.Trigger>
            <Dialog.Content hideClose aria-label="Step one">
              <button type="button" onClick={() => setStep(2)}>
                Next
              </button>
            </Dialog.Content>
          </Dialog>
          <Dialog open={step === 2} onOpenChange={() => setStep(null)}>
            <Dialog.Content hideClose aria-label="Step two">
              <button type="button">Finish</button>
            </Dialog.Content>
          </Dialog>
        </>
      );
    }
    render(<Steps />);

    await user.click(screen.getByRole("button", { name: "Start" }));
    await user.click(screen.getByRole("button", { name: "Next" }));
    await waitForExit();
    expect(screen.queryByRole("dialog", { name: "Step one" })).toBeNull();
    expect(
      document.activeElement === screen.getByRole("button", { name: "Finish" }),
    ).toBe(true);
  });

  test("returns focus to an external opener past an autoFocus field", async () => {
    const user = userEvent.setup({ delay: null });
    function External() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Rename
          </button>
          <Dialog open={open} onOpenChange={setOpen}>
            <Dialog.Content aria-label="Rename file">
              <input autoFocus aria-label="File name" />
            </Dialog.Content>
          </Dialog>
        </>
      );
    }
    render(<External />);
    const opener = screen.getByRole("button", { name: "Rename" });

    await user.click(opener);
    expect(
      document.activeElement ===
        screen.getByRole("textbox", { name: "File name" }),
    ).toBe(true);
    await user.keyboard("{Escape}");
    await waitForExit();
    expect(document.activeElement === opener).toBe(true);
  });
});

describe("Dialog layers", () => {
  test("Escape closes only the dialog on top", async () => {
    const onOuterChange = mock((_open: boolean) => {});
    const onInnerChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Dialog defaultOpen onOpenChange={onOuterChange}>
        <Dialog.Content aria-label="Outer">
          <Dialog defaultOpen onOpenChange={onInnerChange}>
            <Dialog.Content aria-label="Inner">Sure?</Dialog.Content>
          </Dialog>
        </Dialog.Content>
      </Dialog>,
    );
    expect(screen.getByRole("dialog", { name: "Inner" })).toBeTruthy();

    await user.keyboard("{Escape}");
    expect(onInnerChange).toHaveBeenCalledWith(false);
    expect(onOuterChange).not.toHaveBeenCalled();

    await user.keyboard("{Escape}");
    expect(onOuterChange).toHaveBeenCalledWith(false);
  });

  test("Escape that something inside already handled does not close it", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Dialog defaultOpen onOpenChange={onOpenChange}>
        <Dialog.Content aria-label="Edit">
          <input
            autoFocus
            aria-label="Search"
            onKeyDown={(event) => event.preventDefault()}
          />
        </Dialog.Content>
      </Dialog>,
    );

    await user.keyboard("{Escape}");
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  test("a menu in a dialog closes on a press elsewhere in the dialog", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Dialog defaultOpen>
        <Dialog.Content aria-label="Edit">
          <p>Dialog text</p>
          <DropdownMenu>
            <DropdownMenu.Trigger asChild>
              <Button>Actions</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item id="copy">Copy</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
        </Dialog.Content>
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Actions" }));
    expect(screen.getByRole("menu")).toBeTruthy();
    await user.click(screen.getByText("Dialog text"));
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  test("a dialog opened from a popover does not close the popover", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Popover>
        <Popover.Trigger>Open details</Popover.Trigger>
        <Popover.Content aria-label="Details">
          <p>Popover body</p>
          <Dialog>
            <Dialog.Trigger>Edit</Dialog.Trigger>
            <Dialog.Content aria-label="Edit details">
              <input aria-label="Name" />
            </Dialog.Content>
          </Dialog>
        </Popover.Content>
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open details" }));
    await user.click(screen.getByRole("button", { name: "Edit" }));
    await wait(100);
    expect(screen.getByText("Popover body")).toBeTruthy();
    expect(document.activeElement === screen.getByLabelText("Name")).toBe(true);
  });
});

describe("Dialog page", () => {
  const originalMatchMedia = window.matchMedia;
  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    Reflect.deleteProperty(document.documentElement, "clientWidth");
  });

  test("keeps the space of the scrollbar while the page cannot scroll", async () => {
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      get: () => window.innerWidth - 15,
    });
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    const { style } = document.documentElement;

    await user.click(openButton());
    expect(style.getPropertyValue("overflow")).toBe("hidden");
    expect(style.getPropertyValue("scrollbar-gutter")).toBe("stable");

    await user.keyboard("{Escape}");
    await waitForExit();
    expect(style.getPropertyValue("overflow")).toBe("");
    expect(style.getPropertyValue("scrollbar-gutter")).toBe("");
  });

  test("unmounts at once with reduced motion", async () => {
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
    render(<Example defaultOpen />);

    await user.keyboard("{Escape}");
    await wait(50);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
