import { separator, type VariantProps } from "@rinci-labs/styles";
import { defineComponent, h, type HTMLAttributes } from "vue";
import { withClass } from "./_shared.js";

export type SeparatorProps = HTMLAttributes & VariantProps<typeof separator>;

export const Separator = defineComponent<SeparatorProps>(
  (props, { attrs }) =>
    () =>
      h("div", {
        role: "separator",
        "aria-orientation": props.orientation ?? "horizontal",
        ...withClass(attrs, separator({ orientation: props.orientation })),
      }),
  { name: "Separator", inheritAttrs: false, props: ["orientation"] },
);
