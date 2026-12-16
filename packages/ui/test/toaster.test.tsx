import { afterEach, describe, expect, test } from "bun:test";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "../src/components/toast";
import { Toaster } from "../src/components/toaster";

afterEach(() => {
  act(() => {
    toast.dismiss();
  });
});

function toasterList() {
  const list = document.querySelector<HTMLElement>("[data-sonner-toaster]");
  if (!list) throw new Error("toaster list not rendered");
  return list;
}

/**
 * Sonner removes a toast through a chain of animation frames and timers. Each
 * step's state update is flushed when its act() scope ends, so wait in short
 * act() slices rather than one long one.
 */
async function waitForRemoval(text: string) {
  for (let i = 0; i < 20 && screen.queryByText(text); i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
  }
  expect(screen.queryByText(text)).toBeNull();
}

describe("Toaster", () => {
  test("renders a labelled notifications region", () => {
    render(<Toaster />);
    expect(screen.getByRole("region", { name: /Notifications/ })).toBeTruthy();
  });

  test("defaults to bottom-right with the configured width", async () => {
    render(<Toaster width="30rem" />);
    act(() => {
      toast("Hello");
    });
    await screen.findByText("Hello");
    const list = toasterList();
    expect(list.getAttribute("data-y-position")).toBe("bottom");
    expect(list.getAttribute("data-x-position")).toBe("right");
    expect(list.style.getPropertyValue("--width")).toBe("30rem");
  });

  test("passes Sonner props through (position)", async () => {
    render(<Toaster position="top-center" />);
    act(() => {
      toast("Top");
    });
    await screen.findByText("Top");
    expect(toasterList().getAttribute("data-y-position")).toBe("top");
    expect(toasterList().getAttribute("data-x-position")).toBe("center");
  });

  test("closeButton adds a working close button", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Toaster closeButton />);
    act(() => {
      toast("Closable");
    });
    await screen.findByText("Closable");
    await user.click(screen.getByRole("button", { name: /close/i }));
    await waitForRemoval("Closable");
  });

  test("merges custom toast classNames with the defaults", async () => {
    render(<Toaster toastOptions={{ classNames: { title: "my-title" } }} />);
    act(() => {
      toast("Styled");
    });
    const title = await screen.findByText("Styled");
    expect(title.className).toContain("my-title");
    // The default toast surface classes are kept.
    expect(title.closest("[data-sonner-toast]")?.className).toContain(
      "!bg-background",
    );
  });
});
