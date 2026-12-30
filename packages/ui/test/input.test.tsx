import { describe, expect, mock, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Input } from "../src/components/input";
import { TextInput } from "../src/components/text-input";

describe("Input", () => {
  test("accepts typing uncontrolled and reports changes", async () => {
    const onChange = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(<Input aria-label="Email" onChange={onChange} />);

    const input = screen.getByRole("textbox", { name: "Email" });
    await user.type(input, "a@b.co");

    expect((input as HTMLInputElement).value).toBe("a@b.co");
    expect(onChange).toHaveBeenCalledTimes(6);
  });

  test("works controlled", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [value, setValue] = React.useState("hi");
      return (
        <>
          <Input
            aria-label="Name"
            value={value}
            onChange={(e) => setValue(e.target.value.toUpperCase())}
          />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);

    await user.type(screen.getByRole("textbox", { name: "Name" }), "!x");
    expect(screen.getByRole("status").textContent).toBe("HI!X");
  });

  test("disabled blocks typing; error sets aria-invalid", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Input aria-label="Locked" disabled defaultValue="x" />
        <Input aria-label="Broken" error />
        <Input aria-label="Fine" />
      </>,
    );

    const locked = screen.getByRole("textbox", { name: "Locked" });
    await user.type(locked, "abc");
    expect((locked as HTMLInputElement).value).toBe("x");
    expect(
      screen
        .getByRole("textbox", { name: "Broken" })
        .getAttribute("aria-invalid"),
    ).toBe("true");
    expect(
      screen
        .getByRole("textbox", { name: "Fine" })
        .hasAttribute("aria-invalid"),
    ).toBe(false);
  });

  test("renders left and right elements", () => {
    render(
      <Input
        aria-label="Search"
        leftElement={<span>L</span>}
        rightElement={<button type="button">Clear</button>}
      />,
    );
    expect(screen.getByText("L")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Clear" })).toBeTruthy();
  });

  test("attaching the variants leaves TextInput without statics", () => {
    expect(Input.Date).toBeDefined();
    expect("Date" in TextInput).toBe(false);
    expect("Color" in TextInput).toBe(false);
  });

  test("forwards its ref to the input element", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Input aria-label="Ref" ref={ref} />);
    expect(ref.current).toBe(screen.getByRole("textbox", { name: "Ref" }));
  });
});

