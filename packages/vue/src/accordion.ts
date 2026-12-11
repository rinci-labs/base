import { Accordion as ArkAccordion } from "@ark-ui/vue";
import {
  accordionContent,
  accordionContentInner,
  accordionItem,
  accordionRoot,
  accordionTrigger,
} from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent, h } from "vue";
import { chevronDownIcon } from "./_icons.js";
import { part, type PropsOf, withClass } from "./_shared.js";

export type AccordionProps = PropsOf<typeof ArkAccordion.Root>;
export type AccordionItemProps = PropsOf<typeof ArkAccordion.Item>;
export type AccordionTriggerProps = PropsOf<typeof ArkAccordion.ItemTrigger>;
export type AccordionContentProps = PropsOf<typeof ArkAccordion.ItemContent>;

export const Accordion: DefineSetupFnComponent<AccordionProps> =
  defineComponent<AccordionProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkAccordion.Root, withClass(attrs, accordionRoot), slots),
    { name: "Accordion", inheritAttrs: false },
  );

export const AccordionItem: DefineSetupFnComponent<AccordionItemProps> =
  defineComponent<AccordionItemProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkAccordion.Item, withClass(attrs, accordionItem), slots),
    { name: "AccordionItem", inheritAttrs: false },
  );

export const AccordionTrigger: DefineSetupFnComponent<AccordionTriggerProps> =
  defineComponent<AccordionTriggerProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkAccordion.ItemTrigger, withClass(attrs, accordionTrigger), {
          default: () => [slots.default?.(), chevronDownIcon()],
        }),
    { name: "AccordionTrigger", inheritAttrs: false },
  );

export const AccordionContent: DefineSetupFnComponent<AccordionContentProps> =
  defineComponent<AccordionContentProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkAccordion.ItemContent, withClass(attrs, accordionContent), {
          default: () =>
            h("div", { class: accordionContentInner }, slots.default?.()),
        }),
    { name: "AccordionContent", inheritAttrs: false },
  );
