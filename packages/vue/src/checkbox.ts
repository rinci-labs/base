import { Checkbox as ArkCheckbox } from "@ark-ui/vue";
import {
  checkboxControl,
  checkboxIndicator,
  checkboxLabel,
  checkboxRoot,
} from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent } from "vue";
import { checkIcon, minusIcon } from "./_icons.js";
import { part, type PropsOf, withClass } from "./_shared.js";

export type CheckboxProps = PropsOf<typeof ArkCheckbox.Root>;

export const Checkbox: DefineSetupFnComponent<CheckboxProps> =
  defineComponent<CheckboxProps>(
    (_props, { attrs, slots }) =>
      () => {
        const label = slots.default;
        return part(ArkCheckbox.Root, withClass(attrs, checkboxRoot), {
          default: () => [
            part(
              ArkCheckbox.Control,
              { class: checkboxControl },
              {
                default: () => [
                  part(ArkCheckbox.Indicator, null, {
                    default: () => checkIcon(checkboxIndicator),
                  }),
                  part(
                    ArkCheckbox.Indicator,
                    { indeterminate: true },
                    { default: () => minusIcon(checkboxIndicator) },
                  ),
                ],
              },
            ),
            label
              ? part(
                  ArkCheckbox.Label,
                  { class: checkboxLabel },
                  { default: label },
                )
              : null,
            part(ArkCheckbox.HiddenInput, null),
          ],
        });
      },
    { name: "Checkbox", inheritAttrs: false },
  );
