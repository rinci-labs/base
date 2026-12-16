import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../src/components/button";

describe("Button", () => {
  test("calls onPress on click and on Enter", async () => {
    const onPress = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(<Button onPress={onPress}>Save</Button>);

    await user.click(screen.getByRole("button", { name: "Save" }));
    await user.keyboard("{Enter}");

    expect(onPress).toHaveBeenCalledTimes(2);
  });

  test("does not fire when disabled or loading", async () => {
    const onPress = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <Button onPress={onPress} disabled>
          Disabled
        </Button>
        <Button onPress={onPress} loading>
          Loading
        </Button>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Disabled" }));
    await user.click(screen.getByRole("button", { name: /Loading/ }));

    expect(onPress).not.toHaveBeenCalled();
    const loading = screen.getByRole("button", { name: /Loading/ });
    // Pending keeps the button focusable, so focus is not lost mid-submit.
    expect(loading.hasAttribute("disabled")).toBe(false);
    expect(loading.hasAttribute("data-pending")).toBe(true);
  });

  test("renders a link when href is set", () => {
    render(<Button href="/docs">Docs</Button>);
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link.getAttribute("href")).toBe("/docs");
  });
});
