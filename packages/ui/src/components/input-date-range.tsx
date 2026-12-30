"use client";

import * as React from "react";
import { InputDate, type InputDateRangeModeProps } from "./input-date.js";

/** @deprecated Use `InputDateRangeModeProps` with `<InputDate range />`. */
export type InputDateRangeProps = Omit<InputDateRangeModeProps, "range">;

/** @deprecated Use <InputDate range />. */
export const InputDateRange = React.forwardRef<
  HTMLDivElement,
  InputDateRangeProps
>(function InputDateRange(props, ref) {
  return <InputDate {...props} range ref={ref} />;
});
InputDateRange.displayName = "Input.DateRange";
