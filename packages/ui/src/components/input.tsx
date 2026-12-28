"use client";

import { InputCurrency } from "./currency-input.js";
import { InputColor } from "./input-color.js";
import { InputDate } from "./input-date.js";
import { InputDateRange } from "./input-date-range.js";
import { inputVariants, TextInput } from "./text-input.js";

/** Loads every variant with it; `TextInput` is the same text box alone. */
const Input = Object.assign(TextInput, {
  Date: InputDate,
  Currency: InputCurrency,
  DateRange: InputDateRange,
  Color: InputColor,
});

export { Input, inputVariants };

// Backward-compat alias
export { InputDate as DateInput } from "./input-date.js";
export type {
  InputDateProps,
  InputDateProps as DateInputProps,
} from "./input-date.js";
export type { InputProps } from "./text-input.js";
