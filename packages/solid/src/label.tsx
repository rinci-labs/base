import { cn, label } from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface LabelProps extends JSX.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label(props: LabelProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <label {...others} class={cn(label, local.class)} />;
}
