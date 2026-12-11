import { Switch as ArkSwitch } from "@ark-ui/vue";
import {
  switchControl,
  switchLabel,
  switchRoot,
  switchThumb,
  type VariantProps,
} from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent } from "vue";
import { part, type PropsOf, withClass } from "./_shared.js";

export type SwitchProps = PropsOf<typeof ArkSwitch.Root> &
  VariantProps<typeof switchControl>;

export const Switch: DefineSetupFnComponent<SwitchProps> =
  defineComponent<SwitchProps>(
    (props, { attrs, slots }) =>
      () => {
        const label = slots.default;
        return part(ArkSwitch.Root, withClass(attrs, switchRoot), {
          default: () => [
            part(
              ArkSwitch.Control,
              { class: switchControl({ size: props.size }) },
              {
                default: () =>
                  part(ArkSwitch.Thumb, {
                    class: switchThumb({ size: props.size }),
                  }),
              },
            ),
            label
              ? part(
                  ArkSwitch.Label,
                  { class: switchLabel },
                  { default: label },
                )
              : null,
            part(ArkSwitch.HiddenInput, null),
          ],
        });
      },
    { name: "Switch", inheritAttrs: false, props: ["size"] },
  );
