import { afterEach, beforeEach, describe, expect, mock, test } from "bun:test";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { SwipeButton } from "../src/components/swipe-button";
import { mockLayout, mockReducedMotion } from "./_mocks";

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

describe("SwipeButton with a layout", () => {
  let restoreLayout = () => {};
  beforeEach(() => {
    restoreLayout = mockLayout({
      offsetWidth: (node) =>
        node.getAttribute("role") === "slider" ? 44 : 300,
    });
  });
  afterEach(() => restoreLayout());

  const thumb = () => screen.getByRole("slider");
  const wait = (ms: number) =>
    act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  const pointer = (clientX: number) => ({
    pointerId: 1,
    isPrimary: true,
    buttons: 1,
    clientX,
  });

  test("holding Enter for the whole hold succeeds", async () => {
    const onSuccess = mock(() => {});
    render(<Example hold={50} resetOnSuccess={false} onSuccess={onSuccess} />);
    fireEvent.keyDown(thumb(), { key: "Enter" });
    await wait(150);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  test.each(["Enter", " "])(
    "releasing %p before the hold ends fails",
    async (key) => {
      const onSuccess = mock(() => {});
      const onFail = mock(() => {});
      render(<Example hold={50} onSuccess={onSuccess} onFail={onFail} />);
      fireEvent.keyDown(thumb(), { key });
      fireEvent.keyUp(thumb(), { key });
      await wait(150);
      expect(onSuccess).not.toHaveBeenCalled();
      expect(onFail).toHaveBeenCalledTimes(1);
      expect(thumb().getAttribute("aria-valuenow")).toBe("0");
    },
  );

  test("an arrow key that reaches the end has to stay down too", async () => {
    const onSuccess = mock(() => {});
    render(<Example hold={50} threshold={0.01} onSuccess={onSuccess} />);
    fireEvent.keyDown(thumb(), { key: "ArrowRight" });
    fireEvent.keyUp(thumb(), { key: "ArrowRight" });
    await wait(150);
    expect(onSuccess).not.toHaveBeenCalled();
  });

  test("losing focus cancels a keyboard hold", async () => {
    const onSuccess = mock(() => {});
    render(<Example hold={50} onSuccess={onSuccess} />);
    fireEvent.keyDown(thumb(), { key: "Enter" });
    fireEvent.blur(thumb());
    await wait(150);
    expect(onSuccess).not.toHaveBeenCalled();
  });

  test("disabling the button cancels a hold", async () => {
    const onSuccess = mock(() => {});
    const { rerender } = render(<Example hold={50} onSuccess={onSuccess} />);
    fireEvent.keyDown(thumb(), { key: "Enter" });
    rerender(<Example hold={50} onSuccess={onSuccess} disabled />);
    await wait(150);
    expect(onSuccess).not.toHaveBeenCalled();
  });

  test("disabling the button cancels a drag", () => {
    const onSuccess = mock(() => {});
    const { rerender } = render(<Example onSuccess={onSuccess} />);
    fireEvent.pointerDown(thumb(), pointer(0));
    fireEvent.pointerMove(thumb(), pointer(100));
    expect(thumb().getAttribute("aria-valuenow")).not.toBe("0");

    rerender(<Example onSuccess={onSuccess} disabled />);
    fireEvent.pointerMove(thumb(), pointer(290));
    expect(onSuccess).not.toHaveBeenCalled();
    expect(thumb().getAttribute("aria-valuenow")).toBe("0");
  });

  test("the hold ring is as long as the circle it is drawn on", () => {
    render(<Example hold={1000} />);
    fireEvent.keyDown(thumb(), { key: "Enter" });
    const ring = thumb().querySelector("circle[stroke-dasharray]");
    const length = Number(ring?.getAttribute("stroke-dasharray"));
    const radius = Number(ring?.getAttribute("r"));
    fireEvent.keyUp(thumb(), { key: "Enter" });

    expect(radius).toBe(19);
    expect(length).toBeCloseTo(2 * Math.PI * radius, 3);
  });

  test("the thumb does not animate with reduced motion", () => {
    const restoreMotion = mockReducedMotion();
    try {
      render(<Example />);
      expect(thumb().style.transition).toBe("none");
    } finally {
      restoreMotion();
    }
  });
});
