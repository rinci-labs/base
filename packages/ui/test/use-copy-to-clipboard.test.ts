import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { act, renderHook } from "@testing-library/react";
import { useCopyToClipboard } from "../src/hooks/use-copy-to-clipboard";

const wait = (ms: number) =>
  act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

describe("useCopyToClipboard", () => {
  const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");

  beforeEach(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async () => {} },
    });
  });

  afterEach(() => {
    if (original) Object.defineProperty(navigator, "clipboard", original);
    else Reflect.deleteProperty(navigator, "clipboard");
  });

  test("copied turns true and resets after the delay", async () => {
    const { result } = renderHook(() => useCopyToClipboard(50));
    await act(async () => {
      expect(await result.current.copy("one")).toBe(true);
    });
    expect(result.current.copied).toBe(true);
    await wait(150);
    expect(result.current.copied).toBe(false);
  });

  test("a second copy restarts the delay", async () => {
    const { result } = renderHook(() => useCopyToClipboard(400));
    await act(async () => {
      await result.current.copy("one");
    });
    await wait(250);
    await act(async () => {
      await result.current.copy("two");
    });
    // 450ms after the first copy, 200ms after the second.
    await wait(200);
    expect(result.current.copied).toBe(true);
  });
});
