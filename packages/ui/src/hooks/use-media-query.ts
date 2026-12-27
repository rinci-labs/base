"use client";

import { useSyncExternalStore } from "react";

/**
 * Hook to check if a media query matches.
 *
 * Server rendering and hydration use `false`, then React re-renders with the
 * real value straight after hydrating. Reading `matchMedia` during the first
 * client render instead makes the hydrated markup differ from the server's.
 * Renders that are not hydrating read the real value from the start, so
 * nothing keyed on it flips after first paint.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True below Tailwind's `md` breakpoint, so it never disagrees with `md:` classes. */
export function useIsMobile() {
  return useMediaQuery("(width < 48rem)");
}
