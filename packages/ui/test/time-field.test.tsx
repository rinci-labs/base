import { describe, expect, mock, test } from "bun:test";
import { Time } from "@internationalized/date";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { TimeValue } from "react-aria-components";
import { TimeField } from "../src/components/time-field";

function segments(group: HTMLElement) {
  return within(group).getAllByRole("spinbutton");
}

describe("TimeField", () => {
  test("renders a labelled group of hour, minute and AM/PM segments", () => {
    render(<TimeField label="Start" />);
    const group = screen.getByRole("group", { name: "Start" });
    const segs = segments(group);
    expect(segs.length).toBe(3);
    expect(segs[0]?.getAttribute("aria-label")).toMatch(/hour/i);
    expect(segs[1]?.getAttribute("aria-label")).toMatch(/minute/i);
  });

  // happy-dom: focusing a contenteditable DateSegment recurses through
  // Selection.collapse -> selectionchange until the stack overflows.
  test.skip("typing digits fills the segments and reports a Time (uncontrolled)", async () => {
    const onChange = mock((_v: TimeValue | null) => {});
    const user = userEvent.setup({ delay: null });
    render(<TimeField label="Start" onChange={onChange} />);
    await user.tab();
    await user.keyboard("930a");

    const value = onChange.mock.calls.at(-1)?.[0];
    expect(value?.hour).toBe(9);
    expect(value?.minute).toBe(30);
  });

  // happy-dom: focusing a contenteditable DateSegment recurses through
  // Selection.collapse -> selectionchange until the stack overflows.
  test.skip("arrow keys step the focused segment", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TimeField label="Start" defaultValue={new Time(9, 15)} />);
    const [hour, minute] = segments(
      screen.getByRole("group", { name: "Start" }),
    );
    await user.tab();
    expect<Element | null | undefined>(document.activeElement).toBe(hour);
    await user.keyboard("{ArrowUp}");
    expect(hour?.getAttribute("aria-valuenow")).toBe("10");
    await user.keyboard("{ArrowRight}{ArrowDown}");
    expect<Element | null | undefined>(document.activeElement).toBe(minute);
    expect(minute?.getAttribute("aria-valuenow")).toBe("14");
  });

  test("controlled value is shown and follows the parent", () => {
    const { rerender } = render(
      <TimeField label="End" value={new Time(13, 5)} onChange={() => {}} />,
    );
    const [hour, minute, period] = segments(
      screen.getByRole("group", { name: "End" }),
    );
    // en-US shows a 12-hour clock.
    expect(hour?.getAttribute("aria-valuenow")).toBe("1");
    expect(minute?.getAttribute("aria-valuenow")).toBe("5");
    expect(period?.textContent).toBe("PM");

    rerender(
      <TimeField label="End" value={new Time(8, 45)} onChange={() => {}} />,
    );
    expect(hour?.getAttribute("aria-valuenow")).toBe("8");
    expect(minute?.getAttribute("aria-valuenow")).toBe("45");
    expect(period?.textContent).toBe("AM");
  });

  test("disabled segments are not focusable or editable", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <TimeField label="Start" isDisabled defaultValue={new Time(9, 0)} />
        <button type="button">after</button>
      </>,
    );
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "after" }),
    );
    const [hour] = segments(screen.getByRole("group", { name: "Start" }));
    expect(hour?.getAttribute("aria-disabled")).toBe("true");
  });

  test("errorMessage marks the field invalid and describes it", () => {
    render(
      <TimeField
        label="Start"
        description="Office hours"
        errorMessage="Too early"
      />,
    );
    const [hour] = segments(screen.getByRole("group", { name: "Start" }));
    expect(hour?.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Too early")).toBeTruthy();
    // The description gives way to the error.
    expect(screen.queryByText("Office hours")).toBeNull();
    const describedBy = hour?.getAttribute("aria-describedby") ?? "";
    expect(describedBy).toContain(screen.getByText("Too early").id);
  });
});
