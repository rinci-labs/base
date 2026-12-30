/**
 * Browser attributes shared by every field. Composite fields (date, currency,
 * colour, OTP, tags) forward them to their inner input.
 */
export interface FieldBrowserProps {
  /** Form field name. Composite fields post through a hidden input. */
  name?: string;
  /** Autofill hint, e.g. `"cc-number"`, `"bday"`, `"off"`. */
  autoComplete?: string;
  /** On-screen keyboard to request. */
  inputMode?:
    | "none"
    | "text"
    | "tel"
    | "url"
    | "email"
    | "numeric"
    | "decimal"
    | "search";
  /** Label for the virtual keyboard's action key. */
  enterKeyHint?:
    | "enter"
    | "done"
    | "go"
    | "next"
    | "previous"
    | "search"
    | "send";
  spellCheck?: boolean;
  autoCapitalize?: "off" | "none" | "on" | "sentences" | "words" | "characters";
  /** Safari-only, but harmless elsewhere. */
  autoCorrect?: "on" | "off";
  autoFocus?: boolean;
  readOnly?: boolean;
  required?: boolean;
  /** Associates the field with a form by id, for fields rendered outside it. */
  form?: string;
}

/** Keys that belong on the inner `<input>`, not on the wrapper. */
const BROWSER_PROP_KEYS = [
  "autoComplete",
  "inputMode",
  "enterKeyHint",
  "spellCheck",
  "autoCapitalize",
  "autoCorrect",
  "autoFocus",
  "readOnly",
  "required",
  "form",
] as const satisfies ReadonlyArray<keyof FieldBrowserProps>;

/**
 * Picks the browser attributes to spread onto an inner input, filling unset
 * ones from `defaults`. `name` is excluded: composite fields post the parsed
 * value through a hidden input.
 */
export function browserFieldProps(
  props: FieldBrowserProps,
  defaults: Partial<FieldBrowserProps> = {},
): Record<string, unknown> {
  const merged: Record<string, unknown> = {};
  for (const key of BROWSER_PROP_KEYS) {
    const value = props[key] ?? defaults[key];
    if (value !== undefined) merged[key] = value;
  }
  return merged;
}
