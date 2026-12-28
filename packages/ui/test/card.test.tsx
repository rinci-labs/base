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

  test.each([
    ["Card.Row", Card.Row],
    ["Card.LayerRow", Card.LayerRow],
    ["Card.GroupRow", Card.GroupRow],
  ])("a clickable %s works from the keyboard", async (_name, Row) => {
    const onClick = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(<Row onClick={onClick}>Billing</Row>);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Billing" }),
    );
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  test("a clickable row with a control keeps the two apart", async () => {
    const onClick = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Card.Row
        onClick={onClick}
        action={<input aria-label="Note" />}
        data-testid="row"
      >
        Billing
      </Card.Row>,
    );
    expect(screen.getByTestId("row").hasAttribute("role")).toBe(false);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Billing" }),
    );
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);

    await user.tab();
    expect(document.activeElement).toBe(screen.getByLabelText("Note"));
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("a row without onClick stays out of the tab order", () => {
    render(<Card.Row data-testid="row">Billing</Card.Row>);
    expect(screen.getByTestId("row").hasAttribute("tabindex")).toBe(false);
    expect(screen.queryByRole("button")).toBeNull();
  });

  test("a row the caller made a control is left alone", () => {
    render(
      <Card.Row role="link" tabIndex={0} onClick={() => {}}>
        Billing
      </Card.Row>,
    );
    expect(screen.getByRole("link", { name: "Billing" })).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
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
