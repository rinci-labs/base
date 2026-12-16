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
