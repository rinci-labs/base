import { afterEach, describe, expect, mock, test } from "bun:test";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { renderToString } from "react-dom/server";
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

  test("custom ids on the title and description still name the dialog", () => {
    render(
      <Modal defaultOpen>
        <Modal.Content>
          <Modal.Title id="custom-title">Name</Modal.Title>
          <Modal.Description id="custom-text">Shown to all.</Modal.Description>
        </Modal.Content>
      </Modal>,
    );
    const dialog = screen.getByRole("dialog", { name: "Name" });
    expect(description(dialog)).toBe("Shown to all.");
  });
});

describe("Modal views", () => {
  function Home() {
    const { setView } = useModal();
    return (
      <Modal.NavButton onClick={() => setView("details")}>
        Show details
      </Modal.NavButton>
    );
  }
  function Details() {
    const { setView } = useModal();
    return (
      <>
        <Modal.ViewHeader title="Details" />
        <Modal.NavButton onClick={() => setView("default")}>
          Back
        </Modal.NavButton>
      </>
    );
  }
  const views = { default: Home, details: Details };

  test("resets when the parent closes it", async () => {
    const user = userEvent.setup({ delay: null });
    function Settings() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Open
          </button>
          <Modal open={open} onOpenChange={setOpen} views={views}>
            <Modal.Content>
              <Modal.Title>Settings</Modal.Title>
              <Modal.ViewContent />
              <button type="button" onClick={() => setOpen(false)}>
                Save
              </button>
            </Modal.Content>
          </Modal>
        </>
      );
    }
    render(<Settings />);

    await user.click(screen.getByRole("button", { name: "Open" }));
    await user.click(screen.getByRole("button", { name: "Show details" }));
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitForExit();
    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("button", { name: "Show details" })).toBeTruthy();
  });

  test("keeps its view when the parent refuses to close", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Modal open onOpenChange={onOpenChange} views={views}>
        <Modal.Content>
          <Modal.Title>Settings</Modal.Title>
          <Modal.ViewContent />
        </Modal.Content>
      </Modal>,
    );

    await user.click(screen.getByRole("button", { name: "Show details" }));
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
    await waitForExit();
    expect(screen.getByRole("button", { name: "Back" })).toBeTruthy();
  });

  test("the modal title keeps naming the dialog when a view's own title leaves", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Modal defaultOpen title="Settings" views={views} />);

    await user.click(screen.getByRole("button", { name: "Show details" }));
    expect(screen.getByRole("dialog", { name: "Settings" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("dialog", { name: "Settings" })).toBeTruthy();
  });
});

