import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Alert } from "../src/components/alert";

describe("Alert", () => {
  test("renders an alert role with title and description", () => {
    render(
      <Alert>
        <Alert.Icon>!</Alert.Icon>
        <Alert.Body>
          <Alert.Title>Heads up</Alert.Title>
          <Alert.Description>Your trial ends soon.</Alert.Description>
        </Alert.Body>
      </Alert>,
    );
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toContain("Heads up");
    expect(alert.textContent).toContain("Your trial ends soon.");
    expect(screen.getByRole("heading", { name: "Heads up" })).toBeTruthy();
  });

  test("applies the variant and passes through className and attributes", () => {
    render(
      <>
        <Alert data-testid="default">Default</Alert>
        <Alert
          variant="destructive"
          className="custom"
          data-testid="destructive"
          aria-live="assertive"
        >
          Failed
        </Alert>
      </>,
    );
    const destructive = screen.getByTestId("destructive");
    expect(destructive.className).toContain("custom");
    expect(destructive.getAttribute("aria-live")).toBe("assertive");
    expect(destructive.className).not.toBe(
      screen.getByTestId("default").className,
    );
  });
});
