import {
  Collapsible as ArkCollapsible,
  type CollapsibleContentProps as ArkCollapsibleContentProps,
  type CollapsibleRootProps as ArkCollapsibleRootProps,
  type CollapsibleTriggerProps as ArkCollapsibleTriggerProps,
} from "@ark-ui/solid/collapsible";
import {
  cn,
  collapsibleContent,
  collapsibleRoot,
  collapsibleTrigger,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface CollapsibleProps extends ArkCollapsibleRootProps {}
export interface CollapsibleTriggerProps extends ArkCollapsibleTriggerProps {}
export interface CollapsibleContentProps extends ArkCollapsibleContentProps {}

export function Collapsible(props: CollapsibleProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkCollapsible.Root {...others} class={cn(collapsibleRoot, local.class)} />
  );
}

export function CollapsibleTrigger(
  props: CollapsibleTriggerProps,
): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkCollapsible.Trigger
      {...others}
      class={cn(collapsibleTrigger, local.class)}
    />
  );
}

export function CollapsibleContent(
  props: CollapsibleContentProps,
): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkCollapsible.Content
      {...others}
      class={cn(collapsibleContent, local.class)}
    />
  );
}
