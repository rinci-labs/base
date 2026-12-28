import { describe, expect, mock, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Resizable } from "../src/components/resizable";

function panelBasis(name: string) {
  return (screen.getByText(name) as HTMLElement).style.flexBasis;
}

describe("Resizable", () => {
  test("renders panels at the default sizes with a separator handle", () => {
    render(
      <Resizable defaultSizes={[35, 65]}>
        <Resizable.Panel>Sidebar</Resizable.Panel>
        <Resizable.Handle withGrip />
        <Resizable.Panel>Content</Resizable.Panel>
      </Resizable>,
    );
    expect(panelBasis("Sidebar")).toBe("35%");
    expect(panelBasis("Content")).toBe("65%");
    const handle = screen.getByRole("separator", { name: "Resize panels" });
    expect(handle.getAttribute("aria-valuenow")).toBe("35");
    expect(handle.getAttribute("aria-orientation")).toBe("vertical");
  });

  test("splits evenly without defaultSizes", () => {
    render(
      <Resizable>
        <Resizable.Panel>A</Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel>B</Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel>C</Resizable.Panel>
      </Resizable>,
    );
    expect(screen.getAllByRole("separator").length).toBe(2);
    expect(Number.parseFloat(panelBasis("B"))).toBeCloseTo(33.33, 1);
  });

  test("arrow keys resize the panels and report the new sizes", async () => {
    const user = userEvent.setup({ delay: null });
    const onSizesChange = mock((_sizes: number[]) => {});
    render(
      <Resizable defaultSizes={[50, 50]} onSizesChange={onSizesChange}>
        <Resizable.Panel>Left</Resizable.Panel>
        <Resizable.Handle keyboardStep={10} />
        <Resizable.Panel>Right</Resizable.Panel>
      </Resizable>,
    );
    const handle = screen.getByRole("separator");

    await user.tab();
    expect(document.activeElement).toBe(handle);
    await user.keyboard("{ArrowRight}");
    expect(onSizesChange).toHaveBeenLastCalledWith([60, 40]);
    expect(panelBasis("Left")).toBe("60%");
    expect(handle.getAttribute("aria-valuenow")).toBe("60");

    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(panelBasis("Left")).toBe("40%");
  });

  test("minSize stops a panel from shrinking further", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Resizable defaultSizes={[40, 60]}>
        <Resizable.Panel minSize={30}>Left</Resizable.Panel>
        <Resizable.Handle keyboardStep={8} />
        <Resizable.Panel minSize={50}>Right</Resizable.Panel>
      </Resizable>,
    );

    await user.tab();
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(panelBasis("Left")).toBe("30%");

    await user.keyboard("{ArrowRight}{ArrowRight}{ArrowRight}");
    expect(panelBasis("Left")).toBe("50%");
    expect(panelBasis("Right")).toBe("50%");
  });

  test("vertical direction uses up and down arrows", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Resizable direction="vertical" defaultSizes={[50, 50]}>
        <Resizable.Panel>Top</Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel>Bottom</Resizable.Panel>
      </Resizable>,
    );
    const handle = screen.getByRole("separator");
    expect(handle.getAttribute("aria-orientation")).toBe("horizontal");

    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(panelBasis("Top")).toBe("50%");
    await user.keyboard("{ArrowDown}");
    expect(panelBasis("Top")).toBe("54%");
    await user.keyboard("{ArrowUp}{ArrowUp}");
    expect(panelBasis("Top")).toBe("46%");
  });

  test.skip("dragging the handle resizes the panels", () => {
    // happy-dom has no layout: the container measures 0px, so drags are ignored.
  });

  describe("dragging", () => {
    function setup() {
      const onSizesChange = mock((_sizes: number[]) => {});
      const { container, unmount } = render(
        <Resizable defaultSizes={[50, 50]} onSizesChange={onSizesChange}>
          <Resizable.Panel>Left</Resizable.Panel>
          <Resizable.Handle />
          <Resizable.Panel>Right</Resizable.Panel>
        </Resizable>,
      );
      const root = container.firstElementChild as HTMLElement;
      root.getBoundingClientRect = () => new DOMRect(0, 0, 200, 100);
      return { onSizesChange, unmount, handle: screen.getByRole("separator") };
    }
    const move = (clientX: number, pointerId = 1) =>
      fireEvent.pointerMove(document.body, { pointerId, clientX });

    test("follows its own pointer until that one is released", () => {
      const { handle, onSizesChange } = setup();
      fireEvent.pointerDown(handle, { pointerId: 1, clientX: 100 });
      move(120);
      expect(onSizesChange).toHaveBeenLastCalledWith([60, 40]);

      move(20, 2);
      fireEvent.pointerUp(document.body, { pointerId: 2 });
      expect(onSizesChange).toHaveBeenCalledTimes(1);
      move(140);
      expect(onSizesChange).toHaveBeenLastCalledWith([70, 30]);

      fireEvent.pointerUp(document.body, { pointerId: 1 });
      move(100);
      expect(onSizesChange).toHaveBeenCalledTimes(2);
    });

    test("stops when the browser cancels the pointer", () => {
      const { handle, onSizesChange } = setup();
      fireEvent.pointerDown(handle, { pointerId: 1, clientX: 100 });
      expect(document.body.style.cursor).toBe("col-resize");

      fireEvent.pointerCancel(document.body, { pointerId: 1 });
      move(120);
      expect(onSizesChange).not.toHaveBeenCalled();
      expect(document.body.style.cursor).toBe("");
    });

    test("stops when the panels unmount", () => {
      const { handle, onSizesChange, unmount } = setup();
      fireEvent.pointerDown(handle, { pointerId: 1, clientX: 100 });
      unmount();
      move(120);
      expect(onSizesChange).not.toHaveBeenCalled();
      expect(document.body.style.cursor).toBe("");
    });

    test("ignores the secondary mouse button", () => {
      const { handle, onSizesChange } = setup();
      fireEvent.pointerDown(handle, { pointerId: 1, button: 2, clientX: 100 });
      move(120);
      expect(onSizesChange).not.toHaveBeenCalled();
    });
  });
});
