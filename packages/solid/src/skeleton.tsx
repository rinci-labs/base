import { cn, skeleton } from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface SkeletonProps extends JSX.HTMLAttributes<HTMLDivElement> {}

export function Skeleton(props: SkeletonProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <div aria-hidden="true" {...others} class={cn(skeleton, local.class)} />
  );
}
