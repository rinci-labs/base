import { describe, expect, mock, spyOn, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import { Avatar } from "../src/components/avatar";

describe("Avatar", () => {
  test("renders the image with its alt text", () => {
    render(
      <Avatar>
        <Avatar.Image src="/ada.png" alt="Ada Lovelace" />
      </Avatar>,
    );
    const img = screen.getByRole("img", { name: "Ada Lovelace" });
    expect(img.getAttribute("src")).toBe("/ada.png");
  });

  test("renders fallback initials", () => {
    render(
      <Avatar size="lg" className="ring-2" data-testid="avatar">
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar>,
    );
    expect(screen.getByText("AL")).toBeTruthy();
    const root = screen.getByTestId("avatar");
    expect(root.className).toContain("ring-2");
    expect(root.className).toContain("h-12");
  });

  function WithFallback({ src }: { src?: string }) {
    return (
      <Avatar>
        <Avatar.Image
          alt="Ada Lovelace"
          onError={onError}
          {...(src ? { src } : {})}
        />
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar>
    );
  }
  const onError = mock(() => {});

  test("shows either the image or the fallback", () => {
    const { rerender } = render(<WithFallback src="/ada.png" />);
    expect(screen.queryByText("AL")).toBeNull();

    fireEvent.error(screen.getByRole("img"));
    expect(onError).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("AL")).toBeTruthy();

    // A new source gets its own try.
    rerender(<WithFallback src="/ada-2.png" />);
    expect(screen.getByRole("img").getAttribute("src")).toBe("/ada-2.png");
    expect(screen.queryByText("AL")).toBeNull();
  });

  test("shows the fallback without a source", () => {
    render(<WithFallback />);
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("AL")).toBeTruthy();
  });

  test("notices an image that failed before it was mounted", async () => {
    const decode = spyOn(
      HTMLImageElement.prototype,
      "decode",
    ).mockImplementation(() => Promise.reject(new Error("broken")));
    try {
      render(<WithFallback src="/ada.png" />);
      expect(await screen.findByText("AL")).toBeTruthy();
      expect(screen.queryByRole("img")).toBeNull();
    } finally {
      decode.mockRestore();
    }
  });
});
