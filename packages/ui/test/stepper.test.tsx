import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Stepper } from "../src/components/stepper";

function steps(activeStep: number, orientation?: "horizontal" | "vertical") {
  return (
    <Stepper
      activeStep={activeStep}
      aria-label="Checkout"
      {...(orientation ? { orientation } : {})}
    >
      <Stepper.Item title="Cart" description="Review items" />
      <Stepper.Item title="Shipping" />
      <Stepper.Item title="Payment" />
    </Stepper>
  );
}

describe("Stepper", () => {
  test("renders an ordered list with statuses derived from activeStep", () => {
    render(steps(1));
    const list = screen.getByRole("list", { name: "Checkout" });
    expect(list.tagName).toBe("OL");
    const items = screen.getAllByRole("listitem");
    expect(items.map((item) => item.getAttribute("data-status"))).toEqual([
      "complete",
      "current",
      "upcoming",
    ]);
    expect(screen.getByText("Review items")).toBeTruthy();
  });

  test("marks only the current step with aria-current", () => {
    const { rerender } = render(steps(0));
    let items = screen.getAllByRole("listitem");
    expect(items[0]?.getAttribute("aria-current")).toBe("step");
    expect(items[1]?.hasAttribute("aria-current")).toBe(false);

    rerender(steps(2));
    items = screen.getAllByRole("listitem");
    expect(items[0]?.hasAttribute("aria-current")).toBe(false);
    expect(items[2]?.getAttribute("aria-current")).toBe("step");
  });

  test("finished steps are announced as completed, in any language", () => {
    const { rerender } = render(steps(2));
    const items = screen.getAllByRole("listitem");
    expect(items[0]?.textContent).toContain(", completed");
    expect(items[1]?.textContent).toContain(", completed");
    expect(items[2]?.textContent).not.toContain("completed");

    rerender(
      <Stepper activeStep={1} completeLabel="selesai">
        <Stepper.Item title="Akun" />
        <Stepper.Item title="Pembayaran" />
      </Stepper>,
    );
    expect(screen.getAllByRole("listitem")[0]?.textContent).toContain(
      ", selesai",
    );
  });

  test("shows step numbers, then a check once complete", () => {
    render(steps(1));
    const [first, second] = screen.getAllByRole("listitem");
    expect(first?.querySelector("svg")).toBeTruthy();
    expect(second?.textContent).toContain("2");
  });

  test("status and icon props override the derived state", () => {
    render(
      <Stepper activeStep={0}>
        <Stepper.Item title="One" status="complete" />
        <Stepper.Item title="Two" icon={<span>★</span>} />
      </Stepper>,
    );
    const [one, two] = screen.getAllByRole("listitem");
    expect(one?.getAttribute("data-status")).toBe("complete");
    expect(one?.hasAttribute("aria-current")).toBe(false);
    expect(two?.textContent).toContain("★");
  });

  test("vertical orientation keeps statuses and stacks steps", () => {
    render(steps(1, "vertical"));
    const list = screen.getByRole("list", { name: "Checkout" });
    expect(list.className).toContain("flex-col");
    expect(
      screen.getAllByRole("listitem")[1]?.getAttribute("aria-current"),
    ).toBe("step");
  });
});
