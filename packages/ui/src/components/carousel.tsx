"use client";

import { cn } from "@rinci/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";
import { MOTION_INTERACTIVE } from "./_motion.js";
import { NO_TOUCH_CALLOUT, TOUCH_TARGET } from "./_styles.js";
import { buttonVariants } from "./button.js";

/** Slide offsets and scroll sizes are rounded to whole pixels. */
const ROUNDING = 2;
const DRAG_THRESHOLD = 5;

/** Elements that use the arrow keys themselves. */
const ARROW_KEY_TARGETS =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="slider"]';

/** Where the viewport scrolls to for each slide, as far as it can scroll. */
function slidePositions(el: HTMLElement): number[] {
  const items = [...el.querySelectorAll<HTMLElement>("[data-carousel-item]")];
  const first = items[0]?.offsetLeft ?? 0;
  const max = el.scrollWidth - el.clientWidth;
  return items.map((item) => Math.min(item.offsetLeft - first, max));
}

/** The first of the slides closest to `left`. */
function nearestSlide(positions: number[], left: number): number {
  let nearest = 0;
  let minDist = Infinity;
  positions.forEach((position, i) => {
    const dist = Math.abs(position - left);
    if (dist < minDist - ROUNDING) {
      minDist = dist;
      nearest = i;
    }
  });
  return nearest;
}

/* ── Context ──────────────────────────────────────────────────────────────── */
interface CarouselCtx {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  index: number;
  count: number;
  scrollTo: (i: number) => void;
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  syncIndex: () => void;
  /** Lets the scroll position set the current slide again. */
  releaseTarget: () => void;
}

const CarouselContext = React.createContext<CarouselCtx | null>(null);

const useCarousel = () => {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error("Must be used inside <Carousel>");
  return ctx;
};

/* ── Root ─────────────────────────────────────────────────────────────────── */
interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  loop?: boolean;
}

function CarouselRoot({
  className,
  children,
  loop = false,
  onKeyDown,
  ...props
}: CarouselProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  /** The slide a programmatic scroll is on its way to. */
  const targetRef = React.useRef<number | null>(null);
  const [index, setIndex] = React.useState(0);
  const [count, setCount] = React.useState(0);
  /** The first slide that shows the end of the track. */
  const [lastIndex, setLastIndex] = React.useState(0);

  const measure = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const positions = slidePositions(el);
    setCount(positions.length);
    setLastIndex(
      el.clientWidth === 0
        ? positions.length - 1
        : nearestSlide(positions, el.scrollWidth - el.clientWidth),
    );
  }, []);

  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    measure();
    const mo = new MutationObserver(measure);
    mo.observe(el, { childList: true, subtree: false });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      mo.disconnect();
      ro.disconnect();
    };
  }, [measure]);

  const syncIndex = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    measure();
    const nearest = nearestSlide(slidePositions(el), el.scrollLeft);
    if (targetRef.current !== null && targetRef.current !== nearest) return;
    targetRef.current = null;
    setIndex(nearest);
  }, [measure]);

  const releaseTarget = React.useCallback(() => {
    targetRef.current = null;
  }, []);

  const scrollTo = React.useCallback((i: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const positions = slidePositions(el);
    const left = positions[i];
    if (left === undefined) return;
    // Slides past the end of the track share the last scroll position.
    const next = el.clientWidth === 0 ? i : nearestSlide(positions, left);
    targetRef.current = next;
    el.scrollTo({ left, behavior: "smooth" });
    setIndex(next);
  }, []);

  const scrollPrev = React.useCallback(() => {
    scrollTo(index === 0 ? (loop ? lastIndex : 0) : index - 1);
  }, [index, lastIndex, loop, scrollTo]);

  const scrollNext = React.useCallback(() => {
    scrollTo(index >= lastIndex ? (loop ? 0 : lastIndex) : index + 1);
  }, [index, lastIndex, loop, scrollTo]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || !(e.target instanceof Element)) return;
    // React also bubbles keys from popovers that a slide renders into `body`.
    if (!e.currentTarget.contains(e.target)) return;
    if (e.target.closest(ARROW_KEY_TARGETS)) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollNext();
    }
  };

  return (
    <CarouselContext.Provider
      value={{
        viewportRef,
        index,
        count,
        scrollTo,
        scrollPrev,
        scrollNext,
        canScrollPrev: loop || index > 0,
        canScrollNext: loop || index < lastIndex,
        syncIndex,
        releaseTarget,
      }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: carousel region needs focus for keyboard nav
        tabIndex={0}
        className={cn("relative", className)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

/* ── Content ──────────────────────────────────────────────────────────────── */
function CarouselContent({
  className,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onWheel,
  onScroll,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { viewportRef, scrollTo, syncIndex, releaseTarget } = useCarousel();
  const drag = React.useRef({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
  });

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    releaseTarget();
    // Only handle mouse (not touch, touch is handled natively)
    if (e.pointerType === "touch") return;
    const el = viewportRef.current;
    if (!el) return;
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
  };

  const moveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    // Without capture, a release outside the carousel is never reported.
    if (e.buttons === 0) {
      drag.current.active = false;
      return;
    }
    const el = viewportRef.current;
    if (!el) return;
    const dx = e.clientX - drag.current.startX;
    if (!drag.current.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      drag.current.moved = true;
      // Capturing on pointerdown would send a child link's click to the track.
      el.setPointerCapture(e.pointerId);
      el.style.scrollBehavior = "auto";
      el.style.cursor = "grabbing";
    }
    el.scrollLeft = drag.current.scrollLeft - dx;
  };

  const endDrag = () => {
    const { active, moved } = drag.current;
    drag.current.active = false;
    const el = viewportRef.current;
    if (!active || !moved || !el) return;
    el.style.scrollBehavior = "";
    el.style.cursor = "";
    scrollTo(nearestSlide(slidePositions(el), el.scrollLeft));
  };

  return (
    <div className="overflow-hidden">
      <div
        ref={viewportRef}
        className={cn(
          "flex snap-x snap-mandatory overflow-x-auto scroll-smooth",
          "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
          "cursor-grab select-none",
          NO_TOUCH_CALLOUT,
          "-ml-4",
          className,
        )}
        onPointerDown={(e) => {
          onPointerDown?.(e);
          startDrag(e);
        }}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          moveDrag(e);
        }}
        onPointerUp={(e) => {
          onPointerUp?.(e);
          endDrag();
        }}
        onPointerCancel={(e) => {
          onPointerCancel?.(e);
          endDrag();
        }}
        onWheel={(e) => {
          onWheel?.(e);
          releaseTarget();
        }}
        onScroll={(e) => {
          onScroll?.(e);
          syncIndex();
        }}
        {...props}
      />
    </div>
  );
}

