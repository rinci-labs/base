"use client";

import { cn } from "@rinci/utils";
import * as React from "react";
import { parseColor } from "react-aria-components";
import { MOTION_INTERACTIVE } from "./_motion.js";
import {
  FIELD_GROUP,
  FIELD_SIZE,
  type FieldSize,
  FOCUS_RING,
  FOCUS_RING_WITHIN_INVALID,
  fieldErrorClass,
} from "./_styles.js";
import { ColorPicker } from "./color-picker.js";
import { Popover } from "./popover.js";

type ColorValue = ReturnType<typeof parseColor>;

/** Output formats accepted by `format`, matching React Aria's `toString`. */
export type ColorFormat =
  | "hex"
  | "hexa"
  | "rgb"
  | "rgba"
  | "hsl"
  | "hsla"
  | "css";

const ALPHA_FORMATS = new Set<ColorFormat>(["hexa", "rgba", "hsla", "css"]);

/** The alpha-carrying equivalent of each format that lacks one. */
const ALPHA_EQUIVALENT: Record<ColorFormat, ColorFormat> = {
  hex: "hexa",
  hexa: "hexa",
  rgb: "rgba",
  rgba: "rgba",
  hsl: "hsla",
  hsla: "hsla",
  css: "css",
};

const SWATCH_SIZE: Record<FieldSize, string> = {
  sm: "size-5",
  default: "size-6",
  lg: "size-7",
};

/** Checkerboard so translucent colours read as translucent. */
const ALPHA_CHECKERBOARD =
  "[background-image:repeating-conic-gradient(hsl(var(--muted-foreground)/0.25)_0%_25%,transparent_0%_50%)] [background-size:6px_6px]";

/**
 * Rewrites modern space-separated colour notation into the comma form.
 *
 * `hsl(43 90% 44%)` and `rgb(59 130 246 / 0.5)` are valid CSS but React Aria's
 * `parseColor` only accepts the comma form, so a perfectly good value handed in
 * by a caller would otherwise throw.
 */
function normalizeCssColor(value: string): string {
  const match = /^(hsla?|rgba?)\(([^)]+)\)$/i.exec(value);
  if (!match?.[1] || !match[2]) return value;

  const [fn, body] = [match[1], match[2]];
  if (body.includes(",")) return value;

  const parts = body.replace("/", " ").split(/\s+/).filter(Boolean);
  if (parts.length < 3) return value;

  return `${fn}(${parts.join(", ")})`;
}

function tryParse(value: string): ColorValue | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    return parseColor(trimmed);
  } catch {
    // Fall through to the normalized form.
  }

  const normalized = normalizeCssColor(trimmed);
  if (normalized === trimmed) return null;

  try {
    return parseColor(normalized);
  } catch {
    return null;
  }
}

/**
 * Whether typed text is a finished colour that typing cannot extend. Short hex
 * (`#22c`) parses but is often the start of a longer one (`#22c55e`), so hex
 * counts only at 6 or 8 digits while typing; blur and Enter accept any length.
 */
function isCompleteWhileTyping(text: string): boolean {
  const hex = /^#?([0-9a-f]+)$/i.exec(text.trim());
  if (!hex?.[1]) return true;
  return hex[1].length === 6 || hex[1].length === 8;
}

export interface InputColorProps {
  id?: string;
  /** Controlled value, in any CSS colour notation. */
  value?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Emits the colour re-serialised in `format`. */
  onChange?: (value: string) => void;
  /** Notation used for both the text field and `onChange`. */
  format?: ColorFormat;
  size?: FieldSize;
  disabled?: boolean;
  error?: boolean;
  /**
   * Show the alpha slider. On by default for every format, when alpha is
   * below 1, the value is serialised in the alpha-carrying equivalent of
   * `format` (`hex` becomes `hexa`, `rgb` becomes `rgba`) so the channel is
   * never silently dropped. Set `false` for an opaque-only field.
   */
  showAlpha?: boolean;
  /** Preset colours offered above the picker. */
  swatches?: string[];
  /** Name for a hidden input, so the value posts with a plain form. */
  name?: string;
  placeholder?: string;
  className?: string;
  /** Accessible label for the trigger, when there is no visible label. */
  "aria-label"?: string;
}

/**
 * Colour field with an inline swatch that opens the picker in a popover.
 *
 * The text field stays editable, so a colour can be pasted or typed; the
 * picker and the text are two views of one value. Typed text stays as typed
 * until blur or Enter, so the field is never reformatted under the cursor; a
 * draft that does not parse is reverted rather than emitting a broken value.
 */
