import { describe, expect, mock, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Calendar, type CalendarProps } from "../src/components/calendar";

const JAN = new Date(2026, 0, 1);

/** The pressable day inside a cell, found by its full accessible name. */
const day = (n: number, month = "January") =>
  screen.getByRole("button", { name: new RegExp(`${month} ${n}, 2026`) });
const cell = (n: number, month = "January") =>
  day(n, month).closest("[role=gridcell]") as HTMLElement;
const isSelected = (n: number) =>
  cell(n).getAttribute("aria-selected") === "true";
// React Aria also renders hidden, untabbable Previous/Next helpers; use the header ones.
const nav = (name: string) =>
  screen
    .getAllByRole("button", { name })
    .find((b) => b.getAttribute("tabindex") !== "-1")!;
const ymd = (d: Date) => [d.getFullYear(), d.getMonth() + 1, d.getDate()];

function render1(props: CalendarProps) {
  return render(<Calendar defaultMonth={JAN} {...props} />);
}

describe("Calendar", () => {
  test("renders the month grid and selects a day on click", async () => {
    const onSelect = mock((_v: unknown) => {});
    const user = userEvent.setup({ delay: null });
    render1({ mode: "single", onSelect });
    expect(screen.getByRole("grid", { name: /January 2026/ })).toBeTruthy();

    await user.click(day(15));
    expect(ymd(onSelect.mock.calls[0]![0] as Date)).toEqual([2026, 1, 15]);
    expect(isSelected(15)).toBe(true);
  });

  test("controlled selected follows the prop", () => {
    const { rerender } = render(
      <Calendar mode="single" selected={new Date(2026, 0, 10)} />,
    );
    expect(isSelected(10)).toBe(true);
    rerender(<Calendar mode="single" selected={new Date(2026, 0, 20)} />);
    expect(isSelected(20)).toBe(true);
    expect(isSelected(10)).toBe(false);
  });

  test("a parent clearing selected clears the day", async () => {
    const user = userEvent.setup({ delay: null });
    function Clearable() {
      const [date, setDate] = React.useState<Date | undefined>();
      return (
        <>
          <Calendar
            mode="single"
            defaultMonth={JAN}
            selected={date}
            onSelect={(v) => setDate(v instanceof Date ? v : undefined)}
          />
          <button type="button" onClick={() => setDate(undefined)}>
            Clear
          </button>
        </>
      );
    }
    render(<Clearable />);
    await user.click(day(12));
    expect(isSelected(12)).toBe(true);
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(isSelected(12)).toBe(false);
  });

  test("keyboard: arrow keys move focus and Enter selects", async () => {
    const onSelect = mock((_v: unknown) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Calendar
        mode="single"
        selected={new Date(2026, 0, 15)}
        onSelect={onSelect}
      />,
    );
    // Previous, Next, then the grid's focused day.
    await user.tab();
    await user.tab();
    await user.tab();
    expect(document.activeElement === day(15)).toBe(true);
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement === day(16)).toBe(true);
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement === day(23)).toBe(true);
    await user.keyboard("{Enter}");
    expect(ymd(onSelect.mock.calls[0]![0] as Date)).toEqual([2026, 1, 23]);
  });

  test("previous and next buttons change the visible month", async () => {
    const onMonthChange = mock((_d: Date) => {});
    const user = userEvent.setup({ delay: null });
    render1({ mode: "single", onMonthChange });
    await user.click(nav("Next"));
    expect(screen.getByRole("grid", { name: /February 2026/ })).toBeTruthy();
    await user.click(nav("Previous"));
    await user.click(nav("Previous"));
    expect(screen.getByRole("grid", { name: /December 2025/ })).toBeTruthy();
    expect(onMonthChange).toHaveBeenCalled();
  });

  test("disabled matchers make days unavailable", async () => {
    const onSelect = mock((_v: unknown) => {});
    const user = userEvent.setup({ delay: null });
    render1({
      mode: "single",
      onSelect,
      disabled: [
        new Date(2026, 0, 14),
        (date) => date.getDay() === 0,
        { before: new Date(2026, 0, 5) },
      ],
    });
    // 14th: a specific date. 11th: a Sunday. 2nd: before the 5th.
    for (const n of [14, 11, 2]) {
      expect(cell(n).getAttribute("aria-disabled")).toBe("true");
      await user.click(day(n));
    }
    expect(onSelect).not.toHaveBeenCalled();
    await user.click(day(15));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  test("range mode reports from and to", async () => {
    const onSelect = mock((_v: unknown) => {});
    const user = userEvent.setup({ delay: null });
    render1({ mode: "range", onSelect });
    await user.click(day(10));
    await user.click(day(14));
    const range = onSelect.mock.calls.at(-1)![0] as { from: Date; to: Date };
    expect(ymd(range.from)).toEqual([2026, 1, 10]);
    expect(ymd(range.to)).toEqual([2026, 1, 14]);
    expect(isSelected(12)).toBe(true);
    expect(isSelected(15)).toBe(false);
  });

  test("multiple mode adds and removes days", async () => {
    const user = userEvent.setup({ delay: null });
    function Multi() {
      const [dates, setDates] = React.useState<Date[]>([]);
      return (
        <>
          <Calendar
            mode="multiple"
            defaultMonth={JAN}
            selected={dates}
            onSelect={(v) => setDates(Array.isArray(v) ? v : [])}
          />
          <output>{dates.map((d) => d.getDate()).join(",")}</output>
        </>
      );
    }
    render(<Multi />);
    await user.click(day(3));
    await user.click(day(9));
    expect(screen.getByRole("status").textContent).toBe("3,9");
    await user.click(day(9));
    expect(screen.getByRole("status").textContent).toBe("3");
    await user.click(day(3));
    expect(screen.getByRole("status").textContent).toBe("");
  });

  test("showOutsideDays={false} hides days from adjacent months", () => {
    const { rerender } = render1({ mode: "single" });
    // January 2026 starts on a Thursday, so late-December days pad the grid.
    expect(
      screen.queryByRole("button", { name: /December 31, 2025/ }),
    ).toBeTruthy();
    rerender(
      <Calendar mode="single" defaultMonth={JAN} showOutsideDays={false} />,
    );
    const grid = screen.getByRole("grid");
    expect(
      within(grid).queryByRole("button", { name: /December 31, 2025/ }),
    ).toBeNull();
    expect(
      within(grid).getByRole("button", { name: /January 1, 2026/ }),
    ).toBeTruthy();
  });

  test("a controlled month keeps keyboard focus on the day", async () => {
    const onMonthChange = mock((_d: Date) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [month, setMonth] = React.useState(JAN);
      return (
        <Calendar
          month={month}
          onMonthChange={(next) => {
            onMonthChange(next);
            setMonth(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await user.tab();
    await user.tab();
    await user.tab();
    expect(document.activeElement === day(1)).toBe(true);
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement === day(2)).toBe(true);
    // Moving inside the month is not a month change.
    expect(onMonthChange).not.toHaveBeenCalled();

    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("grid", { name: /December 2025/ })).toBeTruthy();
    expect(onMonthChange.mock.calls.map(([d]) => ymd(d))).toEqual([
      [2025, 12, 1],
    ]);
    expect(
      document.activeElement ===
        screen.getByRole("button", { name: /December 31, 2025/ }),
    ).toBe(true);
  });

  test("a time in `before` does not disable its own day", async () => {
    const onSelect = mock((_v: unknown) => {});
    const user = userEvent.setup({ delay: null });
    render1({
      mode: "single",
      onSelect,
      disabled: { before: new Date(2026, 0, 15, 13) },
    });
    await user.click(day(14));
    expect(onSelect).not.toHaveBeenCalled();
    await user.click(day(15));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  test("a parent clearing multiple days starts from none", async () => {
    const onSelect = mock((_v: Date[]) => {});
    const user = userEvent.setup({ delay: null });
    function Clearable() {
      const [dates, setDates] = React.useState<Date[] | undefined>();
      return (
        <>
          <Calendar
            mode="multiple"
            defaultMonth={JAN}
            selected={dates}
            onSelect={(v) => {
              if (!Array.isArray(v)) return;
              onSelect(v);
              setDates(v);
            }}
          />
          <button type="button" onClick={() => setDates(undefined)}>
            Clear
          </button>
        </>
      );
    }
    render(<Clearable />);
    await user.click(day(3));
    await user.click(screen.getByRole("button", { name: "Clear" }));
    await user.click(day(9));
    expect(onSelect.mock.calls.at(-1)?.[0].map((d) => d.getDate())).toEqual([
      9,
    ]);
  });

  test("multiple mode announces every selected day", () => {
    render1({
      mode: "multiple",
      selected: [new Date(2026, 0, 3), new Date(2026, 0, 9)],
    });
    expect(isSelected(3)).toBe(true);
    expect(isSelected(9)).toBe(true);
    expect(isSelected(4)).toBe(false);
    expect(day(3).getAttribute("aria-label")).toMatch(/selected/i);
  });

  test("a range end outside the month has no cap", () => {
    const { container } = render(
      <Calendar
        mode="range"
        defaultMonth={new Date(2026, 2, 1)}
        selected={{ from: new Date(2026, 2, 28), to: new Date(2026, 3, 3) }}
      />,
    );
    const start = container.querySelector("[data-selection-start]");
    const end = container.querySelector("[data-selection-end]");
    expect(end?.hasAttribute("data-outside-month")).toBe(true);
    expect(start?.classList.contains("before:bg-primary")).toBe(true);
    expect(end?.classList.contains("before:bg-primary")).toBe(false);
  });

  test("errorMessage is shown", () => {
    render1({ mode: "single", errorMessage: "Pick a weekday" });
    expect(screen.getByText("Pick a weekday")).toBeTruthy();
  });
});