describe("Input.Date", () => {
  test("a <label htmlFor> names the date group and focuses it on click", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <label htmlFor="birthday">Birthday</label>
        <Input.Date id="birthday" />
      </>,
    );
    const group = await screen.findByRole("group", { name: "Birthday" });

    await user.click(screen.getByText("Birthday"));
    expect(group.contains(document.activeElement)).toBe(true);
  });

  test("aria-label wins, and the field is still named without a label", () => {
    render(
      <>
        <Input.Date aria-label="Start date" />
        <Input.Date />
      </>,
    );
    expect(screen.getByRole("group", { name: "Start date" })).toBeTruthy();
    expect(screen.getByRole("group", { name: "Date input" })).toBeTruthy();
  });

  test("typing digits fills segments, advances focus and emits a Date", async () => {
    const onChange = mock((_d: Date | undefined) => {});
    const user = userEvent.setup({ delay: null });
    render(<Input.Date onChange={onChange} />);

    const month = screen.getByRole("textbox", { name: "month" });
    await user.click(month);
    await user.keyboard("06152024");

    expect((month as HTMLInputElement).value).toBe("06");
    expect(
      (screen.getByRole("textbox", { name: "day" }) as HTMLInputElement).value,
    ).toBe("15");
    expect(
      (screen.getByRole("textbox", { name: "year" }) as HTMLInputElement).value,
    ).toBe("2024");
    const last = onChange.mock.calls.at(-1)?.[0];
    expect(last?.getFullYear()).toBe(2024);
    expect(last?.getMonth()).toBe(5);
    expect(last?.getDate()).toBe(15);
    // Incomplete input never emits a date.
    expect(onChange.mock.calls[0]?.[0]).toBeUndefined();
  });

  test("clamps an out-of-range month", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Input.Date />);
    const month = screen.getByRole("textbox", { name: "month" });
    await user.click(month);
    await user.keyboard("19");
    expect((month as HTMLInputElement).value).toBe("12");
    expect(document.activeElement).toBe(
      screen.getByRole("textbox", { name: "day" }),
    );
  });

  test("arrow keys step values and move between segments; Backspace on empty goes back", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Input.Date value={new Date(2024, 0, 31)} />);

    const month = screen.getByRole("textbox", { name: "month" });
    const day = screen.getByRole("textbox", { name: "day" });
    await user.click(month);
    await user.keyboard("{ArrowUp}");
    expect((month as HTMLInputElement).value).toBe("02");
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(day);
    await user.keyboard("{ArrowDown}");
    expect((day as HTMLInputElement).value).toBe("30");
    await user.keyboard("{ArrowLeft}");
    expect(document.activeElement).toBe(month);

    // "/" (the separator) also advances.
    await user.keyboard("/");
    expect(document.activeElement).toBe(day);

    await user.keyboard("{Backspace}");
    expect((day as HTMLInputElement).value).toBe("");
    await user.keyboard("{Backspace}");
    expect(document.activeElement).toBe(month);
  });

  test("controlled value renders and re-syncs from props", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [date, setDate] = React.useState<Date | undefined>(
        new Date(1990, 5, 15),
      );
      return (
        <>
          <Input.Date value={date} onChange={setDate} />
          <button type="button" onClick={() => setDate(new Date(2001, 1, 3))}>
            Set
          </button>
          <button type="button" onClick={() => setDate(undefined)}>
            Clear
          </button>
        </>
      );
    }
    render(<Controlled />);

    const month = screen.getByRole("textbox", { name: "month" });
    expect((month as HTMLInputElement).value).toBe("06");
    await user.click(screen.getByRole("button", { name: "Set" }));
    expect((month as HTMLInputElement).value).toBe("02");
    expect(
      (screen.getByRole("textbox", { name: "year" }) as HTMLInputElement).value,
    ).toBe("2001");
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect((month as HTMLInputElement).value).toBe("");
  });

  test("format controls segment order and the separator key", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Input.Date format="YYYY-MM-DD" />);
    const group = screen.getByRole("group", { name: "Date input" });
    const names = within(group)
      .getAllByRole("textbox")
      .map((el) => el.getAttribute("aria-label"));
    expect(names).toEqual(["year", "month", "day"]);

    await user.click(screen.getByRole("textbox", { name: "year" }));
    await user.keyboard("-");
    expect(document.activeElement).toBe(
      screen.getByRole("textbox", { name: "month" }),
    );
  });

  test("disabled and error states", async () => {
    const onChange = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Input.Date disabled onChange={onChange} withCalendar />
        <Input.Date error />
      </>,
    );
    const [disabledGroup, errorGroup] = screen.getAllByRole("group");
    for (const seg of within(disabledGroup!).getAllByRole("textbox")) {
      expect((seg as HTMLInputElement).disabled).toBe(true);
    }
    await user.type(
      within(disabledGroup!).getByRole("textbox", { name: "month" }),
      "1",
    );
    expect(onChange).not.toHaveBeenCalled();
    expect(
      (
        within(disabledGroup!).getByRole("button", {
          name: "Open calendar",
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    expect(errorGroup!.getAttribute("aria-invalid")).toBe("true");
    expect(disabledGroup!.hasAttribute("aria-invalid")).toBe(false);
  });

  test("posts an ISO value through a hidden input when named", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(<Input.Date name="dob" />);
    const hidden =
      container.querySelector<HTMLInputElement>('input[name="dob"]');
    expect(hidden?.value).toBe("");
    await user.click(screen.getByRole("textbox", { name: "month" }));
    await user.keyboard("02032001");
    expect(hidden?.value).toBe(new Date(2001, 1, 3).toISOString());
  });

  test("calendar button opens a picker and selecting a day fills the field", async () => {
    const onChange = mock((_d: Date | undefined) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Input.Date
        withCalendar
        value={new Date(2024, 5, 10)}
        onChange={onChange}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Open calendar" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    const grid = await screen.findByRole("grid");
    await user.click(within(grid).getByText("20"));

    const picked = onChange.mock.calls.at(-1)?.[0];
    expect(picked?.getDate()).toBe(20);
    expect(
      (screen.getByRole("textbox", { name: "day" }) as HTMLInputElement).value,
    ).toBe("20");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });
});
