import {
  Checkbox as ArkCheckbox,
  type CheckboxRootProps as ArkCheckboxRootProps,
} from "@ark-ui/solid/checkbox";
import {
  checkboxControl,
  checkboxIndicator,
  checkboxLabel,
  checkboxRoot,
  cn,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";
import { CheckIcon, MinusIcon } from "./icons.js";
import { WhenContent } from "./slot.js";

export interface CheckboxProps extends ArkCheckboxRootProps {}

export function Checkbox(props: CheckboxProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "children"]);
  return (
    <ArkCheckbox.Root {...others} class={cn(checkboxRoot, local.class)}>
      <ArkCheckbox.HiddenInput />
      <ArkCheckbox.Control class={checkboxControl}>
        <ArkCheckbox.Indicator class={checkboxIndicator}>
          <CheckIcon />
        </ArkCheckbox.Indicator>
        <ArkCheckbox.Indicator indeterminate class={checkboxIndicator}>
          <MinusIcon />
        </ArkCheckbox.Indicator>
      </ArkCheckbox.Control>
      <WhenContent content={local.children}>
        {(content) => (
          <ArkCheckbox.Label class={checkboxLabel}>
            {content()}
          </ArkCheckbox.Label>
        )}
      </WhenContent>
    </ArkCheckbox.Root>
  );
}
