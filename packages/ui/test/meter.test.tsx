import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Meter } from "../src/components/meter";

describe("Meter", () => {
  test("exposes a labelled meter with its value", () => {
    render(<Meter label="Storage" value={40} />);
    const meter = screen.getByRole("meter", { name: "Storage" });
    expect(meter.getAttribute("aria-valuenow")).toBe("40");
    expect(screen.getByText("40%")).toBeTruthy();
  });

  test("respects min/max and hides the value when showValue is false", () => {
    const { container } = render(
      <Meter
        aria-label="Seats"
        value={3}
        minValue={0}
        maxValue={4}
        showValue={false}
      />,
    );
    const meter = screen.getByRole("meter", { name: "Seats" });
    expect(meter.getAttribute("aria-valuemax")).toBe("4");
    expect(screen.queryByText("75%")).toBeNull();
    const fill = container.querySelector<HTMLElement>(".meter-fill");
    expect(fill?.style.transform).toBe("translateX(-25%)");
  });
});
