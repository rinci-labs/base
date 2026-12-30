"use client";

import { ColorPicker, type ColorPickerTriggerProps } from "./color-picker.js";

export type { ColorFormat } from "./color-picker.js";

/** @deprecated Use ColorPickerTriggerProps. */
export type InputColorProps = ColorPickerTriggerProps;

/** @deprecated Use ColorPicker.Trigger. */
export const InputColor = ColorPicker.Trigger;
