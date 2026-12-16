import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Badge, badgeVariants } from "../src/components/badge";

describe("Badge", () => {
  test("renders its content with the default variant", () => {
    render(<Badge>New</Badge>);
    const badge = screen.getByText("New");
    expect(badge.tagName).toBe("SPAN");
    expect(badge.className).toBe(badgeVariants());
  });

  test("applies variant, size, className and attributes", () => {
    render(
      <Badge variant="success" size="lg" className="extra" title="Paid">
        Paid
      </Badge>,
    );
    const badge = screen.getByTitle("Paid");
    expect(badge.className).toContain("extra");
    expect(badge.className).toContain("text-success");
    expect(badge.className).toContain("text-sm");
  });
});
