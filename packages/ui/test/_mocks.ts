type LayoutKey =
  | "offsetWidth"
  | "offsetHeight"
  | "offsetLeft"
  | "clientWidth"
  | "scrollWidth";

/** Gives elements a layout, which happy-dom does not. Returns the undo. */
export function mockLayout(
  layout: Partial<Record<LayoutKey, (node: HTMLElement) => number>>,
): () => void {
  const undo = Object.entries(layout).map(([key, get]) => {
    const original = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      key,
    );
    Object.defineProperty(HTMLElement.prototype, key, {
      configurable: true,
      get(this: HTMLElement) {
        return get(this);
      },
    });
    return () => {
      if (original) Object.defineProperty(HTMLElement.prototype, key, original);
      else Reflect.deleteProperty(HTMLElement.prototype, key);
    };
  });
  return () => {
    for (const run of undo) run();
  };
}

/** Turns on `prefers-reduced-motion`. Returns the undo. */
export function mockReducedMotion(): () => void {
  const original = window.matchMedia;
  window.matchMedia = ((query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
  return () => {
    window.matchMedia = original;
  };
}
