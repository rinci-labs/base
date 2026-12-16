import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Accordion } from "../src/components/accordion";

function Faq(props: React.ComponentProps<typeof Accordion>) {
  return (
    <Accordion {...props}>
      <Accordion.Item id="shipping">
        <Accordion.Trigger>Shipping</Accordion.Trigger>
        <Accordion.Content>Ships in 3 days.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item id="returns">
        <Accordion.Trigger>Returns</Accordion.Trigger>
        <Accordion.Content>30 day returns.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item id="support" isDisabled>
        <Accordion.Trigger>Support</Accordion.Trigger>
        <Accordion.Content>Email us.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}

const trigger = (name: string) => screen.getByRole("button", { name });

describe("Accordion", () => {
  test("renders triggers as level-3 headings, collapsed by default", () => {
    render(<Faq />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    expect(trigger("Shipping").getAttribute("aria-expanded")).toBe("false");
    const panelId = trigger("Shipping").getAttribute("aria-controls");
    expect(panelId).toBeTruthy();
    expect(document.getElementById(panelId!)?.textContent).toBe(
      "Ships in 3 days.",
    );
  });

  test("clicking a trigger expands it and collapses the open one", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Faq defaultExpandedKeys={["shipping"]} />);
    expect(trigger("Shipping").getAttribute("aria-expanded")).toBe("true");

    await user.click(trigger("Returns"));
    expect(trigger("Returns").getAttribute("aria-expanded")).toBe("true");
    expect(trigger("Shipping").getAttribute("aria-expanded")).toBe("false");
  });

  test("allowsMultipleExpanded keeps several panels open", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Faq allowsMultipleExpanded />);
    await user.click(trigger("Shipping"));
    await user.click(trigger("Returns"));
    expect(trigger("Shipping").getAttribute("aria-expanded")).toBe("true");
    expect(trigger("Returns").getAttribute("aria-expanded")).toBe("true");
  });

  test("toggles with Enter and Space from the keyboard", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Faq />);
    await user.tab();
    expect(document.activeElement).toBe(trigger("Shipping"));
    await user.keyboard("{Enter}");
    expect(trigger("Shipping").getAttribute("aria-expanded")).toBe("true");
    await user.keyboard(" ");
    expect(trigger("Shipping").getAttribute("aria-expanded")).toBe("false");
  });

  test("controlled expandedKeys only change through onExpandedChange", async () => {
    const onExpandedChange = mock((_keys: Set<React.Key>) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Faq expandedKeys={["returns"]} onExpandedChange={onExpandedChange} />,
    );
    await user.click(trigger("Shipping"));
    expect(onExpandedChange).toHaveBeenCalledTimes(1);
    expect([...onExpandedChange.mock.calls[0]![0]]).toEqual(["shipping"]);
    // Parent did not update, so the open item stays as it was.
    expect(trigger("Returns").getAttribute("aria-expanded")).toBe("true");
    expect(trigger("Shipping").getAttribute("aria-expanded")).toBe("false");
  });

  test("a disabled item cannot be expanded", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Faq />);
    const support = trigger("Support");
    expect(support.hasAttribute("disabled")).toBe(true);
    await user.click(support);
    expect(support.getAttribute("aria-expanded")).toBe("false");
  });
});
