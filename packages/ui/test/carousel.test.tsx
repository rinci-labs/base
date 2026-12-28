import { afterEach, describe, expect, mock, spyOn, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Carousel } from "../src/components/carousel";
import { mockLayout } from "./_mocks";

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

  test("its buttons do not submit a surrounding form", async () => {
    const user = userEvent.setup({ delay: null });
    const onSubmit = mock((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Slides />
      </form>,
    );
    await user.click(next());
    await user.click(prev());
    await user.click(screen.getByRole("button", { name: "Go to slide 3" }));
    expect(current()).toBe(2);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("arrow keys stay with a field or a widget inside a slide", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Carousel>
        <Carousel.Content>
          <Carousel.Item>
            <input aria-label="Name" />
          </Carousel.Item>
          <Carousel.Item>
            <button type="button" onKeyDown={(e) => e.preventDefault()}>
              Widget
            </button>
          </Carousel.Item>
        </Carousel.Content>
        <Carousel.Dots />
      </Carousel>,
    );
    await user.click(screen.getByRole("textbox", { name: "Name" }));
    await user.keyboard("{ArrowRight}");
    expect(current()).toBe(0);

    await user.click(screen.getByRole("button", { name: "Widget" }));
    await user.keyboard("{ArrowRight}");
    expect(current()).toBe(0);
  });
});

describe("Carousel with a layout", () => {
  let restoreLayout = () => {};
  afterEach(() => restoreLayout());

  /** A 100px wide carousel with `count` slides of `width` px. */
  function setup({
    count,
    width,
    loop = false,
    contentProps,
  }: {
    count: number;
    width: number;
    loop?: boolean;
    contentProps?: React.ComponentProps<typeof Carousel.Content>;
  }) {
    const isSlide = (node: Element) => node.hasAttribute("data-carousel-item");
    const isViewport = (node: HTMLElement) => [...node.children].some(isSlide);
    restoreLayout = mockLayout({
      clientWidth: (node) => (isViewport(node) ? 100 : 0),
      scrollWidth: (node) => (isViewport(node) ? count * width : 0),
      offsetLeft: (node) =>
        isSlide(node)
          ? [...(node.parentElement?.children ?? [])].indexOf(node) * width
          : 0,
    });
    render(
      <Carousel loop={loop}>
        <Carousel.Content {...contentProps}>
          {Array.from({ length: count }, (_, i) => (
            <Carousel.Item key={i}>
              <a href={`#${i}`}>Slide {i + 1}</a>
            </Carousel.Item>
          ))}
        </Carousel.Content>
        <Carousel.Previous />
        <Carousel.Next />
        <Carousel.Dots />
      </Carousel>,
    );
    const viewport = screen.getAllByRole("group")[0]!.parentElement!;
    const scrollTo = mock((_options: ScrollToOptions) => {});
    viewport.scrollTo = scrollTo as typeof viewport.scrollTo;
    return {
      viewport,
      scrollTo,
      scrollBy: (left: number) => {
        viewport.scrollLeft = left;
        fireEvent.scroll(viewport);
      },
    };
  }

  test("a second Next during the scroll goes one slide further", async () => {
    const user = userEvent.setup({ delay: null });
    const { scrollTo, scrollBy } = setup({ count: 3, width: 100 });
    await user.click(next());
    scrollBy(0);
    expect(current()).toBe(1);
    await user.click(next());
    expect(scrollTo.mock.calls.at(-1)?.[0].left).toBe(200);

    scrollBy(200);
    expect(current()).toBe(2);
    // Arrived, so the scroll position decides again.
    scrollBy(100);
    expect(current()).toBe(1);
  });

  test("Next is disabled once the last slides are in view", async () => {
    const user = userEvent.setup({ delay: null });
    const { scrollBy } = setup({ count: 4, width: 50 });
    await user.click(next());
    await user.click(next());
    scrollBy(100);
    expect(current()).toBe(2);
    expect(next().hasAttribute("disabled")).toBe(true);
    await user.click(prev());
    expect(current()).toBe(1);
  });

  test("loop wraps from the end of the track", async () => {
    const user = userEvent.setup({ delay: null });
    const { scrollTo, scrollBy } = setup({ count: 4, width: 50, loop: true });
    scrollBy(100);
    await user.click(next());
    expect(scrollTo.mock.calls.at(-1)?.[0].left).toBe(0);
    expect(current()).toBe(0);
  });

  test("the pointer is captured by a drag, not by a press on a link", () => {
    const capture = spyOn(Element.prototype, "setPointerCapture");
    try {
      const { viewport } = setup({ count: 3, width: 100 });
      const link = screen.getByRole("link", { name: "Slide 1" });
      const pointer = (clientX: number) => ({
        pointerId: 1,
        pointerType: "mouse",
        buttons: 1,
        clientX,
      });
      fireEvent.pointerDown(link, pointer(90));
      fireEvent.pointerMove(link, pointer(88));
      expect(capture).not.toHaveBeenCalled();
      fireEvent.pointerMove(link, pointer(20));
      expect(capture).toHaveBeenCalledTimes(1);
      expect(viewport.scrollLeft).toBe(70);
      fireEvent.pointerUp(viewport, { pointerId: 1 });
      expect(current()).toBe(1);
    } finally {
      capture.mockRestore();
    }
  });

  test("onScroll on Content adds to its own", () => {
    const onScroll = mock(() => {});
    const { scrollBy } = setup({
      count: 3,
      width: 100,
      contentProps: { onScroll },
    });
    scrollBy(100);
    expect(onScroll).toHaveBeenCalledTimes(1);
    expect(current()).toBe(1);
  });
});
