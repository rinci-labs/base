import { describe, expect, test } from "bun:test";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../src/components/button";
import { Tooltip } from "../src/components/tooltip";

describe("Tooltip", () => {
  test("shows on keyboard focus and links to the trigger", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button aria-label="Copy">C</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>Copy to clipboard</Tooltip.Content>
      </Tooltip>,
    );
    expect(screen.queryByRole("tooltip")).toBeNull();

    await user.tab();

    const tip = await screen.findByRole("tooltip");
    expect(tip.textContent).toBe("Copy to clipboard");
    expect(
      screen
        .getByRole("button", { name: "Copy" })
        .getAttribute("aria-describedby"),
    ).toBe(tip.id);
  });

  test("Escape closes it", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button>Save</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>Save the file</Tooltip.Content>
      </Tooltip>,
    );
    await user.tab();
    await screen.findByRole("tooltip");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  test("opens on hover after the provider delay", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Tooltip.Provider delayDuration={10}>
        <Tooltip>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content side="bottom">Hello</Tooltip.Content>
        </Tooltip>
      </Tooltip.Provider>,
    );
    // React Aria opens on hover only when the interaction modality is
    // "pointer"; a mouse press elsewhere sets it.
    await user.pointer({ keys: "[MouseLeft]", target: document.body });
    await user.hover(screen.getByRole("button", { name: "Hover me" }));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 30));
    });
    expect(screen.getByRole("tooltip").textContent).toBe("Hello");
  });

  test("a plain (non-asChild) trigger renders a button that opens the tooltip", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Tooltip>
        <Tooltip.Trigger>Info</Tooltip.Trigger>
        <Tooltip.Content>More details</Tooltip.Content>
      </Tooltip>,
    );
    await user.tab();
    expect(document.activeElement?.textContent).toBe("Info");
    expect((await screen.findByRole("tooltip")).textContent).toBe(
      "More details",
    );
  });

  test("renders nothing without both a trigger and content", () => {
    const { container } = render(
      <Tooltip>
        <Tooltip.Content>Orphan</Tooltip.Content>
      </Tooltip>,
    );
    expect(container.innerHTML).toBe("");
  });
});

describe("Tooltip trigger and alignment", () => {
  test("opens for a native element passed asChild", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Tooltip>
        <Tooltip.Trigger asChild>
          <button type="button">Copy</button>
        </Tooltip.Trigger>
        <Tooltip.Content>Copy to clipboard</Tooltip.Content>
      </Tooltip>,
    );

    await user.tab();

    const tip = await screen.findByRole("tooltip");
    expect(
      screen
        .getByRole("button", { name: "Copy" })
        .getAttribute("aria-describedby"),
    ).toBe(tip.id);
  });

  test("align lines the tooltip up with an edge of the trigger", async () => {
    const original = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "offsetWidth",
    );
    const root = document.documentElement;
    // happy-dom has no layout: a 1000px page and a 50px wide tooltip.
    Object.defineProperty(root, "clientWidth", {
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
      configurable: true,
      get(this: HTMLElement) {
        return this.getAttribute("role") === "tooltip" ? 50 : 0;
      },
    });
    try {
      const lefts: string[] = [];
      for (const align of ["start", "center", "end"] as const) {
        const user = userEvent.setup({ delay: null });
        const { unmount } = render(
          <Tooltip>
            <Tooltip.Trigger asChild>
              <Button>Save</Button>
            </Tooltip.Trigger>
            <Tooltip.Content align={align}>Save the file</Tooltip.Content>
          </Tooltip>,
        );
        screen.getByRole("button", { name: "Save" }).getBoundingClientRect =
          () => new DOMRect(100, 100, 200, 20);
        await user.tab();
        lefts.push((await screen.findByRole("tooltip")).style.left);
        unmount();
      }
      expect(lefts).toEqual(["100px", "175px", "250px"]);
    } finally {
      Reflect.deleteProperty(root, "clientWidth");
      if (original) {
        Object.defineProperty(HTMLElement.prototype, "offsetWidth", original);
      } else {
        Reflect.deleteProperty(HTMLElement.prototype, "offsetWidth");
      }
    }
  });
});
