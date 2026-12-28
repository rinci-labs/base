import { describe, expect, mock, test } from "bun:test";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Menubar } from "../src/components/menubar";

function expectFocused(el: Element) {
  const active = document.activeElement;
  const tag = (node: Element | null) =>
    node
      ? `<${node.tagName.toLowerCase()}>${node.textContent?.slice(0, 40)}`
      : "null";
  if (active !== el)
    throw new Error(`focus is on ${tag(active)}, expected ${tag(el)}`);
}

function App({ onSave = () => {} }: { onSave?: () => void }) {
  return (
    <Menubar>
      <Menubar.Menu label="File">
        <Menubar.Item>New file</Menubar.Item>
        <Menubar.Separator />
        <Menubar.Item onAction={onSave}>Save</Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="Edit">
        <Menubar.Item>Undo</Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="Help" disabled>
        <Menubar.Item>Docs</Menubar.Item>
      </Menubar.Menu>
    </Menubar>
  );
}

const top = (name: string) => screen.getByRole("menuitem", { name });

describe("Menubar", () => {
  test("exposes a menubar of top-level menu items", () => {
    render(<App />);
    const bar = screen.getByRole("menubar");
    const items = within(bar).getAllByRole("menuitem");
    expect(items.map((i) => i.textContent)).toEqual(["File", "Edit", "Help"]);
    expect(top("File").getAttribute("aria-haspopup")).toBe("true");
    expect(top("File").getAttribute("aria-expanded")).toBe("false");
  });

  test("clicking a menu opens it and an item's onAction fires", async () => {
    const onSave = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(<App onSave={onSave} />);

    await user.click(top("File"));
    expect(top("File").getAttribute("aria-expanded")).toBe("true");
    const menu = screen.getByRole("menu");
    await user.click(within(menu).getByRole("menuitem", { name: "Save" }));
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  test("ArrowLeft/ArrowRight move between top-level menus and wrap", async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    await user.tab();
    expectFocused(top("File"));
    await user.keyboard("{ArrowRight}");
    expectFocused(top("Edit"));
    // Wrapping skips the disabled "Help" menu instead of stopping at it.
    await user.keyboard("{ArrowRight}");
    expectFocused(top("File"));
    await user.keyboard("{ArrowLeft}");
    expectFocused(top("Edit"));
    await user.keyboard("{ArrowLeft}");
    expectFocused(top("File"));
    await user.keyboard("{Enter}");
    expect(screen.getByRole("menu")).toBeTruthy();
    await user.keyboard("{Escape}");
    expectFocused(top("File"));
  });

  test("a disabled menu cannot be opened", async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);
    const help = top("Help");
    expect(help.getAttribute("aria-disabled")).toBe("true");
    await user.click(help);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  test("variant changes the container chrome", () => {
    const { rerender } = render(
      <Menubar data-testid="bar">
        <Menubar.Menu label="A">
          <Menubar.Item>One</Menubar.Item>
        </Menubar.Menu>
      </Menubar>,
    );
    expect(screen.getByTestId("bar").className).toContain("border");
    rerender(
      <Menubar data-testid="bar" variant="plain">
        <Menubar.Menu label="A">
          <Menubar.Item>One</Menubar.Item>
        </Menubar.Menu>
      </Menubar>,
    );
    expect(screen.getByTestId("bar").className).not.toContain("border");
  });
});

describe("Menubar open menu", () => {
  test("the trigger of the open menu is marked", async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);
    const file = top("File");
    expect(file.hasAttribute("data-popup-open")).toBe(false);

    await user.click(file);
    expect(file.hasAttribute("data-popup-open")).toBe(true);

    await user.keyboard("{Escape}");
    expect(file.hasAttribute("data-popup-open")).toBe(false);
  });

  test("arrows inside an open menu switch to the next enabled menu", async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);
    const file = top("File");
    const edit = top("Edit");

    await user.click(file);
    expect(screen.getByRole("menuitem", { name: "Save" })).toBeTruthy();

    await user.keyboard("{ArrowRight}");
    expect(await screen.findByRole("menuitem", { name: "Undo" })).toBeTruthy();
    expect(screen.queryByRole("menuitem", { name: "Save" })).toBeNull();
    expect(edit.getAttribute("aria-expanded")).toBe("true");
    expect(file.getAttribute("aria-expanded")).toBe("false");

    // "Help" is disabled, so the next menu is "File" again.
    await user.keyboard("{ArrowRight}");
    expect(await screen.findByRole("menuitem", { name: "Save" })).toBeTruthy();

    await user.keyboard("{ArrowLeft}");
    expect(await screen.findByRole("menuitem", { name: "Undo" })).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    await waitFor(() => expectFocused(edit));
  });
});
