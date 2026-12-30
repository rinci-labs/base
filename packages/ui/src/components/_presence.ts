import * as React from "react";
import { flushSync } from "react-dom";

export const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

/**
 * True while `open`, and after closing until the animation on `ref` has
 * finished. Without an animation (reduced motion, tests) it turns false before
 * the next paint, so nothing lingers.
 */
export function useExitPresence(
  ref: React.RefObject<HTMLElement | null>,
  open: boolean,
): boolean {
  const [isPresent, setIsPresent] = React.useState(open);
  if (open && !isPresent) setIsPresent(true);

  useIsomorphicLayoutEffect(() => {
    if (open || !isPresent) return;
    const animations = ref.current?.getAnimations?.() ?? [];
    if (animations.length === 0) {
      setIsPresent(false);
      return;
    }
    let isStale = false;
    void Promise.allSettled(animations.map(({ finished }) => finished)).then(
      () => {
        if (!isStale) flushSync(() => setIsPresent(false));
      },
    );
    return () => {
      isStale = true;
    };
  }, [open, isPresent, ref]);

  return isPresent;
}
