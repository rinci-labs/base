import { describe, expect, mock, test } from "bun:test";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Dialog } from "../src/components/dialog";
import { HoverCard } from "../src/components/hover-card";

const wait = (ms: number) =>
  act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

function Card(props: React.ComponentProps<typeof HoverCard>) {
  return (
    <HoverCard openDelay={10} closeDelay={10} {...props}>
      <HoverCard.Trigger>
        <button type="button">@rinci</button>
      </HoverCard.Trigger>
      <HoverCard.Content>
        <p>Card body</p>
      </HoverCard.Content>
    </HoverCard>
  );
}

const trigger = () => screen.getByRole("button", { name: "@rinci" });

describe("HoverCard", () => {
  test("opens after the delay on hover and closes on leave", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Card openDelay={40} />);

    await user.hover(trigger());
    expect(screen.queryByText("Card body")).toBeNull();
    await wait(60);
    expect(screen.getByText("Card body")).toBeTruthy();

    await user.unhover(trigger());
    await wait(40);
    expect(screen.queryByText("Card body")).toBeNull();
  });

  test("stays open while the pointer moves onto the card", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Card closeDelay={40} />);

    await user.hover(trigger());
    await wait(30);
    await user.unhover(trigger());
    await user.hover(screen.getByText("Card body"));
    await wait(60);
    expect(screen.getByText("Card body")).toBeTruthy();
  });

  test("opens on keyboard focus, closes on blur, and Escape dismisses it", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Card />);

    await user.tab();
    expect(document.activeElement).toBe(trigger());
    await wait(30);
    expect(screen.getByText("Card body")).toBeTruthy();

    await user.keyboard("{Escape}");
    await wait(30);
    expect(screen.queryByText("Card body")).toBeNull();
    expect(document.activeElement).toBe(trigger());

    await user.tab({ shift: true });
    await user.tab();
    await wait(30);
    expect(screen.getByText("Card body")).toBeTruthy();
    await user.tab();
    await wait(30);
    expect(screen.queryByText("Card body")).toBeNull();
  });

  test("controlled open state reports changes and follows the parent", async () => {
    const onOpenChange = mock((_open: boolean) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <Card
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
          />
          <button type="button" onClick={() => setOpen(true)}>
            Show
          </button>
        </>
      );
    }
    render(<Controlled />);

    await user.click(screen.getByRole("button", { name: "Show" }));
    expect(screen.getByText("Card body")).toBeTruthy();
    expect(onOpenChange).not.toHaveBeenCalled();

    await user.hover(trigger());
    await user.unhover(trigger());
    await wait(30);
    expect(onOpenChange.mock.calls.at(-1)?.[0]).toBe(false);
    expect(screen.queryByText("Card body")).toBeNull();
  });

  test("defaultOpen renders the card immediately", () => {
    render(<Card defaultOpen />);
    expect(screen.getByText("Card body")).toBeTruthy();
  });
});

describe("HoverCard dismissal", () => {
  test("clicking inside the card keeps it open until the pointer leaves", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Card closeDelay={40} />);

    await user.click(trigger());
    await wait(30);
    await user.click(screen.getByText("Card body"));
    await wait(80);
    expect(screen.getByText("Card body")).toBeTruthy();

    await user.unhover(screen.getByText("Card body"));
    await wait(80);
    expect(screen.queryByText("Card body")).toBeNull();
  });

  test("Escape closes a card opened by hover", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Card />);

    await user.hover(trigger());
    await wait(30);
    expect(screen.getByText("Card body")).toBeTruthy();
    expect(document.activeElement).toBe(document.body);

    await user.keyboard("{Escape}");
    expect(screen.queryByText("Card body")).toBeNull();
  });

  test("Escape closes the card and leaves the dialog around it open", async () => {
    const user = userEvent.setup({ delay: null });
    const onOpenChange = mock((_open: boolean) => {});
    render(
      <Dialog open onOpenChange={onOpenChange}>
        <Dialog.Content aria-label="Profile">
          <Card />
        </Dialog.Content>
      </Dialog>,
    );
    await wait(80);

    // Focus on the trigger.
    act(() => trigger().blur());
    act(() => trigger().focus());
    await wait(30);
    expect(screen.getByText("Card body")).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Card body")).toBeNull();
    expect(onOpenChange).not.toHaveBeenCalled();

    // Focus elsewhere in the dialog.
    act(() => trigger().blur());
    await user.hover(trigger());
    await wait(30);
    expect(screen.getByText("Card body")).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Card body")).toBeNull();
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  test("a tap outside closes the card, a tap inside does not", async () => {
    render(<Card defaultOpen />);
    const touch = { pointerType: "touch" };

    fireEvent.pointerDown(screen.getByText("Card body"), touch);
    await wait(30);
    expect(screen.getByText("Card body")).toBeTruthy();

    fireEvent.pointerDown(document.body, touch);
    await wait(30);
    expect(screen.queryByText("Card body")).toBeNull();
  });
});
