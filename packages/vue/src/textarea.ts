import { textarea, type VariantProps } from "@rinci-labs/styles";
import {
  defineComponent,
  h,
  mergeProps,
  type TextareaHTMLAttributes,
} from "vue";
import { type ModelModifiers, readFieldValue, withClass } from "./_shared.js";

export type TextareaProps = TextareaHTMLAttributes &
  VariantProps<typeof textarea> & {
    modelValue?: string | number | null;
    modelModifiers?: ModelModifiers;
  };

export const Textarea = defineComponent(
  (props: TextareaProps, { attrs, emit }) => {
    const onInput = (event: Event) => {
      const value = readFieldValue(event, props.modelModifiers);
      if (value !== undefined) emit("update:modelValue", value);
    };
    return () =>
      h(
        "textarea",
        mergeProps(
          { onInput },
          props.modelValue === undefined ? {} : { value: props.modelValue },
          withClass(attrs, textarea({ size: props.size })),
        ),
      );
  },
  {
    name: "Textarea",
    inheritAttrs: false,
    props: ["size", "modelValue", "modelModifiers"],
    emits: { "update:modelValue": (_value: string | number) => true },
  },
);
