import { describe, expect, test } from "bun:test";
import { render } from "@testing-library/react";
import { Skeleton } from "../src/components/skeleton";

describe("Skeleton", () => {
  test("is hidden from assistive technology and applies the variant", () => {
    const { container } = render(
      <Skeleton variant="circle" className="size-10" />,
    );
    const skeleton = container.firstElementChild as HTMLElement;
    expect(skeleton.getAttribute("aria-hidden")).toBe("true");
    expect(skeleton.className).toContain("rounded-full");
    expect(skeleton.className).toContain("size-10");
  });

  test("Skeleton.Text renders the requested lines and shortens the last", () => {
    const { container } = render(
      <Skeleton.Text lines={4} lastLineWidth="40%" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("aria-hidden")).toBe("true");
    const lines = root.children;
    expect(lines.length).toBe(4);
    expect((lines[3] as HTMLElement).style.width).toBe("40%");
    expect((lines[0] as HTMLElement).style.width).toBe("");
  });

  test("Skeleton.Text renders at least one line", () => {
    const { container } = render(<Skeleton.Text lines={0} />);
    expect(container.firstElementChild?.children.length).toBe(1);
  });
});
