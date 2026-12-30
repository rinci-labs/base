import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import type { Color } from "react-aria-components";
import { ColorPicker, parseColor } from "../src/components/color-picker";

const SWATCHES = ["#e11d48", "#0ea5e9", "#10b981"];

function Controlled({ onChange }: { onChange?: (c: Color) => void }) {
  const [color, setColor] = React.useState(parseColor("#e11d48"));
  return (
    <ColorPicker
      value={color}
      onChange={(next) => {
        onChange?.(next);
        setColor(next);
      }}
    >
      <ColorPicker.Slider channel="hue" colorSpace="hsb" label="Hue" />
      <ColorPicker.Swatch />
      <ColorPicker.Field label="Hex" />
      <ColorPicker.Swatches aria-label="Presets">
        {SWATCHES.map((value) => (
          <ColorPicker.SwatchItem key={value} color={value} />
        ))}
      </ColorPicker.Swatches>
      <output>{color.toString("hex")}</output>
    </ColorPicker>
  );
}

const hex = () =>
  screen.getByRole("textbox", { name: "Hex" }) as HTMLInputElement;
const shown = () => screen.getByRole("status").textContent;

describe("ColorPicker", () => {
  test("typing a hex value commits on Enter and updates every part", async () => {
    const onChange = mock((_c: Color) => {});
    const user = userEvent.setup({ delay: null });
    render(<Controlled onChange={onChange} />);
    expect(hex().value).toBe("#E11D48");

    await user.clear(hex());
    await user.type(hex(), "#22c55e");
    expect(hex().value.toLowerCase()).toBe("#22c55e");
    await user.keyboard("{Enter}");
    expect(shown()).toBe("#22C55E");
    expect(onChange).toHaveBeenCalled();
  });

  test("an invalid hex reverts on blur", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Controlled />);
    await user.clear(hex());
    await user.type(hex(), "zz");
    await user.tab();
    expect(hex().value).toBe("#E11D48");
    expect(shown()).toBe("#E11D48");
  });

  test("swatches select on click and with arrow keys", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Controlled />);
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(3);
    expect(options[0]!.getAttribute("aria-selected")).toBe("true");

    await user.click(options[1]!);
    expect(shown()).toBe("#0EA5E9");
    expect(options[1]!.getAttribute("aria-selected")).toBe("true");

    // Arrow keys move focus; Enter selects the focused swatch.
    await user.keyboard("{ArrowRight}");
    await user.keyboard("{Enter}");
    expect(shown()).toBe("#10B981");
  });

  test("the hue slider changes with the keyboard", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Controlled />);
    const slider = screen.getByRole("slider", {
      name: "Hue",
    }) as HTMLInputElement;
    const before = Number(slider.value);
    await user.tab();
    expect(document.activeElement === slider).toBe(true);
    await user.keyboard("{ArrowRight}");
    expect(Number(slider.value)).toBe(before + 1);
    expect(shown()).not.toBe("#E11D48");
  });

  test("a swatch paints its colour above the checkerboard", () => {
    render(<ColorPicker.Swatch color="#ff000080" />);
    const swatch = screen.getByRole("img");
    // A background colour would be painted below the checkerboard image.
    expect(swatch.style.backgroundColor).toBe("transparent");
    expect(swatch.style.getPropertyValue("--swatch-color")).toMatch(
      /^rgba\(255, 0, 0/,
    );
    const colour = swatch.className.indexOf(
      "linear-gradient(var(--swatch-color)",
    );
    const checkerboard = swatch.className.indexOf("conic-gradient");
    expect(colour).toBeGreaterThan(-1);
    expect(checkerboard).toBeGreaterThan(colour);
  });

  test("the alpha track does not replace the checkerboard", () => {
    render(
      <ColorPicker defaultValue="#ff0000">
        <ColorPicker.Slider channel="alpha" />
      </ColorPicker>,
    );
    const checkerboard = screen
      .getByRole("slider")
      .closest('[class*="conic-gradient"]');
    expect(checkerboard).toBeTruthy();
    // React Aria sets an inline background on the track, which would win.
    expect(checkerboard?.getAttribute("style")).toBeNull();
  });

  test("uncontrolled defaultValue and a disabled field", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <ColorPicker defaultValue="#0ea5e9">
        <ColorPicker.Field label="Hex" isDisabled />
      </ColorPicker>,
    );
    expect(hex().value).toBe("#0EA5E9");
    expect(hex().disabled).toBe(true);
    await user.type(hex(), "1");
    expect(hex().value).toBe("#0EA5E9");
  });
});

describe("ColorPicker.Trigger", () => {
  test("a typed hex posts with a form the field sits outside of", async () => {
    const onChange = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    const { container } = render(
      <>
        <form id="brand-form" />
        <ColorPicker.Trigger
          aria-label="Brand"
          name="brand"
          form="brand-form"
          onChange={onChange}
        />
      </>,
    );
    const field = screen.getByRole("textbox", {
      name: "Brand",
    }) as HTMLInputElement;

    await user.clear(field);
    await user.type(field, "#22c55e");
    expect(onChange.mock.calls.at(-1)?.[0]).toBe("#22C55E");

    const data = new FormData(container.querySelector("form")!);
    expect(data.get("brand")).toBe("#22C55E");
  });

  test("the swatch opens the picker unless the field is read-only", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <ColorPicker.Trigger aria-label="Open" defaultValue="#ff0000" />
        <ColorPicker.Trigger aria-label="Locked" readOnly />
      </>,
    );

    const locked = screen.getByRole("button", {
      name: "Locked",
    }) as HTMLButtonElement;
    expect(locked.disabled).toBe(true);
    expect(
      (screen.getByRole("textbox", { name: "Locked" }) as HTMLInputElement)
        .readOnly,
    ).toBe(true);

    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(await screen.findByRole("slider", { name: /^Hue/ })).toBeTruthy();
  });
});
