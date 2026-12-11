import {
  Accordion as ArkAccordion,
  type AccordionItemContentProps as ArkAccordionItemContentProps,
  type AccordionItemProps as ArkAccordionItemProps,
  type AccordionItemTriggerProps as ArkAccordionItemTriggerProps,
  type AccordionRootProps as ArkAccordionRootProps,
} from "@ark-ui/solid/accordion";
import {
  accordionContent,
  accordionContentInner,
  accordionItem,
  accordionRoot,
  accordionTrigger,
  cn,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";
import { ChevronDownIcon } from "./icons.js";

export interface AccordionProps extends ArkAccordionRootProps {}
export interface AccordionItemProps extends ArkAccordionItemProps {}
export interface AccordionTriggerProps extends ArkAccordionItemTriggerProps {}
export interface AccordionContentProps extends ArkAccordionItemContentProps {}

export function Accordion(props: AccordionProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkAccordion.Root {...others} class={cn(accordionRoot, local.class)} />
  );
}

export function AccordionItem(props: AccordionItemProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkAccordion.Item {...others} class={cn(accordionItem, local.class)} />
  );
}

export function AccordionTrigger(props: AccordionTriggerProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "children"]);
  return (
    <ArkAccordion.ItemTrigger
      {...others}
      class={cn(accordionTrigger, local.class)}
    >
      {local.children}
      <ChevronDownIcon />
    </ArkAccordion.ItemTrigger>
  );
}

export function AccordionContent(props: AccordionContentProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "children"]);
  return (
    <ArkAccordion.ItemContent
      {...others}
      class={cn(accordionContent, local.class)}
    >
      <div class={accordionContentInner}>{local.children}</div>
    </ArkAccordion.ItemContent>
  );
}
