import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Slider } from "../src/components/slider";

describe("Slider", () => {
  test("renders a labelled slider with its value", () => {
    render(<Slider label="Volume" defaultValue={60} showValue />);
    const thumb = screen.getByRole("slider", { name: "Volume" });
    expect(thumb.getAttribute("aria-valuetext") ?? "").toContain("60");
    expect(screen.getByText("60")).toBeTruthy();
  });

  test("the description is announced with the slider", () => {
    render(
      <Slider
        label="Volume"
        description="Applies to all speakers"
        defaultValue={40}
      />,
    );
    const thumb = screen.getByRole("slider", { name: "Volume" });
    const id = thumb.getAttribute("aria-describedby") ?? "";
    const described = id
      .split(" ")
      .map((part) => document.getElementById(part)?.textContent)
      .join(" ");
    expect(described).toContain("Applies to all speakers");
  });

  test("arrow keys change the value in uncontrolled use", async () => {
    const user = userEvent.setup({ delay: null });
    const onChange = mock((_v: number | number[]) => {});
    render(
      <Slider label="Volume" defaultValue={50} step={5} onChange={onChange} />,
    );

    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("slider", { name: "Volume" }),
    );
    await user.keyboard("{ArrowRight}");
    expect(onChange).toHaveBeenLastCalledWith(55);
    await user.keyboard("{Home}");
    expect(onChange).toHaveBeenLastCalledWith(0);
    expect(
      (screen.getByRole("slider", { name: "Volume" }) as HTMLInputElement)
        .value,
    ).toBe("0");
  });

  test("controlled value follows state", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [value, setValue] = React.useState(10);
      return (
        <>
          <Slider
            aria-label="Level"
            value={value}
            onChange={(next) => setValue(next as number)}
          />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);

    await user.tab();
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByRole("status").textContent).toBe("12");
  });

  test("a range renders two thumbs and keeps them ordered", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Slider label="Price" defaultValue={[20, 80]} showValue step={10} />,
    );
    const thumbs = screen.getAllByRole("slider");
    expect(thumbs.length).toBe(2);
    expect(screen.getByText("20 – 80")).toBeTruthy();

    await user.tab();
    await user.keyboard("{End}");
    // The lower thumb cannot pass the upper one.
    expect((thumbs[0] as HTMLInputElement).value).toBe("80");
  });

  test("the thumb shows keyboard focus", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(<Slider label="Volume" defaultValue={50} />);
    await user.tab();
    const thumb = container.querySelector("[data-focus-visible]");
    expect(thumb?.contains(screen.getByRole("slider"))).toBe(true);
    expect(thumb?.className).toContain("data-[focus-visible]:ring-2");
  });

  test("disabled slider ignores the keyboard", async () => {
    const user = userEvent.setup({ delay: null });
    const onChange = mock(() => {});
    render(
      <Slider
        label="Locked"
        defaultValue={45}
        isDisabled
        onChange={onChange}
      />,
    );
    const thumb = screen.getByRole("slider", {
      name: "Locked",
    }) as HTMLInputElement;
    expect(thumb.disabled).toBe(true);

    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(onChange).not.toHaveBeenCalled();
  });
});
