import { RadioGroup as ArkRadioGroup } from "@ark-ui/vue";
import {
  radioGroupItem,
  radioGroupItemControl,
  radioGroupItemText,
  radioGroupRoot,
} from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent } from "vue";
import { part, type PropsOf, withClass } from "./_shared.js";

export type RadioGroupProps = PropsOf<typeof ArkRadioGroup.Root>;
export type RadioGroupItemProps = PropsOf<typeof ArkRadioGroup.Item>;

export const RadioGroup: DefineSetupFnComponent<RadioGroupProps> =
  defineComponent<RadioGroupProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkRadioGroup.Root, withClass(attrs, radioGroupRoot), slots),
    { name: "RadioGroup", inheritAttrs: false },
  );

export const RadioGroupItem: DefineSetupFnComponent<RadioGroupItemProps> =
  defineComponent<RadioGroupItemProps>(
    (_props, { attrs, slots }) =>
      () => {
        const text = slots.default;
        return part(ArkRadioGroup.Item, withClass(attrs, radioGroupItem), {
          default: () => [
            part(ArkRadioGroup.ItemControl, { class: radioGroupItemControl }),
            text
              ? part(
                  ArkRadioGroup.ItemText,
                  { class: radioGroupItemText },
                  { default: text },
                )
              : null,
            part(ArkRadioGroup.ItemHiddenInput, null),
          ],
        });
      },
    { name: "RadioGroupItem", inheritAttrs: false },
  );
