import { badge, type VariantProps } from "@rinci-labs/styles";
import { defineComponent, h, type HTMLAttributes } from "vue";
import { withClass } from "./_shared.js";

export type BadgeProps = HTMLAttributes & VariantProps<typeof badge>;

export const Badge = defineComponent<BadgeProps>(
  (props, { attrs, slots }) =>
    () =>
      h(
        "span",
        withClass(attrs, badge({ variant: props.variant, size: props.size })),
        slots.default?.(),
      ),
  { name: "Badge", inheritAttrs: false, props: ["variant", "size"] },
);
