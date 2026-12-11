import { Tooltip as ArkTooltip } from "@ark-ui/vue";
import { tooltipContent } from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent, h, Teleport } from "vue";
import { part, type PropsOf, withClass } from "./_shared.js";

export type TooltipProps = PropsOf<typeof ArkTooltip.Root>;
export type TooltipTriggerProps = PropsOf<typeof ArkTooltip.Trigger>;
export type TooltipContentProps = PropsOf<typeof ArkTooltip.Content>;

export const Tooltip: DefineSetupFnComponent<TooltipProps> =
  defineComponent<TooltipProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkTooltip.Root, attrs, slots),
    { name: "Tooltip", inheritAttrs: false },
  );

export const TooltipTrigger: DefineSetupFnComponent<TooltipTriggerProps> =
  defineComponent<TooltipTriggerProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkTooltip.Trigger, attrs, slots),
    { name: "TooltipTrigger", inheritAttrs: false },
  );

export const TooltipContent: DefineSetupFnComponent<TooltipContentProps> =
  defineComponent<TooltipContentProps>(
    (_props, { attrs, slots }) =>
      () =>
        h(Teleport, { to: "body" }, [
          part(ArkTooltip.Positioner, null, {
            default: () =>
              part(ArkTooltip.Content, withClass(attrs, tooltipContent), slots),
          }),
        ]),
    { name: "TooltipContent", inheritAttrs: false },
  );
