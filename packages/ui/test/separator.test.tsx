import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Separator } from "../src/components/separator";

describe("Separator", () => {
  test("renders a horizontal separator by default", () => {
    const { container } = render(<Separator />);
    const separator = container.firstElementChild as HTMLElement;
    // A horizontal separator is an <hr>, which has the separator role natively.
    expect(separator.tagName).toBe("HR");
    expect(separator.className).toContain("h-px");
  });

  test("vertical orientation sets the role and aria-orientation", () => {
    render(<Separator orientation="vertical" className="mx-2" />);
    const separator = screen.getByRole("separator");
    expect(separator.getAttribute("aria-orientation")).toBe("vertical");
    expect(separator.className).toContain("w-px");
    expect(separator.className).toContain("mx-2");
  });
});
