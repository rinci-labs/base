import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Progress } from "../src/components/progress";

describe("Progress", () => {
  test("exposes the value as a progressbar", () => {
    render(<Progress aria-label="Upload" value={40} />);
    const bar = screen.getByRole("progressbar", { name: "Upload" });
    expect(bar.getAttribute("aria-valuenow")).toBe("40");
    expect(bar.getAttribute("aria-valuemax")).toBe("100");
    const fill = bar.querySelector(".progress-fill") as HTMLElement;
    expect(fill.style.transform).toBe("translateX(-60%)");
  });

  test("max is an alias of maxValue", () => {
    render(<Progress aria-label="Steps" value={3} max={4} />);
    const bar = screen.getByRole("progressbar", { name: "Steps" });
    expect(bar.getAttribute("aria-valuemax")).toBe("4");
    const fill = bar.querySelector(".progress-fill") as HTMLElement;
    expect(fill.style.transform).toBe("translateX(-25%)");
  });

  test("an indeterminate bar is visible and has no value", () => {
    render(<Progress aria-label="Sync" isIndeterminate />);
    const bar = screen.getByRole("progressbar", { name: "Sync" });
    expect(bar.hasAttribute("aria-valuenow")).toBe(false);
    const fill = bar.querySelector(".progress-fill") as HTMLElement;
    expect(fill.classList.contains("w-full")).toBe(true);
    expect(fill.classList.contains("animate-pulse")).toBe(true);
    expect(fill.style.transform).toBe("");
  });

  test("defaults to 0 and applies variant classes", () => {
    render(<Progress aria-label="Idle" variant="destructive" size="lg" />);
    const bar = screen.getByRole("progressbar", { name: "Idle" });
    expect(bar.getAttribute("aria-valuenow")).toBe("0");
    expect(bar.className).toContain("h-3");
    expect(bar.className).toContain("bg-destructive");
  });
});
