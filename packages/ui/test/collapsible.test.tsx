import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Collapsible } from "../src/components/collapsible";

function Example(props: React.ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible {...props}>
      <Collapsible.Trigger>Details</Collapsible.Trigger>
      <Collapsible.Content>Hidden details</Collapsible.Content>
    </Collapsible>
  );
}

const trigger = () => screen.getByRole("button", { name: "Details" });

describe("Collapsible", () => {
  test("expands and collapses on click, wiring aria-controls", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
    const panel = document.getElementById(
      trigger().getAttribute("aria-controls")!,
    );
    expect(panel?.textContent).toBe("Hidden details");

    await user.click(trigger());
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
    await user.click(trigger());
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
  });

  test("toggles from the keyboard", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example defaultOpen />);
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
    await user.tab();
    await user.keyboard("{Enter}");
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
  });

  test("controlled open reports through onOpenChange and onExpandedChange", async () => {
    const onOpenChange = mock((_v: boolean) => {});
    const onExpandedChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [open, setOpen] = React.useState(false);
      return (
        <Example
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
          onExpandedChange={onExpandedChange}
        />
      );
    }
    render(<Controlled />);
    await user.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(onExpandedChange).toHaveBeenCalledWith(true);
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
  });

  test("a closed panel takes no space of its own", () => {
    render(
      <Collapsible>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Content className="p-4">
          Hidden details
        </Collapsible.Content>
      </Collapsible>,
    );
    const panel = document.getElementById(
      trigger().getAttribute("aria-controls")!,
    )!;
    expect(panel.classList.contains("grid")).toBe(false);
    expect(panel.classList.contains("p-4")).toBe(false);
    expect(screen.getByText("Hidden details").classList.contains("p-4")).toBe(
      true,
    );
  });

  test("a closed one inside an open one looks closed", () => {
    render(
      <Collapsible defaultOpen>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Content>
          <Collapsible>
            <Collapsible.Trigger>More</Collapsible.Trigger>
            <Collapsible.Content>Nested</Collapsible.Content>
          </Collapsible>
        </Collapsible.Content>
      </Collapsible>,
    );
    const more = screen.getByRole("button", { name: "More" });
    const panel = document.getElementById(more.getAttribute("aria-controls")!)!;
    const chevron = (button: HTMLElement) => button.querySelector("svg")!;
    expect(chevron(trigger()).classList.contains("rotate-180")).toBe(true);
    expect(chevron(more).getAttribute("class")).not.toContain("rotate-180");
    expect(panel.className).not.toContain("opacity-100");
  });

  test("disabled cannot be toggled", async () => {
    const onOpenChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(<Example disabled onOpenChange={onOpenChange} />);
    await user.click(trigger());
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
  });
});
