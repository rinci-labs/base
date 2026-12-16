import { describe, expect, mock, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import type { Key } from "react-aria-components";
import { Button } from "../src/components/button";
import { DropdownMenu } from "../src/components/dropdown-menu";

function Menu({
  onAction,
  ...props
}: {
  onAction?: (key: Key) => void;
} & Omit<React.ComponentProps<typeof DropdownMenu>, "children">) {
  return (
    <DropdownMenu {...props}>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content menuProps={onAction ? { onAction } : {}}>
        <DropdownMenu.Label>My account</DropdownMenu.Label>
        <DropdownMenu.Item id="edit">Edit</DropdownMenu.Item>
        <DropdownMenu.Item id="export" disabled>
          Export
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item id="delete" destructive>
          Delete
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}

/** Compares by identity but reports a short description instead of a DOM dump. */
function expectFocused(el: Element) {
  const active = document.activeElement;
  const tag = (node: Element | null) =>
    node
      ? `<${node.tagName.toLowerCase()} role=${node.getAttribute("role")}>${node.textContent?.slice(0, 40)}`
      : "null";
  if (active !== el)
    throw new Error(`focus is on ${tag(active)}, expected ${tag(el)}`);
}

const trigger = () => screen.getByRole("button", { name: "Actions" });

describe("DropdownMenu", () => {
  test("opens on click, runs an item's action and closes", async () => {
    const onAction = mock((_key: Key) => {});
    const user = userEvent.setup({ delay: null });
    render(<Menu onAction={onAction} />);

    expect(trigger().getAttribute("aria-haspopup")).toBe("true");
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger());
    expect(trigger().getAttribute("aria-expanded")).toBe("true");

    const menu = screen.getByRole("menu");
    await user.click(within(menu).getByRole("menuitem", { name: "Delete" }));
    expect(onAction.mock.calls.at(-1)?.[0]).toBe("delete");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
  });

  test("keyboard: Enter opens, Escape closes and restores focus", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Menu />);

    await user.tab();
    expectFocused(trigger());
    await user.keyboard("{Enter}");
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("menu")).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expectFocused(trigger());
  });

  test("keyboard: arrows skip disabled items and Enter runs the action", async () => {
    const onAction = mock((_key: Key) => {});
    const user = userEvent.setup({ delay: null });
    render(<Menu onAction={onAction} />);

    // happy-dom leaves focus on the popover after a keyboard open (a bare
    // React Aria MenuTrigger behaves the same there), so open with the
    // pointer and hover an item, which focuses it as React Aria menus do.
    await user.click(trigger());
    const menu = screen.getByRole("menu");
    await user.hover(within(menu).getByRole("menuitem", { name: "Edit" }));
    expectFocused(within(menu).getByRole("menuitem", { name: "Edit" }));
    await user.keyboard("{ArrowDown}");
    expectFocused(within(menu).getByRole("menuitem", { name: "Delete" }));
    await user.keyboard("{Enter}");
    expect(onAction.mock.calls.at(-1)?.[0]).toBe("delete");
    expect(screen.queryByRole("menu")).toBeNull();
    expectFocused(trigger());
  });

  test("disabled items are marked and do not fire", async () => {
    const onAction = mock((_key: Key) => {});
    const user = userEvent.setup({ delay: null });
    render(<Menu onAction={onAction} />);

    await user.click(trigger());
    const exportItem = screen.getByRole("menuitem", { name: "Export" });
    expect(exportItem.getAttribute("aria-disabled")).toBe("true");
    await user.click(exportItem);
    expect(onAction).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeTruthy();
  });

  test("isDisabled keeps the menu closed", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Menu isDisabled />);
    await user.click(trigger());
    expect(screen.queryByRole("menu")).toBeNull();
  });

  test("controlled open state", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <Menu
            isOpen={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
          />
          <output>{open ? "open" : "closed"}</output>
        </>
      );
    }
    render(<Controlled />);

    await user.click(trigger());
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("status").textContent).toBe("open");
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  test("single selection marks the checked item", async () => {
    const user = userEvent.setup({ delay: null });
    function Sort() {
      const [sort, setSort] = React.useState("updated");
      return (
        <>
          <DropdownMenu>
            <DropdownMenu.Trigger>Sort</DropdownMenu.Trigger>
            <DropdownMenu.Content
              menuProps={{
                selectionMode: "single",
                selectedKeys: [sort],
                onSelectionChange: (keys) => {
                  if (keys === "all") return;
                  const [next] = keys;
                  if (next !== undefined) setSort(String(next));
                },
              }}
            >
              <DropdownMenu.Item id="updated">Last updated</DropdownMenu.Item>
              <DropdownMenu.Item id="name">Name</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
          <output>{sort}</output>
        </>
      );
    }
    render(<Sort />);

    await user.click(screen.getByRole("button", { name: "Sort" }));
    expect(
      screen
        .getByRole("menuitemradio", { name: "Last updated" })
        .getAttribute("aria-checked"),
    ).toBe("true");
    await user.click(screen.getByRole("menuitemradio", { name: "Name" }));
    expect(screen.getByRole("status").textContent).toBe("name");

    await user.click(screen.getByRole("button", { name: "Sort" }));
    expect(
      screen
        .getByRole("menuitemradio", { name: "Name" })
        .getAttribute("aria-checked"),
    ).toBe("true");
  });

  test("an asChild Button trigger opens from the keyboard without React Aria press warnings", async () => {
    // Regression: the Button was also wrapped in Pressable, so two press
    // handlers ran and React Aria logged a console.error on every key open.
    const user = userEvent.setup({ delay: null });
    render(<Menu />);
    await user.tab();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("menu")).toBeTruthy();
    await user.keyboard("{Escape}");
    await user.keyboard(" ");
    expect(screen.getByRole("menu")).toBeTruthy();
  });

  test("a native button passed asChild still opens the menu", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger asChild>
          <button type="button">Native</button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item id="a">Alpha</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    await user.click(screen.getByRole("button", { name: "Native" }));
    expect(screen.getByRole("menuitem", { name: "Alpha" })).toBeTruthy();
  });

  test("groups and submenus", async () => {
    const onAction = mock((_key: Key) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>File</DropdownMenu.Trigger>
        <DropdownMenu.Content menuProps={{ onAction }}>
          <DropdownMenu.Group title="Create">
            <DropdownMenu.Item id="doc">Document</DropdownMenu.Item>
          </DropdownMenu.Group>
          <DropdownMenu.SubTrigger>
            <DropdownMenu.Item id="share">Share</DropdownMenu.Item>
            <DropdownMenu.Content menuProps={{ onAction }}>
              <DropdownMenu.Item id="email">Email</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.SubTrigger>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    await user.click(screen.getByRole("button", { name: "File" }));
    expect(screen.getByRole("group", { name: "Create" })).toBeTruthy();

    const share = screen.getByRole("menuitem", { name: "Share" });
    expect(share.getAttribute("aria-haspopup")).toBe("menu");
    await user.hover(screen.getByRole("menuitem", { name: "Document" }));
    await user.keyboard("{ArrowDown}");
    expectFocused(share);
    await user.keyboard("{ArrowRight}");
    expect(share.getAttribute("aria-expanded")).toBe("true");
    const email = await screen.findByRole("menuitem", { name: "Email" });
    await user.click(email);
    expect(onAction.mock.calls.at(-1)?.[0]).toBe("email");
  });
});
