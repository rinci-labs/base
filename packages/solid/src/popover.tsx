import {
  Popover as ArkPopover,
  type PopoverContentProps as ArkPopoverContentProps,
  type PopoverDescriptionProps as ArkPopoverDescriptionProps,
  type PopoverRootProps as ArkPopoverRootProps,
  type PopoverTitleProps as ArkPopoverTitleProps,
  type PopoverTriggerProps as ArkPopoverTriggerProps,
} from "@ark-ui/solid/popover";
import {
  cn,
  popoverContent,
  popoverDescription,
  popoverTitle,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";
import { Portal } from "solid-js/web";

export interface PopoverProps extends ArkPopoverRootProps {}
export interface PopoverTriggerProps extends ArkPopoverTriggerProps {}
export interface PopoverContentProps extends ArkPopoverContentProps {}
export interface PopoverTitleProps extends ArkPopoverTitleProps {}
export interface PopoverDescriptionProps extends ArkPopoverDescriptionProps {}

export function Popover(props: PopoverProps): JSX.Element {
  return <ArkPopover.Root {...props} />;
}

export function PopoverTrigger(props: PopoverTriggerProps): JSX.Element {
  return <ArkPopover.Trigger {...props} />;
}

export function PopoverContent(props: PopoverContentProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <Portal>
      <ArkPopover.Positioner>
        <ArkPopover.Content
          {...others}
          class={cn(popoverContent, local.class)}
        />
      </ArkPopover.Positioner>
    </Portal>
  );
}

export function PopoverTitle(props: PopoverTitleProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <ArkPopover.Title {...others} class={cn(popoverTitle, local.class)} />;
}

export function PopoverDescription(
  props: PopoverDescriptionProps,
): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkPopover.Description
      {...others}
      class={cn(popoverDescription, local.class)}
    />
  );
}
