import { describe, expect, mock, test } from "bun:test";
import { render } from "@testing-library/react";
import * as React from "react";
import { mergeRefs } from "../src/components/_refs";

type Node = HTMLInputElement | null;

function Field({
  outer,
  inner,
}: {
  outer: React.Ref<HTMLInputElement>;
  inner: React.Ref<HTMLInputElement>;
}) {
  const ref = React.useMemo(() => mergeRefs(outer, inner), [outer, inner]);
  return <input ref={ref} />;
}

describe("mergeRefs", () => {
  test("runs a returned cleanup once on unmount and clears the other refs", () => {
    const cleanup = mock(() => {});
    const outer = mock((_node: Node) => cleanup);
    const inner: React.RefObject<Node> = { current: null };
    const { container, unmount } = render(
      <Field outer={outer} inner={inner} />,
    );
    const input = container.querySelector("input");
    expect(outer.mock.calls.map(([node]) => node === input)).toEqual([true]);
    expect(inner.current === input).toBe(true);
    expect(cleanup).not.toHaveBeenCalled();

    unmount();
    expect(cleanup).toHaveBeenCalledTimes(1);
    // A ref with a cleanup is never called with null.
    expect(outer).toHaveBeenCalledTimes(1);
    expect(inner.current).toBeNull();
  });

  test("refs without a cleanup are called with null on unmount", () => {
    const outer = mock((_node: Node) => {});
    const inner: React.RefObject<Node> = { current: null };
    const { unmount } = render(<Field outer={outer} inner={inner} />);
    unmount();
    expect(outer).toHaveBeenCalledTimes(2);
    expect(outer.mock.calls[1]?.[0]).toBeNull();
    expect(inner.current).toBeNull();
  });
});
