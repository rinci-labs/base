import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Switch } from "../src/components/switch";

function checked(el: HTMLElement) {
  return (el as HTMLInputElement).checked;
}

describe("Switch", () => {
  test("renders a labelled switch, off by default", () => {
    render(<Switch>Wi-Fi</Switch>);
    const sw = screen.getByRole("switch", { name: "Wi-Fi" });
    expect(checked(sw)).toBe(false);
  });

  test("toggles on click and on Space, firing onChange (uncontrolled)", async () => {
    const onChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(<Switch onChange={onChange}>Wi-Fi</Switch>);
    const sw = screen.getByRole("switch", { name: "Wi-Fi" });

    await user.click(sw);
    expect(checked(sw)).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);

    await user.keyboard(" ");
    expect(checked(sw)).toBe(false);
    expect(onChange).toHaveBeenLastCalledWith(false);
  });

  test("defaultSelected and defaultChecked set the initial state", () => {
    render(
      <>
        <Switch defaultSelected>Aria</Switch>
        <Switch defaultChecked>Alias</Switch>
      </>,
    );
    expect(checked(screen.getByRole("switch", { name: "Aria" }))).toBe(true);
    expect(checked(screen.getByRole("switch", { name: "Alias" }))).toBe(true);
  });

  test("controlled with isSelected and onChange", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [on, setOn] = React.useState(false);
      return (
        <>
          <Switch isSelected={on} onChange={setOn}>
            Aria
          </Switch>
          <span>{on ? "on" : "off"}</span>
        </>
      );
    }
    render(<Controlled />);
    await user.click(screen.getByRole("switch", { name: "Aria" }));
    expect(screen.getByText("on")).toBeTruthy();
    expect(checked(screen.getByRole("switch", { name: "Aria" }))).toBe(true);
  });

  test("controlled with checked and onCheckedChange aliases", async () => {
    const user = userEvent.setup({ delay: null });
    const onCheckedChange = mock((_v: boolean) => {});
    const { rerender } = render(
      <Switch checked={false} onCheckedChange={onCheckedChange}>
        Alias
      </Switch>,
    );
    const sw = screen.getByRole("switch", { name: "Alias" });

    await user.click(sw);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    // Controlled: stays off until the parent passes the new value.
    expect(checked(sw)).toBe(false);

    rerender(
      <Switch checked onCheckedChange={onCheckedChange}>
        Alias
      </Switch>,
    );
    expect(checked(sw)).toBe(true);
  });

  test("keyboard focus shows a ring on the track", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(<Switch>Wi-Fi</Switch>);
    expect(container.querySelector(".ring-2")).toBeNull();
    await user.tab();
    expect(container.querySelector(".ring-2")).toBeTruthy();
  });

  test("isDisabled and disabled block interaction", async () => {
    const onChange = mock((_v: boolean) => {});
    const onCheckedChange = mock((_v: boolean) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Switch isDisabled onChange={onChange}>
          Aria
        </Switch>
        <Switch disabled onCheckedChange={onCheckedChange}>
          Alias
        </Switch>
      </>,
    );
    const aria = screen.getByRole("switch", { name: "Aria" });
    const alias = screen.getByRole("switch", { name: "Alias" });
    await user.click(aria);
    await user.click(alias);

    expect(onChange).not.toHaveBeenCalled();
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(aria.hasAttribute("disabled")).toBe(true);
    expect(alias.hasAttribute("disabled")).toBe(true);
    expect(checked(aria)).toBe(false);
  });
});
