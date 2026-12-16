import { describe, expect, mock, test } from "bun:test";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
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
