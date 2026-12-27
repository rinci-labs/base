import { afterEach, describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Sidebar } from "../src/components/sidebar";

function Icon() {
  return <svg aria-hidden="true" />;
}

function App(props: React.ComponentProps<typeof Sidebar.Provider>) {
  return (
    <Sidebar.Provider contained {...props}>
      <Sidebar>
        <Sidebar.Content>
          <Sidebar.MenuItem>
            <Sidebar.MenuButton isActive>
              <Icon />
              <span>Overview</span>
            </Sidebar.MenuButton>
          </Sidebar.MenuItem>
          <Sidebar.MenuItem>
            <Sidebar.MenuButton>
              <Icon />
              <span>Team</span>
            </Sidebar.MenuButton>
            <Sidebar.MenuSub isOpen={false}>
              <a href="/members">Members</a>
            </Sidebar.MenuSub>
          </Sidebar.MenuItem>
        </Sidebar.Content>
      </Sidebar>
      <main>
        <Sidebar.Trigger />
      </main>
    </Sidebar.Provider>
  );
}

function mockMobile() {
  window.matchMedia = ((query: string) => ({
    matches: true,
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}

const originalMatchMedia = window.matchMedia;
afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

describe("Sidebar", () => {
  test("the trigger collapses and expands the sidebar", async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);
    const trigger = screen.getByRole("button", { name: "Toggle sidebar" });
    const panel = document.getElementById(
      trigger.getAttribute("aria-controls") ?? "",
    );
    expect(panel).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(panel?.className).toContain("w-[var(--sidebar-width)]");

    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(panel?.className).toContain("w-[var(--sidebar-width-icon)]");

    await user.keyboard("{Enter}");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  test("controlled open only changes through onOpenChange", async () => {
    const user = userEvent.setup({ delay: null });
    const onOpenChange = mock((_open: boolean) => {});
    render(<App open onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Toggle sidebar" });

    await user.click(trigger);

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  test("collapsed menu buttons keep their accessible names", () => {
    render(<App defaultOpen={false} />);
    expect(screen.getByRole("button", { name: "Overview" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Team" })).toBeTruthy();
    // Submenus are not rendered while collapsed.
    expect(screen.queryByText("Members")).toBeNull();
  });

  test("a submenu toggle reports aria-expanded; leaf items do not", async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);
    const team = screen.getByRole("button", { name: "Team" });
    const overview = screen.getByRole("button", { name: "Overview" });

    expect(overview.hasAttribute("aria-expanded")).toBe(false);
    expect(overview.querySelector(".lucide-chevron-right")).toBeNull();
    expect(team.getAttribute("aria-expanded")).toBe("false");
    const sub = document.getElementById(
      team.getAttribute("aria-controls") ?? "",
    );
    expect(sub?.textContent).toContain("Members");

    // Closed: hidden and out of the tab order.
    expect(screen.queryByRole("link", { name: "Members" })).toBeNull();
    await user.tab();
    await user.tab();
    await user.tab();
    expect(document.activeElement?.textContent).not.toBe("Members");

    await user.click(team);
    expect(team.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "Members" })).toBeTruthy();
  });

  test("keyboard toggles a submenu", async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);
    await user.tab();
    await user.tab();
    const team = screen.getByRole("button", { name: "Team" });
    expect(document.activeElement).toBe(team);

    await user.keyboard("{Enter}");
    expect(team.getAttribute("aria-expanded")).toBe("true");
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "Members" }),
    );
  });

  test("on mobile a press outside the sheet closes it", async () => {
    mockMobile();
    const user = userEvent.setup({ delay: null });
    render(<App contained={false} defaultOpen={false} />);
    await user.click(screen.getByRole("button", { name: "Toggle sidebar" }));
    const dialog = screen.getByRole("dialog", { name: "Navigation Sidebar" });
    // The sheet shows labels even when the desktop rail is collapsed.
    expect(dialog.querySelector(".sr-only")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Overview" }));
    expect(screen.queryByRole("dialog")).toBeTruthy();

    // The backdrop is the element around the modal panel.
    await user.click(dialog.parentElement?.parentElement as HTMLElement);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("a contained sidebar stays inline on mobile and still collapses", async () => {
    mockMobile();
    const user = userEvent.setup({ delay: null });
    render(<App />);
    expect(screen.getByRole("button", { name: "Overview" })).toBeTruthy();
    const trigger = screen.getByRole("button", { name: "Toggle sidebar" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("on mobile the trigger opens a modal dialog that Escape closes", async () => {
    mockMobile();
    const user = userEvent.setup({ delay: null });
    render(<App contained={false} />);
    const trigger = screen.getByRole("button", { name: "Toggle sidebar" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Navigation Sidebar" });
    expect(dialog.textContent).toContain("Overview");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
