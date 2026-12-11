import { cn, textarea, type VariantProps } from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface TextareaProps
  extends
    JSX.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textarea> {}

export function Textarea(props: TextareaProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "size"]);
  return (
    <textarea
      {...others}
      class={cn(textarea({ size: local.size }), local.class)}
    />
  );
}
