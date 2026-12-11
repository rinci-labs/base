import { button, type VariantProps } from "@rinci-labs/styles";
import { type ButtonHTMLAttributes, defineComponent, h } from "vue";
import { withClass } from "./_shared.js";

export type ButtonProps = ButtonHTMLAttributes & VariantProps<typeof button>;

export const Button = defineComponent<ButtonProps>(
  (props, { attrs, slots }) =>
    () =>
      h(
        "button",
        {
          type: "button",
          ...withClass(
            attrs,
            button({ variant: props.variant, size: props.size }),
          ),
        },
        slots.default?.(),
      ),
  { name: "Button", inheritAttrs: false, props: ["variant", "size"] },
);
