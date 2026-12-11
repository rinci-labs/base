import { button, cn, type VariantProps } from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface ButtonProps
  extends
    JSX.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {}

export function Button(props: ButtonProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "variant", "size"]);
  return (
    <button
      type="button"
      {...others}
      class={cn(
        button({ variant: local.variant, size: local.size }),
        local.class,
      )}
    />
  );
}
