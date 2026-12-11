import { label } from "@rinci-labs/styles";
import { defineComponent, h, type LabelHTMLAttributes } from "vue";
import { withClass } from "./_shared.js";

export type LabelProps = LabelHTMLAttributes;

export const Label = defineComponent<LabelProps>(
  (_props, { attrs, slots }) =>
    () =>
      h("label", withClass(attrs, label), slots.default?.()),
  { name: "Label", inheritAttrs: false },
);
