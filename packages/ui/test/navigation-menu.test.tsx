import { describe, expect, test } from "bun:test";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NavigationMenu } from "../src/components/navigation-menu";

/** Waits past HoverCard's open/close delays inside act(). */
const settle = () =>
  act(() => new Promise((resolve) => setTimeout(resolve, 250)));

function Menu() {
  return (
    <>
      <NavigationMenu label="Site">
        <NavigationMenu.Item label="Product">
          <NavigationMenu.List>
            <NavigationMenu.Entry
              href="/components"
              title="Components"
              description="Building blocks"
            />
            <NavigationMenu.Entry href="/blocks" title="Blocks" />
          </NavigationMenu.List>
        </NavigationMenu.Item>
        <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
        <NavigationMenu.Link href="/blog" active>
          Blog
        </NavigationMenu.Link>
      </NavigationMenu>
      <button type="button">After</button>
    </>
  );
}

describe("NavigationMenu", () => {
  test("renders a labelled nav with links and marks the active one", () => {
    render(<Menu />);
    expect(screen.getByRole("navigation", { name: "Site" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Blog" }).getAttribute("aria-current"),
    ).toBe("page");
    expect(
      screen
        .getByRole("link", { name: "Pricing" })
        .hasAttribute("aria-current"),
    ).toBe(false);
  });

  test("hovering a trigger opens its panel and aria-expanded follows", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Menu />);
    const trigger = screen.getByRole("button", { name: "Product" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.hover(trigger);

    expect(
      await screen.findByRole("link", { name: /Components/ }),
    ).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    await user.unhover(trigger);
    await settle();
    expect(screen.queryByText("Components")).toBeNull();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  test("clicking a trigger opens the panel without hover", async () => {
    const user = userEvent.setup({ delay: null, skipHover: true });
    render(<Menu />);
    await user.click(screen.getByRole("button", { name: "Product" }));
    expect(screen.getByRole("link", { name: /Components/ })).toBeTruthy();
  });

  test("keyboard: Enter opens the panel, focuses the first link, Tab walks it", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Menu />);
    const trigger = screen.getByRole("button", { name: "Product" });

    await user.tab();
    expect(document.activeElement).toBe(trigger);
    await user.keyboard("{Enter}");

    const first = await screen.findByRole("link", { name: /Components/ });
    await waitFor(() => expect(document.activeElement).toBe(first));

    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "Blocks" }),
    );

    // Tabbing past the last entry continues after the trigger and closes.
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "Pricing" }),
    );
    await settle();
    expect(screen.queryByText("Components")).toBeNull();
  });

  test("keyboard: Escape closes the panel and returns focus to the trigger", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Menu />);
    const trigger = screen.getByRole("button", { name: "Product" });

    await user.tab();
    await user.keyboard("{ArrowDown}");
    const first = await screen.findByRole("link", { name: /Components/ });
    await waitFor(() => expect(document.activeElement).toBe(first));

    await user.keyboard("{Escape}");

    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    // Focus coming back must not reopen the panel.
    await settle();
    expect(screen.queryByText("Components")).toBeNull();
  });
});
