import { describe, expect, mock, test } from "bun:test";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Select } from "../src/components/select";

function Frameworks(props: React.ComponentProps<typeof Select>) {
  return (
    <Select {...props}>
      <Select.Trigger aria-label="Framework">
        <Select.Value placeholder="Pick a framework" />
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          <Select.Label>JavaScript</Select.Label>
          <Select.Item value="react">React</Select.Item>
          <Select.Item value="vue" disabled>
            Vue
          </Select.Item>
          <Select.Item value="svelte">Svelte</Select.Item>
        </Select.Group>
        <Select.Separator />
        <Select.Item value="next">Next.js</Select.Item>
      </Select.Content>
    </Select>
  );
}

/** The option a screen reader is told about: the focused one, or the active descendant. */
function activeOption(): Element | null {
  const active = document.activeElement;
  if (!active) return null;
  if (active.getAttribute("role") === "option") return active;
  const id = active.getAttribute("aria-activedescendant");
  return id ? document.getElementById(id) : null;
}

describe("Select", () => {
  test("shows the placeholder, then the label of the default value", () => {
    const { unmount } = render(<Frameworks />);
    const trigger = screen.getByRole("button", { name: "Framework" });
    expect(trigger.textContent).toContain("Pick a framework");
    expect(trigger.getAttribute("aria-haspopup")).toBe("listbox");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    unmount();

    render(<Frameworks defaultValue="next" />);
    // The label is registered before the first open.
    expect(
      screen.getByRole("button", { name: "Framework" }).textContent,
    ).toContain("Next.js");
  });

  test("clicking opens the listbox and picking an option selects it", async () => {
    const user = userEvent.setup({ delay: null });
    const onValueChange = mock((_v: string) => {});
    render(<Frameworks onValueChange={onValueChange} />);
    const trigger = screen.getByRole("button", { name: "Framework" });

    await user.click(trigger);
    const listbox = screen.getByRole("listbox");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(trigger.getAttribute("aria-controls")).toBe(listbox.id);

    await user.click(screen.getByRole("option", { name: "Svelte" }));

    expect(onValueChange).toHaveBeenCalledWith("svelte");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(trigger.textContent).toContain("Svelte");
    expect(document.activeElement).toBe(trigger);

    await user.click(trigger);
    expect(
      screen
        .getByRole("option", { name: "Svelte" })
        .getAttribute("aria-selected"),
    ).toBe("true");
  });

  test("keyboard: open with Enter, move with arrows, select with Enter", async () => {
    const user = userEvent.setup({ delay: null });
    const onValueChange = mock((_v: string) => {});
    render(<Frameworks defaultValue="react" onValueChange={onValueChange} />);

    await user.tab();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("listbox")).toBeTruthy();
    // Opens on the selected option.
    expect(activeOption()?.textContent).toBe("React");

    // The disabled Vue option is skipped.
    await user.keyboard("{ArrowDown}");
    expect(activeOption()?.textContent).toBe("Svelte");
    await user.keyboard("{End}");
    expect(activeOption()?.textContent).toBe("Next.js");
    await user.keyboard("{Home}");
    expect(activeOption()?.textContent).toBe("React");
    await user.keyboard("{ArrowDown}{Enter}");

    expect(onValueChange).toHaveBeenLastCalledWith("svelte");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Framework" }),
    );
  });

  test("Escape closes and returns focus; an outside press closes too", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Frameworks />
        <button type="button">Outside</button>
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Framework" });

    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(trigger);

    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Outside" }));
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  test("the closing list is inert until its animation ends; reopening keeps it", async () => {
    const finishers: (() => void)[] = [];
    const proto = HTMLElement.prototype;
    const original = proto.getAnimations;
    proto.getAnimations = () => {
      const { promise, resolve } = Promise.withResolvers<void>();
      finishers.push(resolve);
      return [{ finished: promise } as unknown as Animation];
    };
    try {
      const user = userEvent.setup({ delay: null });
      render(<Frameworks />);
      const trigger = screen.getByRole("button", { name: "Framework" });
      await user.click(trigger);
      const list = screen.getByRole("listbox");

      await user.keyboard("{Escape}");
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
      expect(list.isConnected).toBe(true);
      expect(list.dataset.state).toBe("closed");
      expect(list.hasAttribute("inert")).toBe(true);

      // Opened again before the animation ended: the old close must not win.
      await user.click(trigger);
      await act(async () => finishers.splice(0).forEach((finish) => finish()));
      expect(list.isConnected).toBe(true);
      expect(list.dataset.state).toBe("open");
      expect(list.hasAttribute("inert")).toBe(false);

      await user.keyboard("{Escape}");
      await act(async () => finishers.splice(0).forEach((finish) => finish()));
      expect(list.isConnected).toBe(false);
    } finally {
      proto.getAnimations = original;
    }
  });

  test("Tab closes the list and moves on", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Frameworks />
        <button type="button">Next field</button>
      </>,
    );
    await user.tab();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("listbox")).toBeTruthy();

    await user.tab();

    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Next field" }),
    );
  });

  test("controlled value only changes through onValueChange", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [value, setValue] = React.useState("react");
      return (
        <>
          <Frameworks value={value} onValueChange={setValue} />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);

    await user.click(screen.getByRole("button", { name: "Framework" }));
    await user.click(screen.getByRole("option", { name: "Next.js" }));
    expect(screen.getByRole("status").textContent).toBe("next");

    render(<Frameworks value="react" />);
    const fixed = screen.getAllByRole("button", { name: "Framework" })[1];
    await user.click(fixed as HTMLElement);
    await user.click(screen.getByRole("option", { name: "Svelte" }));
    expect(fixed?.textContent).toContain("React");
  });

  test("disabled select and disabled options cannot be picked", async () => {
    const user = userEvent.setup({ delay: null });
    const onValueChange = mock((_v: string) => {});
    const { unmount } = render(<Frameworks disabled />);
    const trigger = screen.getByRole("button", { name: "Framework" });
    expect((trigger as HTMLButtonElement).disabled).toBe(true);
    await user.click(trigger);
    expect(screen.queryByRole("listbox")).toBeNull();
    unmount();

    render(<Frameworks onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Framework" }));
    const vue = screen.getByRole("option", { name: "Vue" });
    expect((vue as HTMLButtonElement).disabled).toBe(true);
    await user.click(vue);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  test("error marks the trigger invalid", () => {
    render(
      <Select>
        <Select.Trigger aria-label="Plan" error>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="pro">Pro</Select.Item>
        </Select.Content>
      </Select>,
    );
    expect(
      screen.getByRole("button", { name: "Plan" }).getAttribute("aria-invalid"),
    ).toBe("true");
  });
});

const ZONES = [
  { value: "utc", label: "UTC" },
  { value: "est", label: "Eastern (EST)" },
  { value: "pst", label: "Pacific (PST)" },
  { value: "mst", label: "Mountain (MST)", disabled: true },
];

function Zones({
  initial = "",
  onChange,
}: {
  initial?: string;
  onChange?: (v: string) => void;
}) {
  const [value, setValue] = React.useState(initial);
  return (
    <Select.Searchable
      options={ZONES}
      value={value}
      onChange={(next) => {
        onChange?.(next);
        setValue(next);
      }}
      placeholder="Select timezone"
      searchPlaceholder="Search timezones"
      aria-label="Timezone"
    />
  );
}

describe("Select.Searchable", () => {
  test("opens a search input that filters options by their label", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Zones />);
    const trigger = screen.getByRole("combobox", { name: "Timezone" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.click(trigger);
    const search = await screen.findByRole("combobox", {
      name: "Search timezones",
    });
    expect(document.activeElement).toBe(search);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getAllByRole("option").length).toBe(4);

    await user.type(search, "Pacific");

    const options = screen.getAllByRole("option");
    expect(options.map((o) => o.textContent)).toEqual(["Pacific (PST)"]);
  });

  test("shows the empty state when nothing matches", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Zones />);
    await user.click(screen.getByRole("combobox", { name: "Timezone" }));
    await user.type(
      await screen.findByRole("combobox", { name: "Search timezones" }),
      "zzz",
    );
    expect(screen.queryAllByRole("option").length).toBe(0);
    expect(screen.getByText("No results.")).toBeTruthy();
  });

  test("keyboard: arrows move the active option and Enter selects it", async () => {
    const user = userEvent.setup({ delay: null });
    const onChange = mock((_v: string) => {});
    render(<Zones onChange={onChange} />);
    const trigger = screen.getByRole("combobox", { name: "Timezone" });

    await user.tab();
    await user.keyboard("{Enter}");
    const search = await screen.findByRole("combobox", {
      name: "Search timezones",
    });
    // The input points at a real listbox and active option.
    const listbox = document.getElementById(
      search.getAttribute("aria-controls") ?? "",
    );
    expect(listbox?.getAttribute("role")).toBe("listbox");
    // The trigger's aria-controls points at an element holding that listbox.
    const controlled = document.getElementById(
      trigger.getAttribute("aria-controls") ?? "",
    );
    expect(controlled?.contains(listbox as Node)).toBe(true);
    // cmdk highlights the first option on open.
    expect(
      screen.getByRole("option", { name: "UTC" }).getAttribute("data-selected"),
    ).toBe("true");

    await user.keyboard("{ArrowDown}");
    expect(activeOption()?.textContent).toBe("Eastern (EST)");
    await user.keyboard("{Enter}");

    expect(onChange).toHaveBeenCalledWith("est");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(trigger.textContent).toContain("Eastern (EST)");
  });

  test("picking the selected option again clears it", async () => {
    const user = userEvent.setup({ delay: null });
    const onChange = mock((_v: string) => {});
    render(<Zones initial="utc" onChange={onChange} />);
    const trigger = screen.getByRole("combobox", { name: "Timezone" });
    expect(trigger.textContent).toContain("UTC");

    await user.click(trigger);
    const utc = await screen.findByRole("option", { name: "UTC" });
    expect(utc.getAttribute("aria-selected")).toBe("true");
    await user.click(utc);

    expect(onChange).toHaveBeenCalledWith("");
    expect(trigger.textContent).toContain("Select timezone");
  });

  test("Escape closes and returns focus to the trigger", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Zones />);
    const trigger = screen.getByRole("combobox", { name: "Timezone" });
    await user.click(trigger);
    await screen.findByRole("combobox", { name: "Search timezones" });

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  test("disabled trigger and disabled options cannot be picked", async () => {
    const user = userEvent.setup({ delay: null });
    const onChange = mock((_v: string) => {});
    const { unmount } = render(
      <Select.Searchable options={ZONES} disabled aria-label="x" />,
    );
    await user.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("listbox")).toBeNull();
    unmount();

    render(<Zones onChange={onChange} />);
    await user.click(screen.getByRole("combobox", { name: "Timezone" }));
    const mountain = await screen.findByRole("option", {
      name: "Mountain (MST)",
    });
    expect(mountain.getAttribute("aria-disabled")).toBe("true");
    await user.click(mountain);
    expect(onChange).not.toHaveBeenCalled();
  });
});
