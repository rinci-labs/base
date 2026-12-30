import * as React from "react";

const subscribe = () => () => {};

/** False on the server and while hydrating, so both render the same markup. */
export function useIsHydrated(): boolean {
  return React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
