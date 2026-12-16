import { describe, expect, mock, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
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
      (
        within(months).getByRole("option", {
          name: "April",
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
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
  });
});
