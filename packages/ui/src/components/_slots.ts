import * as React from "react";

/**
 * Props of the last `first` and `second` marker children, for compound roots
 * whose parts render nothing and are read by the root instead.
 */
export function readSlots<A, B>(
  children: React.ReactNode,
  first: React.ComponentType<A>,
  second: React.ComponentType<B>,
): [A | null, B | null] {
  let firstProps: A | null = null;
  let secondProps: B | null = null;
  for (const child of React.Children.toArray(children)) {
    if (!React.isValidElement(child)) continue;
    if (child.type === first) firstProps = child.props as A;
    else if (child.type === second) secondProps = child.props as B;
  }
  return [firstProps, secondProps];
}
