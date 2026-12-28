import type * as React from "react";

function attach<T>(ref: React.Ref<T> | undefined | null, node: T | null) {
  if (typeof ref === "function") return ref(node);
  if (ref) ref.current = node;
  return undefined;
}

/** Combine an external forwarded ref with one or more internal refs on the same node. */
export function mergeRefs<T>(
  ...refs: Array<React.Ref<T> | undefined | null>
): React.RefCallback<T> {
  return (node) => {
    const cleanups = refs.map((ref) => attach(ref, node));
    // React 18 warns about a returned function, so only pass on a cleanup that
    // one of the refs asked for.
    if (!cleanups.some((cleanup) => typeof cleanup === "function")) return;
    return () => {
      refs.forEach((ref, index) => {
        const cleanup = cleanups[index];
        if (typeof cleanup === "function") cleanup();
        else attach(ref, null);
      });
    };
  };
}
