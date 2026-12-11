import { input, type VariantProps } from "@rinci-labs/styles";
import { defineComponent, h, type InputHTMLAttributes, mergeProps } from "vue";
import { type ModelModifiers, readFieldValue, withClass } from "./_shared.js";

export type InputProps = Omit<InputHTMLAttributes, "size"> &
  VariantProps<typeof input> & {
    modelValue?: string | number | null;
    modelModifiers?: ModelModifiers;
  };

export const Input = defineComponent(
  (props: InputProps, { attrs, emit }) => {
    const onInput = (event: Event) => {
      const value = readFieldValue(event, props.modelModifiers);
      if (value !== undefined) emit("update:modelValue", value);
    };
    return () =>
      h(
        "input",
        mergeProps(
          { onInput },
          props.modelValue === undefined ? {} : { value: props.modelValue },
          withClass(attrs, input({ size: props.size })),
        ),
      );
  },
  {
    name: "Input",
    inheritAttrs: false,
    props: ["size", "modelValue", "modelModifiers"],
    emits: { "update:modelValue": (_value: string | number) => true },
  },
);
