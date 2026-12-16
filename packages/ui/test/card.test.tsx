import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Card, Group } from "../src/components/card";

describe("Card", () => {
  test("renders header, title, description, content and footer", () => {
    render(
      <Card data-testid="card" className="max-w-sm">
        <Card.Header action={<span>Action</span>}>
          <Card.Title>Plan</Card.Title>
          <Card.Description>Your current plan.</Card.Description>
        </Card.Header>
        <Card.Content>Pro</Card.Content>
        <Card.Footer>Footer</Card.Footer>
      </Card>,
    );
    expect(screen.getByRole("heading", { name: "Plan" })).toBeTruthy();
    expect(screen.getByText("Your current plan.")).toBeTruthy();
    expect(screen.getByText("Action")).toBeTruthy();
    expect(screen.getByTestId("card").className).toContain("max-w-sm");
  });

  test("a clickable row calls onClick", async () => {
    const onClick = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Card>
        <Card.Row onClick={onClick} action=">">
          Billing
        </Card.Row>
      </Card>,
    );
    await user.click(screen.getByText("Billing"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("a group row label is associated with its control", () => {
    render(
      <Group label="Settings" hint="Saved automatically">
        <Group.Row label="Email" htmlFor="email" required>
          <input id="email" />
        </Group.Row>
      </Group>,
    );
    expect(screen.getByLabelText(/Email/)).toBe(
      document.getElementById("email") as HTMLElement,
    );
    expect(screen.getByText("Settings")).toBeTruthy();
    expect(screen.getByText("Saved automatically")).toBeTruthy();
  });
});
