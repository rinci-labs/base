/**
 * Preloaded by `bun test` (see bunfig.toml): a browser-like DOM, cleanup
 * between tests, and failing on React's console.error warnings, which is how
 * hydration, key and act() problems show up.
 */
import { GlobalRegistrator } from "@happy-dom/global-registrator";

GlobalRegistrator.register({ url: "http://localhost/" });

// Testing Library wraps renders in act() only when React is told it runs in a
// test; Jest sets this, bun test does not.
(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

// React Aria and charts read these; happy-dom does not implement them.
if (!("ResizeObserver" in globalThis)) {
  (globalThis as Record<string, unknown>).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
window.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
  dispatchEvent: () => false,
})) as typeof window.matchMedia;
Element.prototype.scrollIntoView ??= () => {};

const { afterEach, beforeEach } = await import("bun:test");
const { act, cleanup } = await import("@testing-library/react");

let errors: unknown[][] = [];
const originalError = console.error;

beforeEach(() => {
  errors = [];
  console.error = (...args: unknown[]) => {
    errors.push(args);
  };
});

afterEach(async () => {
  // Let effects, microtasks and short timers started by the test settle inside
  // act(), so their updates are reported against this test, not the next one.
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
  cleanup();
  console.error = originalError;
  if (errors.length > 0) {
    const first = errors[0]
      ?.map((part) => (part instanceof Error ? part.stack : String(part)))
      .join(" | ")
      .slice(0, 900);
    throw new Error(`console.error was called ${errors.length}x: ${first}`);
  }
});
