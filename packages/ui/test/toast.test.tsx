import { afterEach, describe, expect, mock, test } from "bun:test";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "../src/components/toast";
import { Toaster } from "../src/components/toaster";

afterEach(() => {
  act(() => {
    toast.dismiss();
  });
});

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

describe("toast", () => {
  test("toast() shows the message in a mounted Toaster", async () => {
    render(<Toaster />);
    act(() => {
      toast("Profile saved", { description: "All changes are live." });
    });
    expect(await screen.findByText("Profile saved")).toBeTruthy();
    expect(screen.getByText("All changes are live.")).toBeTruthy();
  });

  test("typed variants render with their type", async () => {
    render(<Toaster />);
    act(() => {
      toast.error("Upload failed");
    });
    const title = await screen.findByText("Upload failed");
    expect(
      title.closest("[data-sonner-toast]")?.getAttribute("data-type"),
    ).toBe("error");
  });

  test("toast.confirm shows both buttons and calls onConfirm", async () => {
    const onConfirm = mock(() => {});
    const onCancel = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(<Toaster />);
    act(() => {
      toast.confirm("Delete project?", {
        description: "This cannot be undone.",
        confirmLabel: "Delete",
        onConfirm,
        onCancel,
      });
    });
    await user.click(await screen.findByRole("button", { name: "Delete" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onCancel).not.toHaveBeenCalled();
  });

  test("toast.confirm cancel calls onCancel with the default label", async () => {
    const onCancel = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(<Toaster />);
    act(() => {
      toast.confirm("Leave page?", { onCancel });
    });
    expect(await screen.findByRole("button", { name: "Confirm" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  test("toast.dismiss removes a toast by id", async () => {
    render(<Toaster />);
    let id: string | number = "";
    act(() => {
      id = toast("Temporary");
    });
    await screen.findByText("Temporary");
    act(() => {
      toast.dismiss(id);
    });
    // Sonner removes the node after its exit animation.
    await waitForRemoval("Temporary");
  });
});
