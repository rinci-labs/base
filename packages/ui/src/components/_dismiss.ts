import * as React from "react";

/**
 * Closes a non-modal popover when the pointer goes down outside it. Put the
 * returned handler on the content.
 *
 * React Aria wires outside-press dismissal to `isDismissable`, which it
 * derives as `!isNonModal`, so a non-modal popover never closes on an outside
 * click. Going modal instead would trap focus and lock page scrolling, which
 * is too heavy for a dropdown-style surface, so the dismissal is added here.
 * `isOwnElement` exempts the trigger, which toggles by itself.
 *
 * A menu, select or dialog opened from the content is portalled elsewhere in
 * the DOM, but React still bubbles its events through the content. That is how
 * a press in one counts as inside.
 */
export function useDismissOnOutsidePress(
  isOpen: boolean,
  isOwnElement: (target: Element) => boolean,
  close: () => void,
): (event: React.PointerEvent) => void {
  const insidePressRef = React.useRef<Event | null>(null);

  React.useEffect(() => {
    if (!isOpen) return;

    const dismiss = (event: PointerEvent) => {
      if (event === insidePressRef.current) return;
      if (!(event.target instanceof Element)) return;
      if (isOwnElement(event.target)) return;
      close();
    };
    const onPointerDown = (event: PointerEvent) => {
      const { body } = document;
      if (event.target instanceof Node && body.contains(event.target)) {
        // React handles portal events on `body`. Added this late, `dismiss`
        // runs after it, so the content has already seen the press.
        body.addEventListener("pointerdown", dismiss, {
          capture: true,
          once: true,
        });
      } else {
        dismiss(event);
      }
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.body.removeEventListener("pointerdown", dismiss, true);
    };
  }, [close, isOpen, isOwnElement]);

  return React.useCallback((event) => {
    insidePressRef.current = event.nativeEvent;
  }, []);
}
