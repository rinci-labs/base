import {
  RadioGroup as ArkRadioGroup,
  type RadioGroupItemProps as ArkRadioGroupItemProps,
  type RadioGroupRootProps as ArkRadioGroupRootProps,
} from "@ark-ui/solid/radio-group";
import {
  cn,
  radioGroupItem,
  radioGroupItemControl,
  radioGroupItemText,
  radioGroupRoot,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";
import { WhenContent } from "./slot.js";

export interface RadioGroupProps extends ArkRadioGroupRootProps {}
export interface RadioGroupItemProps extends ArkRadioGroupItemProps {}

export function RadioGroup(props: RadioGroupProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkRadioGroup.Root {...others} class={cn(radioGroupRoot, local.class)} />
  );
}

export function RadioGroupItem(props: RadioGroupItemProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "children"]);
  return (
    <ArkRadioGroup.Item {...others} class={cn(radioGroupItem, local.class)}>
      <ArkRadioGroup.ItemHiddenInput />
      <ArkRadioGroup.ItemControl class={radioGroupItemControl} />
      <WhenContent content={local.children}>
        {(content) => (
          <ArkRadioGroup.ItemText class={radioGroupItemText}>
            {content()}
          </ArkRadioGroup.ItemText>
        )}
      </WhenContent>
    </ArkRadioGroup.Item>
  );
}