const InputColor = React.forwardRef<HTMLDivElement, InputColorProps>(
  function InputColor(
    {
      id,
      value,
      defaultValue = "#000000",
      onChange,
      format = "hex",
      size = "default",
      disabled = false,
      error = false,
      showAlpha,
      swatches,
      name,
      placeholder = "#000000",
      className,
      "aria-label": ariaLabel,
    },
    ref,
  ) {
    // The text of a grey has no hue, so the last colour is kept as an object
    // and used for as long as `value` is still its text.
    const [last, setLast] = React.useState<{
      color: ColorValue;
      text: string | undefined;
    }>(() => ({
      color: tryParse(value ?? defaultValue) ?? parseColor("#000000"),
      text: value,
    }));

    const color = React.useMemo(() => {
      if (value === undefined || value === last.text) return last.color;
      return tryParse(value) ?? last.color;
    }, [last, value]);

    const withAlpha = showAlpha ?? true;

    /** Widens the format when the colour is translucent, so alpha survives. */
    const effectiveFormat = React.useMemo(() => {
      if (!withAlpha) return format;
      if (ALPHA_FORMATS.has(format)) return format;
      return color.getChannelValue("alpha") < 1
        ? ALPHA_EQUIVALENT[format]
        : format;
    }, [color, format, withAlpha]);

    const serialised = React.useMemo(
      () => color.toString(effectiveFormat),
      [color, effectiveFormat],
    );

    // The typed text, shown as typed until blur or Enter; null when not editing.
    const [draft, setDraft] = React.useState<string | null>(null);
    const [open, setOpen] = React.useState(false);

    const emit = React.useCallback(
      (next: ColorValue) => {
        const emitFormat =
          withAlpha &&
          !ALPHA_FORMATS.has(format) &&
          next.getChannelValue("alpha") < 1
            ? ALPHA_EQUIVALENT[format]
            : format;

        const text = next.toString(emitFormat);
        setLast({ color: next, text });
        onChange?.(text);
      },
      [format, onChange, withAlpha],
    );

    /** Picker and swatch changes replace any typed text. */
    const commit = React.useCallback(
      (next: ColorValue) => {
        setDraft(null);
        emit(next);
      },
      [emit],
    );

    const handleTextChange = (raw: string) => {
      setDraft(raw);
      const parsed = tryParse(raw);
      if (parsed && isCompleteWhileTyping(raw)) emit(parsed);
    };

    /** Accepts the typed text in any notation, or reverts it if it does not parse. */
    const finishTyping = () => {
      if (draft === null) return;
      const parsed = tryParse(draft);
      setDraft(null);
      if (parsed && parsed.toString("hexa") !== color.toString("hexa")) {
        emit(parsed);
      }
    };

    // ColorSwatchPickerItem throws on an unparseable colour, which would take
    // the whole tree down, so anything that fails to parse is dropped.
    const parsedSwatches = React.useMemo(
      () =>
        (swatches ?? []).flatMap((swatch) => {
          const parsed = tryParse(swatch);
          return parsed ? [{ key: swatch, value: parsed.toString("css") }] : [];
        }),
      [swatches],
    );

    const scale = FIELD_SIZE[size];
    const isInvalid = error || (draft !== null && tryParse(draft) === null);

    return (
      <div
        ref={ref}
        role="group"
        className={cn(
          FIELD_GROUP,
          scale.height,
          scale.text,
          "gap-2 pl-2 pr-2.5",
          fieldErrorClass(isInvalid),
          isInvalid && FOCUS_RING_WITHIN_INVALID,
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
      >
        <Popover open={open} onOpenChange={setOpen}>
          <Popover.Trigger asChild>
            <button
              type="button"
              disabled={disabled}
              aria-label={ariaLabel ?? "Choose colour"}
              aria-haspopup="dialog"
              aria-expanded={open}
              className={cn(
                "shrink-0 cursor-pointer overflow-hidden rounded-md border border-border",
                SWATCH_SIZE[size],
                ALPHA_CHECKERBOARD,
                MOTION_INTERACTIVE,
                FOCUS_RING,
                "hover:border-ring disabled:pointer-events-none",
              )}
            >
              {/* Painted on an inner layer so the checkerboard shows through
                  a translucent colour. */}
              <span
                aria-hidden="true"
                className="block size-full"
                style={{ backgroundColor: color.toString("css") }}
              />
            </button>
          </Popover.Trigger>

          <Popover.Content align="start" sideOffset={8} className="w-60 p-3">
            <ColorPicker value={color} onChange={commit}>
              <ColorPicker.Area
                colorSpace="hsb"
                xChannel="saturation"
                yChannel="brightness"
                className="h-32"
              />
              <ColorPicker.Slider channel="hue" colorSpace="hsb" />
              {withAlpha && <ColorPicker.Slider channel="alpha" />}

              {parsedSwatches.length > 0 && (
                <ColorPicker.Swatches aria-label="Preset colours">
                  {parsedSwatches.map((swatch) => (
                    <ColorPicker.SwatchItem
                      key={swatch.key}
                      color={swatch.value}
                      className="size-6"
                    />
                  ))}
                </ColorPicker.Swatches>
              )}
            </ColorPicker>
          </Popover.Content>
        </Popover>

        <input
          id={id}
          type="text"
          inputMode="text"
          spellCheck={false}
          autoComplete="off"
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={isInvalid || undefined}
          {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
          value={draft ?? serialised}
          onChange={(event) => handleTextChange(event.target.value)}
          onBlur={finishTyping}
          onKeyDown={(event) => {
            if (event.key === "Enter") finishTyping();
          }}
          className={cn(
            "min-w-0 flex-1 bg-transparent font-mono uppercase outline-none",
            "placeholder:text-muted-foreground placeholder:normal-case",
            "disabled:cursor-not-allowed",
          )}
        />

        {name && (
          <input
            type="hidden"
            name={name}
            value={serialised}
            disabled={disabled}
          />
        )}
      </div>
    );
  },
);
InputColor.displayName = "Input.Color";

export { InputColor };
