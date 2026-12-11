import { badge, cn, type VariantProps } from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface BadgeProps
  extends JSX.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badge> {}

export function Badge(props: BadgeProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "variant", "size"]);
  return (
    <span
      {...others}
      class={cn(
        badge({ variant: local.variant, size: local.size }),
        local.class,
      )}
    />
  );
}
