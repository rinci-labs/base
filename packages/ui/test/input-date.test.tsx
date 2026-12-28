import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { InputDate } from "../src/components/input-date";

const seg = (name: string) =>
  screen.getByRole("textbox", { name }) as HTMLInputElement;

describe("Input.Date value, read-only and form behaviour", () => {
  test("a parent update after partial typing is shown", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [date, setDate] = React.useState<Date | undefined>();
      return (
        <>
          <InputDate value={date} onChange={setDate} />
          <button type="button" onClick={() => setDate(new Date(2001, 1, 3))}>
            Set
          </button>
        </>
      );
    }
    render(<Controlled />);

    await user.click(seg("month"));
    await user.keyboard("1");
    expect(seg("month").value).toBe("1");
    await user.click(screen.getByRole("button", { name: "Set" }));
    expect(seg("month").value).toBe("02");
    expect(seg("year").value).toBe("2001");
  });

  test("clearing one segment of a controlled date keeps the others", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [date, setDate] = React.useState<Date | undefined>(
        new Date(2026, 5, 15),
      );
      return <InputDate value={date} onChange={setDate} />;
    }
    render(<Controlled />);

    await user.click(seg("day"));
    await user.keyboard("{Backspace}");
    expect(seg("day").value).toBe("");
    expect(seg("month").value).toBe("06");
    expect(seg("year").value).toBe("2026");
  });

  test("readOnly blocks stepping and the calendar", async () => {
    const onChange = mock((_d: Date | undefined) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputDate
        readOnly
        withCalendar
        value={new Date(2026, 5, 15)}
        onChange={onChange}
      />,
    );
    await user.click(seg("month"));
    await user.keyboard("{ArrowUp}");
    expect(onChange).not.toHaveBeenCalled();
    expect(seg("month").value).toBe("06");
    // Moving between segments still works.
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement === seg("day")).toBe(true);
    expect(
      screen
        .getByRole("button", { name: "Open calendar" })
        .hasAttribute("disabled"),
    ).toBe(true);
  });

  test("autoFocus focuses the first segment", () => {
    render(<InputDate autoFocus format="DD/MM/YYYY" />);
    expect(document.activeElement === seg("day")).toBe(true);
  });

  test("the hidden input follows form and disabled", () => {
    const value = new Date(2026, 5, 15);
    const { container } = render(
      <>
        <form>
          <InputDate disabled name="off" value={value} />
        </form>
        <InputDate name="due" form="checkout" value={value} />
      </>,
    );
    const form = container.querySelector("form")!;
    expect(new FormData(form).has("off")).toBe(false);
    expect(
      container.querySelector('input[name="due"]')?.getAttribute("form"),
    ).toBe("checkout");
  });
});
