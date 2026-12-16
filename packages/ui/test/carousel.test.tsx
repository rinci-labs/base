import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Carousel } from "../src/components/carousel";

function Slides({ loop }: { loop?: boolean }) {
  return (
    <Carousel aria-label="Featured" {...(loop ? { loop } : {})}>
      <Carousel.Content>
        <Carousel.Item>One</Carousel.Item>
        <Carousel.Item>Two</Carousel.Item>
        <Carousel.Item>Three</Carousel.Item>
      </Carousel.Content>
      <Carousel.Previous />
      <Carousel.Next />
      <Carousel.Dots />
    </Carousel>
  );
}

const current = () =>
  screen
    .getAllByRole("button", { name: /Go to slide/ })
    .findIndex((dot) => dot.getAttribute("aria-current") === "true");
const prev = () => screen.getByRole("button", { name: "Previous slide" });
const next = () => screen.getByRole("button", { name: "Next slide" });

describe("Carousel", () => {
  test("renders a carousel region with slides and one dot per slide", () => {
    render(<Slides />);
    const region = screen.getByRole("region", { name: "Featured" });
    expect(region.getAttribute("aria-roledescription")).toBe("carousel");
    const slides = screen.getAllByRole("group");
    expect(slides).toHaveLength(3);
    expect(slides[0]!.getAttribute("aria-roledescription")).toBe("slide");
    expect(screen.getAllByRole("button", { name: /Go to slide/ })).toHaveLength(
      3,
    );
    expect(current()).toBe(0);
  });

  test("Previous is disabled on the first slide and Next on the last", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Slides />);
    expect(prev().hasAttribute("disabled")).toBe(true);
    await user.click(next());
    expect(current()).toBe(1);
    expect(prev().hasAttribute("disabled")).toBe(false);
    await user.click(next());
    expect(current()).toBe(2);
    expect(next().hasAttribute("disabled")).toBe(true);
    await user.click(prev());
    expect(current()).toBe(1);
  });

  test("dots jump to a slide", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Slides />);
    await user.click(screen.getByRole("button", { name: "Go to slide 3" }));
    expect(current()).toBe(2);
  });

  test("arrow keys move between slides when the region has focus", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Slides />);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("region", { name: "Featured" }),
    );
    await user.keyboard("{ArrowRight}");
    expect(current()).toBe(1);
    await user.keyboard("{ArrowLeft}");
    expect(current()).toBe(0);
  });

  test("loop wraps from the ends", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Slides loop />);
    expect(prev().hasAttribute("disabled")).toBe(false);
    await user.click(prev());
    expect(current()).toBe(2);
    await user.click(next());
    expect(current()).toBe(0);
  });

  test.skip("dragging with the mouse snaps to the nearest slide", () => {
    // happy-dom has no layout or pointer capture, so offsets and drag scroll are all 0.
  });
});
