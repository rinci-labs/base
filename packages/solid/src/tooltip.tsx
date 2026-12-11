import {
  Tooltip as ArkTooltip,
  type TooltipContentProps as ArkTooltipContentProps,
  type TooltipRootProps as ArkTooltipRootProps,
  type TooltipTriggerProps as ArkTooltipTriggerProps,
} from "@ark-ui/solid/tooltip";
import { cn, tooltipContent } from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";
import { Portal } from "solid-js/web";

export interface TooltipProps extends ArkTooltipRootProps {}
export interface TooltipTriggerProps extends ArkTooltipTriggerProps {}
export interface TooltipContentProps extends ArkTooltipContentProps {}

export function Tooltip(props: TooltipProps): JSX.Element {
  return <ArkTooltip.Root {...props} />;
}

export function TooltipTrigger(props: TooltipTriggerProps): JSX.Element {
  return <ArkTooltip.Trigger {...props} />;
}

export function TooltipContent(props: TooltipContentProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <Portal>
      <ArkTooltip.Positioner>
        <ArkTooltip.Content
          {...others}
          class={cn(tooltipContent, local.class)}
        />
      </ArkTooltip.Positioner>
    </Portal>
  );
}
