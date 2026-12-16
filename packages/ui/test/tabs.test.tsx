import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Tabs } from "../src/components/tabs";

function Example(props: React.ComponentProps<typeof Tabs>) {
  return (
    <Tabs {...props}>
      <Tabs.List aria-label="Settings">
        <Tabs.Trigger value="account">Account</Tabs.Trigger>
        <Tabs.Trigger value="password">Password</Tabs.Trigger>
        <Tabs.Trigger value="billing" disabled>
          Billing
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="account">Account panel</Tabs.Content>
      <Tabs.Content value="password">Password panel</Tabs.Content>
      <Tabs.Content value="billing">Billing panel</Tabs.Content>
    </Tabs>
  );
}

function selected(name: string) {
  return screen.getByRole("tab", { name }).getAttribute("aria-selected");
}

describe("Tabs", () => {
  test("renders a tablist with the first tab selected", () => {
    render(<Example />);
    expect(screen.getByRole("tablist", { name: "Settings" })).toBeTruthy();
    expect(selected("Account")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Account panel");
  });

  test("clicking a tab shows its panel", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    await user.click(screen.getByRole("tab", { name: "Password" }));
    expect(selected("Password")).toBe("true");
    expect(selected("Account")).toBe("false");
    const panel = screen.getByRole("tabpanel");
    expect(panel.textContent).toBe("Password panel");
    expect(panel.getAttribute("aria-labelledby")).toBe(
      screen.getByRole("tab", { name: "Password" }).id,
    );
  });

  test("arrow keys move selection and skip disabled tabs", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: "Account" }),
    );
    await user.keyboard("{ArrowRight}");
    expect(selected("Password")).toBe("true");
    await user.keyboard("{ArrowRight}");
    // Billing is disabled, so focus wraps back to Account.
    expect(selected("Account")).toBe("true");
    expect(selected("Billing")).toBe("false");
  });

  test("defaultValue picks the initial tab (uncontrolled)", () => {
    render(<Example defaultValue="password" />);
    expect(selected("Password")).toBe("true");
  });

  test("controlled value and onValueChange", async () => {
    const onValueChange = mock((_k: string | number) => {});
    const user = userEvent.setup({ delay: null });
    const { rerender } = render(
      <Example value="account" onValueChange={onValueChange} />,
    );
    await user.click(screen.getByRole("tab", { name: "Password" }));
    expect(onValueChange).toHaveBeenCalledWith("password");
    expect(selected("Account")).toBe("true");

    rerender(<Example value="password" onValueChange={onValueChange} />);
    expect(selected("Password")).toBe("true");
  });

  test("a disabled tab cannot be selected", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    const billing = screen.getByRole("tab", { name: "Billing" });
    expect(billing.getAttribute("aria-disabled")).toBe("true");
    await user.click(billing);
    expect(selected("Billing")).toBe("false");
  });
});
