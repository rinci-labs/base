import { afterEach, describe, expect, mock, test } from "bun:test";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Dialog } from "../src/components/dialog";
import { Drawer } from "../src/components/drawer";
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

  test("onOpenMobileChange is not called just for rendering on desktop", () => {
    const onOpenMobileChange = mock((_open: boolean) => {});
    render(<App contained={false} onOpenMobileChange={onOpenMobileChange} />);
    expect(onOpenMobileChange).not.toHaveBeenCalled();
  });
});

describe("Sidebar.MenuButton asChild", () => {
  test.each([true, false])(
    "renders the link once (expanded: %p)",
    (defaultOpen) => {
      render(
        <Sidebar.Provider contained defaultOpen={defaultOpen}>
          <Sidebar.MenuButton asChild>
            <a href="/home">
              <Icon />
              <span>Home</span>
            </a>
          </Sidebar.MenuButton>
        </Sidebar.Provider>,
      );
      const link = screen.getByRole("link");
      expect(link.getAttribute("href")).toBe("/home");
      expect(link.querySelector("a")).toBeNull();
      expect(link.textContent).toContain("Home");
    },
  );

  test("toggles its submenu, reports it and keeps the child's onClick", async () => {
    const onClick = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Sidebar.Provider contained>
        <Sidebar.MenuItem>
          <Sidebar.MenuButton asChild>
            <button type="button" onClick={onClick}>
              Team
            </button>
          </Sidebar.MenuButton>
          <Sidebar.MenuSub isOpen={false}>
            <a href="/members">Members</a>
          </Sidebar.MenuSub>
        </Sidebar.MenuItem>
      </Sidebar.Provider>,
    );
    const team = screen.getByRole("button", { name: "Team" });
    expect(team.getAttribute("aria-expanded")).toBe("false");
    expect(
      document.getElementById(team.getAttribute("aria-controls") ?? "")
        ?.textContent,
    ).toBe("Members");

    await user.click(team);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(team.getAttribute("aria-expanded")).toBe("true");
  });
});

describe.each([
  ["Dialog", Dialog],
  ["Drawer", Drawer],
] as const)("%s over the mobile sidebar", (_name, Overlay) => {
  function Projects() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [isOpen, setIsOpen] = React.useState(false);
    return (
      <>
        <Sidebar.Provider
          openMobile={isMenuOpen}
          onOpenMobileChange={setIsMenuOpen}
        >
          <Sidebar>
            <button type="button" onClick={() => setIsOpen(true)}>
              Create
            </button>
          </Sidebar>
          <Sidebar.Trigger />
        </Sidebar.Provider>
        <Overlay open={isOpen} onOpenChange={setIsOpen}>
          <Overlay.Content aria-label="New project">
            <input aria-label="Project name" />
            <button type="button" onClick={() => setIsMenuOpen(false)}>
              Close menu
            </button>
          </Overlay.Content>
        </Overlay>
      </>
    );
  }

  const wait = (ms: number) =>
    act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

  async function openBoth() {
    mockMobile();
    const user = userEvent.setup({ delay: null });
    render(<Projects />);
    await user.click(screen.getByRole("button", { name: "Toggle sidebar" }));
    const create = screen.getByRole("button", { name: "Create" });
    await user.click(create);
    return { user, create, name: screen.getByLabelText("Project name") };
  }

  test("can be used, and closes without closing the sidebar", async () => {
    const { user, create, name } = await openBoth();
    await waitFor(() => expect(document.activeElement === name).toBe(true));
    await wait(50);
    expect(name.closest("[inert], [aria-hidden=true]")).toBeNull();
    await user.type(name, "Site");
    expect((name as HTMLInputElement).value).toBe("Site");

    await user.keyboard("{Escape}");
    await wait(50);
    expect(screen.queryByLabelText("Project name")).toBeNull();
    expect(
      screen.getByRole("dialog", { name: "Navigation Sidebar" }),
    ).toBeTruthy();
    expect(document.activeElement === create).toBe(true);
  });

  test("the page scrolls again after the sidebar and then the overlay close", async () => {
    const { user } = await openBoth();
    const { style } = document.documentElement;
    expect(style.overflow).toBe("hidden");

    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(style.overflow).toBe("hidden");
    await user.keyboard("{Escape}");
    await wait(50);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(style.overflow).toBe("");
  });
});
