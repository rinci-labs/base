import { describe, expect, mock, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import type { DateRange } from "../src/components/calendar";
import { InputDateRange } from "../src/components/input-date-range";

const seg = (name: string) =>
  screen.getByRole("textbox", { name }) as HTMLInputElement;

describe("Input.DateRange", () => {
  test("a <label htmlFor> names the range group", async () => {
    render(
      <>
        <label htmlFor="stay">Stay</label>
        <InputDateRange id="stay" />
        <InputDateRange aria-labelledby="trip-heading" />
        <h2 id="trip-heading">Trip</h2>
      </>,
    );
    expect(await screen.findByRole("group", { name: "Stay" })).toBeTruthy();
    expect(screen.getByRole("group", { name: "Trip" })).toBeTruthy();
  });

  test("typing fills both groups, crossing from 'from' to 'to'", async () => {
    const onChange = mock((_r: DateRange | undefined) => {});
    const user = userEvent.setup({ delay: null });
    render(<InputDateRange onChange={onChange} />);

    await user.click(seg("from month"));
    await user.keyboard("06012026");
    expect(document.activeElement).toBe(seg("to month"));
    await user.keyboard("06082026");

    expect(seg("from day").value).toBe("01");
    expect(seg("to day").value).toBe("08");
    const last = onChange.mock.calls.at(-1)?.[0];
    expect(last?.from?.getDate()).toBe(1);
    expect(last?.to?.getDate()).toBe(8);
    expect(last?.to?.getMonth()).toBe(5);
  });

  test("an incomplete edit on one side keeps the other side's date", async () => {
    const onChange = mock((_r: DateRange | undefined) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [range, setRange] = React.useState<DateRange | undefined>({
        from: new Date(2026, 5, 1),
        to: new Date(2026, 5, 8),
      });
      return (
        <InputDateRange
          value={range}
          onChange={(r) => {
            onChange(r);
            setRange(r);
          }}
        />
      );
    }
    render(<Controlled />);

    await user.click(seg("from day"));
    await user.keyboard("{Backspace}");
    // The "from" segment is cleared but not reset from the echoed value.
    expect(seg("from day").value).toBe("");
    expect(seg("to day").value).toBe("08");
    const last = onChange.mock.calls.at(-1)?.[0];
    expect(last?.from).toBeUndefined();
    expect(last?.to?.getDate()).toBe(8);

    await user.keyboard("03");
    expect(seg("from day").value).toBe("03");
    expect(onChange.mock.calls.at(-1)?.[0]?.from?.getDate()).toBe(3);
  });

  test("arrow keys and Backspace cross between groups", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <InputDateRange
        value={{ from: new Date(2026, 5, 1), to: new Date(2026, 5, 8) }}
      />,
    );

    await user.click(seg("from year"));
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(seg("to month"));
    await user.keyboard("{ArrowUp}");
    expect(seg("to month").value).toBe("07");
    await user.keyboard("{ArrowLeft}");
    expect(document.activeElement).toBe(seg("from year"));

    await user.click(seg("to month"));
    await user.keyboard("{Backspace}{Backspace}");
    expect(document.activeElement).toBe(seg("from year"));
  });

  test("controlled value re-syncs and clears from props", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [range, setRange] = React.useState<DateRange | undefined>();
      return (
        <>
          <InputDateRange value={range} onChange={setRange} />
          <button
            type="button"
            onClick={() =>
              setRange({ from: new Date(2025, 0, 2), to: new Date(2025, 0, 9) })
            }
          >
            Set
          </button>
          <button type="button" onClick={() => setRange(undefined)}>
            Clear
          </button>
        </>
      );
    }
    render(<Controlled />);

    await user.click(screen.getByRole("button", { name: "Set" }));
    expect(seg("from day").value).toBe("02");
    expect(seg("to day").value).toBe("09");
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(seg("from day").value).toBe("");
    expect(seg("to day").value).toBe("");
  });

  test("disabled, error and hidden form inputs", async () => {
    const onChange = mock(() => {});
    const user = userEvent.setup({ delay: null });
    const { container } = render(
      <>
        <InputDateRange
          disabled
          withCalendar
          name="stay"
          onChange={onChange}
          value={{ from: new Date(2026, 5, 1), to: new Date(2026, 5, 8) }}
        />
        <InputDateRange error />
      </>,
    );
    const [disabledGroup, errorGroup] = screen.getAllByRole("group", {
      name: "Date range input",
    });
    const segments = within(disabledGroup!).getAllByRole("textbox");
    expect(segments).toHaveLength(6);
    for (const s of segments)
      expect((s as HTMLInputElement).disabled).toBe(true);
    await user.type(segments[0]!, "1");
    expect(onChange).not.toHaveBeenCalled();
    expect(
      (
        within(disabledGroup!).getByRole("button", {
          name: "Open calendar",
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    expect(errorGroup!.getAttribute("aria-invalid")).toBe("true");

    expect(
      container.querySelector<HTMLInputElement>('input[name="stayFrom"]')
        ?.value,
    ).toBe(new Date(2026, 5, 1).toISOString());
    expect(
      container.querySelector<HTMLInputElement>('input[name="stayTo"]')?.value,
    ).toBe(new Date(2026, 5, 8).toISOString());
  });

  test("a parent update after partial typing reaches both sides", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [range, setRange] = React.useState<DateRange | undefined>();
      return (
        <>
          <InputDateRange value={range} onChange={setRange} />
          <button
            type="button"
            onClick={() =>
              setRange({ from: new Date(2025, 0, 2), to: new Date(2025, 0, 9) })
            }
          >
            Set
          </button>
        </>
      );
    }
    render(<Controlled />);

    await user.click(seg("from month"));
    await user.keyboard("0");
    await user.click(screen.getByRole("button", { name: "Set" }));
    expect(seg("from day").value).toBe("02");
    expect(seg("to day").value).toBe("09");
  });

  test("autoFocus focuses the first segment", () => {
    render(<InputDateRange autoFocus />);
    expect(document.activeElement === seg("from month")).toBe(true);
  });

  test("readOnly blocks stepping and the calendar", async () => {
    const onChange = mock((_r: DateRange | undefined) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputDateRange
        readOnly
        withCalendar
        onChange={onChange}
        value={{ from: new Date(2026, 5, 1), to: new Date(2026, 5, 8) }}
      />,
    );
    await user.click(seg("from month"));
    await user.keyboard("{ArrowUp}");
    expect(onChange).not.toHaveBeenCalled();
    expect(seg("from month").value).toBe("06");
    expect(
      screen
        .getByRole("button", { name: "Open calendar" })
        .hasAttribute("disabled"),
    ).toBe(true);
  });

  test("the hidden inputs follow form and disabled", () => {
    const value = { from: new Date(2026, 5, 1), to: new Date(2026, 5, 8) };
    const { container } = render(
      <>
        <form>
          <InputDateRange disabled name="off" value={value} />
        </form>
        <InputDateRange name="stay" form="booking" value={value} />
      </>,
    );
    const data = new FormData(container.querySelector("form")!);
    expect(data.has("offFrom")).toBe(false);
    expect(data.has("offTo")).toBe(false);
    for (const name of ["stayFrom", "stayTo"]) {
      expect(
        container.querySelector(`input[name="${name}"]`)?.getAttribute("form"),
      ).toBe("booking");
    }
  });

  test("the calendar shows a typed range without a value prop", async () => {
    const user = userEvent.setup({ delay: null });
    render(<InputDateRange withCalendar />);
    await user.click(seg("from month"));
    await user.keyboard("0601202606082026");
    await user.click(screen.getByRole("button", { name: "Open calendar" }));

    const [june] = await screen.findAllByRole("grid");
    const end = within(june!).getByText("8").closest("[role=gridcell]");
    expect(end?.getAttribute("aria-selected")).toBe("true");
  });

  test("calendar stays open until both ends are picked", async () => {
    const onChange = mock((_r: DateRange | undefined) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [range, setRange] = React.useState<DateRange | undefined>({
        from: new Date(2026, 5, 1),
      });
      return (
        <InputDateRange
          withCalendar
          value={range}
          onChange={(r) => {
            onChange(r);
            setRange(r);
          }}
        />
      );
    }
    render(<Controlled />);

    const trigger = screen.getByRole("button", { name: "Open calendar" });
    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    const [june] = await screen.findAllByRole("grid");
    await user.click(within(june!).getByText("10"));
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await user.click(within(june!).getByText("14"));

    const last = onChange.mock.calls.at(-1)?.[0];
    expect(last?.from?.getDate()).toBe(10);
    expect(last?.to?.getDate()).toBe(14);
    expect(seg("to day").value).toBe("14");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });
});
