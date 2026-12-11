import { Collapsible as ArkCollapsible } from "@ark-ui/vue";
import {
  collapsibleContent,
  collapsibleRoot,
  collapsibleTrigger,
} from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent } from "vue";
import { part, type PropsOf, withClass } from "./_shared.js";

export type CollapsibleProps = PropsOf<typeof ArkCollapsible.Root>;
export type CollapsibleTriggerProps = PropsOf<typeof ArkCollapsible.Trigger>;
export type CollapsibleContentProps = PropsOf<typeof ArkCollapsible.Content>;

export const Collapsible: DefineSetupFnComponent<CollapsibleProps> =
  defineComponent<CollapsibleProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkCollapsible.Root, withClass(attrs, collapsibleRoot), slots),
    { name: "Collapsible", inheritAttrs: false },
  );

export const CollapsibleTrigger: DefineSetupFnComponent<CollapsibleTriggerProps> =
  defineComponent<CollapsibleTriggerProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(
          ArkCollapsible.Trigger,
          withClass(attrs, collapsibleTrigger),
          slots,
        ),
    { name: "CollapsibleTrigger", inheritAttrs: false },
  );

export const CollapsibleContent: DefineSetupFnComponent<CollapsibleContentProps> =
  defineComponent<CollapsibleContentProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(
          ArkCollapsible.Content,
          withClass(attrs, collapsibleContent),
          slots,
        ),
    { name: "CollapsibleContent", inheritAttrs: false },
  );
