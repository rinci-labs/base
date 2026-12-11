import { children, type JSX, Show } from "solid-js";

interface WhenContentProps {
  content: JSX.Element;
  children: (content: () => JSX.Element) => JSX.Element;
}

export function WhenContent(props: WhenContentProps): JSX.Element {
  const resolved = children(() => props.content);
  return (
    <Show when={resolved.toArray().length > 0}>{props.children(resolved)}</Show>
  );
}
