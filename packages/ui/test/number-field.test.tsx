import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { NumberField } from "../src/components/number-field";

describe("NumberField", () => {
  test("increments and decrements with the stepper buttons", async () => {
    const user = userEvent.setup({ delay: null });
    render(<NumberField label="Quantity" defaultValue={1} minValue={0} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });

    await user.click(screen.getByRole("button", { name: /Increase/i }));
    await user.click(screen.getByRole("button", { name: /Increase/i }));
    expect((input as HTMLInputElement).value).toBe("3");

    await user.click(screen.getByRole("button", { name: /Decrease/i }));
    expect((input as HTMLInputElement).value).toBe("2");
  });

  test("arrow keys step the value and respect minValue", async () => {
    const user = userEvent.setup({ delay: null });
    render(<NumberField label="Count" defaultValue={1} minValue={0} />);
    const input = screen.getByRole("textbox", { name: "Count" });

    await user.click(input);
    await user.keyboard("{ArrowUp}");
    expect((input as HTMLInputElement).value).toBe("2");
    await user.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
    expect((input as HTMLInputElement).value).toBe("0");
  });

  test("typing a value commits it on blur in controlled use", async () => {
    const user = userEvent.setup({ delay: null });
    const onChange = mock((_value: number) => {});
    function Controlled() {
      const [value, setValue] = React.useState(5);
      return (
        <>
          <NumberField
            label="Amount"
            value={value}
            onChange={(next) => {
              onChange(next);
              setValue(next);
            }}
          />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    const input = screen.getByRole("textbox", { name: "Amount" });

    await user.clear(input);
    await user.type(input, "42");
    await user.tab();

    expect(onChange).toHaveBeenLastCalledWith(42);
    expect(screen.getByRole("status").textContent).toBe("42");
  });

  test("disabled blocks input and stepper buttons", async () => {
    const user = userEvent.setup({ delay: null });
    render(<NumberField label="Locked" defaultValue={5} isDisabled />);
    const input = screen.getByRole("textbox", {
      name: "Locked",
    }) as HTMLInputElement;
    expect(input.disabled).toBe(true);

    await user.click(screen.getByRole("button", { name: /Increase/i }));
    expect(input.value).toBe("5");
  });

  test("errorMessage marks the field invalid and describes it", () => {
    render(
      <NumberField
        label="Seats"
        defaultValue={0}
        errorMessage="Pick at least one."
      />,
    );
    const input = screen.getByRole("textbox", { name: "Seats" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    const describedBy = input.getAttribute("aria-describedby") ?? "";
    const message = screen.getByText("Pick at least one.");
    expect(describedBy.split(" ")).toContain(message.id);
  });

  test("validate marks the field invalid and shows its message", () => {
    render(
      <NumberField
        label="Seats"
        defaultValue={0}
        validationBehavior="aria"
        validate={(value) => (value < 1 ? "Too low" : null)}
      />,
    );
    expect(
      screen
        .getByRole("textbox", { name: "Seats" })
        .getAttribute("aria-invalid"),
    ).toBe("true");
    expect(screen.getByText("Too low")).toBeTruthy();
  });

  test("hideStepper removes the buttons", () => {
    render(<NumberField label="Plain" defaultValue={1} hideStepper />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
