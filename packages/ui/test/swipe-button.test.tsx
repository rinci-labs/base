import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { SwipeButton } from "../src/components/swipe-button";

function Example(
  props: Partial<React.ComponentProps<typeof SwipeButton>> & {
    thumbRef?: React.Ref<HTMLDivElement>;
  },
) {
  const { thumbRef, ...rest } = props;
  return (
    <SwipeButton {...rest}>
      <SwipeButton.Fill />
      <SwipeButton.Track>Swipe to confirm</SwipeButton.Track>
      <SwipeButton.Overlay>Confirmed</SwipeButton.Overlay>
      <SwipeButton.Thumb ref={thumbRef}>&gt;</SwipeButton.Thumb>
    </SwipeButton>
  );
}

describe("SwipeButton", () => {
  test("renders a labelled slider at 0% with the track label", () => {
    render(<Example />);
    const thumb = screen.getByRole("slider", { name: "Swipe to confirm" });
    expect(thumb.getAttribute("aria-valuenow")).toBe("0");
    expect(thumb.getAttribute("aria-valuemin")).toBe("0");
    expect(thumb.getAttribute("aria-valuemax")).toBe("100");
    expect(screen.getByText("Swipe to confirm")).toBeTruthy();
    // The success overlay only mounts while swiping or after success.
    expect(screen.queryByText("Confirmed")).toBeNull();
  });

  test("the thumb is reachable with Tab", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("slider", { name: "Swipe to confirm" }),
    );
  });

  test("disabled exposes aria-disabled, leaves the tab order and ignores keys", async () => {
    const onSuccess = mock(() => {});
    const user = userEvent.setup({ delay: null });
    const { container } = render(
      <>
        <Example disabled onSuccess={onSuccess} />
        <button type="button">after</button>
      </>,
    );
    const thumb = screen.getByRole("slider", { name: "Swipe to confirm" });
    expect(thumb.getAttribute("aria-disabled")).toBe("true");
    expect(container.querySelector("[data-disabled]")).toBeTruthy();

    await user.tab();
    expect(document.activeElement?.textContent).toBe("after");

    await user.click(thumb);
    await user.keyboard("{Enter}{ArrowRight}");
    expect(onSuccess).not.toHaveBeenCalled();
    expect(thumb.getAttribute("aria-valuenow")).toBe("0");
  });

  test("forwards the Thumb ref to the slider element", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Example thumbRef={ref} />);
    expect<HTMLElement | null>(ref.current).toBe(
      screen.getByRole("slider", { name: "Swipe to confirm" }),
    );
  });

  test("Progress renders the current progress", () => {
    render(
      <SwipeButton>
        <SwipeButton.Thumb />
        <SwipeButton.Progress>
          {(progress) => <output>{progress}%</output>}
        </SwipeButton.Progress>
      </SwipeButton>,
    );
    expect(screen.getByRole("status").textContent).toBe("0%");
  });

  // happy-dom has no layout: offsetWidth is 0, so the track has no length
  // and the keyboard handler returns before moving the thumb.
  test.skip("Enter or ArrowRight past the threshold fires onSuccess", () => {});

  // happy-dom has no layout or pointer capture, so a drag cannot be simulated.
  test.skip("dragging the thumb past the threshold fires onSuccess", () => {});
});