describe("Modal (mobile drawer)", () => {
  const originalMatchMedia = window.matchMedia;
  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  test("renders as a labelled drawer on small screens", async () => {
    window.matchMedia = ((query: string) => ({
      matches: query === "(width < 48rem)",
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

  /** Returns a function that turns the device. */
  function mockScreen(isMobile: boolean) {
    const listeners = new Set<(event: Event) => void>();
    window.matchMedia = ((query: string) => ({
      get matches() {
        return query === "(width < 48rem)" && isMobile;
      },
      media: query,
      onchange: null,
      addEventListener(_type: string, listener: (event: Event) => void) {
        listeners.add(listener);
      },
      removeEventListener(_type: string, listener: (event: Event) => void) {
        listeners.delete(listener);
      },
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;
    return (next: boolean) =>
      act(() => {
        isMobile = next;
        for (const listener of listeners) listener(new Event("change"));
      });
  }

  function Rename() {
    return (
      <Modal trigger={<Button>Rename</Button>} title="Rename file">
        <input aria-label="File name" />
      </Modal>
    );
  }

  test("turning the device keeps an open modal and what was typed", async () => {
    const turn = mockScreen(true);
    const user = userEvent.setup({ delay: null });
    render(<Rename />);
    const slot = () => screen.getByRole("dialog").getAttribute("data-slot");

    await user.click(screen.getByRole("button", { name: "Rename" }));
    await user.type(screen.getByLabelText("File name"), "notes");
    turn(false);
    expect(slot()).toBe("drawer-dialog");
    expect(screen.getByLabelText<HTMLInputElement>("File name").value).toBe(
      "notes",
    );

    // The next time it opens, it fits the new width.
    await user.keyboard("{Escape}");
    await waitForExit();
    await user.click(screen.getByRole("button", { name: "Rename" }));
    expect(slot()).toBeNull();
  });

  test("a modal open from the server is a drawer once hydrated on a phone", () => {
    mockScreen(true);
    const modal = (
      <Modal defaultOpen>
        <Modal.Content>
          <Modal.Title>Welcome</Modal.Title>
        </Modal.Content>
      </Modal>
    );
    const container = document.createElement("div");
    document.body.append(container);
    container.innerHTML = renderToString(modal);
    render(modal, { container, hydrate: true });

    expect(
      screen.getByRole("dialog", { name: "Welcome" }).getAttribute("data-slot"),
    ).toBe("drawer-dialog");
  });
});

describe("Modal.Body height", () => {
  const originalObserver = globalThis.ResizeObserver;
  const layout = ["offsetHeight", "offsetWidth", "clientHeight"] as const;
  const original = layout.map(
    (key) =>
      [
        key,
        Object.getOwnPropertyDescriptor(HTMLElement.prototype, key) ??
          Object.getOwnPropertyDescriptor(Element.prototype, key),
      ] as const,
  );
  let callbacks = new Set<() => void>();

  afterEach(() => {
    globalThis.ResizeObserver = originalObserver;
    for (const [key, descriptor] of original) {
      Reflect.deleteProperty(HTMLElement.prototype, key);
      if (descriptor)
        Object.defineProperty(
          key === "clientHeight" ? Element.prototype : HTMLElement.prototype,
          key,
          descriptor,
        );
    }
  });

  /** A panel that is `max` high at most, with a scrollbar that takes 15px. */
  async function openWith(content: { height: number; max: number }) {
    callbacks = new Set();
    globalThis.ResizeObserver = class {
      callback: () => void;
      constructor(callback: () => void) {
        this.callback = callback;
      }
      observe() {
        callbacks.add(this.callback);
      }
      unobserve() {}
      disconnect() {
        callbacks.delete(this.callback);
      }
    } as unknown as typeof ResizeObserver;

    const body = (node: HTMLElement) =>
      node.closest<HTMLElement>('[data-slot="modal-body"]');
    const hasScrollbar = (node: HTMLElement) =>
      content.height > content.max &&
      Boolean(body(node)?.classList.contains("overflow-y-auto"));
    const define = (key: string, get: (node: HTMLElement) => number) =>
      Object.defineProperty(HTMLElement.prototype, key, {
        configurable: true,
        get(this: HTMLElement) {
          return body(this) ? get(this) : 0;
        },
      });
    // one line more once the scrollbar makes the text narrower
    define(
      "offsetHeight",
      (node) => content.height + (hasScrollbar(node) ? 1 : 0),
    );
    define("offsetWidth", (node) => (hasScrollbar(node) ? 485 : 500));
    define("clientHeight", (node) => {
      const set = Number.parseFloat(body(node)?.style.height ?? "");
      return Math.min(content.max, set || content.height);
    });

    const user = userEvent.setup({ delay: null });
    render(<Confirm />);
    await user.click(screen.getByRole("button", { name: "Open modal" }));
    await wait(400);
    const node = document.querySelector<HTMLElement>(
      '[data-slot="modal-body"]',
    )!;
    return {
      node,
      resize: () => act(async () => callbacks.forEach((run) => run())),
    };
  }

  const wait = (ms: number) =>
    act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

  test("its own scrollbar never locks scrolling again", async () => {
    const content = { height: 300, max: 600 };
    const { node, resize } = await openWith(content);

    content.height = 987;
    await resize();
    expect(node.classList.contains("overflow-y-hidden")).toBe(true);
    await wait(650);
    expect(node.classList.contains("overflow-y-auto")).toBe(true);

    // the scrollbar is back, the text is narrower and one line higher
    await resize();
    expect(node.style.height).toBe("988px");
    expect(node.classList.contains("overflow-y-auto")).toBe(true);
  });

  test("stays scrollable while content beyond the max height grows", async () => {
    const content = { height: 987, max: 600 };
    const { node, resize } = await openWith(content);
    await resize();

    content.height = 1200;
    await resize();
    expect(node.style.height).toBe("1201px");
    expect(node.classList.contains("overflow-y-auto")).toBe(true);
  });

  test("a one pixel change does not hide the scrollbar", async () => {
    const content = { height: 300, max: 600 };
    const { node, resize } = await openWith(content);

    content.height = 301;
    await resize();
    expect(node.style.height).toBe("301px");
    expect(node.classList.contains("overflow-y-auto")).toBe(true);
  });
});
