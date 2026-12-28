import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Checkbox } from "../src/components/checkbox";

describe("Checkbox", () => {
  test("toggles on click and reports through both callbacks", async () => {
    const onChange = mock((_v: boolean) => {});
    const onCheckedChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Checkbox onChange={onChange} onCheckedChange={onCheckedChange}>
        Accept terms
      </Checkbox>,
    );
    const box = screen.getByRole("checkbox", { name: "Accept terms" });
    expect((box as HTMLInputElement).checked).toBe(false);

    await user.click(screen.getByText("Accept terms"));
    expect((box as HTMLInputElement).checked).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  test("toggles with Space from the keyboard", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Checkbox defaultChecked>Remember me</Checkbox>);
    const box = screen.getByRole("checkbox", { name: "Remember me" });
    expect((box as HTMLInputElement).checked).toBe(true);
    await user.tab();
    expect(document.activeElement).toBe(box);
    await user.keyboard(" ");
    expect((box as HTMLInputElement).checked).toBe(false);
  });

  test("controlled checked follows the parent", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [checked, setChecked] = React.useState(false);
      return (
        <>
          <Checkbox checked={checked} onCheckedChange={setChecked}>
            Subscribe
          </Checkbox>
          <span>{checked ? "on" : "off"}</span>
        </>
      );
    }
    render(<Controlled />);
    await user.click(screen.getByText("Subscribe"));
    expect(screen.getByText("on")).toBeTruthy();
    expect(
      (screen.getByRole("checkbox", { name: "Subscribe" }) as HTMLInputElement)
        .checked,
    ).toBe(true);
  });

  test("a controlled checkbox does not change without the parent", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Checkbox checked={false}>Locked</Checkbox>);
    await user.click(screen.getByText("Locked"));
    expect(
      (screen.getByRole("checkbox", { name: "Locked" }) as HTMLInputElement)
        .checked,
    ).toBe(false);
  });

  test("disabled does not toggle", async () => {
    const onCheckedChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Checkbox disabled onCheckedChange={onCheckedChange}>
        Disabled
      </Checkbox>,
    );
    const box = screen.getByRole("checkbox", { name: "Disabled" });
    expect(box.hasAttribute("disabled")).toBe(true);
    await user.click(screen.getByText("Disabled"));
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect((box as HTMLInputElement).checked).toBe(false);
  });

  test("keyboard focus shows a ring on the box", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(<Checkbox>Terms</Checkbox>);
    expect(container.querySelector(".ring-2")).toBeNull();
    await user.tab();
    expect(container.querySelector(".ring-2.ring-ring")).toBeTruthy();
  });

  test("an indeterminate box is filled", () => {
    const { container } = render(<Checkbox isIndeterminate>All</Checkbox>);
    expect(container.querySelector(".bg-primary svg")).toBeTruthy();
  });

  test("error marks the input invalid", () => {
    render(<Checkbox error>Required</Checkbox>);
    expect(
      screen
        .getByRole("checkbox", { name: "Required" })
        .getAttribute("aria-invalid"),
    ).toBe("true");
  });
});
