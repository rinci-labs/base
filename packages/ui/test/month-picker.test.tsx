import { describe, expect, mock, test } from "bun:test";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { MonthPicker } from "../src/components/month-picker";

const monthBtn = () => screen.getByRole("button", { name: "Month" });
const yearBtn = () => screen.getByRole("button", { name: "Year" });

describe("MonthPicker", () => {
  test("previous and next step the month across years", async () => {
    const onChange = mock((_d: Date) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <MonthPicker
        locale="en-US"
        defaultValue={new Date(2025, 0, 20)}
        onChange={onChange}
      />,
    );

    expect(monthBtn().textContent).toBe("January");
    expect(yearBtn().textContent).toBe("2025");
    await user.click(screen.getByRole("button", { name: "Previous month" }));
    expect(monthBtn().textContent).toBe("December");
    expect(yearBtn().textContent).toBe("2024");
    const last = onChange.mock.calls.at(-1)?.[0];
    expect(last?.getFullYear()).toBe(2024);
    expect(last?.getMonth()).toBe(11);
    expect(last?.getDate()).toBe(1);

    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(monthBtn().textContent).toBe("January");
  });

  test("month and year are picked from listboxes", async () => {
    const onChange = mock((_d: Date) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <MonthPicker
        locale="en-US"
        monthFormat="short"
        defaultValue={new Date(2025, 5, 1)}
        onChange={onChange}
      />,
    );

    expect(monthBtn().getAttribute("aria-haspopup")).toBe("listbox");
    expect(monthBtn().getAttribute("aria-expanded")).toBe("false");
    await user.click(monthBtn());
    expect(monthBtn().getAttribute("aria-expanded")).toBe("true");
    const months = screen.getByRole("listbox", { name: "Month" });
    expect(
      within(months)
        .getByRole("option", { name: "Jun" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    await user.click(within(months).getByRole("option", { name: "Sep" }));
    expect(monthBtn().textContent).toBe("Sep");
    expect(screen.queryByRole("listbox")).toBeNull();

    await user.click(yearBtn());
    await user.click(
      within(screen.getByRole("listbox", { name: "Year" })).getByRole(
        "option",
        {
          name: "2027",
        },
      ),
    );
    const last = onChange.mock.calls.at(-1)?.[0];
    expect(last?.getFullYear()).toBe(2027);
    expect(last?.getMonth()).toBe(8);
  });

  test("controlled value follows the parent", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [month, setMonth] = React.useState(new Date(2025, 2, 1));
      return (
        <>
          <MonthPicker locale="en-US" value={month} onChange={setMonth} />
          <button type="button" onClick={() => setMonth(new Date(2030, 6, 4))}>
            Jump
          </button>
        </>
      );
    }
    render(<Controlled />);

    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(monthBtn().textContent).toBe("April");
    await user.click(screen.getByRole("button", { name: "Jump" }));
    expect(monthBtn().textContent).toBe("July");
    expect(yearBtn().textContent).toBe("2030");
  });

  test("minDate and maxDate bound the navigation and the options", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <MonthPicker
        locale="en-US"
        defaultValue={new Date(2024, 0, 1)}
        minDate={new Date(2024, 0, 15)}
        maxDate={new Date(2024, 2, 1)}
      />,
    );

    const prev = screen.getByRole("button", { name: "Previous month" });
    expect(prev.hasAttribute("disabled")).toBe(true);
    await user.click(monthBtn());
    const months = screen.getByRole("listbox", { name: "Month" });
    expect(
      within(months)
        .getByRole("option", { name: "April" })
        .getAttribute("aria-disabled"),
    ).toBe("true");
    await user.click(within(months).getByRole("option", { name: "March" }));
    expect(
      screen
        .getByRole("button", { name: "Next month" })
        .hasAttribute("disabled"),
    ).toBe(true);
    expect(
      within(screen.getByRole("group", { name: "Month picker" }))
        .getAllByRole("button")
        .map((b) => b.textContent),
    ).toContain("2024");
  });

  test("keyboard: the step buttons respond to Enter and Space", async () => {
    const user = userEvent.setup({ delay: null });
    render(<MonthPicker locale="en-US" defaultValue={new Date(2025, 4, 1)} />);
    await user.tab();
    expect(document.activeElement?.getAttribute("aria-label")).toBe(
      "Previous month",
    );
    await user.keyboard("{Enter}");
    expect(monthBtn().textContent).toBe("April");
    await user.keyboard(" ");
    expect(monthBtn().textContent).toBe("March");
  });

  test("disabled disables every control", () => {
    render(<MonthPicker disabled />);
    for (const button of screen.getAllByRole("button")) {
      expect(button.hasAttribute("disabled")).toBe(true);
    }
    // The pickers are native buttons, which `aria-disabled:` styles miss.
    expect(monthBtn().classList.contains("disabled:opacity-50")).toBe(true);
    expect(yearBtn().classList.contains("disabled:opacity-50")).toBe(true);
  });

  test("a year that puts the month out of range goes to the nearest month", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <MonthPicker
        locale="en-US"
        defaultValue={new Date(2025, 8, 1)}
        maxDate={new Date(2026, 2, 1)}
      />,
    );
    await user.click(yearBtn());
    await user.click(screen.getByRole("option", { name: "2026" }));
    expect(monthBtn().textContent).toBe("March");
    expect(yearBtn().textContent).toBe("2026");
  });

  test("a step from far outside the limits goes to the nearest limit", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <MonthPicker
        locale="en-US"
        defaultValue={new Date(2020, 0, 1)}
        minDate={new Date(2024, 4, 1)}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(monthBtn().textContent).toBe("May");
    expect(yearBtn().textContent).toBe("2024");
  });

  test("keyboard: the list starts on the selected month and arrows move", async () => {
    const onChange = mock((_d: Date) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <MonthPicker
        locale="en-US"
        defaultValue={new Date(2025, 5, 1)}
        onChange={onChange}
      />,
    );
    const isFocused = (name: string) =>
      document.activeElement === screen.getByRole("option", { name });

    await user.click(monthBtn());
    await waitFor(() => expect(isFocused("June")).toBe(true));
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(onChange).not.toHaveBeenCalled();

    await user.click(monthBtn());
    await waitFor(() => expect(isFocused("June")).toBe(true));
    await user.keyboard("{ArrowDown}");
    expect(isFocused("July")).toBe(true);
    await user.keyboard("{Enter}");
    expect(monthBtn().textContent).toBe("July");
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test("picking the selected month again closes the list", async () => {
    const user = userEvent.setup({ delay: null });
    render(<MonthPicker locale="en-US" defaultValue={new Date(2025, 5, 1)} />);
    await user.click(monthBtn());
    await user.click(screen.getByRole("option", { name: "June" }));
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(monthBtn().textContent).toBe("June");
  });
});
