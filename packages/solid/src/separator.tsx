import { cn, separator, type VariantProps } from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface SeparatorProps
  extends JSX.HTMLAttributes<HTMLDivElement>, VariantProps<typeof separator> {}

export function Separator(props: SeparatorProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "orientation"]);
  return (
    <div
      role="separator"
      aria-orientation={local.orientation ?? "horizontal"}
      data-orientation={local.orientation ?? "horizontal"}
      {...others}
      class={cn(separator({ orientation: local.orientation }), local.class)}
    />
  );
}
