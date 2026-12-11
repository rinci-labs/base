import { cn, input, type VariantProps } from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface InputProps
  extends
    Omit<JSX.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof input> {}

export function Input(props: InputProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "size"]);
  return (
    <input {...others} class={cn(input({ size: local.size }), local.class)} />
  );
}
