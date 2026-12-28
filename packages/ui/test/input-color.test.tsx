import { describe, expect, mock, test } from "bun:test";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { InputColor } from "../src/components/input-color";

const field = (name = "Colour") =>
  screen.getByRole("textbox", { name }) as HTMLInputElement;

describe("Input.Color", () => {
  test("renders the default value in the requested format", () => {
    render(
      <>
        <InputColor aria-label="Hex" defaultValue="#3b82f6" />
        <InputColor
          aria-label="Rgb"
          format="rgb"
          defaultValue="rgb(16, 185, 129)"
        />
        <InputColor
          aria-label="Hsl"
          format="hsl"
          defaultValue="hsl(43 90% 44%)"
        />
      </>,
    );
    expect(field("Hex").value.toLowerCase()).toBe("#3b82f6");
    expect(field("Rgb").value).toBe("rgb(16, 185, 129)");
    // Space-separated CSS notation is accepted, not thrown on.
    expect(field("Hsl").value).toBe("hsl(43, 90%, 44%)");
  });

  test("typing hex key by key is not reformatted mid-way", async () => {
    // Regression: `#22c` is valid short hex, and the field used to jump to
    // `#2222CC` and append the rest of the typing to it.
    const onChange = mock((_value: string) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputColor
        aria-label="Colour"
        defaultValue="#000000"
        onChange={onChange}
      />,
    );

    await user.clear(field());
    await user.type(field(), "#22c55e");
    expect(field().value).toBe("#22c55e");
    expect(onChange.mock.calls.map(([value]) => value)).toEqual(["#22C55E"]);

    await user.tab();
    expect(field().value).toBe("#22C55E");
  });

  test("short hex is accepted on Enter", async () => {
    const onChange = mock((_value: string) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputColor
        aria-label="Colour"
        defaultValue="#000000"
        onChange={onChange}
      />,
    );

    await user.clear(field());
    await user.type(field(), "#f00");
    expect(field().value).toBe("#f00");
    expect(onChange).not.toHaveBeenCalled();

    await user.keyboard("{Enter}");
    expect(field().value).toBe("#FF0000");
    expect(onChange.mock.calls.at(-1)?.[0]).toBe("#FF0000");
  });

  test("a pasted colour commits and emits in the field's format", async () => {
    const onChange = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    render(<InputColor aria-label="Colour" onChange={onChange} />);

    await user.clear(field());
    await user.paste("#22c55e");

    expect(onChange.mock.calls.at(-1)?.[0].toLowerCase()).toBe("#22c55e");
    expect(field().value.toLowerCase()).toBe("#22c55e");
    expect(field().hasAttribute("aria-invalid")).toBe(false);
  });

  test("an unparseable draft is marked invalid, not emitted, and reverted on blur", async () => {
    const onChange = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputColor
        aria-label="Colour"
        defaultValue="#3b82f6"
        onChange={onChange}
      />,
    );

    await user.clear(field());
    await user.type(field(), "nope");
    expect(field().value).toBe("nope");
    expect(field().getAttribute("aria-invalid")).toBe("true");
    expect(onChange).not.toHaveBeenCalled();

    await user.tab();
    expect(field().value.toLowerCase()).toBe("#3b82f6");
    expect(field().hasAttribute("aria-invalid")).toBe(false);
  });

  test("controlled value follows the parent", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [value, setValue] = React.useState("#ff0000");
      return (
        <>
          <InputColor aria-label="Colour" value={value} onChange={setValue} />
          <button type="button" onClick={() => setValue("#0000ff")}>
            Blue
          </button>
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);

    expect(field().value.toLowerCase()).toBe("#ff0000");
    await user.click(screen.getByRole("button", { name: "Blue" }));
    expect(field().value.toLowerCase()).toBe("#0000ff");

    await user.clear(field());
    await user.paste("rgb(0, 128, 0)");
    expect(screen.getByRole("status").textContent?.toLowerCase()).toBe(
      "#008000",
    );
  });

  test("translucent colours widen hex to hexa unless showAlpha is false", () => {
    render(
      <>
        <InputColor aria-label="Alpha" defaultValue="#3b82f680" name="alpha" />
        <InputColor
          aria-label="Opaque"
          defaultValue="#10b981"
          showAlpha={false}
          name="opaque"
        />
      </>,
    );
    expect(field("Alpha").value.toLowerCase()).toBe("#3b82f680");
    const hidden = document.querySelector<HTMLInputElement>(
      'input[name="alpha"]',
    );
    expect(hidden?.value.toLowerCase()).toBe("#3b82f680");
    expect(
      document
        .querySelector<HTMLInputElement>('input[name="opaque"]')
        ?.value.toLowerCase(),
    ).toBe("#10b981");
  });

  test("the swatch button opens the picker and a preset swatch commits", async () => {
    const onChange = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputColor
        aria-label="Colour"
        swatches={["#ef4444", "not-a-colour"]}
        onChange={onChange}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Colour" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    const presets = await screen.findByRole("listbox", {
      name: "Preset colours",
    });
    // The unparseable swatch is dropped instead of crashing the picker.
    const options = within(presets).getAllByRole("option");
    expect(options).toHaveLength(1);
    await user.click(options[0]!);

    expect(onChange.mock.calls.at(-1)?.[0].toLowerCase()).toBe("#ef4444");
    expect(field().value.toLowerCase()).toBe("#ef4444");
  });

  test("the hue of a controlled grey can be changed", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [value, setValue] = React.useState("#000000");
      return (
        <InputColor aria-label="Colour" value={value} onChange={setValue} />
      );
    }
    render(<Controlled />);
    await user.click(screen.getByRole("button", { name: "Colour" }));
    const hue = (await screen.findByRole("slider", {
      name: /^Hue/,
    })) as HTMLInputElement;
    expect(hue.value).toBe("0");
    act(() => hue.focus());
    await user.keyboard("{ArrowRight}");
    expect(hue.value).toBe("1");
  });

  test("a <label htmlFor> names the text field", () => {
    render(
      <>
        <label htmlFor="brand">Brand</label>
        <InputColor id="brand" defaultValue="#ff0000" />
      </>,
    );
    expect(field("Brand").value).toBe("#FF0000");
  });

  test("a disabled field is not submitted", () => {
    const { container } = render(
      <form>
        <InputColor disabled name="brand" />
      </form>,
    );
    const data = new FormData(container.querySelector("form")!);
    expect(data.has("brand")).toBe(false);
  });

  test("disabled blocks typing and the picker; error sets aria-invalid", async () => {
    const onChange = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <InputColor aria-label="Off" disabled onChange={onChange} />
        <InputColor aria-label="Bad" error />
      </>,
    );

    await user.type(field("Off"), "#fff");
    expect(field("Off").disabled).toBe(true);
    expect(
      (screen.getByRole("button", { name: "Off" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
    expect(onChange).not.toHaveBeenCalled();
    expect(field("Bad").getAttribute("aria-invalid")).toBe("true");
  });
});
