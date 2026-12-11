import {
  Switch as ArkSwitch,
  type SwitchRootProps as ArkSwitchRootProps,
} from "@ark-ui/solid/switch";
import {
  cn,
  switchControl,
  switchLabel,
  switchRoot,
  switchThumb,
  type VariantProps,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";
import { WhenContent } from "./slot.js";

export interface SwitchProps
  extends ArkSwitchRootProps, VariantProps<typeof switchControl> {}

export function Switch(props: SwitchProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "children", "size"]);
  return (
    <ArkSwitch.Root {...others} class={cn(switchRoot, local.class)}>
      <ArkSwitch.HiddenInput />
      <ArkSwitch.Control class={switchControl({ size: local.size })}>
        <ArkSwitch.Thumb class={switchThumb({ size: local.size })} />
      </ArkSwitch.Control>
      <WhenContent content={local.children}>
        {(content) => (
          <ArkSwitch.Label class={switchLabel}>{content()}</ArkSwitch.Label>
        )}
      </WhenContent>
    </ArkSwitch.Root>
  );
}
