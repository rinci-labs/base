import {
  alert,
  alertDescription,
  alertTitle,
  type VariantProps,
} from "@rinci-labs/styles";
import { defineComponent, h, type HTMLAttributes } from "vue";
import { withClass } from "./_shared.js";

export type AlertProps = HTMLAttributes & VariantProps<typeof alert>;
export type AlertTitleProps = HTMLAttributes;
export type AlertDescriptionProps = HTMLAttributes;

export const Alert = defineComponent<AlertProps>(
  (props, { attrs, slots }) =>
    () =>
      h(
        "div",
        {
          role: "alert",
          ...withClass(attrs, alert({ variant: props.variant })),
        },
        slots.default?.(),
      ),
  { name: "Alert", inheritAttrs: false, props: ["variant"] },
);

export const AlertTitle = defineComponent<AlertTitleProps>(
  (_props, { attrs, slots }) =>
    () =>
      h("div", withClass(attrs, alertTitle), slots.default?.()),
  { name: "AlertTitle", inheritAttrs: false },
);

export const AlertDescription = defineComponent<AlertDescriptionProps>(
  (_props, { attrs, slots }) =>
    () =>
      h("div", withClass(attrs, alertDescription), slots.default?.()),
  { name: "AlertDescription", inheritAttrs: false },
);
