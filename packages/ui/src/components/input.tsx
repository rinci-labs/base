"use client";

import * as React from "react";
import { InputCurrency } from "./currency-input.js";
import { InputColor } from "./input-color.js";
import { InputDate, type InputDateProps } from "./input-date.js";
import { InputDateRange } from "./input-date-range.js";
import { type InputProps, inputVariants, TextInput } from "./text-input.js";

interface InputComponent extends React.ForwardRefExoticComponent<
  InputProps & React.RefAttributes<HTMLInputElement>
> {
  /** @deprecated Use InputDate (import from @rinci/ui/input-date). */
  Date: typeof InputDate;
  /** @deprecated Use `<InputDate range />` (import from @rinci/ui/input-date). */
  DateRange: typeof InputDateRange;
  /** @deprecated Use ColorPicker.Trigger (import from @rinci/ui/color-picker). */
  Color: typeof InputColor;
  /** @deprecated Use InputCurrency (import from @rinci/ui/currency-input). */
  Currency: typeof InputCurrency;
}

/** Loads every variant with it; `TextInput` is the same text box alone. */
const Input: InputComponent = Object.assign(
  React.forwardRef<HTMLInputElement, InputProps>((props, ref) => (
    <TextInput ref={ref} {...props} />
  )),
  {
    displayName: "Input",
    Date: InputDate,
    Currency: InputCurrency,
    DateRange: InputDateRange,
    Color: InputColor,
  },
);

/** @deprecated Use InputDate. */
const DateInput = InputDate;
/** @deprecated Use InputDateProps. */
type DateInputProps = InputDateProps;

export { DateInput, Input, inputVariants };
export type { DateInputProps, InputDateProps, InputProps };
