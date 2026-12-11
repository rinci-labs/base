import { Popover as ArkPopover } from "@ark-ui/vue";
import {
  popoverContent,
  popoverDescription,
  popoverTitle,
} from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent, h, Teleport } from "vue";
import { part, type PropsOf, withClass } from "./_shared.js";

export type PopoverProps = PropsOf<typeof ArkPopover.Root>;
export type PopoverTriggerProps = PropsOf<typeof ArkPopover.Trigger>;
export type PopoverContentProps = PropsOf<typeof ArkPopover.Content>;
export type PopoverTitleProps = PropsOf<typeof ArkPopover.Title>;
export type PopoverDescriptionProps = PropsOf<typeof ArkPopover.Description>;

export const Popover: DefineSetupFnComponent<PopoverProps> =
  defineComponent<PopoverProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkPopover.Root, attrs, slots),
    { name: "Popover", inheritAttrs: false },
  );

export const PopoverTrigger: DefineSetupFnComponent<PopoverTriggerProps> =
  defineComponent<PopoverTriggerProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkPopover.Trigger, attrs, slots),
    { name: "PopoverTrigger", inheritAttrs: false },
  );

export const PopoverContent: DefineSetupFnComponent<PopoverContentProps> =
  defineComponent<PopoverContentProps>(
    (_props, { attrs, slots }) =>
      () =>
        h(Teleport, { to: "body" }, [
          part(ArkPopover.Positioner, null, {
            default: () =>
              part(ArkPopover.Content, withClass(attrs, popoverContent), slots),
          }),
        ]),
    { name: "PopoverContent", inheritAttrs: false },
  );

export const PopoverTitle: DefineSetupFnComponent<PopoverTitleProps> =
  defineComponent<PopoverTitleProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkPopover.Title, withClass(attrs, popoverTitle), slots),
    { name: "PopoverTitle", inheritAttrs: false },
  );

export const PopoverDescription: DefineSetupFnComponent<PopoverDescriptionProps> =
  defineComponent<PopoverDescriptionProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(
          ArkPopover.Description,
          withClass(attrs, popoverDescription),
          slots,
        ),
    { name: "PopoverDescription", inheritAttrs: false },
  );
