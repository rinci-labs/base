import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Key } from "react-aria-components";
import * as React from "react";
import { Toggle, ToggleGroup } from "../src/components/toggle";

function pressed(name: string) {
  return screen.getByRole("button", { name }).getAttribute("aria-pressed");
}

describe("Toggle", () => {
  test("toggles aria-pressed on click and Enter (uncontrolled)", async () => {
    const onChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(<Toggle onChange={onChange}>Bold</Toggle>);

    expect(pressed("Bold")).toBe("false");
    await user.click(screen.getByRole("button", { name: "Bold" }));
    expect(pressed("Bold")).toBe("true");
    await user.keyboard("{Enter}");
    expect(pressed("Bold")).toBe("false");
    expect(onChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  test("controlled isSelected only changes when the parent updates", async () => {
    const onChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Toggle isSelected={false} onChange={onChange}>
        Italic
      </Toggle>,
    );
    await user.click(screen.getByRole("button", { name: "Italic" }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(pressed("Italic")).toBe("false");
  });

  test("disabled does not toggle", async () => {
    const onChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Toggle isDisabled onChange={onChange}>
        Bold
      </Toggle>,
    );
    await user.click(screen.getByRole("button", { name: "Bold" }));
    expect(onChange).not.toHaveBeenCalled();
    expect(pressed("Bold")).toBe("false");
  });
});

describe("ToggleGroup", () => {
  test("single selection moves with clicks", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <ToggleGroup aria-label="Align" defaultSelectedKeys={["left"]}>
        <ToggleGroup.Item id="left">Left</ToggleGroup.Item>
        <ToggleGroup.Item id="center">Center</ToggleGroup.Item>
      </ToggleGroup>,
    );
    expect(screen.getByRole("radiogroup", { name: "Align" })).toBeTruthy();
    expect(
      screen.getByRole("radio", { name: "Left" }).getAttribute("aria-checked"),
    ).toBe("true");

    await user.click(screen.getByRole("radio", { name: "Center" }));

    expect(
      screen
        .getByRole("radio", { name: "Center" })
        .getAttribute("aria-checked"),
    ).toBe("true");
    expect(
      screen.getByRole("radio", { name: "Left" }).getAttribute("aria-checked"),
    ).toBe("false");
  });

  test("arrow keys move focus between items", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <ToggleGroup aria-label="Align" selectionMode="multiple">
        <ToggleGroup.Item id="b">Bold</ToggleGroup.Item>
        <ToggleGroup.Item id="i">Italic</ToggleGroup.Item>
      </ToggleGroup>,
    );
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Bold" }),
    );
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Italic" }),
    );
    await user.keyboard(" ");
    expect(pressed("Italic")).toBe("true");
    expect(pressed("Bold")).toBe("false");
  });

  test("controlled multiple selection reports keys", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [keys, setKeys] = React.useState<Set<Key>>(new Set(["b"]));
      return (
        <>
          <ToggleGroup
            aria-label="Format"
            selectionMode="multiple"
            selectedKeys={keys}
            onSelectionChange={(next) => setKeys(new Set(next))}
          >
            <ToggleGroup.Item id="b">Bold</ToggleGroup.Item>
            <ToggleGroup.Item id="i">Italic</ToggleGroup.Item>
          </ToggleGroup>
          <output>{[...keys].sort().join(",")}</output>
        </>
      );
    }
    render(<Controlled />);
    await user.click(screen.getByRole("button", { name: "Italic" }));
    expect(screen.getByRole("status").textContent).toBe("b,i");
    await user.click(screen.getByRole("button", { name: "Bold" }));
    expect(screen.getByRole("status").textContent).toBe("i");
  });

  test("a disabled group disables every item", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <ToggleGroup aria-label="Format" selectionMode="multiple" isDisabled>
        <ToggleGroup.Item id="b">Bold</ToggleGroup.Item>
      </ToggleGroup>,
    );
    await user.click(screen.getByRole("button", { name: "Bold" }));
    expect(pressed("Bold")).toBe("false");
    expect(
      screen.getByRole("button", { name: "Bold" }).hasAttribute("disabled"),
    ).toBe(true);
  });
});
