import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import type { DateRange } from "../src/components/calendar";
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

describe("Input.Date range", () => {
  test("typing both groups reports a range and fills the from/to hidden inputs", async () => {
    const onChange = mock((_r: DateRange | undefined) => {});
    const user = userEvent.setup({ delay: null });
    const { container } = render(
      <form>
        <InputDate range name="stay" onChange={onChange} />
      </form>,
    );
    expect(
      screen.getByRole("group", { name: "Date range input" }),
    ).toBeTruthy();

    await user.click(seg("from month"));
    await user.keyboard("0601202606082026");

    const last = onChange.mock.calls.at(-1)?.[0];
    expect(last?.from?.getTime()).toBe(new Date(2026, 5, 1).getTime());
    expect(last?.to?.getTime()).toBe(new Date(2026, 5, 8).getTime());
    const data = new FormData(container.querySelector("form")!);
    expect(data.get("stayFrom")).toBe(new Date(2026, 5, 1).toISOString());
    expect(data.get("stayTo")).toBe(new Date(2026, 5, 8).toISOString());
    expect(data.has("stay")).toBe(false);
  });

  test("a controlled range shows both ends and clears from props", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [range, setRange] = React.useState<DateRange | undefined>({
        from: new Date(2026, 5, 1),
        to: new Date(2026, 5, 8),
      });
      return (
        <>
          <InputDate range value={range} onChange={setRange} />
          <button type="button" onClick={() => setRange(undefined)}>
            Clear
          </button>
        </>
      );
    }
    render(<Controlled />);

    expect(seg("from day").value).toBe("01");
    expect(seg("to day").value).toBe("08");
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(seg("from day").value).toBe("");
    expect(seg("to day").value).toBe("");
  });

  test("range={false} keeps the single-date field", () => {
    render(<InputDate range={false} value={new Date(2026, 5, 15)} />);
    expect(screen.getByRole("group", { name: "Date input" })).toBeTruthy();
    expect(screen.getAllByRole("textbox")).toHaveLength(3);
    expect(seg("day").value).toBe("15");
  });
});
