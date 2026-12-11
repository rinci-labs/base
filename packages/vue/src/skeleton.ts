import { skeleton } from "@rinci-labs/styles";
import { defineComponent, h, type HTMLAttributes } from "vue";
import { withClass } from "./_shared.js";

export type SkeletonProps = HTMLAttributes;

export const Skeleton = defineComponent<SkeletonProps>(
  (_props, { attrs, slots }) =>
    () =>
      h("div", withClass(attrs, skeleton), slots.default?.()),
  { name: "Skeleton", inheritAttrs: false },
);
