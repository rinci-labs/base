import { describe, expect, mock, test } from "bun:test";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Command } from "../src/components/command";

function Palette({
  onSelect = () => {},
}: {
  onSelect?: (value: string) => void;
}) {
  return (
    <Command label="Commands">
      <Command.Input placeholder="Search..." />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>
        <Command.Group heading="Navigation">
          <Command.Item onSelect={onSelect}>Dashboard</Command.Item>
          <Command.Item onSelect={onSelect} disabled>
            Documents
          </Command.Item>
          <Command.Item onSelect={onSelect}>Calendar</Command.Item>
        </Command.Group>
        <Command.Separator />
        <Command.Group heading="Settings">
          <Command.Item onSelect={onSelect}>
            Profile
            <Command.Shortcut>⌘P</Command.Shortcut>
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command>
  );
}

const selected = () =>
  screen
    .getAllByRole("option")
    .find((o) => o.getAttribute("aria-selected") === "true")?.textContent;

describe("Command", () => {
  test("renders a combobox input with a listbox of grouped options", () => {
    render(<Palette />);
    expect(screen.getByRole("combobox")).toBeTruthy();
    expect(screen.getByRole("listbox")).toBeTruthy();
    expect(screen.getAllByRole("option")).toHaveLength(4);
    expect(screen.getByText("Navigation")).toBeTruthy();
    expect(screen.getByText("⌘P")).toBeTruthy();
  });

  test("typing filters the options and shows Empty when nothing matches", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Palette />);
    const input = screen.getByRole("combobox");
    await user.type(input, "cal");
    await waitFor(() =>
      expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual([
        "Calendar",
      ]),
    );
    expect(screen.queryByText("No results found.")).toBeNull();

    await user.type(input, "zzz");
    await waitFor(() =>
      expect(screen.queryAllByRole("option")).toHaveLength(0),
    );
    expect(screen.getByText("No results found.")).toBeTruthy();
  });

  test("arrow keys move the selection, skipping disabled items, and Enter selects", async () => {
    const onSelect = mock((_value: string) => {});
    const user = userEvent.setup({ delay: null });
    render(<Palette onSelect={onSelect} />);
    await user.click(screen.getByRole("combobox"));
    expect(selected()).toBe("Dashboard");

    await user.keyboard("{ArrowDown}");
    expect(selected()).toBe("Calendar");
    expect(
      screen.getByRole("combobox").getAttribute("aria-activedescendant"),
    ).toBe(screen.getByRole("option", { name: "Calendar" }).id);

    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0]![0]).toBe("Calendar");
  });

  test("clicking an item selects it; a disabled item does nothing", async () => {
    const onSelect = mock((_value: string) => {});
    const user = userEvent.setup({ delay: null });
    render(<Palette onSelect={onSelect} />);
    const documents = screen.getByRole("option", { name: "Documents" });
    expect(documents.getAttribute("aria-disabled")).toBe("true");
    await user.click(documents);
    expect(onSelect).not.toHaveBeenCalled();

    await user.click(screen.getByRole("option", { name: /Profile/ }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  test("Command.Dialog renders the palette in a labelled dialog", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [open, setOpen] = React.useState(true);
      return (
        <Command.Dialog
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
        >
          <Command.Input placeholder="Type a command" />
          <Command.List>
            <Command.Item>Search</Command.Item>
          </Command.List>
        </Command.Dialog>
      );
    }
    render(<Controlled />);
    expect(
      screen.getByRole("dialog", { name: "Command palette" }),
    ).toBeTruthy();
    expect(screen.getByRole("option", { name: "Search" })).toBeTruthy();
    await waitFor(() =>
      expect(document.activeElement === screen.getByRole("combobox")).toBe(
        true,
      ),
    );

    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
    await waitFor(() =>
      expect(screen.queryByRole("dialog") === null).toBe(true),
    );
  });

  test("Tab stays in the input of Command.Dialog", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Command.Dialog open>
        <Command.Input placeholder="Type a command" />
        <Command.List>
          <Command.Item>Search</Command.Item>
        </Command.List>
      </Command.Dialog>,
    );
    const input = screen.getByRole("combobox");
    await waitFor(() => expect(document.activeElement === input).toBe(true));

    await user.tab();
    expect(document.activeElement === input).toBe(true);
  });
});