/* ── Item ─────────────────────────────────────────────────────────────────── */
function CarouselItem({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-carousel-item
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full snap-start pl-4",
        className,
      )}
      {...props}
    />
  );
}

/* ── Previous ─────────────────────────────────────────────────────────────── */
function CarouselPrevious({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { scrollPrev, canScrollPrev } = useCarousel();
  return (
    <button
      type="button"
      className={cn(
        buttonVariants({ variant: "outline", size: "icon-sm" }),
        TOUCH_TARGET,
        "absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full shadow-sm",
        className,
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      aria-label="Previous slide"
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
    </button>
  );
}

/* ── Next ─────────────────────────────────────────────────────────────────── */
function CarouselNext({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { scrollNext, canScrollNext } = useCarousel();
  return (
    <button
      type="button"
      className={cn(
        buttonVariants({ variant: "outline", size: "icon-sm" }),
        TOUCH_TARGET,
        "absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full shadow-sm",
        className,
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      aria-label="Next slide"
      {...props}
    >
      <ChevronRight className="h-4 w-4" />
    </button>
  );
}

/* ── Dots ─────────────────────────────────────────────────────────────────── */
function CarouselDots({ className }: { className?: string }) {
  const { index, count, scrollTo } = useCarousel();
  return (
    <div className={cn("flex justify-center gap-1.5 pt-3", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => scrollTo(i)}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === index}
          className={cn(
            "h-1.5 rounded-full",
            MOTION_INTERACTIVE,
            "transition-[width,background-color]",
            i === index
              ? "w-4 bg-foreground"
              : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60",
          )}
        />
      ))}
    </div>
  );
}

/* ── Compound export ──────────────────────────────────────────────────────── */
export const Carousel = Object.assign(CarouselRoot, {
  Content: CarouselContent,
  Item: CarouselItem,
  Previous: CarouselPrevious,
  Next: CarouselNext,
  Dots: CarouselDots,
});
